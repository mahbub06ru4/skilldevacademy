import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l54';
// Lesson 54: 보험금을 신청하려고요 (insurance, language only).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (-(으)려고요, -(으)ㄹ까 하다).
// No coverage rules, amounts or deadlines are stated; ask the insurer or the official notice.
export const l54: Lesson = {
  id: U, unit: 54,
  objectives: ['Understand words used when claiming insurance', 'Give a purpose as a short answer with -(으)려고요', 'Say what you are thinking of doing with -(으)ㄹ까 하다'],
  vocabulary: [
    vocab(U, 1, '보험', 'boheom', 'বিমা', 'insurance', 'Insurance', ['보험이 있어요.', 'বিমা আছে।', 'I have insurance.']),
    vocab(U, 2, '보험금', 'boheomgeum', 'বিমার টাকা', 'insurance payout', 'Insurance', ['보험금을 신청해요.', 'বিমার টাকার জন্য আবেদন করি।', 'I apply for the payout.']),
    vocab(U, 3, '병원비', 'byeongwonbi', 'চিকিৎসার খরচ', 'hospital bill', 'Insurance', ['병원비가 많아요.', 'চিকিৎসার খরচ অনেক।', 'The hospital bill is large.']),
    vocab(U, 4, '영수증', 'yeongsujeung', 'রশিদ', 'receipt', 'Documents', ['영수증을 받아요.', 'রশিদ নিই।', 'I take the receipt.']),
    vocab(U, 5, '진단서', 'jindanseo', 'ডাক্তারের সার্টিফিকেট', 'medical certificate', 'Documents', ['진단서가 필요해요.', 'ডাক্তারের সার্টিফিকেট দরকার।', 'A medical certificate is needed.']),
    vocab(U, 6, '청구하다', 'cheongguhada', 'দাবি করা', 'to claim', 'Insurance', ['보험금을 청구해요.', 'বিমার টাকা দাবি করি।', 'I claim the payout.']),
    vocab(U, 7, '지급', 'jigeup', 'প্রদান (টাকা)', 'payment, payout', 'Insurance', ['지급을 기다려요.', 'টাকা পাওয়ার অপেক্ষা করি।', 'I wait for the payout.']),
    vocab(U, 8, '심사', 'simsa', 'যাচাই', 'review, screening', 'Insurance', ['심사가 있어요.', 'যাচাই হয়।', 'There is a review.']),
    vocab(U, 9, '연락처', 'yeonrakcheo', 'যোগাযোগের ঠিকানা', 'contact details', 'Documents', ['연락처를 써요.', 'যোগাযোগের ঠিকানা লিখি।', 'I write my contact details.']),
    vocab(U, 10, '증명서', 'jeungmyeongseo', 'প্রত্যয়নপত্র', 'certificate', 'Documents', ['증명서가 있어요.', 'প্রত্যয়নপত্র আছে।', 'I have a certificate.']),
    vocab(U, 11, '제출하다', 'jechulhada', 'জমা দেওয়া', 'to submit', 'Procedure', ['서류를 제출해요.', 'কাগজপত্র জমা দিই।', 'I submit the documents.']),
    vocab(U, 12, '결과', 'gyeolgwa', 'ফলাফল', 'result', 'Procedure', ['결과를 확인해요.', 'ফলাফল দেখি।', 'I check the result.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Short purpose answer: -(으)려고요', form: 'Vowel stem + 려고요 / consonant stem + 으려고요',
      bn: 'কেন এসেছেন/করছেন তার সংক্ষিপ্ত উত্তর: "...করতে (এসেছি)"। Lesson 28-এর -(으)려고-র বাক্য-শেষ রূপ। স্বরে 려고요 (신청하다 → 신청하려고요), ব্যঞ্জনে 으려고요 (찾다 → 찾으려고요)।',
      en: 'A short answer to "why?": "I am here to ...". It is the sentence-ending form of -(으)려고 (Lesson 28). Use 려고요 after a vowel stem (신청하다 → 신청하려고요) and 으려고요 after a consonant stem (찾다 → 찾으려고요).',
      whenToUse: 'Answering "How can I help you?" at an office.',
      examples: [
        { ko: '보험금을 신청하려고요.', bn: 'বিমার টাকার জন্য আবেদন করতে (এসেছি)।', en: 'I am here to apply for the payout.', kind: 'positive' },
        { ko: '서류를 제출하려고요.', bn: 'কাগজপত্র জমা দিতে (এসেছি)।', en: 'I am here to submit documents.', kind: 'positive' },
        { ko: '영수증을 찾으려고요.', bn: 'রশিদ খুঁজতে (এসেছি)।', en: 'I am here to find the receipt.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 찾려고요: 찾 ends in a consonant, so 찾으려고요.', 'Using it with a command: it states your own purpose.'],
    }),
    grammar(U, 2, {
      name: 'Thinking of doing: -(으)ㄹ까 하다', form: 'Vowel stem + ㄹ까 해요 / consonant stem + 을까 해요',
      bn: 'ভাবছেন কিন্তু ঠিক করেননি: "...করব ভাবছি"। স্বরে শেষ মূলের পরে ㄹ까 해요 (가다 → 갈까 해요), ব্যঞ্জনে 을까 해요 (찾다 → 찾을까 해요)। ঠিক করে ফেললে -기로 하다 ব্যবহার করুন।',
      en: 'Says you are thinking of doing something but have not decided: "I am thinking of ...". After a vowel stem add ㄹ까 해요 (가다 → 갈까 해요); after a consonant stem add 을까 해요 (찾다 → 찾을까 해요). When you have decided, use -기로 하다.',
      whenToUse: 'Talking about a plan that is still open.',
      examples: [
        { ko: '병원에 갈까 해요.', bn: 'হাসপাতালে যাব ভাবছি।', en: 'I am thinking of going to the hospital.', kind: 'positive' },
        { ko: '서류를 제출할까 해요.', bn: 'কাগজপত্র জমা দেব ভাবছি।', en: 'I am thinking of submitting the documents.', kind: 'positive' },
        { ko: '보험금을 청구할까 해요.', bn: 'বিমার টাকা দাবি করব ভাবছি।', en: 'I am thinking of making a claim.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 찾ㄹ까 해요: 찾 ends in a consonant, so 찾을까 해요.', 'Using it for a final decision: use -기로 했어요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the counter', lines: [
      { speaker: 'A', ko: '무슨 일로 오셨어요?', bn: 'কী কাজে এসেছেন?', en: 'What brings you here?' },
      { speaker: 'B', ko: '보험금을 신청하려고요.', bn: 'বিমার টাকার জন্য আবেদন করতে।', en: 'To apply for the payout.' },
      { speaker: 'A', ko: '진단서하고 영수증이 있어요?', bn: 'ডাক্তারের সার্টিফিকেট আর রশিদ আছে?', en: 'Do you have the medical certificate and receipt?' },
      { speaker: 'B', ko: '네, 여기 있어요.', bn: 'হ্যাঁ, এই যে।', en: 'Yes, here.' },
    ] },
    { id: 'd2', title: 'Waiting', lines: [
      { speaker: 'A', ko: '심사 결과는 언제 알 수 있어요?', bn: 'যাচাইয়ের ফলাফল কখন জানা যাবে?', en: 'When can I know the result of the review?' },
      { speaker: 'B', ko: '안내문을 확인하세요.', bn: 'নির্দেশিকা দেখুন।', en: 'Please check the notice.' },
      { speaker: 'A', ko: '연락처를 써 놓을게요.', bn: 'যোগাযোগের ঠিকানা লিখে রাখছি।', en: 'I will write down my contact details.' },
      { speaker: 'B', ko: '네, 감사합니다.', bn: 'হ্যাঁ, ধন্যবাদ।', en: 'Yes, thank you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '보험 = ?', ['বিমা', 'রশিদ', 'যাচাই', 'ফলাফল'], 0, '보험 মানে "বিমা"।', '보험 means "insurance".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "receipt".', ['영수증', '진단서', '증명서', '연락처'], 0, '영수증 মানে "রশিদ"।', '영수증 means "receipt".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to submit".', ['제출하다', '청구하다', '지급', '심사'], 0, '제출하다 মানে "জমা দেওয়া"।', '제출하다 means "to submit".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '신청하다 → "I am here to apply."', ['신청하려고요', '신청하으려고요', '신청한려고요', '신청해려고요'], 0, '하 স্বরে শেষ, তাই 려고요।', '하 ends in a vowel, so 려고요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '찾다 → "I am here to find."', ['찾으려고요', '찾려고요', '찾는려고요', '찾어려고요'], 0, '찾 ব্যঞ্জনে শেষ, তাই 으려고요।', '찾 ends in a consonant, so 으려고요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → "I am thinking of going."', ['갈까 해요', '가을까 해요', '간까 해요', '가는까 해요'], 0, '가 স্বরে শেষ, তাই ㄹ까 해요।', '가 ends in a vowel, so ㄹ까 해요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which shows a firm decision?', ['가기로 했어요', '갈까 해요', '갈 수 있어요', '가고 싶어요'], 0, '기로 했어요 = সিদ্ধান্ত নেওয়া হয়েছে।', '기로 했어요 shows a decision made.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 무슨 일로 오셨어요?\nB: 보험금을 신청하려고요.\nWhy is B here?', ['to apply for a payout', 'to pay a bill', 'to change jobs', 'to register'], 0, '보험금을 신청하려고요 = বিমার টাকার জন্য আবেদন।', 'B is here to apply for the payout.'),
  ],
};
