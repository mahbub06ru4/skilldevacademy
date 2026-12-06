// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts, getDb } from '@/lib/db';
import { ExamRunner, fmtTime } from '@/features/assess/Exam';
import { loadAssessData } from '@/features/assess/AssessmentsPage';
import { pick } from '@/features/assess/engine';

const open = (p: string) => render(<PrefsProvider><MemoryRouter initialEntries={[p]}><App /></MemoryRouter></PrefsProvider>);
beforeEach(async () => { const db = await getDb(); await db.clear('attempts'); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

async function answerFirstOption(user: ReturnType<typeof userEvent.setup>, id: string, kind: string, options: string[], pickOpt: string) {
  const q = within(screen.getByTestId(`q-${id}`));
  if (kind === 'mcq') { await user.click(q.getByLabelText(pickOpt)); }
  else await user.type(q.getByRole('textbox'), pickOpt);
  await user.click(q.getByRole('button', { name: 'Check answer' }));
  void options;
}

describe('daily quiz', () => {
  it('shows no marking until submit, then a transparent report, review, and saves detail', async () => {
    const user = userEvent.setup();
    const { bank } = await loadAssessData();
    open('/quiz');
    await user.click(await screen.findByRole('button', { name: 'Start' }));
    expect(screen.getByText('Answered 0/10')).toBeInTheDocument();
    const cards = screen.getAllByTestId(/^q-/);
    expect(cards).toHaveLength(10);
    // answer the first mcq wrongly: feedback must NOT be shown
    const firstId = cards[0].getAttribute('data-testid')!.slice(2);
    const item = bank.find((b) => b.q.id === firstId)!;
    if (item.q.kind === 'mcq') {
      const wrong = item.q.options!.find((o) => o !== item.q.answer[0])!;
      await answerFirstOption(user, firstId, 'mcq', item.q.options!, wrong);
      expect(within(cards[0]).queryByText('Not quite')).toBeNull();
      expect(within(cards[0]).queryByText('Correct')).toBeNull();
      expect(within(cards[0]).getByText(/Answer recorded/)).toBeInTheDocument();
      expect(screen.getByText('Answered 1/10')).toBeInTheDocument();
    }
    await user.click(screen.getByRole('button', { name: /Submit exam \(\d+ unanswered\)/ }));
    const res = await screen.findByLabelText('Exam result');
    expect(within(res).getByText(/^Score 0\/10 \(0%\)/)).toBeInTheDocument();
    expect(within(res).getByText(/Below this course's practice pass mark of 70%/)).toBeInTheDocument();
    expect(within(res).getByText(/not an HSK or any official score/)).toBeInTheDocument();
    expect(screen.getByText('What to review')).toBeInTheDocument();
    expect(screen.getAllByTestId(/^review-/)).toHaveLength(10);
    await vi.waitFor(async () => expect((await getAttempts('exam-daily')).length).toBe(1));
    const a = (await getAttempts('exam-daily'))[0];
    expect(a).toMatchObject({ score: 0, max: 10 });
    expect(a.wrongIds).toHaveLength(10);
    expect(Object.values(a.bySkill!).reduce((n, [, t]) => n + t, 0)).toBe(10);
  });
});

describe('weekly / monthly / mock lists', () => {
  it('Week 1 is startable and later weeks are honestly unavailable', async () => {
    open('/weekly');
    expect(await screen.findByText('Weekly assessment 1')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Unavailable' })).toHaveLength(23);
    expect(screen.getAllByRole('button', { name: 'Start' })).toHaveLength(1);
    expect(screen.getByText(/lessons written for Days 1, 2, 3 only \(3 of 7\)/)).toBeInTheDocument();
    expect(screen.getAllByText(/lessons for this period are not written yet/).length).toBe(23);
  });
  it('mock page says unofficial, shows the time limit, and never claims an HSK level', async () => {
    open('/hsk-mock');
    expect(await screen.findByText(/Unofficial: it is not an HSK exam, does not predict an HSK level/)).toBeInTheDocument();
    expect(screen.getAllByText(/30 min/).length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/HSK ?[1-6]\b(?!\.)/);
  });
});

describe('timed exam', () => {
  it('formats time and auto-submits when the timer reaches zero, scoring unanswered as 0', async () => {
    expect(fmtTime(125)).toBe('2:05');
    const { bank } = await loadAssessData();
    const items = pick(bank, 5, 1);
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(<PrefsProvider><MemoryRouter><ExamRunner scopeId="exam-timer-test" title="Timer test" items={items} timeMin={1} onClose={() => {}} /></MemoryRouter></PrefsProvider>);
    expect(screen.getByLabelText('Time left 1:00')).toBeInTheDocument();
    await act(async () => { await vi.advanceTimersByTimeAsync(61_000); });
    expect(await screen.findByLabelText('Exam result')).toBeInTheDocument();
    expect(screen.getByText(/Score 0\/5/)).toBeInTheDocument();
    expect(screen.getByText(/5 unanswered/)).toBeInTheDocument();
  });
});
