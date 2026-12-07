// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { NAV } from '@/app/nav';
import { PrefsProvider } from '@/lib/prefs-context';
import { getDb } from '@/lib/db';

const ROUTES = [...new Set([...NAV.map((n) => n.path), '/lesson/1', '/lesson/3', '/settings', '/nope'])];

afterEach(cleanup);

async function loaded() {
  await waitFor(() => expect(document.querySelector('main')).not.toBeNull());
  await waitFor(() => expect(screen.queryByText(/^Loading/)).toBeNull(), { timeout: 3000 });
  await new Promise((r) => setTimeout(r, 50));
}
const go = (route: string) => render(<PrefsProvider><MemoryRouter initialEntries={[route]}><App /></MemoryRouter></PrefsProvider>);
// jsdom cannot compute colours; contrast is checked in tests/contrast and in a real browser.
const scan = () => axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
const summarise = (res: Awaited<ReturnType<typeof scan>>) => res.violations.map((v) => `${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);

describe('accessibility (axe-core, every route)', () => {
  for (const route of ROUTES) {
    it(`${route}: no axe violations, one h1, no console errors`, async () => {
      const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
      go(route);
      await loaded();
      expect(summarise(await scan())).toEqual([]);
      expect(document.querySelectorAll('h1').length, 'exactly one h1').toBe(1);
      expect(errors.mock.calls.map((c) => String(c[0]).slice(0, 120))).toEqual([]);
      errors.mockRestore();
    }, 15000);
  }
});

describe('accessibility of interactive states', () => {
  it('open drawer, dashboard with data, and the restore dialog', async () => {
    const user = userEvent.setup();
    go('/'); await loaded();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(summarise(await scan())).toEqual([]);
    cleanup();

    const db = await getDb();
    const now = Date.now();
    await db.put('lessons', { lessonId: 'eps-l001', day: 1, startedAt: now, updatedAt: now, viewedSections: [], answers: {}, speakingConfirmed: true, bestScore: 100, completedAt: now });
    await db.put('attempts', { id: 'x', scopeId: 'exam-regular-1', takenAt: now, score: 20, max: 40, bySkill: { reading: [8, 20], listening: [12, 20] } });
    go('/dashboard'); await loaded(); await screen.findByTestId('mock');
    expect(summarise(await scan())).toEqual([]);
    cleanup();

    go('/settings'); await loaded();
    const input = document.querySelector('input[type=file]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File([JSON.stringify({ app: 'eps-korean-mastery-180', version: 1, lessons: [], srs: [], attempts: [], notebook: [] })], 'b.json')] } });
    await screen.findByRole('alertdialog');
    expect(summarise(await scan())).toEqual([]);
    await db.clear('lessons'); await db.clear('attempts');
  }, 30000);
});
