import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l17';
// Lesson 17: 휴가 때 제주도에 다녀올 거예요 (holiday plans; grammar: -아/어 보다, -(으)ㄹ 거예요).
export const l17: Lesson = {
  id: U, unit: 17,
  objectives: ['Talk about holiday plans', 'Say what you will do with -(으)ㄹ 거예요', 'Say "try doing" with -아/어 보다'],
  vocabulary: [
    vocab(U, 1, '휴가', 'hyuga', 'ছুটি', 'holiday, leave', 'Travel', ['휴가 때 여행을 가요.', 'ছুটিতে ভ্রমণে যাই।', 'I go travelling on holiday.']),
    vocab(U, 2, '제주도', 'jejudo', 'জেজু দ্বীপ', 'Jeju Island', 'Places', ['제주도에 가요.', 'জেজু দ্বীপে যাই।', 'I go to Jeju Island.']),
    vocab(U, 3, '여행', 'yeohaeng', 'ভ্রমণ', 'trip, travel', 'Travel', ['여행을 가요.', 'ভ্রমণে যাই।', 'I go on a trip.']),
    vocab(U, 4, '바다', 'bada', 'সমুদ্র', 'sea', 'Places', ['바다에 가요.', 'সমুদ্রে যাই।', 'I go to the sea.']),
    vocab(U, 5, '사진', 'sajin', 'ছবি', 'photo', 'Travel', ['사진을 찍어요.', 'ছবি তুলি।', 'I take photos.']),
    vocab(U, 6, '비행기', 'bihaenggi', 'বিমান', 'airplane', 'Transport', ['비행기를 타요.', 'বিমানে চড়ি।', 'I take the plane.']),
    vocab(U, 7, '표', 'pyo', 'টিকিট', 'ticket', 'Travel', ['표를 사요.', 'টিকিট কিনি।', 'I buy a ticket.']),
    vocab(U, 8, '찍다', 'jjikda', 'তোলা (ছবি)', 'to take (a photo)', 'Verbs', ['사진을 찍어요.', 'ছবি তুলি।', 'I take photos.']),
    vocab(U, 9, '예약하다', 'yeyakhada', 'বুক করা', 'to reserve, to book', 'Travel', ['표를 예약해요.', 'টিকিট বুক করি।', 'I book the ticket.']),
    vocab(U, 10, '구경하다', 'gugyeonghada', 'ঘুরে দেখা', 'to look around, to sightsee', 'Travel', ['제주도를 구경해요.', 'জেজু দ্বীপ ঘুরে দেখি।', 'I look around Jeju Island.']),
    vocab(U, 11, '타다', 'tada', 'চড়া', 'to ride, to take (transport)', 'Verbs', ['비행기를 타요.', 'বিমানে চড়ি।', 'I take the plane.']),
    vocab(U, 12, '다녀오다', 'danyeooda', 'ঘুরে আসা', 'to go and come back', 'Verbs', ['제주도에 다녀오고 싶어요.', 'জেজু দ্বীপ ঘুরে আসতে চাই।', 'I want to go to Jeju Island and come back.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Trying: -아/어 보다', form: 'Stem + 아 보다 (last vowel ㅏ or ㅗ) / 어 보다 (other); 하다 → 해 보다',
      bn: '"করে দেখা": ㅏ বা ㅗ হলে 아 보다 (가다 → 가 봐요), অন্যথায় 어 보다 (먹다 → 먹어 봐요), 하다 → 해 봐요।',
      en: 'Means "try doing". Use 아 보다 after ㅏ or ㅗ (가다 → 가 봐요), otherwise 어 보다 (먹다 → 먹어 봐요); 하다 gives 해 봐요.',
      whenToUse: 'Suggesting or describing trying something for the first time.',
      examples: [
        { ko: '제주도에 가 봐요.', bn: 'জেজু দ্বীপে গিয়ে দেখি।', en: 'Let us try going to Jeju Island.', kind: 'positive' },
        { ko: '비빔밥을 먹어 봐요.', bn: 'বিবিমবাপ খেয়ে দেখুন।', en: 'Try the bibimbap.', kind: 'positive' },
        { ko: '한국어로 말해 봐요.', bn: 'কোরিয়ান ভাষায় বলে দেখুন।', en: 'Try speaking in Korean.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹아 봐요: 먹 has the vowel ㅓ, so 어 보다.', 'Writing 하어 봐요: 하다 becomes 해 봐요.'],
    }),
    grammar(U, 2, {
      name: 'Future: -(으)ㄹ 거예요', form: 'Vowel stem + ㄹ 거예요 / consonant stem + 을 거예요',
      bn: 'ভবিষ্যৎ পরিকল্পনা: "...ব"। স্বরে শেষ মূলের পরে ㄹ 거예요 (가다 → 갈 거예요), ব্যঞ্জনে 을 거예요 (먹다 → 먹을 거예요), 하다 → 할 거예요।',
      en: 'States a future plan: "will". After a vowel stem add ㄹ 거예요 (가다 → 갈 거예요); after a consonant stem add 을 거예요 (먹다 → 먹을 거예요); 하다 gives 할 거예요.',
      whenToUse: 'Saying what you plan to do next week or on holiday.',
      examples: [
        { ko: '휴가 때 제주도에 갈 거예요.', bn: 'ছুটিতে জেজু দ্বীপে যাব।', en: 'I will go to Jeju Island on holiday.', kind: 'positive' },
        { ko: '바다에서 사진을 찍을 거예요.', bn: 'সমুদ্রে ছবি তুলব।', en: 'I will take photos at the sea.', kind: 'positive' },
        { ko: '내일 표를 예약할 거예요.', bn: 'আগামীকাল টিকিট বুক করব।', en: 'I will book the ticket tomorrow.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹ㄹ 거예요: a consonant stem needs 을 거예요.', 'Dropping 거: 갈예요 is wrong; it is 갈 거예요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Holiday plan', lines: [
      { speaker: 'A', ko: '휴가 때 뭐 할 거예요?', bn: 'ছুটিতে কী করবেন?', en: 'What will you do on holiday?' },
      { speaker: 'B', ko: '제주도에 다녀올 거예요.', bn: 'জেজু দ্বীপ ঘুরে আসব।', en: 'I will go to Jeju Island and come back.' },
      { speaker: 'A', ko: '비행기 표를 예약했어요?', bn: 'বিমানের টিকিট বুক করেছেন?', en: 'Did you book a plane ticket?' },
      { speaker: 'B', ko: '아니요, 내일 예약할 거예요.', bn: 'না, আগামীকাল বুক করব।', en: 'No, I will book it tomorrow.' },
    ] },
    { id: 'd2', title: 'Trying things', lines: [
      { speaker: 'A', ko: '제주도에서 뭐 할 거예요?', bn: 'জেজুতে কী করবেন?', en: 'What will you do on Jeju?' },
      { speaker: 'B', ko: '바다에서 사진을 찍을 거예요.', bn: 'সমুদ্রে ছবি তুলব।', en: 'I will take photos at the sea.' },
      { speaker: 'A', ko: '비빔밥도 먹어 봐요.', bn: 'বিবিমবাপও খেয়ে দেখুন।', en: 'Try the bibimbap too.' },
      { speaker: 'B', ko: '네, 먹어 볼게요.', bn: 'হ্যাঁ, খেয়ে দেখব।', en: 'Yes, I will try it.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '휴가 = ?', ['ছুটি', 'টিকিট', 'সমুদ্র', 'ছবি'], 0, '휴가 মানে "ছুটি"।', '휴가 means "holiday, leave".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "airplane".', ['바다', '표', '비행기', '사진'], 2, '비행기 মানে "বিমান"।', '비행기 means "airplane".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to reserve".', ['예약하다', '구경하다', '타다', '찍다'], 0, '예약하다 মানে "বুক করা"।', '예약하다 means "to reserve".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '가다 → "try going"', ['가 봐요', '가어 봐요', '가아 봐요', '갈 봐요'], 0, '가 + 아 সংকুচিত হয়ে 가 봐요।', '가 plus 아 contracts to 가 봐요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "try eating"', ['먹어 봐요', '먹아 봐요', '먹 봐요', '먹을 봐요'], 0, '먹-এর স্বর ㅓ, তাই 어 보다।', '먹 has the vowel ㅓ, so 어 보다.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → "will go"', ['갈 거예요', '가을 거예요', '간 거예요', '가는 거예요'], 0, '가 স্বরে শেষ, তাই ㄹ 거예요।', '가 ends in a vowel, so ㄹ 거예요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '먹다 → "will eat"', ['먹을 거예요', '먹ㄹ 거예요', '먹는 거예요', '먹어 거예요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 을 거예요।', '먹 ends in a consonant, so 을 거예요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 휴가 때 뭐 할 거예요?\nB: 제주도에 다녀올 거예요.\nWhere will B go?', ['Jeju Island', 'the park', 'the bank', 'the hospital'], 0, 'B 제주도에 যাবে।', 'B will go to Jeju Island.'),
  ],
};
