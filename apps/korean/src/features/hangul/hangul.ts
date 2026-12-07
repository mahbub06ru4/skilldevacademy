// Hangul facts and the Unicode syllable algorithm. Everything here is deterministic and unit-tested.
// Romanization follows the Revised Romanization of Korean (RR). Syllables are romanized as if read ALONE:
// no sound changes between syllables. Sound changes are taught separately (see SOUND_CHANGES).

export type ConsonantKind = 'plain' | 'aspirated' | 'tense' | 'nasal-liquid' | 'other';
export interface Consonant {
  char: string; name: string; nameRr: string; kind: ConsonantKind;
  initial: string; // RR as an initial (empty = silent)
  final: string | null; // RR representative sound as a final, null = cannot be a final
  bn: string; // supplementary Bangla hint. Never a substitute for native audio.
  note: string;
}
export interface Vowel {
  char: string; rr: string; kind: 'basic' | 'y-vowel' | 'compound'; layout: 'vertical' | 'horizontal';
  bn: string; note: string;
}

export const CONSONANTS: Consonant[] = [
  { char: 'ㄱ', name: '기역', nameRr: 'giyeok', kind: 'plain', initial: 'g', final: 'k', bn: 'ক / গ (মাঝামাঝি)', note: 'Between Bangla ক and গ. At the end of a syllable it is a short unreleased k.' },
  { char: 'ㄴ', name: '니은', nameRr: 'nieun', kind: 'nasal-liquid', initial: 'n', final: 'n', bn: 'ন', note: 'Like Bangla ন.' },
  { char: 'ㄷ', name: '디귿', nameRr: 'digeut', kind: 'plain', initial: 'd', final: 't', bn: 'ত / দ (মাঝামাঝি)', note: 'Tongue tip touches behind the upper teeth. Between ত and দ. At the end of a syllable: short unreleased t.' },
  { char: 'ㄹ', name: '리을', nameRr: 'rieul', kind: 'nasal-liquid', initial: 'r', final: 'l', bn: 'র / ল (মাঝামাঝি)', note: 'A quick tap between vowels (like র); at the end of a syllable it sounds like ল. No exact Bangla equivalent.' },
  { char: 'ㅁ', name: '미음', nameRr: 'mieum', kind: 'nasal-liquid', initial: 'm', final: 'm', bn: 'ম', note: 'Like Bangla ম.' },
  { char: 'ㅂ', name: '비읍', nameRr: 'bieup', kind: 'plain', initial: 'b', final: 'p', bn: 'প / ব (মাঝামাঝি)', note: 'Between প and ব. At the end of a syllable: short unreleased p.' },
  { char: 'ㅅ', name: '시옷', nameRr: 'siot', kind: 'plain', initial: 's', final: 't', bn: 'স', note: 'Like স. Before ㅣ it sounds more like শ. At the end of a syllable it sounds like t.' },
  { char: 'ㅇ', name: '이응', nameRr: 'ieung', kind: 'other', initial: '', final: 'ng', bn: '(শুরুতে নীরব) / ং', note: 'Silent at the start of a syllable (it only holds the place). At the end it is the ng sound, like Bangla ং in বাংলা.' },
  { char: 'ㅈ', name: '지읒', nameRr: 'jieut', kind: 'plain', initial: 'j', final: 't', bn: 'চ / জ (মাঝামাঝি)', note: 'Between চ and জ. At the end of a syllable: t.' },
  { char: 'ㅊ', name: '치읓', nameRr: 'chieut', kind: 'aspirated', initial: 'ch', final: 't', bn: 'ছ (শ্বাসসহ)', note: 'Aspirated: a strong puff of air, like ছ. At the end of a syllable: t.' },
  { char: 'ㅋ', name: '키읔', nameRr: 'kieuk', kind: 'aspirated', initial: 'k', final: 'k', bn: 'খ', note: 'Aspirated: a strong puff of air, like Bangla খ.' },
  { char: 'ㅌ', name: '티읕', nameRr: 'tieut', kind: 'aspirated', initial: 't', final: 't', bn: 'থ', note: 'Aspirated: a strong puff of air, like Bangla থ.' },
  { char: 'ㅍ', name: '피읖', nameRr: 'pieup', kind: 'aspirated', initial: 'p', final: 'p', bn: 'ফ (শ্বাসসহ প)', note: 'Aspirated: a strong puff of air, like an aspirated প.' },
  { char: 'ㅎ', name: '히읗', nameRr: 'hieut', kind: 'other', initial: 'h', final: 't', bn: 'হ', note: 'Like Bangla হ. As a final it is rare and sounds like t.' },
  { char: 'ㄲ', name: '쌍기역', nameRr: 'ssanggiyeok', kind: 'tense', initial: 'kk', final: 'k', bn: 'শক্ত ক (শ্বাস ছাড়া)', note: 'Tense: no puff of air, throat tightened. Bangla has no exact match. Listen to native audio.' },
  { char: 'ㄸ', name: '쌍디귿', nameRr: 'ssangdigeut', kind: 'tense', initial: 'tt', final: null, bn: 'শক্ত ত (শ্বাস ছাড়া)', note: 'Tense: no puff of air, throat tightened. Never a final.' },
  { char: 'ㅃ', name: '쌍비읍', nameRr: 'ssangbieup', kind: 'tense', initial: 'pp', final: null, bn: 'শক্ত প (শ্বাস ছাড়া)', note: 'Tense: no puff of air, throat tightened. Never a final.' },
  { char: 'ㅆ', name: '쌍시옷', nameRr: 'ssangsiot', kind: 'tense', initial: 'ss', final: 't', bn: 'জোরালো স', note: 'A tense, stronger s.' },
  { char: 'ㅉ', name: '쌍지읒', nameRr: 'ssangjieut', kind: 'tense', initial: 'jj', final: null, bn: 'শক্ত চ (শ্বাস ছাড়া)', note: 'Tense: no puff of air, throat tightened. Never a final.' },
];

