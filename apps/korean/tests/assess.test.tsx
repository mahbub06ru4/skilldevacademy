// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts, getDb } from '@/lib/db';
import { computeProgress } from '@/features/progress/stats';
import { EXAM_MARKS, EXAM_MINUTES, EXAM_SIZE, MONTHLY_SIZE, WEEKLY_SIZE, examPaper, monthlySet, weekWindow, weeklySet } from '@/features/assess/sets';
import { bdLesson, lessonDay } from '@/data/curriculum/bd-edition';

afterEach(() => { cleanup(); vi.useRealTimers(); });
const go = (route: string) => render(<PrefsProvider><MemoryRouter initialEntries={[route]}><App /></MemoryRouter></PrefsProvider>);
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));

describe('assessment sets', () => {
  it('weekly windows end the day before each revision day and never contain one', () => {
    for (let w = 1; w <= 24; w++) {
      const x = weekWindow(w);
      expect([7, 14, 21, 28].includes(x.revisionDay % 30)).toBe(true);
      expect(x.to).toBe(x.revisionDay - 1);
      expect(x.from).toBeLessThanOrEqual(x.to);
    }
  });
  it('weekly sets are stable, have unique questions, and only cover earlier or current lessons', () => {
    for (let w = 1; w <= 24; w++) {
      const a = weeklySet(w);
      expect(a.questions.map((q) => q.id)).toEqual(weeklySet(w).questions.map((q) => q.id));
      expect(new Set(a.questions.map((q) => q.id)).size).toBe(a.questions.length);
      expect(a.questions.length).toBeGreaterThanOrEqual(8);
      expect(a.questions.length).toBeLessThanOrEqual(WEEKLY_SIZE);
      const { to } = weekWindow(w);
      for (const q of a.questions) expect(lessonDay(Number(q.unitId!.slice(1)))).toBeLessThanOrEqual(to);
    }
  });
  it('monthly sets have 20 unique questions and draw from this and earlier months only', () => {
    for (let m = 1; m <= 6; m++) {
      const s = monthlySet(m);
      expect(s.questions).toHaveLength(MONTHLY_SIZE);
      expect(new Set(s.questions.map((q) => q.id)).size).toBe(MONTHLY_SIZE);
      for (const q of s.questions) expect(bdLesson(Number(q.unitId!.slice(1)))!.month).toBeLessThanOrEqual(m);
    }
  });
  it('exam papers have 20 unique questions (6 vocabulary, 8 grammar, 6 reading), no listening, and differ', () => {
    const p1 = examPaper(1); const p2 = examPaper(2);
    expect(p1).toHaveLength(EXAM_SIZE);
    expect(new Set(p1.map((q) => q.id)).size).toBe(EXAM_SIZE);
    const count = (s: string) => p1.filter((q) => q.skill === s).length;
    expect([count('vocabulary'), count('grammar'), count('reading')]).toEqual([6, 8, 6]);
    expect(p1.some((q) => q.skill === 'listening' || q.audioId)).toBe(false);
    expect(p1.map((q) => q.id)).not.toEqual(p2.map((q) => q.id));
    expect([EXAM_SIZE, EXAM_MINUTES, EXAM_MARKS]).toEqual([20, 25, 50]);
  });
});

describe('assessment pages', () => {
  beforeEach(async () => { const db = await getDb(); await db.clear('attempts'); });

  it('the three pages are real pages now, with no axe violations', async () => {
    for (const route of ['/weekly', '/monthly', '/exam']) {
      go(route);
      expect(await screen.findByRole('heading', { level: 1 })).toBeTruthy();
      expect(screen.queryByText('Not built yet')).toBeNull();
      expect(await scan()).toEqual([]);
      cleanup();
    }
  });
  it('a weekly test saves an attempt that the dashboard counts as a weekly best', async () => {
    const u = userEvent.setup();
    go('/weekly');
    await u.click(await screen.findByRole('button', { name: /Start weekly test 1/ }));
    const qs = weeklySet(1).questions;
    for (const q of qs) {
      const radios = await screen.findAllByRole('radio');
      await u.click(radios[q.answerIndex]);
      await u.click(screen.getByRole('button', { name: 'Check answer' }));
      await u.click(screen.getByRole('button', { name: /Next|Finish/ }));
    }
    await waitFor(async () => expect((await getAttempts('exam-asm-w1'))[0]?.score).toBe(qs.length));
    const s = computeProgress({ lessons: [], attempts: await getAttempts('exam-asm-w1'), srs: [], now: Date.now() });
    expect(s.weeklyBest).toBe(100);
  });
  it('the exam shows no answers until hand-in, then scores, saves a mock attempt and lists mistakes', async () => {
    const u = userEvent.setup();
    go('/exam');
    expect(screen.getByText(/No listening section/)).toBeTruthy();
    await u.click(await screen.findByRole('button', { name: 'Start reading paper 1' }));
    expect(screen.getByRole('timer')).toHaveTextContent('25:00');
    expect(screen.queryByText(/Correct\./)).toBeNull();
    const paper = examPaper(1);
    for (let n = 0; n < paper.length; n++) {
      const radios = await screen.findAllByRole('radio');
      await u.click(radios[n < 17 ? paper[n].answerIndex : (paper[n].answerIndex + 1) % 4]);
      if (n < paper.length - 1) await u.click(screen.getByRole('button', { name: 'Next' }));
    }
    expect(await scan()).toEqual([]);
    await u.click(screen.getByRole('button', { name: 'Hand in' }));
    expect(await screen.findByRole('region', { name: 'Exam result' })).toHaveTextContent('17 / 20 correct, about 42.5 / 50 marks');
    const saved = (await getAttempts('exam-mock-reading-1'))[0];
    expect([saved.score, saved.max, saved.wrongIds?.length]).toEqual([17, 20, 3]);
    expect(computeProgress({ lessons: [], attempts: [saved], srs: [], now: Date.now() }).lastMock?.pct).toBe(85);
  });
  it('asks before handing in with unanswered questions', async () => {
    const u = userEvent.setup();
    go('/exam');
    await u.click(await screen.findByRole('button', { name: 'Start reading paper 2' }));
    await u.click(screen.getByRole('button', { name: 'Hand in' }));
    expect(screen.getByRole('alertdialog')).toHaveTextContent('20 question(s) have no answer');
    await u.click(screen.getByRole('button', { name: 'Keep working' }));
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });
  it('hands the paper in by itself when 25 minutes pass', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    go('/exam');
    fireEvent.click(await screen.findByRole('button', { name: 'Start reading paper 3' }));
    await act(async () => { await vi.advanceTimersByTimeAsync(25 * 60 * 1000 + 2000); });
    expect(await screen.findByRole('region', { name: 'Exam result' })).toHaveTextContent(/Time ran out/);
    expect((await getAttempts('exam-mock-reading-3'))[0].score).toBe(0);
  });
});
