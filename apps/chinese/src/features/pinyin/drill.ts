import type { Bi } from '@skilldev/core';
import type { Ex, PinyinData } from '@/features/pinyin/types';
import { display } from '@/features/pinyin/data';

export interface DrillQuestion {
  id: string;
  kind: 'tone' | 'contrast';
  heard: Ex; // the item whose audio is played
  options: string[]; // displayed Pinyin
  answer: string;
  explain: Bi;
}

export function shuffle<T>(arr: readonly T[], rng: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Listening-discrimination questions built from verified minimal pairs and tone sets. */
export function buildDrill(d: PinyinData, count = 10, rng: () => number = Math.random): DrillQuestion[] {
  const pairs: DrillQuestion[] = d.minimalPairs.map((p) => {
    const heardA = rng() < 0.5;
    const [heard, other] = heardA ? [p.a, p.b] : [p.b, p.a];
    return { id: `${p.id}-${heardA ? 'a' : 'b'}`, kind: 'contrast', heard, options: shuffle([display(heard.reading), display(other.reading)], rng), answer: display(heard.reading), explain: p.contrast };
  });
  const tones: DrillQuestion[] = d.toneSets.map((s) => {
    const heard = s.items[Math.floor(rng() * 4)];
    return {
      id: `tone-${s.syllable}-${heard.reading}`, kind: 'tone', heard, options: shuffle(s.items.map((i) => i.reading), rng), answer: heard.reading,
      explain: { en: `Same syllable "${s.syllable}", four tones: ${s.items.map((i) => `${i.reading} ${i.text}`).join(', ')}.`, bn: `একই শব্দাংশ "${s.syllable}", চারটি টোন: ${s.items.map((i) => `${i.reading} ${i.text}`).join(', ')}।` },
    };
  });
  return shuffle([...pairs, ...tones], rng).slice(0, count);
}
