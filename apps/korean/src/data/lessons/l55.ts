import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l55';
// Lesson 55: 급여 명세서를 확인해 보세요 (reading a pay statement, language only).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (-아/어 두다, -(으)ㄹ 때마다).
// No pay rates, deductions or tax rules are stated; every number is left out.
export const l55: Lesson = {
  id: U, unit: 55,
  objectives: ['Read the headings on a pay statement', 'Say "do in advance and keep" with -아/어 두다', 'Say "whenever" with -(으)ㄹ 때마다'],
  vocabulary: [
    vocab(U, 1, '급여', 'geubyeo', 'বেতন', 'pay, salary', 'Pay', ['급여를 받아요.', 'বেতন পাই।', 'I receive my pay.']),
    vocab(U, 2, '명세서', 'myeongseseo', 'বিবরণী', 'statement, itemised bill', 'Pay', ['명세서를 확인해요.', 'বিবরণী দেখি।', 'I check the statement.']),
    vocab(U, 3, '기본급', 'gibongeup', 'মূল বেতন', 'basic pay', 'Pay', ['기본급이 있어요.', 'মূল বেতন আছে।', 'There is basic pay.']),
    vocab(U, 4, '공제', 'gongje', 'কর্তন', 'deduction', 'Pay', ['공제 항목을 봐요.', 'কর্তনের খাত দেখি।', 'I look at the deduction items.']),
    vocab(U, 5, '세금', 'segeum', 'কর', 'tax', 'Pay', ['세금을 내요.', 'কর দিই।', 'I pay tax.']),
    vocab(U, 6, '항목', 'hangmok', 'খাত', 'item, category', 'Pay', ['항목을 확인해요.', 'খাত দেখি।', 'I check the items.']),
    vocab(U, 7, '금액', 'geumaek', 'অঙ্ক / টাকার পরিমাণ', 'amount of money', 'Pay', ['금액이 맞아요.', 'টাকার পরিমাণ ঠিক আছে।', 'The amount is correct.']),
    vocab(U, 8, '지급일', 'jigeubil', 'বেতন দেওয়ার দিন', 'payday', 'Pay', ['지급일이 언제예요?', 'বেতন দেওয়ার দিন কবে?', 'When is payday?']),
    vocab(U, 9, '틀리다', 'teullida', 'ভুল হওয়া', 'to be wrong', 'States', ['금액이 틀리면 문의하세요.', 'পরিমাণ ভুল হলে জিজ্ঞাসা করুন।', 'If the amount is wrong, ask.']),
    vocab(U, 10, '합계', 'hapgye', 'মোট', 'total', 'Pay', ['합계를 확인해요.', 'মোট দেখি।', 'I check the total.']),
    vocab(U, 11, '이상하다', 'isanghada', 'অদ্ভুত হওয়া', 'to be strange', 'States', ['금액이 이상해요.', 'পরিমাণ অদ্ভুত লাগছে।', 'The amount looks strange.']),
    vocab(U, 12, '저장하다', 'jeojanghada', 'সংরক্ষণ করা', 'to save, to keep', 'Verbs', ['명세서를 저장해요.', 'বিবরণী সংরক্ষণ করি।', 'I save the statement.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Do in advance and keep: -아/어 두다', form: 'Stem + 아 두다 (ㅏ or ㅗ) / 어 두다 (other); 하다 → 해 두다',
      bn: 'পরে কাজে লাগার জন্য আগে করে রাখা: "...করে রাখা"। ㅏ বা ㅗ হলে 아 두다 (찍다 → 찍어 두다), অন্যথায় 어 두다, 하다 → 해 두다 (저장해 두다)। 놓다-র সাথে মিল আছে, কিন্তু ভবিষ্যতের জন্য রাখার ভাব বেশি।',
      en: 'Means doing something now so it will be ready later: "do and keep". Use 아 두다 after ㅏ or ㅗ, otherwise 어 두다; 하다 gives 해 두다 (저장해 두다). It is close to -아/어 놓다 but stresses preparing for later.',
      whenToUse: 'Keeping records such as pay statements.',
      examples: [
        { ko: '명세서를 저장해 두세요.', bn: 'বিবরণী সংরক্ষণ করে রাখুন।', en: 'Please save the statement.', kind: 'positive' },
        { ko: '영수증은 찍어 두세요.', bn: 'রশিদের ছবি তুলে রাখুন।', en: 'Take a photo of the receipt and keep it.', kind: 'positive' },
        { ko: '날짜를 메모해 두어요.', bn: 'তারিখ লিখে রাখি।', en: 'I note down the date.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 저장하어 두다: 하다 gives 해: 저장해 두다.', 'Using it for something you do at once without keeping.'],
    }),
    grammar(U, 2, {
      name: 'Whenever: -(으)ㄹ 때마다', form: 'Vowel stem + ㄹ 때마다 / consonant stem + 을 때마다',
      bn: 'প্রতিবার: "যখনই ...করি"। স্বরে শেষ মূলের পরে ㄹ 때마다 (오다 → 올 때마다), ব্যঞ্জনে 을 때마다 (받다 → 받을 때마다)। -(으)ㄹ 때 আর 마다 (Lesson 25) মিলে।',
      en: 'Means "every time ...". After a vowel stem add ㄹ 때마다 (오다 → 올 때마다); after a consonant stem add 을 때마다 (받다 → 받을 때마다). It combines -(으)ㄹ 때 and 마다.',
      whenToUse: 'Describing a regular habit that follows an event.',
      examples: [
        { ko: '급여를 받을 때마다 명세서를 확인해요.', bn: 'প্রতিবার বেতন পেলে বিবরণী দেখি।', en: 'Every time I get paid I check the statement.', kind: 'positive' },
        { ko: '금액이 이상할 때마다 문의해요.', bn: 'প্রতিবার পরিমাণ অদ্ভুত লাগলে জিজ্ঞাসা করি।', en: 'Whenever the amount looks strange, I ask.', kind: 'positive' },
        { ko: '한국에 올 때마다 설레요.', bn: 'প্রতিবার কোরিয়ায় এলে উত্তেজিত হই।', en: 'Every time I come to Korea I am excited.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 받ㄹ 때마다: 받 ends in a consonant, so 받을 때마다.', 'Adding 에: 때마다에 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Checking the statement', lines: [
      { speaker: 'A', ko: '급여 명세서를 확인해 보세요.', bn: 'বেতনের বিবরণী দেখে নিন।', en: 'Please check your pay statement.' },
      { speaker: 'B', ko: '금액이 이상해요.', bn: 'পরিমাণ অদ্ভুত লাগছে।', en: 'The amount looks strange.' },
      { speaker: 'A', ko: '틀리면 담당자에게 문의하세요.', bn: 'ভুল হলে দায়িত্বপ্রাপ্ত ব্যক্তির কাছে জিজ্ঞাসা করুন।', en: 'If it is wrong, ask the person in charge.' },
      { speaker: 'B', ko: '네, 알겠어요.', bn: 'হ্যাঁ, বুঝেছি।', en: 'Yes, understood.' },
    ] },
    { id: 'd2', title: 'Keeping records', lines: [
      { speaker: 'A', ko: '명세서를 저장해 두세요.', bn: 'বিবরণী সংরক্ষণ করে রাখুন।', en: 'Please save the statement.' },
      { speaker: 'B', ko: '급여를 받을 때마다 저장해요.', bn: 'প্রতিবার বেতন পেলে সংরক্ষণ করি।', en: 'I save it every time I get paid.' },
      { speaker: 'A', ko: '합계도 확인해요.', bn: 'মোটও দেখি।', en: 'I check the total too.' },
      { speaker: 'B', ko: '좋은 습관이에요.', bn: 'ভালো অভ্যাস।', en: 'A good habit.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '합계 = ?', ['মোট', 'কর', 'কর্তন', 'খাত'], 0, '합계 মানে "মোট"; 공제 মানে "কর্তন"।', '합계 is "total"; 공제 is "deduction".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "amount".', ['금액', '항목', '급여', '세금'], 0, '금액 মানে "টাকার পরিমাণ"।', '금액 means "amount".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to be wrong".', ['틀리다', '이상하다', '저장하다', '맞다'], 0, '틀리다 মানে "ভুল হওয়া"।', '틀리다 means "to be wrong".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '저장하다 → "save it (and keep)"', ['저장해 두세요', '저장하어 두세요', '저장한 두세요', '저장하고 두세요 게'], 0, 'সঠিক রূপ: 하다 → 해 두다।', '하다 becomes 해 두다.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '찍다 → "take (a photo) and keep"', ['찍어 두세요', '찍아 두세요', '찍 두세요', '찍은 두세요'], 0, '찍-এর স্বর ㅣ, তাই 어 두다।', '찍 has ㅣ, so 어 두다.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '받다 → "every time I receive"', ['받을 때마다', '받ㄹ 때마다', '받는 때마다', '받은 때마다'], 0, '받 ব্যঞ্জনে শেষ, তাই 을 때마다।', '받 ends in a consonant, so 을 때마다.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '오다 → "every time I come"', ['올 때마다', '오을 때마다', '온 때마다', '오는 때마다'], 0, '오 স্বরে শেষ, তাই ㄹ 때마다।', '오 ends in a vowel, so ㄹ 때마다.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 급여 명세서를 확인해 보세요.\nB: 금액이 이상해요.\nWhat should B do if it is wrong?', ['ask the person in charge', 'throw it away', 'wait a year', 'sign it'], 0, '문의하세요 = জিজ্ঞাসা করুন।', '문의하세요 means "please ask".'),
  ],
};
