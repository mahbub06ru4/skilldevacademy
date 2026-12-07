import { romanizeWord } from './hangul';

export interface HangulWord { ko: string; rr: string; bn: string; en: string; category: string }
// Common nouns whose RR equals the syllables joined (no sound change in the RR spelling). Checked by tests/hangul.test.ts.
export const WORDS: HangulWord[] = [
  { ko: '나라', rr: 'nara', bn: 'দেশ', en: 'country', category: 'places' },
  { ko: '바다', rr: 'bada', bn: 'সমুদ্র', en: 'sea', category: 'nature' },
  { ko: '하늘', rr: 'haneul', bn: 'আকাশ', en: 'sky', category: 'nature' },
  { ko: '나무', rr: 'namu', bn: 'গাছ', en: 'tree', category: 'nature' },
  { ko: '물', rr: 'mul', bn: 'পানি', en: 'water', category: 'food' },
  { ko: '밥', rr: 'bap', bn: 'ভাত', en: 'cooked rice, meal', category: 'food' },
  { ko: '우유', rr: 'uyu', bn: 'দুধ', en: 'milk', category: 'food' },
  { ko: '사과', rr: 'sagwa', bn: 'আপেল', en: 'apple', category: 'food' },
  { ko: '사람', rr: 'saram', bn: 'মানুষ', en: 'person', category: 'people' },
  { ko: '아이', rr: 'ai', bn: 'শিশু', en: 'child', category: 'people' },
  { ko: '친구', rr: 'chingu', bn: 'বন্ধু', en: 'friend', category: 'people' },
  { ko: '아버지', rr: 'abeoji', bn: 'বাবা', en: 'father', category: 'people' },
  { ko: '어머니', rr: 'eomeoni', bn: 'মা', en: 'mother', category: 'people' },
  { ko: '의사', rr: 'uisa', bn: 'ডাক্তার', en: 'doctor', category: 'people' },
  { ko: '학교', rr: 'hakgyo', bn: 'স্কুল', en: 'school', category: 'places' },
  { ko: '한국', rr: 'hanguk', bn: 'কোরিয়া', en: 'Korea', category: 'places' },
  { ko: '집', rr: 'jip', bn: 'বাড়ি', en: 'house, home', category: 'places' },
  { ko: '책', rr: 'chaek', bn: 'বই', en: 'book', category: 'things' },
  { ko: '이름', rr: 'ireum', bn: 'নাম', en: 'name', category: 'things' },
  { ko: '고양이', rr: 'goyangi', bn: 'বিড়াল', en: 'cat', category: 'animals' },
];

/** Words whose joined-syllable romanization disagrees with the stored RR. Must stay empty. */
export const wordMismatches = () => WORDS.filter((w) => romanizeWord(w.ko) !== w.rr).map((w) => w.ko);
