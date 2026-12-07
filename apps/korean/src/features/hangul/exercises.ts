import { CONSONANTS, VOWELS, compose, decompose, romanizeSyllable, FINAL_SOUND, SEVEN_FINALS } from './hangul';
import { WORDS } from './words';

export type SetId = 'letters' | 'syllables' | 'batchim' | 'words' | 'check';
export interface HQuestion {
  id: string;
  set: Exclude<SetId, 'check'>;
  kind: 'mcq' | 'build';
  prompt: string; // shown large
  hint?: string;
  options: string[]; // mcq: 4 choices. build: unused
  answer: string;
  explanation: string;
  /** build questions: the choices for each slot */
  slots?: { initial: string[]; vowel: string[]; final: string[] };
}

export const SET_LABEL: Record<SetId, string> = {
  letters: 'Letters', syllables: 'Reading syllables', batchim: 'Batchim sounds', words: 'Reading words', check: 'Hangul check (20 questions)',
};
export const PASS_PCT = 70; // practice mark, unofficial

// Seeded RNG so a given seed always yields the same set (testable, reproducible).
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffle = <T,>(xs: T[], r: () => number) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = <T,>(xs: T[], n: number, r: () => number) => shuffle(xs, r).slice(0, n);
/** 4 options: the answer plus 3 distinct distractors, shuffled. */
function options(answer: string, pool: string[], r: () => number) {
  const d = pick([...new Set(pool)].filter((x) => x !== answer), 3, r);
  return shuffle([answer, ...d], r);
}

const BASIC_VOWELS = VOWELS.filter((v) => v.kind === 'basic' || v.kind === 'y-vowel');
const SIMPLE_INITIALS = CONSONANTS.filter((c) => c.kind !== 'tense');
const SIMPLE_VOWELS = VOWELS.filter((v) => v.kind === 'basic' || v.kind === 'y-vowel').map((v) => v.char);
const SIMPLE_FINALS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ'];
/** Finals with a unique sound, so a romanization names exactly one syllable (ㄷ ㅅ ㅈ ㅊ ㅌ ㅎ all sound like t, so they cannot be asked from sound alone). */
const UNIQUE_FINALS = ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'];

function letterQ(i: number, r: () => number): HQuestion {
  const all = [...CONSONANTS.map((c) => ({ ch: c.char, rr: c.initial || '(silent)', name: c.nameRr })), ...VOWELS.map((v) => ({ ch: v.char, rr: v.rr, name: v.rr }))];
  const t = pick(all, 1, r)[0];
  const ask = r() < 0.5;
  const letters = all.map((x) => x.ch);
  const sounds = all.map((x) => x.rr);
  return ask
    ? { id: `L${i}`, set: 'letters', kind: 'mcq', prompt: t.ch, hint: 'Which sound (RR) does this letter make at the start of a syllable?', options: options(t.rr, sounds, r), answer: t.rr, explanation: `${t.ch} is "${t.rr}" in Revised Romanization.` }
    : { id: `L${i}`, set: 'letters', kind: 'mcq', prompt: t.rr, hint: 'Which letter makes this sound?', options: options(t.ch, letters, r), answer: t.ch, explanation: `"${t.rr}" is written ${t.ch}.` };
}

function randomSyllable(r: () => number, withFinal: boolean) {
  const i = pick(SIMPLE_INITIALS, 1, r)[0].char;
  const v = pick(SIMPLE_VOWELS, 1, r)[0];
  const f = withFinal ? pick(SIMPLE_FINALS, 1, r)[0] : '';
  return { i, v, f, s: compose(i, v, f) };
}
function syllableQ(i: number, r: () => number): HQuestion {
  const { s } = randomSyllable(r, r() < 0.5);
  const rr = romanizeSyllable(s)!;
  const pool: string[] = [];
  for (let k = 0; k < 12; k++) pool.push(romanizeSyllable(randomSyllable(r, r() < 0.5).s)!);
  const d = decompose(s)!;
  return { id: `S${i}`, set: 'syllables', kind: 'mcq', prompt: s, hint: 'How is this syllable read?', options: options(rr, pool, r), answer: rr, explanation: `${s} = ${d.initial} + ${d.vowel}${d.final ? ' + ' + d.final : ''} → "${rr}".` };
}

