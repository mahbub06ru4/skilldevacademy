import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l20';
// Lesson 20: 저는 설거지를 할게요 (housework; grammar: -(으)ㄹ게요, -는 것).
export const l20: Lesson = {
  id: U, unit: 20,
  objectives: ['Name common housework', 'Offer or promise to do something with -(으)ㄹ게요', 'Turn a verb into a noun with -는 것'],
  vocabulary: [
    vocab(U, 1, '설거지', 'seolgeoji', 'বাসন ধোয়া', 'washing the dishes', 'Housework', ['저는 설거지를 해요.', 'আমি বাসন ধুই।', 'I wash the dishes.']),
    vocab(U, 2, '청소', 'cheongso', 'পরিষ্কার', 'cleaning', 'Housework', ['주말에 청소를 해요.', 'সপ্তাহান্তে পরিষ্কার করি।', 'I clean at the weekend.']),
    vocab(U, 3, '빨래', 'ppallae', 'কাপড় ধোয়া', 'laundry', 'Housework', ['빨래를 해요.', 'কাপড় ধুই।', 'I do the laundry.']),
    vocab(U, 4, '쓰레기', 'sseuregi', 'ময়লা', 'rubbish', 'Housework', ['쓰레기를 버려요.', 'ময়লা ফেলি।', 'I throw away the rubbish.']),
    vocab(U, 5, '방', 'bang', 'ঘর / কক্ষ', 'room', 'Home', ['방을 청소해요.', 'ঘর পরিষ্কার করি।', 'I clean the room.']),
    vocab(U, 6, '부엌', 'bueok', 'রান্নাঘর', 'kitchen', 'Home', ['부엌에서 요리해요.', 'রান্নাঘরে রান্না করি।', 'I cook in the kitchen.']),
    vocab(U, 7, '닦다', 'dakda', 'মোছা', 'to wipe', 'Verbs', ['책상을 닦아요.', 'টেবিল মুছি।', 'I wipe the desk.']),
    vocab(U, 8, '버리다', 'beorida', 'ফেলে দেওয়া', 'to throw away', 'Verbs', ['쓰레기를 버리러 가요.', 'ময়লা ফেলতে যাই।', 'I go to throw away the rubbish.']),
    vocab(U, 9, '도와주다', 'dowajuda', 'সাহায্য করা', 'to help', 'Verbs', ['저를 도와주세요.', 'আমাকে সাহায্য করুন।', 'Please help me.']),
    vocab(U, 10, '정리하다', 'jeongrihada', 'গুছিয়ে রাখা', 'to tidy up', 'Housework', ['방을 정리해요.', 'ঘর গুছিয়ে রাখি।', 'I tidy up the room.']),
    vocab(U, 11, '요리하다', 'yorihada', 'রান্না করা', 'to cook', 'Housework', ['부엌에서 요리해요.', 'রান্নাঘরে রান্না করি।', 'I cook in the kitchen.']),
    vocab(U, 12, '끝나다', 'kkeutnada', 'শেষ হওয়া', 'to finish, to end', 'Verbs', ['일이 끝나요.', 'কাজ শেষ হয়।', 'The work ends.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'I will (offer or promise): -(으)ㄹ게요', form: 'Vowel stem + ㄹ게요 / consonant stem + 을게요',
      bn: 'সিদ্ধান্ত, প্রতিশ্রুতি বা সাহায্যের প্রস্তাব: "আমি ...ব"। স্বরে শেষ মূলের পরে ㄹ게요 (하다 → 할게요), ব্যঞ্জনে 을게요 (먹다 → 먹을게요)। শুধু নিজের (বক্তার) জন্য; প্রশ্নে ব্যবহার হয় না।',
      en: 'Says what you will do as a promise or an offer to the listener. Add ㄹ게요 after a vowel stem (하다 → 할게요) or 을게요 after a consonant stem (먹다 → 먹을게요). It is only for "I", and not used in questions.',
      whenToUse: 'Offering to help: 제가 설거지를 할게요.',
      examples: [
        { ko: '저는 설거지를 할게요.', bn: 'আমি বাসন ধোব।', en: 'I will do the dishes.', kind: 'positive' },
        { ko: '제가 쓰레기를 버릴게요.', bn: 'আমি ময়লা ফেলব।', en: 'I will throw away the rubbish.', kind: 'positive' },
        { ko: '내일 청소를 도와줄게요.', bn: 'আগামীকাল পরিষ্কারে সাহায্য করব।', en: 'I will help with the cleaning tomorrow.', kind: 'positive' },
      ],
      commonMistakes: ['Using it in a question: for "will you?" use -(으)ㄹ래요.', 'Using it for another person: -(으)ㄹ게요 is only for "I".'],
    }),
    grammar(U, 2, {
      name: 'Making a noun: -는 것', form: 'Verb stem + 는 것',
      bn: 'ক্রিয়াকে বিশেষ্য বানায়: "...করা"। ক্রিয়ার মূলের পরে 는 것। এরপর 이 বা 을 বসে: 청소하는 것이 힘들어요 = "পরিষ্কার করা কঠিন"।',
      en: 'Turns a verb into a noun: "doing ...". Add 는 것 to the verb stem, then use it like a noun with 이/가 or 을/를.',
      whenToUse: 'Saying that doing something is good, hard or easy.',
      examples: [
        { ko: '청소하는 것이 힘들어요.', bn: 'পরিষ্কার করা কঠিন।', en: 'Cleaning is hard.', kind: 'positive' },
        { ko: '밥을 먹는 것이 좋아요.', bn: 'ভাত খাওয়া ভালো।', en: 'Eating rice is good.', kind: 'positive' },
        { ko: '영화를 보는 것이 좋아요.', bn: 'সিনেমা দেখা ভালো।', en: 'Watching movies is good.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹은 것이 for "eating": 는 것 is the present noun form.', 'Dropping 것: 먹는이 is wrong; it is 먹는 것이.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Sharing housework', lines: [
      { speaker: 'A', ko: '오늘 누가 설거지를 해요?', bn: 'আজ কে বাসন ধোবে?', en: 'Who will do the dishes today?' },
      { speaker: 'B', ko: '저는 설거지를 할게요.', bn: 'আমি বাসন ধোব।', en: 'I will do the dishes.' },
      { speaker: 'A', ko: '그럼 저는 쓰레기를 버릴게요.', bn: 'তাহলে আমি ময়লা ফেলব।', en: 'Then I will throw away the rubbish.' },
      { speaker: 'B', ko: '고마워요.', bn: 'ধন্যবাদ।', en: 'Thank you.' },
    ] },
    { id: 'd2', title: 'A hard job', lines: [
      { speaker: 'A', ko: '청소하는 것이 힘들어요.', bn: 'পরিষ্কার করা কঠিন।', en: 'Cleaning is hard.' },
      { speaker: 'B', ko: '제가 도와줄게요.', bn: 'আমি সাহায্য করব।', en: 'I will help.' },
      { speaker: 'A', ko: '방을 정리하고 빨래를 해요.', bn: 'ঘর গুছিয়ে কাপড় ধুই।', en: 'I tidy the room and do the laundry.' },
      { speaker: 'B', ko: '네, 같이 해요.', bn: 'হ্যাঁ, একসাথে করি।', en: 'Yes, let us do it together.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '설거지 = ?', ['বাসন ধোয়া', 'কাপড় ধোয়া', 'রান্না', 'ময়লা'], 0, '설거지 মানে "বাসন ধোয়া"; 빨래 মানে "কাপড় ধোয়া"।', '설거지 is "washing dishes"; 빨래 is "laundry".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "kitchen".', ['방', '부엌', '청소', '쓰레기'], 1, '부엌 মানে "রান্নাঘর"।', '부엌 means "kitchen".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to throw away".', ['닦다', '버리다', '끝나다', '정리하다'], 1, '버리다 মানে "ফেলে দেওয়া"।', '버리다 means "to throw away".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '하다 → "I will do (it)."', ['할게요', '하을게요', '하게요', '하는게요'], 0, '하 স্বরে শেষ, তাই ㄹ게요।', '하 ends in a vowel, so ㄹ게요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "I will eat."', ['먹을게요', '먹ㄹ게요', '먹게요', '먹는게요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 을게요।', '먹 ends in a consonant, so 을게요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', 'Which is wrong?', ['누가 할게요?', '제가 할게요.', '저는 도와줄게요.', '내일 갈게요.'], 0, '-(으)ㄹ게요 প্রশ্নে ব্যবহার হয় না।', '-(으)ㄹ게요 is not used in questions.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '청소하다 → "Cleaning is hard."', ['청소하는 것이 힘들어요', '청소한 것이 힘들어요', '청소하는이 힘들어요', '청소하고 것이 힘들어요'], 0, '현재 বিশেষ্য রূপ: 하는 것।', 'The present noun form is 하는 것.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 오늘 누가 설거지를 해요?\nB: 저는 설거지를 할게요.\nWho will do the dishes?', ['B', 'A', 'the boss', 'nobody'], 0, 'B বলে সে 설거지 করবে।', 'B says B will do the dishes.'),
  ],
};
