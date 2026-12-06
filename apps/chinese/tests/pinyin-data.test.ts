import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validatePinyinData } from '../scripts/validate/zh';
import { buildPinyin } from '../scripts/build-pinyin';
import { buildSyllable, decompose, spell, validSyllables } from '../src/features/pinyin/syllables';
import { buildDrill } from '../src/features/pinyin/drill';
import { display } from '../src/features/pinyin/data';
import type { PinyinData } from '../src/features/pinyin/types';

const d = JSON.parse(readFileSync(resolve(__dirname, '../content/pinyin/pinyin.json'), 'utf8')) as PinyinData;
const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

describe('Pinyin dataset', () => {
  it('is in sync with its source (run npm run build:pinyin)', () => expect(buildPinyin()).toEqual(d));
  it('passes validation with no errors', () => expect(validatePinyinData(d)).toEqual([]));
  it('has 21 initials, all 16 tone combinations, 4 tones, 10 minimal pairs', () => {
    expect(d.initials).toHaveLength(21);
    expect(d.toneCombos).toHaveLength(16);
    expect(d.tones.map((t) => t.chao)).toEqual(['55', '35', '214', '51']);
    expect(d.minimalPairs).toHaveLength(10);
    expect(d.initials.map((i) => i.letter).join(' ')).toBe('b p m f d t n l g k h j q x zh ch sh r z c s');
  });
  it('treats y and w as spelling conventions, not initials', () => {
    expect(d.initials.some((i) => i.letter === 'y' || i.letter === 'w')).toBe(false);
    expect(d.ywNote.en).toMatch(/not extra initials/);
  });
  it('catches a wrong tone mark in the data', () => {
    const bad = structuredClone(d);
    bad.toneCombos[0].example.reading = 'jīn tián'; // 1+2 claimed as 1+1
    expect(validatePinyinData(bad).map((i) => i.message).join('\n')).toMatch(/does not match tones 1\+1/);
  });
  it('catches a syllable that does not exist in the table', () => {
    const bad = structuredClone(d);
    bad.initials[0].example = { ...bad.initials[0].example, reading: 'bū' , text: '不' };
    bad.syllables.b = bad.syllables.b.replace(' bu', '');
    expect(validatePinyinData(bad).some((i) => /not in the syllable table/.test(i.message))).toBe(true);
  });
});

describe('syllable spelling', () => {
  it('every listed syllable decomposes into a known initial + final and re-spells identically', () => {
    for (const s of validSyllables(d)) {
      const dec = decompose(d, s);
      expect(dec, s).not.toBeNull();
      expect(spell(d, dec![0], dec![1]), s).toBe(s);
    }
  });
  it('applies y/w, j-q-x and ü rules', () => {
    expect([['', 'i'], ['', 'u'], ['', 'ü'], ['', 'iu'], ['', 'ui'], ['', 'un'], ['', 'üe'], ['j', 'ü'], ['q', 'üan'], ['x', 'ün'], ['n', 'ü'], ['l', 'üe'], ['l', 'iu'], ['g', 'ui']]
      .map(([i, f]) => spell(d, i, f))).toEqual(['yi', 'wu', 'yu', 'you', 'wei', 'wen', 'yue', 'ju', 'quan', 'xun', 'nü', 'lüe', 'liu', 'gui']);
    expect(spell(d, 'j', 'u')).toBeNull();
    expect(spell(d, 'x', 'uo')).toBeNull();
  });
  it('knows real syllables and rejects impossible ones', () => {
    expect(buildSyllable(d, 'b', 'a')).toEqual({ spelled: 'ba', valid: true });
    expect(buildSyllable(d, 'zh', 'i').valid).toBe(true);
    expect(buildSyllable(d, 'f', 'in').valid).toBe(false);
    expect(buildSyllable(d, 'b', 'ong').valid).toBe(false);
    expect(buildSyllable(d, 'g', 'ü').valid).toBe(false);
    expect(buildSyllable(d, 'j', 'u')).toEqual({ spelled: null, valid: false });
  });
  it('gives each initial at least 7 syllables and keeps the zero-initial set', () => {
    for (const i of d.initials) expect(d.syllables[i.letter].split(' ').length).toBeGreaterThanOrEqual(7);
    expect(d.syllables[''].split(' ')).toContain('weng');
  });
});

describe('listening drill builder', () => {
  it('builds valid questions: answer is among options and matches the audio item', () => {
    for (let s = 1; s <= 20; s++) {
      const qs = buildDrill(d, 10, seeded(s));
      expect(qs).toHaveLength(10);
      for (const q of qs) {
        expect(q.options).toContain(q.answer);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.answer).toBe(q.kind === 'tone' ? q.heard.reading : display(q.heard.reading));
        expect(q.options.length).toBe(q.kind === 'tone' ? 4 : 2);
      }
      expect(new Set(qs.map((q) => q.id)).size).toBe(10);
    }
  });
  it('is deterministic for a given random source', () => {
    expect(buildDrill(d, 10, seeded(7))).toEqual(buildDrill(d, 10, seeded(7)));
  });
});