function buildQ(i: number, r: () => number): HQuestion {
  const ini = pick(SIMPLE_INITIALS.map((c) => c.char), 1, r)[0];
  const v = pick(SIMPLE_VOWELS, 1, r)[0];
  const f = r() < 0.5 ? '' : pick(UNIQUE_FINALS, 1, r)[0];
  const s = compose(ini, v, f);
  return {
    id: `B${i}`, set: 'syllables', kind: 'build', prompt: romanizeSyllable(s)!, hint: 'Build the syllable: choose the first consonant, the vowel and the final consonant.',
    options: [], answer: s,
    explanation: `"${romanizeSyllable(s)}" = ${ini} + ${v}${f ? ' + ' + f : ' (no final)'} → ${s}.`,
    slots: { initial: [...new Set([ini, ...pick(SIMPLE_INITIALS.map((c) => c.char), 5, r)])].slice(0, 5), vowel: [...new Set([v, ...pick(SIMPLE_VOWELS, 5, r)])].slice(0, 5), final: ['', ...UNIQUE_FINALS] },
  };
}

function batchimQ(i: number, r: () => number): HQuestion {
  const letters = SEVEN_FINALS.flatMap((s) => s.letters.map((l) => ({ l, sound: s.sound })));
  const t = pick(letters, 1, r)[0];
  const v = pick(SIMPLE_VOWELS.slice(0, 6), 1, r)[0];
  const ini = pick(SIMPLE_INITIALS.map((c) => c.char), 1, r)[0];
  const syl = compose(ini, v, t.l);
  const sounds = ['k', 'n', 't', 'l', 'm', 'p', 'ng'];
  return { id: `F${i}`, set: 'batchim', kind: 'mcq', prompt: syl, hint: 'What is the sound of the final consonant (batchim)?', options: options(t.sound, sounds, r), answer: t.sound, explanation: `The final ${t.l} in ${syl} is pronounced "${t.sound}". Only seven final sounds exist: k, n, t, l, m, p, ng.` };
}

function wordQ(i: number, r: () => number): HQuestion {
  const w = pick(WORDS, 1, r)[0];
  const toRr = r() < 0.5;
  return toRr
    ? { id: `W${i}`, set: 'words', kind: 'mcq', prompt: w.ko, hint: 'How is this word read?', options: options(w.rr, WORDS.map((x) => x.rr), r), answer: w.rr, explanation: `${w.ko} (${w.rr}) means "${w.en}" (${w.bn}).` }
    : { id: `W${i}`, set: 'words', kind: 'mcq', prompt: w.rr, hint: 'Which Korean word is this?', options: options(w.ko, WORDS.map((x) => x.ko), r), answer: w.ko, explanation: `${w.rr} is ${w.ko}: "${w.en}" (${w.bn}).` };
}

const MAKERS = { letters: letterQ, syllables: (i: number, r: () => number) => (i % 3 === 2 ? buildQ(i, r) : syllableQ(i, r)), batchim: batchimQ, words: wordQ } as const;

export function makeSet(set: SetId, seed: number, size = 10): HQuestion[] {
  const r = rng(seed);
  if (set === 'check') {
    // 20 questions: 6 letters, 5 syllables (one build), 4 batchim, 5 words
    const plan: [Exclude<SetId, 'check'>, number][] = [['letters', 6], ['syllables', 5], ['batchim', 4], ['words', 5]];
    return plan.flatMap(([s, n]) => Array.from({ length: n }, (_, k) => MAKERS[s](k, r)).map((q, k) => ({ ...q, id: `${s[0].toUpperCase()}${seed}-${k}` })));
  }
  const out: HQuestion[] = [];
  const seen = new Set<string>();
  for (let k = 0; out.length < size && k < size * 20; k++) {
    const q = MAKERS[set](k, r);
    const key = `${q.prompt}|${q.kind}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ...q, id: `${q.id}-${seed}` });
  }
  return out;
}

export const checkAnswer = (q: HQuestion, response: string) => response === q.answer;
export { FINAL_SOUND, BASIC_VOWELS };
