import type { Bi, Question, Verification } from '@skilldev/core';

export interface GEx { text: string; reading: string; en: string; bn: string }
export interface GIncorrect { text: string; correct: string; correctReading: string; why: Bi }
export interface GrammarTopic {
  id: string; slug: string; zh: string; order: number; title: Bi; definition: Bi; purpose: Bi; structure: string;
  rules: Bi[]; exceptions: Bi[]; examples: GEx[]; incorrect: GIncorrect[]; mistakes: Bi[]; exercises: Question[];
  sourceId: string; verification: Verification;
}
