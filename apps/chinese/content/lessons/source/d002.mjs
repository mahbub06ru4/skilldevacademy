import { b, base, ex, mcq, order, typed, vocab } from './helpers.mjs';

const V = [
  vocab('zh-v-005', '妈妈', 'mā ma', [1, 5], 'mum; mother', 'মা', 'মা মা', 'noun',
    ['我妈妈很好。', 'Wǒ māma hěn hǎo.', 'My mum is well.', 'আমার মা ভালো আছেন।']),
  vocab('zh-v-006', '麻', 'má', [2], 'hemp; numb, tingling', 'শণ; অসাড়, ঝিনঝিনে', 'মা (সুর ওপরে ওঠে)', 'noun / adjective',
    ['花椒很麻。', 'Huājiāo hěn má.', 'Sichuan peppercorns are mouth-numbing.', 'সিচুয়ান গোলমরিচ মুখ অসাড় করে দেয়।']),
  vocab('zh-v-007', '马', 'mǎ', [3], 'horse', 'ঘোড়া', 'মা (সুর নিচে নেমে আবার ওঠে)', 'noun',
    ['这是一匹马。', 'Zhè shì yì pǐ mǎ.', 'This is a horse.', 'এটি একটি ঘোড়া।']),
  vocab('zh-v-008', '骂', 'mà', [4], 'to scold; to swear at', 'বকা দেওয়া; গালি দেওয়া', 'মা (সুর ওপর থেকে নিচে নামে)', 'verb',
    ['不要骂人。', 'Bú yào mà rén.', 'Do not swear at people.', 'মানুষকে গালি দিও না।']),
];
export const vocabulary = V;

