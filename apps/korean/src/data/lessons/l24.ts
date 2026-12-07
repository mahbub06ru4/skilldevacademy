import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l24';
// Lesson 24: 한국 영화를 보면서 공부해요 (ways of studying; grammar: -(으)면서, -기 쉽다/어렵다).
// 쉬워요 and 어려워요 are shown as fixed forms; the ㅂ-irregular rule is taught later.
export const l24: Lesson = {
  id: U, unit: 24,
  objectives: ['Describe how you study Korean', 'Do two things at once with -(으)면서', 'Say that something is easy or hard to do with -기 쉽다/어렵다'],
  vocabulary: [
    vocab(U, 1, '노래', 'norae', 'গান', 'song', 'Study', ['노래를 하면서 청소해요.', 'গান গাইতে গাইতে পরিষ্কার করি।', 'I clean while singing.']),
    vocab(U, 2, '단어', 'daneo', 'শব্দ', 'word', 'Study', ['단어를 외워요.', 'শব্দ মুখস্থ করি।', 'I memorise words.']),
    vocab(U, 3, '문법', 'munbeop', 'ব্যাকরণ', 'grammar', 'Study', ['문법이 어려워요.', 'ব্যাকরণ কঠিন।', 'Grammar is hard.']),
    vocab(U, 4, '발음', 'bareum', 'উচ্চারণ', 'pronunciation', 'Study', ['발음을 연습해요.', 'উচ্চারণ অনুশীলন করি।', 'I practise pronunciation.']),
    vocab(U, 5, '숙제', 'sukje', 'হোমওয়ার্ক', 'homework', 'Study', ['숙제를 해요.', 'হোমওয়ার্ক করি।', 'I do my homework.']),
    vocab(U, 6, '외우다', 'oeuda', 'মুখস্থ করা', 'to memorise', 'Verbs', ['단어를 외우고 연습해요.', 'শব্দ মুখস্থ করে অনুশীলন করি।', 'I memorise words and practise.']),
    vocab(U, 7, '연습하다', 'yeonseuphada', 'অনুশীলন করা', 'to practise', 'Verbs', ['발음을 연습해요.', 'উচ্চারণ অনুশীলন করি।', 'I practise pronunciation.']),
    vocab(U, 8, '배우다', 'baeuda', 'শেখা', 'to learn', 'Verbs', ['한국어를 배우고 싶어요.', 'কোরিয়ান শিখতে চাই।', 'I want to learn Korean.']),
    vocab(U, 9, '쉽다', 'swipda', 'সহজ হওয়া', 'to be easy', 'States', ['문법은 쉽고 재미있어요.', 'ব্যাকরণ সহজ ও মজার।', 'Grammar is easy and fun.']),
    vocab(U, 10, '어렵다', 'eoryeopda', 'কঠিন হওয়া', 'to be hard', 'States', ['발음은 어렵고 단어는 쉬워요.', 'উচ্চারণ কঠিন আর শব্দ সহজ।', 'Pronunciation is hard and words are easy.']),
    vocab(U, 11, '재미있다', 'jaemiitda', 'মজার হওয়া', 'to be fun', 'States', ['한국어가 재미있어요.', 'কোরিয়ান মজার।', 'Korean is fun.']),
    vocab(U, 12, '영화', 'yeonghwa', 'সিনেমা', 'movie', 'Leisure', ['한국 영화를 봐요.', 'কোরিয়ান সিনেমা দেখি।', 'I watch Korean movies.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'While: -(으)면서', form: 'Vowel stem + 면서 / consonant stem + 으면서',
      bn: 'একই সময়ে দুটি কাজ: "...করতে করতে"। স্বরে শেষ মূলের পরে 면서 (보다 → 보면서), ব্যঞ্জনে 으면서 (먹다 → 먹으면서)। দুটি কাজের কর্তা একই।',
      en: 'Means doing two things at the same time: "while". After a vowel stem add 면서 (보다 → 보면서); after a consonant stem add 으면서 (먹다 → 먹으면서). Both actions have the same subject.',
      whenToUse: 'Saying how you study or work.',
      examples: [
        { ko: '한국 영화를 보면서 공부해요.', bn: 'কোরিয়ান সিনেমা দেখতে দেখতে পড়ি।', en: 'I study while watching Korean movies.', kind: 'positive' },
        { ko: '노래를 하면서 청소해요.', bn: 'গান গাইতে গাইতে পরিষ্কার করি।', en: 'I clean while singing.', kind: 'positive' },
        { ko: '밥을 먹으면서 이야기해요.', bn: 'ভাত খেতে খেতে গল্প করি।', en: 'I talk while eating.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹면서: 먹 ends in a consonant, so 먹으면서.', 'Using it when the two actions have different subjects.'],
    }),
    grammar(U, 2, {
      name: 'Easy or hard to do: -기 쉽다/어렵다', form: 'Verb stem + 기 + 쉬워요 / 어려워요',
      bn: 'কাজটি সহজ না কঠিন: "...করা সহজ / কঠিন"। ক্রিয়ার মূলের পরে 기, তারপর 쉬워요 বা 어려워요। (쉬워요, 어려워요 এখানে স্থির রূপ হিসেবে শেখা হচ্ছে; নিয়মটি পরে আসবে।)',
      en: 'Says whether doing something is easy or hard: add 기 to the verb stem, then 쉬워요 (easy) or 어려워요 (hard). Here 쉬워요 and 어려워요 are learned as fixed forms; the rule behind them comes later.',
      whenToUse: 'Describing study, work and tools.',
      examples: [
        { ko: '한국어는 읽기 쉬워요.', bn: 'কোরিয়ান পড়া সহজ।', en: 'Korean is easy to read.', kind: 'positive' },
        { ko: '단어는 외우기 어려워요.', bn: 'শব্দ মুখস্থ করা কঠিন।', en: 'Words are hard to memorise.', kind: 'positive' },
        { ko: '발음은 배우기 어려워요.', bn: 'উচ্চারণ শেখা কঠিন।', en: 'Pronunciation is hard to learn.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 읽는 쉬워요: it is 읽기 쉬워요.', 'Putting a tense before 기: attach 기 to the plain stem.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'How I study', lines: [
      { speaker: 'A', ko: '한국어를 어떻게 공부해요?', bn: 'কোরিয়ান কীভাবে পড়েন?', en: 'How do you study Korean?' },
      { speaker: 'B', ko: '한국 영화를 보면서 공부해요.', bn: 'কোরিয়ান সিনেমা দেখতে দেখতে পড়ি।', en: 'I study while watching Korean movies.' },
      { speaker: 'A', ko: '재미있어요?', bn: 'মজার?', en: 'Is it fun?' },
      { speaker: 'B', ko: '네, 재미있어요.', bn: 'হ্যাঁ, মজার।', en: 'Yes, it is fun.' },
    ] },
    { id: 'd2', title: 'Hard and easy', lines: [
      { speaker: 'A', ko: '문법이 어려워요?', bn: 'ব্যাকরণ কি কঠিন?', en: 'Is grammar hard?' },
      { speaker: 'B', ko: '아니요, 배우기 쉬워요.', bn: 'না, শেখা সহজ।', en: 'No, it is easy to learn.' },
      { speaker: 'A', ko: '단어는요?', bn: 'শব্দ?', en: 'And words?' },
      { speaker: 'B', ko: '외우기 어려워요.', bn: 'মুখস্থ করা কঠিন।', en: 'They are hard to memorise.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '발음 = ?', ['উচ্চারণ', 'ব্যাকরণ', 'শব্দ', 'গান'], 0, '발음 মানে "উচ্চারণ"; 문법 মানে "ব্যাকরণ"।', '발음 is "pronunciation"; 문법 is "grammar".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to memorise".', ['배우다', '외우다', '연습하다', '쉽다'], 1, '외우다 মানে "মুখস্থ করা"।', '외우다 means "to memorise".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "fun".', ['재미있다', '어렵다', '쉽다', '중요하다'], 0, '재미있다 মানে "মজার হওয়া"।', '재미있다 means "to be fun".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '보다 → "while watching"', ['보면서', '보으면서', '본면서', '보는서'], 0, '보 স্বরে শেষ, তাই 면서।', '보 ends in a vowel, so 면서.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "while eating"', ['먹으면서', '먹면서', '먹는서', '먹어면서'], 0, '먹 ব্যঞ্জনে শেষ, তাই 으면서।', '먹 ends in a consonant, so 으면서.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '읽다 → "easy to read"', ['읽기 쉬워요', '읽는 쉬워요', '읽어 쉬워요', '읽을 쉬워요'], 0, 'মূলের পরে 기।', 'Attach 기 to the stem.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '외우다 → "hard to memorise"', ['외우기 어려워요', '외우면 어려워요', '외운 어려워요', '외우고 어려워요'], 0, 'মূলের পরে 기, তারপর 어려워요।', 'Stem + 기, then 어려워요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 한국어를 어떻게 공부해요?\nB: 한국 영화를 보면서 공부해요.\nHow does B study?', ['while watching Korean movies', 'while eating', 'while sleeping', 'at the bank'], 0, '영화를 보면서 = সিনেমা দেখতে দেখতে।', '영화를 보면서 means "while watching movies".'),
  ],
};
