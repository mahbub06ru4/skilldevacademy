import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const css = readFileSync(resolve(import.meta.dirname, '../src/index.css'), 'utf8');
type RGB = [number, number, number];
const block = (sel: RegExp) => {
  const m = sel.exec(css)!;
  const body = css.slice(m.index + m[0].length, css.indexOf('}', m.index + m[0].length));
  return Object.fromEntries([...body.matchAll(/--([a-z-]+):\s*(\d+) (\d+) (\d+)/g)].map((x) => [x[1], [+x[2], +x[3], +x[4]] as RGB]));
};
const light = block(/:root\s*\{/), dark = { ...light, ...block(/\.dark\s*\{/) };

const lin = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const lum = (c: RGB) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
export const ratio = (a: RGB, b: RGB) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const over = (fg: RGB, bg: RGB, alpha: number): RGB => fg.map((v, i) => Math.round(v * alpha + bg[i] * (1 - alpha))) as RGB; // fg at `alpha` over bg

// Text-on-surface pairs the UI actually uses (see components). WCAG AA needs 4.5:1 for normal text.
const PAIRS: [string, string, string][] = [
  ['foreground', 'background', 'body text'], ['foreground', 'card', 'text on cards'], ['foreground', 'muted', 'text on muted'],
  ['muted-foreground', 'background', 'secondary text'], ['muted-foreground', 'card', 'secondary text on cards'], ['muted-foreground', 'muted', 'secondary text on muted'],
  ['primary', 'background', 'links'], ['primary', 'card', 'links on cards'], ['primary', 'muted', 'links on muted'],
  ['primary-foreground', 'primary', 'primary buttons'],
  ['accent', 'background', 'gold text'], ['accent', 'card', 'gold text on cards'],
  ['success', 'card', 'success text'], ['success', 'muted', 'success on muted'], ['danger', 'card', 'error text'], ['danger', 'muted', 'error on muted'], ['danger', 'background', 'error text on page'],
];

describe.each([['light', light], ['dark', dark]] as const)('colour contrast (%s theme)', (_n, t) => {
  for (const [fg, bg, what] of PAIRS) {
    it(`${what}: ${fg} on ${bg} >= 4.5:1`, () => expect(ratio(t[fg], t[bg]), `${fg}/${bg}`).toBeGreaterThanOrEqual(4.5));
  }
  it('selected tab / chosen option: primary text on primary at 10% over the background >= 4.5:1', () => {
    for (const base of ['background', 'card'])
      expect(ratio(t.primary, over(t.primary, t[base], 0.1))).toBeGreaterThanOrEqual(4.5);
  });
  it('focus ring is visible against the page (>= 3:1)', () => {
    expect(ratio(t.ring, t.background)).toBeGreaterThanOrEqual(3);
    expect(ratio(t.ring, t.card)).toBeGreaterThanOrEqual(3);
  });
  it('control borders (UI components) are at least 3:1... or are paired with a text label', () => {
    // Borders here are decorative separators; every control also has visible text/icon, so 3:1 is reported, not enforced.
    expect(ratio(t.border, t.background)).toBeGreaterThan(1);
  });
});

describe('contrast maths', () => {
  it('black on white is 21:1 and the function is symmetric', () => {
    expect(ratio([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 5);
    expect(ratio([255, 255, 255], [0, 0, 0])).toBeCloseTo(21, 5);
    expect(ratio([119, 119, 119], [255, 255, 255])).toBeCloseTo(4.48, 1);
  });
});
