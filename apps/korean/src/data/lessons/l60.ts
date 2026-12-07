import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l60';
// Lesson 60: 산업 안전 Ⅱ (accidents and calling for help).
// The Bangla books print no grammar column for 51 to 60: our own teaching focus (-는 경우에, -자마자).
// No first-aid method is taught here: only words for calling for help. First aid must come from an official source.
export const l60: Lesson = {
  id: U, unit: 60,
  objectives: ['Report an accident and call for help in simple Korean', 'Say "in case of" with -는 경우에', 'Say "as soon as" with -자마자'],
  vocabulary: [
    vocab(U, 1, '응급', 'eunggeup', 'জরুরি অবস্থা', 'emergency', 'Emergencies', ['응급 상황이에요.', 'জরুরি অবস্থা।', 'It is an emergency.']),
    vocab(U, 2, '구급차', 'gugeupcha', 'অ্যাম্বুলেন্স', 'ambulance', 'Emergencies', ['구급차를 불러요.', 'অ্যাম্বুলেন্স ডাকি।', 'I call an ambulance.']),
    vocab(U, 3, '출혈', 'chulhyeol', 'রক্তক্ষরণ', 'bleeding', 'Injuries', ['출혈이 있어요.', 'রক্তক্ষরণ হচ্ছে।', 'There is bleeding.']),
    vocab(U, 4, '화상', 'hwasang', 'পোড়া', 'burn', 'Injuries', ['화상을 입어요.', 'পুড়ে যাই।', 'I get burned.']),
    vocab(U, 5, '골절', 'goljeol', 'হাড় ভাঙা', 'fracture', 'Injuries', ['골절일 수 있어요.', 'হাড় ভাঙা হতে পারে।', 'It may be a fracture.']),
    vocab(U, 6, '의식', 'uisik', 'চেতনা', 'consciousness', 'Injuries', ['의식이 없어요.', 'চেতনা নেই।', 'There is no consciousness.']),
    vocab(U, 7, '숨', 'sum', 'শ্বাস', 'breath', 'Injuries', ['숨이 차요.', 'শ্বাসকষ্ট হচ্ছে।', 'I am short of breath.']),
    vocab(U, 8, '움직이다', 'umjigida', 'নড়াচড়া করা', 'to move', 'Verbs', ['움직이고 있어요.', 'নড়াচড়া করছে।', 'It is moving.']),
    vocab(U, 9, '부르다', 'bureuda', 'ডাকা', 'to call', 'Verbs', ['구급차를 부르고 알려요.', 'অ্যাম্বুলেন্স ডেকে জানাই।', 'I call an ambulance and report.']),
    vocab(U, 10, '침착하다', 'chimchakhada', 'শান্ত থাকা', 'to be calm', 'States', ['침착해요.', 'শান্ত আছি।', 'I stay calm.']),
    vocab(U, 11, '즉시', 'jeuksi', 'সঙ্গে সঙ্গে', 'immediately', 'Adverbs', ['즉시 알려요.', 'সঙ্গে সঙ্গে জানাই।', 'I report immediately.']),
    vocab(U, 12, '보고하다', 'bogohada', 'রিপোর্ট করা', 'to report', 'Verbs', ['사고를 보고해요.', 'দুর্ঘটনার রিপোর্ট করি।', 'I report the accident.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'In case of: -는 경우에', form: 'Verb stem + 는 경우에; adjective stem + ㄴ/은 경우에; noun + 인 경우에',
      bn: '"...ঘটলে / ...হলে": ক্রিয়ার মূলে 는 경우에 (사고가 나다 → 사고가 나는 경우에), বিশেষণে ㄴ 경우에 (위험하다 → 위험한 경우에) বা 은 경우에, বিশেষ্যে 인 경우에 (응급인 경우에)। নিয়ম ও নির্দেশে বেশি।',
      en: 'Means "in the case that ...". Verbs take 는 경우에 (사고가 나는 경우에); vowel adjectives take ㄴ 경우에 (위험한 경우에); consonant adjectives take 은 경우에; nouns take 인 경우에 (응급인 경우에). Common in rules and instructions.',
      whenToUse: 'Explaining what to do in an emergency.',
      examples: [
        { ko: '사고가 나는 경우에 즉시 알리세요.', bn: 'দুর্ঘটনা ঘটলে সঙ্গে সঙ্গে জানান।', en: 'In case of an accident, report immediately.', kind: 'positive' },
        { ko: '위험한 경우에 대피하세요.', bn: 'বিপজ্জনক হলে নিরাপদ স্থানে সরে যান।', en: 'In a dangerous case, evacuate.', kind: 'positive' },
        { ko: '응급인 경우에 구급차를 부르세요.', bn: 'জরুরি হলে অ্যাম্বুলেন্স ডাকুন।', en: 'In an emergency, call an ambulance.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 나은 경우에 for a verb: verbs take 는 (나는 경우에).', 'Writing 응급은 경우에: a noun takes 인 (응급인 경우에).'],
    }),
    grammar(U, 2, {
      name: 'As soon as: -자마자', form: 'Stem + 자마자',
      bn: '"...করার সাথে সাথেই": মূলের পরে 자마자, স্বর বা ব্যঞ্জন যাই হোক। দুটি কাজের মধ্যে বিরতি নেই।',
      en: 'Means "as soon as ...". Add 자마자 directly to the verb stem. There is no gap between the two actions.',
      whenToUse: 'Saying what to do right after something happens.',
      examples: [
        { ko: '사고가 나자마자 알려요.', bn: 'দুর্ঘটনা ঘটার সাথে সাথেই জানাই।', en: 'I report as soon as the accident happens.', kind: 'positive' },
        { ko: '연기가 나자마자 대피해요.', bn: 'ধোঁয়া হওয়ার সাথে সাথেই সরে যাই।', en: 'I evacuate as soon as there is smoke.', kind: 'positive' },
        { ko: '도착하자마자 전화해요.', bn: 'পৌঁছানোর সাথে সাথেই ফোন করি।', en: 'I phone as soon as I arrive.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 나서자마자 for "happen": use the plain stem 나자마자.', 'Putting a past tense before 자마자: 났자마자 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'An accident', lines: [
      { speaker: 'A', ko: '사고가 났어요! 의식이 없어요.', bn: 'দুর্ঘটনা হয়েছে! চেতনা নেই।', en: 'There has been an accident! There is no consciousness.' },
      { speaker: 'B', ko: '침착하세요. 구급차를 부르세요.', bn: 'শান্ত থাকুন। অ্যাম্বুলেন্স ডাকুন।', en: 'Stay calm. Call an ambulance.' },
      { speaker: 'A', ko: '네, 지금 부르고 있어요.', bn: 'হ্যাঁ, এখন ডাকছি।', en: 'Yes, I am calling now.' },
      { speaker: 'B', ko: '팀장님께도 즉시 알리세요.', bn: 'টিম লিডারকেও সঙ্গে সঙ্গে জানান।', en: 'Tell the team leader immediately too.' },
    ] },
    { id: 'd2', title: 'Reporting', lines: [
      { speaker: 'A', ko: '사고가 나는 경우에 어떻게 해요?', bn: 'দুর্ঘটনা ঘটলে কী করব?', en: 'What do I do in case of an accident?' },
      { speaker: 'B', ko: '사고가 나자마자 보고하세요.', bn: 'দুর্ঘটনা ঘটার সাথে সাথেই রিপোর্ট করুন।', en: 'Report as soon as it happens.' },
      { speaker: 'A', ko: '출혈이 있으면요?', bn: 'রক্তক্ষরণ হলে?', en: 'And if there is bleeding?' },
      { speaker: 'B', ko: '구급차를 부르고 도움을 요청하세요.', bn: 'অ্যাম্বুলেন্স ডেকে সাহায্য চান।', en: 'Call an ambulance and ask for help.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '구급차 = ?', ['অ্যাম্বুলেন্স', 'জরুরি অবস্থা', 'রক্তক্ষরণ', 'পোড়া'], 0, '구급차 মানে "অ্যাম্বুলেন্স"।', '구급차 means "ambulance".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "burn".', ['화상', '골절', '출혈', '의식'], 0, '화상 মানে "পোড়া"; 골절 হাড় ভাঙা।', '화상 is "burn"; 골절 is "fracture".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "immediately".', ['즉시', '침착', '응급', '보고'], 0, '즉시 মানে "সঙ্গে সঙ্গে"।', '즉시 means "immediately".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '사고가 나다 → "in case an accident happens"', ['사고가 나는 경우에', '사고가 난 경우에', '사고가 나은 경우에', '사고가 날는 경우에'], 0, 'ক্রিয়া: মূল + 는 경우에।', 'Verb: stem + 는 경우에.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '응급 → "in an emergency"', ['응급인 경우에', '응급은 경우에', '응급는 경우에', '응급하는 경우에'], 0, 'বিশেষ্য + 인 경우에।', 'Noun + 인 경우에.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '도착하다 → "as soon as I arrive"', ['도착하자마자', '도착한자마자', '도착하고자마자', '도착했자마자'], 0, '자마자 সরাসরি মূলের পরে।', '자마자 attaches directly to the stem.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '나다 → "as soon as it happens"', ['나자마자', '나서자마자', '났자마자', '나는자마자'], 0, 'মূল + 자마자।', 'Stem + 자마자.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 사고가 났어요!\nB: 침착하세요. 구급차를 부르세요.\nWhat does B say to do?', ['stay calm and call an ambulance', 'run away', 'wait', 'go home'], 0, 'সঠিক রূপ: 침착하세요 + 구급차를 부르세요।', 'B says stay calm and call an ambulance.'),
  ],
};
