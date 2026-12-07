import type { ExamQuestion, GrammarPoint, VocabularyEntry } from '@/types/content';

export interface Dialogue { id: string; title: string; lines: { speaker: string; ko: string; bn: string; en: string }[] }
export interface Lesson {
  id: string; // matches the official unit id, e.g. u01
  unit: number;
  objectives: string[];
  vocabulary: VocabularyEntry[];
  grammar: GrammarPoint[];
  dialogues: Dialogue[];
  questions: ExamQuestion[];
}
