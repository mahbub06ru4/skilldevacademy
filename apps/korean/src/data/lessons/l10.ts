import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l10';
// Lesson 10: 어제 도서관에서 한국어를 공부했어요 (dates, days, places and actions; grammar: -았/었-, 에서).
export const l10: Lesson = {
  id: U, unit: 10,
  objectives: ['Say what you did yesterday and where', 'Use the past ending -았/었-', 'Use 에서 for the place where an action happens'],
  vocabulary: [
    vocab(U, 1, '어제', 'eoje', 'গতকাল', 'yesterday', 'Days', ['어제 한국어를 공부했어요.', 'গতকাল কোরিয়ান পড়েছি।', 'I studied Korean yesterday.']),
    vocab(U, 2, '오늘', 'oneul', 'আজ', 'today', 'Days', ['오늘 도서관에 가요.', 'আজ লাইব্রেরিতে যাই।', 'I go to the library today.']),
    vocab(U, 3, '내일', 'naeil', 'আগামীকাল', 'tomorrow', 'Days', ['내일 친구를 만나요.', 'আগামীকাল বন্ধুর সাথে দেখা করব।', 'I meet a friend tomorrow.']),
    vocab(U, 4, '월요일', 'woryoil', 'সোমবার', 'Monday', 'Days', ['월요일에 일했어요.', 'সোমবার কাজ করেছি।', 'I worked on Monday.']),
    vocab(U, 5, '일요일', 'iryoil', 'রবিবার', 'Sunday', 'Days', ['일요일에 친구를 만나요.', 'রবিবার বন্ধুর সাথে দেখা করি।', 'I meet a friend on Sunday.']),
    vocab(U, 6, '도서관', 'doseogwan', 'লাইব্রেরি', 'library', 'Places', ['도서관에서 공부했어요.', 'লাইব্রেরিতে পড়েছি।', 'I studied at the library.']),
    vocab(U, 7, '친구', 'chingu', 'বন্ধু', 'friend', 'People', ['친구를 만났어요.', 'বন্ধুর সাথে দেখা করেছি।', 'I met a friend.']),
    vocab(U, 8, '한국어', 'hangugeo', 'কোরিয়ান ভাষা', 'Korean (language)', 'Study', ['한국어를 공부해요.', 'কোরিয়ান ভাষা পড়ি।', 'I study Korean.']),
    vocab(U, 9, '공부하다', 'gongbuhada', 'পড়াশোনা করা', 'to study', 'Actions', ['도서관에서 공부했어요.', 'লাইব্রেরিতে পড়াশোনা করেছি।', 'I studied at the library.']),
    vocab(U, 10, '만나다', 'mannada', 'দেখা করা', 'to meet', 'Actions', ['일요일에 친구를 만나요.', 'রবিবার বন্ধুর সাথে দেখা করি।', 'I meet a friend on Sunday.']),
    vocab(U, 11, '읽다', 'ikda', 'পড়া', 'to read', 'Actions', ['책을 읽었어요.', 'বই পড়েছি।', 'I read a book.']),
    vocab(U, 12, '가다', 'gada', 'যাওয়া', 'to go', 'Actions', ['도서관에 가요.', 'লাইব্রেরিতে যাই।', 'I go to the library.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Past tense -았/었-', form: 'Verb stem + 았어요 (last vowel ㅏ or ㅗ) / 었어요 (other vowels); 하다 becomes 했어요',
      bn: 'অতীত বোঝাতে ক্রিয়ার মূলের পরে 았어요 (শেষ স্বর ㅏ বা ㅗ হলে) বা 었어요 (অন্য স্বর হলে) বসে। 하다 → 했어요। 가다 → 갔어요, 만나다 → 만났어요।',
      en: 'The past tense. After a stem whose last vowel is ㅏ or ㅗ use 았어요, otherwise 었어요. 하다 becomes 했어요. Vowel-final stems contract: 가다 becomes 갔어요, 만나다 becomes 만났어요.',
      whenToUse: 'To say what already happened, with a time word like 어제 (yesterday).',
      examples: [
        { ko: '어제 한국어를 공부했어요.', bn: 'গতকাল কোরিয়ান পড়েছি।', en: 'I studied Korean yesterday.', kind: 'positive' },
        { ko: '월요일에 친구를 만났어요.', bn: 'সোমবার বন্ধুর সাথে দেখা করেছি।', en: 'I met a friend on Monday.', kind: 'positive' },
        { ko: '어제 책을 읽었어요?', bn: 'গতকাল বই পড়েছেন?', en: 'Did you read a book yesterday?', kind: 'question' },
      ],
      commonMistakes: ['Writing 가았어요: 가 plus 았 contracts to 갔어요.', 'Writing 읽았어요: the last vowel of 읽 is ㅣ, so use 었: 읽었어요.'],
    }),
    grammar(U, 2, {
      name: 'Place of an action: 에서', form: 'Place + 에서 + action verb',
      bn: 'কোনো কাজ যে জায়গায় ঘটে তার পরে 에서 বসে ("-তে")। কোথাও যাওয়ার গন্তব্য বোঝাতে 에 বসে।',
      en: 'Marks the place where an action happens. Compare 에, which marks where you go or where something is.',
      whenToUse: 'With action verbs such as 공부하다, 일하다, 만나다.',
      examples: [
        { ko: '도서관에서 한국어를 공부했어요.', bn: 'লাইব্রেরিতে কোরিয়ান পড়েছি।', en: 'I studied Korean at the library.', kind: 'positive' },
        { ko: '사무실에서 일했어요.', bn: 'অফিসে কাজ করেছি।', en: 'I worked at the office.', kind: 'positive' },
        { ko: '어디에서 친구를 만났어요?', bn: 'কোথায় বন্ধুর সাথে দেখা করেছেন?', en: 'Where did you meet your friend?', kind: 'question' },
      ],
      commonMistakes: ['Using 에 with an action: say 도서관에서 공부했어요, not 도서관에 공부했어요.', 'But after 가다 (go) use 에: 도서관에 갔어요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Yesterday', lines: [
      { speaker: 'A', ko: '어제 어디에서 공부했어요?', bn: 'গতকাল কোথায় পড়েছিলেন?', en: 'Where did you study yesterday?' },
      { speaker: 'B', ko: '도서관에서 공부했어요.', bn: 'লাইব্রেরিতে পড়েছি।', en: 'I studied at the library.' },
      { speaker: 'A', ko: '한국어를 공부했어요?', bn: 'কোরিয়ান ভাষা পড়েছেন?', en: 'Did you study Korean?' },
      { speaker: 'B', ko: '네, 한국어를 공부했어요.', bn: 'হ্যাঁ, কোরিয়ান ভাষা পড়েছি।', en: 'Yes, I studied Korean.' },
    ] },
    { id: 'd2', title: 'Sunday', lines: [
      { speaker: 'A', ko: '일요일에 뭐 했어요?', bn: 'রবিবার কী করেছিলেন?', en: 'What did you do on Sunday?' },
      { speaker: 'B', ko: '친구를 만났어요.', bn: 'বন্ধুর সাথে দেখা করেছি।', en: 'I met a friend.' },
      { speaker: 'A', ko: '어디에서 만났어요?', bn: 'কোথায় দেখা করেছিলেন?', en: 'Where did you meet?' },
      { speaker: 'B', ko: '도서관에서 만났어요.', bn: 'লাইব্রেরিতে দেখা করেছি।', en: 'We met at the library.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '어제 = ?', ['গতকাল', 'আজ', 'আগামীকাল', 'রবিবার'], 0, '어제 মানে "গতকাল"; 오늘 আজ, 내일 আগামীকাল।', '어제 is yesterday; 오늘 is today; 내일 is tomorrow.'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "library".', ['도서관', '친구', '한국어', '일요일'], 0, '도서관 মানে "লাইব্রেরি"।', '도서관 means "library".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to read".', ['가다', '읽다', '만나다', '공부하다'], 1, '읽다 মানে "পড়া"।', '읽다 means "to read".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '먹다 → past polite form', ['먹았어요', '먹었어요', '먹했어요', '먹어요'], 1, '먹-এর শেষ স্বর ㅓ, তাই 었어요।', 'The last vowel of 먹 is ㅓ, so use 었어요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '공부하다 → past polite form', ['공부했어요', '공부하았어요', '공부하었어요', '공부해요'], 0, '하다 → 했어요; অতীতের রূপ।', '하다 becomes 했어요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → past polite form', ['가았어요', '갔어요', '가었어요', '갔어'], 1, '가 + 았 সংকুচিত হয়ে 갔어요।', '가 plus 았 contracts to 갔어요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '도서관( ) 공부했어요.', ['에서', '에', '를', '하고'], 0, 'কাজ ঘটার জায়গা বোঝাতে 에서।', 'The place of an action takes 에서.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 일요일에 뭐 했어요?\nB: 친구를 만났어요.\nWhat did B do on Sunday?', ['met a friend', 'studied Korean', 'read a book', 'went to work'], 0, '만났어요 = দেখা করেছি।', '만났어요 means "met".'),
  ],
};
