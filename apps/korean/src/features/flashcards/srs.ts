import type { SrsCard } from '@skilldev/core';
import type { VocabularyEntry } from '@/types/content';

// Spaced repetition for vocabulary cards: an SM-2 style scheduler with four grades.
// Cards are stored in IndexedDB as `vocab:<id>`; intervals are in whole days.

export const GRADES = ['again', 'hard', 'good', 'easy'] as const;
export type Grade = (typeof GRADES)[number];

export const NEW_PER_SESSION = 10;
const DAY = 86_400_000;
const MIN_EASE = 1.3;
export const cardId = (v: Pick<VocabularyEntry, 'id'>) => `vocab:${v.id}`;

/** A card seen for the first time starts here. */
export const newCard = (itemId: string, now: number): SrsCard => ({ itemId, dueAt: now, intervalDays: 0, ease: 2.5, reps: 0 });

/** Next state of a card after a grade. "Again" brings it back in the same session (dueAt = now). */
export function review(card: SrsCard, grade: Grade, now: number): SrsCard {
  let { ease, reps, intervalDays } = card;
  if (grade === 'again') {
    return { ...card, reps: 0, intervalDays: 0, ease: Math.max(MIN_EASE, ease - 0.2), dueAt: now, lastReviewedAt: now };
  }
  if (grade === 'hard') { ease = Math.max(MIN_EASE, ease - 0.15); intervalDays = Math.max(1, Math.round(Math.max(intervalDays, 1) * 1.2)); }
  else if (grade === 'good') { intervalDays = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(intervalDays * ease); }
  else { ease += 0.15; intervalDays = reps === 0 ? 4 : Math.max(intervalDays + 1, Math.round(intervalDays * ease * 1.3)); }
  return { ...card, ease: Math.round(ease * 100) / 100, reps: reps + 1, intervalDays, dueAt: now + intervalDays * DAY, lastReviewedAt: now };
}

/** Days until the card is next due if each grade were chosen, for the button labels. */
export const previewDays = (card: SrsCard, grade: Grade, now: number) => (grade === 'again' ? 0 : review(card, grade, now).intervalDays);

export interface Queue { due: VocabularyEntry[]; fresh: VocabularyEntry[] }

/**
 * Cards to study now. Due = saved cards whose time has come (most overdue first). Fresh = words never studied, in lesson
 * order, capped so a session stays short. Words that no longer exist in the lessons are ignored.
 */
export function buildQueue(vocab: VocabularyEntry[], saved: SrsCard[], now: number, limit = NEW_PER_SESSION): Queue {
  const byId = new Map(saved.map((c) => [c.itemId, c]));
  const due = vocab
    .filter((v) => { const c = byId.get(cardId(v)); return c !== undefined && c.dueAt <= now; })
    .sort((a, b) => byId.get(cardId(a))!.dueAt - byId.get(cardId(b))!.dueAt);
  const fresh = vocab.filter((v) => !byId.has(cardId(v))).slice(0, limit);
  return { due, fresh };
}

const STOP = new Set(['to', 'be', 'the', 'a', 'an', 'of', 'in']);
const words = (en: string) => en.toLowerCase().replace(/[(),]/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w));
const sameMeaning = (a: string, b: string) => { const wb = new Set(words(b)); return words(a).some((w) => wb.has(w)); };

/**
 * Words to study: the same Korean word taught again in a later lesson is one card, so you do not review it twice.
 * A word with a clearly different meaning (보내다 "to spend" and "to send") keeps one card for each meaning.
 */
export function studyWords(vocab: VocabularyEntry[]): VocabularyEntry[] {
  const kept: VocabularyEntry[] = [];
  for (const v of vocab) if (!kept.some((k) => k.ko === v.ko && sameMeaning(k.en, v.en))) kept.push(v);
  return kept;
}
