// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getDb } from '@/lib/db';
import { milestones } from '@/features/progress/badges';
import { newCard, studyWords } from '@/features/flashcards/srs';
import { ALL_VOCAB } from '@/data/lessons';

const DAY = 86_400_000;
const now = new Date(2026, 5, 15, 12).getTime();
const lesson = (day: number) => ({ lessonId: `l${day}`, day, startedAt: now, updatedAt: now - (day - 1) * DAY, viewedSections: [], answers: {}, speakingConfirmed: false, bestScore: 90, completedAt: now });
const attempt = (scopeId: string, score: number, max: number, i = 0) => ({ id: `${scopeId}-${i}`, scopeId, takenAt: now, score, max });
const byId = (m: ReturnType<typeof milestones>, id: string) => m.badges.find((b) => b.id === id)!;

afterEach(cleanup);
beforeEach(async () => { const db = await getDb(); for (const s of ['lessons', 'srs', 'attempts', 'notebook'] as const) await db.clear(s); });
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));

describe('milestones', () => {
  it('earns nothing without activity and shows how far each badge is', () => {
    const m = milestones({ lessons: [], attempts: [], srs: [], notes: 0, now });
    expect(m.earned).toBe(0);
    expect(m.badges.every((b) => !b.earned && b.have === 0)).toBe(true);
    expect(m.skills.find((k) => k.id === 'vocab')!.total).toBe(studyWords(ALL_VOCAB).length);
  });
  it('earns lesson, streak, vocabulary, test and notebook badges from real data', () => {
    const lessons = Array.from({ length: 10 }, (_, i) => lesson(i + 1));
    const srs = ALL_VOCAB.slice(0, 60).map((v) => ({ ...newCard(`vocab:${v.id}`, now), intervalDays: 30, lastReviewedAt: now }));
    const attempts = [attempt('exam-asm-w1', 8, 10), attempt('exam-asm-w2', 5, 10), attempt('exam-asm-m1', 14, 20), attempt('exam-mock-reading-1', 15, 20), attempt('hangul-check', 90, 100)];
    const m = milestones({ lessons, attempts, srs, notes: 2, now });
    for (const id of ['first-lesson', 'ten-lessons', 'streak-3', 'streak-7', 'words-50', 'words-mastered', 'hangul', 'weekly', 'monthly', 'exam-taken', 'exam-pass', 'notebook']) expect(byId(m, id).earned, id).toBe(true);
    for (const id of ['thirty-lessons', 'streak-30', 'words-200', 'weeks-6']) expect(byId(m, id).earned, id).toBe(false);
    expect(byId(m, 'weeks-6').have).toBe(1);
  });
  it('a score below 70% does not count as a pass', () => {
    const m = milestones({ lessons: [], attempts: [attempt('exam-asm-w1', 6, 10), attempt('exam-asm-m1', 13, 20)], srs: [], notes: 0, now });
    expect(byId(m, 'weekly').earned).toBe(false);
    expect(byId(m, 'monthly').earned).toBe(false);
  });
});

describe('progress page', () => {
  it('renders skills and badges from saved data with no axe violations', async () => {
    const db = await getDb();
    await db.put('lessons', { ...lesson(1), updatedAt: Date.now(), completedAt: Date.now() });
    await db.put('notebook', { id: 'n', note: 'hi', createdAt: 1 });
    render(<PrefsProvider><MemoryRouter initialEntries={['/progress']}><App /></MemoryRouter></PrefsProvider>);
    await screen.findByTestId('earned');
    expect(screen.getByTestId('badge-first-lesson').getAttribute('data-earned')).toBe('true');
    expect(screen.getByTestId('badge-notebook').getAttribute('data-earned')).toBe('true');
    expect(screen.getByTestId('badge-streak-7').getAttribute('data-earned')).toBe('false');
    expect(screen.getByTestId('earned').textContent).toMatch(/\(2 of 17 earned\)/);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/Progress/);
    expect(await scan()).toEqual([]);
  }, 20000);
});