export const VOWELS: Vowel[] = [
  { char: 'ㅏ', rr: 'a', kind: 'basic', layout: 'vertical', bn: 'আ', note: 'Like Bangla আ.' },
  { char: 'ㅓ', rr: 'eo', kind: 'basic', layout: 'vertical', bn: 'অ (খোলা)', note: 'An open, rounded-lips "aw" sound. Not the same as আ or ও. No exact Bangla equivalent.' },
  { char: 'ㅗ', rr: 'o', kind: 'basic', layout: 'horizontal', bn: 'ও', note: 'Like Bangla ও.' },
  { char: 'ㅜ', rr: 'u', kind: 'basic', layout: 'horizontal', bn: 'উ', note: 'Like Bangla উ.' },
  { char: 'ㅡ', rr: 'eu', kind: 'basic', layout: 'horizontal', bn: '(কাছাকাছি নেই)', note: 'Lips spread flat, tongue back, no rounding. Bangla has no equivalent. Listen to native audio.' },
  { char: 'ㅣ', rr: 'i', kind: 'basic', layout: 'vertical', bn: 'ই', note: 'Like Bangla ই.' },
  { char: 'ㅐ', rr: 'ae', kind: 'basic', layout: 'vertical', bn: 'অ্যা / এ (খোলা)', note: 'A wide "e". Many speakers pronounce ㅐ and ㅔ almost the same.' },
  { char: 'ㅔ', rr: 'e', kind: 'basic', layout: 'vertical', bn: 'এ', note: 'Like Bangla এ.' },
  { char: 'ㅑ', rr: 'ya', kind: 'y-vowel', layout: 'vertical', bn: 'ইয়া', note: 'ㅣ + ㅏ glided together.' },
  { char: 'ㅕ', rr: 'yeo', kind: 'y-vowel', layout: 'vertical', bn: 'ইয়ো (খোলা)', note: 'ㅣ + ㅓ glided together.' },
  { char: 'ㅛ', rr: 'yo', kind: 'y-vowel', layout: 'horizontal', bn: 'ইয়ো', note: 'ㅣ + ㅗ glided together.' },
  { char: 'ㅠ', rr: 'yu', kind: 'y-vowel', layout: 'horizontal', bn: 'ইউ', note: 'ㅣ + ㅜ glided together.' },
  { char: 'ㅒ', rr: 'yae', kind: 'y-vowel', layout: 'vertical', bn: '—', note: 'ㅣ + ㅐ. Rare. Learn it from audio.' },
  { char: 'ㅖ', rr: 'ye', kind: 'y-vowel', layout: 'vertical', bn: 'ইয়ে', note: 'ㅣ + ㅔ.' },
  { char: 'ㅘ', rr: 'wa', kind: 'compound', layout: 'horizontal', bn: 'ওয়া', note: 'ㅗ + ㅏ. Written as one block: ㅗ sits under the consonant, ㅏ to the right.' },
  { char: 'ㅙ', rr: 'wae', kind: 'compound', layout: 'horizontal', bn: '—', note: 'ㅗ + ㅐ. Learn it from audio.' },
  { char: 'ㅚ', rr: 'oe', kind: 'compound', layout: 'horizontal', bn: '—', note: 'ㅗ + ㅣ. Usually pronounced like ㅞ (we) in modern speech.' },
  { char: 'ㅝ', rr: 'wo', kind: 'compound', layout: 'horizontal', bn: 'ওয়ো', note: 'ㅜ + ㅓ.' },
  { char: 'ㅞ', rr: 'we', kind: 'compound', layout: 'horizontal', bn: 'ওয়ে', note: 'ㅜ + ㅔ.' },
  { char: 'ㅟ', rr: 'wi', kind: 'compound', layout: 'horizontal', bn: 'উই', note: 'ㅜ + ㅣ.' },
  { char: 'ㅢ', rr: 'ui', kind: 'compound', layout: 'horizontal', bn: '—', note: 'ㅡ + ㅣ. Can sound like ㅣ or ㅔ inside words. Learn each word.' },
];

