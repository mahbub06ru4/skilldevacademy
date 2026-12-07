import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l27';
// Lesson 27: 어디가 아프십니까? (at the hospital; grammar: -(으)면, -ㅂ/습니까, -ㅂ/습니다).
// 아파요 is shown as a fixed form; the ㅡ-irregular rule is taught later.
export const l27: Lesson = {
  id: U, unit: 27,
  objectives: ['Tell a doctor where it hurts', 'Say "if" with -(으)면', 'Use the formal endings -ㅂ/습니다 and -ㅂ/습니까'],
  vocabulary: [
    vocab(U, 1, '의사', 'uisa', 'ডাক্তার', 'doctor', 'Hospital', ['의사를 만납니다.', 'ডাক্তারের সাথে দেখা করি।', 'I see the doctor.']),
    vocab(U, 2, '간호사', 'ganhosa', 'নার্স', 'nurse', 'Hospital', ['간호사가 있습니다.', 'নার্স আছেন।', 'There is a nurse.']),
    vocab(U, 3, '환자', 'hwanja', 'রোগী', 'patient', 'Hospital', ['환자가 많습니다.', 'রোগী অনেক।', 'There are many patients.']),
    vocab(U, 4, '머리', 'meori', 'মাথা', 'head', 'Body', ['머리가 아파요.', 'মাথা ব্যথা করছে।', 'My head hurts.']),
    vocab(U, 5, '배', 'bae', 'পেট', 'stomach', 'Body', ['배가 아파요.', 'পেট ব্যথা করছে।', 'My stomach hurts.']),
    vocab(U, 6, '목', 'mok', 'গলা', 'throat, neck', 'Body', ['목이 아파요.', 'গলা ব্যথা করছে।', 'My throat hurts.']),
    vocab(U, 7, '다리', 'dari', 'পা', 'leg', 'Body', ['다리가 아파요.', 'পা ব্যথা করছে।', 'My leg hurts.']),
    vocab(U, 8, '아프다', 'apeuda', 'ব্যথা করা / অসুস্থ হওয়া', 'to hurt, to be sick', 'States', ['어디가 아프십니까?', 'কোথায় ব্যথা করছে?', 'Where does it hurt?']),
    vocab(U, 9, '기침', 'gichim', 'কাশি', 'cough', 'Health', ['기침을 합니다.', 'কাশি হচ্ছে।', 'I am coughing.']),
    vocab(U, 10, '진료', 'jillyo', 'চিকিৎসা / পরীক্ষা', 'medical examination', 'Hospital', ['진료를 받습니다.', 'চিকিৎসা নিই।', 'I receive treatment.']),
    vocab(U, 11, '주사', 'jusa', 'ইনজেকশন', 'injection', 'Hospital', ['주사를 맞습니다.', 'ইনজেকশন নিই।', 'I get an injection.']),
    vocab(U, 12, '검사', 'geomsa', 'পরীক্ষা (টেস্ট)', 'test, check-up', 'Hospital', ['검사를 합니다.', 'পরীক্ষা করি।', 'I take a test.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'If: -(으)면', form: 'Vowel stem + 면 / consonant stem + 으면',
      bn: 'শর্ত: "যদি ...হয়"। স্বরে শেষ মূলের পরে 면 (아프다 → 아프면), ব্যঞ্জনে 으면 (먹다 → 먹으면)। পরে অনুরোধ বা পরামর্শ বসতে পারে।',
      en: 'States a condition: "if". After a vowel stem add 면 (아프다 → 아프면); after a consonant stem add 으면 (먹다 → 먹으면). The part after it can be a request or advice.',
      whenToUse: 'Giving medical advice or rules: "If it hurts, come back".',
      examples: [
        { ko: '많이 아프면 병원에 가세요.', bn: 'বেশি ব্যথা হলে হাসপাতালে যান।', en: 'If it hurts a lot, go to the hospital.', kind: 'positive' },
        { ko: '열이 있으면 쉬세요.', bn: 'জ্বর থাকলে বিশ্রাম নিন।', en: 'If you have a fever, rest.', kind: 'positive' },
        { ko: '시간이 있으면 같이 가요.', bn: 'সময় থাকলে একসাথে যাই।', en: 'If you have time, let us go together.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 있면: 있 ends in a consonant, so 있으면.', 'Confusing it with 때: 면 is "if", 때 is "when".'],
    }),
    grammar(U, 2, {
      name: 'Formal endings: -ㅂ/습니다, -ㅂ/습니까', form: 'Vowel stem + ㅂ니다/ㅂ니까; consonant stem + 습니다/습니까',
      bn: 'আনুষ্ঠানিক শেষ: স্বরে শেষ মূলের পরে ㅂ니다 (가다 → 갑니다, 하다 → 합니다), ব্যঞ্জনে 습니다 (먹다 → 먹습니다)। প্রশ্নে ㅂ니까/습니까। সম্মান যোগ করলে 십니다/십니까 (아프시다 → 아프십니까)।',
      en: 'The formal verb endings used in hospitals, offices and announcements. After a vowel stem add ㅂ니다 (가다 → 갑니다; 하다 → 합니다); after a consonant stem add 습니다 (먹다 → 먹습니다). For questions use ㅂ니까/습니까. With the honorific -(으)시- it becomes 십니다/십니까 (아프십니까).',
      whenToUse: 'Formal speech with doctors, bosses and in public.',
      examples: [
        { ko: '저는 병원에 갑니다.', bn: 'আমি হাসপাতালে যাই।', en: 'I go to the hospital.', kind: 'positive' },
        { ko: '약을 먹습니다.', bn: 'ওষুধ খাই।', en: 'I take medicine.', kind: 'positive' },
        { ko: '어디가 아프십니까?', bn: 'কোথায় ব্যথা করছে?', en: 'Where does it hurt?', kind: 'question' },
      ],
      commonMistakes: ['Writing 먹ㅂ니다: 먹 ends in a consonant, so 먹습니다.', 'Writing 가습니다: 가 ends in a vowel, so 갑니다.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the doctor', lines: [
      { speaker: 'A', ko: '어디가 아프십니까?', bn: 'কোথায় ব্যথা করছে?', en: 'Where does it hurt?' },
      { speaker: 'B', ko: '머리가 아파요. 열도 있어요.', bn: 'মাথা ব্যথা করছে। জ্বরও আছে।', en: 'My head hurts. I also have a fever.' },
      { speaker: 'A', ko: '검사를 합니다.', bn: 'পরীক্ষা করব।', en: 'We will do a test.' },
      { speaker: 'B', ko: '네, 알겠습니다.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, I understand.' },
    ] },
    { id: 'd2', title: 'Advice', lines: [
      { speaker: 'A', ko: '목이 아프고 기침을 합니다.', bn: 'গলা ব্যথা আর কাশি হচ্ছে।', en: 'My throat hurts and I have a cough.' },
      { speaker: 'B', ko: '약을 먹습니다. 많이 아프면 다시 오세요.', bn: 'ওষুধ খান। বেশি ব্যথা হলে আবার আসুন।', en: 'Take the medicine. If it hurts a lot, come back.' },
      { speaker: 'A', ko: '주사도 맞습니까?', bn: 'ইনজেকশনও নিতে হবে?', en: 'Do I need an injection too?' },
      { speaker: 'B', ko: '아니요, 괜찮아요.', bn: 'না, ঠিক আছে।', en: 'No, it is fine.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '의사 = ?', ['ডাক্তার', 'নার্স', 'রোগী', 'ওষুধ'], 0, '의사 মানে "ডাক্তার"; 간호사 মানে "নার্স"।', '의사 is "doctor"; 간호사 is "nurse".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "stomach".', ['머리', '배', '목', '다리'], 1, '배 মানে "পেট"।', '배 means "stomach".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "injection".', ['검사', '진료', '주사', '기침'], 2, '주사 মানে "ইনজেকশন"।', '주사 means "injection".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '있다 → "if there is"', ['있으면', '있면', '있는면', '있어면'], 0, '있 ব্যঞ্জনে শেষ, তাই 으면।', '있 ends in a consonant, so 으면.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '가다 → "I go." (formal)', ['갑니다', '가습니다', '간습니다', '가ㅂ니까'], 0, '가 স্বরে শেষ, তাই ㅂ니다: 갑니다।', '가 ends in a vowel, so ㅂ니다: 갑니다.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '먹다 → "I eat." (formal)', ['먹습니다', '먹ㅂ니다', '먹읍니다', '먹는니다'], 0, '먹 ব্যঞ্জনে শেষ, তাই 습니다।', '먹 ends in a consonant, so 습니다.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '하다 → "Do you do?" (formal question)', ['합니까', '하습니까', '합니다까', '한니까'], 0, '하 স্বরে শেষ, তাই ㅂ니까: 합니까।', '하 ends in a vowel, so ㅂ니까: 합니까.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 어디가 아프십니까?\nB: 머리가 아파요.\nWhere does B hurt?', ['head', 'stomach', 'leg', 'throat'], 0, '머리 = মাথা।', '머리 means "head".'),
  ],
};
