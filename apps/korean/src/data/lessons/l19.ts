import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l19';
// Lesson 19: 거기 한국가구지요? (telephone; grammar: -지요, -고).
export const l19: Lesson = {
  id: U, unit: 19,
  objectives: ['Make and answer a simple phone call', 'Check something politely with -지요', 'Join two actions or descriptions with -고'],
  vocabulary: [
    vocab(U, 1, '전화', 'jeonhwa', 'ফোন', 'telephone, phone call', 'Phone', ['전화를 받아요.', 'ফোন ধরি।', 'I answer the phone.']),
    vocab(U, 2, '전화번호', 'jeonhwabeonho', 'ফোন নম্বর', 'phone number', 'Phone', ['전화번호를 말해요.', 'ফোন নম্বর বলি।', 'I say the phone number.']),
    vocab(U, 3, '여보세요', 'yeoboseyo', 'হ্যালো', 'hello (on the phone)', 'Phone', ['여보세요, 거기 한국가구지요?', 'হ্যালো, ওটা কি কোরিয়া ফার্নিচার?', 'Hello, is that Korea Furniture?']),
    vocab(U, 4, '거기', 'geogi', 'ওখানে / ওটা', 'there, that place', 'Phone', ['거기 한국가구지요?', 'ওটা কি কোরিয়া ফার্নিচার?', 'Is that Korea Furniture?']),
    vocab(U, 5, '가구', 'gagu', 'আসবাবপত্র', 'furniture', 'Things', ['가구를 사요.', 'আসবাবপত্র কিনি।', 'I buy furniture.']),
    vocab(U, 6, '사장님', 'sajangnim', 'মালিক / বস', 'boss, owner', 'People', ['사장님, 전화 받으세요.', 'বস, ফোন ধরুন।', 'Boss, please take the call.']),
    vocab(U, 7, '메시지', 'mesiji', 'বার্তা', 'message', 'Phone', ['메시지를 보내요.', 'বার্তা পাঠাই।', 'I send a message.']),
    vocab(U, 8, '받다', 'batda', 'ধরা / পাওয়া', 'to receive, to answer', 'Verbs', ['전화를 받아요.', 'ফোন ধরি।', 'I answer the phone.']),
    vocab(U, 9, '걸다', 'geolda', 'ফোন করা', 'to make (a call)', 'Verbs', ['전화를 걸고 기다려요.', 'ফোন করে অপেক্ষা করি।', 'I make a call and wait.']),
    vocab(U, 10, '끊다', 'kkeunta', 'কেটে দেওয়া', 'to hang up', 'Verbs', ['전화를 끊고 쉬어요.', 'ফোন কেটে বিশ্রাম নিই।', 'I hang up and rest.']),
    vocab(U, 11, '잠깐', 'jamkkan', 'একটু / কিছুক্ষণ', 'a moment', 'Phone', ['잠깐 기다리세요.', 'একটু অপেক্ষা করুন।', 'Please wait a moment.']),
    vocab(U, 12, '통화하다', 'tonghwahada', 'কথা বলা (ফোনে)', 'to talk on the phone', 'Phone', ['친구하고 통화해요.', 'বন্ধুর সাথে ফোনে কথা বলি।', 'I talk on the phone with a friend.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Confirming: -지요', form: 'Stem + 지요; noun + 지요 (vowel) / 이지요 (consonant)',
      bn: 'নিশ্চিত হতে চাওয়া বা মৃদু প্রশ্ন: "...তাই না?"। ক্রিয়া বা বিশেষণের মূলের পরে 지요। বিশেষ্যের পরে স্বরে শেষ হলে 지요, ব্যঞ্জনে শেষ হলে 이지요।',
      en: 'Checks something you already believe, like "..., right?". Add 지요 to a verb or adjective stem. After a noun use 지요 (vowel ending) or 이지요 (consonant ending).',
      whenToUse: 'Phone openings and polite checking: 거기 한국가구지요?',
      examples: [
        { ko: '거기 한국가구지요?', bn: 'ওটা কি কোরিয়া ফার্নিচার, তাই না?', en: 'That is Korea Furniture, right?', kind: 'question' },
        { ko: '비빔밥이 맛있지요?', bn: 'বিবিমবাপ সুস্বাদু, তাই না?', en: 'The bibimbap is delicious, right?', kind: 'question' },
        { ko: '학생이지요?', bn: 'আপনি ছাত্র, তাই না?', en: 'You are a student, right?', kind: 'question' },
      ],
      commonMistakes: ['Writing 학생지요: 학생 ends in a consonant, so 학생이지요.', 'Using it for something you know nothing about: 지요 checks, it does not ask blind.'],
    }),
    grammar(U, 2, {
      name: 'And / and then: -고', form: 'Stem + 고',
      bn: 'দুটি ক্রিয়া বা বিশেষণ জোড়া লাগায়: "...এবং"; ক্রিয়ায় ক্রমও বোঝায়: "...করে"। মূলের পরে 고, স্বর বা ব্যঞ্জন যাই হোক।',
      en: 'Joins two verbs or descriptions: "and". With verbs it can also mean "and then". Add 고 straight to the stem.',
      whenToUse: 'Linking actions in order or two descriptions of one thing.',
      examples: [
        { ko: '전화를 걸고 기다려요.', bn: 'ফোন করে অপেক্ষা করি।', en: 'I make a call and wait.', kind: 'positive' },
        { ko: '전화를 받고 메시지를 보내요.', bn: 'ফোন ধরে বার্তা পাঠাই।', en: 'I answer the phone and send a message.', kind: 'positive' },
        { ko: '가구가 크고 좋아요.', bn: 'আসবাব বড় এবং ভালো।', en: 'The furniture is big and good.', kind: 'positive' },
      ],
      commonMistakes: ['Using 고 to mean "because": it only joins actions or states, it gives no reason.', 'Writing 걸어고: 고 attaches straight to the stem: 걸고.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A phone call', lines: [
      { speaker: 'A', ko: '여보세요, 거기 한국가구지요?', bn: 'হ্যালো, ওটা কি কোরিয়া ফার্নিচার?', en: 'Hello, is that Korea Furniture?' },
      { speaker: 'B', ko: '네, 맞아요.', bn: 'হ্যাঁ, ঠিক।', en: 'Yes, that is right.' },
      { speaker: 'A', ko: '사장님하고 통화하고 싶어요.', bn: 'বসের সাথে কথা বলতে চাই।', en: 'I would like to talk to the boss.' },
      { speaker: 'B', ko: '잠깐 기다리세요.', bn: 'একটু অপেক্ষা করুন।', en: 'Please wait a moment.' },
    ] },
    { id: 'd2', title: 'Leaving a message', lines: [
      { speaker: 'A', ko: '사장님이 지금 바빠요.', bn: 'বস এখন ব্যস্ত।', en: 'The boss is busy now.' },
      { speaker: 'B', ko: '그럼 메시지를 보낼게요.', bn: 'তাহলে বার্তা পাঠাব।', en: 'Then I will send a message.' },
      { speaker: 'A', ko: '전화번호가 뭐예요?', bn: 'ফোন নম্বর কী?', en: 'What is your phone number?' },
      { speaker: 'B', ko: '제 전화번호를 말할게요.', bn: 'আমার ফোন নম্বর বলছি।', en: 'I will tell you my number.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '전화 = ?', ['ফোন', 'বার্তা', 'আসবাব', 'মালিক'], 0, '전화 মানে "ফোন"।', '전화 means "telephone".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "hello" on the phone.', ['여보세요', '거기', '잠깐', '가구'], 0, '여보세요 ফোনে "হ্যালো"।', '여보세요 is "hello" on the phone.'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to hang up".', ['받다', '걸다', '끊다', '통화하다'], 2, '끊다 মানে "কেটে দেওয়া"।', '끊다 means "to hang up".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '학생 → "You are a student, right?"', ['학생이지요?', '학생지요?', '학생는지요?', '학생이에지요?'], 0, '학생 ব্যঞ্জনে শেষ, তাই 이지요।', '학생 ends in a consonant, so 이지요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '한국가구 → "That is Korea Furniture, right?"', ['한국가구지요?', '한국가구이지요?', '한국가구는지요?', '한국가구입지요?'], 0, '가구 স্বরে শেষ, তাই 지요।', 'The name ends in a vowel, so 지요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '전화를 걸다 + 기다리다 → "make a call and wait"', ['전화를 걸고 기다려요', '전화를 걸어고 기다려요', '전화를 걸으고 기다려요', '전화를 걸는 기다려요'], 0, '고 সরাসরি মূলের সাথে: 걸고।', '고 attaches straight to the stem: 걸고.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which sentence joins two descriptions correctly?', ['가구가 크고 좋아요.', '가구가 크어고 좋아요.', '가구가 큰고 좋아요.', '가구가 크지고 좋아요.'], 0, 'বিশেষণের মূল + 고।', 'Adjective stem + 고.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 여보세요, 거기 한국가구지요?\nB: 네, 맞아요.\nWhat does A check?', ['that B is Korea Furniture', 'that B is a student', 'the phone number', 'the time'], 0, 'A জানতে চায় এটা কোরিয়া ফার্নিচার কি না।', 'A checks that this is Korea Furniture.'),
  ],
};