// ---- Unicode composition: syllable = 0xAC00 + (initial * 21 + vowel) * 28 + final ----
export const INITIAL_ORDER = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
export const VOWEL_ORDER = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
export const FINAL_ORDER = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

export function compose(initial: string, vowel: string, final = ''): string {
  const i = INITIAL_ORDER.indexOf(initial), v = VOWEL_ORDER.indexOf(vowel), f = FINAL_ORDER.indexOf(final);
  if (i < 0 || v < 0 || f < 0) throw new Error(`cannot compose ${initial}${vowel}${final}`);
  return String.fromCharCode(0xac00 + (i * 21 + v) * 28 + f);
}

export function decompose(syllable: string): { initial: string; vowel: string; final: string } | null {
  const c = syllable.codePointAt(0)! - 0xac00;
  if (syllable.length !== 1 || c < 0 || c > 11171) return null;
  return { initial: INITIAL_ORDER[Math.floor(c / 588)], vowel: VOWEL_ORDER[Math.floor((c % 588) / 28)], final: FINAL_ORDER[c % 28] };
}

const cons = new Map(CONSONANTS.map((c) => [c.char, c]));
const vow = new Map(VOWELS.map((v) => [v.char, v]));
/** Representative final sound (RR) of every final letter, including double finals. */
export const FINAL_SOUND: Record<string, string> = {
  '': '', ㄱ: 'k', ㄲ: 'k', ㄳ: 'k', ㄴ: 'n', ㄵ: 'n', ㄶ: 'n', ㄷ: 't', ㄹ: 'l', ㄺ: 'k', ㄻ: 'm', ㄼ: 'l', ㄽ: 'l', ㄾ: 'l',
  ㄿ: 'p', ㅀ: 'l', ㅁ: 'm', ㅂ: 'p', ㅄ: 'p', ㅅ: 't', ㅆ: 't', ㅇ: 'ng', ㅈ: 't', ㅊ: 't', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 't',
};

/** RR of one syllable read alone. Returns null if the character is not a precomposed Hangul syllable. */
export function romanizeSyllable(s: string): string | null {
  const d = decompose(s);
  if (!d) return null;
  return cons.get(d.initial)!.initial + vow.get(d.vowel)!.rr + FINAL_SOUND[d.final];
}

/** RR of a word with no sound changes applied: syllables joined. Used to check our word list. */
export function romanizeWord(w: string): string | null {
  const parts = [...w].map(romanizeSyllable);
  return parts.every((p) => p !== null) ? parts.join('') : null;
}

export const isHangulSyllable = (s: string) => decompose(s) !== null;

