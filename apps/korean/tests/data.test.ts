import { beforeEach, describe, expect, it } from 'vitest';
import { OFFICIAL_UNITS, PREP_ITEMS } from '@/data/curriculum/official-units';
import { EXAM_PROFILES, validateProfile } from '@/data/exam-config';
import { exportBackup, getDb, importBackup, validateBackup } from '@/lib/db';
import { computeProgress, streaks, TOTAL_DAYS } from '@/features/progress/stats';

describe('official unit list (docs/OFFICIAL_SYLLABUS_MAPPING.md)', () => {
  it('has 60 units numbered 1 to 60, 30 per book, and 4 preliminary items', () => {
    expect(OFFICIAL_UNITS.map((u) => u.unit)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
    expect(OFFICIAL_UNITS.filter((u) => u.book === 1)).toHaveLength(30);
    expect(OFFICIAL_UNITS.filter((u) => u.book === 2)).toHaveLength(30);
    expect(PREP_ITEMS).toHaveLength(4);
    expect(new Set(OFFICIAL_UNITS.map((u) => u.id)).size).toBe(60);
  });
  it('has the 8 official themes with the documented unit counts', () => {
    const count = (t: string) => OFFICIAL_UNITS.filter((u) => u.themeKo === t).length;
    expect(new Set(OFFICIAL_UNITS.map((u) => u.themeKo)).size).toBe(8);
    expect([count('기본생활'), count('일상생활'), count('공공기관'), count('한국문화의 이해')]).toEqual([8, 12, 5, 5]);
    expect([count('직장문화'), count('직무 한국어'), count('산업안전 및 보건'), count('법령 및 제도')]).toEqual([4, 18, 4, 4]);
  });
  it('contains only Hangul titles, and marks which English titles are the textbook\'s own', () => {
    for (const u of OFFICIAL_UNITS) {
      expect(u.titleKo, u.id).toMatch(/^[\uAC00-\uD7A3 ]+$/);
      expect(u.titleEn.trim(), u.id).not.toBe('');
      expect(u.titleEnOfficial).toBe(u.book === 2);
    }
  });
  it('spreads units over 6 months exactly as the draft plan says (8, 12, 10, 12, 12, 6)', () => {
    const per = [1, 2, 3, 4, 5, 6].map((m) => OFFICIAL_UNITS.filter((u) => u.plannedMonth === m).length);
    expect(per).toEqual([8, 12, 10, 12, 12, 6]);
  });
  it('spot-checks titles against the printed contents page', () => {
    const t = (n: number) => OFFICIAL_UNITS[n - 1].titleKo;
    expect([t(1), t(31), t(53), t(57), t(60)]).toEqual(['자기소개', '복장과 근무 태도', '산업 안전 및 보건 표지', '고용허가제', '근로자 보험']);
    expect(OFFICIAL_UNITS[38].titleEn).toBe('Metal Processing');
  });
});

describe('exam profiles (official pages read 2026-12-07)', () => {
  it('regular: 40 questions, 100 marks, 50 minutes; reading and listening 20/50/25 each', () => {
    const p = EXAM_PROFILES.regular;
    expect([p.totalQuestions, p.totalMarks, p.totalMinutes]).toEqual([40, 100, 50]);
    expect(p.sections.map((s) => [s.id, s.questions, s.marks, s.minutes])).toEqual([['reading', 20, 50, 25], ['listening', 20, 50, 25]]);
    expect(validateProfile(p)).toEqual([]);
  });
  it('special: 40 questions, 200 points, 50 minutes, kept separate from regular', () => {
    const p = EXAM_PROFILES.special;
    expect([p.totalQuestions, p.totalMarks, p.totalMinutes]).toEqual([40, 200, 50]);
    expect(validateProfile(p)).toEqual([]);
    expect(p.id).not.toBe(EXAM_PROFILES.regular.id);
  });
  it('the validator catches an inconsistent profile', () => {
    const bad = { ...EXAM_PROFILES.regular, totalMarks: 90, sourceUrls: [] };
    expect(validateProfile(bad).length).toBe(2);
  });
  it('never invents an effective date', () => {
    expect(EXAM_PROFILES.regular.effectiveDate).toBeNull();
  });
});

describe('local persistence', () => {
  beforeEach(async () => { const db = await getDb(); for (const s of ['lessons', 'srs', 'attempts', 'notebook'] as const) await db.clear(s); });

  it('round-trips a backup and restores it', async () => {
    const db = await getDb();
    await db.put('lessons', { lessonId: 'eps-l001', day: 1, startedAt: 1, updatedAt: 2, viewedSections: ['a'], answers: {}, speakingConfirmed: false, bestScore: 80, completedAt: 3 });
    await db.put('notebook', { id: 'n1', word: '안녕하세요', note: 'greeting', createdAt: 5 });
    const backup = await exportBackup();
    expect(backup.app).toBe('eps-korean-mastery-180');
    await db.clear('lessons'); await db.clear('notebook');
    await importBackup(JSON.parse(JSON.stringify(backup)));
    expect((await db.getAll('lessons')).map((l) => l.lessonId)).toEqual(['eps-l001']);
    expect((await db.getAll('notebook'))[0].word).toBe('안녕하세요');
  });
  it('rejects another app\'s backup and bad records without touching saved data', async () => {
    const db = await getDb();
    await db.put('notebook', { id: 'keep', note: 'keep me', createdAt: 1 });
    const other = { app: 'mandarin-mastery-180', version: 1, lessons: [], srs: [], attempts: [], notebook: [] };
    expect(validateBackup(other).errors.join(' ')).toMatch(/not an EPS Korean Mastery 180 backup/);
    await expect(importBackup(other)).rejects.toThrow();
    await expect(importBackup({ app: 'eps-korean-mastery-180', version: 1, lessons: [{ bad: true }], srs: [], attempts: [], notebook: [] })).rejects.toThrow();
    expect((await db.getAll('notebook')).map((n) => n.id)).toEqual(['keep']);
  });
});

describe('progress statistics', () => {
  const DAY = 86_400_000;
  const now = new Date(2026, 5, 15, 12).getTime();
  it('starts at zero with day 1 recommended and only the first 3 lessons written', () => {
    const s = computeProgress({ lessons: [], attempts: [], srs: [], now });
    expect(s).toMatchObject({ hasData: false, completed: 0, completedPct: 0, authored: 58, nextDay: 1, nextAuthored: false, lastMock: null, weakSkills: [] });
    expect(TOTAL_DAYS).toBe(180);
  });
  it('computes streaks by local calendar day', () => {
    expect(streaks([now, now - DAY, now - 2 * DAY, now - 5 * DAY], now)).toEqual({ current: 3, longest: 3, activeToday: true });
    expect(streaks([now - DAY], now)).toMatchObject({ current: 1, activeToday: false });
    expect(streaks([now - 3 * DAY], now).current).toBe(0);
  });
  it('derives weak skills from the last practice exam and mastery from review gaps', () => {
    const s = computeProgress({
      lessons: [{ lessonId: 'l1', day: 1, startedAt: now, updatedAt: now, viewedSections: [], answers: {}, speakingConfirmed: false, bestScore: 90, completedAt: now }],
      attempts: [{ id: 'a', scopeId: 'exam-regular-1', takenAt: now, score: 25, max: 40, bySkill: { reading: [8, 20], listening: [17, 20] } }],
      srs: [{ itemId: 'vocab:v1', dueAt: now - 1, intervalDays: 30, ease: 2.5, reps: 4 }, { itemId: 'vocab:v2', dueAt: now + DAY, intervalDays: 3, ease: 2.5, reps: 2 }],
      now,
    });
    expect(s.completed).toBe(1);
    expect(s.nextDay).toBe(2);
    expect(s.lastMock?.pct).toBe(63);
    expect(s.weakSkills).toEqual([{ skill: 'reading', correct: 8, total: 20 }]);
    expect([s.vocabStarted, s.vocabMastered, s.due]).toEqual([2, 1, 1]);
  });
});
