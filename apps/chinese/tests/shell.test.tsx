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
  it('defines all 20 required pages with unique paths', () => {
    expect(NAV).toHaveLength(20);
    expect(new Set(NAV.map((n) => n.path)).size).toBe(20);
  });
  it('renders every nav destination without crashing', async () => {
    for (const n of NAV) {
      const { unmount } = setup(n.path);
      expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
      unmount();
    }
  }, 40000);
  it('renders the curriculum: 6 months and 180 days', async () => {
    setup('/curriculum');
    expect(await screen.findByRole('heading', { name: /Month 6:/ })).toBeInTheDocument();
    expect(screen.getAllByText(/^Day \d+$/)).toHaveLength(180);
  });
  it('has no unbuilt sections left, and the stub component still says so honestly', () => {
    expect(NAV.filter((n) => n.phase)).toEqual([]);
    render(<ComingSoon item={{ path: '/x', label: 'Future', icon: NAV[0].icon, group: 'Learn', phase: 12, blurb: 'later' }} />);
    expect(screen.getByText(/Phase 12/)).toBeInTheDocument();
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
    expect(JSON.parse(localStorage.getItem('mm180:prefs')!).theme).toBe('dark');
    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement).not.toHaveClass('dark');
  });
  it('opens the mobile drawer, traps nothing outside, and closes on Escape', async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const dlg = screen.getByRole('dialog', { name: 'Navigation menu' });
    expect(within(dlg).getAllByRole('link').length).toBe(20);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('changes explanation language in settings', async () => {
    const user = userEvent.setup();
    setup('/settings');
    await user.click(screen.getByLabelText('English', { exact: true }));
    expect(JSON.parse(localStorage.getItem('mm180:prefs')!).explanationLanguage).toBe('en');
  });
});
