import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l42';
// Lesson 42: 이 기계 어떻게 작동하는지 알아요? (using machines; grammar: -는지 알다/모르다, -(으)ㄹ 것 같다).
export const l42: Lesson = {
  id: U, unit: 42,
  objectives: ['Ask and say whether you know how a machine works', 'Use -는지 알다/모르다 for indirect questions', 'Guess with -(으)ㄹ 것 같다'],
  vocabulary: [
    vocab(U, 1, '작동하다', 'jakdonghada', 'চালু থাকা / কাজ করা (যন্ত্র)', 'to operate, to work (machine)', 'Machines', ['기계가 작동해요.', 'যন্ত্র চলছে।', 'The machine is running.']),
    vocab(U, 2, '스위치', 'seuwichi', 'সুইচ', 'switch', 'Machines', ['스위치를 눌러요.', 'সুইচ চাপি।', 'I press the switch.']),
    vocab(U, 3, '버튼', 'beoteun', 'বোতাম', 'button', 'Machines', ['버튼이 있어요.', 'বোতাম আছে।', 'There is a button.']),
    vocab(U, 4, '전원', 'jeonwon', 'পাওয়ার', 'power', 'Machines', ['전원을 켜요.', 'পাওয়ার অন করি।', 'I turn on the power.']),
    vocab(U, 5, '고장', 'gojang', 'বিকল হওয়া', 'breakdown', 'Machines', ['기계가 고장이에요.', 'যন্ত্র বিকল।', 'The machine is broken.']),
    vocab(U, 6, '설명서', 'seolmyeongseo', 'নির্দেশিকা', 'manual', 'Machines', ['설명서를 읽어요.', 'নির্দেশিকা পড়ি।', 'I read the manual.']),
    vocab(U, 7, '방법', 'bangbeop', 'পদ্ধতি', 'method, way', 'Machines', ['방법을 몰라요.', 'পদ্ধতি জানি না।', 'I do not know the way.']),
    vocab(U, 8, '누르다', 'nureuda', 'চাপা', 'to press', 'Verbs', ['버튼을 누르고 기다려요.', 'বোতাম চেপে অপেক্ষা করি।', 'I press the button and wait.']),
    vocab(U, 9, '멈추다', 'meomchuda', 'থেমে যাওয়া', 'to stop', 'Verbs', ['기계가 멈추고 있어요.', 'যন্ত্র থেমে যাচ্ছে।', 'The machine is stopping.']),
    vocab(U, 10, '아마', 'ama', 'সম্ভবত', 'probably', 'Adverbs', ['아마 고장이에요.', 'সম্ভবত বিকল।', 'It is probably broken.']),
    vocab(U, 11, '확실하다', 'hwaksilhada', 'নিশ্চিত হওয়া', 'to be certain', 'States', ['확실해요.', 'নিশ্চিত।', 'I am sure.']),
    vocab(U, 12, '모르다', 'moreuda', 'না জানা', 'to not know', 'Verbs', ['방법을 모르고 있어요.', 'পদ্ধতি জানি না।', 'I do not know the way.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Knowing whether or how: -는지 알다/모르다', form: 'Verb stem + 는지; adjective stem + ㄴ/은지; then 알아요 / 몰라요',
      bn: 'পরোক্ষ প্রশ্ন: "...কীভাবে / ...কি না জানি/জানি না"। ক্রিয়ার মূলে 는지 (작동하다 → 작동하는지), বিশেষণের মূলে ㄴ지 (바쁘다 → 바쁜지) বা 은지 (많다 → 많은지)। এরপর 알아요 বা 몰라요।',
      en: 'Builds an indirect question: "know/do not know how or whether ...". Verbs take 는지 (작동하는지); vowel adjectives take ㄴ지 (바쁜지); consonant adjectives take 은지 (많은지). Then add 알아요 or 몰라요.',
      whenToUse: 'Asking if someone knows how a machine works.',
      examples: [
        { ko: '이 기계 어떻게 작동하는지 알아요?', bn: 'এই যন্ত্র কীভাবে চলে জানেন?', en: 'Do you know how this machine works?', kind: 'question' },
        { ko: '전원이 어디 있는지 몰라요.', bn: 'পাওয়ার কোথায় আছে জানি না।', en: 'I do not know where the power is.', kind: 'negative' },
        { ko: '재고가 많은지 확인해요.', bn: 'মজুত বেশি আছে কি না দেখি।', en: 'I check whether the stock is large.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 작동하지 알아요: it is 작동하는지.', 'Writing 많는지: 많 is an adjective, so 많은지.'],
    }),
    grammar(U, 2, {
      name: 'Probably: -(으)ㄹ 것 같다', form: 'Vowel stem + ㄹ 것 같아요 / consonant stem + 을 것 같아요; noun + 일 것 같아요',
      bn: 'ভবিষ্যৎ বা অনুমান: "...হবে মনে হয়"। স্বরে শেষ মূলের পরে ㄹ 것 같아요 (오다 → 올 것 같아요), ব্যঞ্জনে 을 것 같아요 (많다 → 많을 것 같아요), বিশেষ্যের পরে 일 것 같아요 (고장일 것 같아요)।',
      en: 'Guesses about the future or something unseen: "it probably will be". After a vowel stem add ㄹ 것 같아요 (오다 → 올 것 같아요); after a consonant stem add 을 것 같아요 (많다 → 많을 것 같아요); after a noun use 일 것 같아요 (고장일 것 같아요).',
      whenToUse: 'Giving a careful guess about faults and plans.',
      examples: [
        { ko: '기계가 고장일 것 같아요.', bn: 'যন্ত্র সম্ভবত বিকল।', en: 'The machine is probably broken.', kind: 'positive' },
        { ko: '오늘 비가 올 것 같아요.', bn: 'আজ বৃষ্টি হবে মনে হয়।', en: 'It looks like rain today.', kind: 'positive' },
        { ko: '재고가 많을 것 같아요.', bn: 'মজুত বেশি হবে মনে হয়।', en: 'The stock is probably large.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 많ㄹ 것 같아요: 많 ends in a consonant, so 많을 것 같아요.', 'Confusing it with -는 것 같아요 (present): ㄹ 것 같아요 is for the future or a guess.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A new machine', lines: [
      { speaker: 'A', ko: '이 기계 어떻게 작동하는지 알아요?', bn: 'এই যন্ত্র কীভাবে চলে জানেন?', en: 'Do you know how this machine works?' },
      { speaker: 'B', ko: '잘 몰라요. 설명서를 읽어 봐요.', bn: 'ভালো জানি না। নির্দেশিকা পড়ে দেখি।', en: 'I am not sure. Let us read the manual.' },
      { speaker: 'A', ko: '전원을 켜고 버튼을 눌러요.', bn: 'পাওয়ার অন করে বোতাম চাপি।', en: 'I turn on the power and press the button.' },
      { speaker: 'B', ko: '아, 작동해요.', bn: 'ওহ, চলছে।', en: 'Oh, it works.' },
    ] },
    { id: 'd2', title: 'A fault', lines: [
      { speaker: 'A', ko: '기계가 멈췄어요.', bn: 'যন্ত্র থেমে গেছে।', en: 'The machine has stopped.' },
      { speaker: 'B', ko: '아마 고장일 것 같아요.', bn: 'সম্ভবত বিকল।', en: 'It is probably broken.' },
      { speaker: 'A', ko: '확실해요?', bn: 'নিশ্চিত?', en: 'Are you sure?' },
      { speaker: 'B', ko: '확실하지 않아요. 팀장님께 알려요.', bn: 'নিশ্চিত নই। টিম লিডারকে জানাই।', en: 'I am not sure. Let us tell the team leader.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '설명서 = ?', ['নির্দেশিকা', 'সুইচ', 'পদ্ধতি', 'বিকল হওয়া'], 0, '설명서 মানে "নির্দেশিকা"।', '설명서 means "manual".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to press".', ['누르다', '멈추다', '모르다', '작동하다'], 0, '누르다 মানে "চাপা"।', '누르다 means "to press".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "breakdown".', ['고장', '전원', '버튼', '방법'], 0, '고장 মানে "বিকল হওয়া"।', '고장 means "breakdown".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '작동하다 → "whether/how it works"', ['작동하는지', '작동한지', '작동하지', '작동하은지'], 0, 'ক্রিয়া: মূল + 는지।', 'Verb: stem + 는지.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '많다 → "whether it is a lot"', ['많은지', '많는지', '많ㄴ지', '많지는'], 0, '많 ব্যঞ্জনে শেষ বিশেষণ, তাই 은지।', '많 is a consonant-final adjective, so 은지.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '오다 → "It seems it will come."', ['올 것 같아요', '오은 것 같아요', '오는 것 같은요', '온 것 같아요'], 0, '오 স্বরে শেষ, তাই ㄹ 것 같아요।', '오 ends in a vowel, so ㄹ 것 같아요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '고장 → "It is probably broken."', ['고장일 것 같아요', '고장은 것 같아요', '고장하는 것 같아요', '고장이 것 같아요'], 0, 'বিশেষ্যের পরে 일 것 같아요।', 'After a noun use 일 것 같아요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 기계가 멈췄어요.\nB: 아마 고장일 것 같아요.\nWhat does B think?', ['the machine is broken', 'the machine is new', 'the power is on', 'the work is over'], 0, '고장일 것 같아요 = সম্ভবত বিকল।', '고장일 것 같아요 means "probably broken".'),
  ],
};
