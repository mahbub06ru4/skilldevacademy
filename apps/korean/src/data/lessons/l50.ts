import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l50';
// Lesson 50: 열심히 해 준 덕분이에요 (praise and decisions; grammar: -(으)ㄴ 덕분에, -기로 하다).
export const l50: Lesson = {
  id: U, unit: 50,
  objectives: ['Thank and praise colleagues', 'Say "thanks to" with -(으)ㄴ 덕분에', 'Say a decision with -기로 하다'],
  vocabulary: [
    vocab(U, 1, '덕분', 'deokbun', 'সৌজন্যে / কল্যাণে', 'thanks (to), credit', 'Thanks', ['선배 덕분에 일을 배워요.', 'সিনিয়রের কল্যাণে কাজ শিখি।', 'Thanks to my senior I learn the work.']),
    vocab(U, 2, '감사하다', 'gamsahada', 'কৃতজ্ঞ হওয়া', 'to be thankful', 'Thanks', ['감사합니다.', 'ধন্যবাদ।', 'Thank you.']),
    vocab(U, 3, '칭찬하다', 'chingchanhada', 'প্রশংসা করা', 'to praise', 'Thanks', ['사장님이 칭찬해요.', 'বস প্রশংসা করেন।', 'The boss praises us.']),
    vocab(U, 4, '성과', 'seonggwa', 'সাফল্য', 'result, achievement', 'Work', ['성과가 좋아요.', 'সাফল্য ভালো।', 'The results are good.']),
    vocab(U, 5, '팀', 'tim', 'দল', 'team', 'Work', ['팀이 같이 일해요.', 'দল একসাথে কাজ করে।', 'The team works together.']),
    vocab(U, 6, '협력하다', 'hyeomnyeokhada', 'সহযোগিতা করা', 'to cooperate', 'Work', ['동료와 협력해요.', 'সহকর্মীর সাথে সহযোগিতা করি।', 'I cooperate with colleagues.']),
    vocab(U, 7, '도움', 'doum', 'সাহায্য', 'help', 'Thanks', ['도움이 필요해요.', 'সাহায্য দরকার।', 'I need help.']),
    vocab(U, 8, '결정하다', 'gyeoljeonghada', 'সিদ্ধান্ত নেওয়া', 'to decide', 'Decisions', ['오늘 결정해요.', 'আজ সিদ্ধান্ত নিই।', 'I decide today.']),
    vocab(U, 9, '목표', 'mokpyo', 'লক্ষ্য', 'goal', 'Decisions', ['목표가 있어요.', 'লক্ষ্য আছে।', 'I have a goal.']),
    vocab(U, 10, '달성하다', 'dalseonghada', 'অর্জন করা', 'to achieve', 'Decisions', ['목표를 달성해요.', 'লক্ষ্য অর্জন করি।', 'I achieve the goal.']),
    vocab(U, 11, '계획하다', 'gyehoekhada', 'পরিকল্পনা করা', 'to plan', 'Decisions', ['내일 일을 계획해요.', 'আগামীকালের কাজ পরিকল্পনা করি।', 'I plan tomorrow\'s work.']),
    vocab(U, 12, '기쁘다', 'gippeuda', 'আনন্দিত হওয়া', 'to be glad', 'Feelings', ['기쁘고 행복해요.', 'আনন্দিত ও সুখী।', 'I am glad and happy.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Thanks to: -(으)ㄴ 덕분에', form: 'Noun + 덕분에; past verb stem + ㄴ/은 덕분에',
      bn: 'কারো সাহায্যে ভালো ফল: "...র কল্যাণে"। বিশেষ্যের পরে 덕분에 (선배 덕분에)। ক্রিয়ার ক্ষেত্রে স্বরে শেষ মূলের পরে ㄴ 덕분에 (도와주다 → 도와준 덕분에), ব্যঞ্জনে 은 덕분에। শুধু ভালো ফলের জন্য।',
      en: 'Credits someone or something for a good result: "thanks to". After a noun add 덕분에 (선배 덕분에). After a verb stem add ㄴ 덕분에 (vowel: 도와주다 → 도와준 덕분에) or 은 덕분에 (consonant). Use it only for good results.',
      whenToUse: 'Thanking people and explaining success.',
      examples: [
        { ko: '열심히 해 준 덕분이에요.', bn: 'মন দিয়ে করেছেন বলেই হয়েছে।', en: 'It is thanks to your hard work.', kind: 'positive' },
        { ko: '선배 덕분에 일을 배웠어요.', bn: 'সিনিয়রের কল্যাণে কাজ শিখেছি।', en: 'Thanks to my senior I learned the work.', kind: 'positive' },
        { ko: '동료가 도와준 덕분에 끝났어요.', bn: 'সহকর্মী সাহায্য করেছে বলে শেষ হয়েছে।', en: 'Thanks to my colleague helping, it is finished.', kind: 'positive' },
      ],
      commonMistakes: ['Using it for a bad result: use 때문에 instead.', 'Writing 도와주ㄴ 덕분에: 주 ends in a vowel, so 도와준.'],
    }),
    grammar(U, 2, {
      name: 'Decide to: -기로 하다', form: 'Stem + 기로 했어요',
      bn: 'সিদ্ধান্ত বা চুক্তি: "...করব ঠিক করেছি"। মূলের পরে 기로 했어요 (সিদ্ধান্ত হয়ে গেছে), 기로 해요 (সিদ্ধান্ত নিচ্ছি)। ফলাফল স্থির হয়ে গেলে অতীত রূপই বেশি ব্যবহার হয়।',
      en: 'States a decision or an agreement: "decide to ...". Add 기로 했어요 to the stem (the past is most common because the decision is already made); 기로 해요 can state a decision being made now.',
      whenToUse: 'Saying what you and others have agreed on.',
      examples: [
        { ko: '같이 일하기로 했어요.', bn: 'একসাথে কাজ করব ঠিক করেছি।', en: 'We decided to work together.', kind: 'positive' },
        { ko: '목표를 달성하기로 했어요.', bn: 'লক্ষ্য অর্জন করব ঠিক করেছি।', en: 'We decided to achieve the goal.', kind: 'positive' },
        { ko: '내일 회식에 가기로 했어요.', bn: 'আগামীকাল অফিস ডিনারে যাব ঠিক করেছি।', en: 'I decided to go to the staff dinner tomorrow.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 가기를 했어요: the set form is 가기로 했어요.', 'Using it for a guess: it is a decision.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Thank you', lines: [
      { speaker: 'A', ko: '이번 달 성과가 좋아요.', bn: 'এই মাসের সাফল্য ভালো।', en: 'This month\'s results are good.' },
      { speaker: 'B', ko: '열심히 해 준 덕분이에요.', bn: 'মন দিয়ে করেছেন বলেই।', en: 'It is thanks to your hard work.' },
      { speaker: 'A', ko: '아니에요, 팀 덕분이에요.', bn: 'না, দলের কল্যাণে।', en: 'No, it is thanks to the team.' },
      { speaker: 'B', ko: '모두 감사합니다.', bn: 'সবাইকে ধন্যবাদ।', en: 'Thank you, everyone.' },
    ] },
    { id: 'd2', title: 'A decision', lines: [
      { speaker: 'A', ko: '다음 목표를 결정했어요?', bn: 'পরের লক্ষ্য ঠিক করেছেন?', en: 'Have you decided the next goal?' },
      { speaker: 'B', ko: '네, 같이 협력하기로 했어요.', bn: 'হ্যাঁ, একসাথে সহযোগিতা করব ঠিক করেছি।', en: 'Yes, we decided to cooperate.' },
      { speaker: 'A', ko: '목표를 달성하면 기쁘겠어요.', bn: 'লক্ষ্য অর্জন করলে আনন্দ হবে।', en: 'We will be glad if we achieve it.' },
      { speaker: 'B', ko: '네, 열심히 해요.', bn: 'হ্যাঁ, মন দিয়ে করি।', en: 'Yes, let us work hard.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '목표 = ?', ['লক্ষ্য', 'সাফল্য', 'সাহায্য', 'দল'], 0, '목표 মানে "লক্ষ্য"; 성과 মানে "সাফল্য"।', '목표 is "goal"; 성과 is "result".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to praise".', ['칭찬하다', '감사하다', '결정하다', '계획하다'], 0, '칭찬하다 মানে "প্রশংসা করা"।', '칭찬하다 means "to praise".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to cooperate".', ['협력하다', '달성하다', '기쁘다', '도움'], 0, '협력하다 মানে "সহযোগিতা করা"।', '협력하다 means "to cooperate".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '선배 → "thanks to my senior"', ['선배 덕분에', '선배 때문에', '선배는 덕분에', '선배를 덕분에'], 0, 'ভালো ফলের জন্য 덕분에।', '덕분에 is for good results.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '도와주다 → "thanks to helping"', ['도와준 덕분에', '도와주은 덕분에', '도와주는 덕분에', '도와줄 덕분에'], 0, '주 স্বরে শেষ, তাই ㄴ।', '주 ends in a vowel, so ㄴ.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '일하다 → "We decided to work."', ['일하기로 했어요', '일하기를 했어요', '일하는 했어요', '일한기로 했어요'], 0, '기로 했어요 সরাসরি মূলের পরে।', '기로 했어요 follows the stem directly.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which is for a bad result?', ['-기 때문에', '-(으)ㄴ 덕분에', '-기로 하다', '-(으)ㄹ게요'], 0, 'খারাপ ফলের কারণে 때문에; 덕분에 শুধু ভালো ফলে।', '덕분에 is only for good results.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 성과가 좋아요.\nB: 열심히 해 준 덕분이에요.\nWhat does B give credit to?', ['the hard work', 'the weather', 'the boss only', 'luck'], 0, '열심히 해 준 덕분 = মন দিয়ে করার কল্যাণে।', '덕분 gives credit to the hard work.'),
  ],
};
