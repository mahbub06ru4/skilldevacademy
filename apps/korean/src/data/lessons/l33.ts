import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l33';
// Lesson 33: 송편을 만드는 체험도 할 수 있어요 (Chuseok; grammar: -겠-, -는).
export const l33: Lesson = {
  id: U, unit: 33,
  objectives: ['Talk about Chuseok and a hands-on activity', 'Say "I will" politely or guess with -겠-', 'Describe a noun with a present verb using -는'],
  vocabulary: [
    vocab(U, 1, '송편', 'songpyeon', 'সোংপিওন (চাউলের পিঠা)', 'songpyeon (rice cake)', 'Food', ['송편을 만들어요.', 'সোংপিওন বানাই।', 'I make songpyeon.']),
    vocab(U, 2, '체험', 'cheheom', 'হাতেকলমে অভিজ্ঞতা', 'hands-on experience', 'Culture', ['체험을 해요.', 'হাতেকলমে অভিজ্ঞতা নিই।', 'I do a hands-on activity.']),
    vocab(U, 3, '추석', 'chuseok', 'চুসোক (ফসল উৎসব)', 'Chuseok (harvest festival)', 'Culture', ['추석에 송편을 먹어요.', 'চুসোকে সোংপিওন খাই।', 'We eat songpyeon at Chuseok.']),
    vocab(U, 4, '명절', 'myeongjeol', 'বড় উৎসবের দিন', 'traditional holiday', 'Culture', ['추석은 큰 명절이에요.', 'চুসোক বড় উৎসব।', 'Chuseok is a big holiday.']),
    vocab(U, 5, '떡', 'tteok', 'চালের পিঠা', 'rice cake', 'Food', ['송편은 떡이에요.', 'সোংপিওন একধরনের পিঠা।', 'Songpyeon is a rice cake.']),
    vocab(U, 6, '반죽', 'banjuk', 'ময়দার তাল', 'dough', 'Food', ['반죽을 해요.', 'তাল মাখি।', 'I knead the dough.']),
    vocab(U, 7, '모양', 'moyang', 'আকার', 'shape', 'Food', ['모양이 좋아요.', 'আকার সুন্দর।', 'The shape is good.']),
    vocab(U, 8, '빚다', 'bitda', 'আকার দেওয়া (পিঠা)', 'to shape (dumplings, rice cakes)', 'Verbs', ['송편을 빚어요.', 'সোংপিওন গড়ি।', 'I shape songpyeon.']),
    vocab(U, 9, '참가하다', 'chamgahada', 'অংশ নেওয়া', 'to take part', 'Verbs', ['체험에 참가해요.', 'অনুষ্ঠানে অংশ নিই।', 'I take part in the activity.']),
    vocab(U, 10, '행사', 'haengsa', 'অনুষ্ঠান', 'event', 'Culture', ['행사가 있어요.', 'অনুষ্ঠান আছে।', 'There is an event.']),
    vocab(U, 11, '모이다', 'moida', 'জড়ো হওয়া', 'to gather', 'Verbs', ['가족이 모이고 송편을 먹어요.', 'পরিবার জড়ো হয়ে সোংপিওন খায়।', 'The family gathers and eats songpyeon.']),
    vocab(U, 12, '모두', 'modu', 'সবাই', 'everyone, all', 'Social', ['모두 같이 먹어요.', 'সবাই একসাথে খাই।', 'Everyone eats together.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'I will / it seems: -겠-', form: 'Stem + 겠어요 (formal: 겠습니다)',
      bn: 'ইচ্ছা বা অনুমান: "...ব" বা "...হবে মনে হয়"। মূলের পরে 겠어요, স্বর বা ব্যঞ্জন যাই হোক। ভদ্রভাবে নিজের সংকল্প বলতে 겠습니다 (제가 하겠습니다)।',
      en: 'Shows intention ("I will") or a guess ("it will probably"). Add 겠어요 directly to the stem; the formal form is 겠습니다. It is often used to state a polite promise: 제가 하겠습니다.',
      whenToUse: 'Politely offering to do something, or guessing the weather.',
      examples: [
        { ko: '제가 송편을 만들겠어요.', bn: 'আমি সোংপিওন বানাব।', en: 'I will make songpyeon.', kind: 'positive' },
        { ko: '잘 먹겠습니다.', bn: 'আমি ভালোভাবে খাব (ধন্যবাদের সাথে)।', en: 'I will eat well (said before a meal).', kind: 'positive' },
        { ko: '내일 비가 오겠어요.', bn: 'আগামীকাল বৃষ্টি হবে মনে হয়।', en: 'It will probably rain tomorrow.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 하았어요 or 하겠: attach 겠어요 straight to the stem 하: 하겠어요.', 'Using it for a past event.'],
    }),
    grammar(U, 2, {
      name: 'Verb + noun (present): -는', form: 'Verb stem + 는 + noun; ㄹ-stems drop ㄹ (만들다 → 만드는)',
      bn: 'ক্রিয়া দিয়ে বিশেষ্যকে বর্ণনা (বর্তমান): "...করা (বিশেষ্য)"। মূলের পরে 는। ㄹ-মূল হলে ㄹ বাদ পড়ে: 만들다 → 만드는।',
      en: 'Lets a present-tense verb describe a noun: "the ... that someone does". Add 는 to the verb stem; for ㄹ-stems drop the ㄹ first (만들다 → 만드는).',
      whenToUse: 'Describing events and activities.',
      examples: [
        { ko: '송편을 만드는 체험도 할 수 있어요.', bn: 'সোংপিওন বানানোর অভিজ্ঞতাও নিতে পারেন।', en: 'You can also try making songpyeon.', kind: 'positive' },
        { ko: '먹는 음식이에요.', bn: 'এটি খাওয়ার খাবার।', en: 'It is food to eat.', kind: 'positive' },
        { ko: '보는 영화예요.', bn: 'এটি আমি যে সিনেমা দেখছি।', en: 'It is the movie I am watching.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 만들는: 만들다 drops ㄹ: 만드는.', 'Using 는 for a past action: it is the present form.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Chuseok', lines: [
      { speaker: 'A', ko: '추석에 뭐 해요?', bn: 'চুসোকে কী করেন?', en: 'What do you do at Chuseok?' },
      { speaker: 'B', ko: '가족이 모이고 송편을 먹어요.', bn: 'পরিবার জড়ো হয়ে সোংপিওন খায়।', en: 'The family gathers and eats songpyeon.' },
      { speaker: 'A', ko: '송편을 만드는 체험도 있어요.', bn: 'সোংপিওন বানানোর অভিজ্ঞতাও আছে।', en: 'There is also a songpyeon-making activity.' },
      { speaker: 'B', ko: '그럼 참가하겠어요.', bn: 'তাহলে অংশ নেব।', en: 'Then I will take part.' },
    ] },
    { id: 'd2', title: 'Making songpyeon', lines: [
      { speaker: 'A', ko: '반죽을 해요. 모양이 어때요?', bn: 'তাল মাখি। আকার কেমন?', en: 'I knead the dough. How is the shape?' },
      { speaker: 'B', ko: '좋아요. 제가 빚겠어요.', bn: 'ভালো। আমি আকার দেব।', en: 'Good. I will shape them.' },
      { speaker: 'A', ko: '모두 같이 만들어요.', bn: 'সবাই একসাথে বানাই।', en: 'Let us all make them together.' },
      { speaker: 'B', ko: '네, 좋아요.', bn: 'হ্যাঁ, ভালো।', en: 'Yes, good.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '추석 = ?', ['চুসোক (ফসল উৎসব)', 'ঐতিহ্য', 'অনুষ্ঠান', 'পিঠা'], 0, '추석 মানে "চুসোক"; 행사 মানে "অনুষ্ঠান"।', '추석 is Chuseok; 행사 is "event".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "dough".', ['떡', '반죽', '모양', '송편'], 1, '반죽 মানে "ময়দার তাল"।', '반죽 means "dough".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to gather".', ['모이다', '빚다', '참가하다', '모두'], 0, '모이다 মানে "জড়ো হওয়া"।', '모이다 means "to gather".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '하다 → "I will do (it)." (polite)', ['하겠어요', '하았어요', '할겠어요', '하는겠어요'], 0, '겠어요 সরাসরি মূলের পরে।', '겠어요 attaches directly to the stem.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "I will eat." (formal)', ['먹겠습니다', '먹을겠습니다', '먹어겠습니다', '먹는겠습니다'], 0, '먹 + 겠습니다; মূলের পরে সরাসরি বসে।', '먹 plus 겠습니다.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '먹다 → "food to eat"', ['먹는 음식', '먹은 음식', '먹을는 음식', '먹하는 음식'], 0, 'বর্তমান ক্রিয়ার মূল + 는।', 'Present verb stem + 는.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '만들다 → "the activity of making"', ['만드는 체험', '만들는 체험', '만든는 체험', '만들은 체험'], 0, 'ㄹ-মূল: ㄹ বাদ দিয়ে 는: 만드는।', 'ㄹ-stems drop ㄹ before 는: 만드는.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 송편을 만드는 체험도 있어요.\nB: 그럼 참가하겠어요.\nWhat will B do?', ['take part', 'leave', 'buy rice cakes', 'cook dinner'], 0, '참가하겠어요 = অংশ নেব।', '참가하겠어요 means "I will take part".'),
  ],
};
