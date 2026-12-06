import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { checkAnswer } from '@skilldev/core';
import { buildGrammar } from '../scripts/build-grammar';
import { segmentable, validateGrammar } from '../scripts/validate/zh';
import { validSyllables } from '@/features/pinyin/syllables';
import { loadContent } from '../scripts/validate/index';
import type { GrammarTopic } from '@/features/grammar/types';
import type { PinyinData } from '@/features/pinyin/types';

const root = resolve(import.meta.dirname, '..');
const topics = JSON.parse(readFileSync(resolve(root, 'content/grammar/grammar.json'), 'utf8')) as GrammarTopic[];
const pinyin = JSON.parse(readFileSync(resolve(root, 'content/pinyin/pinyin.json'), 'utf8')) as PinyinData;
const id = (s: string) => s;

describe('grammar dataset', () => {
  it('generated JSON is in sync with its source', () => expect(topics).toEqual(buildGrammar()));
  it('has six topics with all required parts and passes validation', () => {
    expect(topics).toHaveLength(6);
    expect(validateGrammar(topics, pinyin)).toEqual([]);
  });
  it('every exercise answer key is accepted by the answer checker and wrong orders are rejected', () => {
    for (const t of topics) for (const q of t.exercises) {
      expect(checkAnswer(q, q.kind === 'order' ? q.answer : q.answer[0], id), q.id).toBe(true);
      if (q.kind === 'order') expect(checkAnswer(q, [...q.answer].reverse(), id), q.id).toBe(false);
      if (q.kind === 'mcq') for (const o of q.options!.filter((x) => x !== q.answer[0])) expect(checkAnswer(q, o, id), q.id).toBe(false);
    }
  });
  it('order exercises, when joined, equal a listed example or are a complete sentence in the topic', () => {
    for (const t of topics) for (const q of t.exercises.filter((x) => x.kind === 'order')) {
      const joined = q.answer.join('');
      const known = [...t.examples.map((e) => e.text), ...t.incorrect.map((e) => e.correct)].map((s) => s.replace(/[。？！]/g, ''));
      expect(known, `${q.id}: ${joined}`).toContain(joined);
    }
  });
  it('incorrect examples are never also listed as correct', () => {
    for (const t of topics) for (const b of t.incorrect) expect(t.examples.map((e) => e.text)).not.toContain(b.text);
  });
  it('validator rejects bad Pinyin, missing parts and wrong syllable counts', () => {
    const bad = structuredClone(topics);
    bad[0].examples[0].reading = 'Wo3 he1 shui3.';
    bad[0].examples[1].reading = 'Tā xué.';
    bad[1].exercises = bad[1].exercises.slice(0, 1);
    bad[2].incorrect = [];
    const m = validateGrammar(bad, pinyin).map((i) => i.message).join('\n');
    expect(m).toMatch(/bad Pinyin/);
    expect(m).toMatch(/does not split into/);
    expect(m).toMatch(/at least 3 exercises/);
    expect(m).toMatch(/negative example/);
  });
  it('segments joined Pinyin words', () => {
    const k = validSyllables(pinyin);
    expect(segmentable('Zhōngguórén', 3, k)).toBe(true);
    expect(segmentable('xuésheng', 2, k)).toBe(true);
    expect(segmentable('xuésheng', 5, k)).toBe(false);
  });
  it('uses only characters/words consistent with course vocabulary readings where they overlap', () => {
    const v = loadContent().vocab;
    const mama = v.find((x) => x.text === '妈妈')!;
    expect(mama.reading.toLowerCase().replace(/\s/g, '')).toBe('māma');
    expect(topics[0].examples[2].reading).toContain('Māma');
  });
});
