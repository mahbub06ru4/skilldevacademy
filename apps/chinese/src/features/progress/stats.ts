import type { LessonProgress, QuizAttempt, SrsCard } from '@skilldev/core';
import { PASS_PCT } from '@/features/assess/engine';

export interface Totals { days: number; authored: number[]; vocab: number; chars: number; grammar: number; dialogues: number; passages: number; writingSets: number; speakingLines: number }
export interface ProgressInput { lessons: LessonProgress[]; attempts: QuizAttempt[]; srs: SrsCard[]; notes: number; totals: Totals; now: number }

export type SkillKey = 'pinyin' | 'characters' | 'grammar' | 'listening' | 'reading' | 'writing' | 'speaking';
export const SKILL_LABEL: Record<SkillKey, string> = { pinyin: 'Pinyin and tones', characters: 'Characters', grammar: 'Grammar', listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking practice' };
export const SKILL_LINK: Record<SkillKey, string> = { pinyin: '/pinyin', characters: '/characters', grammar: '/grammar', listening: '/listening', reading: '/reading', writing: '/writing', speaking: '/speaking' };

export const MATURE_DAYS = 21;
const DAY_MS = 86_400_000;

export type Scope = { skill: SkillKey } | { exam: true } | null;
export function classify(scopeId: string): Scope {
  if (scopeId === 'pinyin-drill') return { skill: 'pinyin' };
  if (scopeId.startsWith('hanzi-practice-')) return { skill: 'characters' };
  if (scopeId.startsWith('grammar-')) return { skill: 'grammar' };
  if (scopeId.startsWith('listening-')) return { skill: 'listening' };
  if (scopeId.startsWith('reading-')) return { skill: 'reading' };
  if (scopeId.startsWith('writing-') || scopeId.startsWith('ex-')) return { skill: 'writing' };
  if (scopeId.startsWith('speaking-')) return { skill: 'speaking' };
  if (scopeId.startsWith('exam-')) return { exam: true };
  return null;
}

/** Local calendar day key, e.g. 2026-03-04. */
export const dayKey = (ts: number) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function streaks(activity: number[], now: number): { current: number; longest: number; activeToday: boolean; activeDays: number } {
  const days = new Set(activity.map(dayKey));
  const prev = (k: string) => { const [y, m, d] = k.split('-').map(Number); return dayKey(new Date(y, m - 1, d - 1, 12).getTime()); };
  const today = dayKey(now);
  const activeToday = days.has(today);
  let cur = 0;
  for (let k = activeToday ? today : prev(today); days.has(k); k = prev(k)) cur++;
  let longest = 0;
  for (const k of days) { if (days.has(prev(k))) continue; let n = 0; const [y, m, d] = k.split('-').map(Number); for (let t = new Date(y, m - 1, d, 12); days.has(dayKey(t.getTime())); t = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1, 12)) n++; longest = Math.max(longest, n); }
  return { current: cur, longest, activeToday, activeDays: days.size };
}

const pct = (a: QuizAttempt) => (a.max > 0 ? (a.score / a.max) * 100 : 0);

export interface SkillStat { key: SkillKey; label: string; pct: number | null; attempted: number; of: number; sessions: number }
export interface Badge { id: string; title: string; how: string; earned: boolean }
export interface Rec { text: string; to: string }

