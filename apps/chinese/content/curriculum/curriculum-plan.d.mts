import type { CurriculumReference, RequiredTopic } from '@skilldev/core';
export const references: CurriculumReference[];
export const months: { title: string; titleBn: string; outcomes: string[]; requiredTopics: RequiredTopic[] }[];
export const weeks: { title: string; titleBn: string; outcomes: string[]; days: [string, string, string][] }[];
export const finalPeriod: { title: string; titleBn: string; days: [string, string, string, string][] };
