import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l56';
// Lesson 56: 이번 여름 휴가 계획은 세웠어? (casual speech with friends, travel plans).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (casual -아/어 and -니?, casual -자 and -(으)ㄹ 거야).
// Casual speech is only for close friends and younger people; never for a boss or elder.
export const l56: Lesson = {
  id: U, unit: 56,
  objectives: ['Understand casual speech between close friends', 'Use casual -아/어 and -니? and know when not to use them', 'Suggest with -자 and state plans with -(으)ㄹ 거야'],
  vocabulary: [
    vocab(U, 1, '계획', 'gyehoek', 'পরিকল্পনা', 'plan', 'Plans', ['휴가 계획이 있어?', 'ছুটির পরিকল্পনা আছে?', 'Do you have holiday plans?']),
    vocab(U, 2, '세우다', 'seuda', 'তৈরি করা (পরিকল্পনা)', 'to make (a plan)', 'Plans', ['계획을 세우고 있어.', 'পরিকল্পনা করছি।', 'I am making a plan.']),
    vocab(U, 3, '이번', 'ibeon', 'এই বার', 'this time, this', 'Time', ['이번 휴가에 가.', 'এবারের ছুটিতে যাই।', 'I am going on this holiday.']),
    vocab(U, 4, '예정', 'yejeong', 'নির্ধারিত', 'scheduled, planned', 'Plans', ['내일 갈 예정이야.', 'আগামীকাল যাওয়ার কথা।', 'I am planning to go tomorrow.']),
    vocab(U, 5, '비용', 'biyong', 'খরচ', 'cost', 'Plans', ['비용이 많아.', 'খরচ অনেক।', 'The cost is high.']),
    vocab(U, 6, '짐', 'jim', 'মালপত্র', 'luggage', 'Travel', ['짐을 챙겨.', 'মালপত্র গুছিয়ে নাও।', 'Pack your luggage.']),
    vocab(U, 7, '출발하다', 'chulbalhada', 'রওনা হওয়া', 'to depart', 'Travel', ['아침에 출발해.', 'সকালে রওনা হই।', 'I leave in the morning.']),
    vocab(U, 8, '도착하다', 'dochakhada', 'পৌঁছানো', 'to arrive', 'Travel', ['저녁에 도착해.', 'সন্ধ্যায় পৌঁছাই।', 'I arrive in the evening.']),
    vocab(U, 9, '돌아오다', 'doraoda', 'ফিরে আসা', 'to come back', 'Travel', ['일요일에 돌아오고 싶어.', 'রবিবার ফিরে আসতে চাই।', 'I want to come back on Sunday.']),
    vocab(U, 10, '여행지', 'yeohaengji', 'ভ্রমণের স্থান', 'travel destination', 'Travel', ['여행지를 정해.', 'ভ্রমণের স্থান ঠিক করো।', 'Choose a destination.']),
    vocab(U, 11, '함께', 'hamkke', 'একসাথে', 'together', 'Social', ['함께 가자.', 'একসাথে যাই।', 'Let us go together.']),
    vocab(U, 12, '기대되다', 'gidaedoeda', 'অপেক্ষায় থাকা / আশা জাগা', 'to look forward to', 'Feelings', ['여행이 기대되고 좋아.', 'ভ্রমণের অপেক্ষায় আছি, ভালো লাগছে।', 'I look forward to the trip and feel good.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Casual speech: -아/어 and -니?', form: 'Polite -아요/어요 without 요; question: stem + 니? or the same form with rising tone',
      bn: 'ঘনিষ্ঠ বন্ধু বা ছোটদের সাথে অনানুষ্ঠানিক কথা: -아요/어요 থেকে 요 বাদ (먹어요 → 먹어), প্রশ্নে 니? (먹니?) বা -아/어? (세웠어?)। বস, বড় বা অপরিচিতের সাথে কখনো নয়।',
      en: 'Casual speech for close friends and younger people: drop 요 from -아요/어요 (먹어요 → 먹어). Questions use 니? (먹니?) or the same form with rising intonation (세웠어?). Never use it with a boss, an elder or a stranger.',
      whenToUse: 'Understanding friends and colleagues of the same age; learn it, but keep polite forms at work.',
      examples: [
        { ko: '이번 여름 휴가 계획은 세웠어?', bn: 'এই গ্রীষ্মের ছুটির পরিকল্পনা করেছ?', en: 'Have you made your summer holiday plans?', kind: 'question' },
        { ko: '아직 안 세웠어.', bn: 'এখনো করিনি।', en: 'Not yet.', kind: 'negative' },
        { ko: '어디 가고 싶니?', bn: 'কোথায় যেতে চাও?', en: 'Where do you want to go?', kind: 'question' },
      ],
      commonMistakes: ['Using casual speech with a boss: always use polite -요 forms at work.', 'Writing 세웠어요? to a close friend and 세웠어 to an elder: swap them according to the listener.'],
    }),
    grammar(U, 2, {
      name: 'Casual "let us" and "will": -자, -(으)ㄹ 거야', form: 'Stem + 자; vowel stem + ㄹ 거야 / consonant stem + 을 거야',
      bn: 'অনানুষ্ঠানিক প্রস্তাব: মূলের পরে 자 (가다 → 가자, 먹다 → 먹자)। ইচ্ছা বা পরিকল্পনা: স্বরে শেষ মূলের পরে ㄹ 거야 (가다 → 갈 거야), ব্যঞ্জনে 을 거야 (먹다 → 먹을 거야)। শুধু ঘনিষ্ঠদের সাথে।',
      en: 'Casual suggestion and plan. 자 means "let us" (가자, 먹자). -(으)ㄹ 거야 is the casual form of -(으)ㄹ 거예요: ㄹ 거야 after a vowel stem (갈 거야), 을 거야 after a consonant stem (먹을 거야). Only for close friends.',
      whenToUse: 'Making plans with friends of your own age.',
      examples: [
        { ko: '함께 제주도에 가자.', bn: 'একসাথে জেজু দ্বীপে যাই।', en: 'Let us go to Jeju together.', kind: 'positive' },
        { ko: '나는 일요일에 돌아올 거야.', bn: 'আমি রবিবার ফিরে আসব।', en: 'I will come back on Sunday.', kind: 'positive' },
        { ko: '저녁에 도착할 거야.', bn: 'সন্ধ্যায় পৌঁছাব।', en: 'I will arrive in the evening.', kind: 'positive' },
      ],
      commonMistakes: ['Using 자 with a senior: use a polite form such as -(으)ㄹ까요? instead.', 'Writing 먹ㄹ 거야: 먹 ends in a consonant, so 먹을 거야.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Holiday plans (friends)', lines: [
      { speaker: 'A', ko: '이번 여름 휴가 계획은 세웠어?', bn: 'এই গ্রীষ্মের ছুটির পরিকল্পনা করেছ?', en: 'Have you made your summer holiday plans?' },
      { speaker: 'B', ko: '아직 안 세웠어. 너는?', bn: 'এখনো করিনি। তুমি?', en: 'Not yet. And you?' },
      { speaker: 'A', ko: '나는 제주도에 갈 거야.', bn: 'আমি জেজু দ্বীপে যাব।', en: 'I will go to Jeju.' },
      { speaker: 'B', ko: '그럼 함께 가자.', bn: 'তাহলে একসাথে যাই।', en: 'Then let us go together.' },
    ] },
    { id: 'd2', title: 'Travel details (friends)', lines: [
      { speaker: 'A', ko: '아침에 출발해?', bn: 'সকালে রওনা হচ্ছ?', en: 'Are you leaving in the morning?' },
      { speaker: 'B', ko: '응, 저녁에 도착할 예정이야.', bn: 'হ্যাঁ, সন্ধ্যায় পৌঁছানোর কথা।', en: 'Yes, I plan to arrive in the evening.' },
      { speaker: 'A', ko: '비용은 많이 들어?', bn: 'খরচ কি বেশি?', en: 'Does it cost a lot?' },
      { speaker: 'B', ko: '아니, 괜찮아.', bn: 'না, ঠিক আছে।', en: 'No, it is fine.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '계획 = ?', ['পরিকল্পনা', 'খরচ', 'মালপত্র', 'একসাথে'], 0, '계획 মানে "পরিকল্পনা"।', '계획 means "plan".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to arrive".', ['도착하다', '출발하다', '돌아오다', '세우다'], 0, '도착하다 মানে "পৌঁছানো"; 출발하다 রওনা হওয়া।', '도착하다 is "arrive"; 출발하다 is "depart".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "together".', ['함께', '이번', '예정', '여행지'], 0, '함께 মানে "একসাথে"।', '함께 means "together".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '먹어요 → casual form', ['먹어', '먹어요 어', '먹으', '먹는'], 0, 'অনানুষ্ঠানিকে 요 বাদ: 먹어।', 'Drop 요 for casual speech: 먹어.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', 'Which is only for close friends?', ['세웠어?', '세웠어요?', '세우셨어요?', '세웠습니까?'], 0, '세웠어? অনানুষ্ঠানিক, ঘনিষ্ঠদের জন্য।', '세웠어? is casual, for close friends.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → "Let us go." (casual)', ['가자', '갑시다', '가요', '갈까요'], 0, 'অনানুষ্ঠানিক প্রস্তাব: 가자।', 'Casual suggestion: 가자.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '먹다 → "I will eat." (casual)', ['먹을 거야', '먹ㄹ 거야', '먹는 거야', '먹어 거야'], 0, '먹 ব্যঞ্জনে শেষ, তাই 을 거야।', '먹 ends in a consonant, so 을 거야.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 이번 여름 휴가 계획은 세웠어?\nB: 아직 안 세웠어.\nHas B made plans?', ['no, not yet', 'yes, already', 'B is working', 'B cancelled'], 0, '아직 안 세웠어 = এখনো করিনি।', '아직 안 세웠어 means "not yet".'),
  ],
};
