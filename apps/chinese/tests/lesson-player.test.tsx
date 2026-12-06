// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { SECTION_KEYS, SECTION_LABELS, type Lesson, type Question } from '@skilldev/core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getDb, getLessonProgress } from '@/lib/db';
import { loadContent } from '../scripts/validate/index';

const lessons = loadContent().lessons as Lesson[];
type User = ReturnType<typeof userEvent.setup>;

const open = (day: number) =>
  render(<PrefsProvider><MemoryRouter initialEntries={[`/lesson/${day}`]}><App /></MemoryRouter></PrefsProvider>);
const doneRecord = (lessonId: string, day: number) => ({
  lessonId, day, startedAt: 1, updatedAt: 1, viewedSections: [], answers: {}, speakingConfirmed: false, bestScore: 0, completedAt: 1,
});

beforeEach(async () => { cleanup(); const db = await getDb(); await db.clear('lessons'); });

async function answer(user: User, q: Question, correct: boolean) {
  const box = within(await screen.findByTestId(`q-${q.id}`));
  const right = q.answer[0];
  if (q.kind === 'mcq') {
    const wrong = q.options!.find((o) => o !== right)!;
    await user.click(box.getByLabelText(correct ? right : wrong));
  } else if (q.kind === 'typed') {
    await user.type(box.getByRole('textbox'), correct ? right : 'zzz');
  } else {
    const seq = correct ? q.answer : [...q.answer].reverse();
    for (const t of seq) {
      const btns = box.getAllByRole('button', { name: t }).filter((b) => !b.closest('[aria-label="Your order"]') && !(b as HTMLButtonElement).disabled);
      await user.click(btns[0]);
    }
  }
  await user.click(box.getByRole('button', { name: 'Check answer' }));
}

const goTo = (user: User, key: (typeof SECTION_KEYS)[number]) =>
  user.click(screen.getAllByRole('button', { name: new RegExp(SECTION_LABELS[key]) })[0]);

describe('lesson player', () => {
  it('locks Day 2 until Day 1 is complete, and shows unwritten days honestly', async () => {
    open(2);
    expect(await screen.findByText('Locked')).toBeInTheDocument();
    cleanup();
    const db = await getDb();
    for (const d of [1, 2, 3, 4]) await db.put('lessons', doneRecord(`mm180-l00${d}`, d));
    open(5);
    expect(await screen.findByText('Lesson content not written yet')).toBeInTheDocument();
  });

  it('lists all 19 sections; Day 1 cannot be completed by opening or by wrong answers', async () => {
    const user = userEvent.setup();
    open(1);
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Welcome');
    expect(screen.getAllByRole('option')).toHaveLength(19);
    for (let i = 0; i < 18; i++) await user.click(screen.getByRole('button', { name: /Next/ }));
    expect(screen.getByRole('button', { name: 'Complete lesson' })).toBeDisabled();
    for (const q of lessons[0].assessment) await answer(user, q, false);
    expect(screen.getAllByText('Not quite')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Complete lesson' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Retake assessment' })).toBeInTheDocument();
  });

  it('completes Day 1 only after criteria are met, persists it, and unlocks Day 2', async () => {
    const user = userEvent.setup();
    const l = lessons[0];
    open(1);
    await screen.findByRole('heading', { level: 1 });
    for (const key of SECTION_KEYS) {
      if (key === 'listening') for (const q of l.listening) await answer(user, q, true);
      if (key === 'reading') for (const q of l.reading.questions) await answer(user, q, true);
      if (key === 'writing') for (const q of l.writing) await answer(user, q, true);
      if (key === 'speaking') await user.click(screen.getByRole('checkbox'));
      if (key === 'assessment') {
        expect(screen.getByRole('button', { name: 'Complete lesson' })).toBeDisabled();
        for (const q of l.assessment) await answer(user, q, true);
        const btn = screen.getByRole('button', { name: 'Complete lesson' });
        await waitFor(() => expect(btn).toBeEnabled());
        await user.click(btn);
        expect(await screen.findByText('Lesson complete.')).toBeInTheDocument();
      } else await user.click(screen.getByRole('button', { name: /Next/ }));
    }
    const saved = await getLessonProgress(l.id);
    expect(saved?.completedAt).toBeTruthy();
    expect(saved?.bestScore).toBe(100);
    expect(saved?.viewedSections.length).toBe(19);

    cleanup();
    open(2); // state reloaded from IndexedDB: Day 2 is now open
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('four tones');
  });

  it('gives feedback on a wrong practice answer and allows retry', async () => {
    const user = userEvent.setup();
    open(1);
    await screen.findByRole('heading', { level: 1 });
    await goTo(user, 'writing');
    const q = lessons[0].writing[0];
    await answer(user, q, false);
    const box = within(screen.getByTestId(`q-${q.id}`));
    expect(box.getByText('Not quite')).toBeInTheDocument();
    expect(box.getByText(/Correct answer/)).toBeInTheDocument();
    await user.click(box.getByRole('button', { name: 'Try again' }));
    await answer(user, q, true);
    expect(within(screen.getByTestId(`q-${q.id}`)).getByText('Correct')).toBeInTheDocument();
  });

  it('accepts numbered Pinyin for a typed answer', async () => {
    const user = userEvent.setup();
    open(1);
    await screen.findByRole('heading', { level: 1 });
    await goTo(user, 'writing');
    const box = within(screen.getByTestId('q-zh-q-0105'));
    await user.type(box.getByRole('textbox'), 'han4zi4');
    await user.click(box.getByRole('button', { name: 'Check answer' }));
    expect(box.getByText('Correct')).toBeInTheDocument();
  });
});
