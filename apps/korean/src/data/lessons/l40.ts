import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l40';
// Lesson 40: 불쾌감을 느꼈다면 그건 성희롱이에요 (workplace harassment prevention; grammar: -냐고 하다, contracted reported speech).
// Language and rights only. Legal definitions and reporting routes need a dated official source before being added.
export const l40: Lesson = {
  id: U, unit: 40,
  objectives: ['Know the words for saying no and asking for help at work', 'Report a question with -냐고 하다', 'Understand the spoken short forms -대요, -재요, -래요, -냬요'],
  vocabulary: [
    vocab(U, 1, '불쾌감', 'bulkwaegam', 'অস্বস্তি / অসন্তোষ', 'feeling of discomfort', 'Rights', ['불쾌감을 느끼고 말해요.', 'অস্বস্তি বোধ করে বলি।', 'I feel uncomfortable and say so.']),
    vocab(U, 2, '성희롱', 'seonghuirong', 'যৌন হয়রানি', 'sexual harassment', 'Rights', ['성희롱은 금지예요.', 'যৌন হয়রানি নিষিদ্ধ।', 'Sexual harassment is prohibited.']),
    vocab(U, 3, '느끼다', 'neukkida', 'অনুভব করা', 'to feel', 'Verbs', ['불쾌감을 느끼고 말해요.', 'অস্বস্তি বোধ করে বলি।', 'I feel uncomfortable and say so.']),
    vocab(U, 4, '거절하다', 'geojeolhada', 'প্রত্যাখ্যান করা / না বলা', 'to refuse', 'Rights', ['분명하게 거절해요.', 'স্পষ্টভাবে না বলি।', 'I refuse clearly.']),
    vocab(U, 5, '신고하다', 'singohada', 'অভিযোগ জানানো', 'to report (to an authority)', 'Rights', ['센터에 신고해요.', 'কেন্দ্রে অভিযোগ জানাই।', 'I report it to the centre.']),
    vocab(U, 6, '상담하다', 'sangdamhada', 'পরামর্শ নেওয়া', 'to get advice, to consult', 'Rights', ['센터에서 상담해요.', 'কেন্দ্রে পরামর্শ নিই।', 'I get advice at the centre.']),
    vocab(U, 7, '존중하다', 'jonjunghada', 'সম্মান করা', 'to respect', 'Rights', ['서로 존중해요.', 'একে অপরকে সম্মান করি।', 'We respect each other.']),
    vocab(U, 8, '동의', 'dongui', 'সম্মতি', 'consent, agreement', 'Rights', ['동의가 필요해요.', 'সম্মতি দরকার।', 'Consent is needed.']),
    vocab(U, 9, '괴롭히다', 'goeropida', 'কষ্ট দেওয়া / উত্ত্যক্ত করা', 'to bother, to harass', 'Rights', ['동료를 괴롭히면 안 돼요.', 'সহকর্মীকে উত্ত্যক্ত করা যাবে না।', 'You must not harass a colleague.']),
    vocab(U, 10, '피해', 'pihae', 'ক্ষতি / ভুক্তভোগী হওয়া', 'harm, damage', 'Rights', ['피해가 있어요.', 'ক্ষতি হয়েছে।', 'There is harm.']),
    vocab(U, 11, '센터', 'senteo', 'কেন্দ্র', 'centre', 'Places', ['상담 센터에 전화해요.', 'পরামর্শ কেন্দ্রে ফোন করি।', 'I phone the advice centre.']),
    vocab(U, 12, '비밀', 'bimil', 'গোপনীয়তা', 'secret, confidentiality', 'Rights', ['비밀이에요.', 'এটি গোপনীয়।', 'It is confidential.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Reported question: -냐고 하다', form: 'Verb or adjective stem + 냐고 해요; noun + (이)냐고 해요',
      bn: 'অন্যের প্রশ্ন জানানো: "...কি না জিজ্ঞাসা করেছে"। ক্রিয়া বা বিশেষণের মূলের পরে 냐고 해요 (괜찮다 → 괜찮냐고)। বিশেষ্যের পরে 이냐고 (ব্যঞ্জনে) / 냐고 (স্বরে)।',
      en: 'Reports a question someone asked: "asks whether ...". Add 냐고 해요 to a verb or adjective stem (괜찮다 → 괜찮냐고 해요). After a noun use 이냐고 (consonant ending) or 냐고 (vowel ending).',
      whenToUse: 'Telling someone what a colleague or manager asked.',
      examples: [
        { ko: '동료가 괜찮냐고 해요.', bn: 'সহকর্মী জিজ্ঞাসা করছে ঠিক আছি কি না।', en: 'My colleague asks whether I am all right.', kind: 'positive' },
        { ko: '팀장님이 어디 가냐고 해요.', bn: 'টিম লিডার জিজ্ঞাসা করছেন কোথায় যাচ্ছি।', en: 'The team leader asks where I am going.', kind: 'positive' },
        { ko: '센터에서 아프냐고 해요.', bn: 'কেন্দ্র জিজ্ঞাসা করছে ব্যথা করছে কি না।', en: 'The centre asks whether it hurts.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 괜찮다냐고: the stem is 괜찮, so 괜찮냐고.', 'Using -다고 for a question: a question reports with 냐고.'],
    }),
    grammar(U, 2, {
      name: 'Short spoken forms of reported speech', form: '-다고 해요 → -대요; -자고 해요 → -재요; -(으)라고 해요 → -(으)래요; -냐고 해요 → -냬요',
      bn: 'কথোপকথনে সংক্ষেপ: 다고 해요 → 대요 (힘들다고 해요 → 힘들대요), 자고 해요 → 재요 (가자고 해요 → 가재요), (으)라고 해요 → (으)래요 (쉬라고 해요 → 쉬래요), 냐고 해요 → 냬요 (괜찮냐고 해요 → 괜찮냬요)।',
      en: 'In speech the reporting verbs shorten: -다고 해요 → -대요 (힘들대요), -자고 해요 → -재요 (가재요), -(으)라고 해요 → -(으)래요 (쉬래요), -냐고 해요 → -냬요 (괜찮냬요). They mean the same as the long forms.',
      whenToUse: 'Understanding and using natural spoken Korean.',
      examples: [
        { ko: '동료가 일이 힘들대요.', bn: 'সহকর্মী বলে কাজ কঠিন।', en: 'My colleague says the work is hard.', kind: 'positive' },
        { ko: '부장님이 회식을 하재요.', bn: 'বিভাগীয় প্রধান অফিস ডিনারের প্রস্তাব দিয়েছেন।', en: 'The department head suggests a staff dinner.', kind: 'positive' },
        { ko: '팀장님이 쉬래요.', bn: 'টিম লিডার বিশ্রাম নিতে বলেছেন।', en: 'The team leader tells me to rest.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 힘들다대요: the whole 다고 해요 becomes 대요, so it is 힘들대요.', 'Using the short forms in a formal report: keep the full forms there.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Saying no', lines: [
      { speaker: 'A', ko: '불쾌감을 느꼈다면 분명하게 거절하세요.', bn: 'অস্বস্তি বোধ করলে স্পষ্টভাবে না বলুন।', en: 'If you felt uncomfortable, refuse clearly.' },
      { speaker: 'B', ko: '그리고 어디에 신고해요?', bn: 'আর কোথায় অভিযোগ জানাব?', en: 'And where do I report it?' },
      { speaker: 'A', ko: '상담 센터에 연락하세요.', bn: 'পরামর্শ কেন্দ্রে যোগাযোগ করুন।', en: 'Contact the advice centre.' },
      { speaker: 'B', ko: '비밀이에요?', bn: 'এটা কি গোপন থাকে?', en: 'Is it confidential?' },
    ] },
    { id: 'd2', title: 'What they said', lines: [
      { speaker: 'A', ko: '센터에서 뭐라고 해요?', bn: 'কেন্দ্র কী বলছে?', en: 'What does the centre say?' },
      { speaker: 'B', ko: '괜찮냬요. 상담하재요.', bn: 'জিজ্ঞাসা করছে ঠিক আছি কি না। পরামর্শ নেওয়ার কথা বলছে।', en: 'They ask whether I am all right and suggest getting advice.' },
      { speaker: 'A', ko: '피해가 있으면 신고하래요.', bn: 'ক্ষতি হলে অভিযোগ জানাতে বলছে।', en: 'They say to report it if there is harm.' },
      { speaker: 'B', ko: '네, 알겠어요.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, I understand.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '신고하다 = ?', ['অভিযোগ জানানো', 'সম্মান করা', 'অনুভব করা', 'না বলা'], 0, '신고하다 মানে "অভিযোগ জানানো"।', '신고하다 means "to report".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "consent".', ['동의', '비밀', '피해', '센터'], 0, '동의 মানে "সম্মতি"।', '동의 means "consent".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to respect".', ['거절하다', '존중하다', '괴롭히다', '상담하다'], 1, '존중하다 মানে "সম্মান করা"।', '존중하다 means "to respect".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '괜찮다 → "asks whether it is all right"', ['괜찮냐고 해요', '괜찮다냐고 해요', '괜찮자고 해요', '괜찮으라고 해요'], 0, 'প্রশ্ন: মূল + 냐고 해요।', 'A question: stem + 냐고 해요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '힘들다고 해요 → short form', ['힘들대요', '힘들재요', '힘들래요', '힘들냬요'], 0, 'সঠিক রূপ: 다고 해요 → 대요।', '다고 해요 shortens to 대요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가자고 해요 → short form', ['가재요', '간대요', '가래요', '가냬요'], 0, 'সঠিক রূপ: 자고 해요 → 재요।', '자고 해요 shortens to 재요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '쉬라고 해요 → short form', ['쉬래요', '쉰대요', '쉬재요', '쉬냬요'], 0, 'সঠিক রূপ: 라고 해요 → 래요।', '라고 해요 shortens to 래요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 센터에서 뭐라고 해요?\nB: 상담하재요.\nWhat does the centre suggest?', ['getting advice', 'leaving work', 'paying a fee', 'moving home'], 0, '상담하재요 = পরামর্শ নেওয়ার প্রস্তাব।', '상담하재요 means they suggest getting advice.'),
  ],
};
