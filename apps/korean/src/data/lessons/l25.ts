import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l25';
// Lesson 25: 일요일마다 교회에 가요 (worship, habits and wishes; grammar: 마다, -았으면/었으면 좋겠다).
export const l25: Lesson = {
  id: U, unit: 25,
  objectives: ['Say what you do every day, week or Sunday', 'Name places of worship and talk about religion politely', 'Express a wish with -았으면/었으면 좋겠다'],
  vocabulary: [
    vocab(U, 1, '교회', 'gyohoe', 'গির্জা', 'church', 'Worship', ['일요일마다 교회에 가요.', 'প্রতি রবিবার গির্জায় যাই।', 'I go to church every Sunday.']),
    vocab(U, 2, '사원', 'sawon', 'মন্দির / মসজিদ (이슬람 사원)', 'temple, mosque', 'Worship', ['금요일마다 이슬람 사원에 가요.', 'প্রতি শুক্রবার মসজিদে যাই।', 'I go to the mosque every Friday.']),
    vocab(U, 3, '종교', 'jonggyo', 'ধর্ম', 'religion', 'Worship', ['종교가 있어요?', 'আপনার কি ধর্ম আছে?', 'Do you have a religion?']),
    vocab(U, 4, '기도하다', 'gidohada', 'প্রার্থনা করা', 'to pray', 'Worship', ['매일 기도해요.', 'প্রতিদিন প্রার্থনা করি।', 'I pray every day.']),
    vocab(U, 5, '금요일', 'geumyoil', 'শুক্রবার', 'Friday', 'Time', ['금요일마다 사원에 가요.', 'প্রতি শুক্রবার সেখানে যাই।', 'I go there every Friday.']),
    vocab(U, 6, '매일', 'maeil', 'প্রতিদিন', 'every day', 'Time', ['매일 운동해요.', 'প্রতিদিন ব্যায়াম করি।', 'I exercise every day.']),
    vocab(U, 7, '매주', 'maeju', 'প্রতি সপ্তাহে', 'every week', 'Time', ['매주 모임이 있어요.', 'প্রতি সপ্তাহে সভা হয়।', 'There is a meeting every week.']),
    vocab(U, 8, '모임', 'moim', 'সভা / জমায়েত', 'gathering, meeting', 'Social', ['매주 모임이 있어요.', 'প্রতি সপ্তাহে সভা হয়।', 'There is a meeting every week.']),
    vocab(U, 9, '고향', 'gohyang', 'জন্মস্থান / নিজের এলাকা', 'hometown', 'Social', ['고향에 가고 싶어요.', 'নিজের এলাকায় যেতে চাই।', 'I want to go to my hometown.']),
    vocab(U, 10, '건강', 'geongang', 'স্বাস্থ্য', 'health', 'Wishes', ['건강이 좋아요.', 'স্বাস্থ্য ভালো।', 'My health is good.']),
    vocab(U, 11, '돈', 'don', 'টাকা', 'money', 'Wishes', ['돈이 많아요.', 'অনেক টাকা আছে।', 'I have a lot of money.']),
    vocab(U, 12, '잘하다', 'jalhada', 'ভালো করা / দক্ষ হওয়া', 'to be good at', 'Wishes', ['한국어를 잘해요.', 'কোরিয়ান ভালো বলি।', 'I speak Korean well.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Every: 마다', form: 'Time noun + 마다',
      bn: '"প্রতি ...": সময়ের শব্দের পরে 마다 বসে। 일요일마다 = প্রতি রবিবার, 날마다 = প্রতিদিন, 주말마다 = প্রতি সপ্তাহান্তে।',
      en: 'Means "every". Add 마다 to a time word: 일요일마다 (every Sunday), 날마다 (every day), 주말마다 (every weekend).',
      whenToUse: 'Describing regular habits and routines.',
      examples: [
        { ko: '일요일마다 교회에 가요.', bn: 'প্রতি রবিবার গির্জায় যাই।', en: 'I go to church every Sunday.', kind: 'positive' },
        { ko: '금요일마다 이슬람 사원에 가요.', bn: 'প্রতি শুক্রবার মসজিদে যাই।', en: 'I go to the mosque every Friday.', kind: 'positive' },
        { ko: '주말마다 친구를 만나요.', bn: 'প্রতি সপ্তাহান্তে বন্ধুর সাথে দেখা করি।', en: 'I meet friends every weekend.', kind: 'positive' },
      ],
      commonMistakes: ['Adding 에 as well: 일요일마다에 is wrong.', 'Using 마다 after a person for "each person" is a different use; here it follows time words.'],
    }),
    grammar(U, 2, {
      name: 'I wish: -았으면/었으면 좋겠다', form: 'Stem + 았으면 (last vowel ㅏ or ㅗ) / 었으면 (other) + 좋겠어요; 하다 → 했으면 좋겠어요',
      bn: 'ইচ্ছা বা আশা: "...হলে ভালো হতো"। ㅏ বা ㅗ হলে 았으면 (가다 → 갔으면), অন্যথায় 었으면 (먹다 → 먹었으면), 하다 → 했으면 좋겠어요।',
      en: 'Expresses a wish or hope: "I wish ..." / "It would be good if ...". Use 았으면 after ㅏ or ㅗ (가다 → 갔으면), otherwise 었으면 (먹다 → 먹었으면); 하다 gives 했으면 좋겠어요.',
      whenToUse: 'Talking about hopes for health, work and family.',
      examples: [
        { ko: '고향에 갔으면 좋겠어요.', bn: 'নিজের এলাকায় যেতে পারলে ভালো হতো।', en: 'I wish I could go to my hometown.', kind: 'positive' },
        { ko: '돈이 많았으면 좋겠어요.', bn: 'অনেক টাকা থাকলে ভালো হতো।', en: 'I wish I had a lot of money.', kind: 'positive' },
        { ko: '한국어를 잘했으면 좋겠어요.', bn: 'কোরিয়ান ভালো বলতে পারলে ভালো হতো।', en: 'I wish I spoke Korean well.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 가았으면: 가 + 았 contracts to 갔.', 'Using it for a plan: for plans use -(으)ㄹ 거예요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Every week', lines: [
      { speaker: 'A', ko: '일요일마다 뭐 해요?', bn: 'প্রতি রবিবার কী করেন?', en: 'What do you do every Sunday?' },
      { speaker: 'B', ko: '교회에 가요. 매주 모임이 있어요.', bn: 'গির্জায় যাই। প্রতি সপ্তাহে সভা হয়।', en: 'I go to church. There is a meeting every week.' },
      { speaker: 'A', ko: '저는 금요일마다 사원에 가요.', bn: 'আমি প্রতি শুক্রবার মসজিদে যাই।', en: 'I go to the temple or mosque every Friday.' },
      { speaker: 'B', ko: '아, 그래요?', bn: 'ওহ, তাই?', en: 'Oh, really?' },
    ] },
    { id: 'd2', title: 'Wishes', lines: [
      { speaker: 'A', ko: '무엇이 제일 필요해요?', bn: 'সবচেয়ে কী দরকার?', en: 'What do you need most?' },
      { speaker: 'B', ko: '한국어를 잘했으면 좋겠어요.', bn: 'কোরিয়ান ভালো বলতে পারলে ভালো হতো।', en: 'I wish I spoke Korean well.' },
      { speaker: 'A', ko: '저는 고향에 갔으면 좋겠어요.', bn: 'আমি নিজের এলাকায় যেতে চাই।', en: 'I wish I could go to my hometown.' },
      { speaker: 'B', ko: '건강하게 지내세요.', bn: 'সুস্থ থাকুন।', en: 'Stay healthy.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '고향 = ?', ['নিজের এলাকা', 'গির্জা', 'ধর্ম', 'স্বাস্থ্য'], 0, '고향 মানে "নিজের এলাকা, জন্মস্থান"।', '고향 means "hometown".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "every week".', ['매일', '매주', '금요일', '모임'], 1, '매주 মানে "প্রতি সপ্তাহে"।', '매주 means "every week".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "religion".', ['종교', '교회', '건강', '돈'], 0, '종교 মানে "ধর্ম"।', '종교 means "religion".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '일요일( ) 교회에 가요. (every Sunday)', ['마다', '에서', '이나', '까지'], 0, '"প্রতি" বোঝাতে 마다।', '마다 means "every".'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', 'Which is correct?', ['주말마다 친구를 만나요.', '주말마다에 친구를 만나요.', '주말을마다 친구를 만나요.', '주말마다는에 만나요.'], 0, '마다-এর পরে 에 বসে না।', '에 does not follow 마다.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가다 → "I wish I could go."', ['갔으면 좋겠어요', '가았으면 좋겠어요', '가었으면 좋겠어요', '갈으면 좋겠어요'], 0, '가 + 았 সংকুচিত হয়ে 갔।', '가 plus 았 contracts to 갔.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '잘하다 → "I wish I were good (at it)."', ['잘했으면 좋겠어요', '잘하았으면 좋겠어요', '잘하었으면 좋겠어요', '잘해면 좋겠어요'], 0, '하다 ক্রিয়ায় 했으면।', '하다 becomes 했으면.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 일요일마다 뭐 해요?\nB: 교회에 가요.\nWhere does B go on Sundays?', ['church', 'the bank', 'the park', 'the hospital'], 0, '교회 = গির্জা।', '교회 means "church".'),
  ],
};
