import type { Bi } from '@skilldev/core';

export interface Ex { text: string; reading: string; en: string; bn: string }
export interface PinyinData {
  meta: { reviewStatus: 'needs-review' | 'reviewed'; note: string };
  initialGroups: { id: string; name: Bi; description: Bi }[];
  initials: { letter: string; group: string; ipa: string; example: Ex }[];
  ywNote: Bi;
  finalGroups: { id: string; name: Bi; description: Bi }[];
  finals: { letters: string; group: string; example: Ex }[];
  zeroInitial: Record<string, string>;
  spellingRules: { id: string; text: Bi }[];
  syllables: Record<string, string>;
  tones: { tone: 1 | 2 | 3 | 4; name: Bi; mark: string; chao: string; points: [number, number][]; description: Bi }[];
  neutral: { name: Bi; description: Bi; afterTone: { after: number; level: number; example: Ex }[] };
  toneSets: { syllable: string; items: Ex[] }[];
  minimalPairs: { id: string; contrast: Bi; a: Ex; b: Ex }[];
  toneCombos: { first: number; second: number; example: Ex }[];
  sandhi: { id: string; title: Bi; rule: Bi; examples: (Ex & { spoken: string })[] }[];
  mistakes: { id: string; text: Bi }[];
}
