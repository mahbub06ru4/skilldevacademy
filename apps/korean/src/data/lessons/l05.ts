import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l05';
// Preliminary item 5 of the Bangla self-study edition: 주말 잘 보내세요 (Have a good weekend).
// The books print no grammar column for the preliminary items. The two grammar points are our own teaching focus:
// wishing someone well with -(으)세요, and the time marker 에 with days (the full rule is in lesson 8).
export const l05: Lesson = {
  id: U, unit: 5,
  objectives: ['Say the days of the week', 'Wish someone a good weekend', 'Say what day you meet or rest, using 에'],
  vocabulary: [
    vocab(U, 1, '주말', 'jumal', 'সপ্তাহান্ত (সাপ্তাহিক ছুটি)', 'weekend', 'Time', ['주말 잘 보내세요.', 'সপ্তাহান্ত ভালো কাটান।', 'Have a good weekend.']),
    vocab(U, 2, '보내다', 'bonaeda', 'কাটানো (সময়)', 'to spend (time)', 'Actions', ['주말을 보내요.', 'সপ্তাহান্ত কাটাই।', 'I spend the weekend.']),
    vocab(U, 3, '금요일', 'geumyoil', 'শুক্রবার', 'Friday', 'Days', ['오늘은 금요일이에요.', 'আজ শুক্রবার।', 'Today is Friday.']),
    vocab(U, 4, '토요일', 'toyoil', 'শনিবার', 'Saturday', 'Days', ['토요일에 일해요.', 'শনিবার কাজ করি।', 'I work on Saturday.']),
    vocab(U, 5, '일요일', 'iryoil', 'রবিবার', 'Sunday', 'Days', ['일요일에 쉬어요.', 'রবিবার বিশ্রাম নিই।', 'I rest on Sunday.']),
    vocab(U, 6, '월요일', 'woryoil', 'সোমবার', 'Monday', 'Days', ['월요일에 만나요.', 'সোমবার দেখা হবে।', 'Let us meet on Monday.']),
    vocab(U, 7, '오늘', 'oneul', 'আজ', 'today', 'Time', ['오늘은 금요일이에요.', 'আজ শুক্রবার।', 'Today is Friday.']),
    vocab(U, 8, '이번', 'ibeon', 'এই (বার)', 'this (time)', 'Time', ['이번 주말에 뭐 해요?', 'এই সপ্তাহান্তে কী করবেন?', 'What are you doing this weekend?']),
    vocab(U, 9, '다음', 'daeum', 'পরবর্তী', 'next', 'Time', ['다음 주 월요일에 만나요.', 'পরের সপ্তাহের সোমবার দেখা হবে।', 'Let us meet next Monday.']),
    vocab(U, 10, '쉬다', 'swida', 'বিশ্রাম নেওয়া', 'to rest', 'Actions', ['일요일에 쉬어요.', 'রবিবার বিশ্রাম নিই।', 'I rest on Sunday.']),
    vocab(U, 11, '주', 'ju', 'সপ্তাহ', 'week', 'Time', ['다음 주에 만나요.', 'পরের সপ্তাহে দেখা হবে।', 'Let us meet next week.']),
    vocab(U, 12, '휴일', 'hyuil', 'ছুটির দিন', 'day off, holiday', 'Time', ['내일은 휴일이에요.', 'আগামীকাল ছুটির দিন।', 'Tomorrow is a day off.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Wishing someone well: 잘 + -(으)세요', form: '잘 + verb stem + 세요 (vowel) / 으세요 (consonant)',
      bn: 'অন্যকে শুভকামনা জানাতে 잘 (ভালোভাবে) এবং ক্রিয়ার সাথে 세요 বসে: 잘 보내세요 (ভালো কাটান), 잘 지내세요 (ভালো থাকুন)। এটি শ্রোতার জন্য কামনা; নিজের জন্য নয়।',
      en: 'A polite wish for the listener. 잘 means "well" and the ending 세요 makes it polite: 잘 보내세요 (spend it well), 잘 지내세요 (take care). The wish is for the other person, not for yourself.',
      whenToUse: 'When someone is leaving for the weekend, a holiday or a trip.',
      examples: [
        { ko: '주말 잘 보내세요.', bn: 'সপ্তাহান্ত ভালো কাটান।', en: 'Have a good weekend.', kind: 'positive' },
        { ko: '잘 지내세요.', bn: 'ভালো থাকুন।', en: 'Take care.', kind: 'positive' },
        { ko: '또 오세요.', bn: 'আবার আসবেন।', en: 'Please come again.', kind: 'positive' },
      ],
      commonMistakes: ['Dropping 잘: 보내세요 alone sounds like an instruction, not a wish.', 'Saying it about yourself: it is a wish for the person you are talking to.'],
    }),
    grammar(U, 2, {
      name: 'Time marker 에: with days', form: 'Day or time noun + 에',
      bn: 'বার বা সময়ের পরে 에 বসে "কখন" বোঝাতে: 월요일에 (সোমবার), 주말에 (সপ্তাহান্তে)। 오늘 ও 내일-এর সাথে সাধারণত 에 বসে না। পূর্ণ নিয়ম পাঠ ৮-এ।',
      en: 'Put 에 after a day or a time to say when something happens: 월요일에 (on Monday), 주말에 (at the weekend). 오늘 and 내일 are normally used without 에. The full rule is in lesson 8.',
      whenToUse: 'Saying when you work, rest or meet someone.',
      examples: [
        { ko: '일요일에 쉬어요.', bn: 'রবিবার বিশ্রাম নিই।', en: 'I rest on Sunday.', kind: 'positive' },
        { ko: '월요일에 만나요.', bn: 'সোমবার দেখা হবে।', en: 'Let us meet on Monday.', kind: 'positive' },
        { ko: '이번 주말에 뭐 해요?', bn: 'এই সপ্তাহান্তে কী করবেন?', en: 'What are you doing this weekend?', kind: 'question' },
      ],
      commonMistakes: ['Using 에서 for a day: 에서 is for places. Use 에 for a day.', 'Adding 에 to 오늘 and 내일: say 오늘 and 내일 without it.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Friday goodbye', lines: [
      { speaker: 'A', ko: '오늘은 금요일이에요. 주말 잘 보내세요.', bn: 'আজ শুক্রবার। সপ্তাহান্ত ভালো কাটান।', en: 'Today is Friday. Have a good weekend.' },
      { speaker: 'B', ko: '네, 감사합니다.', bn: 'জি, ধন্যবাদ।', en: 'Yes, thank you.' },
      { speaker: 'B', ko: '월요일에 만나요.', bn: 'সোমবার দেখা হবে।', en: 'See you on Monday.' },
      { speaker: 'A', ko: '네, 안녕히 가세요.', bn: 'জি, ভালোভাবে যান।', en: 'Yes, goodbye.' },
    ] },
    { id: 'd2', title: 'Weekend plans', lines: [
      { speaker: 'A', ko: '이번 주말에 뭐 해요?', bn: 'এই সপ্তাহান্তে কী করবেন?', en: 'What are you doing this weekend?' },
      { speaker: 'B', ko: '토요일에 일해요. 일요일에 쉬어요.', bn: 'শনিবার কাজ করি। রবিবার বিশ্রাম নিই।', en: 'I work on Saturday. I rest on Sunday.' },
      { speaker: 'A', ko: '다음 주 월요일에 만나요.', bn: 'পরের সপ্তাহের সোমবার দেখা হবে।', en: 'Let us meet next Monday.' },
      { speaker: 'B', ko: '네, 잘 지내세요.', bn: 'জি, ভালো থাকুন।', en: 'Yes, take care.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '주말 = ?', ['সপ্তাহান্ত', 'সপ্তাহ', 'রবিবার', 'আগামীকাল'], 0, '주말 মানে "সপ্তাহান্ত"।', '주말 means "weekend".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "Sunday".', ['토요일', '일요일', '월요일', '금요일'], 1, '일요일 মানে "রবিবার"।', '일요일 means "Sunday".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', '쉬다 = ?', ['বিশ্রাম নেওয়া', 'কাজ করা', 'পড়া', 'যাওয়া'], 0, '쉬다 মানে "বিশ্রাম নেওয়া"।', '쉬다 means "to rest".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '주말 잘 보내( ).', ['세요', '으세요', '이세요', '시요'], 0, '보내 স্বরে শেষ হয়, তাই 세요।', '보내 ends in a vowel, so it takes 세요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '일요일( ) 쉬어요.', ['에', '에서', '을', '가'], 0, 'বারের পরে 에 বসে।', 'A day takes 에.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', 'Choose the correct sentence: "Let us meet on Monday."', ['월요일에 만나요.', '월요일을 만나요.', '월요일에서 만나요.', '월요일가 만나요.'], 0, 'বারের সাথে 에 বসে: 월요일에 만나요।', 'A day takes 에: 월요일에 만나요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'A friend is leaving on Friday evening. What do you say?', ['주말 잘 보내세요.', '안녕히 계세요.', '처음 뵙겠습니다.', '다시 말해 주세요.'], 0, 'সপ্তাহান্তে যাওয়া বন্ধুকে বলুন 주말 잘 보내세요।', 'Wish the leaving friend a good weekend with 주말 잘 보내세요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 이번 주말에 뭐 해요?\nB: 토요일에 일해요. 일요일에 쉬어요.\nWhen does B rest?', ['Saturday', 'Sunday', 'Monday', 'Friday'], 1, 'B বলছে "일요일에 쉬어요" অর্থাৎ রবিবার।', 'B says 일요일에 쉬어요, so B rests on Sunday.'),
  ],
};
