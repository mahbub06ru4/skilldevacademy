// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getDb } from '@/lib/db';
import { ALL_VOCAB } from '@/data/lessons';
import { buildQueue, cardId, newCard, previewDays, review, studyWords, NEW_PER_SESSION } from '@/features/flashcards/srs';
import { computeProgress } from '@/features/progress/stats';

const DAY = 86_400_000;
const now = 1_800_000_000_000;
afterEach(cleanup);
beforeEach(async () => { await (await getDb()).clear('srs'); });
const go = () => render(<PrefsProvider><MemoryRouter initialEntries={['/flashcards']}><App /></MemoryRouter></PrefsProvider>);

describe('scheduler', () => {
  it('good: 1 day, then 3 days, then grows by the ease factor', () => {
    let c = review(newCard('vocab:x', now), 'good', now);
    expect([c.intervalDays, c.reps, c.dueAt]).toEqual([1, 1, now + DAY]);
    c = review(c, 'good', now);
    expect(c.intervalDays).toBe(3);
    c = review(c, 'good', now);
    expect(c.intervalDays).toBe(Math.round(3 * 2.5));
  });
  it('again resets the card and keeps it due now; ease never falls below 1.3', () => {
    let c = review(review(newCard('vocab:x', now), 'good', now), 'good', now);
    c = review(c, 'again', now);
    expect([c.reps, c.intervalDays, c.dueAt]).toEqual([0, 0, now]);
    for (let i = 0; i < 20; i++) c = review(c, 'again', now);
    expect(c.ease).toBe(1.3);
  });
  it('easy goes further than good, hard less far', () => {
    const base = review(review(newCard('vocab:x', now), 'good', now), 'good', now);
    const [h, g, e] = (['hard', 'good', 'easy'] as const).map((x) => review(base, x, now).intervalDays);
    expect(h).toBeLessThan(g);
    expect(g).toBeLessThan(e);
    expect(previewDays(base, 'again', now)).toBe(0);
  });
});

describe('study words', () => {
  it('merges a word taught twice with the same meaning, but keeps different meanings apart', () => {
    const w = studyWords(ALL_VOCAB);
    expect(w.length).toBeLessThan(ALL_VOCAB.length);
    expect(w.filter((v) => v.ko === '책')).toHaveLength(1);
    expect(w.filter((v) => v.ko === '보내다').map((v) => v.en).sort()).toEqual(['to send', 'to spend (time)']);
    expect(w.filter((v) => v.ko === '괜찮다')).toHaveLength(1);
    // the first lesson that teaches a word is the one kept
    expect(w.find((v) => v.ko === '책')!.unitId).toBe('l03');
  });
});

describe('queue', () => {
  it('offers at most 10 new words, in lesson order, and due cards first when overdue', () => {
    const q = buildQueue(ALL_VOCAB, [], now);
    expect(q.due).toEqual([]);
    expect(q.fresh).toHaveLength(NEW_PER_SESSION);
    expect(q.fresh.map((v) => v.id)).toEqual(ALL_VOCAB.slice(0, 10).map((v) => v.id));
    const saved = [
      { ...newCard(cardId(ALL_VOCAB[3]), now), dueAt: now - 2 * DAY },
      { ...newCard(cardId(ALL_VOCAB[1]), now), dueAt: now - 5 * DAY },
      { ...newCard(cardId(ALL_VOCAB[2]), now), dueAt: now + DAY },
      newCard('vocab:gone', now - 1),
    ];
    const q2 = buildQueue(ALL_VOCAB, saved, now);
    expect(q2.due.map((v) => v.id)).toEqual([ALL_VOCAB[1].id, ALL_VOCAB[3].id]);
    expect(q2.fresh.some((v) => [1, 2, 3].some((i) => ALL_VOCAB[i].id === v.id))).toBe(false);
  });
});

describe('flashcards page', () => {
  it('runs a session: reveal, grade, save, and feed the dashboard stats', async () => {
    const user = userEvent.setup();
    go();
    await screen.findByRole('heading', { name: 'Flashcards' });
    await waitFor(() => expect(screen.getByTestId('counts').textContent).toMatch(/0 due for review, 10 new words/));
    await user.click(screen.getByRole('button', { name: 'Start session' }));
    expect(screen.queryByRole('button', { name: 'Good' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Show answer' }));
    expect(await scan()).toEqual([]);
    await user.click(screen.getByRole('button', { name: /^Good/ }));
    await waitFor(async () => expect(await (await getDb()).getAll('srs')).toHaveLength(1));
    // an "Again" card returns to the same session
    await user.click(await screen.findByRole('button', { name: 'Show answer' }));
    await user.click(screen.getByRole('button', { name: /^Again/ }));
    expect(await screen.findByText(/9 cards left/)).toBeTruthy();
    // finish the rest
    for (let i = 0; i < 40 && !screen.queryByTestId('finished'); i++) {
      await user.click(await screen.findByRole('button', { name: 'Show answer' }));
      await user.click(screen.getByRole('button', { name: /^Good/ }));
      await waitFor(() => expect(screen.queryByRole('button', { name: /^Good/ })).toBeNull());
    }
    expect(screen.getByTestId('finished').textContent).toMatch(/Session finished/);
    const saved = await (await getDb()).getAll('srs');
    expect(saved).toHaveLength(10);
    expect(computeProgress({ lessons: [], attempts: [], srs: saved, now: Date.now() }).vocabStarted).toBe(10);
    await user.click(screen.getByRole('button', { name: 'Back to flashcards' }));
    await waitFor(() => expect(screen.getByTestId('counts').textContent).toMatch(/0 due for review, 10 new words/));
  }, 30000);

  it('shows an empty state when nothing is left to study', async () => {
    const db = await getDb();
    for (const v of ALL_VOCAB) await db.put('srs', { ...newCard(cardId(v), Date.now()), dueAt: Date.now() + 30 * DAY, intervalDays: 30, reps: 5 });
    go();
    await waitFor(() => expect(screen.getByTestId('counts').textContent).toMatch(/^0 due for review, 0 new/));
    expect(screen.queryByRole('button', { name: 'Start session' })).toBeNull();
    expect(screen.getByText(/Nothing to study here/)).toBeTruthy();
  }, 30000);
});

const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));
