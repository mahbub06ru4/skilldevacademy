import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l48';
// Lesson 48: 다치지 않도록 조심하세요 (accidents; grammar: -(으)ㄴ 적이 있다/없다, -지 않도록 조심하다).
export const l48: Lesson = {
  id: U, unit: 48,
  objectives: ['Name common workplace accidents and injuries', 'Talk about experience with -(으)ㄴ 적이 있다/없다', 'Warn "be careful not to ..." with -지 않도록 조심하다'],
  vocabulary: [
    vocab(U, 1, '다치다', 'dachida', 'আঘাত পাওয়া', 'to get hurt', 'Accidents', ['다치지 않도록 조심하세요.', 'আঘাত না পাওয়ার জন্য সতর্ক থাকুন।', 'Be careful not to get hurt.']),
    vocab(U, 2, '사고', 'sago', 'দুর্ঘটনা', 'accident', 'Accidents', ['사고가 나요.', 'দুর্ঘটনা ঘটে।', 'An accident happens.']),
    vocab(U, 3, '안전', 'anjeon', 'নিরাপত্তা', 'safety', 'Safety', ['안전이 중요해요.', 'নিরাপত্তা গুরুত্বপূর্ণ।', 'Safety is important.']),
    vocab(U, 4, '경험', 'gyeongheom', 'অভিজ্ঞতা', 'experience', 'Experience', ['경험이 있어요.', 'অভিজ্ঞতা আছে।', 'I have experience.']),
    vocab(U, 5, '바닥', 'badak', 'মেঝে', 'floor', 'Site', ['바닥을 닦아요.', 'মেঝে মুছি।', 'I wipe the floor.']),
    vocab(U, 6, '미끄러지다', 'mikkeureojida', 'পিছলে যাওয়া', 'to slip', 'Accidents', ['바닥에서 미끄러지고 다쳐요.', 'মেঝেতে পিছলে আঘাত পাই।', 'I slip on the floor and get hurt.']),
    vocab(U, 7, '넘어지다', 'neomeojida', 'পড়ে যাওয়া', 'to fall over', 'Accidents', ['넘어지면 다칠 수 있어요.', 'পড়ে গেলে আঘাত পেতে পারি।', 'If you fall over you can get hurt.']),
    vocab(U, 8, '떨어지다', 'tteoreojida', 'পড়ে যাওয়া (উপর থেকে)', 'to fall down', 'Accidents', ['위에서 떨어지면 위험해요.', 'উপর থেকে পড়লে বিপজ্জনক।', 'Falling from above is dangerous.']),
    vocab(U, 9, '부딪히다', 'budithida', 'ধাক্কা খাওয়া', 'to bump into', 'Accidents', ['머리를 부딪히고 병원에 가요.', 'মাথায় ধাক্কা খেয়ে হাসপাতালে যাই।', 'I bump my head and go to the hospital.']),
    vocab(U, 10, '베이다', 'beida', 'কেটে যাওয়া', 'to get cut', 'Accidents', ['칼에 손이 베이면 병원에 가요.', 'ছুরিতে হাত কাটলে হাসপাতালে যাই।', 'If I cut my hand on a knife I go to the hospital.']),
    vocab(U, 11, '붕대', 'bungdae', 'ব্যান্ডেজ', 'bandage', 'First aid', ['붕대를 감아요.', 'ব্যান্ডেজ বাঁধি।', 'I put on a bandage.']),
    vocab(U, 12, '조심하다', 'josimhada', 'সতর্ক থাকা', 'to be careful', 'Safety', ['항상 조심해요.', 'সবসময় সতর্ক থাকি।', 'I am always careful.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Having done before: -(으)ㄴ 적이 있다/없다', form: 'Vowel stem + ㄴ 적이 있어요 / consonant stem + 은 적이 있어요; negative 없어요',
      bn: 'অভিজ্ঞতা: "...করেছি / ...করিনি"। স্বরে শেষ মূলের পরে ㄴ 적이 있어요 (가다 → 간 적이 있어요), ব্যঞ্জনে 은 적이 있어요 (먹다 → 먹은 적이 있어요)। যদি কখনো না করে থাকেন তবে 적이 없어요।',
      en: 'Talks about experience: "have done" / "have never done". After a vowel stem add ㄴ 적이 있어요 (가다 → 간 적이 있어요); after a consonant stem add 은 적이 있어요 (먹다 → 먹은 적이 있어요). Use 적이 없어요 for "never".',
      whenToUse: 'Asking and telling about past experiences, including accidents.',
      examples: [
        { ko: '다친 적이 있어요?', bn: 'কখনো আঘাত পেয়েছেন?', en: 'Have you ever been hurt?', kind: 'question' },
        { ko: '네, 넘어진 적이 있어요.', bn: 'হ্যাঁ, পড়ে গিয়েছিলাম।', en: 'Yes, I once fell over.', kind: 'positive' },
        { ko: '저는 사고가 난 적이 없어요.', bn: 'আমার কখনো দুর্ঘটনা হয়নি।', en: 'I have never had an accident.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 먹ㄴ 적이: 먹 ends in a consonant, so 먹은 적이.', 'Using it for something happening now: it is for past experience.'],
    }),
    grammar(U, 2, {
      name: 'Be careful not to: -지 않도록 조심하다', form: 'Stem + 지 않도록 조심하세요',
      bn: 'সতর্কতা: "...না হওয়ার জন্য সতর্ক থাকুন"। মূলের পরে 지 않도록 조심하세요। Lesson 46-এর 도록 하다-র সম্প্রসারণ।',
      en: 'Warns "be careful not to ...". Add 지 않도록 조심하세요 to the stem. It extends -도록 하다 from Lesson 46.',
      whenToUse: 'Safety reminders on site.',
      examples: [
        { ko: '다치지 않도록 조심하세요.', bn: 'আঘাত না পাওয়ার জন্য সতর্ক থাকুন।', en: 'Be careful not to get hurt.', kind: 'negative' },
        { ko: '넘어지지 않도록 조심하세요.', bn: 'পড়ে না যাওয়ার জন্য সতর্ক থাকুন।', en: 'Be careful not to fall over.', kind: 'negative' },
        { ko: '미끄러지지 않도록 바닥을 닦아요.', bn: 'পিছলে না যাওয়ার জন্য মেঝে মুছি।', en: 'I wipe the floor so that no one slips.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 다치지 않게록: it is 다치지 않도록.', 'Forgetting 조심하세요: without it the sentence has no warning.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Have you been hurt?', lines: [
      { speaker: 'A', ko: '현장에서 다친 적이 있어요?', bn: 'কাজের স্থানে কখনো আঘাত পেয়েছেন?', en: 'Have you ever been hurt on site?' },
      { speaker: 'B', ko: '네, 바닥에서 미끄러진 적이 있어요.', bn: 'হ্যাঁ, মেঝেতে পিছলে গিয়েছিলাম।', en: 'Yes, I once slipped on the floor.' },
      { speaker: 'A', ko: '다치지 않도록 조심하세요.', bn: 'আঘাত না পাওয়ার জন্য সতর্ক থাকুন।', en: 'Be careful not to get hurt.' },
      { speaker: 'B', ko: '네, 항상 조심해요.', bn: 'হ্যাঁ, সবসময় সতর্ক থাকি।', en: 'Yes, I am always careful.' },
    ] },
    { id: 'd2', title: 'A wet floor', lines: [
      { speaker: 'A', ko: '바닥이 젖었어요.', bn: 'মেঝে ভিজে গেছে।', en: 'The floor is wet.' },
      { speaker: 'B', ko: '미끄러지지 않도록 조심하세요.', bn: 'পিছলে না যাওয়ার জন্য সতর্ক থাকুন।', en: 'Be careful not to slip.' },
      { speaker: 'A', ko: '제가 닦을게요.', bn: 'আমি মুছে দিচ্ছি।', en: 'I will wipe it.' },
      { speaker: 'B', ko: '고마워요.', bn: 'ধন্যবাদ।', en: 'Thank you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '사고 = ?', ['দুর্ঘটনা', 'নিরাপত্তা', 'অভিজ্ঞতা', 'মেঝে'], 0, '사고 মানে "দুর্ঘটনা"; 안전 মানে "নিরাপত্তা"।', '사고 is "accident"; 안전 is "safety".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to slip".', ['미끄러지다', '부딪히다', '베이다', '다치다'], 0, '미끄러지다 মানে "পিছলে যাওয়া"।', '미끄러지다 means "to slip".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "bandage".', ['붕대', '바닥', '경험', '사고'], 0, '붕대 মানে "ব্যান্ডেজ"।', '붕대 means "bandage".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '다치다 → "I have been hurt."', ['다친 적이 있어요', '다치은 적이 있어요', '다치는 적이 있어요', '다칠 적이 있어요'], 0, '치 স্বরে শেষ, তাই ㄴ: 다친।', '치 ends in a vowel, so ㄴ: 다친.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "I have never eaten."', ['먹은 적이 없어요', '먹ㄴ 적이 없어요', '먹는 적이 없어요', '먹을 적이 없어요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 은 적이।', '먹 ends in a consonant, so 은 적이.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '넘어지다 → "Be careful not to fall."', ['넘어지지 않도록 조심하세요', '넘어지지 않게록 조심하세요', '넘어진 않도록 조심하세요', '안 넘어지도록 조심하지 마세요'], 0, '지 않도록 조심하세요 সঠিক রূপ।', 'The correct form is 지 않도록 조심하세요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which asks about experience?', ['다친 적이 있어요?', '다치고 있어요?', '다칠 거예요?', '다치지 마세요?'], 0, '적이 있어요 = অভিজ্ঞতা।', '적이 있어요 asks about experience.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 바닥이 젖었어요.\nB: 미끄러지지 않도록 조심하세요.\nWhat does B warn about?', ['slipping', 'noise', 'fire', 'cold'], 0, '미끄러지지 = পিছলে যাওয়া।', '미끄러지지 means slipping.'),
  ],
};
