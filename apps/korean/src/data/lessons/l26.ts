import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l26';
// Lesson 26: 밥을 먹은 후에 이 약을 드세요 (medicine; grammar: -(으)ㄴ 후에, -지 마세요).
export const l26: Lesson = {
  id: U, unit: 26,
  objectives: ['Understand how to take medicine at a pharmacy', 'Say "after doing" with -(으)ㄴ 후에', 'Say "please do not" with -지 마세요'],
  vocabulary: [
    vocab(U, 1, '약', 'yak', 'ওষুধ', 'medicine', 'Health', ['약을 먹어요.', 'ওষুধ খাই।', 'I take medicine.']),
    vocab(U, 2, '식사', 'siksa', 'খাবার / আহার', 'meal', 'Health', ['식사 후에 약을 먹어요.', 'খাওয়ার পরে ওষুধ খাই।', 'I take medicine after a meal.']),
    vocab(U, 3, '아침', 'achim', 'সকাল / সকালের খাবার', 'morning, breakfast', 'Time', ['아침에 약을 먹어요.', 'সকালে ওষুধ খাই।', 'I take medicine in the morning.']),
    vocab(U, 4, '점심', 'jeomsim', 'দুপুর / দুপুরের খাবার', 'noon, lunch', 'Time', ['점심을 먹어요.', 'দুপুরের খাবার খাই।', 'I eat lunch.']),
    vocab(U, 5, '저녁', 'jeonyeok', 'সন্ধ্যা / রাতের খাবার', 'evening, dinner', 'Time', ['저녁에 쉬어요.', 'সন্ধ্যায় বিশ্রাম নিই।', 'I rest in the evening.']),
    vocab(U, 6, '하루', 'haru', 'একদিন', 'one day, a day', 'Time', ['하루에 세 번 먹어요.', 'দিনে তিনবার খাই।', 'I take it three times a day.']),
    vocab(U, 7, '번', 'beon', 'বার', 'time(s), occasion', 'Counters', ['하루에 세 번 먹어요.', 'দিনে তিনবার খাই।', 'I take it three times a day.']),
    vocab(U, 8, '드시다', 'deusida', 'খাওয়া (সম্মানে)', 'to eat (honorific)', 'Verbs', ['약을 드시고 쉬세요.', 'ওষুধ খেয়ে বিশ্রাম নিন।', 'Take the medicine and rest.']),
    vocab(U, 9, '감기', 'gamgi', 'সর্দি-কাশি', 'cold (illness)', 'Health', ['감기에 걸렸어요.', 'আমার সর্দি-কাশি হয়েছে।', 'I have caught a cold.']),
    vocab(U, 10, '열', 'yeol', 'জ্বর', 'fever', 'Health', ['열이 나요.', 'জ্বর হচ্ছে।', 'I have a fever.']),
    vocab(U, 11, '술', 'sul', 'মদ', 'alcohol', 'Health', ['술을 마시고 싶어요.', 'মদ খেতে চাই।', 'I want to drink alcohol.']),
    vocab(U, 12, '걸리다', 'geollida', 'ধরা (রোগ) / সময় লাগা', 'to catch (illness), to take (time)', 'Verbs', ['감기에 걸리고 열이 나요.', 'সর্দি-কাশি ধরেছে আর জ্বর হচ্ছে।', 'I caught a cold and have a fever.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'After: -(으)ㄴ 후에', form: 'Vowel stem + ㄴ 후에 / consonant stem + 은 후에',
      bn: '"...করার পরে": স্বরে শেষ মূলের পরে ㄴ 후에 (하다 → 한 후에), ব্যঞ্জনে 은 후에 (먹다 → 먹은 후에)। বিশেষ্যের সাথে: 식사 후에।',
      en: 'Means "after doing". After a vowel stem add ㄴ 후에 (하다 → 한 후에); after a consonant stem add 은 후에 (먹다 → 먹은 후에). With a noun just say noun + 후에 (식사 후에).',
      whenToUse: 'Instructions on when to take medicine.',
      examples: [
        { ko: '밥을 먹은 후에 이 약을 드세요.', bn: 'ভাত খাওয়ার পরে এই ওষুধ খান।', en: 'Take this medicine after you eat.', kind: 'positive' },
        { ko: '일이 끝난 후에 쉬어요.', bn: 'কাজ শেষ হওয়ার পরে বিশ্রাম নিই।', en: 'I rest after work ends.', kind: 'positive' },
        { ko: '식사한 후에 약을 먹어요.', bn: 'খাবার খাওয়ার পরে ওষুধ খাই।', en: 'I take medicine after eating.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹ㄴ 후에: 먹 ends in a consonant, so 먹은 후에.', 'Using it with a plan for the future: it only says "after".'],
    }),
    grammar(U, 2, {
      name: 'Please do not: -지 마세요', form: 'Stem + 지 마세요',
      bn: 'নিষেধ বা অনুরোধ: "দয়া করে ...করবেন না"। মূলের পরে 지 마세요, স্বর বা ব্যঞ্জন যাই হোক।',
      en: 'A polite request not to do something: "please do not ...". Add 지 마세요 directly to the stem.',
      whenToUse: 'Advice such as not to drink alcohol while ill.',
      examples: [
        { ko: '술을 마시지 마세요.', bn: 'মদ খাবেন না।', en: 'Please do not drink alcohol.', kind: 'negative' },
        { ko: '찬 물을 먹지 마세요.', bn: 'ঠান্ডা পানি খাবেন না।', en: 'Please do not drink cold water.', kind: 'negative' },
        { ko: '일하지 마세요.', bn: 'কাজ করবেন না।', en: 'Please do not work.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 안 마세요: it is 지 마세요.', 'Using it with a statement of fact: it is only a request.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the pharmacy', lines: [
      { speaker: 'A', ko: '이 약을 어떻게 먹어요?', bn: 'এই ওষুধ কীভাবে খাব?', en: 'How do I take this medicine?' },
      { speaker: 'B', ko: '밥을 먹은 후에 드세요.', bn: 'ভাত খাওয়ার পরে খান।', en: 'Take it after you eat.' },
      { speaker: 'A', ko: '하루에 몇 번 먹어요?', bn: 'দিনে কয়বার খাব?', en: 'How many times a day?' },
      { speaker: 'B', ko: '하루에 세 번 드세요.', bn: 'দিনে তিনবার খান।', en: 'Take it three times a day.' },
    ] },
    { id: 'd2', title: 'A cold', lines: [
      { speaker: 'A', ko: '감기에 걸렸어요. 열이 나요.', bn: 'সর্দি-কাশি হয়েছে। জ্বর হচ্ছে।', en: 'I have a cold and a fever.' },
      { speaker: 'B', ko: '술을 마시지 마세요.', bn: 'মদ খাবেন না।', en: 'Please do not drink alcohol.' },
      { speaker: 'A', ko: '네, 알겠어요.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, I understand.' },
      { speaker: 'B', ko: '푹 쉬세요.', bn: 'ভালো করে বিশ্রাম নিন।', en: 'Rest well.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '약 = ?', ['ওষুধ', 'জ্বর', 'সর্দি-কাশি', 'মদ'], 0, '약 মানে "ওষুধ"; 열 মানে "জ্বর"।', '약 is "medicine"; 열 is "fever".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "dinner, evening".', ['아침', '점심', '저녁', '하루'], 2, '저녁 মানে "সন্ধ্যা, রাতের খাবার"।', '저녁 means "evening, dinner".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "cold (illness)".', ['감기', '식사', '술', '번'], 0, '감기 মানে "সর্দি-কাশি"।', '감기 means "cold".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '먹다 → "after eating"', ['먹은 후에', '먹ㄴ 후에', '먹는 후에', '먹을 후에'], 0, '먹 ব্যঞ্জনে শেষ, তাই 은 후에।', '먹 ends in a consonant, so 은 후에.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '하다 → "after doing"', ['한 후에', '하은 후에', '하는 후에', '할 후에'], 0, '하 স্বরে শেষ, তাই ㄴ 후에: 한 후에।', '하 ends in a vowel, so ㄴ 후에: 한 후에.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '마시다 → "Please do not drink."', ['마시지 마세요', '안 마시지 마세요', '마시 마세요', '마셔 마세요'], 0, '지 마세요 সরাসরি মূলের পরে।', '지 마세요 follows the stem directly.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '가다 → "Please do not go."', ['가지 마세요', '가는 마세요', '가면 마세요', '가어 마세요'], 0, '가 + 지 마세요; মূলের পরে সরাসরি বসে।', '가 plus 지 마세요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 이 약을 어떻게 먹어요?\nB: 밥을 먹은 후에 드세요.\nWhen should A take the medicine?', ['after eating', 'before eating', 'at night only', 'never'], 0, '먹은 후에 = খাওয়ার পরে।', '먹은 후에 means "after eating".'),
  ],
};
