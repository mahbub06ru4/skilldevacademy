import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l12';
// Lesson 12: 병원 옆에 약국이 있어요 (position and finding the way; grammar: -(으)세요, (으)로).
export const l12: Lesson = {
  id: U, unit: 12,
  objectives: ['Say where a place is relative to another', 'Give and follow simple directions', 'Use -(으)세요 and (으)로'],
  vocabulary: [
    vocab(U, 1, '병원', 'byeongwon', 'হাসপাতাল', 'hospital', 'Places', ['병원 옆에 약국이 있어요.', 'হাসপাতালের পাশে ফার্মেসি আছে।', 'There is a pharmacy next to the hospital.']),
    vocab(U, 2, '약국', 'yakguk', 'ফার্মেসি', 'pharmacy', 'Places', ['약국이 어디에 있어요?', 'ফার্মেসি কোথায়?', 'Where is the pharmacy?']),
    vocab(U, 3, '은행', 'eunhaeng', 'ব্যাংক', 'bank', 'Places', ['은행이 약국 앞에 있어요.', 'ব্যাংক ফার্মেসির সামনে আছে।', 'The bank is in front of the pharmacy.']),
    vocab(U, 4, '앞', 'ap', 'সামনে', 'front', 'Position', ['은행 앞에 있어요.', 'ব্যাংকের সামনে আছে।', 'It is in front of the bank.']),
    vocab(U, 5, '뒤', 'dwi', 'পেছনে', 'back, behind', 'Position', ['약국 뒤에 있어요.', 'ফার্মেসির পেছনে আছে।', 'It is behind the pharmacy.']),
    vocab(U, 6, '옆', 'yeop', 'পাশে', 'beside', 'Position', ['병원 옆에 있어요.', 'হাসপাতালের পাশে আছে।', 'It is next to the hospital.']),
    vocab(U, 7, '오른쪽', 'oreunjjok', 'ডান দিক', 'right side', 'Direction', ['오른쪽으로 가세요.', 'ডান দিকে যান।', 'Go to the right.']),
    vocab(U, 8, '왼쪽', 'oenjjok', 'বাম দিক', 'left side', 'Direction', ['왼쪽으로 가세요.', 'বাম দিকে যান।', 'Go to the left.']),
    vocab(U, 9, '똑바로', 'ttokbaro', 'সোজা', 'straight', 'Direction', ['똑바로 가세요.', 'সোজা যান।', 'Go straight.']),
    vocab(U, 10, '길', 'gil', 'রাস্তা', 'road, way', 'Direction', ['길이 어디예요?', 'রাস্তা কোথায়?', 'Where is the road?']),
    vocab(U, 11, '가다', 'gada', 'যাওয়া', 'to go', 'Movement', ['똑바로 가세요.', 'সোজা যান।', 'Go straight.']),
    vocab(U, 12, '오다', 'oda', 'আসা', 'to come', 'Movement', ['여기로 오세요.', 'এখানে আসুন।', 'Please come here.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Polite request or instruction: -(으)세요', form: 'Verb stem + 세요 (after a vowel) / 으세요 (after a consonant)',
      bn: 'ভদ্রভাবে অনুরোধ বা নির্দেশ দিতে ব্যবহৃত হয়: "...ন"। স্বরে শেষ মূলের পরে 세요 (가세요, 오세요), ব্যঞ্জনে শেষ মূলের পরে 으세요 (읽으세요)।',
      en: 'A polite request or instruction, like "please go". Use 세요 after a stem ending in a vowel and 으세요 after a stem ending in a consonant.',
      whenToUse: 'Giving directions, and telling or asking someone to do something respectfully.',
      examples: [
        { ko: '똑바로 가세요.', bn: 'সোজা যান।', en: 'Go straight.', kind: 'positive' },
        { ko: '여기로 오세요.', bn: 'এখানে আসুন।', en: 'Please come here.', kind: 'positive' },
        { ko: '책을 읽으세요.', bn: 'বইটা পড়ুন।', en: 'Please read the book.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 읽세요: 읽 ends in a consonant, so use 으세요: 읽으세요.', 'Using 세요 about yourself: it is for the other person.'],
    }),
    grammar(U, 2, {
      name: 'Direction or means: (으)로', form: 'Noun + 로 (after a vowel or ㄹ) / 으로 (after a consonant)',
      bn: 'কোন দিকে যাচ্ছেন বোঝায়: "-র দিকে / -এ"। স্বরে বা ㄹ-তে শেষ হলে 로, অন্য ব্যঞ্জনে শেষ হলে 으로।',
      en: 'Shows the direction you are going: 오른쪽으로, "to the right". Use 로 after a vowel or ㄹ, and 으로 after any other consonant.',
      whenToUse: 'After a direction word or a place you go toward.',
      examples: [
        { ko: '오른쪽으로 가세요.', bn: 'ডান দিকে যান।', en: 'Go to the right.', kind: 'positive' },
        { ko: '왼쪽으로 가세요.', bn: 'বাম দিকে যান।', en: 'Go to the left.', kind: 'positive' },
        { ko: '여기로 오세요.', bn: 'এখানে আসুন।', en: 'Please come here.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 오른쪽로: 쪽 ends in a consonant (ㄱ), so use 으로: 오른쪽으로.', 'Position (옆에 있어요) uses 에; direction of movement (오른쪽으로 가세요) uses (으)로.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Where is the pharmacy?', lines: [
      { speaker: 'A', ko: '약국이 어디에 있어요?', bn: 'ফার্মেসি কোথায়?', en: 'Where is the pharmacy?' },
      { speaker: 'B', ko: '병원 옆에 있어요.', bn: 'হাসপাতালের পাশে।', en: 'It is next to the hospital.' },
      { speaker: 'A', ko: '병원이 어디예요?', bn: 'হাসপাতাল কোথায়?', en: 'Where is the hospital?' },
      { speaker: 'B', ko: '똑바로 가세요. 은행 앞에 있어요.', bn: 'সোজা যান। ব্যাংকের সামনে।', en: 'Go straight. It is in front of the bank.' },
    ] },
    { id: 'd2', title: 'Turn right', lines: [
      { speaker: 'A', ko: '은행이 어디예요?', bn: 'ব্যাংক কোথায়?', en: 'Where is the bank?' },
      { speaker: 'B', ko: '오른쪽으로 가세요.', bn: 'ডান দিকে যান।', en: 'Go to the right.' },
      { speaker: 'A', ko: '약국 뒤에 있어요?', bn: 'ফার্মেসির পেছনে?', en: 'Is it behind the pharmacy?' },
      { speaker: 'B', ko: '네, 약국 뒤에 있어요.', bn: 'হ্যাঁ, ফার্মেসির পেছনে।', en: 'Yes, behind the pharmacy.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '옆 = ?', ['পাশে', 'সামনে', 'পেছনে', 'ভেতরে'], 0, '옆 মানে "পাশে"।', '옆 means "beside".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "bank".', ['병원', '약국', '은행', '길'], 2, '은행 মানে "ব্যাংক"।', '은행 means "bank".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "left side".', ['오른쪽', '왼쪽', '똑바로', '앞'], 1, '왼쪽 মানে "বাম দিক"; 오른쪽 ডান।', '왼쪽 is left; 오른쪽 is right.'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '가다 → "Please go."', ['가세요', '가으세요', '가아요', '가어세요'], 0, '가 স্বরে শেষ, তাই 세요।', '가 ends in a vowel, so use 세요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '읽다 → "Please read."', ['읽세요', '읽으세요', '읽아세요', '읽요'], 1, '읽 ব্যঞ্জনে শেষ, তাই 으세요।', '읽 ends in a consonant, so use 으세요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '오른쪽( ) 가세요.', ['로', '으로', '를', '에서'], 1, '쪽 ব্যঞ্জনে শেষ, তাই 으로।', '쪽 ends in a consonant, so use 으로.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '여기( ) 오세요.', ['로', '으로', '를', '가'], 0, '여기 স্বরে শেষ, তাই 로।', '여기 ends in a vowel, so use 로.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 약국이 어디에 있어요?\nB: 병원 옆에 있어요.\nWhere is the pharmacy?', ['next to the hospital', 'in front of the bank', 'behind the hospital', 'to the left'], 0, '병원 옆에 = হাসপাতালের পাশে।', '병원 옆에 means next to the hospital.'),
  ],
};
