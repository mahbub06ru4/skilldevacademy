// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import type { QuizAttempt } from '@skilldev/core';
import { App } from '@/app/App';
import { NAV } from '@/app/nav';
import { PrefsProvider } from '@/lib/prefs-context';
import { getDb } from '@/lib/db';
import { TEACHING_DAYS } from '@/data/curriculum/bd-edition';
import { ALL_QUESTIONS } from '@/data/lessons';
import { analyse, retrySet, weakAreaSet } from '@/features/final/errors';
import { FINAL_DAYS, FINAL_TEACHING } from '@/features/final/plan';
import { EXAM_PAPERS } from '@/features/assess/sets';

afterEach(cleanup);
beforeEach(async () => { const db = await getDb(); for (const s of ['lessons', 'srs', 'attempts', 'notebook'] as const) await db.clear(s); });
const go = (r: string) => render(<PrefsProvider><MemoryRouter initialEntries={[r]}><App /></MemoryRouter></PrefsProvider>);
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));
const ids = (unit: string) => ALL_QUESTIONS.filter((q) => q.unitId === unit).map((q) => q.id);
const att = (id: string, takenAt: number, wrong: string[], right: string[] | undefined, scopeId = 'quiz-daily'): QuizAttempt => ({ id, scopeId, takenAt, score: right?.length ?? 0, max: wrong.length + (right?.length ?? 0), wrongIds: wrong, ...(right ? { rightIds: right } : {}) });

describe('final month plan', () => {
  it('covers days 151 to 180 exactly once, with lesson 60, five papers, four weekly tests and the monthly test', () => {
    expect(FINAL_DAYS.map((d) => d.day)).toEqual(Array.from({ length: 30 }, (_, i) => 151 + i));
    expect(FINAL_DAYS.filter((d) => d.kind === 'weekly').map((d) => d.day)).toEqual([157, 164, 171, 178]);
    expect(FINAL_DAYS.filter((d) => d.kind === 'weekly').map((d) => d.week)).toEqual([21, 22, 23, 24]);
    expect(FINAL_DAYS.filter((d) => d.kind === 'mock').map((d) => d.paper)).toEqual(Array.from({ length: EXAM_PAPERS }, (_, i) => i + 1));
    expect(FINAL_DAYS.filter((d) => d.kind === 'lesson').map((d) => d.day)).toEqual([151, 152]);
    expect(FINAL_DAYS[29]).toMatchObject({ day: 180, kind: 'monthly' });
    // every non-revision day of the month is a teaching day, as in the curriculum calendar
    expect(FINAL_DAYS.filter((d) => d.kind !== 'weekly' && d.kind !== 'monthly').map((d) => d.day)).toEqual(FINAL_TEACHING);
    expect(FINAL_TEACHING.every((d) => TEACHING_DAYS.includes(d))).toBe(true);
  });
  it('every mock paper is followed by an error-analysis day, and every link goes to a real page', () => {
    for (const m of FINAL_DAYS.filter((d) => d.kind === 'mock')) {
      const next = FINAL_DAYS.find((d) => d.day > m.day && d.kind !== 'weekly')!;
      expect(next.kind, `after paper ${m.paper}`).toBe('errors');
    }
    const paths = new Set([...NAV.map((n) => n.path), '/lesson/60']);
    for (const d of FINAL_DAYS) expect(paths.has(d.to), d.to).toBe(true);
  });
});

