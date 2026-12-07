import type { ExamQuestion, GrammarPoint, QuestionSkill, VocabularyEntry } from '@/types/content';

// All content written here is original (not copied from the official textbook) and starts as 'draft'.
const src = { sourceId: 'original', kind: 'original' as const, note: 'Written for this course, aligned to the official unit title. Not an HRD Korea question.' };

export const vocab = (unit: string, n: number, ko: string, romanization: string, bn: string, en: string, category: string, ex: [string, string, string]): VocabularyEntry => ({
  id: `${unit}-v${String(n).padStart(2, '0')}`, ko, romanization, bn, en, category,
  example: { ko: ex[0], bn: ex[1], en: ex[2] }, audioId: null, related: [], unitId: unit, source: src, verification: 'draft',
});

export const grammar = (unit: string, n: number, g: Omit<GrammarPoint, 'id' | 'unitId' | 'source' | 'verification'>): GrammarPoint => ({
  id: `${unit}-g${n}`, ...g, unitId: unit, source: src, verification: 'draft',
});

/** Deterministic shuffle (seeded by the question id) so the correct answer is not always the first option. The authored order is kept in the source files. */
function placeAnswer(id: string, options: [string, string, string, string], answerIndex: number): { options: [string, string, string, string]; answerIndex: 0 | 1 | 2 | 3 } {
  let h = 2166136261;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = h % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return { options: order.map((k) => options[k]) as [string, string, string, string], answerIndex: order.indexOf(answerIndex) as 0 | 1 | 2 | 3 };
}

export const mcq = (unit: string, n: number, skill: QuestionSkill, category: string, prompt: string, options: [string, string, string, string], answerIndex: 0 | 1 | 2 | 3, explanationBn: string, explanationEn: string): ExamQuestion => {
  const id = `${unit}-q${String(n).padStart(2, '0')}`;
  const placed = placeAnswer(id, options, answerIndex);
  return {
    id, skill, category, prompt, imageId: null, audioId: null, options: placed.options, answerIndex: placed.answerIndex,
    explanationBn, explanationEn, difficulty: 1, unitId: unit, origin: 'practice', source: src, verification: 'draft',
  };
};
