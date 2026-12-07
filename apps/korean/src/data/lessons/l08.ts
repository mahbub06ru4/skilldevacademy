import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l08';
// Lesson 8: 12시 30분에 점심을 먹어요 (daily routine and time; grammar: -아요/어요, 에 for time).
export const l08: Lesson = {
  id: U, unit: 8,
  objectives: ['Talk about your daily routine', 'Ask and tell the time of an activity', 'Use the polite -아요/어요 ending and 에 with times'],
  vocabulary: [
    vocab(U, 1, '아침', 'achim', 'সকাল / সকালের নাস্তা', 'morning, breakfast', 'Time', ['아침에 일어나요.', 'সকালে ঘুম থেকে উঠি।', 'I get up in the morning.']),
    vocab(U, 2, '점심', 'jeomsim', 'দুপুর / দুপুরের খাবার', 'noon, lunch', 'Time', ['점심을 먹어요.', 'দুপুরের খাবার খাই।', 'I eat lunch.']),
    vocab(U, 3, '저녁', 'jeonyeok', 'সন্ধ্যা / রাতের খাবার', 'evening, dinner', 'Time', ['저녁에 밥을 먹어요.', 'সন্ধ্যায় ভাত খাই।', 'I eat dinner in the evening.']),
    vocab(U, 4, '시', 'si', '...টা (ঘণ্টা)', "o'clock, hour", 'Time', ['일곱 시에 일어나요.', 'সাতটায় ঘুম থেকে উঠি।', 'I get up at seven.']),
    vocab(U, 5, '분', 'bun', 'মিনিট', 'minute', 'Time', ['열두 시 삼십 분이에요.', 'বারোটা ত্রিশ মিনিট।', "It is 12:30."]),
    vocab(U, 6, '몇', 'myeot', 'কত / কয়', 'how many, what (number)', 'Questions', ['몇 시에 일어나요?', 'কয়টায় ঘুম থেকে উঠেন?', 'What time do you get up?']),
    vocab(U, 7, '일어나다', 'ireonada', 'ঘুম থেকে ওঠা', 'to get up', 'Routine', ['여섯 시에 일어나요.', 'ছয়টায় ঘুম থেকে উঠি।', 'I get up at six.']),
    vocab(U, 8, '먹다', 'meokda', 'খাওয়া', 'to eat', 'Routine', ['점심을 먹어요.', 'দুপুরের খাবার খাই।', 'I eat lunch.']),
    vocab(U, 9, '일하다', 'ilhada', 'কাজ করা', 'to work', 'Routine', ['아홉 시에 일해요.', 'নয়টায় কাজ করি।', 'I work at nine.']),
    vocab(U, 10, '자다', 'jada', 'ঘুমানো', 'to sleep', 'Routine', ['열 시에 자요.', 'দশটায় ঘুমাই।', 'I sleep at ten.']),
    vocab(U, 11, '출근하다', 'chulgeunhada', 'কাজে যাওয়া', 'to go to work', 'Routine', ['여덟 시에 출근해요.', 'আটটায় কাজে যাই।', 'I go to work at eight.']),
    vocab(U, 12, '퇴근하다', 'toegeunhada', 'কাজ থেকে ফেরা', 'to leave work', 'Routine', ['여섯 시에 퇴근해요.', 'ছয়টায় কাজ থেকে ফিরি।', 'I leave work at six.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Polite ending -아요/어요', form: 'Verb stem + 아요 (last vowel ㅏ or ㅗ) / 어요 (other vowels); 하다 becomes 해요',
      bn: 'ক্রিয়ার মূলের শেষ স্বর ㅏ বা ㅗ হলে 아요, অন্য হলে 어요। 하다 → 해요। স্বরে শেষ হলে সংকুচিত হয়: 자다 → 자요, 일어나다 → 일어나요।',
      en: 'The everyday polite verb ending. Use 아요 after a stem whose last vowel is ㅏ or ㅗ, otherwise 어요. 하다 verbs become 해요. Stems ending in a vowel contract: 자다 becomes 자요.',
      whenToUse: 'For ordinary polite speech about habits and routines. It is the same form for statements and (with rising tone) for questions.',
      examples: [
        { ko: '점심을 먹어요.', bn: 'দুপুরের খাবার খাই।', en: 'I eat lunch.', kind: 'positive' },
        { ko: '여덟 시에 출근해요.', bn: 'আটটায় কাজে যাই।', en: 'I go to work at eight.', kind: 'positive' },
        { ko: '몇 시에 일어나요?', bn: 'কয়টায় ঘুম থেকে উঠেন?', en: 'What time do you get up?', kind: 'question' },
      ],
      commonMistakes: ['Writing 먹아요: the last vowel of 먹 is ㅓ, so use 먹어요.', 'Writing 일하어요: 하다 becomes 해요, so 일해요.'],
    }),
    grammar(U, 2, {
      name: 'Time marker 에', form: 'Time word + 에',
      bn: 'সময়ের শব্দের পরে 에 বসিয়ে "...-তে / ...-য়" বোঝায়: 일곱 시에 = সাতটায়, 아침에 = সকালে।',
      en: 'Marks the time when something happens: 일곱 시에 means "at seven o\'clock", 아침에 means "in the morning".',
      whenToUse: 'After a clock time or a part of the day.',
      examples: [
        { ko: '일곱 시에 일어나요.', bn: 'সাতটায় ঘুম থেকে উঠি।', en: 'I get up at seven.', kind: 'positive' },
        { ko: '저녁에 밥을 먹어요.', bn: 'সন্ধ্যায় ভাত খাই।', en: 'I eat dinner in the evening.', kind: 'positive' },
        { ko: '몇 시에 퇴근해요?', bn: 'কয়টায় কাজ থেকে ফেরেন?', en: 'What time do you leave work?', kind: 'question' },
      ],
      commonMistakes: ['Leaving out 에: say 일곱 시에 일어나요, not 일곱 시 일어나요.', 'Clock hours use the native numbers (한, 두, 세 ... 일곱, 여덟 ...); minutes use 일, 이, 삼 ... 삼십.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Getting up', lines: [
      { speaker: 'A', ko: '몇 시에 일어나요?', bn: 'কয়টায় ঘুম থেকে উঠেন?', en: 'What time do you get up?' },
      { speaker: 'B', ko: '여섯 시에 일어나요.', bn: 'ছয়টায় ঘুম থেকে উঠি।', en: 'I get up at six.' },
      { speaker: 'A', ko: '몇 시에 출근해요?', bn: 'কয়টায় কাজে যান?', en: 'What time do you go to work?' },
      { speaker: 'B', ko: '여덟 시에 출근해요.', bn: 'আটটায় কাজে যাই।', en: 'I go to work at eight.' },
    ] },
    { id: 'd2', title: 'Lunch', lines: [
      { speaker: 'A', ko: '몇 시에 점심을 먹어요?', bn: 'কয়টায় দুপুরের খাবার খান?', en: 'What time do you eat lunch?' },
      { speaker: 'B', ko: '열두 시 삼십 분에 먹어요.', bn: 'বারোটা ত্রিশ মিনিটে খাই।', en: 'I eat at 12:30.' },
      { speaker: 'A', ko: '몇 시에 퇴근해요?', bn: 'কয়টায় কাজ থেকে ফেরেন?', en: 'What time do you leave work?' },
      { speaker: 'B', ko: '여섯 시에 퇴근해요.', bn: 'ছয়টায় কাজ থেকে ফিরি।', en: 'I leave work at six.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '점심 = ?', ['দুপুরের খাবার', 'ঘুম', 'সকালের নাস্তা', 'কাজ'], 0, '점심 মানে "দুপুর / দুপুরের খাবার"।', '점심 means "noon, lunch".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to sleep".', ['먹다', '일하다', '자다', '일어나다'], 2, '자다 মানে "ঘুমানো"।', '자다 means "to sleep".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to leave work".', ['출근하다', '퇴근하다', '일하다', '먹다'], 1, '퇴근하다 মানে "কাজ থেকে ফেরা"; 출근하다 মানে "কাজে যাওয়া"।', '퇴근하다 is "leave work"; 출근하다 is "go to work".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '먹다 → polite form', ['먹아요', '먹어요', '먹해요', '먹요'], 1, '먹-এর শেষ স্বর ㅓ, তাই 어요: 먹어요।', 'The last vowel of 먹 is ㅓ, so the form is 먹어요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '자다 → polite form', ['자아요', '자요', '자어요', '자해요'], 1, 'স্বরে শেষ হলে সংকুচিত: 자요।', 'A stem ending in a vowel contracts: 자요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '일하다 → polite form', ['일하아요', '일해요', '일하어요', '일하요'], 1, '하다 → 해요, তাই 일해요।', '하다 becomes 해요, so 일해요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '일곱 시( ) 일어나요.', ['에', '를', '이', '와'], 0, 'সময়ের পরে 에।', 'A time is marked with 에.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 몇 시에 일어나요?\nB: 여섯 시에 일어나요.\nWhat time does B get up?', ['5:00', '6:00', '7:00', '8:00'], 1, '여섯 = ছয়, তাই ৬টা।', '여섯 is six, so 6:00.'),
  ],
};
