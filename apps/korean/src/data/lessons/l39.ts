import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l39';
// Lesson 39: 오늘 회식을 하자고 해요 (staff dinner and instructions; grammar: -자고 하다, -(으)라고 하다).
export const l39: Lesson = {
  id: U, unit: 39,
  objectives: ['Understand invitations and instructions from a boss', 'Report a suggestion with -자고 하다', 'Report a command with -(으)라고 하다'],
  vocabulary: [
    vocab(U, 1, '회식', 'hoesik', 'অফিসের সম্মিলিত ডিনার', 'staff dinner', 'Workplace', ['오늘 회식이 있어요.', 'আজ অফিস ডিনার আছে।', 'There is a staff dinner today.']),
    vocab(U, 2, '부장님', 'bujangnim', 'বিভাগীয় প্রধান', 'department head', 'People', ['부장님이 오세요.', 'বিভাগীয় প্রধান আসছেন।', 'The department head is coming.']),
    vocab(U, 3, '팀장님', 'timjangnim', 'টিম লিডার', 'team leader', 'People', ['팀장님이 일해요.', 'টিম লিডার কাজ করছেন।', 'The team leader is working.']),
    vocab(U, 4, '회의', 'hoeui', 'মিটিং', 'meeting', 'Workplace', ['회의가 있어요.', 'মিটিং আছে।', 'There is a meeting.']),
    vocab(U, 5, '부탁하다', 'butakhada', 'অনুরোধ করা', 'to ask a favour', 'Verbs', ['선배에게 부탁해요.', 'সিনিয়রকে অনুরোধ করি।', 'I ask my senior a favour.']),
    vocab(U, 6, '제안하다', 'jeanhada', 'প্রস্তাব দেওয়া', 'to propose', 'Verbs', ['부장님이 제안해요.', 'বিভাগীয় প্রধান প্রস্তাব দেন।', 'The department head proposes it.']),
    vocab(U, 7, '전달하다', 'jeondalhada', 'পৌঁছে দেওয়া', 'to pass on (a message)', 'Verbs', ['말을 전달해요.', 'কথা পৌঁছে দিই।', 'I pass on the message.']),
    vocab(U, 8, '참석하다', 'chamseokhada', 'উপস্থিত থাকা', 'to attend', 'Verbs', ['회식에 참석해요.', 'অফিস ডিনারে যাই।', 'I attend the staff dinner.']),
    vocab(U, 9, '시키다', 'sikida', 'অর্ডার করা / আদেশ দেওয়া', 'to order, to make (someone) do', 'Verbs', ['음식을 시키고 기다려요.', 'খাবার অর্ডার করে অপেক্ষা করি।', 'I order food and wait.']),
    vocab(U, 10, '일정', 'iljeong', 'সূচি', 'schedule', 'Workplace', ['일정이 있어요.', 'সূচি আছে।', 'There is a schedule.']),
    vocab(U, 11, '연락하다', 'yeonrakhada', 'যোগাযোগ করা', 'to contact', 'Verbs', ['친구하고 연락해요.', 'বন্ধুর সাথে যোগাযোগ করি।', 'I keep in touch with a friend.']),
    vocab(U, 12, '알리다', 'allida', 'জানানো', 'to inform', 'Verbs', ['일정을 알리고 싶어요.', 'সূচি জানাতে চাই।', 'I want to announce the schedule.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Reported suggestion: -자고 하다', form: 'Stem + 자고 해요',
      bn: 'কেউ "...করি" প্রস্তাব দিয়েছে তা জানানো: "...করার প্রস্তাব দিয়েছে"। মূলের পরে 자고 해요। মূল প্রস্তাব: 회식을 합시다/해요।',
      en: 'Reports that someone suggested doing something: "says let us ...". Add 자고 해요 to the stem. The original suggestion is, for example, 회식을 해요.',
      whenToUse: 'Passing on an invitation or a proposal.',
      examples: [
        { ko: '부장님이 오늘 회식을 하자고 해요.', bn: 'বিভাগীয় প্রধান আজ অফিস ডিনার করার প্রস্তাব দিয়েছেন।', en: 'The department head suggests a staff dinner today.', kind: 'positive' },
        { ko: '동료가 같이 가자고 해요.', bn: 'সহকর্মী একসাথে যাওয়ার প্রস্তাব দিয়েছে।', en: 'My colleague suggests going together.', kind: 'positive' },
        { ko: '선배가 점심을 먹자고 해요.', bn: 'সিনিয়র দুপুরের খাবার খাওয়ার প্রস্তাব দিয়েছেন।', en: 'My senior suggests having lunch.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 하다고 해요: a suggestion uses 자고 (하자고).', 'Using 자고 하다 to report a command.'],
    }),
    grammar(U, 2, {
      name: 'Reported command: -(으)라고 하다', form: 'Vowel stem + 라고 해요 / consonant stem + 으라고 해요',
      bn: 'কেউ আদেশ বা অনুরোধ করেছে তা জানানো: "...করতে বলেছে"। স্বরে শেষ মূলের পরে 라고 해요 (가다 → 가라고), ব্যঞ্জনে 으라고 해요 (먹다 → 먹으라고)। নিষেধ: -지 말라고 해요।',
      en: 'Reports a command or request: "told me to ...". After a vowel stem add 라고 해요 (가다 → 가라고); after a consonant stem add 으라고 해요 (먹다 → 먹으라고). For "told me not to": -지 말라고 해요.',
      whenToUse: 'Passing on instructions from a boss.',
      examples: [
        { ko: '팀장님이 회의에 참석하라고 해요.', bn: 'টিম লিডার মিটিংয়ে উপস্থিত থাকতে বলেছেন।', en: 'The team leader tells me to attend the meeting.', kind: 'positive' },
        { ko: '부장님이 먼저 먹으라고 해요.', bn: 'বিভাগীয় প্রধান আগে খেতে বলেছেন।', en: 'The department head tells us to eat first.', kind: 'positive' },
        { ko: '선배가 늦지 말라고 해요.', bn: 'সিনিয়র দেরি না করতে বলেছেন।', en: 'My senior tells me not to be late.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 먹라고: 먹 ends in a consonant, so 먹으라고.', 'Writing 하으라고: 하다 gives 하라고.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A staff dinner', lines: [
      { speaker: 'A', ko: '부장님이 뭐라고 해요?', bn: 'বিভাগীয় প্রধান কী বলছেন?', en: 'What is the department head saying?' },
      { speaker: 'B', ko: '오늘 회식을 하자고 해요.', bn: 'আজ অফিস ডিনার করার প্রস্তাব দিয়েছেন।', en: 'He suggests a staff dinner today.' },
      { speaker: 'A', ko: '참석해야 돼요?', bn: 'উপস্থিত থাকতেই হবে?', en: 'Do I have to attend?' },
      { speaker: 'B', ko: '네, 참석하라고 해요.', bn: 'হ্যাঁ, উপস্থিত থাকতে বলেছেন।', en: 'Yes, he told us to attend.' },
    ] },
    { id: 'd2', title: 'Passing on a message', lines: [
      { speaker: 'A', ko: '팀장님이 회의에 오라고 해요.', bn: 'টিম লিডার মিটিংয়ে আসতে বলেছেন।', en: 'The team leader tells me to come to the meeting.' },
      { speaker: 'B', ko: '언제요?', bn: 'কখন?', en: 'When?' },
      { speaker: 'A', ko: '세 시에요. 늦지 말라고 해요.', bn: 'তিনটায়। দেরি না করতে বলেছেন।', en: 'At three. He says not to be late.' },
      { speaker: 'B', ko: '알겠어요.', bn: 'বুঝেছি।', en: 'Understood.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '회식 = ?', ['অফিসের সম্মিলিত ডিনার', 'মিটিং', 'সূচি', 'ছুটি'], 0, '회식 মানে "অফিসের সম্মিলিত ডিনার"; 회의 মানে "মিটিং"।', '회식 is "staff dinner"; 회의 is "meeting".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to attend".', ['참석하다', '연락하다', '시키다', '알리다'], 0, '참석하다 মানে "উপস্থিত থাকা"।', '참석하다 means "to attend".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "schedule".', ['일정', '회식', '부탁', '팀장님'], 0, '일정 মানে "সূচি"।', '일정 means "schedule".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '가다 → "says let us go"', ['가자고 해요', '가라고 해요', '간다고 해요', '가냐고 해요'], 0, 'প্রস্তাব = 자고 해요।', 'A suggestion = 자고 해요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '가다 → "told me to go"', ['가라고 해요', '가자고 해요', '가으라고 해요', '간라고 해요'], 0, '가 স্বরে শেষ, তাই 라고 해요।', '가 ends in a vowel, so 라고 해요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '먹다 → "told me to eat"', ['먹으라고 해요', '먹라고 해요', '먹자라고 해요', '먹는라고 해요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 으라고।', '먹 ends in a consonant, so 으라고.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '늦다 → "told me not to be late"', ['늦지 말라고 해요', '늦지 않라고 해요', '안 늦으라고 해요', '늦자 말라고 해요'], 0, 'নিষেধ = -지 말라고 해요।', '"Not to" = -지 말라고 해요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 부장님이 뭐라고 해요?\nB: 오늘 회식을 하자고 해요.\nWhat does the department head suggest?', ['a staff dinner', 'a meeting', 'a day off', 'overtime'], 0, '회식을 하자고 = অফিস ডিনারের প্রস্তাব।', '회식을 하자고 means he suggests a staff dinner.'),
  ],
};
