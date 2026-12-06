import { b, base, ex, mcq, typed, vocab } from './helpers.mjs';

const V = [
  vocab('zh-v-009', '爸爸', 'bà ba', [4, 5], 'dad; father', 'বাবা', 'বা বা', 'noun', ['我爸爸很高。', 'Wǒ bàba hěn gāo.', 'My dad is tall.', 'আমার বাবা লম্বা।']),
  vocab('zh-v-010', '摸', 'mō', [1], 'to touch; to stroke', 'স্পর্শ করা; ছোঁয়া', 'মো', 'verb', ['请不要摸。', 'Qǐng bú yào mō.', 'Please do not touch.', 'দয়া করে ছোঁবেন না।']),
  vocab('zh-v-011', '喝', 'hē', [1], 'to drink', 'পান করা', 'হ্‌অ', 'verb', ['我喝水。', 'Wǒ hē shuǐ.', 'I drink water.', 'আমি পানি খাই।']),
  vocab('zh-v-012', '米', 'mǐ', [3], 'uncooked rice; (also) metre', 'চাল; (আরও) মিটার', 'মি', 'noun', ['我吃米饭。', 'Wǒ chī mǐfàn.', 'I eat (cooked) rice.', 'আমি ভাত খাই।']),
  vocab('zh-v-013', '五', 'wǔ', [3], 'five', 'পাঁচ', 'উ', 'number', ['我有五本书。', 'Wǒ yǒu wǔ běn shū.', 'I have five books.', 'আমার পাঁচটি বই আছে।']),
  vocab('zh-v-014', '鱼', 'yú', [2], 'fish', 'মাছ', 'ইউ', 'noun', ['我喜欢吃鱼。', 'Wǒ xǐhuan chī yú.', 'I like eating fish.', 'আমি মাছ খেতে পছন্দ করি।']),
  vocab('zh-v-015', '女', 'nǚ', [3], 'female; woman', 'নারী; মহিলা', 'নিউ', 'noun / adjective', ['她是女生。', 'Tā shì nǚshēng.', 'She is a girl (a female student).', 'সে একজন মেয়ে (ছাত্রী)।']),
];
export const vocabulary = V;

