import { describe, expect, it } from 'vitest';
import type { LessonProgress, QuizAttempt, SrsCard } from '@skilldev/core';
import { classify, computeProgress, dayKey, streaks, type Totals } from '@/features/progress/stats';
import { validateBackup } from '@/lib/db';

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();
const NOW = at(2026, 3, 10);
const totals: Totals = { days: 180, authored: [1, 2, 3], vocab: 15, chars: 41, grammar: 6, dialogues: 3, passages: 3, writingSets: 6, speakingLines: 13 };
const lesson = (day: number, done: boolean, t = NOW): LessonProgress => ({ lessonId: `l${day}`, day, startedAt: t, updatedAt: t, viewedSections: [], answers: {}, speakingConfirmed: false, bestScore: 0, ...(done ? { completedAt: t } : {}) });
const att = (scopeId: string, score: number, max: number, t = NOW, extra: Partial<QuizAttempt> = {}): QuizAttempt => ({ id: `${scopeId}-${t}-${score}`, scopeId, takenAt: t, score, max, ...extra });
const card = (itemId: string, intervalDays: number, dueAt: number, reviewed?: number): SrsCard => ({ itemId, dueAt, intervalDays, ease: 2.5, reps: 2, ...(reviewed ? { lastReviewedAt: reviewed } : {}) });
const run = (o: Partial<Parameters<typeof computeProgress>[0]> = {}) => computeProgress({ lessons: [], attempts: [], srs: [], notes: 0, totals, now: NOW, ...o });

describe('streaks', () => {
  it('counts consecutive local days including today', () => {
    expect(streaks([at(2026, 3, 10), at(2026, 3, 9), at(2026, 3, 8, 23)], NOW)).toMatchObject({ current: 3, longest: 3, activeToday: true });
  });
  it('a streak stays alive until the end of the next day (yesterday active, today not yet)', () => {
    expect(streaks([at(2026, 3, 9), at(2026, 3, 8)], NOW)).toMatchObject({ current: 2, activeToday: false });
  });
  it('is 0 after a missed day, and remembers the longest run', () => {
    const r = streaks([at(2026, 3, 1), at(2026, 3, 2), at(2026, 3, 3), at(2026, 3, 4), at(2026, 3, 8)], NOW);
    expect(r).toMatchObject({ current: 0, longest: 4, activeDays: 5 });
  });
  it('works across month and year boundaries and multiple events per day', () => {
    const now = at(2026, 1, 2);
    expect(streaks([at(2025, 12, 31), at(2026, 1, 1), at(2026, 1, 1, 8), at(2026, 1, 2, 1)], now)).toMatchObject({ current: 3, longest: 3, activeDays: 3 });
    expect(dayKey(at(2026, 3, 4))).toBe('2026-03-04');
  });
  it('no activity = no streak', () => expect(streaks([], NOW)).toEqual({ current: 0, longest: 0, activeToday: false, activeDays: 0 }));
});

describe('classification', () => {
  it('maps every scope id used by the app to a skill or exam', () => {
    expect(classify('pinyin-drill')).toEqual({ skill: 'pinyin' });
    expect(classify('hanzi-practice-人')).toEqual({ skill: 'characters' });
    expect(classify('grammar-gr-001')).toEqual({ skill: 'grammar' });
    expect(classify('listening-dlg-001')).toEqual({ skill: 'listening' });
    expect(classify('reading-mm180-l001')).toEqual({ skill: 'reading' });
    expect(classify('ex-translation')).toEqual({ skill: 'writing' });
    expect(classify('writing-mm180-l001')).toEqual({ skill: 'writing' });
    expect(classify('speaking-dlg-001-1')).toEqual({ skill: 'speaking' });
    expect(classify('exam-daily')).toEqual({ exam: true });
    expect(classify('mystery')).toBeNull();
  });
});

