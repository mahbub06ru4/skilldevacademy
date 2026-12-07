import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l59';
// Lesson 59: 산업 안전 Ⅰ (safety words and notices).
// The Bangla books print no grammar column for 51 to 60: our own teaching focus (-(으)ㄹ 것 in notices, -지 마십시오).
// Only plain words and warnings are taught; official sign meanings and rules must come from the official standard (not yet read).
export const l59: Lesson = {
  id: U, unit: 59,
  objectives: ['Read short warning words on notices', 'Read a notice-style instruction with -(으)ㄹ 것', 'Read a formal prohibition with -지 마십시오'],
  vocabulary: [
    vocab(U, 1, '위험', 'wiheom', 'বিপদ', 'danger', 'Warnings', ['위험이 있어요.', 'বিপদ আছে।', 'There is danger.']),
    vocab(U, 2, '경고', 'gyeonggo', 'সতর্কবার্তা', 'warning', 'Warnings', ['경고를 읽어요.', 'সতর্কবার্তা পড়ি।', 'I read the warning.']),
    vocab(U, 3, '금지', 'geumji', 'নিষেধ', 'prohibition', 'Warnings', ['여기는 흡연 금지예요.', 'এখানে ধূমপান নিষেধ।', 'Smoking is prohibited here.']),
    vocab(U, 4, '출입금지', 'churipgeumji', 'প্রবেশ নিষেধ', 'no entry', 'Warnings', ['출입금지 표지가 있어요.', 'প্রবেশ নিষেধ চিহ্ন আছে।', 'There is a no-entry sign.']),
    vocab(U, 5, '화재', 'hwajae', 'অগ্নিকাণ্ড', 'fire (accident)', 'Emergencies', ['화재가 나요.', 'আগুন লাগে।', 'A fire breaks out.']),
    vocab(U, 6, '소화기', 'sohwagi', 'অগ্নিনির্বাপক', 'fire extinguisher', 'Equipment', ['소화기가 있어요.', 'অগ্নিনির্বাপক আছে।', 'There is a fire extinguisher.']),
    vocab(U, 7, '비상구', 'bisanggu', 'জরুরি বহির্গমন পথ', 'emergency exit', 'Equipment', ['비상구가 어디예요?', 'জরুরি বহির্গমন পথ কোথায়?', 'Where is the emergency exit?']),
    vocab(U, 8, '대피하다', 'daepihada', 'নিরাপদ স্থানে সরে যাওয়া', 'to evacuate', 'Emergencies', ['빨리 대피해요.', 'দ্রুত সরে যাই।', 'I evacuate quickly.']),
    vocab(U, 9, '표지', 'pyoji', 'চিহ্ন / সাইন', 'sign', 'Warnings', ['표지를 확인해요.', 'সাইন দেখি।', 'I check the sign.']),
    vocab(U, 10, '연기', 'yeongi', 'ধোঁয়া', 'smoke', 'Emergencies', ['연기가 나요.', 'ধোঁয়া বের হয়।', 'Smoke is coming out.']),
    vocab(U, 11, '감전', 'gamjeon', 'বিদ্যুতাঘাত', 'electric shock', 'Emergencies', ['감전을 조심해요.', 'বিদ্যুতাঘাত থেকে সতর্ক থাকি।', 'I watch out for electric shock.']),
    vocab(U, 12, '주의하다', 'juuihada', 'সতর্ক থাকা', 'to take care', 'Warnings', ['항상 주의해요.', 'সবসময় সতর্ক থাকি।', 'I always take care.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Notice-style instruction: -(으)ㄹ 것', form: 'Vowel stem + ㄹ 것 / consonant stem + 을 것',
      bn: 'বিজ্ঞপ্তি ও নিয়মের সংক্ষিপ্ত নির্দেশ: "...করবেন"। স্বরে শেষ মূলের পরে ㄹ 것 (착용하다 → 착용할 것), ব্যঞ্জনে 을 것 (읽다 → 읽을 것)। নিষেধে -지 말 것। শুধু লিখিত বিজ্ঞপ্তিতে, কথায় নয়।',
      en: 'A short written instruction on notices and rules: "Do ...". Add ㄹ 것 after a vowel stem (착용하다 → 착용할 것) or 을 것 after a consonant stem (읽다 → 읽을 것). For a ban use -지 말 것. It is for writing, not for speaking to someone.',
      whenToUse: 'Reading safety notices.',
      examples: [
        { ko: '보호구를 착용할 것.', bn: 'সুরক্ষা সরঞ্জাম পরবেন।', en: 'Wear protective equipment.', kind: 'positive' },
        { ko: '표지를 읽을 것.', bn: 'চিহ্ন পড়বেন।', en: 'Read the sign.', kind: 'positive' },
        { ko: '비상구를 막지 말 것.', bn: 'জরুরি পথ আটকাবেন না।', en: 'Do not block the emergency exit.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 읽ㄹ 것: 읽 ends in a consonant, so 읽을 것.', 'Using it in conversation: it is a notice style.'],
    }),
    grammar(U, 2, {
      name: 'Formal ban: -지 마십시오', form: 'Stem + 지 마십시오',
      bn: 'আনুষ্ঠানিক নিষেধ: "দয়া করে ...করবেন না"। মূলের পরে 지 마십시오। Lesson 26-এর 지 마세요-র আনুষ্ঠানিক রূপ, ঘোষণা ও বিজ্ঞপ্তিতে।',
      en: 'A formal ban: "Please do not ...". Add 지 마십시오 to the stem. It is the formal version of -지 마세요 (Lesson 26), used in announcements and notices.',
      whenToUse: 'Announcements and posted warnings.',
      examples: [
        { ko: '여기에 들어가지 마십시오.', bn: 'এখানে ঢুকবেন না।', en: 'Please do not enter here.', kind: 'negative' },
        { ko: '비상구를 막지 마십시오.', bn: 'জরুরি বহির্গমন পথ আটকাবেন না।', en: 'Please do not block the emergency exit.', kind: 'negative' },
        { ko: '소화기를 만지지 마십시오.', bn: 'অগ্নিনির্বাপক ছোঁবেন না।', en: 'Please do not touch the extinguisher.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 들어가 마십시오: it needs 지: 들어가지 마십시오.', 'Using it with friends: it is very formal.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A notice', lines: [
      { speaker: 'A', ko: '이 표지가 무슨 뜻이에요?', bn: 'এই সাইনের মানে কী?', en: 'What does this sign mean?' },
      { speaker: 'B', ko: '출입금지예요. 들어가지 마십시오.', bn: 'প্রবেশ নিষেধ। ঢুকবেন না।', en: 'No entry. Please do not enter.' },
      { speaker: 'A', ko: '위험해요?', bn: 'বিপজ্জনক?', en: 'Is it dangerous?' },
      { speaker: 'B', ko: '네, 주의하세요.', bn: 'হ্যাঁ, সতর্ক থাকুন।', en: 'Yes, take care.' },
    ] },
    { id: 'd2', title: 'Fire safety', lines: [
      { speaker: 'A', ko: '소화기가 어디 있어요?', bn: 'অগ্নিনির্বাপক কোথায়?', en: 'Where is the fire extinguisher?' },
      { speaker: 'B', ko: '비상구 옆에 있어요.', bn: 'জরুরি পথের পাশে আছে।', en: 'It is next to the emergency exit.' },
      { speaker: 'A', ko: '화재가 나면 어떻게 해요?', bn: 'আগুন লাগলে কী করব?', en: 'What do I do if a fire breaks out?' },
      { speaker: 'B', ko: '빨리 대피하세요.', bn: 'দ্রুত নিরাপদ স্থানে সরে যান।', en: 'Evacuate quickly.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '화재 = ?', ['অগ্নিকাণ্ড', 'ধোঁয়া', 'বিপদ', 'নিষেধ'], 0, '화재 মানে "অগ্নিকাণ্ড"; 연기 মানে "ধোঁয়া"।', '화재 is "fire"; 연기 is "smoke".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "emergency exit".', ['비상구', '소화기', '표지', '경고'], 0, '비상구 মানে "জরুরি বহির্গমন পথ"।', '비상구 means "emergency exit".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "no entry".', ['출입금지', '대피', '감전', '위험'], 0, '출입금지 মানে "প্রবেশ নিষেধ"।', '출입금지 means "no entry".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '착용하다 → notice: "Wear it."', ['착용할 것', '착용하을 것', '착용한 것', '착용하는 것'], 0, '하 স্বরে শেষ, তাই ㄹ 것।', '하 ends in a vowel, so ㄹ 것.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '읽다 → notice: "Read it."', ['읽을 것', '읽ㄹ 것', '읽는 것', '읽은 것'], 0, '읽 ব্যঞ্জনে শেষ, তাই 을 것।', '읽 ends in a consonant, so 을 것.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '들어가다 → "Please do not enter." (formal)', ['들어가지 마십시오', '들어가 마십시오', '들어가지 마세요 십시오', '안 들어가십시오 마'], 0, '지 마십시오 সরাসরি মূলের পরে।', '지 마십시오 follows the stem directly.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which is a written notice style?', ['보호구를 착용할 것.', '보호구를 착용해요.', '보호구를 착용할까요?', '보호구를 착용하고 있어요.'], 0, '-(으)ㄹ 것 লিখিত বিজ্ঞপ্তির ধরন।', '-(으)ㄹ 것 is the written notice style.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 소화기가 어디 있어요?\nB: 비상구 옆에 있어요.\nWhere is the extinguisher?', ['next to the emergency exit', 'in the office', 'on the roof', 'at the bank'], 0, '비상구 옆 = জরুরি পথের পাশে।', '비상구 옆 means next to the emergency exit.'),
  ],
};
