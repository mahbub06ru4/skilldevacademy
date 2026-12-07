import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l21';
// Lesson 21: 상 차리는 것을 도와줄까요? (setting the table; grammar: -는데/-(으)ㄴ데, -(으)ㄹ까요).
export const l21: Lesson = {
  id: U, unit: 21,
  objectives: ['Name things on the table and the steps of preparing a meal', 'Give background with -는데/-(으)ㄴ데', 'Offer help with -(으)ㄹ까요?'],
  vocabulary: [
    vocab(U, 1, '상', 'sang', 'খাবারের টেবিল', 'table (for a meal)', 'Table', ['상을 차려요.', 'খাবারের টেবিল সাজাই।', 'I set the table.']),
    vocab(U, 2, '차리다', 'charida', 'সাজানো (খাবার)', 'to set out, to prepare (a meal)', 'Verbs', ['상을 차리세요.', 'টেবিল সাজান।', 'Please set the table.']),
    vocab(U, 3, '숟가락', 'sutgarak', 'চামচ', 'spoon', 'Table', ['숟가락을 놓아요.', 'চামচ রাখি।', 'I put down the spoon.']),
    vocab(U, 4, '젓가락', 'jeotgarak', 'চপস্টিক', 'chopsticks', 'Table', ['젓가락도 놓아요.', 'চপস্টিকও রাখি।', 'I put down the chopsticks too.']),
    vocab(U, 5, '그릇', 'geureut', 'বাটি / পাত্র', 'bowl, dish', 'Table', ['그릇이 많아요.', 'অনেক বাটি আছে।', 'There are many bowls.']),
    vocab(U, 6, '반찬', 'banchan', 'পাশের খাবার', 'side dishes', 'Food', ['반찬을 준비해요.', 'পাশের খাবার তৈরি করি।', 'I prepare the side dishes.']),
    vocab(U, 7, '국', 'guk', 'স্যুপ / ঝোল', 'soup', 'Food', ['국이 짜요.', 'স্যুপ নোনতা।', 'The soup is salty.']),
    vocab(U, 8, '접시', 'jeopsi', 'প্লেট', 'plate', 'Table', ['접시를 닦아요.', 'প্লেট মুছি।', 'I wipe the plate.']),
    vocab(U, 9, '준비하다', 'junbihada', 'প্রস্তুত করা', 'to prepare', 'Verbs', ['저녁을 준비해요.', 'রাতের খাবার তৈরি করি।', 'I prepare dinner.']),
    vocab(U, 10, '놓다', 'nota', 'রাখা', 'to put, to place', 'Verbs', ['상에 접시를 놓아요.', 'টেবিলে প্লেট রাখি।', 'I put plates on the table.']),
    vocab(U, 11, '손님', 'sonnim', 'অতিথি', 'guest', 'People', ['손님이 와요.', 'অতিথি আসেন।', 'A guest is coming.']),
    vocab(U, 12, '끓이다', 'kkeurita', 'ফোটানো', 'to boil, to simmer', 'Verbs', ['국을 끓이고 반찬을 준비해요.', 'স্যুপ ফুটিয়ে পাশের খাবার তৈরি করি।', 'I boil the soup and prepare side dishes.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Background or contrast: -는데/-(으)ㄴ데', form: 'Verb stem + 는데; adjective stem + ㄴ데 (vowel) / 은데 (consonant); 있다/없다 + 는데',
      bn: 'পরের কথার পটভূমি বা বৈপরীত্য: "...কিন্তু / ...তো"। ক্রিয়ার মূলে 는데, বিশেষণের মূলে ㄴ데 (바쁘다 → 바쁜데) বা 은데 (많다 → 많은데)। 있다/없다-র সাথে 는데।',
      en: 'Gives background for what follows, or a mild contrast ("..., but ..."). Use 는데 after verbs, ㄴ데 after vowel-final adjectives and 은데 after consonant-final adjectives; 있다 and 없다 take 는데.',
      whenToUse: 'Setting the scene before an offer or question.',
      examples: [
        { ko: '국을 끓이는데 도와줄까요?', bn: 'আমি স্যুপ ফোটাচ্ছি, সাহায্য করবেন?', en: 'I am boiling the soup; will you help?', kind: 'question' },
        { ko: '반찬이 많은데 같이 먹을까요?', bn: 'পাশের খাবার অনেক আছে, একসাথে খাব?', en: 'There are many side dishes; shall we eat together?', kind: 'question' },
        { ko: '음식은 맛있는데 짜요.', bn: 'খাবার সুস্বাদু, কিন্তু নোনতা।', en: 'The food is delicious, but salty.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 많ㄴ데: 많다 ends in a consonant, so 많은데.', 'Using ㄴ데 after a verb: verbs take 는데 (끓이는데).'],
    }),
    grammar(U, 2, {
      name: 'Offering help: -(으)ㄹ까요?', form: 'Vowel stem + ㄹ까요? / consonant stem + 을까요?',
      bn: 'সাহায্যের প্রস্তাব: "আমি কি ...ব?"। স্বরে শেষ মূলের পরে ㄹ까요 (도와주다 → 도와줄까요), ব্যঞ্জনে 을까요 (닦다 → 닦을까요)। একই রূপ "আমরা কি ...ব?" প্রস্তাবেও আসে।',
      en: 'Offers to do something: "Shall I ...?" The same form also suggests "Shall we ...?" (Lesson 13). Use ㄹ까요 after a vowel stem (도와주다 → 도와줄까요) and 을까요 after a consonant stem (닦다 → 닦을까요).',
      whenToUse: 'Offering to help with the table or the dishes.',
      examples: [
        { ko: '상 차리는 것을 도와줄까요?', bn: 'টেবিল সাজাতে সাহায্য করব?', en: 'Shall I help set the table?', kind: 'question' },
        { ko: '접시를 닦을까요?', bn: 'প্লেট মুছব?', en: 'Shall I wipe the plates?', kind: 'question' },
        { ko: '숟가락을 놓을까요?', bn: 'চামচ রাখব?', en: 'Shall I put down the spoons?', kind: 'question' },
      ],
      commonMistakes: ['Writing 닦ㄹ까요: 닦 ends in a consonant, so 닦을까요.', 'Mixing it up with -(으)ㄹ게요: ㄹ까요 asks, ㄹ게요 promises.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Setting the table', lines: [
      { speaker: 'A', ko: '손님이 오는데 상을 차려요.', bn: 'অতিথি আসছেন, তাই টেবিল সাজাই।', en: 'A guest is coming, so I set the table.' },
      { speaker: 'B', ko: '도와줄까요?', bn: 'সাহায্য করব?', en: 'Shall I help?' },
      { speaker: 'A', ko: '네, 숟가락하고 젓가락을 놓아 주세요.', bn: 'হ্যাঁ, চামচ আর চপস্টিক রাখুন।', en: 'Yes, please put down the spoons and chopsticks.' },
      { speaker: 'B', ko: '네, 놓을게요.', bn: 'হ্যাঁ, রাখছি।', en: 'Yes, I will put them down.' },
    ] },
    { id: 'd2', title: 'The soup', lines: [
      { speaker: 'A', ko: '국을 끓이는데 짜요.', bn: 'স্যুপ ফোটাচ্ছি, নোনতা হয়েছে।', en: 'I am boiling the soup, but it is salty.' },
      { speaker: 'B', ko: '반찬은 맛있어요.', bn: 'পাশের খাবার সুস্বাদু।', en: 'The side dishes are delicious.' },
      { speaker: 'A', ko: '그릇을 닦을까요?', bn: 'বাটি মুছব?', en: 'Shall I wipe the bowls?' },
      { speaker: 'B', ko: '네, 부탁해요.', bn: 'হ্যাঁ, অনুরোধ করছি।', en: 'Yes, please.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '젓가락 = ?', ['চপস্টিক', 'চামচ', 'প্লেট', 'বাটি'], 0, '젓가락 মানে "চপস্টিক"; 숟가락 মানে "চামচ"।', '젓가락 is "chopsticks"; 숟가락 is "spoon".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "guest".', ['손님', '반찬', '접시', '국'], 0, '손님 মানে "অতিথি"।', '손님 means "guest".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to set out a meal".', ['놓다', '차리다', '끓이다', '준비하다'], 1, '차리다 মানে "খাবার সাজানো"।', '차리다 means "to set out a meal".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '끓이다 → "I am boiling, and ..."', ['끓이는데', '끓인데', '끓이은데', '끓이ㄴ데'], 0, 'ক্রিয়ার মূলে 는데।', 'A verb stem takes 는데.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '많다 → "there are many, and ..."', ['많은데', '많는데', '많ㄴ데', '많데'], 0, '많 ব্যঞ্জনে শেষ বিশেষণ, তাই 은데।', '많 is a consonant-final adjective, so 은데.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '닦다 → "Shall I wipe?"', ['닦을까요?', '닦ㄹ까요?', '닦는까요?', '닦어까요?'], 0, '닦 ব্যঞ্জনে শেষ, তাই 을까요।', '닦 ends in a consonant, so 을까요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '도와주다 → "Shall I help?"', ['도와줄까요?', '도와주을까요?', '도와주까요?', '도와준까요?'], 0, '주 স্বরে শেষ, তাই ㄹ까요।', '주 ends in a vowel, so ㄹ까요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 손님이 오는데 상을 차려요.\nB: 도와줄까요?\nWhat does B offer?', ['to help', 'to leave', 'to order food', 'to buy a ticket'], 0, 'B সাহায্যের প্রস্তাব দেয়।', 'B offers to help.'),
  ],
};
