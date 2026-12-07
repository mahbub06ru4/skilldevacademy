import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l31';
// Lesson 31: 우리 고향은 서울보다 공기가 맑아요 (comparing places; grammar: -지만, 보다).
export const l31: Lesson = {
  id: U, unit: 31,
  objectives: ['Compare your hometown with a city', 'Say "but" with -지만', 'Say "than" with 보다'],
  vocabulary: [
    vocab(U, 1, '서울', 'seoul', 'সিউল', 'Seoul', 'Places', ['서울은 복잡해요.', 'সিউল ভিড়ে ভরা।', 'Seoul is crowded.']),
    vocab(U, 2, '공기', 'gonggi', 'বাতাস', 'air', 'Nature', ['공기가 맑아요.', 'বাতাস পরিষ্কার।', 'The air is clean.']),
    vocab(U, 3, '도시', 'dosi', 'শহর', 'city', 'Places', ['도시는 복잡해요.', 'শহর ভিড়ে ভরা।', 'The city is crowded.']),
    vocab(U, 4, '시골', 'sigol', 'গ্রাম', 'countryside', 'Places', ['시골은 조용해요.', 'গ্রাম শান্ত।', 'The countryside is quiet.']),
    vocab(U, 5, '깨끗하다', 'kkaekkeuthada', 'পরিষ্কার হওয়া', 'to be clean', 'States', ['공기가 깨끗해요.', 'বাতাস পরিষ্কার।', 'The air is clean.']),
    vocab(U, 6, '복잡하다', 'bokjaphada', 'ভিড়ে ভরা হওয়া', 'to be crowded, complicated', 'States', ['서울은 복잡해요.', 'সিউল ভিড়ে ভরা।', 'Seoul is crowded.']),
    vocab(U, 7, '조용하다', 'joyonghada', 'শান্ত হওয়া', 'to be quiet', 'States', ['시골은 조용해요.', 'গ্রাম শান্ত।', 'The countryside is quiet.']),
    vocab(U, 8, '비싸다', 'bissada', 'দামী হওয়া', 'to be expensive', 'States', ['서울은 물가가 비싸요.', 'সিউলে জিনিসের দাম বেশি।', 'Prices are high in Seoul.']),
    vocab(U, 9, '싸다', 'ssada', 'সস্তা হওয়া', 'to be cheap', 'States', ['시골은 물가가 싸요.', 'গ্রামে জিনিসের দাম কম।', 'Prices are low in the countryside.']),
    vocab(U, 10, '더', 'deo', 'আরও / বেশি', 'more', 'Adverbs', ['시골이 더 조용해요.', 'গ্রাম আরও শান্ত।', 'The countryside is quieter.']),
    vocab(U, 11, '인구', 'ingu', 'জনসংখ্যা', 'population', 'Places', ['서울은 인구가 많아요.', 'সিউলের জনসংখ্যা বেশি।', 'Seoul has a large population.']),
    vocab(U, 12, '물가', 'mulga', 'জিনিসপত্রের দাম', 'prices, cost of living', 'Places', ['물가가 비싸요.', 'জিনিসের দাম বেশি।', 'Prices are high.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'But: -지만', form: 'Stem + 지만',
      bn: 'বৈপরীত্য: "...কিন্তু"। ক্রিয়া বা বিশেষণের মূলের পরে 지만, স্বর বা ব্যঞ্জন যাই হোক।',
      en: 'Connects two contrasting statements: "but". Add 지만 directly to the stem.',
      whenToUse: 'Comparing good and bad points.',
      examples: [
        { ko: '서울은 복잡하지만 재미있어요.', bn: 'সিউল ভিড় কিন্তু মজার।', en: 'Seoul is crowded but fun.', kind: 'positive' },
        { ko: '시골은 조용하지만 불편해요.', bn: 'গ্রাম শান্ত কিন্তু অসুবিধাজনক।', en: 'The countryside is quiet but inconvenient.', kind: 'positive' },
        { ko: '비싸지만 맛있어요.', bn: 'দামী কিন্তু সুস্বাদু।', en: 'It is expensive but tasty.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 복잡해지만: attach 지만 to the stem 복잡하.', 'Using it for a reason: 지만 is contrast, not cause.'],
    }),
    grammar(U, 2, {
      name: 'Than: 보다', form: 'Noun + 보다',
      bn: 'তুলনা: "...র চেয়ে"। যার সাথে তুলনা তার পরে 보다। সাধারণ গঠন: A이/가 B보다 (더) ...। 더 বসালে "আরও" জোর পায়।',
      en: 'Compares two things: "than". Put 보다 after the thing you compare with: A이/가 B보다 (더) ... . 더 adds "even more".',
      whenToUse: 'Comparing places, prices and people.',
      examples: [
        { ko: '우리 고향은 서울보다 공기가 맑아요.', bn: 'আমাদের এলাকা সিউলের চেয়ে বাতাস পরিষ্কার।', en: 'The air in my hometown is cleaner than in Seoul.', kind: 'positive' },
        { ko: '서울이 시골보다 물가가 비싸요.', bn: 'সিউলে গ্রামের চেয়ে দাম বেশি।', en: 'Prices are higher in Seoul than in the countryside.', kind: 'positive' },
        { ko: '시골이 도시보다 더 조용해요.', bn: 'গ্রাম শহরের চেয়ে আরও শান্ত।', en: 'The countryside is quieter than the city.', kind: 'positive' },
      ],
      commonMistakes: ['Putting 보다 after the thing being described: it follows the thing compared with.', 'Writing 서울이보다: 보다 attaches directly to the noun.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'My hometown', lines: [
      { speaker: 'A', ko: '고향은 어때요?', bn: 'আপনার এলাকা কেমন?', en: 'What is your hometown like?' },
      { speaker: 'B', ko: '서울보다 공기가 맑아요.', bn: 'সিউলের চেয়ে বাতাস পরিষ্কার।', en: 'The air is cleaner than in Seoul.' },
      { speaker: 'A', ko: '물가는요?', bn: 'জিনিসের দাম?', en: 'And prices?' },
      { speaker: 'B', ko: '서울보다 싸요.', bn: 'সিউলের চেয়ে কম।', en: 'Cheaper than Seoul.' },
    ] },
    { id: 'd2', title: 'City and countryside', lines: [
      { speaker: 'A', ko: '서울은 어때요?', bn: 'সিউল কেমন?', en: 'What is Seoul like?' },
      { speaker: 'B', ko: '복잡하지만 재미있어요.', bn: 'ভিড় কিন্তু মজার।', en: 'Crowded but fun.' },
      { speaker: 'A', ko: '시골은요?', bn: 'গ্রাম?', en: 'And the countryside?' },
      { speaker: 'B', ko: '조용하지만 심심해요.', bn: 'শান্ত কিন্তু একঘেয়ে।', en: 'Quiet but boring.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '시골 = ?', ['গ্রাম', 'শহর', 'বাতাস', 'দাম'], 0, '시골 মানে "গ্রাম"; 도시 মানে "শহর"।', '시골 is "countryside"; 도시 is "city".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "expensive".', ['싸다', '비싸다', '조용하다', '깨끗하다'], 1, '비싸다 মানে "দামী হওয়া"; 싸다 সস্তা।', '비싸다 is "expensive"; 싸다 is "cheap".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "population".', ['물가', '인구', '공기', '도시'], 1, '인구 মানে "জনসংখ্যা"।', '인구 means "population".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '복잡하다 → "crowded, but ..."', ['복잡하지만', '복잡해지만', '복잡하는지만', '복잡한지만'], 0, '지만 সরাসরি মূলের পরে।', '지만 follows the stem directly.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '비싸다 → "expensive, but ..."', ['비싸지만', '비싼지만', '비싸어지만', '비싸으지만'], 0, '비싸 + 지만; মূলের পরে সরাসরি বসে।', '비싸 plus 지만.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '서울( ) 시골이 더 조용해요. (than Seoul)', ['보다', '이나', '까지', '에서'], 0, '"চেয়ে" বোঝাতে 보다।', '보다 means "than".'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which means "Seoul is more expensive than the countryside"?', ['서울이 시골보다 비싸요.', '시골이 서울보다 비싸요.', '서울이 시골보다 싸요.', '서울을 시골보다 비싸요.'], 0, 'A이/가 B보다 — যার সাথে তুলনা তার পরে 보다।', 'A이/가 B보다: 보다 follows the thing compared with.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 고향은 어때요?\nB: 서울보다 공기가 맑아요.\nWhat is better in B\'s hometown?', ['the air', 'the prices', 'the buses', 'the food'], 0, '공기가 맑아요 = বাতাস পরিষ্কার।', '공기가 맑아요 means "the air is clean".'),
  ],
};
