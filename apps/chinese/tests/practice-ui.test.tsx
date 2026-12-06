// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAllSrs, getAttempts, getDb } from '@/lib/db';

const open = (p: string) => render(<PrefsProvider><MemoryRouter initialEntries={[p]}><App /></MemoryRouter></PrefsProvider>);
beforeEach(async () => { const db = await getDb(); await db.clear('srs'); await db.clear('attempts'); });
afterEach(cleanup);

describe('Flashcards', () => {
  it('reviews cards with the keyboard, saves schedules, and requeues Again cards', async () => {
    const user = userEvent.setup();
    open('/flashcards');
    const start = await screen.findByRole('button', { name: /Start review \(10 cards\)/ });
    expect(screen.getByText('Due now: 0')).toBeInTheDocument();
    await user.click(start);
    expect(screen.getByText('10 left · 0 done')).toBeInTheDocument();
    const card = screen.getByLabelText(/Flashcard/);
    card.focus();
    await user.keyboard(' ');
    expect(await screen.findByTestId('card-back')).toBeInTheDocument();
    await user.keyboard('1'); // Again: card goes to the back of the queue
    expect(await screen.findByText('10 left · 1 done')).toBeInTheDocument();
    await user.keyboard(' '); await user.keyboard('3'); // Good
    expect(await screen.findByText('9 left · 2 done')).toBeInTheDocument();
    const saved = await getAllSrs();
    expect(saved).toHaveLength(2);
    expect(saved.map((c) => c.intervalDays).sort()).toEqual([0, 1]);
    expect(saved.every((c) => c.itemId.startsWith('vocab:'))).toBe(true);
  });

  it('shows the Characters deck and the meaning-first direction', async () => {
    const user = userEvent.setup();
    open('/flashcards');
    await user.click(await screen.findByRole('button', { name: 'Characters' }));
    expect(screen.getByText(/Started: 0\/41/)).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Show first'), 'en');
    await user.click(screen.getByRole('button', { name: /Start review/ }));
    await user.click(screen.getByRole('button', { name: 'Show answer' }));
    expect(within(screen.getByTestId('card-back')).getByText(/^[一-鿿]$/)).toBeInTheDocument(); // the character is revealed on the back
  });

  it('finishing a one-card review shows the summary; nothing due afterwards for that card', async () => {
    const db = await getDb();
    const user = userEvent.setup();
    // Mark all but one word as reviewed far in the future so the session has a single card.
    const { loadVocab } = await import('@/lib/content');
    const ids = [...(await loadVocab()).keys()];
    for (const id of ids.slice(1)) await db.put('srs', { itemId: `vocab:${id}`, dueAt: Date.now() + 5 * 86400000, intervalDays: 5, ease: 2.5, reps: 3 });
    open('/flashcards');
    await user.click(await screen.findByRole('button', { name: /Start review \(1 card\)/ }));
    await user.click(screen.getByRole('button', { name: 'Show answer' }));
    await user.click(screen.getByRole('button', { name: /3\. Good/ }));
    expect(await screen.findByText('Session complete')).toBeInTheDocument();
    expect(screen.getByText(/1 review, 0 marked Again/)).toBeInTheDocument();
  });
});

describe('Writing practice', () => {
  it('translation accepts Pinyin with numbers, gives feedback on a wrong answer, and saves the score', async () => {
    const user = userEvent.setup();
    open('/writing');
    await screen.findByRole('heading', { name: 'Writing and sentence practice' });
    const t = (n: number) => within(screen.getByTestId(`q-eq-t-${n}`));
    await user.type(t(1).getByRole('textbox'), 'wo3 he1 shui3'); await user.click(t(1).getByRole('button', { name: 'Check answer' }));
    await vi.waitFor(() => expect(t(1).getByText('Correct')).toBeInTheDocument());
    await user.type(t(2).getByRole('textbox'), '她是学生'); await user.click(t(2).getByRole('button', { name: 'Check answer' }));
    await vi.waitFor(() => expect(t(2).getByText('Not quite')).toBeInTheDocument());
    const rest: [number, string][] = [[3, '我不是学生'], [4, '你喝茶吗'], [5, '他是我的老师']];
    for (const [n, a] of rest) { await user.type(t(n).getByRole('textbox'), a); await user.click(t(n).getByRole('button', { name: 'Check answer' })); }
    expect(await screen.findByText(/Score 4\/5/)).toBeInTheDocument();
    await vi.waitFor(async () => expect((await getAttempts('ex-translation')).length).toBe(1));
  });

  it('fill-in-the-gap and error-correction sets work, and lesson writing tasks are offered', async () => {
    const user = userEvent.setup();
    open('/writing');
    await user.click(await screen.findByRole('button', { name: 'Fill in the gap' }));
    const f = within(screen.getByTestId('q-eq-f-2'));
    await user.click(f.getByLabelText('是')); await user.click(f.getByRole('button', { name: 'Check answer' }));
    expect(f.getByText('Not quite')).toBeInTheDocument();
    expect(f.getByText(/Adjectives take 很/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Find the correct sentence' }));
    const e = within(screen.getByTestId('q-eq-e-1'));
    await user.click(e.getByLabelText('我很高。')); await user.click(e.getByRole('button', { name: 'Check answer' }));
    expect(e.getByText('Correct')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Day 1:/ })).toBeInTheDocument();
  });
});

describe('Reading practice', () => {
  it('shows the passage with Pinyin by default, hides the translation until asked, and scores questions', async () => {
    const user = userEvent.setup();
    open('/reading');
    expect(await screen.findByRole('heading', { name: 'Reading practice' })).toBeInTheDocument();
    expect(screen.getByText(/Wǒ xué Zhōngwén/)).toBeInTheDocument();
    expect(screen.queryByText(/I am learning Chinese\. He speaks/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show translation' }));
    expect(screen.getByText(/I am learning Chinese\. He speaks/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Hide Pinyin' }));
    expect(screen.queryByText(/Wǒ xué Zhōngwén/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Day 2' }));
    expect(screen.getAllByTestId(/^q-/).length).toBeGreaterThan(0);
  });
});
