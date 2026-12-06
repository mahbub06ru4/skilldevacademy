import { describe, expect, it } from 'vitest';
import { validateContent, type AudioEntry, type Lesson, type VocabItem } from '@skilldev/core';
import { loadContent } from '../scripts/validate/index';
import { validateChinese } from '../scripts/validate/zh';

const audio: AudioEntry[] = [{ id: 'a1', file: 'audio/vocabulary/a1.mp3', kind: 'recording', sourceId: 's' }];
const bi = (s: string) => ({ en: s, bn: 'বাংলা ' + s });
const vocab = (over: Partial<VocabItem> = {}): VocabItem => ({
  id: 'v1', text: '你好', reading: 'nǐ hǎo', en: 'Hello', bn: 'হ্যালো', bnPron: 'নি হাও', category: 'greeting', audioId: 'a1', sourceId: 's', verification: 'verified',
  example: { text: '你好!', reading: 'Nǐ hǎo!', en: 'Hello!', bn: 'হ্যালো!', audioId: null }, extra: { tones: [3, 3] }, ...over,
});
const { lessons: realLessons, vocab: realVocab } = loadContent();
const lesson = (over: Partial<Lesson> = {}): Lesson => ({ ...structuredClone(realLessons[1]), vocabIds: ['v1'], audioPractice: { instruction: bi('x'), vocabIds: ['v1'] }, ...over });
const errors = (v: VocabItem[], l: Lesson[], exists = () => true) => validateContent(v, l, audio, exists).filter((i) => i.severity === 'error').map((i) => i.message);

describe('validateContent (generic)', () => {
  it('accepts consistent content and empty datasets', () => {
    expect(errors([vocab()], [lesson()])).toEqual([]);
    expect(errors([], [])).toEqual([]);
  });
  it('warns, not errors, when audio is only available as synthetic fallback', () => {
    const w = validateContent([vocab({ audioId: null })], [], audio, () => true);
    expect(w.some((i) => i.severity === 'warning' && /synthetic/.test(i.message))).toBe(true);
    expect(w.some((i) => i.severity === 'error')).toBe(false);
  });
  it('flags duplicates, missing translations, bad audio', () => {
    const m = errors([vocab(), vocab({ id: 'v2', bn: '' })], []);
    expect(m.some((x) => x.includes('duplicate vocabulary entry'))).toBe(true);
    expect(m).toContain('missing bn');
    expect(errors([vocab({ audioId: 'nope' })], [])).toContain('audio not in manifest: nope');
    expect(errors([], [], () => false)).toContain('audio file missing: audio/vocabulary/a1.mp3');
  });
  it('flags invalid references, empty sections and bad answer keys', () => {
    const l = lesson({ vocabIds: ['ghost'], objectives: [], homework: [] });
    l.quiz[0].answer = ['not-an-option'];
    l.quiz[1].explanation = { en: 'e', bn: '' };
    const m = errors([vocab()], [l]);
    expect(m).toContain('unknown vocab reference: ghost');
    expect(m).toContain('empty or incomplete section: objectives');
    expect(m).toContain('empty or incomplete section: homework');
    expect(m).toContain('answer not among options');
    expect(m).toContain('missing explanation (English and Bangla)');
  });
  it('flags order questions that are pre-solved or not permutations', () => {
    const l = lesson();
    const q = l.quiz.find((x) => x.kind === 'order')!;
    q.tokens = [...q.answer];
    expect(errors([vocab()], [l])).toContain('order tokens are presented already solved');
    q.tokens = ['x', 'y'];
    expect(errors([vocab()], [l])).toContain('order tokens must be a permutation of the answer');
  });
  it('requires day 1 to have no revision and later days to have one', () => {
    const l = lesson({ revision: null });
    expect(errors([vocab()], [l])).toContain('empty or incomplete section: revision');
  });
});

describe('validateChinese', () => {
  const z = (v: VocabItem[]) => validateChinese(v, []).map((i) => i.message);
  it('accepts correct Pinyin and tones', () => expect(z([vocab()])).toEqual([]));
  it('flags tone/Pinyin mismatches and numeric tones', () => {
    expect(z([vocab({ extra: { tones: [2, 3] } })])).toContain('tone 2 does not match marks on "nǐ"');
    expect(z([vocab({ reading: 'ni3 hao3' })]).some((m) => m.includes('tone marks, not digits'))).toBe(true);
  });
  it('flags missing Hanzi, non-Bangla text and syllable-count mismatch', () => {
    expect(z([vocab({ text: 'nihao' })])).toContain('text must contain Chinese characters');
    expect(z([vocab({ bn: 'hello' })])).toContain('Bangla meaning must be in Bangla script');
    expect(z([vocab({ reading: 'nǐhǎo' })])).toContain('Pinyin must have one space-separated syllable per character');
  });
});

describe('authored content (Days 1-3)', () => {
  it('has 3 lessons and 15 vocabulary items', () => {
    expect(realLessons.map((l) => l.day)).toEqual([1, 2, 3]);
    expect(realVocab).toHaveLength(15);
  });
  it('passes generic and Chinese-specific validation with no errors', () => {
    const { lessons, vocab: v, audio: a } = loadContent();
    const issues = [...validateContent(v, lessons, a, () => true), ...validateChinese(v, lessons)];
    expect(issues.filter((i) => i.severity === 'error')).toEqual([]);
  });
  it('flags every authored item as needing expert review (nothing is presented as verified)', () => {
    expect(realVocab.every((x) => x.verification === 'needs-review')).toBe(true);
    expect(realLessons.every((x) => x.reviewStatus === 'needs-review')).toBe(true);
  });
  it('uses no duplicated vocabulary across lessons and lists every vocab item in its lesson', () => {
    expect(new Set(realVocab.map((x) => x.text)).size).toBe(realVocab.length);
    for (const l of realLessons) expect(l.vocabIds.every((id) => realVocab.some((x) => x.id === id))).toBe(true);
  });
});
