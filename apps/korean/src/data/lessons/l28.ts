import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l28';
// Lesson 28: 통장을 만들려고 왔어요 (bank; grammar: -(으)려고, -(으)면 되다).
export const l28: Lesson = {
  id: U, unit: 28,
  objectives: ['Open an account and send money at a bank', 'Say your purpose with -(으)려고', 'Say what is enough with -(으)면 되다'],
  vocabulary: [
    vocab(U, 1, '통장', 'tongjang', 'ব্যাংক পাসবুক / অ্যাকাউন্ট', 'bankbook, account', 'Bank', ['통장이 있어요.', 'আমার অ্যাকাউন্ট আছে।', 'I have an account.']),
    vocab(U, 2, '신분증', 'sinbunjeung', 'পরিচয়পত্র', 'ID card', 'Bank', ['신분증이 있어요?', 'পরিচয়পত্র আছে?', 'Do you have an ID card?']),
    vocab(U, 3, '신청서', 'sincheongseo', 'আবেদনপত্র', 'application form', 'Bank', ['신청서를 주세요.', 'আবেদনপত্র দিন।', 'Please give me the application form.']),
    vocab(U, 4, '만들다', 'mandeulda', 'বানানো / খোলা', 'to make, to open (account)', 'Verbs', ['통장을 만들고 싶어요.', 'অ্যাকাউন্ট খুলতে চাই।', 'I want to open an account.']),
    vocab(U, 5, '찾다', 'chatda', 'তোলা / খোঁজা', 'to withdraw, to find', 'Verbs', ['돈을 찾고 싶어요.', 'টাকা তুলতে চাই।', 'I want to withdraw money.']),
    vocab(U, 6, '넣다', 'neota', 'জমা দেওয়া / ঢোকানো', 'to deposit, to put in', 'Verbs', ['돈을 넣어요.', 'টাকা জমা দিই।', 'I deposit money.']),
    vocab(U, 7, '보내다', 'bonaeda', 'পাঠানো', 'to send', 'Verbs', ['돈을 보내요.', 'টাকা পাঠাই।', 'I send money.']),
    vocab(U, 8, '송금하다', 'songgeumhada', 'টাকা পাঠানো (ব্যাংকে)', 'to remit, to wire money', 'Bank', ['고향에 송금해요.', 'নিজের এলাকায় টাকা পাঠাই।', 'I send money home.']),
    vocab(U, 9, '월급', 'wolgeup', 'মাসিক বেতন', 'monthly salary', 'Bank', ['월급을 받아요.', 'বেতন পাই।', 'I receive my salary.']),
    vocab(U, 10, '은행원', 'eunhaeng-won', 'ব্যাংক কর্মকর্তা', 'bank clerk', 'Bank', ['은행원이 있어요.', 'ব্যাংক কর্মকর্তা আছেন।', 'There is a bank clerk.']),
    vocab(U, 11, '현금', 'hyeongeum', 'নগদ টাকা', 'cash', 'Bank', ['현금이 없어요.', 'নগদ টাকা নেই।', 'I have no cash.']),
    vocab(U, 12, '수수료', 'susuryo', 'ফি / কমিশন', 'fee', 'Bank', ['수수료가 있어요.', 'ফি আছে।', 'There is a fee.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'In order to: -(으)려고', form: 'Vowel stem + 려고 / consonant stem + 으려고',
      bn: 'উদ্দেশ্য: "...করার জন্য"। স্বরে শেষ মূলের পরে 려고 (만들다 → 만들려고), ব্যঞ্জনে 으려고 (찾다 → 찾으려고)। 하다 → 하려고। পরে 오다/가다 বা অন্য ক্রিয়া বসে।',
      en: 'States your purpose: "in order to". After a vowel stem add 려고 (하다 → 하려고); after a consonant stem add 으려고 (찾다 → 찾으려고). The verb ㄹ-stem 만들다 keeps its ㄹ: 만들려고.',
      whenToUse: 'Explaining why you came to the bank, the hospital or the office.',
      examples: [
        { ko: '통장을 만들려고 왔어요.', bn: 'অ্যাকাউন্ট খুলতে এসেছি।', en: 'I came to open an account.', kind: 'positive' },
        { ko: '돈을 찾으려고 은행에 가요.', bn: 'টাকা তুলতে ব্যাংকে যাই।', en: 'I go to the bank to withdraw money.', kind: 'positive' },
        { ko: '송금하려고 신분증을 가져왔어요.', bn: 'টাকা পাঠাতে পরিচয়পত্র এনেছি।', en: 'I brought my ID to send money.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 찾려고: 찾 ends in a consonant, so 찾으려고.', 'Using it with a command after it: it is for your own purpose.'],
    }),
    grammar(U, 2, {
      name: 'It is enough to: -(으)면 되다', form: 'Vowel stem + 면 돼요 / consonant stem + 으면 돼요',
      bn: '"শুধু ...করলেই হবে": স্বরে শেষ মূলের পরে 면 돼요, ব্যঞ্জনে 으면 돼요। কী লাগবে বা কী করতে হবে তা সহজে বোঝায়।',
      en: 'Says what is enough: "you only need to ...". After a vowel stem add 면 돼요; after a consonant stem add 으면 돼요.',
      whenToUse: 'Asking or explaining what is required.',
      examples: [
        { ko: '신분증이 있으면 돼요.', bn: 'পরিচয়পত্র থাকলেই হবে।', en: 'You only need an ID card.', kind: 'positive' },
        { ko: '여기에 이름을 쓰면 돼요.', bn: 'এখানে নাম লিখলেই হবে।', en: 'You only need to write your name here.', kind: 'positive' },
        { ko: '창구에서 기다리면 돼요.', bn: 'কাউন্টারে অপেক্ষা করলেই হবে।', en: 'You only need to wait at the counter.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 있면 돼요: 있 ends in a consonant, so 있으면 돼요.', 'Confusing 돼요 with 해요: here 면 돼요 is the set phrase.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Opening an account', lines: [
      { speaker: 'A', ko: '통장을 만들려고 왔어요.', bn: 'অ্যাকাউন্ট খুলতে এসেছি।', en: 'I came to open an account.' },
      { speaker: 'B', ko: '신분증이 있으면 돼요.', bn: 'পরিচয়পত্র থাকলেই হবে।', en: 'You only need an ID card.' },
      { speaker: 'A', ko: '여기 있어요.', bn: 'এই যে।', en: 'Here it is.' },
      { speaker: 'B', ko: '신청서를 쓰고 기다리세요.', bn: 'আবেদনপত্র লিখে অপেক্ষা করুন।', en: 'Fill in the form and wait.' },
    ] },
    { id: 'd2', title: 'Sending money', lines: [
      { speaker: 'A', ko: '고향에 송금하려고 왔어요.', bn: 'নিজের এলাকায় টাকা পাঠাতে এসেছি।', en: 'I came to send money home.' },
      { speaker: 'B', ko: '수수료가 있어요.', bn: 'ফি আছে।', en: 'There is a fee.' },
      { speaker: 'A', ko: '얼마예요?', bn: 'কত?', en: 'How much?' },
      { speaker: 'B', ko: '오천 원이에요.', bn: 'পাঁচ হাজার ওন।', en: 'It is 5,000 won.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '월급 = ?', ['মাসিক বেতন', 'নগদ টাকা', 'ফি', 'পরিচয়পত্র'], 0, '월급 মানে "মাসিক বেতন"; 현금 মানে "নগদ টাকা"।', '월급 is "monthly salary"; 현금 is "cash".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "ID card".', ['통장', '신분증', '신청서', '수수료'], 1, '신분증 মানে "পরিচয়পত্র"।', '신분증 means "ID card".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to deposit".', ['찾다', '넣다', '만들다', '보내다'], 1, '넣다 মানে "জমা দেওয়া"; 찾다 মানে "তোলা"।', '넣다 is "deposit"; 찾다 is "withdraw".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '찾다 → "in order to withdraw"', ['찾으려고', '찾려고', '찾는려고', '찾어려고'], 0, '찾 ব্যঞ্জনে শেষ, তাই 으려고।', '찾 ends in a consonant, so 으려고.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '송금하다 → "in order to send money"', ['송금하려고', '송금하으려고', '송금해려고', '송금한려고'], 0, '하 স্বরে শেষ, তাই 려고।', '하 ends in a vowel, so 려고.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '있다 → "It is enough if you have"', ['있으면 돼요', '있면 돼요', '있는 돼요', '있어면 돼요'], 0, '있 ব্যঞ্জনে শেষ, তাই 으면 돼요।', '있 ends in a consonant, so 으면 돼요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '기다리다 → "You only need to wait."', ['기다리면 돼요', '기다리으면 돼요', '기다려 돼요', '기다린면 돼요'], 0, '리 স্বরে শেষ, তাই 면 돼요।', '리 ends in a vowel, so 면 돼요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 통장을 만들려고 왔어요.\nB: 신분증이 있으면 돼요.\nWhat does A need?', ['an ID card', 'a ticket', 'a phone', 'a fee only'], 0, '신분증 = পরিচয়পত্র।', '신분증 means "ID card".'),
  ],
};
