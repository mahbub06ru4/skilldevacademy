import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l51';
// Lesson 51: 한국에 가서 일을 하고 싶은데요 (asking about work in Korea).
// The Bangla books print no grammar column for lessons 51 to 60. The two grammar points here are our own teaching focus,
// chosen from the lesson title and topic. Language only: no rules, fees, dates or procedures are stated.
export const l51: Lesson = {
  id: U, unit: 51,
  objectives: ['Ask politely about applying for work in Korea', 'Ask a soft question with -나요?/-(으)ㄴ가요?', 'Make a polite request with -아/어 주시겠어요?'],
  vocabulary: [
    vocab(U, 1, '취업', 'chwieop', 'চাকরি পাওয়া', 'getting a job', 'Work', ['한국에 취업하고 싶어요.', 'কোরিয়ায় চাকরি পেতে চাই।', 'I want to get a job in Korea.']),
    vocab(U, 2, '지원하다', 'jiwonhada', 'আবেদন করা (চাকরিতে)', 'to apply (for a job)', 'Work', ['일자리에 지원해요.', 'চাকরির জন্য আবেদন করি।', 'I apply for a job.']),
    vocab(U, 3, '일자리', 'iljari', 'চাকরির সুযোগ', 'job, position', 'Work', ['일자리를 찾아요.', 'চাকরি খুঁজি।', 'I look for a job.']),
    vocab(U, 4, '서류', 'seoryu', 'কাগজপত্র', 'documents', 'Procedure', ['서류가 필요해요.', 'কাগজপত্র দরকার।', 'Documents are needed.']),
    vocab(U, 5, '시험', 'siheom', 'পরীক্ষা', 'exam', 'Procedure', ['시험을 봐요.', 'পরীক্ষা দিই।', 'I take an exam.']),
    vocab(U, 6, '면접', 'myeonjeop', 'ইন্টারভিউ', 'interview', 'Procedure', ['면접이 있어요.', 'ইন্টারভিউ আছে।', 'There is an interview.']),
    vocab(U, 7, '접수하다', 'jeopsuhada', 'জমা নেওয়া', 'to accept an application', 'Procedure', ['서류를 접수해요.', 'কাগজপত্র জমা নেওয়া হয়।', 'The documents are accepted.']),
    vocab(U, 8, '문의하다', 'munuihada', 'জিজ্ঞাসা করা', 'to enquire', 'Procedure', ['사무소에 문의해요.', 'অফিসে জিজ্ঞাসা করি।', 'I enquire at the office.']),
    vocab(U, 9, '안내', 'annae', 'নির্দেশনা', 'guidance, information', 'Procedure', ['안내를 받아요.', 'নির্দেশনা পাই।', 'I receive guidance.']),
    vocab(U, 10, '담당자', 'damdangja', 'দায়িত্বপ্রাপ্ত ব্যক্তি', 'person in charge', 'People', ['담당자가 있어요.', 'দায়িত্বপ্রাপ্ত ব্যক্তি আছেন।', 'There is a person in charge.']),
    vocab(U, 11, '사무소', 'samuso', 'অফিস', 'office', 'Places', ['사무소에 가요.', 'অফিসে যাই।', 'I go to the office.']),
    vocab(U, 12, '어떻게', 'eotteoke', 'কীভাবে', 'how', 'Questions', ['어떻게 지원해요?', 'কীভাবে আবেদন করব?', 'How do I apply?']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Soft question: -나요?/-(으)ㄴ가요?', form: 'Verb stem + 나요?; adjective stem + ㄴ가요?/은가요?; noun + (이)ㄴ가요?',
      bn: 'নরম, ভদ্র প্রশ্ন: ক্রিয়ার মূলে 나요? (지원하다 → 지원하나요?), বিশেষণের মূলে ㄴ가요? (바쁘다 → 바쁜가요?) বা 은가요? (많다 → 많은가요?), বিশেষ্যে 인가요? (서류인가요?)। অফিসে ও অপরিচিতের সাথে ব্যবহার ভালো।',
      en: 'A soft, polite question. Verbs take 나요? (지원하나요?); vowel adjectives take ㄴ가요? (바쁜가요?); consonant adjectives take 은가요? (많은가요?); nouns take 인가요?. Good for offices and strangers.',
      whenToUse: 'Asking an office or a person in charge.',
      examples: [
        { ko: '서류가 필요한가요?', bn: 'কাগজপত্র কি দরকার?', en: 'Are documents needed?', kind: 'question' },
        { ko: '어디에서 지원하나요?', bn: 'কোথায় আবেদন করব?', en: 'Where do I apply?', kind: 'question' },
        { ko: '시험이 많은가요?', bn: 'পরীক্ষা কি বেশি?', en: 'Are there many exams?', kind: 'question' },
      ],
      commonMistakes: ['Writing 많나요 for an adjective: 많 is an adjective, so 많은가요.', 'Using it with close friends: it is more formal than -아/어?.'],
    }),
    grammar(U, 2, {
      name: 'Polite request: -아/어 주시겠어요?', form: 'Stem + 아 주시겠어요? (ㅏ or ㅗ) / 어 주시겠어요? (other); 하다 → 해 주시겠어요?',
      bn: 'অত্যন্ত ভদ্র অনুরোধ: "...করে দেবেন কি?"। ㅏ বা ㅗ হলে 아 주시겠어요 (도와주다 → 도와주시겠어요), অন্যথায় 어 주시겠어요 (알리다 → 알려 주시겠어요), 하다 → 해 주시겠어요 (설명해 주시겠어요)।',
      en: 'A very polite request: "Would you ...?" Use 아 주시겠어요? after ㅏ or ㅗ, otherwise 어 주시겠어요?; 하다 gives 해 주시겠어요? (설명해 주시겠어요?). It is more polite than -아/어 주세요.',
      whenToUse: 'Asking an official or a manager for help.',
      examples: [
        { ko: '다시 설명해 주시겠어요?', bn: 'আবার বুঝিয়ে বলবেন কি?', en: 'Would you explain it again?', kind: 'question' },
        { ko: '서류를 확인해 주시겠어요?', bn: 'কাগজপত্র দেখে দেবেন কি?', en: 'Would you check the documents?', kind: 'question' },
        { ko: '일정을 알려 주시겠어요?', bn: 'সূচি জানাবেন কি?', en: 'Would you tell me the schedule?', kind: 'question' },
      ],
      commonMistakes: ['Writing 알리어 주시겠어요: it contracts to 알려 주시겠어요.', 'Using 주시겠어요 for yourself: it is for the other person.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Asking at the office', lines: [
      { speaker: 'A', ko: '한국에 가서 일을 하고 싶은데요.', bn: 'কোরিয়ায় গিয়ে কাজ করতে চাই।', en: 'I would like to go to Korea and work.' },
      { speaker: 'B', ko: '네, 어떻게 지원하나요?', bn: 'হ্যাঁ, কীভাবে আবেদন করব?', en: 'Yes, how do I apply?' },
      { speaker: 'A', ko: '담당자에게 문의하세요.', bn: 'দায়িত্বপ্রাপ্ত ব্যক্তির কাছে জিজ্ঞাসা করুন।', en: 'Please ask the person in charge.' },
      { speaker: 'B', ko: '다시 설명해 주시겠어요?', bn: 'আবার বুঝিয়ে বলবেন কি?', en: 'Would you explain it again?' },
    ] },
    { id: 'd2', title: 'Documents', lines: [
      { speaker: 'A', ko: '서류가 필요한가요?', bn: 'কাগজপত্র কি দরকার?', en: 'Are documents needed?' },
      { speaker: 'B', ko: '안내를 받으세요.', bn: 'নির্দেশনা নিন।', en: 'Please get the guidance.' },
      { speaker: 'A', ko: '일정을 알려 주시겠어요?', bn: 'সূচি জানাবেন কি?', en: 'Would you tell me the schedule?' },
      { speaker: 'B', ko: '네, 알려 드릴게요.', bn: 'হ্যাঁ, জানাচ্ছি।', en: 'Yes, I will tell you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '면접 = ?', ['ইন্টারভিউ', 'পরীক্ষা', 'কাগজপত্র', 'নির্দেশনা'], 0, '면접 মানে "ইন্টারভিউ"; 시험 মানে "পরীক্ষা"।', '면접 is "interview"; 시험 is "exam".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "documents".', ['서류', '일자리', '사무소', '담당자'], 0, '서류 মানে "কাগজপত্র"।', '서류 means "documents".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to enquire".', ['문의하다', '지원하다', '접수하다', '취업'], 0, '문의하다 মানে "জিজ্ঞাসা করা"।', '문의하다 means "to enquire".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '지원하다 → "Where do I apply?" (soft)', ['지원하나요?', '지원한가요?', '지원하은가요?', '지원하는가요?'], 0, 'ক্রিয়া: মূল + 나요?।', 'Verb: stem + 나요?.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '많다 → "Are there many?" (soft)', ['많은가요?', '많나요?', '많ㄴ가요?', '많는가요?'], 0, '많 ব্যঞ্জনে শেষ বিশেষণ, তাই 은가요?।', '많 is a consonant-final adjective, so 은가요?.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '설명하다 → "Would you explain?"', ['설명해 주시겠어요?', '설명하아 주시겠어요?', '설명한 주시겠어요?', '설명해 주시고요?'], 0, 'সঠিক রূপ: 하다 → 해 주시겠어요?।', '하다 becomes 해 주시겠어요?.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '알리다 → "Would you tell me?"', ['알려 주시겠어요?', '알리어 주시겠어요?', '알린 주시겠어요?', '알리 주시겠어요?'], 0, '알리 + 어 সংকুচিত হয়ে 알려।', '알리 plus 어 contracts to 알려.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 서류가 필요한가요?\nB: 안내를 받으세요.\nWhat does B tell A?', ['get the guidance', 'go home', 'pay a fee', 'wait a year'], 0, '안내를 받으세요 = নির্দেশনা নিন।', '안내를 받으세요 means "get the guidance".'),
  ],
};
