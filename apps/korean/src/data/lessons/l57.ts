import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l57';
// Lesson 57: 사업장을 변경하고 싶은데 (asking about a change of workplace, language only).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (-(으)ㄹ까 봐, -(으)ㄹ 줄 알다/모르다).
// No rules about when or how a workplace may be changed are stated; ask the employment centre or read the official notice.
export const l57: Lesson = {
  id: U, unit: 57,
  objectives: ['Ask politely about a change of workplace', 'Say "for fear that" with -(으)ㄹ까 봐', 'Say whether you know how with -(으)ㄹ 줄 알다/모르다'],
  vocabulary: [
    vocab(U, 1, '사업장', 'saeopjang', 'কর্মস্থল / প্রতিষ্ঠান', 'workplace (business site)', 'Work', ['사업장이 멀어요.', 'কর্মস্থল দূরে।', 'The workplace is far.']),
    vocab(U, 2, '변경하다', 'byeongyeonghada', 'পরিবর্তন করা', 'to change (officially)', 'Work', ['사업장을 변경하고 싶은데요.', 'কর্মস্থল পরিবর্তন করতে চাই।', 'I would like to change my workplace.']),
    vocab(U, 3, '이유', 'iyu', 'কারণ', 'reason', 'Reasons', ['이유를 말해요.', 'কারণ বলি।', 'I give the reason.']),
    vocab(U, 4, '고용센터', 'goyongsenteo', 'কর্মসংস্থান কেন্দ্র', 'employment centre', 'Places', ['고용센터에 문의해요.', 'কর্মসংস্থান কেন্দ্রে জিজ্ঞাসা করি।', 'I ask at the employment centre.']),
    vocab(U, 5, '계약', 'gyeyak', 'চুক্তি', 'contract', 'Work', ['계약이 있어요.', 'চুক্তি আছে।', 'There is a contract.']),
    vocab(U, 6, '절차', 'jeolcha', 'পদ্ধতি / ধাপ', 'procedure', 'Procedure', ['절차를 알아봐요.', 'পদ্ধতি জেনে নিই।', 'I find out the procedure.']),
    vocab(U, 7, '알아보다', 'araboda', 'খোঁজ নেওয়া', 'to find out', 'Verbs', ['절차를 알아보고 싶어요.', 'পদ্ধতি জেনে নিতে চাই।', 'I want to find out the procedure.']),
    vocab(U, 8, '걱정하다', 'geokjeonghada', 'চিন্তা করা', 'to worry', 'Feelings', ['걱정해요.', 'চিন্তা করি।', 'I worry.']),
    vocab(U, 9, '문제', 'munje', 'সমস্যা', 'problem', 'Reasons', ['문제가 있어요.', 'সমস্যা আছে।', 'There is a problem.']),
    vocab(U, 10, '허가', 'heoga', 'অনুমতি', 'permission', 'Procedure', ['허가가 필요해요.', 'অনুমতি দরকার।', 'Permission is needed.']),
    vocab(U, 11, '직장', 'jikjang', 'কর্মস্থল / চাকরি', 'job, workplace', 'Work', ['직장이 좋아요.', 'কর্মস্থল ভালো।', 'The workplace is good.']),
    vocab(U, 12, '미리', 'miri', 'আগে থেকে', 'in advance', 'Adverbs', ['미리 확인해요.', 'আগে থেকে দেখি।', 'I check in advance.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'For fear that: -(으)ㄹ까 봐', form: 'Vowel stem + ㄹ까 봐 / consonant stem + 을까 봐',
      bn: 'ভয় বা দুশ্চিন্তার কারণ: "...হবে ভেবে"। স্বরে শেষ মূলের পরে ㄹ까 봐 (실수하다 → 실수할까 봐), ব্যঞ্জনে 을까 봐 (늦다 → 늦을까 봐)। পরে কী করেছেন বা ভাবছেন তা আসে।',
      en: 'Gives a worry as the reason: "for fear that ...". After a vowel stem add ㄹ까 봐 (실수하다 → 실수할까 봐); after a consonant stem add 을까 봐 (늦다 → 늦을까 봐). The result follows.',
      whenToUse: 'Explaining why you hesitate or act carefully.',
      examples: [
        { ko: '문제가 생길까 봐 미리 확인해요.', bn: 'সমস্যা হতে পারে ভেবে আগে থেকে দেখি।', en: 'I check in advance in case a problem comes up.', kind: 'positive' },
        { ko: '늦을까 봐 걱정해요.', bn: 'দেরি হবে ভেবে চিন্তা করি।', en: 'I worry that I will be late.', kind: 'positive' },
        { ko: '실수할까 봐 다시 봐요.', bn: 'ভুল হতে পারে ভেবে আবার দেখি।', en: 'I look again in case I make a mistake.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 늦ㄹ까 봐: 늦 ends in a consonant, so 늦을까 봐.', 'Using it for a real wish: it expresses a worry.'],
    }),
    grammar(U, 2, {
      name: 'Knowing how: -(으)ㄹ 줄 알다/모르다', form: 'Vowel stem + ㄹ 줄 알아요 / consonant stem + 을 줄 알아요; negative 몰라요',
      bn: 'কোনো কাজ করতে জানা: "...করতে জানি / জানি না"। স্বরে শেষ মূলের পরে ㄹ 줄 알아요 (하다 → 할 줄 알아요), ব্যঞ্জনে 을 줄 알아요 (읽다 → 읽을 줄 알아요)। না জানলে 줄 몰라요।',
      en: 'Says whether you know how to do something (a learned skill): "know how to ...". After a vowel stem add ㄹ 줄 알아요 (하다 → 할 줄 알아요); after a consonant stem add 을 줄 알아요 (읽다 → 읽을 줄 알아요). Use 줄 몰라요 for "do not know how".',
      whenToUse: 'Talking about skills and abilities.',
      examples: [
        { ko: '한국어를 할 줄 알아요.', bn: 'কোরিয়ান বলতে জানি।', en: 'I know how to speak Korean.', kind: 'positive' },
        { ko: '기계를 사용할 줄 몰라요.', bn: 'যন্ত্র চালাতে জানি না।', en: 'I do not know how to use the machine.', kind: 'negative' },
        { ko: '한글을 읽을 줄 알아요.', bn: 'হাঙ্গুল পড়তে জানি।', en: 'I know how to read Hangul.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 읽ㄹ 줄: 읽 ends in a consonant, so 읽을 줄.', 'Confusing it with -(으)ㄹ 수 있다: 줄 알다 is about knowing how; 수 있다 is about being able or allowed.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Asking about a change', lines: [
      { speaker: 'A', ko: '사업장을 변경하고 싶은데요.', bn: 'কর্মস্থল পরিবর্তন করতে চাই।', en: 'I would like to change my workplace.' },
      { speaker: 'B', ko: '이유가 뭐예요?', bn: 'কারণ কী?', en: 'What is the reason?' },
      { speaker: 'A', ko: '직장이 멀어서 걱정해요.', bn: 'কর্মস্থল দূরে বলে চিন্তা করি।', en: 'It is far, so I worry.' },
      { speaker: 'B', ko: '고용센터에 절차를 문의하세요.', bn: 'কর্মসংস্থান কেন্দ্রে পদ্ধতি জিজ্ঞাসা করুন।', en: 'Ask the employment centre about the procedure.' },
    ] },
    { id: 'd2', title: 'Checking in advance', lines: [
      { speaker: 'A', ko: '문제가 생길까 봐 미리 알아봐요.', bn: 'সমস্যা হতে পারে ভেবে আগে থেকে খোঁজ নিই।', en: 'I find out in advance in case a problem comes up.' },
      { speaker: 'B', ko: '좋은 생각이에요.', bn: 'ভালো ভাবনা।', en: 'A good idea.' },
      { speaker: 'A', ko: '한국어로 말할 줄 알아요?', bn: 'কোরিয়ান ভাষায় বলতে জানেন?', en: 'Do you know how to speak in Korean?' },
      { speaker: 'B', ko: '조금 할 줄 알아요.', bn: 'একটু বলতে জানি।', en: 'I can speak a little.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '절차 = ?', ['পদ্ধতি', 'অনুমতি', 'চুক্তি', 'সমস্যা'], 0, '절차 মানে "পদ্ধতি"; 허가 মানে "অনুমতি"।', '절차 is "procedure"; 허가 is "permission".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to worry".', ['걱정하다', '알아보다', '변경하다', '미리'], 0, '걱정하다 মানে "চিন্তা করা"।', '걱정하다 means "to worry".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "employment centre".', ['고용센터', '사업장', '직장', '계약'], 0, '고용센터 মানে "কর্মসংস্থান কেন্দ্র"।', '고용센터 means "employment centre".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '늦다 → "for fear of being late"', ['늦을까 봐', '늦ㄹ까 봐', '늦는까 봐', '늦은까 봐'], 0, '늦 ব্যঞ্জনে শেষ, তাই 을까 봐।', '늦 ends in a consonant, so 을까 봐.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '실수하다 → "for fear of a mistake"', ['실수할까 봐', '실수하을까 봐', '실수한까 봐', '실수해까 봐'], 0, '하 স্বরে শেষ, তাই ㄹ까 봐।', '하 ends in a vowel, so ㄹ까 봐.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '하다 → "I know how to do it."', ['할 줄 알아요', '하을 줄 알아요', '한 줄 알아요', '하는 줄 알아요'], 0, '하 স্বরে শেষ, তাই ㄹ 줄 알아요।', '하 ends in a vowel, so ㄹ 줄 알아요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '읽다 → "I do not know how to read."', ['읽을 줄 몰라요', '읽ㄹ 줄 몰라요', '읽는 줄 몰라요', '읽은 줄 몰라요'], 0, '읽 ব্যঞ্জনে শেষ, তাই 을 줄 몰라요।', '읽 ends in a consonant, so 을 줄 몰라요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 사업장을 변경하고 싶은데요.\nB: 고용센터에 절차를 문의하세요.\nWhere should A ask?', ['the employment centre', 'the bank', 'the post office', 'the hospital'], 0, '고용센터 = কর্মসংস্থান কেন্দ্র।', '고용센터 means "employment centre".'),
  ],
};
