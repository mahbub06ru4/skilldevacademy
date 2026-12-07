import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l41';
// Lesson 41: 드라이버로 해 보세요 (hand tools; grammar: (으)로, -고 있다).
export const l41: Lesson = {
  id: U, unit: 41,
  objectives: ['Name common hand tools', 'Say what you use with (으)로', 'Say what is happening now with -고 있다'],
  vocabulary: [
    vocab(U, 1, '드라이버', 'deuraibeo', 'স্ক্রুড্রাইভার', 'screwdriver', 'Tools', ['드라이버로 해 보세요.', 'স্ক্রুড্রাইভার দিয়ে করে দেখুন।', 'Try it with a screwdriver.']),
    vocab(U, 2, '망치', 'mangchi', 'হাতুড়ি', 'hammer', 'Tools', ['망치로 못을 박아요.', 'হাতুড়ি দিয়ে পেরেক ঠুকি।', 'I hammer in a nail with a hammer.']),
    vocab(U, 3, '못', 'mot', 'পেরেক', 'nail', 'Tools', ['못이 있어요.', 'পেরেক আছে।', 'There are nails.']),
    vocab(U, 4, '나사', 'nasa', 'স্ক্রু', 'screw', 'Tools', ['나사가 있어요.', 'স্ক্রু আছে।', 'There is a screw.']),
    vocab(U, 5, '공구', 'gonggu', 'যন্ত্রপাতি', 'tool', 'Tools', ['공구를 사용해요.', 'যন্ত্রপাতি ব্যবহার করি।', 'I use tools.']),
    vocab(U, 6, '기계', 'gigye', 'যন্ত্র', 'machine', 'Tools', ['기계를 고치고 있어요.', 'যন্ত্র মেরামত করছি।', 'I am fixing the machine.']),
    vocab(U, 7, '사용하다', 'sayonghada', 'ব্যবহার করা', 'to use', 'Verbs', ['공구를 사용해요.', 'যন্ত্রপাতি ব্যবহার করি।', 'I use tools.']),
    vocab(U, 8, '조이다', 'joida', 'আঁটা', 'to tighten', 'Verbs', ['나사를 조이고 있어요.', 'স্ক্রু আঁটছি।', 'I am tightening the screw.']),
    vocab(U, 9, '풀다', 'pulda', 'খোলা / ঢিলা করা', 'to loosen, to undo', 'Verbs', ['나사를 풀고 있어요.', 'স্ক্রু খুলছি।', 'I am loosening the screw.']),
    vocab(U, 10, '고치다', 'gochida', 'মেরামত করা', 'to fix', 'Verbs', ['기계를 고치고 있어요.', 'যন্ত্র মেরামত করছি।', 'I am fixing the machine.']),
    vocab(U, 11, '박다', 'bakda', 'ঠোকা / গাঁথা', 'to hammer in', 'Verbs', ['못을 박아요.', 'পেরেক ঠুকি।', 'I hammer in a nail.']),
    vocab(U, 12, '돌리다', 'dollida', 'ঘোরানো', 'to turn', 'Verbs', ['나사를 돌리고 있어요.', 'স্ক্রু ঘোরাচ্ছি।', 'I am turning the screw.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'With a tool: (으)로', form: 'Vowel (or ㄹ) noun + 로 / consonant noun + 으로',
      bn: 'যন্ত্র বা উপায়: "...দিয়ে"। স্বর বা ㄹ-তে শেষ বিশেষ্যের পরে 로 (드라이버로, 망치로), ব্যঞ্জনে শেষ হলে 으로 (손으로)। (Lesson 29-এ দিক বোঝাতে শিখেছেন।)',
      en: 'Marks the tool or means: "with". After a vowel or ㄹ add 로 (드라이버로, 망치로); after another consonant add 으로 (손으로). In Lesson 29 it marked direction.',
      whenToUse: 'Saying what tool to use for a job.',
      examples: [
        { ko: '드라이버로 해 보세요.', bn: 'স্ক্রুড্রাইভার দিয়ে করে দেখুন।', en: 'Try it with a screwdriver.', kind: 'positive' },
        { ko: '망치로 못을 박아요.', bn: 'হাতুড়ি দিয়ে পেরেক ঠুকি।', en: 'I hammer in the nail with a hammer.', kind: 'positive' },
        { ko: '손으로 돌려요.', bn: 'হাত দিয়ে ঘোরাই।', en: 'I turn it by hand.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 손로: 손 ends in a consonant, so 손으로.', 'Using 에 for a tool: a tool takes (으)로.'],
    }),
    grammar(U, 2, {
      name: 'Doing now: -고 있다', form: 'Stem + 고 있어요',
      bn: 'চলমান কাজ: "...করছি"। মূলের পরে 고 있어요, স্বর বা ব্যঞ্জন যাই হোক। এখন যে কাজ হচ্ছে তা বোঝায়।',
      en: 'Shows an action in progress: "is/am ...ing". Add 고 있어요 to the stem. It tells what is happening now.',
      whenToUse: 'Saying what you are doing at the moment, such as on the phone to a boss.',
      examples: [
        { ko: '나사를 조이고 있어요.', bn: 'স্ক্রু আঁটছি।', en: 'I am tightening the screw.', kind: 'positive' },
        { ko: '기계를 고치고 있어요.', bn: 'যন্ত্র মেরামত করছি।', en: 'I am fixing the machine.', kind: 'positive' },
        { ko: '지금 일하고 있어요.', bn: 'এখন কাজ করছি।', en: 'I am working now.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 일하고 있어: keep -요 for politeness: 일하고 있어요.', 'Using it for a habit: for habits use the plain present.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Which tool?', lines: [
      { speaker: 'A', ko: '이 나사가 안 풀려요.', bn: 'এই স্ক্রু খুলছে না।', en: 'This screw will not come loose.' },
      { speaker: 'B', ko: '드라이버로 해 보세요.', bn: 'স্ক্রুড্রাইভার দিয়ে করে দেখুন।', en: 'Try it with a screwdriver.' },
      { speaker: 'A', ko: '지금 풀고 있어요.', bn: 'এখন খুলছি।', en: 'I am loosening it now.' },
      { speaker: 'B', ko: '천천히 돌리세요.', bn: 'ধীরে ঘোরান।', en: 'Turn it slowly.' },
    ] },
    { id: 'd2', title: 'Fixing the machine', lines: [
      { speaker: 'A', ko: '지금 뭐 해요?', bn: 'এখন কী করছেন?', en: 'What are you doing now?' },
      { speaker: 'B', ko: '기계를 고치고 있어요.', bn: 'যন্ত্র মেরামত করছি।', en: 'I am fixing the machine.' },
      { speaker: 'A', ko: '망치로 못을 박으세요.', bn: 'হাতুড়ি দিয়ে পেরেক ঠুকুন।', en: 'Hammer the nail in with a hammer.' },
      { speaker: 'B', ko: '네, 알겠어요.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, understood.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '망치 = ?', ['হাতুড়ি', 'স্ক্রু', 'পেরেক', 'যন্ত্র'], 0, '망치 মানে "হাতুড়ি"; 못 মানে "পেরেক"।', '망치 is "hammer"; 못 is "nail".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to tighten".', ['풀다', '조이다', '돌리다', '박다'], 1, '조이다 মানে "আঁটা"; 풀다 খোলা।', '조이다 is "tighten"; 풀다 is "loosen".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to fix".', ['사용하다', '고치다', '풀다', '조이다'], 1, '고치다 মানে "মেরামত করা"।', '고치다 means "to fix".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '망치 ( ) 못을 박아요. (with a hammer)', ['로', '으로', '에서', '까지'], 0, '치 স্বরে শেষ, তাই 로।', '치 ends in a vowel, so 로.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '손 ( ) 돌려요. (by hand)', ['으로', '로', '이나', '마다'], 0, '손 ব্যঞ্জনে শেষ, তাই 으로।', '손 ends in a consonant, so 으로.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '고치다 → "I am fixing."', ['고치고 있어요', '고쳐 있어요', '고친고 있어요', '고치는 있어요'], 0, '고 있어요 সরাসরি মূলের পরে।', '고 있어요 attaches straight to the stem.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '일하다 → "I am working."', ['일하고 있어요', '일해고 있어요', '일하는고 있어요', '일한고 있어요'], 0, 'সঠিক রূপ: 하 + 고 있어요।', '하 plus 고 있어요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 지금 뭐 해요?\nB: 기계를 고치고 있어요.\nWhat is B doing?', ['fixing a machine', 'buying nails', 'resting', 'leaving work'], 0, '고치고 있어요 = মেরামত করছি।', '고치고 있어요 means "am fixing".'),
  ],
};
