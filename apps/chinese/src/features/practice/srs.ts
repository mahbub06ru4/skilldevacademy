import type { SrsCard } from '@skilldev/core';

export type Grade = 'again' | 'hard' | 'good' | 'easy';
export const DAY = 86_400_000;
export const AGAIN_DELAY = 10 * 60_000; // a failed card comes back in 10 minutes
export const START_EASE = 2.5;
const MIN_EASE = 1.3;

/** SM-2-style scheduler (simplified). Pure: returns the next card state without side effects. */
export function schedule(card: SrsCard | undefined, grade: Grade, now: number): SrsCard {
  const c = card ?? { itemId: '', dueAt: now, intervalDays: 0, ease: START_EASE, reps: 0 };
  if (grade === 'again') return { ...c, reps: 0, intervalDays: 0, ease: Math.max(MIN_EASE, c.ease - 0.2), dueAt: now + AGAIN_DELAY };
  let interval: number;
  let ease = c.ease;
  if (grade === 'hard') { interval = Math.max(1, Math.round(c.intervalDays * 1.2)); ease = Math.max(MIN_EASE, ease - 0.15); }
  else if (grade === 'good') interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.max(c.intervalDays + 1, Math.round(c.intervalDays * ease));
  else { interval = c.reps === 0 ? 3 : Math.max(c.intervalDays + 2, Math.round(c.intervalDays * ease * 1.3)); ease += 0.15; }
  return { ...c, reps: c.reps + 1, intervalDays: interval, ease: Math.round(ease * 100) / 100, dueAt: now + interval * DAY };
}

export interface CardItem { id: string; deck: 'words' | 'characters'; text: string; reading: string; en: string; bn: string; audioId?: string | null }

export interface Session { due: CardItem[]; fresh: CardItem[]; queue: CardItem[] }

/** Due cards first (most overdue first), then up to `newLimit` unseen cards in deck order. */
export function buildSession(items: CardItem[], srs: Map<string, SrsCard>, now: number, newLimit = 10): Session {
  const due = items.filter((i) => srs.has(i.id) && srs.get(i.id)!.dueAt <= now).sort((a, b) => srs.get(a.id)!.dueAt - srs.get(b.id)!.dueAt);
  const fresh = items.filter((i) => !srs.has(i.id)).slice(0, newLimit);
  return { due, fresh, queue: [...due, ...fresh] };
}

export const isMature = (c: SrsCard) => c.intervalDays >= 21;
