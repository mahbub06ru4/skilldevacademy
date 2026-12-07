import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l46';
// Lesson 46: 더 신경 쓰도록 하자 (care and mistakes; grammar: -도록 하다, -게 되다).
export const l46: Lesson = {
  id: U, unit: 46,
  objectives: ['Talk about being careful and avoiding mistakes', 'Say "make sure to" with -도록 하다', 'Say "come to be" with -게 되다'],
  vocabulary: [
    vocab(U, 1, '신경', 'singyeong', 'মনোযোগ / চিন্তা', 'attention, nerves', 'Work', ['신경을 많이 써요.', 'অনেক মনোযোগ দিই।', 'I pay a lot of attention.']),
    vocab(U, 2, '주의', 'juui', 'সতর্কতা', 'caution', 'Work', ['주의가 필요해요.', 'সতর্কতা দরকার।', 'Caution is needed.']),
    vocab(U, 3, '실수', 'silsu', 'ভুল', 'mistake', 'Work', ['실수를 해요.', 'ভুল করি।', 'I make a mistake.']),
    vocab(U, 4, '반복하다', 'banbokhada', 'পুনরাবৃত্তি করা', 'to repeat', 'Verbs', ['실수를 반복해요.', 'ভুল বারবার করি।', 'I repeat the mistake.']),
    vocab(U, 5, '점검하다', 'jeomgeomhada', 'পরীক্ষা করা', 'to inspect', 'Verbs', ['기계를 점검해요.', 'যন্ত্র পরীক্ষা করি।', 'I inspect the machine.']),
    vocab(U, 6, '정확하다', 'jeonghwakhada', 'নির্ভুল হওয়া', 'to be accurate', 'States', ['숫자가 정확해요.', 'সংখ্যা নির্ভুল।', 'The number is accurate.']),
    vocab(U, 7, '규정', 'gyujeong', 'বিধি', 'regulation', 'Work', ['규정을 지켜요.', 'বিধি মানি।', 'I follow the regulations.']),
    vocab(U, 8, '습관', 'seupgwan', 'অভ্যাস', 'habit', 'Work', ['습관이 좋아요.', 'অভ্যাস ভালো।', 'The habit is good.']),
    vocab(U, 9, '노력하다', 'noryeokhada', 'চেষ্টা করা', 'to make an effort', 'Verbs', ['열심히 노력해요.', 'মন দিয়ে চেষ্টা করি।', 'I try hard.']),
    vocab(U, 10, '마무리하다', 'mamurihada', 'শেষ করা', 'to finish off', 'Verbs', ['일을 마무리해요.', 'কাজ শেষ করি।', 'I finish off the work.']),
    vocab(U, 11, '다시', 'dasi', 'আবার', 'again', 'Adverbs', ['다시 확인해요.', 'আবার দেখি।', 'I check again.']),
    vocab(U, 12, '항상', 'hangsang', 'সবসময়', 'always', 'Adverbs', ['항상 조심해요.', 'সবসময় সতর্ক থাকি।', 'I am always careful.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Make sure to / let us try to: -도록 하다', form: 'Stem + 도록 하세요 / 하자',
      bn: 'চেষ্টা বা সতর্কতার নির্দেশ: "...করার চেষ্টা করুন / ...নিশ্চিত করুন"। মূলের পরে 도록 하세요 (আদেশ), 도록 하겠습니다 (প্রতিজ্ঞা), 도록 하자 (প্রস্তাব, অনানুষ্ঠানিক)।',
      en: 'Asks or promises to make an effort so that something happens: "make sure to ...". Add 도록 하세요 (instruction), 도록 하겠습니다 (promise) or 도록 하자 (informal "let us"). Negative: -지 않도록 하세요.',
      whenToUse: 'Safety and quality reminders at work.',
      examples: [
        { ko: '더 신경 쓰도록 하자.', bn: 'আরও মনোযোগ দিই।', en: 'Let us pay more attention.', kind: 'positive' },
        { ko: '실수하지 않도록 하세요.', bn: 'ভুল না করার চেষ্টা করুন।', en: 'Make sure not to make mistakes.', kind: 'negative' },
        { ko: '다시 확인하도록 하겠습니다.', bn: 'আবার দেখে নেব।', en: 'I will make sure to check again.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 확인하록: it is 확인하도록.', 'Using the informal 하자 with a superior: use 하세요 or 하겠습니다.'],
    }),
    grammar(U, 2, {
      name: 'Come to be: -게 되다', form: 'Stem + 게 되다',
      bn: 'পরিস্থিতির ফলে কিছু হওয়া: "...হয়ে যাওয়া / ...করতে হলো"। মূলের পরে 게 됐어요 (과거), 게 돼요 (বর্তমান)। নিজের ইচ্ছায় নয়, অবস্থার ফল।',
      en: 'Says that something has come about through circumstances: "come to ...", "end up ...". Add 게 됐어요 (past) or 게 돼요 (present) to the stem.',
      whenToUse: 'Telling how you came to work in Korea or learned something.',
      examples: [
        { ko: '한국에서 일하게 됐어요.', bn: 'কোরিয়ায় কাজ করার সুযোগ হলো।', en: 'I came to work in Korea.', kind: 'positive' },
        { ko: '규정을 알게 됐어요.', bn: 'বিধি জানলাম।', en: 'I came to know the regulations.', kind: 'positive' },
        { ko: '다시 가게 돼요.', bn: 'আবার যেতে হচ্ছে।', en: 'I end up going again.', kind: 'positive' },
      ],
      commonMistakes: ['Using it for a plan you chose: 게 되다 describes a result.', 'Writing 일하기 됐어요: it is 일하게 됐어요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A mistake', lines: [
      { speaker: 'A', ko: '실수를 했어요.', bn: 'ভুল করেছি।', en: 'I made a mistake.' },
      { speaker: 'B', ko: '실수를 반복하지 않도록 하세요.', bn: 'ভুল আবার না করার চেষ্টা করুন।', en: 'Make sure not to repeat the mistake.' },
      { speaker: 'A', ko: '네, 다시 확인하도록 하겠습니다.', bn: 'হ্যাঁ, আবার দেখে নেব।', en: 'Yes, I will make sure to check again.' },
      { speaker: 'B', ko: '항상 주의하세요.', bn: 'সবসময় সতর্ক থাকুন।', en: 'Always be careful.' },
    ] },
    { id: 'd2', title: 'How I came to Korea', lines: [
      { speaker: 'A', ko: '어떻게 한국에서 일하게 됐어요?', bn: 'কীভাবে কোরিয়ায় কাজ করার সুযোগ হলো?', en: 'How did you come to work in Korea?' },
      { speaker: 'B', ko: '한국어를 배우고 시험을 봤어요.', bn: 'কোরিয়ান শিখে পরীক্ষা দিয়েছি।', en: 'I learned Korean and took the test.' },
      { speaker: 'A', ko: '노력했군요.', bn: 'অনেক চেষ্টা করেছেন দেখছি।', en: 'You made a real effort.' },
      { speaker: 'B', ko: '네, 열심히 했어요.', bn: 'হ্যাঁ, মন দিয়ে করেছি।', en: 'Yes, I worked hard.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '실수 = ?', ['ভুল', 'সতর্কতা', 'অভ্যাস', 'বিধি'], 0, '실수 মানে "ভুল"; 주의 মানে "সতর্কতা"।', '실수 is "mistake"; 주의 is "caution".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "regulation".', ['규정', '습관', '신경', '일정'], 0, '규정 মানে "বিধি"।', '규정 means "regulation".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "always".', ['다시', '항상', '아마', '꼭'], 1, '항상 মানে "সবসময়"; 다시 আবার।', '항상 is "always"; 다시 is "again".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '확인하다 → "Make sure to check."', ['확인하도록 하세요', '확인하록 하세요', '확인한도록 하세요', '확인하게 해요요'], 0, '도록 하다 সরাসরি মূলের পরে।', '도록 하다 attaches straight to the stem.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '실수하다 → "Make sure not to make mistakes."', ['실수하지 않도록 하세요', '실수 안 하도록 하지 마세요', '실수하지 마도록 하세요', '실수하도록 하지 않세요'], 0, 'নিষেধ: -지 않도록 하세요।', 'Negative: -지 않도록 하세요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '일하다 → "I came to work."', ['일하게 됐어요', '일하기 됐어요', '일하는 됐어요', '일하게 했어요 됐어요'], 0, 'সঠিক রূপ: 게 되다: 일하게 됐어요।', '게 되다: 일하게 됐어요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '알다 → "I came to know."', ['알게 됐어요', '알기 됐어요', '아는 됐어요', '알아 됐어요'], 0, 'সঠিক রূপ: 알 + 게 됐어요।', '알 plus 게 됐어요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 실수를 했어요.\nB: 실수를 반복하지 않도록 하세요.\nWhat does B ask?', ['do not repeat the mistake', 'forget the mistake', 'go home', 'start overtime'], 0, '반복하지 않도록 = আবার না করার চেষ্টা।', '반복하지 않도록 means "make sure not to repeat".'),
  ],
};
