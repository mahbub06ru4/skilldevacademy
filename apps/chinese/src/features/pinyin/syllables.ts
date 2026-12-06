import type { PinyinData } from '@/features/pinyin/types';

export const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's'];

/** Spell an (initial, final) pair as a Pinyin syllable (toneless), or null if the pair cannot be spelled. */
export function spell(data: Pick<PinyinData, 'zeroInitial'>, initial: string, final: string): string | null {
  if (initial === '') return data.zeroInitial[final] ?? null;
  if (['j', 'q', 'x'].includes(initial)) {
    if (final.startsWith('ü')) return initial + final.replace('ü', 'u');
    if (final === 'u' || final.startsWith('u')) return null; // u-finals never follow j, q, x
  }
  return initial + final;
}

export function validSyllables(data: Pick<PinyinData, 'syllables'>): Set<string> {
  return new Set(Object.values(data.syllables).flatMap((s) => s.split(/\s+/).filter(Boolean)));
}

export type BuildResult = { spelled: string; valid: boolean } | { spelled: null; valid: false };
export function buildSyllable(data: Pick<PinyinData, 'zeroInitial' | 'syllables'>, initial: string, final: string): BuildResult {
  const spelled = spell(data, initial, final);
  if (!spelled) return { spelled: null, valid: false };
  return { spelled, valid: validSyllables(data).has(spelled) };
}

/** Split a toneless syllable into [initial, final] using the longest matching initial; the final is returned as written in the final table. */
export function decompose(data: Pick<PinyinData, 'zeroInitial' | 'finals'>, syllable: string): [string, string] | null {
  const finals = new Set(data.finals.map((f) => f.letters));
  const init = INITIALS.find((i) => syllable.startsWith(i));
  if (init && syllable.length > init.length) {
    let rest = syllable.slice(init.length);
    if (['j', 'q', 'x'].includes(init) && rest.startsWith('u')) rest = 'ü' + rest.slice(1);
    return finals.has(rest) ? [init, rest] : null;
  }
  const hit = Object.entries(data.zeroInitial).find(([, spelled]) => spelled === syllable);
  return hit ? ['', hit[0]] : null;
}
