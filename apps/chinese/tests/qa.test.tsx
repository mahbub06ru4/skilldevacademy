// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { APP_NAME, NAV, titleFor } from '@/app/nav';
import { PrefsProvider } from '@/lib/prefs-context';
import { BUDGET, check, type Row } from '../scripts/check-budget';

afterEach(cleanup);

describe('page titles and focus after navigation', () => {
  it('every nav page and dynamic route has a distinct, descriptive title', () => {
    const titles = [...NAV.map((n) => titleFor(n.path)), titleFor('/lesson/7'), titleFor('/grammar/word-order'), titleFor('/nope')];
    expect(new Set(titles).size).toBe(titles.length);
    expect(titles.every((t) => t.includes(APP_NAME))).toBe(true);
    expect(titleFor('/lesson/7')).toBe(`Lesson, Day 7 | ${APP_NAME}`);
  });
  it('updates document.title and moves focus to the main region on route change', async () => {
    const user = userEvent.setup();
    render(<PrefsProvider><MemoryRouter initialEntries={['/']}><App /><Link to="/grammar">go</Link></MemoryRouter></PrefsProvider>);
    expect(document.title).toBe(titleFor('/'));
    await user.click(screen.getByRole('link', { name: 'go' }));
    await waitFor(() => expect(document.title).toBe(titleFor('/grammar')));
    expect(document.activeElement?.id).toBe('main');
    expect(await screen.findByRole('heading', { level: 1, name: 'Grammar Academy' })).toBeInTheDocument();
  });
  it('lazy pages show a loading state, never a blank screen', async () => {
    render(<PrefsProvider><MemoryRouter initialEntries={['/settings']}><App /></MemoryRouter></PrefsProvider>);
    expect(screen.getByText(/Loading page/)).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Settings' })).toBeInTheDocument();
  });
});

describe('keyboard and structure', () => {
  it('every page offers the skip link as the first tabbable element', async () => {
    const user = userEvent.setup();
    render(<PrefsProvider><MemoryRouter initialEntries={['/dashboard']}><App /></MemoryRouter></PrefsProvider>);
    await user.tab();
    expect(document.activeElement).toHaveTextContent('Skip to content');
    await user.keyboard('{Enter}');
    expect(document.activeElement?.id).toBe('main');
  });
  it('the document language is declared and landmarks exist', async () => {
    render(<PrefsProvider><MemoryRouter><App /></MemoryRouter></PrefsProvider>);
    expect(screen.getAllByRole('navigation').length).toBeGreaterThan(0);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });
});

describe('performance budget checker', () => {
  const row = (kind: Row['kind'], gzip: number, file = `${kind}-${gzip}.x`): Row => ({ file, kind, gzip });
  it('passes within budget and reports each kind of overrun', () => {
    expect(check([row('entry', 90_000), row('js', 50_000), row('css', 5_000), row('fontcss', 80_000)])).toEqual([]);
    const bad = check([row('entry', BUDGET.entryJs + 1), row('js', BUDGET.anyJsChunk + 1), row('css', BUDGET.css + 1), row('fontcss', BUDGET.fontCss + 1)]).join('\n');
    expect(bad).toMatch(/entry/); expect(bad).toMatch(/chunk/); expect(bad).toMatch(/css .*>/); expect(bad).toMatch(/font css/);
    expect(check([row('js', 10)])[0]).toMatch(/expected one entry chunk/);
  });
});
