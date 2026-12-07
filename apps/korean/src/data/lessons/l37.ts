import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l37';
// Lesson 37: 출입문을 꼭 닫읍시다 (office and site rules; grammar: -(으)ㅂ시다, -는 동안).
export const l37: Lesson = {
  id: U, unit: 37,
  objectives: ['Read and say simple workplace rules', 'Suggest "let us ..." with -(으)ㅂ시다', 'Say "while" with -는 동안'],
  vocabulary: [
    vocab(U, 1, '출입문', 'churimmun', 'প্রবেশদ্বার', 'entrance door', 'Workplace', ['출입문을 열어요.', 'প্রবেশদ্বার খুলি।', 'I open the entrance door.']),
    vocab(U, 2, '꼭', 'kkok', 'অবশ্যই', 'without fail, surely', 'Adverbs', ['꼭 닫으세요.', 'অবশ্যই বন্ধ করুন।', 'Be sure to close it.']),
    vocab(U, 3, '닫다', 'datda', 'বন্ধ করা', 'to close', 'Verbs', ['출입문을 닫아요.', 'প্রবেশদ্বার বন্ধ করি।', 'I close the entrance door.']),
    vocab(U, 4, '열다', 'yeolda', 'খোলা', 'to open', 'Verbs', ['창문을 열어요.', 'জানালা খুলি।', 'I open the window.']),
    vocab(U, 5, '불', 'bul', 'আলো / আগুন', 'light, fire', 'Workplace', ['불을 켜요.', 'আলো জ্বালাই।', 'I turn on the light.']),
    vocab(U, 6, '끄다', 'kkeuda', 'নিভানো', 'to turn off', 'Verbs', ['불을 끄고 퇴근해요.', 'আলো নিভিয়ে অফিস থেকে যাই।', 'I turn off the lights and leave work.']),
    vocab(U, 7, '켜다', 'kyeoda', 'জ্বালানো / চালু করা', 'to turn on', 'Verbs', ['불을 켜고 일해요.', 'আলো জ্বালিয়ে কাজ করি।', 'I turn on the light and work.']),
    vocab(U, 8, '전기', 'jeongi', 'বিদ্যুৎ', 'electricity', 'Workplace', ['전기가 있어요.', 'বিদ্যুৎ আছে।', 'There is electricity.']),
    vocab(U, 9, '창문', 'changmun', 'জানালা', 'window', 'Workplace', ['창문이 커요.', 'জানালা বড়।', 'The window is big.']),
    vocab(U, 10, '잠그다', 'jamgeuda', 'তালা দেওয়া', 'to lock', 'Verbs', ['문을 잠그고 가요.', 'দরজা তালা দিয়ে যাই।', 'I lock the door and go.']),
    vocab(U, 11, '퇴근하다', 'toegeunhada', 'কাজ শেষে বাড়ি ফেরা', 'to leave work', 'Workplace', ['여섯 시에 퇴근해요.', 'ছয়টায় কাজ শেষ করি।', 'I leave work at six.']),
    vocab(U, 12, '확인하다', 'hwaginhada', 'যাচাই করা', 'to check, to confirm', 'Workplace', ['불을 확인해요.', 'আলো দেখে নিই।', 'I check the lights.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Let us: -(으)ㅂ시다', form: 'Vowel stem + ㅂ시다 / consonant stem + 읍시다',
      bn: 'একসাথে করার প্রস্তাব: "...করি / ...চলুন"। স্বরে শেষ মূলের পরে ㅂ시다 (가다 → 갑시다), ব্যঞ্জনে 읍시다 (닫다 → 닫읍시다)। ঘোষণা ও সমান বা নিচের পদে প্রস্তাবে ব্যবহার হয়; বড়দের প্রতি ব্যবহার করা উচিত নয়।',
      en: 'Proposes doing something together: "Let us ...". After a vowel stem add ㅂ시다 (가다 → 갑시다); after a consonant stem add 읍시다 (닫다 → 닫읍시다). It is common in notices and group calls; do not use it to a superior.',
      whenToUse: 'Workplace slogans and group reminders.',
      examples: [
        { ko: '출입문을 꼭 닫읍시다.', bn: 'প্রবেশদ্বার অবশ্যই বন্ধ করি।', en: 'Let us be sure to close the entrance door.', kind: 'positive' },
        { ko: '불을 끄고 퇴근합시다.', bn: 'আলো নিভিয়ে বাড়ি ফিরি।', en: 'Let us turn off the lights and leave.', kind: 'positive' },
        { ko: '같이 확인합시다.', bn: 'একসাথে দেখি।', en: 'Let us check together.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 닫ㅂ시다: 닫 ends in a consonant, so 닫읍시다.', 'Using it with your boss: it is not polite upward.'],
    }),
    grammar(U, 2, {
      name: 'While: -는 동안', form: 'Verb stem + 는 동안; noun + 동안',
      bn: 'কোনো কাজ চলাকালীন সময়: "...করার সময়ে"। ক্রিয়ার মূলের পরে 는 동안, বিশেষ্যের পরে শুধু 동안 (점심시간 동안)।',
      en: 'Means "during the time that ...". Add 는 동안 to a verb stem; after a noun use 동안 (점심시간 동안).',
      whenToUse: 'Saying what to do or not do while something is happening.',
      examples: [
        { ko: '일하는 동안 장갑을 끼세요.', bn: 'কাজ করার সময় গ্লাভস পরুন।', en: 'Wear gloves while you work.', kind: 'positive' },
        { ko: '기계가 작동하는 동안 기다려요.', bn: 'যন্ত্র চলার সময় অপেক্ষা করি।', en: 'I wait while the machine runs.', kind: 'positive' },
        { ko: '점심시간 동안 쉬어요.', bn: 'দুপুরের বিরতিতে বিশ্রাম নিই।', en: 'I rest during the lunch break.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 일한 동안 for "while working": use 일하는 동안.', 'Using 는 동안 after a noun: say 점심시간 동안.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'End of the day', lines: [
      { speaker: 'A', ko: '퇴근하기 전에 불을 끕시다.', bn: 'যাওয়ার আগে আলো নিভাই।', en: 'Let us turn off the lights before leaving.' },
      { speaker: 'B', ko: '네, 창문도 확인합시다.', bn: 'হ্যাঁ, জানালাও দেখি।', en: 'Yes, let us check the windows too.' },
      { speaker: 'A', ko: '출입문을 꼭 닫읍시다.', bn: 'প্রবেশদ্বার অবশ্যই বন্ধ করি।', en: 'Let us be sure to close the entrance door.' },
      { speaker: 'B', ko: '잠그고 가요.', bn: 'তালা দিয়ে যাই।', en: 'Let us lock it and go.' },
    ] },
    { id: 'd2', title: 'During work', lines: [
      { speaker: 'A', ko: '일하는 동안 휴대폰을 보지 마세요.', bn: 'কাজের সময় ফোন দেখবেন না।', en: 'Do not look at your phone while you work.' },
      { speaker: 'B', ko: '네, 알겠어요.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, I understand.' },
      { speaker: 'A', ko: '점심시간 동안은 괜찮아요.', bn: 'দুপুরের বিরতিতে সমস্যা নেই।', en: 'During the lunch break it is fine.' },
      { speaker: 'B', ko: '감사합니다.', bn: 'ধন্যবাদ।', en: 'Thank you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '출입문 = ?', ['প্রবেশদ্বার', 'জানালা', 'আলো', 'বিদ্যুৎ'], 0, '출입문 মানে "প্রবেশদ্বার"; 창문 মানে "জানালা"।', '출입문 is "entrance door"; 창문 is "window".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to turn off".', ['켜다', '끄다', '열다', '닫다'], 1, '끄다 মানে "নিভানো"; 켜다 জ্বালানো।', '끄다 is "turn off"; 켜다 is "turn on".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to leave work".', ['확인하다', '잠그다', '퇴근하다', '꼭'], 2, '퇴근하다 মানে "কাজ শেষে বাড়ি ফেরা"।', '퇴근하다 means "to leave work".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '닫다 → "Let us close."', ['닫읍시다', '닫ㅂ시다', '닫는시다', '닫아시다'], 0, '닫 ব্যঞ্জনে শেষ, তাই 읍시다।', '닫 ends in a consonant, so 읍시다.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '가다 → "Let us go."', ['갑시다', '가읍시다', '간시다', '가ㅂ니다'], 0, '가 স্বরে শেষ, তাই ㅂ시다: 갑시다।', '가 ends in a vowel, so ㅂ시다: 갑시다.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '일하다 → "while working"', ['일하는 동안', '일한 동안', '일할 동안', '일하고 동안'], 0, '"চলাকালে" = মূল + 는 동안।', '"While" = stem + 는 동안.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '점심시간 → "during the lunch break"', ['점심시간 동안', '점심시간는 동안', '점심시간 중에 동안', '점심시간이 동안'], 0, 'বিশেষ্যের পরে শুধু 동안।', 'After a noun, just 동안.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 퇴근하기 전에 불을 끕시다.\nB: 네, 창문도 확인합시다.\nWhat will they do before leaving?', ['turn off lights and check windows', 'open the door', 'start a meeting', 'order food'], 0, 'সঠিক রূপ: 불을 끄고 창문을 확인।', 'They turn off the lights and check the windows.'),
  ],
};
