import type { AnswerRecord, CurriculumPlan, Lesson, Question } from '@skilldev/core';

export interface Source { kind: 'lesson' | 'grammar' | 'dialogue' | 'exercise'; id: string; label: string; to: string; day?: number }
export interface BankItem { q: Question; source: Source }

export const PASS_PCT = 70; // this course's own practice pass mark; not an official standard

/** Every authored question that may appear in an exam. Lesson completion assessments are excluded so they stay unseen. */
export function buildBank(
  lessons: Lesson[],
  grammar: { id: string; slug: string; title: { en: string }; exercises: Question[] }[],
  dialogues: { id: string; title: { en: string }; questions: Question[] }[],
  exercises: { id: string; title: { en: string }; questions: Question[] }[],
): BankItem[] {
  const out: BankItem[] = [];
  const seen = new Set<string>();
  const add = (q: Question, source: Source) => { if (!seen.has(q.id)) { seen.add(q.id); out.push({ q, source }); } };
  for (const l of lessons) {
    const src: Source = { kind: 'lesson', id: l.id, label: `Day ${l.day}: ${l.title.en}`, to: `/lesson/${l.day}`, day: l.day };
    [...l.listening, ...l.reading.questions, ...l.writing, ...l.quiz].forEach((q) => add(q, src));
  }
  for (const g of grammar) g.exercises.forEach((q) => add(q, { kind: 'grammar', id: g.id, label: `Grammar: ${g.title.en}`, to: `/grammar/${g.slug}` }));
  for (const d of dialogues) d.questions.forEach((q) => add(q, { kind: 'dialogue', id: d.id, label: `Listening: ${d.title.en}`, to: '/listening' }));
  for (const e of exercises) e.questions.forEach((q) => add(q, { kind: 'exercise', id: e.id, label: `Practice: ${e.title.en}`, to: '/writing' }));
  return out;
}

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

function shuffle<T>(a: T[], r: () => number): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

/** Pick up to n items, rotating through skills so one skill does not dominate. Deterministic for a seed. */
export function pick(items: BankItem[], n: number, seed: number): BankItem[] {
  const r = rng(seed);
  const bySkill = new Map<string, BankItem[]>();
  for (const it of shuffle(items, r)) bySkill.set(it.q.skill, [...(bySkill.get(it.q.skill) ?? []), it]);
  const lists = shuffle([...bySkill.values()], r);
  const out: BankItem[] = [];
  while (out.length < Math.min(n, items.length)) for (const l of lists) { const x = l.shift(); if (x && out.length < n) out.push(x); }
  return out;
}

export const SKILL_ORDER = ['listening', 'reading', 'writing', 'grammar', 'characters', 'vocabulary', 'pronunciation', 'speaking'];
export const bySkillOrder = (items: BankItem[]) => [...items].sort((a, b) => SKILL_ORDER.indexOf(a.q.skill) - SKILL_ORDER.indexOf(b.q.skill));

export interface ExamSpec {
  id: string; title: string; kind: 'daily' | 'weekly' | 'monthly' | 'mock' | 'final';
  fromDay?: number; toDay?: number; ownFromDay?: number; wide: boolean; // wide = may use every bank, not only lesson questions in the day range
  cap: number; timeMin?: number;
}
export const MIN_QUESTIONS = 5;

export interface Availability {
  items: BankItem[]; available: boolean; daysCovered: number[]; daysInRange: number; reason?: string;
}

export function availability(spec: ExamSpec, bank: BankItem[], authoredDays: number[]): Availability {
  const from = spec.fromDay ?? 1, to = spec.toDay ?? 9999;
  const inRange = spec.wide ? bank : bank.filter((b) => b.source.day !== undefined && b.source.day >= from && b.source.day <= to);
  const covered = authoredDays.filter((d) => d >= from && d <= to);
  const total = spec.fromDay !== undefined && spec.toDay !== undefined ? spec.toDay - spec.fromDay + 1 : authoredDays.length;
  // A cumulative exam is only offered once the lessons of its own period (not just earlier ones) exist.
  const ownFrom = spec.ownFromDay ?? from;
  const ownCovered = spec.wide || authoredDays.some((d) => d >= ownFrom && d <= to);
  const ok = inRange.length >= MIN_QUESTIONS && ownCovered;
  return { items: inRange, available: ok, daysCovered: covered, daysInRange: total, reason: ok ? undefined : `The lessons for this period are not written yet (${inRange.length} authored question(s) in range; need ${MIN_QUESTIONS} and at least one lesson from Days ${ownFrom}–${to}).` };
}

export function buildExam(spec: ExamSpec, bank: BankItem[], authoredDays: number[], seed: number): BankItem[] {
  const a = availability(spec, bank, authoredDays);
  if (!a.available) return [];
  const chosen = pick(a.items, spec.cap, seed);
  return spec.kind === 'mock' || spec.kind === 'final' ? bySkillOrder(chosen) : chosen;
}

export interface ExamResult {
  score: number; max: number; pct: number; passed: boolean; unanswered: number;
  bySkill: Record<string, [number, number]>;
  wrong: BankItem[];
  recommendations: { label: string; to: string; count: number }[];
}

/** Transparent scoring: 1 point per correct answer; unanswered questions score 0. */
export function scoreExam(items: BankItem[], answers: Record<string, AnswerRecord>): ExamResult {
  const bySkill: Record<string, [number, number]> = {};
  const wrong: BankItem[] = [];
  let score = 0, unanswered = 0;
  for (const it of items) {
    const rec = answers[it.q.id];
    const s = (bySkill[it.q.skill] ??= [0, 0]);
    s[1]++;
    if (!rec) unanswered++;
    if (rec?.correct) { score++; s[0]++; } else wrong.push(it);
  }
  const max = items.length;
  const pct = max === 0 ? 0 : Math.round((score / max) * 100);
  const rec = new Map<string, { label: string; to: string; count: number }>();
  for (const w of wrong) { const e = rec.get(w.source.id) ?? { label: w.source.label, to: w.source.to, count: 0 }; e.count++; rec.set(w.source.id, e); }
  return { score, max, pct, passed: max > 0 && pct >= PASS_PCT, unanswered, bySkill, wrong, recommendations: [...rec.values()].sort((a, b) => b.count - a.count) };
}

export function specsFromPlan(plan: CurriculumPlan): { weekly: ExamSpec[]; monthly: ExamSpec[]; mock: ExamSpec[] } {
  const base = (a: CurriculumPlan['assessments'][number]): Omit<ExamSpec, 'kind' | 'wide' | 'cap'> => ({ id: a.id, title: a.title, fromDay: a.coversFromDay, toDay: a.coversToDay });
  const weekly = plan.assessments.filter((a) => a.kind === 'weekly').map((a): ExamSpec => ({ ...base(a), kind: 'weekly', wide: false, cap: 15 }));
  const monthly = plan.assessments.filter((a) => a.kind === 'monthly').map((a, i, all): ExamSpec => ({ ...base(a), ownFromDay: i === 0 ? 1 : all[i - 1].coversToDay + 1, kind: 'monthly', wide: false, cap: 25 }));
  const mock = plan.assessments.filter((a) => a.kind === 'mock' || a.kind === 'final')
    .map((a): ExamSpec => ({ ...base(a), kind: a.kind === 'final' ? 'final' : 'mock', wide: true, cap: a.kind === 'final' ? 40 : 30, timeMin: a.kind === 'final' ? 45 : 30 }));
  return { weekly, monthly, mock };
}

export const DAILY: ExamSpec = { id: 'daily', title: 'Daily quiz', kind: 'daily', wide: true, cap: 10 };
