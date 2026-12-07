import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l32';
// Lesson 32: 복날에는 삼계탕을 먹어요 (seasonal food; grammar: -(으)ㄴ, -아서/어서).
export const l32: Lesson = {
  id: U, unit: 32,
  objectives: ['Talk about a Korean seasonal food tradition', 'Describe a noun with an adjective using -(으)ㄴ', 'Use -아서/어서 for "and then" and for reasons'],
  vocabulary: [
    vocab(U, 1, '복날', 'bongnal', 'গরমের সবচেয়ে কঠিন দিন (বোকনাল)', 'hottest days of summer', 'Culture', ['복날에 삼계탕을 먹어요.', 'বোকনালে সামগ্যেতাং খাই।', 'We eat samgyetang on the hottest days.']),
    vocab(U, 2, '삼계탕', 'samgyetang', 'সামগ্যেতাং (জিনসেং মুরগির স্যুপ)', 'samgyetang (ginseng chicken soup)', 'Food', ['삼계탕이 맛있어요.', 'সামগ্যেতাং সুস্বাদু।', 'The samgyetang is delicious.']),
    vocab(U, 3, '더위', 'deowi', 'গরম', 'heat', 'Weather', ['더위가 심해요.', 'গরম প্রচণ্ড।', 'The heat is severe.']),
    vocab(U, 4, '닭', 'dak', 'মুরগি', 'chicken', 'Food', ['닭을 먹어요.', 'মুরগি খাই।', 'I eat chicken.']),
    vocab(U, 5, '인삼', 'insam', 'জিনসেং', 'ginseng', 'Food', ['인삼을 넣어요.', 'জিনসেং দিই।', 'I put in ginseng.']),
    vocab(U, 6, '힘', 'him', 'শক্তি', 'strength, energy', 'Health', ['힘이 나요.', 'শক্তি পাই।', 'I get energy.']),
    vocab(U, 7, '땀', 'ttam', 'ঘাম', 'sweat', 'Health', ['땀이 나요.', 'ঘাম হচ্ছে।', 'I am sweating.']),
    vocab(U, 8, '보양식', 'boyangsik', 'শক্তিবর্ধক খাবার', 'restorative food', 'Food', ['보양식을 먹어요.', 'শক্তিবর্ধক খাবার খাই।', 'I eat restorative food.']),
    vocab(U, 9, '전통', 'jeontong', 'ঐতিহ্য', 'tradition', 'Culture', ['전통 음식이에요.', 'ঐতিহ্যবাহী খাবার।', 'It is a traditional food.']),
    vocab(U, 10, '음식', 'eumsik', 'খাবার', 'food', 'Food', ['한국 음식이 맛있어요.', 'কোরিয়ান খাবার সুস্বাদু।', 'Korean food is delicious.']),
    vocab(U, 11, '유명하다', 'yumyeonghada', 'বিখ্যাত হওয়া', 'to be famous', 'States', ['삼계탕이 유명해요.', 'সামগ্যেতাং বিখ্যাত।', 'Samgyetang is famous.']),
    vocab(U, 12, '건강하다', 'geonganghada', 'সুস্থ হওয়া', 'to be healthy', 'States', ['건강해요.', 'আমি সুস্থ।', 'I am healthy.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Adjective + noun: -(으)ㄴ', form: 'Vowel adjective stem + ㄴ / consonant adjective stem + 은, then the noun',
      bn: 'বিশেষণ দিয়ে বিশেষ্যকে বর্ণনা: স্বরে শেষ মূলের পরে ㄴ (유명하다 → 유명한 음식), ব্যঞ্জনে 은 (작다 → 작은 그릇)। এই পাঠে শুধু নিয়মিত বিশেষণ।',
      en: 'Lets an adjective describe a noun. After a vowel stem add ㄴ (유명하다 → 유명한 음식); after a consonant stem add 은 (작다 → 작은 그릇). This lesson uses regular adjectives only.',
      whenToUse: 'Describing foods, places and people.',
      examples: [
        { ko: '유명한 음식을 먹어요.', bn: 'বিখ্যাত খাবার খাই।', en: 'I eat famous food.', kind: 'positive' },
        { ko: '건강한 음식이에요.', bn: 'এটি স্বাস্থ্যকর খাবার।', en: 'It is healthy food.', kind: 'positive' },
        { ko: '작은 그릇을 주세요.', bn: 'ছোট বাটি দিন।', en: 'Please give me a small bowl.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 작ㄴ 그릇: 작 ends in a consonant, so 작은.', 'Using ㄴ with 있다: 있다 takes 는 (재미있는).'],
    }),
    grammar(U, 2, {
      name: 'And then / because: -아서/어서', form: 'Stem + 아서 (last vowel ㅏ or ㅗ) / 어서; 하다 → 해서',
      bn: 'দুটি অর্থ: (১) ক্রমিক কাজ "...করে" (가다 → 가서), (২) কারণ "...বলে" (Lesson 15)। ㅏ বা ㅗ হলে 아서, অন্যথায় 어서, 하다 → 해서।',
      en: 'Has two uses: "and then" for actions in order (가다 → 가서) and "because" for reasons (Lesson 15). Use 아서 after ㅏ or ㅗ, otherwise 어서; 하다 becomes 해서.',
      whenToUse: 'Telling a short story in order, or giving a reason.',
      examples: [
        { ko: '식당에 가서 삼계탕을 먹어요.', bn: 'রেস্তোরাঁয় গিয়ে সামগ্যেতাং খাই।', en: 'I go to the restaurant and eat samgyetang.', kind: 'positive' },
        { ko: '삼계탕을 먹어서 힘이 나요.', bn: 'সামগ্যেতাং খেয়ে শক্তি পাই।', en: 'I eat samgyetang, so I get energy.', kind: 'positive' },
        { ko: '더워서 땀이 나요.', bn: 'গরম বলে ঘাম হয়।', en: 'It is hot, so I sweat.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 가어서: 가 plus 아서 contracts to 가서.', 'Adding the past inside it: 갔어서 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'The hottest days', lines: [
      { speaker: 'A', ko: '복날에는 뭘 먹어요?', bn: 'বোকনালে কী খান?', en: 'What do you eat on the hottest days?' },
      { speaker: 'B', ko: '삼계탕을 먹어요.', bn: 'সামগ্যেতাং খাই।', en: 'I eat samgyetang.' },
      { speaker: 'A', ko: '왜요?', bn: 'কেন?', en: 'Why?' },
      { speaker: 'B', ko: '삼계탕을 먹어서 힘이 나요.', bn: 'সামগ্যেতাং খেয়ে শক্তি পাই।', en: 'I eat samgyetang, so I get energy.' },
    ] },
    { id: 'd2', title: 'A famous food', lines: [
      { speaker: 'A', ko: '삼계탕은 유명한 전통 음식이에요.', bn: 'সামগ্যেতাং বিখ্যাত ঐতিহ্যবাহী খাবার।', en: 'Samgyetang is a famous traditional food.' },
      { speaker: 'B', ko: '식당에 가서 먹을까요?', bn: 'রেস্তোরাঁয় গিয়ে খাব?', en: 'Shall we go to a restaurant and eat?' },
      { speaker: 'A', ko: '네, 좋아요.', bn: 'হ্যাঁ, ভালো।', en: 'Yes, good.' },
      { speaker: 'B', ko: '더워서 땀이 나요.', bn: 'গরম বলে ঘাম হচ্ছে।', en: 'It is hot, so I am sweating.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '힘 = ?', ['শক্তি', 'ঘাম', 'গরম', 'ঐতিহ্য'], 0, '힘 মানে "শক্তি"; 땀 মানে "ঘাম"।', '힘 is "energy"; 땀 is "sweat".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "tradition".', ['음식', '전통', '더위', '인삼'], 1, '전통 মানে "ঐতিহ্য"।', '전통 means "tradition".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to be famous".', ['건강하다', '유명하다', '복잡하다', '깨끗하다'], 1, '유명하다 মানে "বিখ্যাত হওয়া"।', '유명하다 means "to be famous".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '유명하다 → "a famous food"', ['유명한 음식', '유명은 음식', '유명하은 음식', '유명하는 음식'], 0, '하 স্বরে শেষ, তাই ㄴ: 유명한।', '하 ends in a vowel, so ㄴ: 유명한.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '작다 → "a small bowl"', ['작은 그릇', '작ㄴ 그릇', '작는 그릇', '작한 그릇'], 0, '작 ব্যঞ্জনে শেষ, তাই 은।', '작 ends in a consonant, so 은.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → "go and then ..."', ['가서', '가아서', '가어서', '갔서'], 0, '가 + 아서 সংকুচিত হয়ে 가서।', '가 plus 아서 contracts to 가서.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which gives "I eat, so I get energy"?', ['먹어서 힘이 나요', '먹아서 힘이 나요', '먹었서 힘이 나요', '먹서 힘이 나요'], 0, '먹-এর স্বর ㅓ, তাই 어서।', '먹 has ㅓ, so 어서.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 복날에는 뭘 먹어요?\nB: 삼계탕을 먹어요.\nWhat does B eat?', ['samgyetang', 'bibimbap', 'kimchi only', 'bread'], 0, '삼계탕 = সামগ্যেতাং।', '삼계탕 is samgyetang.'),
  ],
};
