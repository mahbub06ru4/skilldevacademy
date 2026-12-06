import type { CurriculumPlan, Lesson, VocabItem } from '@skilldev/core';

const lessonFiles = import.meta.glob('../../content/lessons/d*.json');
const vocabFiles = import.meta.glob('../../content/vocabulary/d*.json');

const dayOf = (path: string) => Number(/d(\d{3})\.json$/.exec(path)![1]);
const lessonByDay = new Map(Object.entries(lessonFiles).map(([p, load]) => [dayOf(p), load]));

/** Days that have authored lesson content. */
export const availableDays: number[] = [...lessonByDay.keys()].sort((a, b) => a - b);

export async function loadLesson(day: number): Promise<Lesson | null> {
  const load = lessonByDay.get(day);
  return load ? ((await load()) as { default: Lesson }).default : null;
}

let vocabCache: Promise<Map<string, VocabItem>> | undefined;
export function loadVocab(): Promise<Map<string, VocabItem>> {
  vocabCache ??= Promise.all(Object.values(vocabFiles).map((l) => l() as Promise<{ default: VocabItem[] }>)).then(
    (mods) => new Map(mods.flatMap((m) => m.default).map((v) => [v.id, v])),
  );
  return vocabCache;
}

let planCache: Promise<CurriculumPlan> | undefined;
export function loadPlan(): Promise<CurriculumPlan> {
  planCache ??= import('../../content/curriculum/curriculum.json').then((m) => m.default as unknown as CurriculumPlan);
  return planCache;
}
