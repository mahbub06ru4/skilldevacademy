import { describe, expect, it } from 'vitest';
import { LESSONS, ALL_QUESTIONS, lessonByUnit } from '@/data/lessons';
import { validateLessons } from '@/data/lessons/validate';
import { dailyQuestions } from '@/features/lessons/ReferencePages';
import { bdLesson, lessonDay } from '@/data/curriculum/bd-edition';

describe('lesson data (lessons 6 to 8)', () => {
  it('passes the content validator', () => { expect(validateLessons()).toEqual([]); });
  it('covers exactly items 3 to 5 and lessons 6 to 60, each with 12 words, 2 grammar points, 2 dialogues, 8 questions', () => {
    expect(LESSONS.map((l) => l.unit)).toEqual(Array.from({ length: 58 }, (_, i) => i + 3));
    for (const l of LESSONS) expect([l.vocabulary.length, l.grammar.length, l.dialogues.length, l.questions.length]).toEqual([12, 2, 2, 8]);
  });
  it('keeps everything a draft and original, never official', () => {
    for (const q of ALL_QUESTIONS) { expect(q.origin).toBe('practice'); expect(q.verification).toBe('draft'); expect(q.source.kind).toBe('original'); }
  });
  it('validator catches broken data', () => {
    const bad = structuredClone(LESSONS);
    bad[0].questions[0].options[1] = bad[0].questions[0].options[0];
    bad[0].vocabulary[0].ko = 'abc';
    expect(validateLessons(bad).length).toBeGreaterThanOrEqual(2);
  });
  it('이에요/예요 and 이/가 answers follow the final-consonant rule', () => {
    const ans = (l: number, q: number) => { const x = lessonByUnit(l)!.questions[q]; return x.options[x.answerIndex]; };
    expect(ans(7, 5)).toBe('이에요'); // 컵 ends in ㅂ
    expect(ans(7, 6)).toBe('예요'); // 어디 ends in a vowel
    expect(ans(7, 3)).toBe('가'); // 여기
    expect(ans(7, 4)).toBe('이'); // 사무실
  });
  it('lesson grammar matches the chart of the Bangla book', () => {
    expect(bdLesson(6)!.grammar).toEqual(['입니다', '입니까']);
    expect(bdLesson(7)!.grammar).toEqual(['이/가', '이에요/예요']);
    expect(bdLesson(8)!.grammar).toEqual(['-아요/어요', '에(시간)']);
    expect(lessonByUnit(6)!.grammar.map((g) => g.name)).toEqual(['Formal statement: 입니다', 'Formal question: 입니까']);
  });
  it('daily quiz is stable per day, 10 distinct questions, and differs between days', () => {
    const a = dailyQuestions('2026-12-07');
    expect(a.map((q) => q.id)).toEqual(dailyQuestions('2026-12-07').map((q) => q.id));
    expect(new Set(a.map((q) => q.id)).size).toBe(10);
    expect(a.map((q) => q.id)).not.toEqual(dailyQuestions('2026-12-08').map((q) => q.id));
  });
  it('maps lessons to plan days that skip revision and assessment days', () => {
    expect([3, 4, 5, 6, 7, 8, 13, 14, 60].map(lessonDay)).toEqual([5, 8, 10, 11, 13, 16, 27, 31, 151]);
    for (let n = 3; n <= 60; n++) expect([7, 14, 21, 28, 0].includes(lessonDay(n) % 30), `lesson ${n}`).toBe(false);
  });
});
