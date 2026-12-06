import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildHanzi } from '../scripts/build-hanzi';
import { loadContent, runAll } from '../scripts/validate/index';
import { validateHanzi } from '../scripts/validate/zh';
import { hex, judgeStroke, matchesStroke, medianView, pathLength, resample } from '@/features/hanzi/strokes';
import type { HanziData, Pt, StrokeData } from '@/features/hanzi/types';

const root = resolve(import.meta.dirname, '..');
const file = (c: string): StrokeData => JSON.parse(readFileSync(resolve(root, `public/data/strokes/${hex(c)}.json`), 'utf8'));
const data = JSON.parse(readFileSync(resolve(root, 'content/hanzi/characters.json'), 'utf8')) as HanziData;
const refs = (c: string) => file(c).medians.map(medianView);
const jitter = (p: Pt[]): Pt[] => p.map(([x, y], i) => [x + (i % 2 ? 20 : -20), y + (i % 3 ? -15 : 15)]);

describe('hanzi dataset', () => {
  it('generated JSON is in sync with its source', () => expect(data).toEqual(buildHanzi()));
  it('passes validation with no errors', () => {
    expect(runAll().issues.filter((i) => i.severity === 'error')).toEqual([]);
  });
  it('every character has stroke data whose count matches the authored count', () => {
    for (const c of data.characters) expect(file(c.char).strokes.length, c.char).toBe(c.strokeCount);
    expect(existsSync(resolve(root, 'public/data/strokes/ARPHICPL.TXT'))).toBe(true);
  });
  it('covers every character of the Day 1-3 vocabulary', () => {
    const have = new Set(data.characters.map((c) => c.char));
    for (const v of loadContent().vocab) for (const ch of v.text) expect(have.has(ch), `${ch} in ${v.text}`).toBe(true);
  });
  it('validator catches wrong stroke counts, wrong readings and missing data', () => {
    const bad = { ...data, characters: [{ ...data.characters.find((c) => c.char === '马')!, strokeCount: 9, pinyin: 'mà' }, { ...data.characters[0], char: '龘' }] };
    const msgs = validateHanzi(bad as never, loadContent().vocab, (c) => (c === '龘' ? null : file(c)), true).map((i) => i.message).join('\n');
    expect(msgs).toMatch(/stroke count 9/);
    expect(msgs).toMatch(/disagrees|tone differs/);
    expect(msgs).toMatch(/no stroke data file/);
  });
});

describe('stroke matching', () => {
  it('resamples to the requested count along the path', () => {
    const r = resample([[0, 0], [100, 0]], 5);
    expect(r.map((p) => p[0])).toEqual([0, 25, 50, 75, 100]);
  });
  it('accepts each stroke traced along its own centre line, in order, for every character', () => {
    for (const c of data.characters) {
      const r = refs(c.char);
      r.forEach((m, i) => expect(judgeStroke(jitter(m), r, i).kind, `${c.char} stroke ${i + 1}`).toBe('correct'));
    }
  });
  it('rejects a long stroke drawn in the wrong direction', () => {
    const r = refs('一');
    expect(pathLength(r[0])).toBeGreaterThan(300);
    expect(matchesStroke([...r[0]].reverse(), r[0])).toBe(false);
  });
  it('detects strokes drawn out of order, and rejects taps and far-away scribbles', () => {
    const r = refs('十');
    expect(judgeStroke(r[1], r, 0)).toEqual({ kind: 'wrong-order', index: 1 });
    expect(judgeStroke([[500, 500], [502, 501]], r, 0).kind).toBe('no-match');
    expect(judgeStroke([[20, 20], [200, 40], [400, 20]], r, 0).kind).toBe('no-match');
  });
});
