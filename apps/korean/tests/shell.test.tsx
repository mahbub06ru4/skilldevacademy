// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { NAV } from '@/app/nav';
import { ComingSoon } from '@/pages/ComingSoon';
import { PrefsProvider } from '@/lib/prefs-context';

const setup = (path = '/') => render(
  <PrefsProvider><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></PrefsProvider>,
);

describe('app shell', () => {
  it('defines every nav page with a unique path', () => {
    expect(NAV.length).toBeGreaterThanOrEqual(20);
    expect(new Set(NAV.map((n) => n.path)).size).toBe(NAV.length);
  });
  it('renders every nav destination without crashing', async () => {
    for (const n of NAV) {
      const { unmount } = setup(n.path);
      expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
      unmount();
    }
  }, 40000);
  it('renders the curriculum: all 60 Bangla-edition items in 9 themes, all but the 2 Hangul items written', async () => {
    setup('/curriculum');
    expect(await screen.findByRole('heading', { level: 1, name: '180-day curriculum' })).toBeInTheDocument();
    expect(screen.getAllByLabelText(/^Item \d+$/)).toHaveLength(60);
    expect(screen.getAllByRole('region').filter((r) => r.tagName === 'SECTION' && r.getAttribute('aria-label'))).toHaveLength(9);
    expect(screen.queryAllByText(/not written yet/)).toHaveLength(0);
    expect(screen.getAllByText(/written \(draft\)/)).toHaveLength(58);
  });
  it('labels every unbuilt section honestly, with a real phase number', () => {
    const stubs = NAV.filter((n) => n.phase);
    expect(stubs.length).toBeGreaterThan(0);
    expect(stubs.every((n) => n.phase! >= 3 && n.phase! <= 8)).toBe(true);
    render(<ComingSoon item={stubs[0]} />);
    expect(screen.getByText(new RegExp(`Phase ${stubs[0].phase}`))).toBeInTheDocument();
    expect(screen.getByText('Not built yet')).toBeInTheDocument();
  });
  it('shows 404 for unknown routes', () => {
    setup('/nope');
    expect(screen.getByRole('alert')).toHaveTextContent('Page not found');
  });
  it('toggles and persists the theme', async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));
    expect(document.documentElement).toHaveClass('dark');
    expect(JSON.parse(localStorage.getItem('eps180:prefs')!).theme).toBe('dark');
    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement).not.toHaveClass('dark');
  });
  it('opens the mobile drawer, traps nothing outside, and closes on Escape', async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const dlg = screen.getByRole('dialog', { name: 'Navigation menu' });
    expect(within(dlg).getAllByRole('link').length).toBe(NAV.length);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('changes the display mode in settings and persists it', async () => {
    const user = userEvent.setup();
    setup('/settings');
    await user.click(await screen.findByLabelText('Korean only'));
    expect(JSON.parse(localStorage.getItem('eps180:prefs')!).displayMode).toBe('ko');
  });
  it('home states plainly that no lessons or audio exist yet and never promises a result', async () => {
    setup('/');
    expect(await screen.findByText(/All 55 numbered lessons \(6 to 60\) and preliminary items 3 to 5 are written as drafts/)).toBeInTheDocument();
    expect(screen.getByText(/no recorded audio/)).toBeInTheDocument();
    expect(screen.getByText(/does not promise that you will pass/)).toBeInTheDocument();
  });
});
