import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l30';
// Lesson 30: 거기에서 태권도를 배울 수 있어요? (joining a class; grammar: -(으)ㄹ 수 있다/없다, -(으)려면).
export const l30: Lesson = {
  id: U, unit: 30,
  objectives: ['Ask whether you can join a class', 'Say "can" and "cannot" with -(으)ㄹ 수 있다/없다', 'Say "if you want to" with -(으)려면'],
  vocabulary: [
    vocab(U, 1, '태권도', 'taegwondo', 'তায়েকোয়ান্দো', 'taekwondo', 'Sport', ['태권도를 배워요.', 'তায়েকোয়ান্দো শিখি।', 'I learn taekwondo.']),
    vocab(U, 2, '체육관', 'cheyukgwan', 'জিমনেসিয়াম', 'gym, sports hall', 'Places', ['체육관에 가요.', 'জিমে যাই।', 'I go to the gym.']),
    vocab(U, 3, '회원', 'hoewon', 'সদস্য', 'member', 'Class', ['회원이 많아요.', 'সদস্য অনেক।', 'There are many members.']),
    vocab(U, 4, '수업', 'sueop', 'ক্লাস', 'class, lesson', 'Class', ['수업이 있어요.', 'ক্লাস আছে।', 'There is a class.']),
    vocab(U, 5, '가르치다', 'gareuchida', 'শেখানো', 'to teach', 'Verbs', ['선생님이 가르치세요.', 'শিক্ষক শেখান।', 'The teacher teaches.']),
    vocab(U, 6, '등록하다', 'deungnokhada', 'নিবন্ধন করা', 'to register', 'Class', ['오늘 등록해요.', 'আজ নিবন্ধন করি।', 'I register today.']),
    vocab(U, 7, '무료', 'muryo', 'বিনামূল্যে', 'free of charge', 'Class', ['첫 수업은 무료예요.', 'প্রথম ক্লাস বিনামূল্যে।', 'The first class is free.']),
    vocab(U, 8, '요일', 'yoil', 'বার (সপ্তাহের দিন)', 'day of the week', 'Time', ['무슨 요일이에요?', 'কী বার?', 'What day is it?']),
    vocab(U, 9, '초보자', 'chobo-ja', 'নতুন শিক্ষার্থী', 'beginner', 'Class', ['초보자도 배울 수 있어요.', 'নতুনরাও শিখতে পারে।', 'Beginners can learn too.']),
    vocab(U, 10, '가입하다', 'gaibhada', 'সদস্য হওয়া', 'to join, to sign up', 'Class', ['회원에 가입해요.', 'সদস্য হই।', 'I sign up as a member.']),
    vocab(U, 11, '할인', 'harin', 'ছাড়', 'discount', 'Class', ['할인이 있어요.', 'ছাড় আছে।', 'There is a discount.']),
    vocab(U, 12, '신청하다', 'sincheonghada', 'আবেদন করা', 'to apply', 'Class', ['수업을 신청해요.', 'ক্লাসের জন্য আবেদন করি।', 'I apply for the class.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Can / cannot: -(으)ㄹ 수 있다/없다', form: 'Vowel stem + ㄹ 수 있어요 / consonant stem + 을 수 있어요; negative 없어요',
      bn: 'সামর্থ্য বা সম্ভাবনা: "পারি / পারি না"। স্বরে শেষ মূলের পরে ㄹ 수 있어요 (가다 → 갈 수 있어요), ব্যঞ্জনে 을 수 있어요 (먹다 → 먹을 수 있어요)। না পারলে 수 없어요।',
      en: 'Says whether you can or cannot do something. After a vowel stem add ㄹ 수 있어요 (가다 → 갈 수 있어요); after a consonant stem add 을 수 있어요 (먹다 → 먹을 수 있어요). Use 수 없어요 for "cannot".',
      whenToUse: 'Asking whether something is possible: classes, work, rules.',
      examples: [
        { ko: '거기에서 태권도를 배울 수 있어요?', bn: 'ওখানে তায়েকোয়ান্দো শেখা যায়?', en: 'Can I learn taekwondo there?', kind: 'question' },
        { ko: '초보자도 배울 수 있어요.', bn: 'নতুনরাও শিখতে পারে।', en: 'Beginners can learn too.', kind: 'positive' },
        { ko: '오늘은 갈 수 없어요.', bn: 'আজ যেতে পারব না।', en: 'I cannot go today.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 먹ㄹ 수: 먹 ends in a consonant, so 먹을 수.', 'Dropping 수: 갈 있어요 is wrong.'],
    }),
    grammar(U, 2, {
      name: 'If you want to: -(으)려면', form: 'Vowel stem + 려면 / consonant stem + 으려면',
      bn: '"যদি ...করতে চান": লক্ষ্য পূরণের শর্ত। স্বরে শেষ মূলের পরে 려면 (배우다 → 배우려면), ব্যঞ্জনে 으려면 (먹다 → 먹으려면)। পরে পরামর্শ বা নিয়ম বসে।',
      en: 'Means "if you want to ..." and states what is needed to reach that goal. After a vowel stem add 려면 (배우다 → 배우려면); after a consonant stem add 으려면 (먹다 → 먹으려면).',
      whenToUse: 'Explaining how to join or do something.',
      examples: [
        { ko: '태권도를 배우려면 등록하세요.', bn: 'তায়েকোয়ান্দো শিখতে চাইলে নিবন্ধন করুন।', en: 'If you want to learn taekwondo, register.', kind: 'positive' },
        { ko: '신청하려면 신분증이 필요해요.', bn: 'আবেদন করতে চাইলে পরিচয়পত্র লাগবে।', en: 'To apply you need an ID card.', kind: 'positive' },
        { ko: '체육관에 가려면 버스를 타세요.', bn: 'জিমে যেতে চাইলে বাসে চড়ুন।', en: 'To get to the gym, take the bus.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹려면: 먹 ends in a consonant, so 먹으려면.', 'Using the past tense before it: 배웠려면 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Asking about a class', lines: [
      { speaker: 'A', ko: '거기에서 태권도를 배울 수 있어요?', bn: 'ওখানে তায়েকোয়ান্দো শেখা যায়?', en: 'Can I learn taekwondo there?' },
      { speaker: 'B', ko: '네, 초보자도 배울 수 있어요.', bn: 'হ্যাঁ, নতুনরাও শিখতে পারে।', en: 'Yes, beginners can learn too.' },
      { speaker: 'A', ko: '배우려면 어떻게 해요?', bn: 'শিখতে চাইলে কী করব?', en: 'What do I do to learn?' },
      { speaker: 'B', ko: '체육관에서 등록하세요.', bn: 'জিমে নিবন্ধন করুন।', en: 'Register at the gym.' },
    ] },
    { id: 'd2', title: 'Free first class', lines: [
      { speaker: 'A', ko: '첫 수업은 무료예요.', bn: 'প্রথম ক্লাস বিনামূল্যে।', en: 'The first class is free.' },
      { speaker: 'B', ko: '그럼 신청하고 싶어요.', bn: 'তাহলে আবেদন করতে চাই।', en: 'Then I want to apply.' },
      { speaker: 'A', ko: '무슨 요일에 갈 수 있어요?', bn: 'কোন বারে আসতে পারবেন?', en: 'Which day can you come?' },
      { speaker: 'B', ko: '일요일에 갈 수 있어요.', bn: 'রবিবার আসতে পারি।', en: 'I can come on Sunday.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '초보자 = ?', ['নতুন শিক্ষার্থী', 'সদস্য', 'শিক্ষক', 'ছাড়'], 0, '초보자 মানে "নতুন শিক্ষার্থী"; 회원 মানে "সদস্য"।', '초보자 is "beginner"; 회원 is "member".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "free of charge".', ['할인', '무료', '요일', '수업'], 1, '무료 মানে "বিনামূল্যে"।', '무료 means "free of charge".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to register".', ['가르치다', '등록하다', '신청하다', '가입하다'], 1, '등록하다 মানে "নিবন্ধন করা"।', '등록하다 means "to register".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '가다 → "I can go."', ['갈 수 있어요', '가을 수 있어요', '간 수 있어요', '가 수 있어요'], 0, '가 স্বরে শেষ, তাই ㄹ 수 있어요।', '가 ends in a vowel, so ㄹ 수 있어요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "I cannot eat."', ['먹을 수 없어요', '먹ㄹ 수 없어요', '먹는 수 없어요', '먹 수 없어요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 을 수 없어요।', '먹 ends in a consonant, so 을 수 없어요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '배우다 → "if you want to learn"', ['배우려면', '배우으려면', '배운려면', '배워려면'], 0, '우 স্বরে শেষ, তাই 려면।', '우 ends in a vowel, so 려면.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '먹다 → "if you want to eat"', ['먹으려면', '먹려면', '먹는려면', '먹어려면'], 0, '먹 ব্যঞ্জনে শেষ, তাই 으려면।', '먹 ends in a consonant, so 으려면.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 거기에서 태권도를 배울 수 있어요?\nB: 네, 초보자도 배울 수 있어요.\nWho can learn?', ['beginners too', 'only members', 'no one', 'only teachers'], 0, '초보자도 = নতুনরাও।', '초보자도 means "beginners too".'),
  ],
};