export const lesson = {
  id: 'mm180-l002', dayId: 'mm180-d002', day: 2, ...base,
  title: b('The four tones and the neutral tone', 'চারটি টোন ও নিরপেক্ষ টোন'),
  objectives: [
    b('Describe the pitch shape of the four tones and the neutral tone.', 'চারটি টোন ও নিরপেক্ষ টোনের সুরের আকৃতি বর্ণনা করতে পারা।'),
    b('Tell mā, má, mǎ and mà apart when you hear them.', 'mā, má, mǎ ও mà শুনে আলাদা করতে পারা।'),
    b('Read the tone marks on Pinyin syllables and name the tone.', 'পিনইনের টোন চিহ্ন পড়ে টোনের নাম বলতে পারা।'),
  ],
  revision: {
    summary: b('Yesterday you learned how Putonghua, Hanzi and Pinyin fit together.', 'গতকাল আপনি শিখেছেন পুতংহুয়া, হানজি ও পিনইন কীভাবে মিলে কাজ করে।'),
    items: [
      b('Pinyin spells Mandarin sounds with Latin letters; it does not replace characters.', 'পিনইন লাতিন অক্ষরে মান্দারিনের ধ্বনি বানান করে; এটি অক্ষরের বিকল্প নয়।'),
      b('中文 zhōngwén = Chinese language; 汉字 hànzì = Chinese characters; 普通话 pǔtōnghuà = standard Mandarin.', '中文 zhōngwén = চীনা ভাষা; 汉字 hànzì = চীনা অক্ষর; 普通话 pǔtōnghuà = প্রমিত মান্দারিন।'),
    ],
  },
  introduction: b(
    'Mandarin is a tonal language: the pitch pattern of a syllable is part of the word. The same letters, ma, form four different words depending on the tone. Today you learn to hear and produce the four tones and the neutral tone.',
    'মান্দারিন একটি টোনভিত্তিক ভাষা: শব্দাংশের সুরের ধরন শব্দেরই অংশ। একই অক্ষর ma টোন অনুযায়ী চারটি আলাদা শব্দ হয়। আজ আপনি চারটি টোন ও নিরপেক্ষ টোন শুনতে ও বলতে শিখবেন।'),
  theory: [
    { heading: b('What a tone is', 'টোন কী'),
      body: b('A tone is the pitch movement of a syllable. Pitch is relative to your own voice: a high pitch for you is not the same as for another speaker.',
        'টোন হলো শব্দাংশের সুরের গতিপথ। সুর আপেক্ষিক—আপনার কাছে যা উঁচু, অন্য বক্তার কাছে তা একই নয়।') },
    { heading: b('The four tones and the neutral tone', 'চারটি টোন ও নিরপেক্ষ টোন'),
      body: b('First tone ā: high and level. Second tone á: rising, like a question "what?". Third tone ǎ: low, dipping down and rising. Fourth tone à: sharp falling. Neutral tone: no mark, short and light; its pitch depends on the tone before it.',
        'প্রথম টোন ā: উঁচু ও সমতল। দ্বিতীয় টোন á: ওপরে ওঠা, যেমন প্রশ্নের "কী?"-র মতো। তৃতীয় টোন ǎ: নিচু, নিচে নেমে আবার ওঠে। চতুর্থ টোন à: তীব্রভাবে নেমে যাওয়া। নিরপেক্ষ টোন: কোনো চিহ্ন নেই, ছোট ও হালকা; এর সুর আগের টোনের ওপর নির্ভর করে।') },
    { heading: b('Tone marks', 'টোন চিহ্ন'),
      body: b('In Pinyin the tone is written as a mark above the vowel: ¯ (first), ´ (second), ˇ (third), ` (fourth). The neutral tone has no mark.',
        'পিনইনে টোন স্বরবর্ণের ওপরে চিহ্ন দিয়ে লেখা হয়: ¯ (প্রথম), ´ (দ্বিতীয়), ˇ (তৃতীয়), ` (চতুর্থ)। নিরপেক্ষ টোনে কোনো চিহ্ন নেই।') },
  ],
  vocabIds: V.map((v) => v.id),
  pronunciation: [
    { heading: b('Pitch contours', 'সুরের রেখা'),
      body: b('Teachers often describe the contours on a five-level pitch scale: first tone 55, second tone 35, third tone 214 (full form), fourth tone 51. In normal speech the third tone is often only the low part. Keep the first tone high and steady for its whole length.',
        'শিক্ষকরা প্রায়ই পাঁচ-স্তরের সুরমানে রেখাগুলো বর্ণনা করেন: প্রথম টোন ৫৫, দ্বিতীয় ৩৫, তৃতীয় ২১৪ (পূর্ণ রূপ), চতুর্থ ৫১। স্বাভাবিক কথায় তৃতীয় টোনে প্রায়ই শুধু নিচু অংশটুকু থাকে। প্রথম টোন পুরো সময় উঁচু ও স্থির রাখুন।'),
      examples: ['mā', 'má', 'mǎ', 'mà'] },
    { heading: b('Common mistakes', 'সাধারণ ভুল'),
      body: b('Learners often confuse the second and third tones, start the first tone too low, or do not fall far enough in the fourth tone. Do not raise your voice at the end of a statement: tones are not question intonation.',
        'শিক্ষার্থীরা প্রায়ই দ্বিতীয় ও তৃতীয় টোন গুলিয়ে ফেলেন, প্রথম টোন খুব নিচু থেকে শুরু করেন, বা চতুর্থ টোনে যথেষ্ট নামেন না। বিবৃতির শেষে গলা তুলবেন না: টোন মানে প্রশ্নের সুর নয়।') },
  ],
  characters: [
    { text: '马', reading: 'mǎ', note: b('"horse". It began as a picture of a horse.', '"ঘোড়া"। এটি প্রথমে ঘোড়ার ছবি থেকে এসেছে।') },
    { text: '妈', reading: 'mā', note: b('"mum". It has the woman radical 女 on the left and 马 on the right, which hints at the sound mǎ/mā.', '"মা"। বাঁয়ে নারী-মূলবর্ণ 女 এবং ডানে 马, যা mǎ/mā ধ্বনির ইঙ্গিত দেয়।') },
  ],
  grammar: [
    { id: 'zh-gr-002', heading: b('Language note: tone changes the word', 'ভাষা-টীকা: টোন শব্দ বদলে দেয়'),
      body: b('Tone is part of a syllable’s identity. mā (mum), má (hemp), mǎ (horse) and mà (to scold) are four different words. Tone does not mark questions or feelings.',
        'টোন শব্দাংশের পরিচয়ের অংশ। mā (মা), má (শণ), mǎ (ঘোড়া) ও mà (বকা দেওয়া)—চারটি আলাদা শব্দ। টোন প্রশ্ন বা অনুভূতি বোঝায় না।'),
      examples: ['mā', 'má', 'mǎ', 'mà'] },
  ],
  examples: [ex('e1', V[0]), ex('e2', V[1]), ex('e3', V[2]), ex('e4', V[3])],
  explanation: b(
    'There are four full tones and a neutral tone. Say them with a clear shape: high level, rising, low dipping, falling. Always check the tone mark when you read Pinyin, because a different tone is a different word.',
    'চারটি পূর্ণ টোন ও একটি নিরপেক্ষ টোন আছে। স্পষ্ট আকৃতিতে বলুন: উঁচু সমতল, ওঠা, নিচু-বাঁকা, নামা। পিনইন পড়ার সময় সবসময় টোন চিহ্ন দেখুন, কারণ আলাদা টোন মানে আলাদা শব্দ।'),
  audioPractice: {
    instruction: b('Listen to each word and copy the pitch shape with your hand, moving it high-level, up, down-up and down.', 'প্রতিটি শব্দ শুনে হাত দিয়ে সুরের আকৃতি নকল করুন: উঁচু সমতল, ওপরে, নিচে-ওপরে, নিচে।'),
    vocabIds: V.map((v) => v.id),
  },
  listening: [
    mcq('zh-q-0201', 'listening', b('Listen and choose the syllable you hear.', 'শুনে যে শব্দাংশ শুনলেন তা বেছে নিন।'), ['mā', 'má', 'mǎ', 'mà'], 'mǎ',
      b('The character is 马, third tone: mǎ.', 'অক্ষরটি 马, তৃতীয় টোন: mǎ।'), '马'),
    mcq('zh-q-0202', 'listening', b('Listen and choose the syllable you hear.', 'শুনে যে শব্দাংশ শুনলেন তা বেছে নিন।'), ['mā', 'má', 'mǎ', 'mà'], 'mà',
      b('The character is 骂, fourth tone: mà.', 'অক্ষরটি 骂, চতুর্থ টোন: mà।'), '骂'),
  ],
  speaking: [
    { id: 's1', prompt: b('Say the four tones in order, with a clear pitch shape.', 'স্পষ্ট সুরের আকৃতিতে চারটি টোন ক্রমানুসারে বলুন।'), target: '妈 麻 马 骂', reading: 'mā má mǎ mà', en: 'mum, hemp, horse, to scold', bn: 'মা, শণ, ঘোড়া, বকা দেওয়া' },
    { id: 's2', prompt: b('Say the sentence aloud.', 'বাক্যটি জোরে বলুন।'), target: '这是一匹马。', reading: 'Zhè shì yì pǐ mǎ.', en: 'This is a horse.', bn: 'এটি একটি ঘোড়া।' },
  ],
  reading: {
    passage: { text: '这是一匹马。我妈妈很好。', reading: 'Zhè shì yì pǐ mǎ. Wǒ māma hěn hǎo.', en: 'This is a horse. My mum is well.', bn: 'এটি একটি ঘোড়া। আমার মা ভালো আছেন।' },
    questions: [
      mcq('zh-q-0203', 'reading', b('Which animal is mentioned?', 'কোন প্রাণীর কথা বলা হয়েছে?'), ['A horse', 'A fish', 'A dog', 'A cat'], 'A horse',
        b('这是一匹马: this is a horse (马).', '这是一匹马: এটি একটি ঘোড়া (马)।')),
      mcq('zh-q-0204', 'reading', b('Which tone does 马 have?', '马-এর টোন কোনটি?'), ['First', 'Second', 'Third', 'Fourth'], 'Third',
        b('马 is mǎ: the mark ˇ is the third tone.', '马 হলো mǎ: ˇ চিহ্ন মানে তৃতীয় টোন।')),
    ],
  },
  writing: [
    typed('zh-q-0205', 'writing', b('Type the Pinyin with a tone mark or number for 骂.', '骂-এর পিনইন টোন চিহ্ন বা সংখ্যাসহ টাইপ করুন।'), ['mà'],
      b('骂 is mà, fourth tone (falling).', '骂 হলো mà, চতুর্থ টোন (নামতি)।')),
    typed('zh-q-0206', 'writing', b('Type the tone number (1-4) of 麻 (má).', '麻 (má)-এর টোন সংখ্যা (১-৪) টাইপ করুন।'), ['2'],
      b('má has the rising mark ´: second tone.', 'má-তে ওঠার চিহ্ন ´ আছে: দ্বিতীয় টোন।')),
    typed('zh-q-0207', 'writing', b('Type the Chinese character for "horse" (use a Chinese input method).', '"ঘোড়া"-র চীনা অক্ষর টাইপ করুন (চীনা ইনপুট পদ্ধতি ব্যবহার করুন)।'), ['马'],
      b('"Horse" is 马 (mǎ).', '"ঘোড়া" হলো 马 (mǎ)।')),
  ],
  quiz: [
    mcq('zh-q-0208', 'pronunciation', b('Which tone is ǎ?', 'ǎ কোন টোন?'), ['First', 'Second', 'Third', 'Fourth'], 'Third',
      b('The mark ˇ is the third tone.', 'ˇ চিহ্ন মানে তৃতীয় টোন।')),
    mcq('zh-q-0209', 'pronunciation', b('Which tone is high and level?', 'কোন টোন উঁচু ও সমতল?'), ['First', 'Second', 'Third', 'Fourth'], 'First',
      b('The first tone (ā) stays high and level.', 'প্রথম টোন (ā) উঁচু ও সমতল থাকে।')),
    mcq('zh-q-0210', 'vocabulary', b('Which syllable means "horse"?', 'কোন শব্দাংশের অর্থ "ঘোড়া"?'), ['mā', 'má', 'mǎ', 'mà'], 'mǎ',
      b('马 (mǎ) means horse.', '马 (mǎ) মানে ঘোড়া।')),
    order('zh-q-0211', 'pronunciation', b('Put the syllables in tone order: first, second, third, fourth.', 'শব্দাংশগুলো টোনের ক্রমে সাজান: প্রথম, দ্বিতীয়, তৃতীয়, চতুর্থ।'),
      ['mǎ', 'mā', 'mà', 'má'], ['mā', 'má', 'mǎ', 'mà'], b('The order is mā (1), má (2), mǎ (3), mà (4).', 'ক্রম হলো mā (১), má (২), mǎ (৩), mà (৪)।')),
  ],
  homework: [
    b('Say mā má mǎ mà ten times, in order, then in a random order you choose.', 'mā má mǎ mà ক্রমানুসারে দশবার বলুন, তারপর নিজের ইচ্ছামতো এলোমেলো ক্রমে বলুন।'),
    b('Draw the four contours on paper (level, rising, dipping, falling) and write the matching syllable under each.', 'কাগজে চারটি সুররেখা আঁকুন (সমতল, ওঠা, বাঁকা, নামা) এবং প্রতিটির নিচে মিলিয়ে শব্দাংশ লিখুন।'),
    b('Listen to the four words again tomorrow morning before starting Day 3.', 'তৃতীয় দিন শুরুর আগে কাল সকালে চারটি শব্দ আবার শুনুন।'),
  ],
  assessment: [
    mcq('zh-q-0212', 'pronunciation', b('What does the fourth tone do?', 'চতুর্থ টোন কী করে?'), ['It falls sharply', 'It rises', 'It stays level and high', 'It dips and rises'], 'It falls sharply',
      b('The fourth tone (à) is a sharp fall.', 'চতুর্থ টোন (à) তীব্রভাবে নামে।')),
    mcq('zh-q-0213', 'vocabulary', b('Which word means "to scold"?', 'কোন শব্দের অর্থ "বকা দেওয়া"?'), ['mā', 'má', 'mǎ', 'mà'], 'mà',
      b('骂 (mà) means to scold.', '骂 (mà) মানে বকা দেওয়া।')),
    typed('zh-q-0214', 'pronunciation', b('Type the tone number (1-4) of mā.', 'mā-এর টোন সংখ্যা (১-৪) টাইপ করুন।'), ['1'],
      b('mā has the level mark ¯: first tone.', 'mā-তে সমতল চিহ্ন ¯ আছে: প্রথম টোন।')),
  ],
};
