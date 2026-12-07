import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l22';
// Lesson 22: 무단횡단을 하면 안 돼요 (road rules; grammar: -(으)면 안 되다, -(으)니까).
export const l22: Lesson = {
  id: U, unit: 22,
  objectives: ['Understand common public rules and road signs in words', 'Say what is not allowed with -(으)면 안 되다', 'Give a reason with -(으)니까'],
  vocabulary: [
    vocab(U, 1, '무단횡단', 'mudanhoengdan', 'নিয়ম ভেঙে রাস্তা পার হওয়া', 'jaywalking', 'Rules', ['무단횡단을 하면 안 돼요.', 'নিয়ম ভেঙে রাস্তা পার হওয়া যাবে না।', 'You must not jaywalk.']),
    vocab(U, 2, '신호등', 'sinhodeung', 'ট্রাফিক লাইট', 'traffic light', 'Road', ['신호등을 보세요.', 'ট্রাফিক লাইট দেখুন।', 'Look at the traffic light.']),
    vocab(U, 3, '횡단보도', 'hoengdanbodo', 'জেব্রা ক্রসিং', 'crosswalk', 'Road', ['횡단보도에서 건너세요.', 'জেব্রা ক্রসিংয়ে পার হন।', 'Cross at the crosswalk.']),
    vocab(U, 4, '건너다', 'geonneoda', 'পার হওয়া', 'to cross', 'Verbs', ['횡단보도에서 건너세요.', 'জেব্রা ক্রসিংয়ে পার হন।', 'Cross at the crosswalk.']),
    vocab(U, 5, '차', 'cha', 'গাড়ি', 'car', 'Road', ['차가 와요.', 'গাড়ি আসছে।', 'A car is coming.']),
    vocab(U, 6, '조심하다', 'josimhada', 'সতর্ক থাকা', 'to be careful', 'Verbs', ['차를 조심하세요.', 'গাড়ি থেকে সতর্ক থাকুন।', 'Watch out for cars.']),
    vocab(U, 7, '위험하다', 'wiheomhada', 'বিপজ্জনক হওয়া', 'to be dangerous', 'States', ['길이 위험해요.', 'রাস্তা বিপজ্জনক।', 'The road is dangerous.']),
    vocab(U, 8, '규칙', 'gyuchik', 'নিয়ম', 'rule', 'Rules', ['규칙이 있어요.', 'নিয়ম আছে।', 'There is a rule.']),
    vocab(U, 9, '지키다', 'jikida', 'মেনে চলা', 'to keep, to obey', 'Verbs', ['규칙을 지키세요.', 'নিয়ম মেনে চলুন।', 'Please follow the rules.']),
    vocab(U, 10, '담배', 'dambae', 'সিগারেট', 'cigarette', 'Rules', ['담배를 피우면 안 돼요.', 'ধূমপান করা যাবে না।', 'You must not smoke.']),
    vocab(U, 11, '피우다', 'piuda', 'ধূমপান করা', 'to smoke', 'Verbs', ['담배를 피우고 싶어요.', 'ধূমপান করতে চাই।', 'I want to smoke.']),
    vocab(U, 12, '금지', 'geumji', 'নিষেধ', 'prohibition', 'Rules', ['여기는 담배 금지예요.', 'এখানে ধূমপান নিষেধ।', 'Smoking is prohibited here.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Must not: -(으)면 안 되다', form: 'Vowel stem + 면 안 돼요 / consonant stem + 으면 안 돼요',
      bn: 'নিষেধ: "...করা যাবে না"। স্বরে শেষ মূলের পরে 면 안 돼요 (건너다 → 건너면), ব্যঞ্জনে 으면 안 돼요 (먹다 → 먹으면)। 하다 → 하면 안 돼요।',
      en: 'Says something is not allowed: "must not". After a vowel stem add 면 안 돼요 (건너다 → 건너면 안 돼요); after a consonant stem add 으면 안 돼요 (먹다 → 먹으면 안 돼요).',
      whenToUse: 'Reading and giving rules in public places and at work.',
      examples: [
        { ko: '무단횡단을 하면 안 돼요.', bn: 'নিয়ম ভেঙে রাস্তা পার হওয়া যাবে না।', en: 'You must not jaywalk.', kind: 'negative' },
        { ko: '여기서 담배를 피우면 안 돼요.', bn: 'এখানে ধূমপান করা যাবে না।', en: 'You must not smoke here.', kind: 'negative' },
        { ko: '신호등이 빨간색일 때 건너면 안 돼요.', bn: 'লাইট লাল হলে পার হওয়া যাবে না।', en: 'You must not cross when the light is red.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 먹면 안 돼요: 먹 ends in a consonant, so 먹으면.', 'Using 안 되다 alone to mean "do not": it needs the -(으)면 part.'],
    }),
    grammar(U, 2, {
      name: 'Because: -(으)니까', form: 'Vowel stem + 니까 / consonant stem + 으니까',
      bn: 'কারণ: "...বলে / ...তাই"। স্বরে শেষ মূলের পরে 니까 (위험하다 → 위험하니까), ব্যঞ্জনে 으니까 (없다 → 없으니까)। 아서/어서-র চেয়ে আলাদা: পরে অনুরোধ বা প্রস্তাব বসতে পারে।',
      en: 'Gives a reason: "because". Add 니까 after a vowel stem (위험하다 → 위험하니까) and 으니까 after a consonant stem (없다 → 없으니까). Unlike -아서/어서, it can be followed by a request or suggestion.',
      whenToUse: 'Giving a reason and then asking someone to act.',
      examples: [
        { ko: '위험하니까 조심하세요.', bn: 'বিপজ্জনক, তাই সতর্ক থাকুন।', en: 'It is dangerous, so be careful.', kind: 'positive' },
        { ko: '시간이 없으니까 택시를 타요.', bn: 'সময় নেই, তাই ট্যাক্সি নিই।', en: 'There is no time, so let us take a taxi.', kind: 'positive' },
        { ko: '비가 오니까 집에서 쉬세요.', bn: 'বৃষ্টি হচ্ছে, তাই বাসায় বিশ্রাম নিন।', en: 'It is raining, so rest at home.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 없니까: 없 ends in a consonant, so 없으니까.', 'Confusing it with 아서/어서: only -(으)니까 can take a request after it.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the crossing', lines: [
      { speaker: 'A', ko: '신호등이 빨간색이에요.', bn: 'লাইট লাল।', en: 'The light is red.' },
      { speaker: 'B', ko: '무단횡단을 하면 안 돼요.', bn: 'নিয়ম ভেঙে পার হওয়া যাবে না।', en: 'We must not jaywalk.' },
      { speaker: 'A', ko: '네, 위험하니까 기다려요.', bn: 'হ্যাঁ, বিপজ্জনক তাই অপেক্ষা করি।', en: 'Yes, it is dangerous, so let us wait.' },
      { speaker: 'B', ko: '횡단보도에서 건너요.', bn: 'জেব্রা ক্রসিংয়ে পার হই।', en: 'Let us cross at the crosswalk.' },
    ] },
    { id: 'd2', title: 'No smoking', lines: [
      { speaker: 'A', ko: '여기서 담배를 피우고 싶어요.', bn: 'এখানে ধূমপান করতে চাই।', en: 'I want to smoke here.' },
      { speaker: 'B', ko: '여기는 담배 금지예요.', bn: 'এখানে ধূমপান নিষেধ।', en: 'Smoking is prohibited here.' },
      { speaker: 'A', ko: '아, 규칙이 있어요?', bn: 'ওহ, নিয়ম আছে?', en: 'Oh, is there a rule?' },
      { speaker: 'B', ko: '네, 규칙을 지키세요.', bn: 'হ্যাঁ, নিয়ম মেনে চলুন।', en: 'Yes, please follow the rules.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '규칙 = ?', ['নিয়ম', 'গাড়ি', 'নিষেধ', 'বিপদ'], 0, '규칙 মানে "নিয়ম"; 금지 মানে "নিষেধ"।', '규칙 is "rule"; 금지 is "prohibition".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "traffic light".', ['횡단보도', '신호등', '차', '담배'], 1, '신호등 মানে "ট্রাফিক লাইট"।', '신호등 means "traffic light".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "dangerous".', ['위험하다', '조심하다', '지키다', '건너다'], 0, '위험하다 মানে "বিপজ্জনক হওয়া"।', '위험하다 means "to be dangerous".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '건너다 → "must not cross"', ['건너면 안 돼요', '건너으면 안 돼요', '건넌 안 돼요', '건너는 안 돼요'], 0, '너 স্বরে শেষ, তাই 면 안 돼요।', '건너 ends in a vowel, so 면 안 돼요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '먹다 → "must not eat"', ['먹으면 안 돼요', '먹면 안 돼요', '먹는 안 돼요', '먹어 안 돼요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 으면 안 돼요।', '먹 ends in a consonant, so 으면 안 돼요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '위험하다 → "because it is dangerous"', ['위험하니까', '위험하으니까', '위험하서', '위험한까'], 0, '하 স্বরে শেষ, তাই 니까।', '하 ends in a vowel, so 니까.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which is correct?', ['시간이 없으니까 택시를 타요.', '시간이 없니까 택시를 타요.', '시간이 없으서 택시를 타요.', '시간이 없으니 택시를 타요까.'], 0, '없 ব্যঞ্জনে শেষ, তাই 없으니까।', '없 ends in a consonant, so 없으니까.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 여기는 담배 금지예요.\nB: 아, 규칙이 있어요?\nWhat is not allowed?', ['smoking', 'eating', 'walking', 'phone calls'], 0, '담배 금지 = ধূমপান নিষেধ।', '담배 금지 means smoking is prohibited.'),
  ],
};
