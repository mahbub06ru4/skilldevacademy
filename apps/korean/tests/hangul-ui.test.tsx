// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { PrefsProvider } from '@/lib/prefs-context';
import { HangulPage } from '@/features/hangul/HangulPage';
import { getAttempts } from '@/lib/db';

afterEach(cleanup);
const view = () => render(<PrefsProvider><HangulPage /></PrefsProvider>);
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));

describe('Hangul page', () => {
  it('shows the honest no-audio notice and the letters', () => {
    view();
    expect(screen.getByText(/No recorded audio yet/)).toBeTruthy();
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
  it('builder composes 한 and has no axe violations on every tab', async () => {
    const u = userEvent.setup();
    view();
    for (const t of screen.getAllByRole('tab')) {
      await u.click(t);
      expect(await scan(), t.textContent ?? '').toEqual([]);
    }
    await u.click(screen.getByRole('tab', { name: 'Syllable blocks' }));
    expect(screen.getByRole('status').textContent).toContain('한');
    expect(screen.getByRole('status').textContent).toContain('han');
  });
  it('arrow keys move between tabs', async () => {
    const u = userEvent.setup();
    view();
    screen.getByRole('tab', { name: 'Letters' }).focus();
    await u.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Syllable blocks' }).getAttribute('aria-selected')).toBe('true');
  });
  it('finishing a practice set saves one attempt', async () => {
    const u = userEvent.setup();
    view();
    await u.click(screen.getByRole('tab', { name: /Practice/ }));
    await u.click(screen.getByRole('button', { name: 'Start Letters' }));
    for (let i = 0; i < 10; i++) {
      const radios = screen.queryAllByRole('radio');
      if (radios.length) await u.click(radios[0]);
      else { const sels = screen.getAllByRole('combobox'); void sels; }
      await u.click(screen.getByRole('button', { name: 'Check answer' }));
      await u.click(screen.getByRole('button', { name: /Next|Finish/ }));
    }
    await waitFor(async () => expect((await getAttempts('hangul-letters')).length).toBe(1));
  });
});
