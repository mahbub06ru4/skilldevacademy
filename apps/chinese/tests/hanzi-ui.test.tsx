// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts } from '@/lib/db';
import { medianView, hex } from '@/features/hanzi/strokes';

const root = resolve(import.meta.dirname, '..');
const strokeFile = (c: string) => JSON.parse(readFileSync(resolve(root, `public/data/strokes/${hex(c)}.json`), 'utf8'));
beforeAll(() => {
  vi.stubGlobal('fetch', async (url: string) => {
    const m = /strokes\/([0-9a-f]{4})\.json/.exec(url);
    if (!m) return { ok: false, json: async () => ({}) };
    return { ok: true, json: async () => strokeFile(String.fromCodePoint(parseInt(m[1], 16))) };
  });
  Element.prototype.setPointerCapture = () => undefined;
  Element.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1024, height: 1024, right: 1024, bottom: 1024, x: 0, y: 0, toJSON: () => ({}) });
});
afterEach(cleanup);
const open = () => render(<PrefsProvider><MemoryRouter initialEntries={['/characters']}><App /></MemoryRouter></PrefsProvider>);

describe('Characters page', () => {
  it('lists characters and shows the selected one with stroke count', async () => {
    open();
    expect(await screen.findByRole('heading', { name: /Characters and stroke order/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '马 mǎ' }));
    const card = await screen.findByLabelText('Character 马');
    expect(within(card).getByText('3 strokes')).toBeInTheDocument();
    expect(await within(card).findByRole('img', { name: /numbered 1 to 3/ })).toBeInTheDocument();
    expect(screen.getByText(/Arphic Public License/)).toBeInTheDocument();
  });

  it('practice: wrong order is refused with feedback; tracing in order completes and saves an attempt', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: '十 shí' }));
    await userEvent.click(await screen.findByRole('tab', { name: 'Practise writing' }));
    const surface = await screen.findByTestId('draw-surface');
    const refs = strokeFile('十').medians.map(medianView) as [number, number][][];
    const draw = (pts: [number, number][]) => {
      fireEvent.pointerDown(surface, { clientX: pts[0][0], clientY: pts[0][1], pointerId: 1 });
      for (const p of pts.slice(1)) fireEvent.pointerMove(surface, { clientX: p[0], clientY: p[1], pointerId: 1 });
      fireEvent.pointerUp(surface, { pointerId: 1 });
    };
    draw(refs[1]); // stroke 2 first
    expect(await screen.findByText(/looks like stroke 2. Stroke 1 comes first/)).toBeInTheDocument();
    draw(refs[0]);
    expect(await screen.findByText(/Stroke 1 correct/)).toBeInTheDocument();
    draw(refs[1]);
    expect(await screen.findByText(/Done: all 2 strokes/)).toBeInTheDocument();
    await vi.waitFor(async () => expect((await getAttempts('hanzi-practice-十')).length).toBe(1));
    expect((await getAttempts('hanzi-practice-十'))[0]).toMatchObject({ score: 1, max: 2 });
  });
});
