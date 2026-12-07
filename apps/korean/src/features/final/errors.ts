import type { QuizAttempt } from '@skilldev/core';
import { ALL_QUESTIONS, LESSONS } from '@/data/lessons';
import { PASS_PCT } from '@/features/lessons/QuizRunner';
import type { ExamQuestion } from '@/types/content';

// Error analysis from the learner's own saved attempts. A question is an "open error" when its most recent recorded
// answer was wrong. Attempts saved before right answers were recorded can add errors but cannot clear them.

export const SET_SIZE = 10;
const BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
const unitOf = (q: ExamQuestion) => Number((q.unitId ?? '').slice(1));

export interface ErrorSummary {
  open: ExamQuestion[];
  weakLessons: { unit: number; correct: number; total: number; pct: number }[];
  answered: number;
}

export function analyse(attempts: QuizAttempt[]): ErrorSummary {
  const last = new Map<string, boolean>(); // id -> last answer was right
  const lastAt = new Map<string, number>();
  const per = new Map<number, [number, number]>(); // unit -> [correct, total], only from attempts that recorded right answers
  for (const a of [...attempts].sort((x, y) => x.takenAt - y.takenAt)) {
    const mark = (id: string, ok: boolean) => {
      const q = BY_ID.get(id);
      if (!q) return;
      last.set(id, ok);
      lastAt.set(id, a.takenAt);
      if (a.rightIds) { const t = per.get(unitOf(q)) ?? [0, 0]; t[1]++; if (ok) t[0]++; per.set(unitOf(q), t); }
    };
    for (const id of a.wrongIds ?? []) mark(id, false);
    for (const id of a.rightIds ?? []) mark(id, true);
  }
  const open = [...last].filter(([, ok]) => !ok).map(([id]) => BY_ID.get(id)!).sort((a, b) => lastAt.get(b.id)! - lastAt.get(a.id)! || a.id.localeCompare(b.id));
  const weakLessons = [...per]
    .filter(([, [c, t]]) => t >= 3 && (c / t) * 100 < PASS_PCT)
    .map(([unit, [correct, total]]) => ({ unit, correct, total, pct: Math.round((correct / total) * 100) }))
    .sort((a, b) => a.pct - b.pct || a.unit - b.unit);
  return { open, weakLessons, answered: last.size };
}

/** Up to 10 of the open errors, most recent first. */
export const retrySet = (s: ErrorSummary): ExamQuestion[] => s.open.slice(0, SET_SIZE);

/**
 * Weak-area quiz: open errors first, then other questions from the lowest-scoring lessons. Empty until the learner has
 * taken something that shows a weak spot.
 */
export function weakAreaSet(s: ErrorSummary): ExamQuestion[] {
  const out = [...s.open.slice(0, SET_SIZE)];
  const have = new Set(out.map((q) => q.id));
  for (const w of s.weakLessons) {
    for (const q of LESSONS.find((l) => l.unit === w.unit)?.questions ?? []) {
      if (out.length >= SET_SIZE) return out;
      if (!have.has(q.id)) { out.push(q); have.add(q.id); }
    }
  }
  return out;
}
