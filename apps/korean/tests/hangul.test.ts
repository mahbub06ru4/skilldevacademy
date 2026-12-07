import { describe, expect, it } from 'vitest';
import { CONSONANTS, FINAL_ORDER, INITIAL_ORDER, VOWELS, VOWEL_ORDER, compose, decompose, romanizeSyllable, romanizeWord, isHangulSyllable } from '@/features/hangul/hangul';
import { WORDS, wordMismatches } from '@/features/hangul/words';
import { makeSet, checkAnswer, rng } from '@/features/hangul/exercises';
import { computeProgress } from '@/features/progress/stats';

describe('Hangul engine', () => {
  it('composes and decomposes known syllables', () => {
    expect(compose('ㅎ', 'ㅏ', 'ㄴ')).toBe('한');
    expect(compose('ㄱ', 'ㅏ')).toBe('가');
    expect(decompose('한')).toEqual({ initial: 'ㅎ', vowel: 'ㅏ', final: 'ㄴ' });
    expect(isHangulSyllable('한')).toBe(true);
    expect(isHangulSyllable('a')).toBe(false);
  });
  it('has 19 initials, 21 vowels, 28 finals; every combination round-trips', () => {
    expect([INITIAL_ORDER.length, VOWEL_ORDER.length, FINAL_ORDER.length]).toEqual([19, 21, 28]);
    expect(CONSONANTS).toHaveLength(19);
    expect(VOWELS).toHaveLength(21);
    for (const i of INITIAL_ORDER) for (const v of VOWEL_ORDER) for (const f of FINAL_ORDER) {
      const s = compose(i, v, f);
      expect(isHangulSyllable(s)).toBe(true);
      expect(decompose(s)).toEqual({ initial: i, vowel: v, final: f });
    }
  });
  it('romanizes simple syllables', () => {
    expect(romanizeSyllable('한')).toBe('han');
    expect(romanizeSyllable('가')).toBe('ga');
    expect(romanizeWord('한국')).toBe('hanguk');
  });
  it('has 20 words whose romanization matches their syllables', () => {
    expect(WORDS).toHaveLength(20);
    expect(wordMismatches()).toEqual([]);
  });
});

describe('Hangul exercises', () => {
  it('is deterministic per seed and differs between seeds', () => {
    expect(makeSet('letters', 7)).toEqual(makeSet('letters', 7));
    expect(makeSet('letters', 7)).not.toEqual(makeSet('letters', 8));
    expect(rng(1)()).toBe(rng(1)());
  });
  it('check set has 20 questions; every question is well-formed with a single correct answer', () => {
    expect(makeSet('check', 3)).toHaveLength(20);
    for (const set of ['letters', 'syllables', 'batchim', 'words', 'check'] as const) {
      for (let seed = 1; seed <= 30; seed++) {
        for (const q of makeSet(set, seed)) {
          expect(q.explanation, q.id).not.toBe('');
          expect(checkAnswer(q, q.answer)).toBe(true);
          if (q.kind === 'mcq') {
            expect(q.options).toHaveLength(4);
            expect(new Set(q.options).size).toBe(4);
            expect(q.options.filter((o) => o === q.answer)).toHaveLength(1);
          } else {
            expect(isHangulSyllable(q.answer)).toBe(true);
          }
        }
      }
    }
  });
});

describe('Hangul progress stats', () => {
  it('reports best check score and sets tried', () => {
    const at = (id: string, score: number, max: number) => ({ id, scopeId: id, takenAt: 1, score, max });
    const s = computeProgress({ lessons: [], srs: [], now: 1e12, attempts: [at('hangul-check', 14, 20), at('hangul-check', 18, 20), at('hangul-letters', 5, 10)] });
    expect(s.hangulCheckBest).toBe(90);
    expect(s.hangulSetsPractised).toBe(2);
  });
});
