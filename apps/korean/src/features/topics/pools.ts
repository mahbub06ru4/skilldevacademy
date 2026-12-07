import { ALL_QUESTIONS, ALL_VOCAB, LESSONS } from '@/data/lessons';
import type { Lesson } from '@/data/lessons/types';
import { seededShuffle } from '@/features/assess/sets';
import type { ExamQuestion, VocabularyEntry } from '@/types/content';

// Practice pools made only from the lessons already written: nothing new is invented here, questions are grouped by topic.

export const SET_SIZE = 10;
export type TopicId = 'reading' | 'workplace' | 'safety';

export interface Pool {
  id: TopicId;
  lessons: Lesson[];
  questions: ExamQuestion[];
  words: VocabularyEntry[];
}

const nums = (ids: number[]) => (l: Lesson) => ids.includes(l.unit);
/** Work-culture and work-life lessons (36 to 47 and 50). Lessons 48 and 49 (hurt, safety shoes) belong to Safety. */
export const WORKPLACE_UNITS = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 50];
/** Safety: lessons 48 and 49 (be careful not to get hurt, safety shoes) and the two industrial-safety lessons 59 and 60. */
export const SAFETY_UNITS = [48, 49, 59, 60];

function make(id: TopicId, lessons: Lesson[], keep: (q: ExamQuestion) => boolean): Pool {
  const ids = new Set(lessons.map((l) => l.id));
  const questions = seededShuffle(ALL_QUESTIONS.filter((q) => ids.has(q.unitId ?? '') && keep(q)), `topic-${id}`);
  return { id, lessons, questions, words: ALL_VOCAB.filter((v) => ids.has(v.unitId ?? '')) };
}

export const POOLS: Record<TopicId, Pool> = {
  // Reading: the short dialogue and notice comprehension questions from every written lesson.
  reading: make('reading', LESSONS, (q) => q.skill === 'reading'),
  workplace: make('workplace', LESSONS.filter(nums(WORKPLACE_UNITS)), () => true),
  safety: make('safety', LESSONS.filter(nums(SAFETY_UNITS)), () => true),
};

export const setCount = (p: Pool) => Math.max(1, Math.ceil(p.questions.length / SET_SIZE));
/** Set n (1-based) is a fixed slice of the pool, so a refresh shows the same questions. The last set may be shorter. */
export const setQuestions = (p: Pool, n: number) => p.questions.slice((n - 1) * SET_SIZE, n * SET_SIZE);
