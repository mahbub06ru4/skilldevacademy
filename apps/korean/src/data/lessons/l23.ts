import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l23';
// Lesson 23: 어른께는 두 손으로 물건을 드려야 돼요 (etiquette; grammar: -(으)시-, -아야/어야 되다/하다).
export const l23: Lesson = {
  id: U, unit: 23,
  objectives: ['Show respect to elders and teachers in words and actions', 'Use the honorific -(으)시-', 'Say what you must do with -아야/어야 되다/하다'],
  vocabulary: [
    vocab(U, 1, '어른', 'eoreun', 'বড়, গুরুজন', 'adult, elder', 'People', ['어른을 만나면 인사해요.', 'বড়দের সাথে দেখা হলে সালাম করি।', 'When I meet an elder I greet them.']),
    vocab(U, 2, '손', 'son', 'হাত', 'hand', 'Body', ['손을 씻어요.', 'হাত ধুই।', 'I wash my hands.']),
    vocab(U, 3, '물건', 'mulgeon', 'জিনিস', 'thing, goods', 'Things', ['물건을 드려요.', 'জিনিস দিই।', 'I give the thing.']),
    vocab(U, 4, '드리다', 'deurida', 'দেওয়া (সম্মানে)', 'to give (to an elder)', 'Verbs', ['물건을 드리고 인사해요.', 'জিনিস দিয়ে সালাম করি।', 'I give the thing and greet.']),
    vocab(U, 5, '선생님', 'seonsaengnim', 'শিক্ষক', 'teacher', 'People', ['선생님이 오세요.', 'শিক্ষক আসছেন।', 'The teacher is coming.']),
    vocab(U, 6, '인사하다', 'insahada', 'সালাম / অভিবাদন করা', 'to greet', 'Verbs', ['어른을 만나면 인사해요.', 'বড়দের সাথে দেখা হলে সালাম করি।', 'I greet elders when I meet them.']),
    vocab(U, 7, '존댓말', 'jondaenmal', 'সম্মানসূচক ভাষা', 'honorific speech', 'Language', ['어른에게 존댓말을 해요.', 'বড়দের সাথে সম্মানের ভাষায় কথা বলি।', 'I use honorific speech with elders.']),
    vocab(U, 8, '예절', 'yejeol', 'শিষ্টাচার', 'manners, etiquette', 'Culture', ['한국 예절이 중요해요.', 'কোরিয়ার শিষ্টাচার গুরুত্বপূর্ণ।', 'Korean etiquette is important.']),
    vocab(U, 9, '앉다', 'antda', 'বসা', 'to sit', 'Verbs', ['선생님이 앉으세요.', 'শিক্ষক বসছেন।', 'The teacher is sitting down.']),
    vocab(U, 10, '일어나다', 'ireonada', 'উঠা / ঘুম থেকে ওঠা', 'to get up', 'Verbs', ['아침에 일어나요.', 'সকালে উঠি।', 'I get up in the morning.']),
    vocab(U, 11, '공손하다', 'gongsonhada', 'বিনয়ী হওয়া', 'to be polite', 'States', ['학생이 공손해요.', 'ছাত্র বিনয়ী।', 'The student is polite.']),
    vocab(U, 12, '중요하다', 'jungyohada', 'গুরুত্বপূর্ণ হওয়া', 'to be important', 'States', ['예절이 중요해요.', 'শিষ্টাচার গুরুত্বপূর্ণ।', 'Manners are important.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Honorific: -(으)시-', form: 'Vowel stem + 시 / consonant stem + 으시, then the ending: 가다 → 가세요, 앉다 → 앉으세요',
      bn: 'সম্মান: বক্তা যার কাজকে সম্মান করেন তার ক্রিয়ায় বসে। স্বরে শেষ মূলের পরে 시 (오다 → 오세요), ব্যঞ্জনে 으시 (앉다 → 앉으세요)। অতীতে 셨어요 (가다 → 가셨어요)। নিজের কাজে ব্যবহার হয় না।',
      en: 'Shows respect to the person doing the action. Add 시 after a vowel stem (오다 → 오세요) or 으시 after a consonant stem (앉다 → 앉으세요). The past is 셨어요 (가다 → 가셨어요). Never use it for your own actions.',
      whenToUse: 'Talking about or to teachers, elders and bosses.',
      examples: [
        { ko: '선생님이 오세요.', bn: 'শিক্ষক আসছেন।', en: 'The teacher is coming.', kind: 'positive' },
        { ko: '어른이 앉으세요.', bn: 'বড় মানুষটি বসছেন।', en: 'The elder is sitting down.', kind: 'positive' },
        { ko: '사장님이 가셨어요.', bn: 'বস চলে গেছেন।', en: 'The boss has gone.', kind: 'positive' },
      ],
      commonMistakes: ['Using it for yourself: 제가 가세요 is wrong.', 'Writing 앉세요: 앉 ends in a consonant, so 앉으세요.'],
    }),
    grammar(U, 2, {
      name: 'Must: -아야/어야 되다/하다', form: 'Stem + 아야 (last vowel ㅏ or ㅗ) / 어야 (other) + 돼요 or 해요; 하다 → 해야 해요',
      bn: 'বাধ্যবাধকতা: "...করতেই হবে"। ㅏ বা ㅗ হলে 아야 (가다 → 가야 돼요), অন্যথায় 어야 (먹다 → 먹어야 돼요), 하다 → 해야 돼요। 돼요 আর 해요 একই অর্থ।',
      en: 'Says what you must do. Use 아야 after ㅏ or ㅗ (가다 → 가야 돼요), otherwise 어야 (먹다 → 먹어야 돼요); 하다 gives 해야 돼요. 돼요 and 해요 mean the same here.',
      whenToUse: 'Rules, duties and manners.',
      examples: [
        { ko: '어른께는 두 손으로 물건을 드려야 돼요.', bn: 'বড়দের দুই হাতে জিনিস দিতে হয়।', en: 'You must give things to elders with two hands.', kind: 'positive' },
        { ko: '일찍 일어나야 해요.', bn: 'তাড়াতাড়ি উঠতে হবে।', en: 'I must get up early.', kind: 'positive' },
        { ko: '인사해야 돼요.', bn: 'সালাম করতে হবে।', en: 'You must greet.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹아야: 먹 has ㅓ, so 먹어야.', 'Writing 하어야: 하다 becomes 해야.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Giving something to a teacher', lines: [
      { speaker: 'A', ko: '선생님께 물건을 드려요.', bn: 'শিক্ষককে জিনিস দিই।', en: 'I give a thing to the teacher.' },
      { speaker: 'B', ko: '두 손으로 드려야 돼요.', bn: 'দুই হাতে দিতে হবে।', en: 'You must give with two hands.' },
      { speaker: 'A', ko: '아, 그래요?', bn: 'ওহ, তাই?', en: 'Oh, really?' },
      { speaker: 'B', ko: '네, 예절이 중요해요.', bn: 'হ্যাঁ, শিষ্টাচার গুরুত্বপূর্ণ।', en: 'Yes, manners are important.' },
    ] },
    { id: 'd2', title: 'Honorific speech', lines: [
      { speaker: 'A', ko: '사장님이 오세요.', bn: 'বস আসছেন।', en: 'The boss is coming.' },
      { speaker: 'B', ko: '그럼 일어나야 해요.', bn: 'তাহলে উঠতে হবে।', en: 'Then we must stand up.' },
      { speaker: 'A', ko: '그리고 인사해요.', bn: 'আর সালাম করি।', en: 'And we greet.' },
      { speaker: 'B', ko: '네, 존댓말을 해야 돼요.', bn: 'হ্যাঁ, সম্মানের ভাষায় বলতে হবে।', en: 'Yes, we must use honorific speech.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '존댓말 = ?', ['সম্মানের ভাষা', 'শিষ্টাচার', 'শিক্ষক', 'জিনিস'], 0, '존댓말 মানে "সম্মানের ভাষা"; 예절 মানে "শিষ্টাচার"।', '존댓말 is "honorific speech"; 예절 is "etiquette".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "teacher".', ['어른', '선생님', '학생', '손님'], 1, '선생님 মানে "শিক্ষক"।', '선생님 means "teacher".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to sit".', ['앉다', '일어나다', '인사하다', '드리다'], 0, '앉다 মানে "বসা"।', '앉다 means "to sit".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '오다 → "The teacher comes." (honorific)', ['오세요', '와세요', '오으세요', '오어요'], 0, '오 স্বরে শেষ, তাই 시 + 어요 = 세요।', '오 ends in a vowel, so 시 + 어요 = 세요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '앉다 → "The elder sits." (honorific)', ['앉으세요', '앉세요', '앉시어요', '앉아세요'], 0, '앉 ব্যঞ্জনে শেষ, তাই 으세요।', '앉 ends in a consonant, so 으세요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → "I must go."', ['가야 돼요', '가어야 돼요', '갈야 돼요', '가면 돼요'], 0, '가 + 아야 সংকুচিত হয়ে 가야।', '가 plus 아야 contracts to 가야.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '먹다 → "I must eat."', ['먹어야 돼요', '먹아야 돼요', '먹야 돼요', '먹으야 돼요'], 0, '먹-এর স্বর ㅓ, তাই 어야।', '먹 has ㅓ, so 어야.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 선생님께 물건을 드려요.\nB: 두 손으로 드려야 돼요.\nHow must A give the thing?', ['with two hands', 'with one hand', 'quickly', 'without speaking'], 0, '두 손으로 = দুই হাতে।', '두 손으로 means "with two hands".'),
  ],
};
