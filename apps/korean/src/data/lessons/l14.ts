import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l14';
// Lesson 14: 저는 비빔밥을 먹을래요 (ordering food; vocabulary: restaurant, tastes; grammar: -(으)ㄹ래요, 안).
export const l14: Lesson = {
  id: U, unit: 14,
  objectives: ['Order food and drink in a restaurant', 'Say what you will have and what you do not eat', 'Describe taste simply'],
  vocabulary: [
    vocab(U, 1, '식당', 'sikdang', 'রেস্তোরাঁ', 'restaurant', 'Restaurant', ['식당에서 밥을 먹어요.', 'রেস্তোরাঁয় ভাত খাই।', 'I eat at the restaurant.']),
    vocab(U, 2, '메뉴', 'menyu', 'মেনু', 'menu', 'Restaurant', ['메뉴 주세요.', 'মেনু দিন।', 'The menu, please.']),
    vocab(U, 3, '비빔밥', 'bibimbap', 'বিবিমবাপ (মিশ্র ভাত)', 'bibimbap (mixed rice)', 'Food', ['저는 비빔밥을 먹을래요.', 'আমি বিবিমবাপ খাব।', 'I will have bibimbap.']),
    vocab(U, 4, '김치', 'gimchi', 'কিমচি', 'kimchi', 'Food', ['김치도 먹을래요?', 'কিমচিও খাবেন?', 'Will you have kimchi too?']),
    vocab(U, 5, '밥', 'bap', 'ভাত', 'cooked rice, meal', 'Food', ['밥 주세요.', 'ভাত দিন।', 'Rice, please.']),
    vocab(U, 6, '커피', 'keopi', 'কফি', 'coffee', 'Drinks', ['커피를 마시고 싶어요.', 'কফি খেতে চাই।', 'I want to drink coffee.']),
    vocab(U, 7, '맛있다', 'masitda', 'সুস্বাদু হওয়া', 'to be delicious', 'Taste', ['비빔밥이 맛있어요.', 'বিবিমবাপ সুস্বাদু।', 'The bibimbap is delicious.']),
    vocab(U, 8, '맛없다', 'madeopda', 'স্বাদহীন হওয়া', 'to be not tasty', 'Taste', ['김치가 맛없어요.', 'কিমচি ভালো লাগছে না।', 'The kimchi is not tasty.']),
    vocab(U, 9, '달다', 'dalda', 'মিষ্টি হওয়া', 'to be sweet', 'Taste', ['커피가 달아요.', 'কফি মিষ্টি।', 'The coffee is sweet.']),
    vocab(U, 10, '짜다', 'jjada', 'নোনতা হওয়া', 'to be salty', 'Taste', ['김치가 짜요.', 'কিমচি নোনতা।', 'The kimchi is salty.']),
    vocab(U, 11, '마시다', 'masida', 'পান করা', 'to drink', 'Verbs', ['커피를 마시고 싶어요.', 'কফি পান করতে চাই।', 'I want to drink coffee.']),
    vocab(U, 12, '주문하다', 'jumunhada', 'অর্ডার করা', 'to order', 'Restaurant', ['식당에서 주문해요.', 'রেস্তোরাঁয় অর্ডার করি।', 'I order at the restaurant.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Will / would you like to: -(으)ㄹ래요', form: 'Verb stem + ㄹ래요 (after a vowel) / 을래요 (after a consonant)',
      bn: 'নিজের সিদ্ধান্ত বা ইচ্ছা: "...ব"। প্রশ্নে "আপনি কি ...বেন?"। স্বরে শেষ মূলের পরে ㄹ래요 (마시다 → 마실래요), ব্যঞ্জনে শেষ মূলের পরে 을래요 (먹다 → 먹을래요)।',
      en: 'States what you will do, or asks what the other person will choose. After a vowel stem add ㄹ래요 (마시다 → 마실래요); after a consonant stem add 을래요 (먹다 → 먹을래요). Use it for yourself in statements and for "you" in questions.',
      whenToUse: 'Ordering food or choosing between options.',
      examples: [
        { ko: '저는 비빔밥을 먹을래요.', bn: 'আমি বিবিমবাপ খাব।', en: 'I will have bibimbap.', kind: 'positive' },
        { ko: '커피를 마실래요?', bn: 'কফি খাবেন?', en: 'Will you have coffee?', kind: 'question' },
        { ko: '김치도 먹을래요?', bn: 'কিমচিও খাবেন?', en: 'Will you have kimchi too?', kind: 'question' },
      ],
      commonMistakes: ['Using -(으)ㄹ래요 for a third person: it is for "I" and "you".', 'Writing 마시을래요: 마시 ends in a vowel, so the form is 마실래요.'],
    }),
    grammar(U, 2, {
      name: 'Saying "not": 안', form: '안 + verb or adjective; for 하다 words: noun + 안 + 해요',
      bn: 'নেতিবাচক বোঝাতে ক্রিয়া বা বিশেষণের আগে 안 বসে। 하다 ক্রিয়ায় বিশেষ্যের পরে 안 হয়: 일 안 해요।',
      en: 'Puts "not" before a verb or adjective. With 하다 verbs, 안 goes between the noun and 해요: 일 안 해요.',
      whenToUse: 'To say you do not eat, drink or do something, or that something is not salty.',
      examples: [
        { ko: '저는 김치를 안 먹어요.', bn: 'আমি কিমচি খাই না।', en: 'I do not eat kimchi.', kind: 'negative' },
        { ko: '커피를 안 마셔요.', bn: 'আমি কফি খাই না।', en: 'I do not drink coffee.', kind: 'negative' },
        { ko: '비빔밥이 안 짜요.', bn: 'বিবিমবাপ নোনতা নয়।', en: 'The bibimbap is not salty.', kind: 'negative' },
      ],
      commonMistakes: ['Putting 안 after the verb: say 안 먹어요, not 먹어요 안.', 'With 하다 verbs, 안 goes after the noun: 일 안 해요, not 안 일해요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Ordering', lines: [
      { speaker: 'A', ko: '뭐 먹을래요?', bn: 'কী খাবেন?', en: 'What will you have?' },
      { speaker: 'B', ko: '저는 비빔밥을 먹을래요.', bn: 'আমি বিবিমবাপ খাব।', en: 'I will have bibimbap.' },
      { speaker: 'A', ko: '김치도 먹을래요?', bn: 'কিমচিও খাবেন?', en: 'Will you have kimchi too?' },
      { speaker: 'B', ko: '아니요, 김치는 안 먹어요.', bn: 'না, আমি কিমচি খাই না।', en: 'No, I do not eat kimchi.' },
    ] },
    { id: 'd2', title: 'Tasting', lines: [
      { speaker: 'A', ko: '비빔밥이 맛있어요?', bn: 'বিবিমবাপ কি সুস্বাদু?', en: 'Is the bibimbap delicious?' },
      { speaker: 'B', ko: '네, 맛있어요. 안 짜요.', bn: 'হ্যাঁ, সুস্বাদু। নোনতা নয়।', en: 'Yes, delicious. It is not salty.' },
      { speaker: 'A', ko: '커피도 마실래요?', bn: 'কফিও খাবেন?', en: 'Will you have coffee too?' },
      { speaker: 'B', ko: '네, 마실래요.', bn: 'হ্যাঁ, খাব।', en: 'Yes, I will.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '맛있다 = ?', ['সুস্বাদু হওয়া', 'নোনতা হওয়া', 'মিষ্টি হওয়া', 'ব্যস্ত হওয়া'], 0, '맛있다 মানে "সুস্বাদু হওয়া"।', '맛있다 means "to be delicious".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "menu".', ['메뉴', '식당', '김치', '커피'], 0, '메뉴 মানে "মেনু"।', '메뉴 means "menu".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "salty".', ['달다', '짜다', '맛있다', '마시다'], 1, '짜다 মানে "নোনতা হওয়া"; 달다 মিষ্টি।', '짜다 is "salty"; 달다 is "sweet".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '먹다 → "I will eat."', ['먹을래요', '먹ㄹ래요', '먹래요', '먹을레요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 을래요।', '먹 ends in a consonant, so 을래요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '마시다 → "Will you drink?"', ['마실래요', '마시을래요', '마시래요', '마셔래요'], 0, '마시 স্বরে শেষ, তাই ㄹ래요: 마실래요।', '마시 ends in a vowel, so ㄹ래요: 마실래요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '저는 김치를 ( ) 먹어요. (I do not eat kimchi.)', ['안', '는', '을', '도'], 0, '"না" বোঝাতে ক্রিয়ার আগে 안।', '안 goes before the verb to mean "not".'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '일 ( ) 해요. (I do not work.)', ['안', '는', '이', '을'], 0, '하다 ক্রিয়ায় বিশেষ্যের পরে 안: 일 안 해요।', 'With 하다 verbs, 안 goes after the noun.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 뭐 먹을래요?\nB: 저는 비빔밥을 먹을래요.\nWhat will B have?', ['bibimbap', 'kimchi', 'coffee', 'rice only'], 0, '비빔밥 = বিবিমবাপ।', 'B says 비빔밥, bibimbap.'),
  ],
};
