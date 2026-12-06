// Pinyin helpers: tone detection, numbered-to-marked conversion and answer normalisation.

const TONE_MARKS: Record<string, [string, number]> = {};
const ROWS: [string, string][] = [
  ['a', 'āáǎà'], ['e', 'ēéěè'], ['i', 'īíǐì'], ['o', 'ōóǒò'], ['u', 'ūúǔù'], ['ü', 'ǖǘǚǜ'],
];
for (const [base, marks] of ROWS) [...marks].forEach((m, i) => { TONE_MARKS[m] = [base, i + 1]; });

/** Tone (1-4, or 5 for neutral/unmarked) of one Pinyin syllable written with tone marks. */
export function syllableTone(syllable: string): number {
  for (const ch of syllable.normalize('NFC').toLowerCase()) if (TONE_MARKS[ch]) return TONE_MARKS[ch][1];
  return 5;
}

/** Strip tone marks, keeping ü. */
export function stripTones(s: string): string {
  return [...s.normalize('NFC')].map((ch) => TONE_MARKS[ch.toLowerCase()]?.[0] ?? ch).join('');
}

const VOWELS = 'aeiouü';

/** Index of the vowel that carries the tone mark (a, then o, then e; for iu/ui the second vowel; otherwise the last vowel). */
function markIndex(syl: string): number {
  const s = syl.toLowerCase();
  for (const v of ['a', 'o', 'e']) { const i = s.indexOf(v); if (i >= 0) return i; }
  const iu = s.search(/iu|ui/);
  if (iu >= 0) return iu + 1;
  let last = -1;
  for (let i = 0; i < s.length; i++) if (VOWELS.includes(s[i])) last = i;
  return last;
}

/** "zhong1" -> "zhōng"; "nv3" / "nu:3" -> "nǚ". Input with no trailing tone digit is returned unchanged. */
export function numberedToMarked(syl: string): string {
  const m = /^([a-züv:]+)([1-5])$/i.exec(syl);
  if (!m) return syl;
  const tone = Number(m[2]);
  const base = m[1].toLowerCase().replace(/u:|v/g, 'ü');
  if (tone === 5) return base;
  const i = markIndex(base);
  if (i < 0) return base;
  const row = ROWS.find(([b]) => b === base[i])![1];
  return base.slice(0, i) + row[tone - 1] + base.slice(i + 1);
}

/**
 * Normalise a learner answer for comparison. Latin text: lower-cased, tone digits converted to marks,
 * spaces, apostrophes and punctuation removed. Chinese text: whitespace and punctuation removed.
 */
export function normalizeAnswer(s: string): string {
  const t = s.normalize('NFC').trim();
  if (/[一-鿿]/.test(t)) return t.replace(/[\s，。！？、,.!?；;：:"“”]/g, '');
  const parts = t.toLowerCase().replace(/['’]/g, ' ').split(/[\s,.;!?]+/).filter(Boolean);
  return parts.map((p) => p.replace(/[a-züv:]+[1-5]/g, numberedToMarked)).join('');
}

export const TONE_NAMES: Record<number, string> = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'neutral' };

export const isHan = (ch: string) => /[一-鿿]/.test(ch);
export const countHan = (s: string) => [...s].filter(isHan).length;
