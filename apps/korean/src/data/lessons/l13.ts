import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l13';
// Lesson 13: 시청 앞에서 일곱 시에 만나요 (making plans; grammar: -고 싶다, -(으)ㄹ까요).
export const l13: Lesson = {
  id: U, unit: 13,
  objectives: ['Say what you want to do', 'Suggest doing something together and answer', 'Fix a time and place to meet'],
  vocabulary: [
    vocab(U, 1, '약속', 'yaksok', 'কথা দেওয়া / অ্যাপয়েন্টমেন্ট', 'appointment, promise', 'Plans', ['일요일에 약속이 있어요.', 'রবিবার আমার একটা অ্যাপয়েন্টমেন্ট আছে।', 'I have an appointment on Sunday.']),
    vocab(U, 2, '시청', 'sicheong', 'সিটি হল', 'city hall', 'Places', ['시청 앞에서 만나요.', 'সিটি হলের সামনে দেখা করি।', 'Let us meet in front of City Hall.']),
    vocab(U, 3, '주말', 'jumal', 'সপ্তাহান্ত', 'weekend', 'Time', ['주말에 쉬고 싶어요.', 'সপ্তাহান্তে বিশ্রাম নিতে চাই।', 'I want to rest at the weekend.']),
    vocab(U, 4, '영화', 'yeonghwa', 'সিনেমা', 'movie', 'Leisure', ['주말에 영화를 보고 싶어요.', 'সপ্তাহান্তে সিনেমা দেখতে চাই।', 'I want to watch a movie at the weekend.']),
    vocab(U, 5, '같이', 'gachi', 'একসাথে', 'together', 'Plans', ['같이 영화를 볼까요?', 'একসাথে সিনেমা দেখবেন?', 'Shall we watch a movie together?']),
    vocab(U, 6, '시간', 'sigan', 'সময়', 'time (free time)', 'Time', ['주말에 시간이 있어요?', 'সপ্তাহান্তে সময় আছে?', 'Do you have time at the weekend?']),
    vocab(U, 7, '바쁘다', 'bappeuda', 'ব্যস্ত হওয়া', 'to be busy', 'States', ['오늘은 바쁘고 피곤해요.', 'আজ আমি ব্যস্ত ও ক্লান্ত।', 'I am busy and tired today.']),
    vocab(U, 8, '피곤하다', 'pigonhada', 'ক্লান্ত হওয়া', 'to be tired', 'States', ['저는 피곤해요.', 'আমি ক্লান্ত।', 'I am tired.']),
    vocab(U, 9, '괜찮다', 'gwaenchanta', 'ঠিক আছে / সমস্যা নেই', 'to be fine, all right', 'States', ['일곱 시도 괜찮아요.', 'সাতটাও ঠিক আছে।', 'Seven o\'clock is fine too.']),
    vocab(U, 10, '좋다', 'jota', 'ভালো হওয়া', 'to be good', 'States', ['네, 좋아요.', 'হ্যাঁ, ভালো।', 'Yes, good.']),
    vocab(U, 11, '쉬다', 'swida', 'বিশ্রাম নেওয়া', 'to rest', 'Verbs', ['주말에 쉬고 싶어요.', 'সপ্তাহান্তে বিশ্রাম নিতে চাই।', 'I want to rest at the weekend.']),
    vocab(U, 12, '보다', 'boda', 'দেখা', 'to see, to watch', 'Verbs', ['영화를 보고 싶어요.', 'সিনেমা দেখতে চাই।', 'I want to watch a movie.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Wanting to: -고 싶다', form: 'Verb stem + 고 싶어요',
      bn: 'ইচ্ছা বোঝায়: "...তে চাই"। ক্রিয়ার মূলের পরে 고 싶어요, স্বর বা ব্যঞ্জন যাই হোক। নিজের ইচ্ছা বলতে, বা "আপনি কি ...তে চান?" জিজ্ঞাসা করতে।',
      en: 'Says what you want to do. Add 고 싶어요 to the verb stem; it does not change after a vowel or a consonant. Use it for your own wish, or to ask "Do you want to ...?".',
      whenToUse: 'To say your wishes and plans: 영화를 보고 싶어요.',
      examples: [
        { ko: '주말에 영화를 보고 싶어요.', bn: 'সপ্তাহান্তে সিনেমা দেখতে চাই।', en: 'I want to watch a movie at the weekend.', kind: 'positive' },
        { ko: '주말에 쉬고 싶어요.', bn: 'সপ্তাহান্তে বিশ্রাম নিতে চাই।', en: 'I want to rest at the weekend.', kind: 'positive' },
        { ko: '시청에서 만나고 싶어요?', bn: 'সিটি হলে দেখা করতে চান?', en: 'Do you want to meet at City Hall?', kind: 'question' },
      ],
      commonMistakes: ['Writing 보고 싶아요: 싶다 always becomes 싶어요.', 'The object is marked with 를, not 이: 영화를 보고 싶어요.'],
    }),
    grammar(U, 2, {
      name: 'Shall we? Shall I?: -(으)ㄹ까요', form: 'Verb stem + ㄹ까요 (after a vowel) / 을까요 (after a consonant)',
      bn: 'প্রস্তাব বা মত জানতে চাওয়া: "...ব কি?" স্বরে শেষ মূলের পরে ㄹ까요 (볼까요, 만날까요), ব্যঞ্জনে শেষ মূলের পরে 을까요 (먹을까요)। উত্তর: 네, 좋아요 / 괜찮아요।',
      en: 'Makes a suggestion or offer: "Shall we ...?" or "Shall I ...?". After a vowel stem add ㄹ까요 to the last syllable (보다 → 볼까요); after a consonant stem add 을까요 (먹다 → 먹을까요). Answer with 네, 좋아요.',
      whenToUse: 'To suggest a plan to a friend or colleague.',
      examples: [
        { ko: '같이 영화를 볼까요?', bn: 'একসাথে সিনেমা দেখবেন?', en: 'Shall we watch a movie together?', kind: 'question' },
        { ko: '몇 시에 만날까요?', bn: 'কয়টায় দেখা করব?', en: 'What time shall we meet?', kind: 'question' },
        { ko: '같이 밥을 먹을까요?', bn: 'একসাথে ভাত খাবেন?', en: 'Shall we eat together?', kind: 'question' },
      ],
      commonMistakes: ['Writing 보을까요: 보 ends in a vowel, so the form is 볼까요.', 'Writing 먹ㄹ까요: after a consonant use 을: 먹을까요.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Weekend plan', lines: [
      { speaker: 'A', ko: '주말에 시간이 있어요?', bn: 'সপ্তাহান্তে সময় আছে?', en: 'Do you have time at the weekend?' },
      { speaker: 'B', ko: '네, 시간이 있어요.', bn: 'হ্যাঁ, সময় আছে।', en: 'Yes, I do.' },
      { speaker: 'A', ko: '같이 영화를 볼까요?', bn: 'একসাথে সিনেমা দেখবেন?', en: 'Shall we watch a movie together?' },
      { speaker: 'B', ko: '네, 좋아요. 몇 시에 만날까요?', bn: 'হ্যাঁ, ভালো। কয়টায় দেখা করব?', en: 'Yes, good. What time shall we meet?' },
      { speaker: 'A', ko: '일곱 시에 시청 앞에서 만나요.', bn: 'সাতটায় সিটি হলের সামনে দেখা করি।', en: 'Let us meet at seven in front of City Hall.' },
    ] },
    { id: 'd2', title: 'Tired', lines: [
      { speaker: 'A', ko: '주말에 뭐 하고 싶어요?', bn: 'সপ্তাহান্তে কী করতে চান?', en: 'What do you want to do at the weekend?' },
      { speaker: 'B', ko: '쉬고 싶어요. 피곤해요.', bn: 'বিশ্রাম নিতে চাই। ক্লান্ত লাগছে।', en: 'I want to rest. I am tired.' },
      { speaker: 'A', ko: '괜찮아요. 다음에 같이 볼까요?', bn: 'ঠিক আছে। পরে একসাথে দেখি?', en: 'That is fine. Shall we watch one together another time?' },
      { speaker: 'B', ko: '네, 좋아요.', bn: 'হ্যাঁ, ভালো।', en: 'Yes, good.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '약속 = ?', ['অ্যাপয়েন্টমেন্ট', 'সিনেমা', 'সপ্তাহান্ত', 'সময়'], 0, '약속 মানে "কথা দেওয়া / অ্যাপয়েন্টমেন্ট"।', '약속 means "appointment, promise".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to be busy".', ['피곤하다', '바쁘다', '괜찮다', '쉬다'], 1, '바쁘다 মানে "ব্যস্ত হওয়া"; 피곤하다 ক্লান্ত।', '바쁘다 is "busy"; 피곤하다 is "tired".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "together".', ['같이', '시간', '주말', '영화'], 0, '같이 মানে "একসাথে"।', '같이 means "together".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '보다 → "I want to watch."', ['보고 싶어요', '봐고 싶어요', '보 싶어요', '보고 싶아요'], 0, 'মূল + 고 싶어요।', 'Stem plus 고 싶어요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '쉬다 → "Shall we rest?"', ['쉴까요', '쉬을까요', '쉬까요', '쉴게요'], 0, '쉬 স্বরে শেষ, তাই ㄹ까요: 쉴까요।', '쉬 ends in a vowel, so ㄹ까요: 쉴까요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '먹다 → "Shall we eat?"', ['먹을까요', '먹ㄹ까요', '먹까요', '먹을가요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 을까요।', '먹 ends in a consonant, so 을까요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'A: 같이 영화를 볼까요?\nB: ( ).', ['네, 좋아요.', '네, 봤어요.', '아니요, 영화예요.', '네, 영화를 볼까요.'], 0, '"চলুন দেখি?" প্রস্তাবে উত্তর 네, 좋아요।', 'The natural answer to a suggestion is 네, 좋아요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 몇 시에 만날까요?\nB: 일곱 시에 시청 앞에서 만나요.\nWhere and when do they meet?', ['in front of City Hall at seven', 'at the library at six', 'at the office at seven', 'in front of City Hall at eight'], 0, '일곱 시 = সাতটা; 시청 앞 = সিটি হলের সামনে।', '일곱 시 is seven o\'clock and 시청 앞에서 is in front of City Hall.'),
  ],
};