export function computeProgress(inp: ProgressInput) {
  const { lessons, attempts, srs, totals, now } = inp;
  const done = lessons.filter((l) => l.completedAt).map((l) => l.day).sort((a, b) => a - b);
  const doneSet = new Set(done);
  let next = 1;
  while (doneSet.has(next)) next++;
  const nextDay = next <= totals.days ? next : null;
  const nextAuthored = nextDay !== null && totals.authored.includes(nextDay);

  const activity = [...lessons.map((l) => l.updatedAt), ...attempts.map((a) => a.takenAt), ...srs.map((c) => c.lastReviewedAt).filter((x): x is number => typeof x === 'number')];
  const streak = streaks(activity, now);

  // best % per scope, grouped by skill
  const best = new Map<string, number>();
  const sessions: Record<string, number> = {};
  for (const a of attempts) {
    const c = classify(a.scopeId);
    if (!c || 'exam' in c) continue;
    best.set(a.scopeId, Math.max(best.get(a.scopeId) ?? 0, pct(a)));
    sessions[c.skill] = (sessions[c.skill] ?? 0) + 1;
  }
  const of: Record<SkillKey, number> = { pinyin: 1, characters: totals.chars, grammar: totals.grammar, listening: totals.dialogues, reading: totals.passages, writing: totals.writingSets, speaking: totals.speakingLines };
  const skills: SkillStat[] = (Object.keys(of) as SkillKey[]).map((key) => {
    const ids = [...best.keys()].filter((id) => (classify(id) as { skill: SkillKey }).skill === key);
    const mean = ids.length ? Math.round(ids.reduce((s, id) => s + best.get(id)!, 0) / ids.length) : null;
    return { key, label: SKILL_LABEL[key], pct: key === 'speaking' ? null : mean, attempted: ids.length, of: of[key], sessions: sessions[key] ?? 0 };
  });

  const examAttempts = attempts.filter((a) => a.scopeId.startsWith('exam-')).sort((a, b) => a.takenAt - b.takenAt);
  const weekly = examAttempts.filter((a) => /^exam-asm-w\d+/.test(a.scopeId));
  const monthly = examAttempts.filter((a) => /^exam-asm-m\d+/.test(a.scopeId));
  const mocks = examAttempts.filter((a) => /^exam-asm-(mock|final)/.test(a.scopeId));

  const vocabCards = srs.filter((c) => c.itemId.startsWith('vocab:'));
  const charCards = srs.filter((c) => c.itemId.startsWith('char:'));
  const cards = {
    started: srs.length, due: srs.filter((c) => c.dueAt <= now).length,
    vocabStarted: vocabCards.length, vocabKnown: vocabCards.filter((c) => c.intervalDays >= MATURE_DAYS).length,
    charStarted: charCards.length, charKnown: charCards.filter((c) => c.intervalDays >= MATURE_DAYS).length,
  };

  const badges: Badge[] = [
    { id: 'first-lesson', title: 'First lesson', how: 'Complete any lesson.', earned: done.length >= 1 },
    { id: 'all-written', title: 'All written lessons', how: `Complete every lesson that exists so far (${totals.authored.length}).`, earned: totals.authored.length > 0 && totals.authored.every((d) => doneSet.has(d)) },
    { id: 'streak-3', title: '3-day streak', how: 'Study on 3 days in a row.', earned: streak.longest >= 3 },
    { id: 'streak-7', title: '7-day streak', how: 'Study on 7 days in a row.', earned: streak.longest >= 7 },
    { id: 'pinyin-ace', title: 'Pinyin drill: perfect', how: 'Score 10/10 in the Pinyin listening drill.', earned: attempts.some((a) => a.scopeId === 'pinyin-drill' && a.max > 0 && a.score === a.max) },
    { id: 'stroke-starter', title: 'Stroke starter', how: 'Finish stroke-order practice for 5 different characters.', earned: new Set(attempts.filter((a) => a.scopeId.startsWith('hanzi-practice-')).map((a) => a.scopeId)).size >= 5 },
    { id: 'card-collector', title: 'Card collector', how: 'Start reviewing 10 flashcards.', earned: cards.started >= 10 },
    { id: 'well-known', title: 'Well known', how: `Get one flashcard to a gap of ${MATURE_DAYS}+ days.`, earned: cards.vocabKnown + cards.charKnown >= 1 },
    { id: 'listener', title: 'Good listener', how: 'Answer the questions of every dialogue.', earned: totals.dialogues > 0 && skills.find((s) => s.key === 'listening')!.attempted >= totals.dialogues },
    { id: 'speaker', title: 'Speaking practice', how: 'Save 5 speaking self-checks.', earned: (sessions.speaking ?? 0) >= 5 },
    { id: 'exam-pass', title: 'Practice exam above the mark', how: `Score ${PASS_PCT}%+ in any practice exam (unofficial).`, earned: examAttempts.some((a) => pct(a) >= PASS_PCT) },
    { id: 'note-taker', title: 'Note taker', how: 'Add a notebook entry.', earned: inp.notes >= 1 },
  ];

  const recs: Rec[] = [];
  if (cards.due > 0) recs.push({ text: `${cards.due} flashcard${cards.due > 1 ? 's are' : ' is'} due for review.`, to: '/flashcards' });
  if (nextDay !== null) recs.push(nextAuthored
    ? { text: `Continue with Day ${nextDay}.`, to: `/lesson/${nextDay}` }
    : { text: `Day ${nextDay} has no written lesson yet. Practise what you have: grammar, listening, reading and flashcards.`, to: '/grammar' });
  const tried = skills.filter((s) => s.pct !== null);
  const weak = tried.filter((s) => s.pct! < PASS_PCT).sort((a, b) => a.pct! - b.pct!)[0];
  if (weak) recs.push({ text: `${weak.label} is your weakest area (${weak.pct}% average of your best scores). Revisit it.`, to: SKILL_LINK[weak.key] });
  const untried = skills.filter((s) => s.attempted === 0 && s.key !== 'speaking');
  if (untried.length) recs.push({ text: `You have not tried: ${untried.map((s) => s.label).join(', ')}.`, to: SKILL_LINK[untried[0].key] });
  const last = [...examAttempts].reverse().find((a) => a.bySkill);
  if (last) {
    const worst = Object.entries(last.bySkill!).filter(([, [, t]]) => t > 0).sort(([, a], [, b]) => a[0] / a[1] - b[0] / b[1])[0];
    if (worst && worst[1][0] < worst[1][1]) recs.push({ text: `In your last practice exam, ${worst[0]} was your weakest skill (${worst[1][0]}/${worst[1][1]}).`, to: '/quiz' });
  }

  const hasData = lessons.length + attempts.length + srs.length > 0;
  return {
    hasData, completed: done.length, completedPct: Math.round((done.length / totals.days) * 100), authored: totals.authored.length,
    nextDay, nextAuthored, streak, skills, weekly, monthly, mocks, examAttempts, cards, badges, recs,
    recentAttempts: [...attempts].sort((a, b) => b.takenAt - a.takenAt).slice(0, 20),
    speakingSessions: sessions.speaking ?? 0, now, dayMs: DAY_MS,
  };
}
export type ProgressStats = ReturnType<typeof computeProgress>;