// ---- Batchim (final consonants) ----
export const SEVEN_FINALS: { sound: string; letters: string[]; hangulSound: string }[] = [
  { sound: 'k', letters: ['ㄱ', 'ㅋ', 'ㄲ'], hangulSound: 'ㄱ' },
  { sound: 'n', letters: ['ㄴ'], hangulSound: 'ㄴ' },
  { sound: 't', letters: ['ㄷ', 'ㅅ', 'ㅈ', 'ㅊ', 'ㅌ', 'ㅎ', 'ㅆ'], hangulSound: 'ㄷ' },
  { sound: 'l', letters: ['ㄹ'], hangulSound: 'ㄹ' },
  { sound: 'm', letters: ['ㅁ'], hangulSound: 'ㅁ' },
  { sound: 'p', letters: ['ㅂ', 'ㅍ'], hangulSound: 'ㅂ' },
  { sound: 'ng', letters: ['ㅇ'], hangulSound: 'ㅇ' },
];

export const DOUBLE_FINALS: { letter: string; sound: string; note?: string }[] = [
  { letter: 'ㄳ', sound: 'ㄱ' }, { letter: 'ㄵ', sound: 'ㄴ' }, { letter: 'ㄶ', sound: 'ㄴ' }, { letter: 'ㄺ', sound: 'ㄱ' },
  { letter: 'ㄻ', sound: 'ㅁ' }, { letter: 'ㄼ', sound: 'ㄹ', note: 'A few words are exceptions (for example 밟다). Learn them word by word.' },
  { letter: 'ㄽ', sound: 'ㄹ' }, { letter: 'ㄾ', sound: 'ㄹ' }, { letter: 'ㄿ', sound: 'ㅂ' }, { letter: 'ㅀ', sound: 'ㄹ' }, { letter: 'ㅄ', sound: 'ㅂ' },
];

export interface SoundChange {
  id: string; name: string; nameKo: string; rule: string;
  examples: { written: string; heard: string; rr: string; bn: string; en: string }[];
}
// Conservative list: only well-established rules and very common words. Needs review by a Korean-language teacher.
export const SOUND_CHANGES: SoundChange[] = [
  { id: 'liaison', name: 'Liaison', nameKo: '연음', rule: 'A final consonant moves to the start of the next syllable when that syllable begins with the silent ㅇ.',
    examples: [
      { written: '음악', heard: '으막', rr: 'eumak', bn: 'সংগীত', en: 'music' },
      { written: '한국어', heard: '한구거', rr: 'hangugeo', bn: 'কোরিয়ান ভাষা', en: 'Korean language' },
    ] },
  { id: 'h-silent', name: 'Silent ㅎ', nameKo: 'ㅎ 탈락', rule: 'ㅎ is usually not pronounced when a vowel follows it after a final ㅎ, or between vowels in fast speech.',
    examples: [{ written: '좋아요', heard: '조아요', rr: 'joayo', bn: 'ভালো', en: 'it is good / I like it' }] },
  { id: 'tensing', name: 'Tensing', nameKo: '경음화', rule: 'After a final ㄱ, ㄷ or ㅂ sound, a plain ㄱ, ㄷ, ㅂ, ㅅ or ㅈ is pronounced tense.',
    examples: [
      { written: '학교', heard: '학꾜', rr: 'hakgyo', bn: 'স্কুল', en: 'school' },
      { written: '먹다', heard: '먹따', rr: 'meokda', bn: 'খাওয়া', en: 'to eat' },
    ] },
  { id: 'nasal', name: 'Nasalisation', nameKo: '비음화', rule: 'A final ㄱ, ㄷ or ㅂ sound before ㄴ or ㅁ changes to ㅇ, ㄴ or ㅁ.',
    examples: [
      { written: '국물', heard: '궁물', rr: 'gungmul', bn: 'ঝোল / স্যুপ', en: 'broth' },
      { written: '합니다', heard: '함니다', rr: 'hamnida', bn: 'ভদ্র ক্রিয়ার শেষাংশ', en: 'polite verb ending' },
    ] },
  { id: 'palatal', name: 'Palatalisation', nameKo: '구개음화', rule: 'Final ㄷ or ㅌ before the vowel ㅣ (in a suffix) becomes ㅈ or ㅊ.',
    examples: [{ written: '같이', heard: '가치', rr: 'gachi', bn: 'একসাথে', en: 'together' }] },
];
