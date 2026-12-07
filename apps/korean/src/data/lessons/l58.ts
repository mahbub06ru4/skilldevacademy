import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l58';
// Lesson 58: 체류 기간을 연장한 후에 꼭 신고해야 해 (stay period and reporting, language only).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (-(으)ㄹ 필요가 있다/없다, -거나).
// No deadlines, rules or penalties are stated. Always check the official immigration notice for the current rules.
export const l58: Lesson = {
  id: U, unit: 58,
  objectives: ['Understand the words about a period of stay and reporting', 'Say "need to" with -(으)ㄹ 필요가 있다/없다', 'Say "or" between verbs with -거나'],
  vocabulary: [
    vocab(U, 1, '체류', 'cheryu', 'অবস্থান (দেশে থাকা)', 'stay (in a country)', 'Immigration', ['체류 기한을 확인해요.', 'অবস্থানের সময়সীমা দেখি।', 'I check the period of stay.']),
    vocab(U, 2, '기한', 'gihan', 'সময়সীমা', 'deadline, time limit', 'Immigration', ['기한이 있어요.', 'সময়সীমা আছে।', 'There is a time limit.']),
    vocab(U, 3, '연장하다', 'yeonjanghada', 'বাড়ানো', 'to extend', 'Immigration', ['기간을 연장해요.', 'সময়কাল বাড়াই।', 'I extend the period.']),
    vocab(U, 4, '비자', 'bija', 'ভিসা', 'visa', 'Immigration', ['비자를 확인해요.', 'ভিসা দেখি।', 'I check the visa.']),
    vocab(U, 5, '만료되다', 'manryodoeda', 'মেয়াদ শেষ হওয়া', 'to expire', 'Immigration', ['비자가 만료되면 안 돼요.', 'ভিসার মেয়াদ শেষ হলে চলবে না।', 'The visa must not expire.']),
    vocab(U, 6, '출국하다', 'chulgukhada', 'দেশ ছাড়া', 'to leave the country', 'Immigration', ['한국에서 출국해요.', 'কোরিয়া থেকে দেশ ছাড়ি।', 'I leave Korea.']),
    vocab(U, 7, '입국하다', 'ipgukhada', 'দেশে প্রবেশ করা', 'to enter the country', 'Immigration', ['한국에 입국해요.', 'কোরিয়ায় প্রবেশ করি।', 'I enter Korea.']),
    vocab(U, 8, '잊다', 'itda', 'ভুলে যাওয়া', 'to forget', 'Verbs', ['날짜를 잊지 마세요.', 'তারিখ ভুলবেন না।', 'Do not forget the date.']),
    vocab(U, 9, '늦다', 'neutda', 'দেরি হওয়া', 'to be late', 'Verbs', ['늦지 마세요.', 'দেরি করবেন না।', 'Do not be late.']),
    vocab(U, 10, '온라인', 'ollain', 'অনলাইন', 'online', 'Procedure', ['온라인으로 신청해요.', 'অনলাইনে আবেদন করি।', 'I apply online.']),
    vocab(U, 11, '안내문', 'annaemun', 'বিজ্ঞপ্তি', 'notice', 'Procedure', ['안내문을 읽어요.', 'বিজ্ঞপ্তি পড়ি।', 'I read the notice.']),
    vocab(U, 12, '달력', 'dallyeok', 'ক্যালেন্ডার', 'calendar', 'Things', ['달력에 날짜를 써요.', 'ক্যালেন্ডারে তারিখ লিখি।', 'I write the date on the calendar.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Need to: -(으)ㄹ 필요가 있다/없다', form: 'Vowel stem + ㄹ 필요가 있어요 / consonant stem + 을 필요가 있어요; negative 없어요',
      bn: 'প্রয়োজন: "...করা দরকার / দরকার নেই"। স্বরে শেষ মূলের পরে ㄹ 필요가 있어요 (확인하다 → 확인할 필요가 있어요), ব্যঞ্জনে 을 필요가 있어요 (읽다 → 읽을 필요가 있어요)। দরকার না থাকলে 필요가 없어요।',
      en: 'Says whether something is necessary: "there is a need to ...". After a vowel stem add ㄹ 필요가 있어요 (확인하다 → 확인할 필요가 있어요); after a consonant stem add 을 필요가 있어요 (읽다 → 읽을 필요가 있어요). Use 필요가 없어요 for "no need".',
      whenToUse: 'Talking about what to check or not to worry about.',
      examples: [
        { ko: '체류 기한을 확인할 필요가 있어요.', bn: 'অবস্থানের সময়সীমা দেখা দরকার।', en: 'You need to check the period of stay.', kind: 'positive' },
        { ko: '안내문을 읽을 필요가 있어요.', bn: 'বিজ্ঞপ্তি পড়া দরকার।', en: 'You need to read the notice.', kind: 'positive' },
        { ko: '걱정할 필요가 없어요.', bn: 'চিন্তা করার দরকার নেই।', en: 'There is no need to worry.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 읽ㄹ 필요가: 읽 ends in a consonant, so 읽을 필요가.', 'Using it as a strong rule: it says "there is a need", it is not an official requirement.'],
    }),
    grammar(U, 2, {
      name: 'Or: -거나', form: 'Stem + 거나',
      bn: 'দুটি কাজের একটি: "...অথবা ..."। মূলের পরে 거나, স্বর বা ব্যঞ্জন যাই হোক। বিশেষ্যে (이)나 (Lesson 18) ব্যবহার করুন।',
      en: 'Offers a choice between two actions: "or". Add 거나 to the verb stem. For nouns use (이)나 (Lesson 18).',
      whenToUse: 'Giving two ways to do something.',
      examples: [
        { ko: '전화하거나 온라인으로 물어봐요.', bn: 'ফোন করি অথবা অনলাইনে জিজ্ঞাসা করি।', en: 'I phone or ask online.', kind: 'positive' },
        { ko: '사무소에 가거나 안내문을 읽어요.', bn: 'অফিসে যাই অথবা বিজ্ঞপ্তি পড়ি।', en: 'I go to the office or read the notice.', kind: 'positive' },
        { ko: '쉬거나 영화를 봐요.', bn: 'বিশ্রাম নিই অথবা সিনেমা দেখি।', en: 'I rest or watch a movie.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 전화하이나: for verbs use 거나.', 'Using it for "and then": that is -고.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Checking dates', lines: [
      { speaker: 'A', ko: '체류 기한을 확인할 필요가 있어요.', bn: 'অবস্থানের সময়সীমা দেখা দরকার।', en: 'You need to check the period of stay.' },
      { speaker: 'B', ko: '네, 달력에 날짜를 써 놓을게요.', bn: 'হ্যাঁ, ক্যালেন্ডারে তারিখ লিখে রাখব।', en: 'Yes, I will write the date on the calendar.' },
      { speaker: 'A', ko: '비자가 만료되기 전에 알아보세요.', bn: 'ভিসার মেয়াদ শেষ হওয়ার আগে খোঁজ নিন।', en: 'Find out before the visa expires.' },
      { speaker: 'B', ko: '알겠어요.', bn: 'বুঝেছি।', en: 'Understood.' },
    ] },
    { id: 'd2', title: 'How to ask', lines: [
      { speaker: 'A', ko: '어떻게 문의해요?', bn: 'কীভাবে জিজ্ঞাসা করব?', en: 'How do I enquire?' },
      { speaker: 'B', ko: '전화하거나 온라인으로 해요.', bn: 'ফোন করে অথবা অনলাইনে।', en: 'By phone or online.' },
      { speaker: 'A', ko: '안내문도 읽어 보세요.', bn: 'বিজ্ঞপ্তিও পড়ে দেখুন।', en: 'Read the notice as well.' },
      { speaker: 'B', ko: '네, 감사합니다.', bn: 'হ্যাঁ, ধন্যবাদ।', en: 'Yes, thank you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '기한 = ?', ['সময়সীমা', 'ভিসা', 'ক্যালেন্ডার', 'বিজ্ঞপ্তি'], 0, '기한 মানে "সময়সীমা"।', '기한 means "deadline".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to extend".', ['연장하다', '출국하다', '입국하다', '잊다'], 0, '연장하다 মানে "বাড়ানো"।', '연장하다 means "to extend".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to leave the country".', ['출국하다', '입국하다', '만료되다', '체류'], 0, '출국하다 মানে "দেশ ছাড়া"; 입국하다 প্রবেশ করা।', '출국하다 is "leave"; 입국하다 is "enter".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '확인하다 → "there is a need to check"', ['확인할 필요가 있어요', '확인하을 필요가 있어요', '확인한 필요가 있어요', '확인하는 필요가 있어요'], 0, '하 স্বরে শেষ, তাই ㄹ 필요가।', '하 ends in a vowel, so ㄹ 필요가.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '걱정하다 → "no need to worry"', ['걱정할 필요가 없어요', '걱정한 필요가 없어요', '걱정하을 필요가 없어요', '걱정해 필요가 없어요'], 0, '필요가 없어요 = দরকার নেই।', '필요가 없어요 means "no need".'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', 'Choose the correct form of "phone or ask".', ['전화하거나 물어봐요', '전화하이나 물어봐요', '전화하고나 물어봐요', '전화하서 물어봐요'], 0, 'ক্রিয়া + 거나।', 'Verb + 거나.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '쉬다 → "rest or ..."', ['쉬거나', '쉬이나', '쉬고나', '쉰거나'], 0, 'সঠিক রূপ: 쉬 + 거나।', '쉬 plus 거나.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 어떻게 문의해요?\nB: 전화하거나 온라인으로 해요.\nHow can A enquire?', ['by phone or online', 'only in person', 'by post', 'not at all'], 0, '전화하거나 온라인 = ফোন অথবা অনলাইন।', '전화하거나 온라인 means by phone or online.'),
  ],
};
