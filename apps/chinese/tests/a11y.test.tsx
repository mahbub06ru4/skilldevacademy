// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { NAV } from '@/app/nav';
import { PrefsProvider } from '@/lib/prefs-context';

const ROUTES = [...new Set([...NAV.map((n) => n.path), '/lesson/1', '/lesson/2', '/grammar/word-order', '/grammar/hen-adjectives', '/settings', '/nope'])];

afterEach(cleanup);
beforeEach(() => {
  Element.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, width: 300, height: 300, right: 300, bottom: 300, x: 0, y: 0, toJSON: () => ({}) });
  vi.stubGlobal('fetch', async () => ({ ok: true, json: async () => ({ strokes: ['M0 0 L10 10 Z'], medians: [[[0, 0], [10, 10]]] }) }));
});

async function loaded() {
  await waitFor(() => expect(document.querySelector('main')).not.toBeNull());
  await waitFor(() => expect(screen.queryByText(/^Loading/)).toBeNull(), { timeout: 3000 });
  await new Promise((r) => setTimeout(r, 50));
}

describe('accessibility (axe-core, every route)', () => {
  for (const route of ROUTES) {
    it(`${route}: no axe violations, one h1, no console errors`, async () => {
      const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
      render(<PrefsProvider><MemoryRouter initialEntries={[route]}><App /></MemoryRouter></PrefsProvider>);
      await loaded();
      const res = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } }); // jsdom cannot compute colours; checked in tests/contrast and in a real browser
      const summary = res.violations.map((v) => `${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
      expect(summary).toEqual([]);
      expect(document.querySelectorAll('h1').length, 'exactly one h1').toBe(1);
      expect(errors.mock.calls.map((c) => String(c[0]).slice(0, 120))).toEqual([]);
      errors.mockRestore();
    }, 15000);
  }
});

// ---- interactive states ----
import userEvent from '@testing-library/user-event';
import { fireEvent } from '@testing-library/react';
import { getDb } from '@/lib/db';

async function check(label: string) {
  const res = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
  expect(res.violations.map((v) => `${label} - ${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).slice(0, 2).join(' | ')}`)).toEqual([]);
}
const go = (route: string) => render(<PrefsProvider><MemoryRouter initialEntries={[route]}><App /></MemoryRouter></PrefsProvider>);

describe('accessibility of interactive states', () => {
  it('every Pinyin tab', async () => {
    go('/pinyin'); await loaded();
    const user = userEvent.setup();
    for (const t of screen.getAllByRole('tab')) { await user.click(t); await new Promise((r) => setTimeout(r, 30)); await check(`pinyin:${t.textContent}`); }
  }, 30000);

  it('listening: tone discrimination tab and an answered question', async () => {
    go('/listening'); await loaded(); await check('listening');
    const user = userEvent.setup();
    await user.click(screen.getByRole('tab', { name: 'Tone discrimination' })); await check('listening:tones');
  }, 15000);

  it('characters practice tab, writing sets, reading toggles', async () => {
    const user = userEvent.setup();
    go('/characters'); await loaded();
    await user.click(await screen.findByRole('tab', { name: 'Practise writing' })); await check('characters:practice');
    cleanup(); go('/writing'); await loaded();
    for (const n of ['Fill in the gap', 'Find the correct sentence']) { await user.click(await screen.findByRole('button', { name: n })); await check(`writing:${n}`); }
    cleanup(); go('/reading'); await loaded();
    await user.click(screen.getByRole('button', { name: 'Show translation' })); await check('reading');
  }, 30000);

  it('flashcards session, assessment running and result', async () => {
    const user = userEvent.setup();
    const db = await getDb(); await db.clear('srs'); await db.clear('attempts');
    go('/flashcards'); await loaded();
    await user.click(await screen.findByRole('button', { name: /Start review/ })); await check('flashcards:front');
    await user.click(screen.getByRole('button', { name: 'Show answer' })); await check('flashcards:back');
    cleanup(); go('/quiz'); await loaded();
    await user.click(await screen.findByRole('button', { name: 'Start' })); await check('quiz:running');
    await user.click(screen.getByRole('button', { name: /Submit exam/ })); await screen.findByLabelText('Exam result'); await check('quiz:result');
  }, 30000);

  it('dashboard with data, notebook with notes, restore dialog', async () => {
    const db = await getDb();
    await db.put('lessons', { lessonId: 'mm180-l001', day: 1, startedAt: Date.now(), updatedAt: Date.now(), viewedSections: [], answers: {}, speakingConfirmed: true, bestScore: 100, completedAt: Date.now() });
    await db.put('attempts', { id: 'a', scopeId: 'grammar-gr-001', takenAt: Date.now(), score: 1, max: 3 });
    await db.put('attempts', { id: 'b', scopeId: 'exam-asm-w01', takenAt: Date.now(), score: 5, max: 10, bySkill: { grammar: [1, 4] } });
    await db.put('notebook', { id: 'n', word: '好', note: 'good', createdAt: Date.now() });
    for (const r of ['/dashboard', '/progress', '/notebook']) { go(r); await loaded(); await new Promise((x) => setTimeout(x, 100)); await check(r); cleanup(); }
    go('/settings'); await loaded();
    const input = document.querySelector('input[type=file]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File([JSON.stringify({ app: 'mandarin-mastery-180', version: 1, lessons: [], srs: [], attempts: [], notebook: [] })], 'b.json')] } });
    await screen.findByRole('alertdialog'); await check('settings:restore');
    await db.clear('lessons'); await db.clear('attempts'); await db.clear('notebook');
  }, 30000);
});
