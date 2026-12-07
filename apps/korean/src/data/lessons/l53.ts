import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l53';
// Lesson 53: 외국인 등록을 하러 가요 (foreigner registration, language only).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (-(으)ㄹ 때까지, -기 위해서).
// No deadlines, fees or documents are stated; check the official immigration notices.
export const l53: Lesson = {
  id: U, unit: 53,
  objectives: ['Understand the words used at an immigration office', 'Say "until" with -(으)ㄹ 때까지', 'Say "in order to" with -기 위해서'],
  vocabulary: [
    vocab(U, 1, '외국인', 'oegugin', 'বিদেশি', 'foreigner', 'Immigration', ['외국인이 많아요.', 'বিদেশি অনেক।', 'There are many foreigners.']),
    vocab(U, 2, '등록', 'deungnok', 'নিবন্ধন', 'registration', 'Immigration', ['등록을 해요.', 'নিবন্ধন করি।', 'I register.']),
    vocab(U, 3, '출입국', 'churipguk', 'অভিবাসন (আসা-যাওয়া)', 'immigration (entry and exit)', 'Immigration', ['출입국 사무소에 가요.', 'অভিবাসন অফিসে যাই।', 'I go to the immigration office.']),
    vocab(U, 4, '여권', 'yeogwon', 'পাসপোর্ট', 'passport', 'Documents', ['여권이 있어요.', 'পাসপোর্ট আছে।', 'I have a passport.']),
    vocab(U, 5, '사진', 'sajin', 'ছবি', 'photo', 'Documents', ['사진이 필요해요.', 'ছবি দরকার।', 'A photo is needed.']),
    vocab(U, 6, '카드', 'kadeu', 'কার্ড', 'card', 'Documents', ['카드를 받아요.', 'কার্ড পাই।', 'I receive the card.']),
    vocab(U, 7, '날짜', 'naljja', 'তারিখ', 'date', 'Time', ['날짜를 확인해요.', 'তারিখ দেখি।', 'I check the date.']),
    vocab(U, 8, '예약하다', 'yeyakhada', 'বুক করা', 'to book', 'Procedure', ['방문 날짜를 예약해요.', 'যাওয়ার তারিখ বুক করি।', 'I book a visit date.']),
    vocab(U, 9, '방문하다', 'bangmunhada', 'ঘুরে আসা / পরিদর্শন করা', 'to visit', 'Procedure', ['사무소를 방문해요.', 'অফিসে যাই।', 'I visit the office.']),
    vocab(U, 10, '발급', 'balgeup', 'প্রদান (ডকুমেন্ট)', 'issuing (of a document)', 'Procedure', ['카드 발급을 신청해요.', 'কার্ড প্রদানের জন্য আবেদন করি।', 'I apply for the card to be issued.']),
    vocab(U, 11, '기간', 'gigan', 'সময়কাল', 'period', 'Time', ['기간을 확인해요.', 'সময়কাল দেখি।', 'I check the period.']),
    vocab(U, 12, '대기', 'daegi', 'অপেক্ষা', 'waiting', 'Procedure', ['대기 시간이 길어요.', 'অপেক্ষার সময় দীর্ঘ।', 'The waiting time is long.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Until: -(으)ㄹ 때까지', form: 'Vowel stem + ㄹ 때까지 / consonant stem + 을 때까지; noun + 까지',
      bn: '"...না হওয়া পর্যন্ত": স্বরে শেষ মূলের পরে ㄹ 때까지 (받다 → 받을 때까지, 오다 → 올 때까지), বিশেষ্যের পরে শুধু 까지 (다섯 시까지)। পরে সাধারণত অপেক্ষা/চলতে থাকা কাজ আসে।',
      en: 'Means "until ...". After a vowel stem add ㄹ 때까지 (오다 → 올 때까지); after a consonant stem add 을 때까지 (받다 → 받을 때까지); after a noun just 까지. The main clause is usually waiting or an ongoing action.',
      whenToUse: 'Waiting for a card, a call or a result.',
      examples: [
        { ko: '카드를 받을 때까지 기다려요.', bn: 'কার্ড না পাওয়া পর্যন্ত অপেক্ষা করি।', en: 'I wait until I receive the card.', kind: 'positive' },
        { ko: '순서가 올 때까지 앉아 있어요.', bn: 'সিরিয়াল না আসা পর্যন্ত বসে থাকি।', en: 'I sit until my turn comes.', kind: 'positive' },
        { ko: '다섯 시까지 사무소에 가요.', bn: 'পাঁচটা পর্যন্ত অফিসে যাই।', en: 'I go to the office by five o\'clock.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 받ㄹ 때까지: 받 ends in a consonant, so 받을 때까지.', 'Writing 올 때에까지: 때까지 is one unit.'],
    }),
    grammar(U, 2, {
      name: 'In order to: -기 위해서', form: 'Verb stem + 기 위해서; noun + 을/를 위해서',
      bn: 'উদ্দেশ্য: "...করার জন্য"। ক্রিয়ার মূলের পরে 기 위해서, বিশেষ্যের পরে 을/를 위해서। -(으)려고-র চেয়ে আনুষ্ঠানিক।',
      en: 'States a purpose: "in order to". Add 기 위해서 to a verb stem, or 을/를 위해서 after a noun. It is more formal than -(으)려고.',
      whenToUse: 'Explaining the purpose of a visit or a document.',
      examples: [
        { ko: '등록하기 위해서 사무소에 가요.', bn: 'নিবন্ধনের জন্য অফিসে যাই।', en: 'I go to the office in order to register.', kind: 'positive' },
        { ko: '카드를 받기 위해서 사진이 필요해요.', bn: 'কার্ড পাওয়ার জন্য ছবি দরকার।', en: 'A photo is needed to receive the card.', kind: 'positive' },
        { ko: '가족을 위해서 일해요.', bn: 'পরিবারের জন্য কাজ করি।', en: 'I work for my family.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 등록하려서: use 등록하려고 or 등록하기 위해서.', 'Writing 가족를: 가족 ends in a consonant, so 가족을.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the immigration office', lines: [
      { speaker: 'A', ko: '외국인 등록을 하러 왔어요.', bn: 'বিদেশি নিবন্ধন করতে এসেছি।', en: 'I came to register as a foreigner.' },
      { speaker: 'B', ko: '여권하고 사진이 있어요?', bn: 'পাসপোর্ট আর ছবি আছে?', en: 'Do you have your passport and photo?' },
      { speaker: 'A', ko: '네, 여기 있어요.', bn: 'হ্যাঁ, এই যে।', en: 'Yes, here they are.' },
      { speaker: 'B', ko: '카드를 받을 때까지 기다리세요.', bn: 'কার্ড না পাওয়া পর্যন্ত অপেক্ষা করুন।', en: 'Please wait until you receive the card.' },
    ] },
    { id: 'd2', title: 'Booking a visit', lines: [
      { speaker: 'A', ko: '방문 날짜를 예약해야 해요?', bn: 'যাওয়ার তারিখ বুক করতে হবে?', en: 'Do I have to book a visit date?' },
      { speaker: 'B', ko: '안내문을 확인하세요.', bn: 'নির্দেশিকা দেখুন।', en: 'Please check the notice.' },
      { speaker: 'A', ko: '등록하기 위해서 꼭 가야 해요.', bn: 'নিবন্ধনের জন্য অবশ্যই যেতে হবে।', en: 'I must go in order to register.' },
      { speaker: 'B', ko: '네, 대기 시간이 길 수 있어요.', bn: 'হ্যাঁ, অপেক্ষার সময় দীর্ঘ হতে পারে।', en: 'Yes, the wait may be long.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '여권 = ?', ['পাসপোর্ট', 'কার্ড', 'ছবি', 'তারিখ'], 0, '여권 মানে "পাসপোর্ট"।', '여권 means "passport".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "foreigner".', ['외국인', '출입국', '등록', '기간'], 0, '외국인 মানে "বিদেশি"।', '외국인 means "foreigner".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to visit".', ['방문하다', '예약하다', '발급', '대기'], 0, '방문하다 মানে "ঘুরে আসা / পরিদর্শন করা"।', '방문하다 means "to visit".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '받다 → "until I receive"', ['받을 때까지', '받ㄹ 때까지', '받는 때까지', '받은 때까지'], 0, '받 ব্যঞ্জনে শেষ, তাই 을 때까지।', '받 ends in a consonant, so 을 때까지.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '오다 → "until it comes"', ['올 때까지', '오을 때까지', '온 때까지', '오는 때까지'], 0, '오 স্বরে শেষ, তাই ㄹ 때까지।', '오 ends in a vowel, so ㄹ 때까지.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '등록하다 → "in order to register"', ['등록하기 위해서', '등록하는 위해서', '등록한 위해서', '등록하기를 위해서'], 0, 'মূল + 기 위해서।', 'Stem + 기 위해서.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '가족 → "for my family"', ['가족을 위해서', '가족를 위해서', '가족기 위해서', '가족은 위해서'], 0, '가족 ব্যঞ্জনে শেষ, তাই 을 위해서।', '가족 ends in a consonant, so 을 위해서.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 외국인 등록을 하러 왔어요.\nB: 여권하고 사진이 있어요?\nWhat does B ask for?', ['passport and photo', 'a ticket and a card', 'money', 'a letter'], 0, '여권 + 사진 = পাসপোর্ট আর ছবি।', '여권 and 사진 are passport and photo.'),
  ],
};