describe('error analysis', () => {
  const a = ids('l06'), b = ids('l07');
  it('a mistake stays open until a later attempt gets it right', () => {
    const attempts = [att('1', 10, [a[0], a[1]], [a[2]]), att('2', 20, [], [a[0]])];
    const s = analyse(attempts);
    expect(s.open.map((q) => q.id)).toEqual([a[1]]);
    expect(analyse([att('1', 10, [a[0]], [a[1]]), att('2', 20, [a[0]], [])]).open.map((q) => q.id)).toEqual([a[0]]);
  });
  it('old attempts without right answers add mistakes but cannot clear them; unknown ids and ordering are handled', () => {
    const s = analyse([att('2', 20, [], [a[0]]), att('1', 10, [a[0], 'hangul-x-1'], undefined)]);
    expect(s.open).toEqual([]); // a[0]: wrong at 10, right at 20 (sorted by time)
    const s2 = analyse([att('1', 10, [a[0]], undefined), att('2', 20, [b[0]], undefined)]);
    expect(s2.open.map((q) => q.id)).toEqual([b[0], a[0]]); // most recent first
  });
  it('flags lessons under 70% with at least 3 answers, and builds the weak-area quiz from mistakes then weak lessons', () => {
    const s = analyse([att('1', 10, [a[0], a[1], a[2]], [a[3]]), att('2', 20, [], b.slice(0, 5))]);
    expect(s.weakLessons).toEqual([{ unit: 6, correct: 1, total: 4, pct: 25 }]);
    const w = weakAreaSet(s);
    expect(w.length).toBe(ids('l06').length); // 3 open mistakes, then the rest of lesson 6
    expect(w.slice(0, 3).map((q) => q.id).sort()).toEqual([a[0], a[1], a[2]].sort());
    expect(new Set(w.map((q) => q.id)).size).toBe(w.length);
    expect(retrySet(s)).toHaveLength(3);
    expect(weakAreaSet(analyse([]))).toEqual([]);
  });
});

describe('error review page', () => {
  it('says so when there is nothing yet, then lists mistakes and clears one by retrying', async () => {
    const user = userEvent.setup();
    go('/errors');
    expect((await screen.findByTestId('none')).textContent).toMatch(/No attempts saved yet/);
    cleanup();
    const q = ids('l06')[0];
    await (await getDb()).put('attempts', att('x', Date.now() - 5000, [q], []));
    go('/errors');
    await waitFor(() => expect(screen.getByTestId('open-count').textContent).toBe('(1)'));
    expect(screen.getAllByTestId('open-q')).toHaveLength(1);
    expect(await scan()).toEqual([]);
    await user.click(screen.getByRole('button', { name: /^Retry 1 mistake/ }));
    const radios = await screen.findAllByRole('radio');
    const question = ALL_QUESTIONS.find((x) => x.id === q)!;
    await user.click(radios[question.answerIndex]);
    await user.click(screen.getByRole('button', { name: 'Check answer' }));
    await user.click(screen.getByRole('button', { name: 'Finish' }));
    await screen.findByRole('region', { name: 'Result' });
    await user.click(screen.getByRole('button', { name: 'Back' }));
    await waitFor(() => expect(screen.getByTestId('open-count').textContent).toBe('(0)'));
  }, 30000);
});

describe('final month page', () => {
  it('shows 30 days, marks taken papers done, and builds a report from saved data', async () => {
    go('/final');
    await screen.findByRole('heading', { level: 1, name: /Final month/ });
    await waitFor(() => expect(screen.getByTestId('r-mocks').textContent).toBe('0'));
    expect(screen.getAllByTestId('day')).toHaveLength(30);
    expect(screen.getByTestId('focus').textContent).toMatch(/Take a timed practice exam/);
    expect(await scan()).toEqual([]);
    cleanup();
    await (await getDb()).put('attempts', { id: 'm1', scopeId: 'exam-mock-reading-1', takenAt: Date.now(), score: 8, max: 20, bySkill: { vocabulary: [3, 6], grammar: [3, 8], reading: [2, 6] }, wrongIds: ids('l06').slice(0, 2), rightIds: [] });
    go('/final');
    await waitFor(() => expect(screen.getByTestId('r-mocks').textContent).toBe('1'));
    expect(screen.getByTestId('r-open').textContent).toBe('2');
    const day153 = screen.getAllByTestId('day').find((d) => d.getAttribute('data-day') === '153')!;
    expect(within(day153).getByText(/done/)).toBeTruthy();
    expect(screen.getByTestId('focus').textContent).toMatch(/open mistakes/);
    expect(await scan()).toEqual([]);
  }, 30000);
});
