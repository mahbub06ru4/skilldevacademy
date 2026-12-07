import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l11';
// Lesson 11: 사과 다섯 개 주세요 (buying things; vocabulary: fruit, groceries, money; grammar: 주세요, -아/어 주세요).
export const l11: Lesson = {
  id: U, unit: 11,
  objectives: ['Ask for things and say how many', 'Ask the price and understand it', 'Make polite requests with 주세요 and -아/어 주세요'],
  vocabulary: [
    vocab(U, 1, '사과', 'sagwa', 'আপেল', 'apple', 'Food', ['사과 다섯 개 주세요.', 'পাঁচটা আপেল দিন।', 'Five apples, please.']),
    vocab(U, 2, '바나나', 'banana', 'কলা', 'banana', 'Food', ['바나나 세 개 주세요.', 'তিনটা কলা দিন।', 'Three bananas, please.']),
    vocab(U, 3, '우유', 'uyu', 'দুধ', 'milk', 'Food', ['우유 두 개 주세요.', 'দুটো দুধ দিন।', 'Two milks, please.']),
    vocab(U, 4, '물', 'mul', 'পানি', 'water', 'Food', ['물 주세요.', 'পানি দিন।', 'Water, please.']),
    vocab(U, 5, '빵', 'ppang', 'রুটি', 'bread', 'Food', ['빵 한 개 주세요.', 'একটা রুটি দিন।', 'One bread, please.']),
    vocab(U, 6, '개', 'gae', '...টি (জিনিস গোনার একক)', 'counter for things', 'Counting', ['사과 다섯 개 주세요.', 'পাঁচটা আপেল দিন।', 'Five apples, please.']),
    vocab(U, 7, '얼마', 'eolma', 'কত (দাম)', 'how much', 'Money', ['사과 얼마예요?', 'আপেলের দাম কত?', 'How much are the apples?']),
    vocab(U, 8, '원', 'won', 'ওন (কোরিয়ার মুদ্রা)', 'won (Korean money)', 'Money', ['천 원이에요.', 'এক হাজার ওন।', 'It is 1,000 won.']),
    vocab(U, 9, '천', 'cheon', 'হাজার', 'thousand', 'Money', ['한 개에 천 원이에요.', 'একটার দাম এক হাজার ওন।', 'It is 1,000 won each.']),
    vocab(U, 10, '주다', 'juda', 'দেওয়া', 'to give', 'Verbs', ['물 주세요.', 'পানি দিন।', 'Water, please.']),
    vocab(U, 11, '기다리다', 'gidarida', 'অপেক্ষা করা', 'to wait', 'Verbs', ['여기서 기다리세요.', 'এখানে অপেক্ষা করুন।', 'Please wait here.']),
    vocab(U, 12, '말하다', 'malhada', 'বলা', 'to speak, to say', 'Verbs', ['천천히 말해 주세요.', 'আস্তে বলুন।', 'Please speak slowly.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Please give me: 주세요', form: 'Noun + 주세요 (counting: Noun + number + 개 + 주세요)',
      bn: 'কিছু চাইতে জিনিসের নামের পরে 주세요 বলুন: "দিন"। সংখ্যা বললে জিনিস, সংখ্যা, 개, তারপর 주세요।',
      en: 'The polite way to ask for something: noun plus 주세요, "please give me". To say how many: item, number, 개, then 주세요. Use the native numbers with 개: 한, 두, 세, 네, 다섯.',
      whenToUse: 'In shops and restaurants.',
      examples: [
        { ko: '물 주세요.', bn: 'পানি দিন।', en: 'Water, please.', kind: 'positive' },
        { ko: '사과 다섯 개 주세요.', bn: 'পাঁচটা আপেল দিন।', en: 'Five apples, please.', kind: 'positive' },
        { ko: '우유 두 개 주세요.', bn: 'দুটো দুধ দিন।', en: 'Two milks, please.', kind: 'positive' },
      ],
      commonMistakes: ['Using the Chinese-origin numbers with 개: say 다섯 개, not 오 개.', 'Putting the number before the item: say 사과 다섯 개 주세요, not 다섯 개 사과 주세요.'],
    }),
    grammar(U, 2, {
      name: 'Please do for me: -아/어 주세요', form: 'Verb stem + 아 주세요 (last vowel ㅏ or ㅗ) / 어 주세요 (other vowels); 하다 becomes 해 주세요',
      bn: 'কারও কাছে কিছু করে দেওয়ার অনুরোধ: ক্রিয়ার মূলের পরে 아/어 주세요। 하다 → 해 주세요, 기다리다 → 기다려 주세요।',
      en: 'Asks someone to do something for you. Add 아 주세요 or 어 주세요 to the verb stem. 하다 becomes 해 주세요, and 기다리다 becomes 기다려 주세요.',
      whenToUse: 'To ask a colleague or a shopkeeper for help or to slow down.',
      examples: [
        { ko: '잠깐 기다려 주세요.', bn: 'একটু অপেক্ষা করুন।', en: 'Please wait a moment.', kind: 'positive' },
        { ko: '천천히 말해 주세요.', bn: 'আস্তে বলুন।', en: 'Please speak slowly.', kind: 'positive' },
        { ko: '여기에서 기다려 주세요.', bn: 'এখানে অপেক্ষা করুন।', en: 'Please wait here.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 기다리어 주세요: the spoken form is 기다려 주세요.', 'Forgetting to add 아/어: 말하 주세요 is wrong; say 말해 주세요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the shop', lines: [
      { speaker: 'A', ko: '사과 얼마예요?', bn: 'আপেলের দাম কত?', en: 'How much are the apples?' },
      { speaker: 'B', ko: '한 개에 천 원이에요.', bn: 'একটার দাম এক হাজার ওন।', en: 'They are 1,000 won each.' },
      { speaker: 'A', ko: '사과 다섯 개 주세요.', bn: 'পাঁচটা আপেল দিন।', en: 'Five apples, please.' },
      { speaker: 'B', ko: '네, 오천 원이에요.', bn: 'জি, পাঁচ হাজার ওন।', en: 'Yes, that is 5,000 won.' },
    ] },
    { id: 'd2', title: 'Water and milk', lines: [
      { speaker: 'A', ko: '물 두 개 주세요.', bn: 'দুটো পানি দিন।', en: 'Two waters, please.' },
      { speaker: 'B', ko: '네, 이천 원이에요.', bn: 'জি, দুই হাজার ওন।', en: 'Yes, that is 2,000 won.' },
      { speaker: 'A', ko: '천천히 말해 주세요.', bn: 'আস্তে বলুন।', en: 'Please speak slowly.' },
      { speaker: 'B', ko: '네, 이천 원이에요.', bn: 'জি, দুই হাজার ওন।', en: 'Yes, 2,000 won.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '사과 = ?', ['আপেল', 'কলা', 'দুধ', 'রুটি'], 0, '사과 মানে "আপেল"।', '사과 means "apple".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "milk".', ['물', '빵', '우유', '바나나'], 2, '우유 মানে "দুধ"; 물 পানি।', '우유 is "milk"; 물 is "water".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', '얼마 = ?', ['কত (দাম)', 'কয়টা', 'কোথায়', 'কখন'], 0, '얼마 মানে "কত (দাম)"।', '얼마 asks "how much" for a price.'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '사과 다섯 ( ) 주세요.', ['개', '명', '시', '분'], 0, 'জিনিস গোনার একক 개।', 'Things are counted with 개.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', 'Which means "Five apples, please."?', ['사과 다섯 개 주세요.', '다섯 사과 개 주세요.', '사과 오 개 주세요.', '사과 주세요 다섯 개.'], 0, 'জিনিস, সংখ্যা, 개, 주세요; সংখ্যা হবে 다섯।', 'Order is item, native number, 개, 주세요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '기다리다 → "Please wait."', ['기다려 주세요', '기다라 주세요', '기다해 주세요', '기다어 주세요'], 0, '기다리다 + 어 → 기다려; সংকুচিত রূপ।', '기다리다 plus 어 becomes 기다려.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '말하다 → "Please speak."', ['말해 주세요', '말하어 주세요', '말하 주세요', '말하아 주세요'], 0, '하다 → 해 주세요; 하다 ক্রিয়ার রূপ।', '하다 becomes 해 주세요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 사과 얼마예요?\nB: 한 개에 천 원이에요.\nA: 사과 세 개 주세요.\nHow much is it?', ['1,000 won', '2,000 won', '3,000 won', '5,000 won'], 2, '천 원 × 세 개 = 삼천 원 (৩,০০০ ওন)।', '1,000 won times three is 3,000 won.'),
  ],
};
