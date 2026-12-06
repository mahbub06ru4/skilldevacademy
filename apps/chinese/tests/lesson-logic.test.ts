import { describe, expect, it } from 'vitest';
import { checkAnswer, currentDay, evaluateCompletion, lessonStatus, SECTION_KEYS, type Lesson, type Question } from '@skilldev/core';
import { loadContent } from '../scripts/validate/index';
import { normalizeAnswer, numberedToMarked, stripTones, syllableTone } from '../src/lib/pinyin';

const lesson = loadContent().lessons[0] as Lesson;
const q = (o: Partial<Question>): Question => ({ id: 'q', kind: 'typed', skill: 'vocabulary', prompt: { en: 'p', bn: 'প' }, answer: [], explanation: { en: 'e', bn: 'ব্য' }, ...o });
const allQs = [...lesson.listening, ...lesson.reading.questions, ...lesson.writing, ...lesson.assessment];
const everyAnswerRight = Object.fromEntries(allQs.map((x) => [x.id, { correct: true, response: x.answer[0] }]));

describe('pinyin helpers', () => {
  it('reads tones from marks', () => {
    expect(['mā', 'má', 'mǎ', 'mà', 'ma', 'nǚ', 'lǜ'].map(syllableTone)).toEqual([1, 2, 3, 4, 5, 3, 4]);
  });
  it('converts numbered Pinyin with correct mark placement', () => {
    expect(['zhong1', 'han4', 'hao3', 'liu2', 'gui4', 'nv3', 'lu:4', 'wu3', 'ma5', 'ou3'].map(numberedToMarked)).toEqual(['zhōng', 'hàn', 'hǎo', 'liú', 'guì', 'nǚ', 'lǜ', 'wǔ', 'ma', 'ǒu']);
  });
  it('normalises answers (digits, case, spacing, punctuation)', () => {
    expect(normalizeAnswer('Han4 zi4')).toBe(normalizeAnswer('hànzì'));
    expect(normalizeAnswer(' Zhōng wén ')).toBe('zhōngwén');
    expect(normalizeAnswer('中 文。')).toBe('中文');
    expect(stripTones('nǚ hǎo')).toBe('nü hao');
  });
});

describe('checkAnswer', () => {
  it('checks mcq exactly, typed with normaliser, order by sequence', () => {
    const id = (s: string) => s;
    expect(checkAnswer(q({ kind: 'mcq', options: ['a', 'b'], answer: ['a'] }), 'a', id)).toBe(true);
    expect(checkAnswer(q({ kind: 'mcq', options: ['a', 'b'], answer: ['a'] }), 'b', id)).toBe(false);
    expect(checkAnswer(q({ answer: ['hànzì'] }), 'han4zi4', normalizeAnswer)).toBe(true);
    expect(checkAnswer(q({ answer: ['hànzì'] }), 'hanzi', normalizeAnswer)).toBe(false);
    expect(checkAnswer(q({ answer: ['hànzì'] }), '  ', normalizeAnswer)).toBe(false);
    const o = q({ kind: 'order', tokens: ['b', 'a'], answer: ['a', 'b'] });
    expect(checkAnswer(o, ['a', 'b'], id)).toBe(true);
    expect(checkAnswer(o, ['b', 'a'], id)).toBe(false);
    expect(checkAnswer(o, ['a'], id)).toBe(false);
  });
});

describe('lesson completion criteria', () => {
  const viewed = SECTION_KEYS.filter((k) => k !== 'assessment') as unknown as string[];
  it('cannot be completed by merely opening the lesson', () => {
    expect(evaluateCompletion(lesson, { viewedSections: [...SECTION_KEYS], answers: {}, speakingConfirmed: false }).ok).toBe(false);
  });
  it('requires every criterion', () => {
    const base = { viewedSections: viewed, answers: everyAnswerRight, speakingConfirmed: true };
    expect(evaluateCompletion(lesson, base).ok).toBe(true);
    expect(evaluateCompletion(lesson, { ...base, speakingConfirmed: false }).ok).toBe(false);
    expect(evaluateCompletion(lesson, { ...base, viewedSections: viewed.slice(1) }).ok).toBe(false);
    const wrongAssess = { ...everyAnswerRight, ...Object.fromEntries(lesson.assessment.map((x) => [x.id, { correct: false, response: '' }])) };
    expect(evaluateCompletion(lesson, { ...base, answers: wrongAssess }).ok).toBe(false);
    const noExercises = Object.fromEntries(lesson.assessment.map((x) => [x.id, everyAnswerRight[x.id]]));
    expect(evaluateCompletion(lesson, { ...base, answers: noExercises }).ok).toBe(false);
  });
  it('passes at the threshold, not below', () => {
    const base = { viewedSections: viewed, speakingConfirmed: true };
    const partial = { ...everyAnswerRight, [lesson.assessment[0].id]: { correct: false, response: '' } };
    // 2 of 3 = 67% < 70%
    expect(evaluateCompletion(lesson, { ...base, answers: partial }).assessmentPct).toBe(67);
    expect(evaluateCompletion(lesson, { ...base, answers: partial }).ok).toBe(false);
  });
});

describe('sequential progression', () => {
  it('opens lessons in order and keeps completed ones open', () => {
    const done = new Set([1, 2]);
    expect([1, 2, 3, 4].map((d) => lessonStatus(d, done))).toEqual(['completed', 'completed', 'available', 'locked']);
    expect(lessonStatus(1, new Set())).toBe('available');
    expect(currentDay(done)).toBe(3);
    expect(currentDay(new Set())).toBe(1);
  });
});
