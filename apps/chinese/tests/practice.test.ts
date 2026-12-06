import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { checkAnswer, type Question } from '@skilldev/core';
import { AGAIN_DELAY, DAY, START_EASE, buildSession, isMature, schedule, type CardItem } from '@/features/practice/srs';
import { buildSets } from '../scripts/build-exercises';
import { validateExercises } from '../scripts/validate/zh';
import { normalizeAnswer } from '@/lib/pinyin';
import type { PinyinData } from '@/features/pinyin/types';

const root = resolve(import.meta.dirname, '..');
const rd = (p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));
const sets = rd('content/exercises/exercises.json'), grammar = rd('content/grammar/grammar.json'), pinyin = rd('content/pinyin/pinyin.json') as PinyinData;
const NOW = 1_000_000_000_000;

describe('spaced repetition scheduler', () => {
  it('a new card graded Good is due in 1 day, then 3, then grows by ease', () => {
    const a = schedule(undefined, 'good', NOW);
    expect(a).toMatchObject({ reps: 1, intervalDays: 1, ease: START_EASE, dueAt: NOW + DAY });
    const b = schedule(a, 'good', NOW);
    expect(b).toMatchObject({ reps: 2, intervalDays: 3 });
    const c = schedule(b, 'good', NOW);
    expect(c.intervalDays).toBe(Math.round(3 * START_EASE));
    expect(schedule(c, 'good', NOW).intervalDays).toBeGreaterThan(c.intervalDays);
  });
  it('Again resets progress, comes back in 10 minutes and lowers ease (never below 1.3)', () => {
    let c = schedule(schedule(undefined, 'good', NOW), 'good', NOW);
    c = schedule(c, 'again', NOW);
    expect(c).toMatchObject({ reps: 0, intervalDays: 0, dueAt: NOW + AGAIN_DELAY });
    expect(c.ease).toBeLessThan(START_EASE);
    for (let i = 0; i < 20; i++) c = schedule(c, 'again', NOW);
    expect(c.ease).toBe(1.3);
  });
  it('Easy gives a longer interval than Good, Hard a shorter one, and intervals never shrink on success', () => {
    let base = schedule(schedule(undefined, 'good', NOW), 'good', NOW);
    const e = schedule(base, 'easy', NOW), g = schedule(base, 'good', NOW), h = schedule(base, 'hard', NOW);
    expect(e.intervalDays).toBeGreaterThan(g.intervalDays);
    expect(h.intervalDays).toBeLessThanOrEqual(g.intervalDays);
    expect(h.intervalDays).toBeGreaterThanOrEqual(1);
    expect(isMature({ ...base, intervalDays: 21 })).toBe(true);
    expect(isMature({ ...base, intervalDays: 20 })).toBe(false);
  });
  it('builds a session of due cards (most overdue first) then limited new cards', () => {
    const items: CardItem[] = Array.from({ length: 15 }, (_, i) => ({ id: `c${i}`, deck: 'words', text: 'x', reading: 'x', en: 'x', bn: 'x' }));
    const srs = new Map([
      ['c3', { itemId: 'c3', dueAt: NOW - 1000, intervalDays: 1, ease: 2.5, reps: 1 }],
      ['c1', { itemId: 'c1', dueAt: NOW - 5000, intervalDays: 1, ease: 2.5, reps: 1 }],
      ['c2', { itemId: 'c2', dueAt: NOW + DAY, intervalDays: 1, ease: 2.5, reps: 1 }],
    ]);
    const s = buildSession(items, srs, NOW, 10);
    expect(s.due.map((i) => i.id)).toEqual(['c1', 'c3']);
    expect(s.fresh).toHaveLength(10);
    expect(s.queue.map((i) => i.id).slice(0, 2)).toEqual(['c1', 'c3']);
    expect(s.queue.map((i) => i.id)).not.toContain('c2'); // not due yet
  });
});

describe('exercise sets', () => {
  it('generated JSON is in sync and passes validation including cross-checks with grammar', () => {
    expect(sets).toEqual(buildSets());
    expect(validateExercises(sets, grammar, pinyin)).toEqual([]);
  });
  it('translation accepts characters, tone-mark Pinyin, numbered Pinyin; rejects other answers', () => {
    const q = sets.find((s: { id: string }) => s.id === 'ex-translation').questions[2] as Question; // I am not a student
    for (const a of ['我不是学生', '我不是学生。', 'Wǒ bú shì xuésheng.', 'wo3 bu2 shi4 xue2sheng', 'wo3 bu2 shi4 xue2 sheng']) expect(checkAnswer(q, a, normalizeAnswer), a).toBe(true);
    for (const a of ['我是学生', '我不是老师', 'wo3 bu4 shi4 xue2sheng', '']) expect(checkAnswer(q, a, normalizeAnswer), a).toBe(false);
  });
  it('every mcq key is accepted and every distractor rejected', () => {
    for (const s of sets) for (const q of s.questions.filter((x: Question) => x.kind === 'mcq'))
      for (const o of q.options) expect(checkAnswer(q, o, (x) => x)).toBe(o === q.answer[0]);
  });
  it('validator catches a wrong blank answer, an unvalidated translation, and a distractor that is also valid', () => {
    const bad = structuredClone(sets);
    bad[1].questions[1].answer = ['是']; // 她是高 is not a course sentence
    bad[0].questions[0].answer = ['我喝茶。', 'Wǒ hē chá.']; // not a grammar sentence
    bad[1].questions[0].options = ['不', '很', '是']; // 我是是学生 is not valid; use a real alternative below
    bad[1].questions[3].options = ['的', '吗', '不'];
    bad[1].questions[4].options = ['不', '吗', '的'];
    bad[2].questions[0].answer = ['我是高。'];
    const m = validateExercises(bad, grammar, pinyin).map((i) => i.message).join('\n');
    expect(m).toMatch(/not a sentence validated/);
    expect(m).toMatch(/not a corrected sentence/);
  });
});
