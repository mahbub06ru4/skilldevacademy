import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l49';
// Lesson 49: 안전화를 안 신으면 다칠 수 있어요 (protective equipment; grammar: -(으)ㄹ 수 있다 (possibility), -기 때문에).
export const l49: Lesson = {
  id: U, unit: 49,
  objectives: ['Explain why protective equipment is worn', 'Say what may happen with -(으)ㄹ 수 있다', 'Give a reason with -기 때문에'],
  vocabulary: [
    vocab(U, 1, '발', 'bal', 'পা (পায়ের পাতা)', 'foot', 'Body', ['발을 다쳐요.', 'পায়ে আঘাত পাই।', 'I hurt my foot.']),
    vocab(U, 2, '보호구', 'bohogu', 'সুরক্ষা সরঞ্জাম', 'protective equipment', 'Safety', ['보호구를 착용해요.', 'সুরক্ষা সরঞ্জাম পরি।', 'I wear protective equipment.']),
    vocab(U, 3, '착용하다', 'chagyonghada', 'পরিধান করা', 'to wear (equipment)', 'Safety', ['안전모를 착용해요.', 'হেলমেট পরি।', 'I wear a helmet.']),
    vocab(U, 4, '보호하다', 'bohohada', 'রক্ষা করা', 'to protect', 'Safety', ['안전화가 발을 보호해요.', 'সেফটি জুতা পা রক্ষা করে।', 'Safety shoes protect the feet.']),
    vocab(U, 5, '떨어뜨리다', 'tteoreotteurida', 'ফেলে দেওয়া', 'to drop', 'Accidents', ['물건을 떨어뜨리면 위험해요.', 'জিনিস ফেলে দিলে বিপজ্জনক।', 'Dropping things is dangerous.']),
    vocab(U, 6, '필수', 'pilsu', 'অপরিহার্য', 'essential', 'Safety', ['안전모는 필수예요.', 'হেলমেট অপরিহার্য।', 'A helmet is essential.']),
    vocab(U, 7, '반드시', 'bandeusi', 'অবশ্যই', 'without fail', 'Adverbs', ['반드시 착용하세요.', 'অবশ্যই পরুন।', 'Be sure to wear it.']),
    vocab(U, 8, '위반하다', 'wibanhada', 'লঙ্ঘন করা', 'to violate', 'Rules', ['규칙을 위반하면 안 돼요.', 'নিয়ম লঙ্ঘন করা যাবে না।', 'You must not break the rules.']),
    vocab(U, 9, '이유', 'iyu', 'কারণ', 'reason', 'Reasons', ['이유가 있어요.', 'কারণ আছে।', 'There is a reason.']),
    vocab(U, 10, '때문', 'ttaemun', 'কারণে', 'cause, sake', 'Reasons', ['비 때문에 늦어요.', 'বৃষ্টির কারণে দেরি হয়।', 'I am late because of the rain.']),
    vocab(U, 11, '결과', 'gyeolgwa', 'ফলাফল', 'result', 'Reasons', ['결과를 확인해요.', 'ফলাফল দেখি।', 'I check the result.']),
    vocab(U, 12, '예방하다', 'yebanghada', 'প্রতিরোধ করা', 'to prevent', 'Safety', ['사고를 예방해요.', 'দুর্ঘটনা প্রতিরোধ করি।', 'I prevent accidents.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'May happen: -(으)ㄹ 수 있다', form: 'Vowel stem + ㄹ 수 있어요 / consonant stem + 을 수 있어요',
      bn: 'সম্ভাবনা: "...হতে পারে"। Lesson 30-এ সামর্থ্য ("পারি") শিখেছেন; এখানে ঘটনার সম্ভাবনা। স্বরে শেষ মূলের পরে ㄹ 수 있어요 (다치다 → 다칠 수 있어요), ব্যঞ্জনে 을 수 있어요।',
      en: 'Besides "can" (Lesson 30), -(으)ㄹ 수 있다 says something may happen: "you may get hurt". After a vowel stem add ㄹ 수 있어요 (다치다 → 다칠 수 있어요); after a consonant stem add 을 수 있어요.',
      whenToUse: 'Explaining the risk behind a safety rule.',
      examples: [
        { ko: '안전화를 안 신으면 다칠 수 있어요.', bn: 'সেফটি জুতা না পরলে আঘাত পেতে পারেন।', en: 'If you do not wear safety shoes you may get hurt.', kind: 'positive' },
        { ko: '물건을 떨어뜨릴 수 있어요.', bn: 'জিনিস পড়ে যেতে পারে।', en: 'You may drop things.', kind: 'positive' },
        { ko: '보호구를 안 쓰면 위험할 수 있어요.', bn: 'সুরক্ষা সরঞ্জাম না পরলে বিপজ্জনক হতে পারে।', en: 'Without protective equipment it can be dangerous.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 다치ㄹ 수: 치 ends in a vowel, so 다칠 수.', 'Reading it only as "can": with a risk it means "may".'],
    }),
    grammar(U, 2, {
      name: 'Because: -기 때문에', form: 'Verb or adjective stem + 기 때문에; noun + 때문에',
      bn: 'কারণ: "...বলে / ...এর কারণে"। ক্রিয়া বা বিশেষণের মূলের পরে 기 때문에, বিশেষ্যের পরে 때문에। আনুষ্ঠানিক ও জোরালো কারণ; পরে অনুরোধ বসে না।',
      en: 'Gives a reason: "because". Add 기 때문에 to a verb or adjective stem, or 때문에 after a noun. It sounds formal and firm, and is not followed by a request.',
      whenToUse: 'Explaining rules and reports.',
      examples: [
        { ko: '위험하기 때문에 보호구를 착용해요.', bn: 'বিপজ্জনক বলে সুরক্ষা সরঞ্জাম পরি।', en: 'Because it is dangerous, I wear protective equipment.', kind: 'positive' },
        { ko: '사고를 예방하기 때문에 중요해요.', bn: 'দুর্ঘটনা প্রতিরোধ করে বলে গুরুত্বপূর্ণ।', en: 'It is important because it prevents accidents.', kind: 'positive' },
        { ko: '비 때문에 늦었어요.', bn: 'বৃষ্টির কারণে দেরি হয়েছে।', en: 'I was late because of the rain.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 비기 때문에: after a noun use 때문에 only.', 'Following it with a request: use -(으)니까 for that.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Why wear it?', lines: [
      { speaker: 'A', ko: '왜 안전화를 신어야 해요?', bn: 'কেন সেফটি জুতা পরতে হবে?', en: 'Why must I wear safety shoes?' },
      { speaker: 'B', ko: '안 신으면 다칠 수 있어요.', bn: 'না পরলে আঘাত পেতে পারেন।', en: 'If you do not, you may get hurt.' },
      { speaker: 'A', ko: '아, 그렇군요.', bn: 'ওহ, তাই।', en: 'Oh, I see.' },
      { speaker: 'B', ko: '위험하기 때문에 반드시 신으세요.', bn: 'বিপজ্জনক বলে অবশ্যই পরুন।', en: 'It is dangerous, so be sure to wear them.' },
    ] },
    { id: 'd2', title: 'The rule', lines: [
      { speaker: 'A', ko: '보호구는 필수예요.', bn: 'সুরক্ষা সরঞ্জাম অপরিহার্য।', en: 'Protective equipment is essential.' },
      { speaker: 'B', ko: '규칙을 위반하면 안 돼요.', bn: 'নিয়ম লঙ্ঘন করা যাবে না।', en: 'You must not break the rules.' },
      { speaker: 'A', ko: '사고를 예방하기 때문에 중요해요.', bn: 'দুর্ঘটনা প্রতিরোধ করে বলে গুরুত্বপূর্ণ।', en: 'It is important because it prevents accidents.' },
      { speaker: 'B', ko: '네, 알겠어요.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, understood.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '필수 = ?', ['অপরিহার্য', 'কারণ', 'ফলাফল', 'অবশ্যই'], 0, '필수 মানে "অপরিহার্য"; 반드시 মানে "অবশ্যই"।', '필수 is "essential"; 반드시 is "without fail".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to prevent".', ['예방하다', '위반하다', '보호하다', '착용하다'], 0, '예방하다 মানে "প্রতিরোধ করা"।', '예방하다 means "to prevent".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "reason".', ['이유', '결과', '발', '보호구'], 0, '이유 মানে "কারণ"; 결과 ফলাফল।', '이유 is "reason"; 결과 is "result".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '다치다 → "may get hurt"', ['다칠 수 있어요', '다치을 수 있어요', '다친 수 있어요', '다치는 수 있어요'], 0, '치 স্বরে শেষ, তাই ㄹ 수 있어요।', '치 ends in a vowel, so ㄹ 수 있어요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '위험하다 → "because it is dangerous"', ['위험하기 때문에', '위험한 때문에', '위험해 때문에', '위험하는 때문에'], 0, 'মূল + 기 때문에।', 'Stem + 기 때문에.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '비 → "because of the rain"', ['비 때문에', '비기 때문에', '비는 때문에', '비을 때문에'], 0, 'বিশেষ্যের পরে 때문에।', 'After a noun use 때문에.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which can be followed by a request?', ['-(으)니까', '-기 때문에', '-ㄹ 수 있다', '-게 되다'], 0, '-(으)니까-র পরে অনুরোধ বসতে পারে।', 'Only -(으)니까 can be followed by a request.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 왜 안전화를 신어야 해요?\nB: 안 신으면 다칠 수 있어요.\nWhy wear safety shoes?', ['you may get hurt without them', 'they are new', 'they are cheap', 'the boss likes them'], 0, '다칠 수 있어요 = আঘাত পেতে পারেন।', '다칠 수 있어요 means "may get hurt".'),
  ],
};
