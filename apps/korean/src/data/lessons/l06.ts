import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l06';
// Lesson 6 of the Bangla self-study edition: 저는 투안입니다 (self-introduction; vocabulary: countries, jobs; grammar: 입니다, 입니까).
export const l06: Lesson = {
  id: U, unit: 6,
  objectives: ['Introduce yourself formally: name, country and job', 'Ask "Are you ...?" and answer yes or no', 'Use 입니다 and 입니까 correctly'],
  vocabulary: [
    vocab(U, 1, '저', 'jeo', 'আমি (বিনয়ী রূপ)', 'I, me (humble)', 'People', ['저는 학생입니다.', 'আমি একজন ছাত্র।', 'I am a student.']),
    vocab(U, 2, '이름', 'ireum', 'নাম', 'name', 'People', ['이름은 라힘입니다.', 'নাম রহিম।', 'My name is Rahim.']),
    vocab(U, 3, '뭐', 'mwo', 'কী', 'what', 'Questions', ['이름이 뭐입니까?', 'নাম কী?', 'What is your name?']),
    vocab(U, 4, '나라', 'nara', 'দেশ', 'country', 'Countries', ['한국은 나라입니다.', 'কোরিয়া একটি দেশ।', 'Korea is a country.']),
    vocab(U, 5, '직업', 'jigeop', 'পেশা', 'job, occupation', 'Jobs', ['직업이 뭐입니까?', 'পেশা কী?', 'What is your job?']),
    vocab(U, 6, '사람', 'saram', 'মানুষ', 'person', 'People', ['저는 방글라데시 사람입니다.', 'আমি বাংলাদেশের মানুষ।', 'I am Bangladeshi.']),
    vocab(U, 7, '학생', 'haksaeng', 'ছাত্র/ছাত্রী', 'student', 'Jobs', ['저는 학생입니다.', 'আমি ছাত্র।', 'I am a student.']),
    vocab(U, 8, '회사원', 'hoesawon', 'অফিসকর্মী', 'office worker', 'Jobs', ['저는 회사원입니다.', 'আমি অফিসকর্মী।', 'I am an office worker.']),
    vocab(U, 9, '한국', 'hanguk', 'কোরিয়া (দক্ষিণ কোরিয়া)', 'Korea', 'Countries', ['한국 사람입니까?', 'আপনি কি কোরিয়ান?', 'Are you Korean?']),
    vocab(U, 10, '방글라데시', 'banggeulladesi', 'বাংলাদেশ', 'Bangladesh', 'Countries', ['방글라데시 사람입니다.', 'আমি বাংলাদেশের মানুষ।', 'I am Bangladeshi.']),
    vocab(U, 11, '네', 'ne', 'হ্যাঁ', 'yes', 'Answers', ['네, 학생입니다.', 'হ্যাঁ, আমি ছাত্র।', 'Yes, I am a student.']),
    vocab(U, 12, '아니요', 'aniyo', 'না', 'no', 'Answers', ['아니요, 회사원입니다.', 'না, আমি অফিসকর্মী।', 'No, I am an office worker.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Formal statement: 입니다', form: 'Noun + 입니다',
      bn: 'বিশেষ্যের পরে বসিয়ে "হই / হয়" বোঝায়, খুব ভদ্র ও আনুষ্ঠানিক ভঙ্গিতে। বিশেষ্য ব্যঞ্জনে বা স্বরে যাই শেষ হোক, রূপ একই: 입니다।',
      en: 'Says "X is Y" in a formal, polite way. The form is the same after a consonant or a vowel. (저는 uses 저 plus the topic marker 는, "as for me".)',
      whenToUse: 'When introducing yourself at work, to a supervisor, or in a first meeting.',
      examples: [
        { ko: '저는 학생입니다.', bn: 'আমি ছাত্র।', en: 'I am a student.', kind: 'positive' },
        { ko: '이름은 라힘입니다.', bn: 'নাম রহিম।', en: 'My name is Rahim.', kind: 'positive' },
        { ko: '저는 방글라데시 사람입니다.', bn: 'আমি বাংলাদেশের মানুষ।', en: 'I am Bangladeshi.', kind: 'positive' },
      ],
      commonMistakes: ['Dropping 입니다 and saying only the noun at the end of a formal statement.', 'Using 입니까 for a statement: 입니까 is for questions.'],
    }),
    grammar(U, 2, {
      name: 'Formal question: 입니까', form: 'Noun + 입니까?',
      bn: 'আনুষ্ঠানিক প্রশ্নের শেষে 입니까 বসে। উত্তরে 네 (হ্যাঁ) বা 아니요 (না) বলে 입니다 দিয়ে শেষ করুন।',
      en: 'The formal question ending. Answer with 네 (yes) or 아니요 (no) and a sentence ending in 입니다.',
      whenToUse: 'To ask someone formally about their name, country or job.',
      examples: [
        { ko: '학생입니까?', bn: 'আপনি কি ছাত্র?', en: 'Are you a student?', kind: 'question' },
        { ko: '방글라데시 사람입니까?', bn: 'আপনি কি বাংলাদেশের মানুষ?', en: 'Are you Bangladeshi?', kind: 'question' },
        { ko: '직업이 뭐입니까?', bn: 'আপনার পেশা কী?', en: 'What is your job?', kind: 'question' },
      ],
      commonMistakes: ['Using 입니다 with a question mark: a formal question needs 입니까.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Name and job', lines: [
      { speaker: 'A', ko: '이름이 뭐입니까?', bn: 'আপনার নাম কী?', en: 'What is your name?' },
      { speaker: 'B', ko: '라힘입니다.', bn: 'রহিম।', en: 'Rahim.' },
      { speaker: 'A', ko: '직업이 뭐입니까?', bn: 'আপনার পেশা কী?', en: 'What is your job?' },
      { speaker: 'B', ko: '저는 회사원입니다.', bn: 'আমি অফিসকর্মী।', en: 'I am an office worker.' },
    ] },
    { id: 'd2', title: 'Country', lines: [
      { speaker: 'A', ko: '방글라데시 사람입니까?', bn: 'আপনি কি বাংলাদেশের মানুষ?', en: 'Are you Bangladeshi?' },
      { speaker: 'B', ko: '네, 방글라데시 사람입니다.', bn: 'হ্যাঁ, আমি বাংলাদেশের মানুষ।', en: 'Yes, I am Bangladeshi.' },
      { speaker: 'A', ko: '학생입니까?', bn: 'আপনি কি ছাত্র?', en: 'Are you a student?' },
      { speaker: 'B', ko: '아니요, 회사원입니다.', bn: 'না, আমি অফিসকর্মী।', en: 'No, I am an office worker.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '직업 = ?', ['পেশা', 'নাম', 'দেশ', 'মানুষ'], 0, '직업 মানে "পেশা"।', '직업 means "job, occupation".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "country".', ['사람', '이름', '나라', '학생'], 2, '나라 মানে "দেশ"।', '나라 means "country".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "office worker".', ['학생', '회사원', '한국', '직업'], 1, '회사원 মানে "অফিসকর্মী"।', '회사원 means "office worker".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', 'A formal statement: 저는 학생( ).', ['입니다', '입니까', '입니다까', '입니요'], 0, 'আনুষ্ঠানিক বিবৃতিতে 입니다।', 'A formal statement ends with 입니다.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', 'A formal question: 학생( )?', ['입니다', '입니까', '입니다요', '입니까요'], 1, 'আনুষ্ঠানিক প্রশ্নে 입니까।', 'A formal question ends with 입니까.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '저는 방글라데시 사람( ).', ['입니까', '입니다', '이에요요', '입니다요'], 1, 'বাক্যটি বিবৃতি, তাই 입니다।', 'The sentence is a statement, so use 입니다.'),
    mcq(U, 7, 'reading', 'practical-data', 'A: 이름이 뭐입니까?\nB: 라힘입니다.\nWhat does B say?', ['his name', 'his country', 'his job', 'his age'], 0, '이름이 뭐입니까? মানে "নাম কী?"; উত্তর নাম।', '이름이 뭐입니까? asks for a name, so 라힘 is the name.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 학생입니까?\nB: 아니요, 회사원입니다.\nWhat is B?', ['student', 'office worker', 'teacher', 'Korean'], 1, 'B বলছে "না, অফিসকর্মী"।', 'B says no to "student" and gives 회사원, an office worker.'),
  ],
};
