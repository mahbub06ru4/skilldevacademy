import { lessonDay } from '@/data/curriculum/bd-edition';
import { LESSONS } from '@/data/lessons';
import type { LessonProgress, QuizAttempt, SrsCard } from '@skilldev/core';

export const TOTAL_DAYS = 180;
/** Days that have an authored lesson. Empty until lessons are written (Phase 4 onward). */
export const AUTHORED_DAYS: number[] = LESSONS.map((l) => lessonDay(l.unit));
export const MATURE_DAYS = 21;

export interface ProgressInput { lessons: LessonProgress[]; attempts: QuizAttempt[]; srs: SrsCard[]; now: number }

/** Local calendar day key, e.g. 2026-03-04. */
export const dayKey = (ts: number) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function streaks(activity: number[], now: number): { current: number; longest: number; activeToday: boolean } {
  const days = new Set(activity.map(dayKey));
  const step = (k: string, by: number) => { const [y, m, d] = k.split('-').map(Number); return dayKey(new Date(y, m - 1, d + by, 12).getTime()); };
  const today = dayKey(now);
  const activeToday = days.has(today);
  let current = 0;
  for (let k = activeToday ? today : step(today, -1); days.has(k); k = step(k, -1)) current++;
  let longest = 0;
  for (const k of days) {
    if (days.has(step(k, -1))) continue;
    let n = 0;
    for (let t = k; days.has(t); t = step(t, 1)) n++;
    longest = Math.max(longest, n);
  }
  return { current, longest, activeToday };
}

const pct = (a: QuizAttempt) => (a.max > 0 ? Math.round((a.score / a.max) * 100) : 0);

export function computeProgress({ lessons, attempts, srs, now }: ProgressInput) {
  const done = new Set(lessons.filter((l) => l.completedAt).map((l) => l.day));
  let next = 1;
  while (done.has(next)) next++;
  const nextDay = next <= TOTAL_DAYS ? next : null;
  const activity = [...lessons.map((l) => l.updatedAt), ...attempts.map((a) => a.takenAt), ...srs.map((c) => c.lastReviewedAt).filter((x): x is number => typeof x === 'number')];

  const exams = attempts.filter((a) => a.scopeId.startsWith('exam-')).sort((a, b) => a.takenAt - b.takenAt);
  const mocks = exams.filter((a) => /^exam-(regular|mock|final)/.test(a.scopeId));
  const lastWithSkills = [...exams].reverse().find((a) => a.bySkill);
  const weakSkills = lastWithSkills
    ? Object.entries(lastWithSkills.bySkill!).filter(([, [c, t]]) => t > 0 && c / t < 0.7).map(([skill, [c, t]]) => ({ skill, correct: c, total: t }))
    : [];

  const vocab = srs.filter((c) => c.itemId.startsWith('vocab:'));
  const grammarDone = new Set(attempts.filter((a) => a.scopeId.startsWith('grammar-') && a.max > 0 && a.score / a.max >= 0.7).map((a) => a.scopeId));

  return {
    hasData: lessons.length + attempts.length + srs.length > 0,
    completed: done.size,
    completedPct: Math.round((done.size / TOTAL_DAYS) * 100),
    authored: AUTHORED_DAYS.length,
    nextDay,
    nextAuthored: nextDay !== null && AUTHORED_DAYS.includes(nextDay),
    streak: streaks(activity, now),
    vocabStarted: vocab.length,
    vocabMastered: vocab.filter((c) => c.intervalDays >= MATURE_DAYS).length,
    due: srs.filter((c) => c.dueAt <= now).length,
    grammarCompleted: grammarDone.size,
    hangulCheckBest: bestPct(attempts, /^hangul-check$/),
    hangulSetsPractised: new Set(attempts.filter((a) => a.scopeId.startsWith('hangul-')).map((a) => a.scopeId)).size,
    weeklyBest: bestPct(attempts, /^exam-asm-w\d+/),
    monthlyBest: bestPct(attempts, /^exam-asm-m\d+/),
    mocks,
    lastMock: mocks.length ? { pct: pct(mocks[mocks.length - 1]), at: mocks[mocks.length - 1].takenAt } : null,
    weakSkills,
  };
}

function bestPct(attempts: QuizAttempt[], re: RegExp): number | null {
  const list = attempts.filter((a) => re.test(a.scopeId));
  return list.length ? Math.max(...list.map(pct)) : null;
}

export type ProgressStats = ReturnType<typeof computeProgress>;
