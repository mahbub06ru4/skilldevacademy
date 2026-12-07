import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l03';
// Preliminary item 3 of the Bangla self-study edition: 교실 한국어 (Classroom Korean).
// The books print no grammar column for the preliminary items. The two grammar points are our own teaching focus:
// classroom requests, taught here as set patterns (the full rules come in lessons 11 and 12).
export const l03: Lesson = {
  id: U, unit: 3,
  objectives: ['Understand common classroom instructions: read, write, repeat', 'Ask the teacher to say something again', 'Say that you know or do not know'],
  vocabulary: [
    vocab(U, 1, '선생님', 'seonsaengnim', 'শিক্ষক / স্যার / ম্যাডাম', 'teacher', 'People', ['선생님, 안녕하세요.', 'স্যার, আসসালামু আলাইকুম / নমস্কার।', 'Hello, teacher.']),
    vocab(U, 2, '교실', 'gyosil', 'শ্রেণিকক্ষ', 'classroom', 'Places', ['여기가 교실이에요.', 'এটা শ্রেণিকক্ষ।', 'This is the classroom.']),
    vocab(U, 3, '책', 'chaek', 'বই', 'book', 'Things', ['이 책을 보세요.', 'এই বইটি দেখুন।', 'Look at this book.']),
    vocab(U, 4, '읽다', 'ikda', 'পড়া', 'to read', 'Actions', ['책을 읽으세요.', 'বইটি পড়ুন।', 'Please read the book.']),
    vocab(U, 5, '쓰다', 'sseuda', 'লেখা', 'to write', 'Actions', ['여기에 쓰세요.', 'এখানে লিখুন।', 'Please write here.']),
    vocab(U, 6, '듣기', 'deutgi', 'শোনা (শ্রবণ)', 'listening', 'Skills', ['듣기 시험이에요.', 'এটা শোনার পরীক্ষা।', 'It is a listening test.']),
    vocab(U, 7, '질문', 'jilmun', 'প্রশ্ন', 'question', 'Speaking', ['질문이 있어요.', 'আমার একটি প্রশ্ন আছে।', 'I have a question.']),
    vocab(U, 8, '대답', 'daedap', 'উত্তর', 'answer, reply', 'Speaking', ['대답을 하세요.', 'উত্তর দিন।', 'Please answer.']),
    vocab(U, 9, '따라 하다', 'ttara hada', 'অনুসরণ করে বলা / করা', 'to repeat after, to follow', 'Actions', ['따라 하세요.', 'আমার সাথে সাথে বলুন।', 'Please repeat after me.']),
    vocab(U, 10, '다시', 'dasi', 'আবার', 'again', 'Speaking', ['다시 말해 주세요.', 'আবার বলুন।', 'Please say it again.']),
    vocab(U, 11, '모르다', 'moreuda', 'না জানা / বুঝতে না পারা', 'not to know', 'Speaking', ['모르겠어요.', 'আমি বুঝতে পারছি না / জানি না।', 'I do not know. / I do not understand.']),
    vocab(U, 12, '알다', 'alda', 'জানা / বোঝা', 'to know, to understand', 'Speaking', ['알겠어요.', 'বুঝেছি।', 'I understand.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Teacher\'s request: -(으)세요', form: 'Verb stem + 세요 (vowel) / 으세요 (consonant)',
      bn: 'শিক্ষক বা বড়রা ভদ্রভাবে "...করুন" বলতে ক্রিয়ার মূলের পরে 세요 বসান। মূল স্বরে শেষ হলে 세요 (쓰 → 쓰세요, 하 → 하세요), ব্যঞ্জনে শেষ হলে 으세요 (읽 → 읽으세요)। এখন এটি বাক্যাংশ হিসেবে শিখুন; পূর্ণ নিয়ম পাঠ ১২-তে।',
      en: 'The polite "please do" ending. Vowel stems take 세요 (쓰세요, 하세요, 보세요); consonant stems take 으세요 (읽으세요). Learn these as set classroom phrases now; the full rule is in lesson 12.',
      whenToUse: 'Understanding what the teacher asks, and later giving polite requests.',
      examples: [
        { ko: '책을 읽으세요.', bn: 'বইটি পড়ুন।', en: 'Please read the book.', kind: 'positive' },
        { ko: '여기에 쓰세요.', bn: 'এখানে লিখুন।', en: 'Please write here.', kind: 'positive' },
        { ko: '따라 하세요.', bn: 'আমার সাথে সাথে বলুন।', en: 'Please repeat after me.', kind: 'positive' },
      ],
      commonMistakes: ['Using 세요 after a consonant stem: 읽 needs 으, so 읽으세요, not 읽세요.', 'Treating 세요 as a rude order: it is the polite form.'],
    }),
    grammar(U, 2, {
      name: 'Asking for help: -아/어 주세요', form: 'Verb stem + 아/어 주세요; 하다 → 해 주세요',
      bn: 'অনুরোধ করতে ক্রিয়ার সাথে "주세요" যোগ হয়: "...করে দিন"। 말하다 → 말해 주세요 (বলুন), 도와주다 → 도와주세요 (সাহায্য করুন)। "다시" (আবার) যোগ করলে আবার বলতে বলা হয়।',
      en: 'A polite request: do something for me. 하다 verbs become 해 주세요 (말해 주세요). Add 다시 for "again" and 천천히 for "slowly". The full rule is in lesson 11.',
      whenToUse: 'When you did not understand and want the teacher to repeat or to speak slowly.',
      examples: [
        { ko: '다시 말해 주세요.', bn: 'আবার বলুন।', en: 'Please say it again.', kind: 'positive' },
        { ko: '천천히 말해 주세요.', bn: 'আস্তে আস্তে বলুন।', en: 'Please speak slowly.', kind: 'positive' },
        { ko: '이것 좀 도와주세요.', bn: 'এটা একটু সাহায্য করুন।', en: 'Please help me with this.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 말하아 주세요: 하다 verbs become 해, so 말해 주세요.', 'Saying only 주세요 with no action: say what you want, such as 말해 주세요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Teacher\'s instructions', lines: [
      { speaker: 'A', ko: '책을 읽으세요.', bn: 'বইটি পড়ুন।', en: 'Please read the book.' },
      { speaker: 'B', ko: '네, 선생님.', bn: 'জি, স্যার।', en: 'Yes, teacher.' },
      { speaker: 'A', ko: '따라 하세요.', bn: 'আমার সাথে সাথে বলুন।', en: 'Please repeat after me.' },
      { speaker: 'B', ko: '네, 알겠어요.', bn: 'জি, বুঝেছি।', en: 'Yes, I understand.' },
    ] },
    { id: 'd2', title: 'Asking again', lines: [
      { speaker: 'A', ko: '선생님, 질문이 있어요.', bn: 'স্যার, আমার একটি প্রশ্ন আছে।', en: 'Teacher, I have a question.' },
      { speaker: 'B', ko: '네, 질문하세요.', bn: 'জি, প্রশ্ন করুন।', en: 'Yes, please ask.' },
      { speaker: 'A', ko: '모르겠어요. 다시 말해 주세요.', bn: 'আমি বুঝতে পারছি না। আবার বলুন।', en: 'I do not understand. Please say it again.' },
      { speaker: 'B', ko: '네, 다시 말해요.', bn: 'ঠিক আছে, আবার বলছি।', en: 'Yes, I will say it again.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '질문 = ?', ['প্রশ্ন', 'উত্তর', 'বই', 'শিক্ষক'], 0, '질문 মানে "প্রশ্ন"।', '질문 means "question".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "teacher".', ['교실', '선생님', '대답', '책'], 1, '선생님 মানে "শিক্ষক"।', '선생님 means "teacher".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', '대답 = ?', ['উত্তর', 'প্রশ্ন', 'আবার', 'বই'], 0, '대답 মানে "উত্তর"।', '대답 means "answer, reply".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '책을 읽( ).', ['세요', '으세요', '어세요', '이세요'], 1, '읽 ব্যঞ্জনে শেষ হয়, তাই 으세요 → 읽으세요।', '읽 ends in a consonant, so it takes 으세요: 읽으세요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '여기에 쓰( ).', ['으세요', '세요', '어세요', '이세요'], 1, '쓰 স্বরে শেষ হয়, তাই 세요 → 쓰세요।', '쓰 ends in a vowel, so it takes 세요: 쓰세요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '다시 말( ) 주세요.', ['해', '하아', '해서', '하'], 0, '하다 ক্রিয়া 해 হয়ে যায়: 말해 주세요।', '하다 verbs become 해: 말해 주세요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'You did not understand the teacher. Choose the best request.', ['다시 말해 주세요.', '다시 읽으세요.', '알겠어요.', '질문하세요.'], 0, 'আবার বলতে অনুরোধ করতে "다시 말해 주세요"।', 'To ask the teacher to repeat, say 다시 말해 주세요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 선생님, 질문이 있어요.\nB: 네, 질문하세요.\nWhat does A want to do?', ['ask a question', 'read a book', 'write a name', 'go home'], 0, 'A বলছে "আমার প্রশ্ন আছে"; B বলছে "প্রশ্ন করুন"।', 'A says "I have a question" and B says "please ask".'),
  ],
};