export const lesson = {
  id: 'mm180-l003', dayId: 'mm180-d003', day: 3, ...base,
  title: b('Simple finals: a o e i u ü', 'সরল ফাইনাল: a o e i u ü'),
  objectives: [
    b('Name and pronounce the six simple finals a, o, e, i, u and ü.', 'ছয়টি সরল ফাইনাল a, o, e, i, u ও ü-এর নাম বলতে ও উচ্চারণ করতে পারা।'),
    b('Distinguish u from ü by shape and sound.', 'আকৃতি ও ধ্বনি দিয়ে u ও ü আলাদা করতে পারা।'),
    b('Write i, u and ü as yi, wu and yu when they stand alone, and place the tone mark correctly.', 'i, u ও ü একা দাঁড়ালে yi, wu ও yu লিখতে এবং টোন চিহ্ন সঠিক জায়গায় বসাতে পারা।'),
  ],
  revision: {
    summary: b('Yesterday you learned the four tones and the neutral tone.', 'গতকাল আপনি চারটি টোন ও নিরপেক্ষ টোন শিখেছেন।'),
    items: [
      b('First tone is high and level (ā), second rises (á), third dips (ǎ), fourth falls (à).', 'প্রথম টোন উঁচু ও সমতল (ā), দ্বিতীয় ওঠে (á), তৃতীয় বাঁকে (ǎ), চতুর্থ নামে (à)।'),
      b('mā má mǎ mà are four different words.', 'mā má mǎ mà চারটি আলাদা শব্দ।'),
    ],
  },
  introduction: b(
    'A Pinyin syllable is built from an initial (the starting consonant, if any) and a final (the rest, centred on a vowel) plus a tone. Today you learn the six simple finals, the single-vowel finals: a, o, e, i, u and ü.',
    'পিনইনের একটি শব্দাংশ গঠিত হয় ইনিশিয়াল (শুরুর ব্যঞ্জনধ্বনি, থাকলে), ফাইনাল (বাকি অংশ, স্বরধ্বনিকেন্দ্রিক) এবং টোন দিয়ে। আজ আপনি ছয়টি সরল ফাইনাল শিখবেন, অর্থাৎ একক-স্বরের ফাইনাল: a, o, e, i, u ও ü।'),
  theory: [
    { heading: b('Initials and finals', 'ইনিশিয়াল ও ফাইনাল'),
      body: b('In hē, h is the initial and ē is the final. Some syllables have no initial, such as è. Every syllable has a final.',
        'hē-তে h হলো ইনিশিয়াল এবং ē হলো ফাইনাল। কিছু শব্দাংশে ইনিশিয়াল থাকে না, যেমন è। প্রতিটি শব্দাংশে ফাইনাল থাকে।') },
    { heading: b('The six simple finals', 'ছয়টি সরল ফাইনাল'),
      body: b('a, o, e, i, u, ü. They are the basic vowel sounds on which almost all other finals are built.',
        'a, o, e, i, u, ü। এগুলো মৌলিক স্বরধ্বনি, যার ওপর প্রায় সব অন্য ফাইনাল গঠিত।') },
    { heading: b('Where the tone mark goes', 'টোন চিহ্ন কোথায় বসে'),
      body: b('Put the mark on a if there is an a; otherwise on o or e. In iu and ui, put it on the second vowel. A single vowel takes the mark itself: hǎo, hē, mǐ.',
        'a থাকলে a-র ওপর চিহ্ন বসান; না থাকলে o বা e-র ওপর। iu ও ui-তে দ্বিতীয় স্বরবর্ণের ওপর বসান। একক স্বর নিজেই চিহ্ন নেয়: hǎo, hē, mǐ।') },
  ],
  vocabIds: V.map((v) => v.id),
  pronunciation: [
    { heading: b('How to say each final', 'প্রতিটি ফাইনাল কীভাবে বলবেন'),
      body: b('a: open mouth, like "ah". o: rounded lips, close to "uo"/"aw". e: unrounded back vowel; it is not English "e" in "bed" (relax the lips and pull the tongue back). i: like "ee". u: like "oo" with rounded lips. ü: say "ee" and round your lips without moving the tongue.',
        'a: মুখ খোলা, "আ"-এর মতো। o: ঠোঁট গোল, "উও"/"অ" ঘেঁষা। e: অগোলীয় পশ্চ-স্বর; ইংরেজি "bed"-এর "e" নয় (ঠোঁট শিথিল রেখে জিহ্বা পিছনে টানুন)। i: "ই"-এর মতো। u: ঠোঁট গোল করে "উ"। ü: "ই" বলুন এবং জিহ্বা না নড়িয়ে ঠোঁট গোল করুন।'),
      examples: ['bà', 'mō', 'hē', 'mǐ', 'wǔ', 'yú'] },
    { heading: b('Common mistakes', 'সাধারণ ভুল'),
      body: b('Saying e like English "e" in "bed"; saying ü like u (yú is not wú); using one fixed English sound for i. The final i is pronounced differently after z, c, s, zh, ch, sh and r; you will learn this in Week 2.',
        'e-কে ইংরেজি "bed"-এর "e"-এর মতো বলা; ü-কে u-এর মতো বলা (yú আর wú এক নয়); i-এর জন্য একটি স্থির ইংরেজি ধ্বনি ব্যবহার করা। z, c, s, zh, ch, sh ও r-এর পরে i আলাদাভাবে উচ্চারিত হয়; এটি আপনি দ্বিতীয় সপ্তাহে শিখবেন।') },
    { heading: b('Bangla guide', 'বাংলা নির্দেশিকা'),
      body: b('Approximate Bangla sounds: a ≈ আ, o ≈ ও, i ≈ ই, u ≈ উ. Bangla has no exact match for e or ü, so use the audio.',
        'আনুমানিক বাংলা ধ্বনি: a ≈ আ, o ≈ ও, i ≈ ই, u ≈ উ। e ও ü-র সঠিক বাংলা মিল নেই, তাই অডিও অনুসরণ করুন।') },
  ],
  characters: [
    { text: '五', reading: 'wǔ', note: b('"five". Note the spelling wǔ: the final u standing alone is written wu.', '"পাঁচ"। বানান লক্ষ্য করুন wǔ: একা u ফাইনাল wu লেখা হয়।') },
    { text: '鱼', reading: 'yú', note: b('"fish". It developed from a picture of a fish. The final ü alone is written yu.', '"মাছ"। এটি মাছের ছবি থেকে বিকশিত। একা ü ফাইনাল yu লেখা হয়।') },
    { text: '女', reading: 'nǚ', note: b('"woman, female". After n (and l) the final ü keeps its two dots: nǚ. It is also the left part of 妈 from Day 2.', '"নারী"। n (এবং l)-এর পরে ü তার দুটি বিন্দু রাখে: nǚ। এটি দ্বিতীয় দিনের 妈-র বাঁ অংশও।') },
  ],
  grammar: [
    { id: 'zh-gr-003', heading: b('Spelling rule: i, u and ü without an initial', 'বানানের নিয়ম: ইনিশিয়াল ছাড়া i, u ও ü'),
      body: b('When i, u or ü is the whole syllable it is written yi, wu or yu. So 一 is yī, 五 is wǔ and 鱼 is yú. After n and l, ü keeps its dots (nǚ); after j, q and x it is written u without dots (you will see this in Week 2).',
        'i, u বা ü সম্পূর্ণ শব্দাংশ হলে তা লেখা হয় yi, wu বা yu। তাই 一 হলো yī, 五 হলো wǔ এবং 鱼 হলো yú। n ও l-এর পরে ü বিন্দু রাখে (nǚ); j, q ও x-এর পরে বিন্দুছাড়া u লেখা হয় (দ্বিতীয় সপ্তাহে দেখবেন)।'),
      examples: ['yī', 'wǔ', 'yú', 'nǚ'] },
  ],
  examples: V.map((v, i) => ex(`e${i + 1}`, v)),
  explanation: b(
    'The six simple finals are a, o, e, i, u and ü. Keep u and ü apart: ü needs rounded lips with the tongue position of "ee". When a final stands alone it is respelled yi, wu or yu. Put the tone mark on a, else o or e, else the single vowel.',
    'ছয়টি সরল ফাইনাল হলো a, o, e, i, u ও ü। u ও ü আলাদা রাখুন: ü-তে "ই"-এর জিহ্বা-অবস্থানে ঠোঁট গোল করতে হয়। কোনো ফাইনাল একা দাঁড়ালে তা yi, wu বা yu লেখা হয়। টোন চিহ্ন a-তে, না হলে o বা e-তে, না হলে একক স্বরে বসান।'),
  audioPractice: {
    instruction: b('Listen to each word and repeat it. Pay attention to the final: ah, o, e, ee, oo and rounded ee.', 'প্রতিটি শব্দ শুনে পুনরাবৃত্তি করুন। ফাইনালের দিকে মনোযোগ দিন: আ, ও, e, ই, উ ও গোল ই।'),
    vocabIds: V.map((v) => v.id),
  },
  listening: [
    mcq('zh-q-0301', 'listening', b('Listen and choose the Pinyin you hear.', 'শুনে যে পিনইন শুনলেন তা বেছে নিন।'), ['mǐ', 'mō', 'hē', 'wǔ'], 'mǐ',
      b('The character is 米, mǐ, with the final i and the third tone.', 'অক্ষরটি 米, mǐ—ফাইনাল i ও তৃতীয় টোন।'), '米'),
    mcq('zh-q-0302', 'listening', b('Listen and choose the Pinyin you hear.', 'শুনে যে পিনইন শুনলেন তা বেছে নিন।'), ['yú', 'wú', 'yī', 'nǚ'], 'yú',
      b('The character is 鱼, yú: ü (rounded) with the second tone. Do not confuse it with wú.', 'অক্ষরটি 鱼, yú: গোল ü ও দ্বিতীয় টোন। wú-র সঙ্গে গুলিয়ে ফেলবেন না।'), '鱼'),
  ],
  speaking: [
    { id: 's1', prompt: b('Say the six simple finals slowly, one after another.', 'ছয়টি সরল ফাইনাল ধীরে ধীরে একটির পর একটি বলুন।'), target: 'a o e i u ü', reading: 'a, o, e, i, u, ü', en: 'the six simple finals', bn: 'ছয়টি সরল ফাইনাল' },
    { id: 's2', prompt: b('Say the sentence aloud.', 'বাক্যটি জোরে বলুন।'), target: '我喝水。', reading: 'Wǒ hē shuǐ.', en: 'I drink water.', bn: 'আমি পানি খাই।' },
  ],
  reading: {
    passage: { text: '我爸爸喝水。我吃米饭。', reading: 'Wǒ bàba hē shuǐ. Wǒ chī mǐfàn.', en: 'My dad drinks water. I eat rice.', bn: 'আমার বাবা পানি খান। আমি ভাত খাই।' },
    questions: [
      mcq('zh-q-0303', 'reading', b('What does the speaker’s dad drink?', 'বক্তার বাবা কী পান করেন?'), ['Water', 'Tea', 'Milk', 'Juice'], 'Water',
        b('我爸爸喝水: my dad drinks water (水).', '我爸爸喝水: আমার বাবা পানি (水) খান।')),
      mcq('zh-q-0304', 'reading', b('What does the speaker eat?', 'বক্তা কী খান?'), ['Rice', 'Fish', 'Bread', 'Noodles'], 'Rice',
        b('我吃米饭: I eat (cooked) rice.', '我吃米饭: আমি ভাত খাই।')),
    ],
  },
  writing: [
    typed('zh-q-0305', 'writing', b('Type the Pinyin for 五 (tone mark or number).', '五-এর পিনইন টাইপ করুন (টোন চিহ্ন বা সংখ্যা)।'), ['wǔ'],
      b('五 is wǔ: the final u alone is written wu, third tone.', '五 হলো wǔ: একা u হলো wu, তৃতীয় টোন।')),
    typed('zh-q-0306', 'writing', b('Type the Pinyin for 鱼 (tone mark or number).', '鱼-এর পিনইন টাইপ করুন (টোন চিহ্ন বা সংখ্যা)।'), ['yú'],
      b('鱼 is yú: the final ü alone is written yu, second tone.', '鱼 হলো yú: একা ü হলো yu, দ্বিতীয় টোন।')),
    typed('zh-q-0307', 'writing', b('Type how the final u is spelled when it is a whole syllable (two letters).', 'u ফাইনাল সম্পূর্ণ শব্দাংশ হলে কীভাবে বানান হয় তা টাইপ করুন (দুটি অক্ষর)।'), ['wu'],
      b('A lone u is written wu.', 'একা u লেখা হয় wu।')),
  ],
  quiz: [
    mcq('zh-q-0308', 'pronunciation', b('Which description matches ü?', 'কোন বর্ণনাটি ü-র সঙ্গে মেলে?'), ['Say "ee" with rounded lips', 'Say "oo" with spread lips', 'Say "ah" with a wide mouth', 'Say "e" as in "bed"'], 'Say "ee" with rounded lips',
      b('ü has the tongue position of "ee" with rounded lips.', 'ü-তে জিহ্বার অবস্থান "ই"-এর মতো, ঠোঁট গোল।')),
    mcq('zh-q-0309', 'grammar', b('How is the final i written when it is a whole syllable?', 'i ফাইনাল সম্পূর্ণ শব্দাংশ হলে কীভাবে লেখা হয়?'), ['yi', 'ii', 'ji', 'wi'], 'yi',
      b('A lone i is written yi, as in 一 yī.', 'একা i লেখা হয় yi, যেমন 一 yī।')),
    mcq('zh-q-0310', 'grammar', b('Where does the tone mark go in "hao"?', '"hao"-তে টোন চিহ্ন কোথায় বসে?'), ['On the a (hǎo)', 'On the o (haǒ)', 'On both vowels', 'On the h'], 'On the a (hǎo)',
      b('If there is an a, it takes the mark: hǎo.', 'a থাকলে সেটিই চিহ্ন নেয়: hǎo।')),
    typed('zh-q-0311', 'characters', b('Type the Pinyin for 米.', '米-এর পিনইন টাইপ করুন।'), ['mǐ'],
      b('米 is mǐ, third tone.', '米 হলো mǐ, তৃতীয় টোন।')),
  ],
  homework: [
    b('Say the six finals ten times, checking that u and ü sound different.', 'ছয়টি ফাইনাল দশবার বলুন এবং u ও ü আলাদা শোনাচ্ছে কি না দেখুন।'),
    b('Write yī, wǔ, yú and nǚ with correct tone marks, then check against the vocabulary list.', 'সঠিক টোন চিহ্নসহ yī, wǔ, yú ও nǚ লিখুন, তারপর শব্দতালিকার সঙ্গে মিলিয়ে নিন।'),
    b('Read all seven words aloud and record yourself on your own device to compare with the audio.', 'সাতটি শব্দ জোরে পড়ুন এবং নিজের ডিভাইসে রেকর্ড করে অডিওর সঙ্গে তুলনা করুন।'),
  ],
  assessment: [
    mcq('zh-q-0312', 'grammar', b('How is the final ü written when it is a whole syllable?', 'ü ফাইনাল সম্পূর্ণ শব্দাংশ হলে কীভাবে লেখা হয়?'), ['yu', 'wu', 'ü', 'yü'], 'yu',
      b('A lone ü is written yu, as in 鱼 yú.', 'একা ü লেখা হয় yu, যেমন 鱼 yú।')),
    mcq('zh-q-0313', 'vocabulary', b('Which word means "five"?', 'কোন শব্দের অর্থ "পাঁচ"?'), ['wǔ', 'yú', 'mǐ', 'hē'], 'wǔ',
      b('五 (wǔ) means five.', '五 (wǔ) মানে পাঁচ।')),
    typed('zh-q-0314', 'vocabulary', b('Type the Pinyin for 喝 (to drink).', '喝 (পান করা)-এর পিনইন টাইপ করুন।'), ['hē'],
      b('喝 is hē, first tone.', '喝 হলো hē, প্রথম টোন।')),
  ],
};
