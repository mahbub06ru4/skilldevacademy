import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l47';
// Lesson 47: 재고를 파악하는 것이 중요해요 (stock and inventory; grammar: -는 것이 중요하다, -(으)ㄹ 것이다).
export const l47: Lesson = {
  id: U, unit: 47,
  objectives: ['Talk about stock, a warehouse and records', 'Say what is important with -는 것이 중요하다', 'Say what will happen or is probably so with -(으)ㄹ 것이다'],
  vocabulary: [
    vocab(U, 1, '재고', 'jaego', 'মজুত', 'stock, inventory', 'Warehouse', ['재고가 있어요.', 'মজুত আছে।', 'There is stock.']),
    vocab(U, 2, '파악하다', 'paakhada', 'বুঝে নেওয়া / হিসাব রাখা', 'to grasp, to keep track of', 'Warehouse', ['재고를 파악해요.', 'মজুতের হিসাব রাখি।', 'I keep track of the stock.']),
    vocab(U, 3, '창고', 'changgo', 'গুদাম', 'warehouse', 'Warehouse', ['창고에 있어요.', 'গুদামে আছে।', 'It is in the warehouse.']),
    vocab(U, 4, '입고', 'ipgo', 'গুদামে আসা (মাল)', 'goods in, receipt', 'Warehouse', ['입고를 확인해요.', 'আগত মাল দেখি।', 'I check the incoming goods.']),
    vocab(U, 5, '출고', 'chulgo', 'গুদাম থেকে বের করা', 'goods out, dispatch', 'Warehouse', ['출고를 해요.', 'মাল বের করি।', 'I send goods out.']),
    vocab(U, 6, '수량', 'suryang', 'পরিমাণ', 'quantity', 'Warehouse', ['수량이 맞아요.', 'পরিমাণ ঠিক আছে।', 'The quantity is right.']),
    vocab(U, 7, '기록하다', 'girokhada', 'লিখে রাখা', 'to record', 'Warehouse', ['수량을 기록해요.', 'পরিমাণ লিখে রাখি।', 'I record the quantity.']),
    vocab(U, 8, '목록', 'mongnok', 'তালিকা', 'list', 'Warehouse', ['목록이 있어요.', 'তালিকা আছে।', 'There is a list.']),
    vocab(U, 9, '필요하다', 'piryohada', 'দরকার হওয়া', 'to be needed', 'States', ['확인이 필요해요.', 'যাচাই দরকার।', 'Checking is needed.']),
    vocab(U, 10, '세다', 'seda', 'গোনা', 'to count', 'Verbs', ['물건을 세고 기록해요.', 'জিনিস গুনে লিখে রাখি।', 'I count the goods and record them.']),
    vocab(U, 11, '맞다', 'matda', 'ঠিক হওয়া', 'to be correct, to match', 'Verbs', ['수량이 맞아요.', 'পরিমাণ মিলে গেছে।', 'The quantity matches.']),
    vocab(U, 12, '정기적', 'jeonggijeok', 'নিয়মিত', 'regular, periodic', 'Adverbs', ['정기적으로 확인해요.', 'নিয়মিত যাচাই করি।', 'I check regularly.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'It is important to: -는 것이 중요하다', form: 'Verb stem + 는 것이 중요해요',
      bn: 'কোনো কাজ গুরুত্বপূর্ণ: "...করা গুরুত্বপূর্ণ"। ক্রিয়ার মূলের পরে 는 것이 중요해요 (Lesson 20-এর -는 것-এর ব্যবহার)। 필요해요, 좋아요, 어려워요-এর সাথেও চলে।',
      en: 'Says that doing something is important: add 는 것이 중요해요 to the verb stem (the -는 것 form from Lesson 20). It also works with 필요해요 (needed) and 좋아요 (good).',
      whenToUse: 'Stating a work rule or an important habit.',
      examples: [
        { ko: '재고를 파악하는 것이 중요해요.', bn: 'মজুতের হিসাব রাখা গুরুত্বপূর্ণ।', en: 'Keeping track of stock is important.', kind: 'positive' },
        { ko: '수량을 기록하는 것이 필요해요.', bn: 'পরিমাণ লিখে রাখা দরকার।', en: 'Recording the quantity is necessary.', kind: 'positive' },
        { ko: '정기적으로 확인하는 것이 중요해요.', bn: 'নিয়মিত যাচাই করা গুরুত্বপূর্ণ।', en: 'Checking regularly is important.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 파악한 것이 중요해요 for a general rule: the present 는 것 is for rules.', 'Dropping 것: 파악하는이 is wrong.'],
    }),
    grammar(U, 2, {
      name: 'Will / presumably: -(으)ㄹ 것이다', form: 'Vowel stem + ㄹ 것이다 / consonant stem + 을 것이다 (polite: 거예요, formal: 것입니다)',
      bn: 'ভবিষ্যৎ বা জোরালো অনুমান: "...হবে / ...হবেই"। স্বরে শেষ মূলের পরে ㄹ 것이다 (확인하다 → 확인할 것이다), ব্যঞ্জনে 을 것이다 (있다 → 있을 것이다)। ভদ্রভাবে 거예요, আনুষ্ঠানিকভাবে 것입니다।',
      en: 'States a future event or a firm guess: "will", "probably". After a vowel stem add ㄹ 것이다 (확인하다 → 확인할 것이다); after a consonant stem add 을 것이다 (있다 → 있을 것이다). Polite: 거예요; formal: 것입니다.',
      whenToUse: 'Plans, reports and notices.',
      examples: [
        { ko: '내일 재고를 확인할 것입니다.', bn: 'আগামীকাল মজুত যাচাই করব।', en: 'We will check the stock tomorrow.', kind: 'positive' },
        { ko: '아마 창고에 있을 거예요.', bn: 'সম্ভবত গুদামে আছে।', en: 'It is probably in the warehouse.', kind: 'positive' },
        { ko: '수량이 맞을 거예요.', bn: 'পরিমাণ মিলবে মনে হয়।', en: 'The quantity will probably match.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 있ㄹ 것이다: 있 ends in a consonant, so 있을 것이다.', 'Using 것이다 for a past event.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Checking stock', lines: [
      { speaker: 'A', ko: '재고를 파악하는 것이 중요해요.', bn: 'মজুতের হিসাব রাখা গুরুত্বপূর্ণ।', en: 'Keeping track of stock is important.' },
      { speaker: 'B', ko: '네, 수량을 세고 기록해요.', bn: 'হ্যাঁ, পরিমাণ গুনে লিখে রাখি।', en: 'Yes, I count and record the quantity.' },
      { speaker: 'A', ko: '수량이 맞아요?', bn: 'পরিমাণ মিলেছে?', en: 'Does the quantity match?' },
      { speaker: 'B', ko: '네, 맞아요.', bn: 'হ্যাঁ, মিলেছে।', en: 'Yes, it matches.' },
    ] },
    { id: 'd2', title: 'Where is it?', lines: [
      { speaker: 'A', ko: '그 물건이 어디 있어요?', bn: 'ওই জিনিসটা কোথায়?', en: 'Where is that item?' },
      { speaker: 'B', ko: '아마 창고에 있을 거예요.', bn: 'সম্ভবত গুদামে আছে।', en: 'It is probably in the warehouse.' },
      { speaker: 'A', ko: '내일 입고를 확인할 거예요.', bn: 'আগামীকাল আগত মাল দেখব।', en: 'I will check the incoming goods tomorrow.' },
      { speaker: 'B', ko: '네, 목록을 만들어 주세요.', bn: 'হ্যাঁ, তালিকা বানিয়ে দিন।', en: 'Yes, please make a list.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '재고 = ?', ['মজুত', 'গুদাম', 'পরিমাণ', 'তালিকা'], 0, '재고 মানে "মজুত"; 창고 মানে "গুদাম"।', '재고 is "stock"; 창고 is "warehouse".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "quantity".', ['수량', '목록', '입고', '습관'], 0, '수량 মানে "পরিমাণ"।', '수량 means "quantity".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to count".', ['세다', '맞다', '기록하다', '파악하다'], 0, '세다 মানে "গোনা"।', '세다 means "to count".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '확인하다 → "Checking is important."', ['확인하는 것이 중요해요', '확인한 것이 중요해요', '확인할 것이 중요해요 것', '확인하고 중요해요'], 0, 'বর্তমান নিয়ম: 는 것।', 'A general rule uses 는 것.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '기록하다 → "Recording is necessary."', ['기록하는 것이 필요해요', '기록하은 것이 필요해요', '기록하 것이 필요해요', '기록해는 것이 필요해요'], 0, 'মূল + 는 것।', 'Stem + 는 것.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '있다 → "It will probably be there."', ['있을 거예요', '있ㄹ 거예요', '있는 거예요', '있은 거예요'], 0, '있 ব্যঞ্জনে শেষ, তাই 을 거예요।', '있 ends in a consonant, so 을 거예요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '확인하다 → "We will check." (formal)', ['확인할 것입니다', '확인하을 것입니다', '확인한 것입니다', '확인하는 것입니다'], 0, '하 স্বরে শেষ, তাই ㄹ 것입니다।', '하 ends in a vowel, so ㄹ 것입니다.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 그 물건이 어디 있어요?\nB: 아마 창고에 있을 거예요.\nWhere is the item, probably?', ['in the warehouse', 'at the bank', 'at home', 'on the road'], 0, '창고 = গুদাম।', '창고 means "warehouse".'),
  ],
};
