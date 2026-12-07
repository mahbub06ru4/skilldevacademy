import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l07';
// Lesson 7: 여기가 사무실이에요 (asking and answering about places and objects; grammar: 이/가, 이에요/예요).
export const l07: Lesson = {
  id: U, unit: 7,
  objectives: ['Name common places and everyday objects', 'Ask and answer "Where is it?" and "What is it?"', 'Use 이/가 and 이에요/예요'],
  vocabulary: [
    vocab(U, 1, '여기', 'yeogi', 'এখানে', 'here', 'Places', ['여기가 사무실이에요.', 'এটি অফিস।', 'This is the office.']),
    vocab(U, 2, '거기', 'geogi', 'সেখানে (আপনার কাছে)', 'there (near you)', 'Places', ['거기가 식당이에요?', 'ওখানে কি ক্যান্টিন?', 'Is that the canteen?']),
    vocab(U, 3, '저기', 'jeogi', 'ওখানে (দূরে)', 'over there', 'Places', ['화장실이 저기예요.', 'টয়লেট ওখানে।', 'The toilet is over there.']),
    vocab(U, 4, '어디', 'eodi', 'কোথায়', 'where', 'Questions', ['화장실이 어디예요?', 'টয়লেট কোথায়?', 'Where is the toilet?']),
    vocab(U, 5, '사무실', 'samusil', 'অফিস', 'office', 'Places', ['여기가 사무실이에요.', 'এটি অফিস।', 'This is the office.']),
    vocab(U, 6, '화장실', 'hwajangsil', 'টয়লেট', 'toilet', 'Places', ['화장실이 저기예요.', 'টয়লেট ওখানে।', 'The toilet is over there.']),
    vocab(U, 7, '식당', 'sikdang', 'রেস্তোরাঁ / ক্যান্টিন', 'restaurant, canteen', 'Places', ['저기가 식당이에요.', 'ওখানে ক্যান্টিন।', 'Over there is the canteen.']),
    vocab(U, 8, '책', 'chaek', 'বই', 'book', 'Objects', ['이것이 책이에요.', 'এটি একটি বই।', 'This is a book.']),
    vocab(U, 9, '가방', 'gabang', 'ব্যাগ', 'bag', 'Objects', ['그것이 가방이에요.', 'ওটি একটি ব্যাগ।', 'That is a bag.']),
    vocab(U, 10, '우산', 'usan', 'ছাতা', 'umbrella', 'Objects', ['저것이 우산이에요.', 'ওইটি একটি ছাতা।', 'That over there is an umbrella.']),
    vocab(U, 11, '컵', 'keop', 'কাপ', 'cup', 'Objects', ['이것이 컵이에요.', 'এটি একটি কাপ।', 'This is a cup.']),
    vocab(U, 12, '수건', 'sugeon', 'তোয়ালে', 'towel', 'Objects', ['저것이 수건이에요.', 'ওইটি একটি তোয়ালে।', 'That over there is a towel.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Subject marker 이/가', form: 'Noun + 이 (after a final consonant) / 가 (after a vowel)',
      bn: 'বাক্যের কর্তাকে চিহ্নিত করে। শেষে ব্যঞ্জন (বাতচিম) থাকলে 이, না থাকলে 가।',
      en: 'Marks the subject of the sentence. Use 이 after a final consonant and 가 after a vowel.',
      whenToUse: 'After the thing you are pointing out or asking about: 여기가, 사무실이, 화장실이.',
      examples: [
        { ko: '여기가 사무실이에요.', bn: 'এটি অফিস।', en: 'This is the office.', kind: 'positive' },
        { ko: '화장실이 저기예요.', bn: 'টয়লেট ওখানে।', en: 'The toilet is over there.', kind: 'positive' },
        { ko: '화장실이 어디예요?', bn: 'টয়লেট কোথায়?', en: 'Where is the toilet?', kind: 'question' },
      ],
      commonMistakes: ['Writing 여기이 instead of 여기가: 여기 ends in a vowel, so use 가.'],
    }),
    grammar(U, 2, {
      name: 'Is / am / are: 이에요 and 예요', form: 'Noun + 이에요 (after a final consonant) / 예요 (after a vowel)',
      bn: 'বিশেষ্যের পরে "হয়" বোঝায়, ভদ্র কিন্তু কম আনুষ্ঠানিক। শেষে ব্যঞ্জন থাকলে 이에요, না থাকলে 예요। প্রশ্নেও একই রূপ, সুর উঠে যায়।',
      en: 'A polite, softer way to say "X is Y" than 입니다. Use 이에요 after a final consonant and 예요 after a vowel. A question has the same form with rising intonation.',
      whenToUse: 'In everyday polite conversation with colleagues and shopkeepers.',
      examples: [
        { ko: '이것이 책이에요.', bn: 'এটি একটি বই।', en: 'This is a book.', kind: 'positive' },
        { ko: '저기가 식당이에요.', bn: 'ওখানে ক্যান্টিন।', en: 'Over there is the canteen.', kind: 'positive' },
        { ko: '거기가 식당이에요?', bn: 'ওখানে কি ক্যান্টিন?', en: 'Is that the canteen?', kind: 'question' },
      ],
      commonMistakes: ['Writing 컵예요 or 저기이에요: the choice depends on whether the noun ends in a consonant.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Where is the toilet?', lines: [
      { speaker: 'A', ko: '여기가 사무실이에요?', bn: 'এটি কি অফিস?', en: 'Is this the office?' },
      { speaker: 'B', ko: '네, 사무실이에요.', bn: 'হ্যাঁ, অফিস।', en: 'Yes, it is the office.' },
      { speaker: 'A', ko: '화장실이 어디예요?', bn: 'টয়লেট কোথায়?', en: 'Where is the toilet?' },
      { speaker: 'B', ko: '저기예요.', bn: 'ওখানে।', en: 'Over there.' },
    ] },
    { id: 'd2', title: 'What is that?', lines: [
      { speaker: 'A', ko: '그것이 뭐예요?', bn: 'ওটি কী?', en: 'What is that?' },
      { speaker: 'B', ko: '우산이에요.', bn: 'ছাতা।', en: 'It is an umbrella.' },
      { speaker: 'A', ko: '저것도 우산이에요?', bn: 'ওইটিও কি ছাতা?', en: 'Is that one over there an umbrella too?' },
      { speaker: 'B', ko: '아니요, 가방이에요.', bn: 'না, ব্যাগ।', en: 'No, it is a bag.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '사무실 = ?', ['অফিস', 'টয়লেট', 'কাপ', 'ছাতা'], 0, '사무실 মানে "অফিস"।', '사무실 means "office".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "umbrella".', ['가방', '수건', '컵', '우산'], 3, '우산 মানে "ছাতা"।', '우산 means "umbrella".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', '어디 = ?', ['কোথায়', 'কখন', 'কী', 'কে'], 0, '어디 মানে "কোথায়"।', '어디 means "where".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '여기( ) 사무실이에요.', ['이', '가', '를', '에서'], 1, '여기 স্বরে শেষ, তাই 가।', '여기 ends in a vowel, so use 가.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '사무실( ) 저기예요.', ['가', '이', '를', '에서'], 1, '사무실 ㄹ (ব্যঞ্জন) দিয়ে শেষ, তাই 이।', '사무실 ends in a consonant (ㄹ), so use 이.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '이것이 컵( ).', ['예요', '이에요', '이예요', '은예요'], 1, '컵 ㅂ (ব্যঞ্জন) দিয়ে শেষ, তাই 이에요।', '컵 ends in a consonant (ㅂ), so use 이에요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '화장실이 어디( )?', ['예요', '이에요', '이예요', '은예요'], 0, '어디 স্বরে শেষ, তাই 예요।', '어디 ends in a vowel, so use 예요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 그것이 뭐예요?\nB: 우산이에요.\nWhat is it?', ['umbrella', 'bag', 'towel', 'cup'], 0, 'B বলছে 우산 = ছাতা।', 'B says 우산, an umbrella.'),
  ],
};
