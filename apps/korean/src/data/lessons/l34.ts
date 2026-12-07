import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l34';
// Lesson 34: 아기 옷을 선물하는 게 어때요? (gifts and celebrations; grammar: -는 게 어때요, -고 나서).
export const l34: Lesson = {
  id: U, unit: 34,
  objectives: ['Suggest a gift for a celebration', 'Suggest with -는 게 어때요', 'Say "after doing" with -고 나서'],
  vocabulary: [
    vocab(U, 1, '아기', 'agi', 'শিশু', 'baby', 'People', ['아기가 자요.', 'শিশু ঘুমায়।', 'The baby is sleeping.']),
    vocab(U, 2, '옷', 'ot', 'কাপড়', 'clothes', 'Things', ['옷을 사요.', 'কাপড় কিনি।', 'I buy clothes.']),
    vocab(U, 3, '선물', 'seonmul', 'উপহার', 'gift', 'Things', ['선물을 사요.', 'উপহার কিনি।', 'I buy a gift.']),
    vocab(U, 4, '생일', 'saengil', 'জন্মদিন', 'birthday', 'Celebration', ['생일을 축하해요.', 'জন্মদিনের শুভেচ্ছা জানাই।', 'I celebrate a birthday.']),
    vocab(U, 5, '결혼', 'gyeolhon', 'বিয়ে', 'marriage, wedding', 'Celebration', ['결혼을 축하해요.', 'বিয়ের শুভেচ্ছা জানাই।', 'I congratulate on the wedding.']),
    vocab(U, 6, '축하하다', 'chukhahada', 'শুভেচ্ছা জানানো', 'to congratulate', 'Celebration', ['생일을 축하해요.', 'জন্মদিনের শুভেচ্ছা জানাই।', 'I congratulate on a birthday.']),
    vocab(U, 7, '돌잔치', 'doljanchi', 'শিশুর প্রথম জন্মদিনের অনুষ্ঠান', 'first birthday party', 'Celebration', ['돌잔치에 가요.', 'প্রথম জন্মদিনের অনুষ্ঠানে যাই।', 'I go to a first birthday party.']),
    vocab(U, 8, '카드', 'kadeu', 'কার্ড', 'card', 'Things', ['카드를 보내요.', 'কার্ড পাঠাই।', 'I send a card.']),
    vocab(U, 9, '포장하다', 'pojanghada', 'মোড়ানো', 'to wrap', 'Verbs', ['선물을 포장해요.', 'উপহার মুড়ি।', 'I wrap the gift.']),
    vocab(U, 10, '초대하다', 'chodaehada', 'নিমন্ত্রণ করা', 'to invite', 'Verbs', ['친구를 초대해요.', 'বন্ধুকে নিমন্ত্রণ করি।', 'I invite a friend.']),
    vocab(U, 11, '파티', 'pati', 'পার্টি', 'party', 'Celebration', ['파티에 가요.', 'পার্টিতে যাই।', 'I go to the party.']),
    vocab(U, 12, '사다', 'sada', 'কেনা', 'to buy', 'Verbs', ['옷을 사요.', 'কাপড় কিনি।', 'I buy clothes.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Suggesting: -는 게 어때요?', form: 'Verb stem + 는 게 어때요?',
      bn: 'পরামর্শ: "...করলে কেমন হয়?" ক্রিয়ার মূলের পরে 는 게 어때요? (গঠনে 게 = 것이)। ㄹ-মূলে ㄹ বাদ যায়।',
      en: 'Suggests an idea: "How about ...ing?" Add 는 게 어때요? to the verb stem (게 is short for 것이). ㄹ-stems drop the ㄹ.',
      whenToUse: 'Making a friendly suggestion about gifts, plans and food.',
      examples: [
        { ko: '아기 옷을 선물하는 게 어때요?', bn: 'শিশুর কাপড় উপহার দিলে কেমন হয়?', en: 'How about giving baby clothes as a gift?', kind: 'question' },
        { ko: '같이 가는 게 어때요?', bn: 'একসাথে গেলে কেমন হয়?', en: 'How about going together?', kind: 'question' },
        { ko: '카드를 보내는 게 어때요?', bn: 'কার্ড পাঠালে কেমন হয়?', en: 'How about sending a card?', kind: 'question' },
      ],
      commonMistakes: ['Writing 가을 게 어때요: verbs take 는, so 가는 게.', 'Using it for a command: it is a soft suggestion.'],
    }),
    grammar(U, 2, {
      name: 'After doing: -고 나서', form: 'Stem + 고 나서',
      bn: 'একটি কাজ শেষ করে অন্যটি: "...করার পরে"। মূলের পরে 고 나서, স্বর বা ব্যঞ্জন যাই হোক। -(으)ㄴ 후에-র মতো।',
      en: 'Means "after finishing ..., then ...". Add 고 나서 to the stem. It is close to -(으)ㄴ 후에.',
      whenToUse: 'Telling steps in order.',
      examples: [
        { ko: '선물을 사고 나서 포장해요.', bn: 'উপহার কিনে তারপর মুড়ি।', en: 'After buying the gift, I wrap it.', kind: 'positive' },
        { ko: '밥을 먹고 나서 약을 먹어요.', bn: 'ভাত খেয়ে তারপর ওষুধ খাই।', en: 'After eating I take medicine.', kind: 'positive' },
        { ko: '카드를 쓰고 나서 보내요.', bn: 'কার্ড লিখে তারপর পাঠাই।', en: 'After writing the card, I send it.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 사고서 only: 고 나서 is the full form.', 'Adding the past tense: 샀고 나서 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A baby gift', lines: [
      { speaker: 'A', ko: '돌잔치에 가요. 뭘 선물할까요?', bn: 'প্রথম জন্মদিনে যাব। কী উপহার দেব?', en: 'I am going to a first birthday party. What shall I give?' },
      { speaker: 'B', ko: '아기 옷을 선물하는 게 어때요?', bn: 'শিশুর কাপড় উপহার দিলে কেমন হয়?', en: 'How about giving baby clothes?' },
      { speaker: 'A', ko: '좋아요. 옷을 사고 나서 포장할게요.', bn: 'ভালো। কাপড় কিনে মুড়ব।', en: 'Good. I will wrap it after buying it.' },
      { speaker: 'B', ko: '카드도 쓰세요.', bn: 'কার্ডও লিখুন।', en: 'Write a card too.' },
    ] },
    { id: 'd2', title: 'A party', lines: [
      { speaker: 'A', ko: '생일 파티에 친구를 초대해요.', bn: 'জন্মদিনের পার্টিতে বন্ধুকে নিমন্ত্রণ করি।', en: 'I invite a friend to the birthday party.' },
      { speaker: 'B', ko: '같이 가는 게 어때요?', bn: 'একসাথে গেলে কেমন হয়?', en: 'How about going together?' },
      { speaker: 'A', ko: '네, 선물을 사고 나서 가요.', bn: 'হ্যাঁ, উপহার কিনে যাই।', en: 'Yes, let us go after buying a gift.' },
      { speaker: 'B', ko: '축하해요!', bn: 'অভিনন্দন!', en: 'Congratulations!' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '선물 = ?', ['উপহার', 'কার্ড', 'পার্টি', 'কাপড়'], 0, '선물 মানে "উপহার"।', '선물 means "gift".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "baby".', ['아기', '결혼', '생일', '파티'], 0, '아기 মানে "শিশু"।', '아기 means "baby".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to wrap".', ['초대하다', '포장하다', '축하하다', '사다'], 1, '포장하다 মানে "মোড়ানো"।', '포장하다 means "to wrap".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '가다 → "How about going?"', ['가는 게 어때요?', '갈 게 어때요?', '간 게 어때요?', '가고 게 어때요?'], 0, 'ক্রিয়ার মূলের পরে 는 게 어때요?', 'Verb stem + 는 게 어때요?'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '선물하다 → "How about giving a gift?"', ['선물하는 게 어때요?', '선물할 게 어때요?', '선물한 게 어때요?', '선물해 게 어때요?'], 0, '선물하 মূলের পরে 는 게 어때요?', '선물하 plus 는 게 어때요?'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '사다 → "after buying"', ['사고 나서', '사서 나서', '산 나서', '살고 나서'], 0, '사 মূলের পরে 고 나서।', '사 plus 고 나서.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which is correct?', ['밥을 먹고 나서 쉬어요.', '밥을 먹었고 나서 쉬어요.', '밥을 먹으고 나서 쉬어요.', '밥을 먹고서 나 쉬어요.'], 0, '고 나서 সরাসরি মূলের সাথে।', '고 나서 attaches straight to the stem.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 아기 옷을 선물하는 게 어때요?\nB: 좋아요.\nWhat does A suggest?', ['baby clothes as a gift', 'a party', 'a card only', 'a phone'], 0, '아기 옷 = শিশুর কাপড়।', '아기 옷 means "baby clothes".'),
  ],
};