describe('computeProgress', () => {
  it('empty data: nothing is invented', () => {
    const s = run();
    expect(s).toMatchObject({ hasData: false, completed: 0, completedPct: 0, nextDay: 1, nextAuthored: true });
    expect(s.skills.every((k) => k.pct === null && k.attempted === 0)).toBe(true);
    expect(s.badges.every((b) => !b.earned)).toBe(true);
    expect(s.streak.current).toBe(0);
  });
  it('lesson progress: percent of 180, next day is the first incomplete, and unwritten days are flagged', () => {
    const s = run({ lessons: [lesson(1, true), lesson(2, true), lesson(3, false)] });
    expect(s).toMatchObject({ completed: 2, completedPct: 1, nextDay: 3, nextAuthored: true });
    const s2 = run({ lessons: [1, 2, 3].map((d) => lesson(d, true)) });
    expect(s2).toMatchObject({ nextDay: 4, nextAuthored: false });
    expect(s2.recs.some((r) => /Day 4 has no written lesson/.test(r.text))).toBe(true);
    expect(s2.badges.find((b) => b.id === 'all-written')!.earned).toBe(true);
  });
  it('skill score is the mean of the BEST score per activity, not of all attempts', () => {
    const s = run({ attempts: [att('grammar-gr-001', 1, 3), att('grammar-gr-001', 3, 3, NOW + 1), att('grammar-gr-002', 2, 4)] });
    const g = s.skills.find((k) => k.key === 'grammar')!;
    expect(g).toMatchObject({ pct: 75, attempted: 2, of: 6, sessions: 3 }); // (100 + 50) / 2
  });
  it('exam attempts are separated into weekly, monthly and mock and do not affect skill scores', () => {
    const s = run({ attempts: [att('exam-asm-w01', 7, 10), att('exam-asm-m1', 5, 10), att('exam-asm-mock-1', 3, 30), att('exam-daily', 8, 10)] });
    expect([s.weekly.length, s.monthly.length, s.mocks.length]).toEqual([1, 1, 1]);
    expect(s.skills.every((k) => k.pct === null)).toBe(true);
    expect(s.badges.find((b) => b.id === 'exam-pass')!.earned).toBe(true);
  });
  it('flashcards: due, started and well-known (21+ days) are counted separately for words and characters', () => {
    const s = run({ srs: [card('vocab:a', 30, NOW - 1), card('vocab:b', 2, NOW + 1000), card('char:人', 21, NOW + 1000), card('char:大', 1, NOW - 5)] });
    expect(s.cards).toEqual({ started: 4, due: 2, vocabStarted: 2, vocabKnown: 1, charStarted: 2, charKnown: 1 });
    expect(s.recs[0].text).toMatch(/2 flashcards are due/);
    expect(s.badges.find((b) => b.id === 'well-known')!.earned).toBe(true);
  });
  it('streak counts any real activity: lessons, attempts and flashcard reviews', () => {
    const s = run({ lessons: [lesson(1, false, at(2026, 3, 8))], attempts: [att('pinyin-drill', 10, 10, at(2026, 3, 9))], srs: [card('vocab:a', 1, NOW + 1, at(2026, 3, 10))] });
    expect(s.streak).toMatchObject({ current: 3, activeToday: true });
    expect(s.badges.find((b) => b.id === 'streak-3')!.earned).toBe(true);
    expect(s.badges.find((b) => b.id === 'pinyin-ace')!.earned).toBe(true);
  });
  it('recommendations come from results: weakest skill below the mark, untried skills, weakest skill in the last exam', () => {
    const s = run({ attempts: [att('grammar-gr-001', 1, 4), att('listening-dlg-001', 3, 3), att('exam-daily', 4, 10, NOW, { bySkill: { listening: [3, 3], grammar: [1, 4], reading: [0, 3] } })] });
    const texts = s.recs.map((r) => r.text).join('\n');
    expect(texts).toMatch(/Grammar is your weakest area \(25%/);
    expect(texts).toMatch(/You have not tried: .*Pinyin and tones/);
    expect(texts).toMatch(/last practice exam, reading was your weakest skill \(0\/3\)/);
    expect(texts).not.toMatch(/Listening is your weakest/);
  });
  it('badges need real activity: speaking, notes, dialogues, strokes', () => {
    const attempts = [
      ...[1, 2, 3, 4, 5].map((i) => att(`speaking-l${i}`, 3, 3, NOW + i)),
      ...['人', '大', '小', '口', '日'].map((c) => att(`hanzi-practice-${c}`, 2, 2)),
      ...['dlg-001', 'dlg-002', 'dlg-003'].map((d) => att(`listening-${d}`, 3, 3)),
    ];
    const s = run({ attempts, notes: 1 });
    for (const id of ['speaker', 'stroke-starter', 'listener', 'note-taker']) expect(s.badges.find((b) => b.id === id)!.earned, id).toBe(true);
    expect(s.skills.find((k) => k.key === 'speaking')).toMatchObject({ pct: null, sessions: 5 });
  });
});

describe('backup validation', () => {
  const ok = { app: 'mandarin-mastery-180', version: 1, lessons: [{ lessonId: 'a', day: 1, viewedSections: [], answers: {} }], srs: [{ itemId: 'x', dueAt: 1, intervalDays: 1, ease: 2.5, reps: 1 }], attempts: [{ id: 'a', scopeId: 's', takenAt: 1, score: 1, max: 2 }], notebook: [{ id: 'n', note: 'hi', createdAt: 1 }] };
  it('accepts a good file and reports counts', () => expect(validateBackup(ok)).toEqual({ errors: [], counts: { lessons: 1, srs: 1, attempts: 1, notebook: 1 } }));
  it('rejects wrong app, wrong version, missing lists, and malformed records', () => {
    expect(validateBackup(null).errors[0]).toMatch(/Not a backup/);
    expect(validateBackup([]).errors[0]).toMatch(/Not a backup/);
    expect(validateBackup({ ...ok, app: 'other' }).errors.join()).toMatch(/not a Mandarin Mastery/);
    expect(validateBackup({ ...ok, version: 2 }).errors.join()).toMatch(/Unsupported backup version/);
    expect(validateBackup({ ...ok, srs: undefined }).errors.join()).toMatch(/Missing list: srs/);
    expect(validateBackup({ ...ok, attempts: [{ id: 'a', scopeId: 's', takenAt: 'yesterday', score: 1, max: 2 }] }).errors.join()).toMatch(/attempts: record 1 is invalid/);
    expect(validateBackup({ ...ok, notebook: [{ id: 'n', createdAt: 1 }] }).errors.join()).toMatch(/notebook: record 1/);
  });
});
