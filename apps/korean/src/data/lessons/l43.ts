import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l43';
// Lesson 43: 철근을 옮겨 놓으세요 (building site; grammar: -아/어 놓다, -지요).
export const l43: Lesson = {
  id: U, unit: 43,
  objectives: ['Name common building-site materials', 'Say "do it and leave it" with -아/어 놓다', 'Use -지요 for a soft suggestion or a check'],
  vocabulary: [
    vocab(U, 1, '철근', 'cheolgeun', 'রড', 'rebar, steel bar', 'Site', ['철근이 많아요.', 'রড অনেক।', 'There is a lot of rebar.']),
    vocab(U, 2, '시멘트', 'simenteu', 'সিমেন্ট', 'cement', 'Site', ['시멘트를 옮겨요.', 'সিমেন্ট সরাই।', 'I move the cement.']),
    vocab(U, 3, '벽돌', 'byeokdol', 'ইট', 'brick', 'Site', ['벽돌을 쌓아요.', 'ইট সাজাই।', 'I stack bricks.']),
    vocab(U, 4, '현장', 'hyeonjang', 'কাজের স্থান', 'work site', 'Site', ['현장에서 일해요.', 'কাজের স্থানে কাজ করি।', 'I work on the site.']),
    vocab(U, 5, '자재', 'jajae', 'নির্মাণ সামগ্রী', 'materials', 'Site', ['자재가 있어요.', 'সামগ্রী আছে।', 'There are materials.']),
    vocab(U, 6, '옮기다', 'omgida', 'সরানো', 'to move, to carry', 'Verbs', ['철근을 옮기고 쉬어요.', 'রড সরিয়ে বিশ্রাম নিই।', 'I move the rebar and rest.']),
    vocab(U, 7, '쌓다', 'ssata', 'স্তূপ করা', 'to stack', 'Verbs', ['벽돌을 쌓아요.', 'ইট সাজাই।', 'I stack bricks.']),
    vocab(U, 8, '두다', 'duda', 'রাখা', 'to put, to leave', 'Verbs', ['자재를 여기에 두세요.', 'সামগ্রী এখানে রাখুন।', 'Please put the materials here.']),
    vocab(U, 9, '안전모', 'anjeonmo', 'হেলমেট', 'safety helmet', 'Site', ['안전모가 있어요.', 'হেলমেট আছে।', 'There is a helmet.']),
    vocab(U, 10, '크레인', 'keurein', 'ক্রেন', 'crane', 'Site', ['크레인이 있어요.', 'ক্রেন আছে।', 'There is a crane.']),
    vocab(U, 11, '위', 'wi', 'উপরে', 'above, top', 'Positions', ['위에 놓아요.', 'উপরে রাখি।', 'I put it on top.']),
    vocab(U, 12, '아래', 'arae', 'নিচে', 'below, under', 'Positions', ['아래에 있어요.', 'নিচে আছে।', 'It is below.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Do and leave: -아/어 놓다', form: 'Stem + 아 놓다 (ㅏ or ㅗ) / 어 놓다 (other); 하다 → 해 놓다',
      bn: 'কাজ করে অবস্থায় রেখে দেওয়া: "...করে রাখা"। ㅏ বা ㅗ হলে 아 놓다 (쌓다 → 쌓아 놓아요), অন্যথায় 어 놓다 (옮기다 → 옮겨 놓아요), 하다 → 해 놓다।',
      en: 'Means doing something and leaving it that way: "do it and put it/keep it". Use 아 놓다 after ㅏ or ㅗ (쌓다 → 쌓아 놓아요), otherwise 어 놓다 (옮기다 → 옮겨 놓아요); 하다 gives 해 놓다.',
      whenToUse: 'Preparing things in advance and leaving them ready.',
      examples: [
        { ko: '철근을 옮겨 놓으세요.', bn: 'রড সরিয়ে রাখুন।', en: 'Please move the rebar and leave it there.', kind: 'positive' },
        { ko: '벽돌을 쌓아 놓아요.', bn: 'ইট সাজিয়ে রাখি।', en: 'I stack the bricks and leave them.', kind: 'positive' },
        { ko: '문을 열어 놓지 마세요.', bn: 'দরজা খুলে রাখবেন না।', en: 'Please do not leave the door open.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 옮기어 놓다 in speech: it contracts to 옮겨 놓다.', 'Confusing it with -아/어 보다 (try): 놓다 means "leave it done".'],
    }),
    grammar(U, 2, {
      name: 'Soft suggestion: -지요', form: 'Stem + 지요',
      bn: 'নরম প্রস্তাব বা নিশ্চিত করা: "...করি, তাই না?"। মূলের পরে 지요। Lesson 19-এ নিশ্চিত করা শিখেছেন; এখানে নরম প্রস্তাব হিসেবেও আসে।',
      en: 'Besides checking (Lesson 19), -지요 makes a gentle suggestion: "let us ..., shall we?". Add 지요 to the stem.',
      whenToUse: 'Polite team suggestions on the site.',
      examples: [
        { ko: '자재는 여기에 두지요.', bn: 'সামগ্রী এখানে রাখি, কেমন?', en: 'Let us leave the materials here, shall we?', kind: 'positive' },
        { ko: '같이 옮기지요.', bn: 'একসাথে সরাই, কেমন?', en: 'Let us carry it together, shall we?', kind: 'positive' },
        { ko: '현장이 위험하지요?', bn: 'কাজের স্থান বিপজ্জনক, তাই না?', en: 'The site is dangerous, right?', kind: 'question' },
      ],
      commonMistakes: ['Using it with a stranger as an order: it is a soft suggestion.', 'Writing 두요지: the order is stem + 지요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Moving materials', lines: [
      { speaker: 'A', ko: '철근을 어디에 두어요?', bn: 'রড কোথায় রাখব?', en: 'Where do I put the rebar?' },
      { speaker: 'B', ko: '여기에 옮겨 놓으세요.', bn: 'এখানে সরিয়ে রাখুন।', en: 'Move it here and leave it.' },
      { speaker: 'A', ko: '벽돌도요?', bn: 'ইটও?', en: 'And the bricks?' },
      { speaker: 'B', ko: '벽돌은 아래에 쌓아 놓지요.', bn: 'ইট নিচে সাজিয়ে রাখি।', en: 'Let us stack the bricks below.' },
    ] },
    { id: 'd2', title: 'Safety first', lines: [
      { speaker: 'A', ko: '현장이 위험하지요?', bn: 'কাজের স্থান বিপজ্জনক, তাই না?', en: 'The site is dangerous, right?' },
      { speaker: 'B', ko: '네, 안전모를 꼭 쓰세요.', bn: 'হ্যাঁ, হেলমেট অবশ্যই পরুন।', en: 'Yes, be sure to wear a helmet.' },
      { speaker: 'A', ko: '크레인 아래에 가지 마세요.', bn: 'ক্রেনের নিচে যাবেন না।', en: 'Do not go under the crane.' },
      { speaker: 'B', ko: '알겠어요.', bn: 'বুঝেছি।', en: 'Understood.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '벽돌 = ?', ['ইট', 'রড', 'সিমেন্ট', 'ক্রেন'], 0, '벽돌 মানে "ইট"; 철근 মানে "রড"।', '벽돌 is "brick"; 철근 is "rebar".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to move, to carry".', ['쌓다', '두다', '옮기다', '위'], 2, '옮기다 মানে "সরানো"।', '옮기다 means "to move".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "below".', ['위', '아래', '현장', '자재'], 1, '아래 মানে "নিচে"; 위 উপরে।', '아래 is "below"; 위 is "above".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '쌓다 → "stack and leave"', ['쌓아 놓다', '쌓어 놓다', '쌓 놓다', '쌓은 놓다'], 0, '쌓-এর স্বর ㅏ, তাই 아 놓다।', '쌓 has ㅏ, so 아 놓다.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '옮기다 → "Please move and leave it."', ['옮겨 놓으세요', '옮기아 놓으세요', '옮긴 놓으세요', '옮기 놓으세요'], 0, 'সঠিক রূপ: 옮기 + 어 → 옮겨।', '옮기 plus 어 contracts to 옮겨.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '열다 → "Do not leave it open."', ['열어 놓지 마세요', '열아 놓지 마세요', '열고 놓지 마세요', '열어서 놓지 마세요'], 0, '열-এর স্বর ㅕ, তাই 어 놓다।', '열 has ㅕ, so 어 놓다.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which is a gentle suggestion?', ['같이 옮기지요.', '같이 옮겼어요.', '같이 옮기고요.', '같이 옮겨요 지.'], 0, '지요 = নরম প্রস্তাব।', '지요 gives a gentle suggestion.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 철근을 어디에 두어요?\nB: 여기에 옮겨 놓으세요.\nWhere does B want the rebar?', ['here', 'on top', 'outside', 'at the office'], 0, '여기 = এখানে।', '여기 means "here".'),
  ],
};
