import { b, base, ex, mcq, typed, vocab } from './helpers.mjs';

const V = [
  vocab('zh-v-001', '中文', 'zhōng wén', [1, 2], 'Chinese (the language)', 'চীনা ভাষা', 'ঝোং ওয়েন', 'term',
    ['我学中文。', 'Wǒ xué Zhōngwén.', 'I am learning Chinese.', 'আমি চীনা ভাষা শিখি।']),
  vocab('zh-v-002', '汉字', 'hàn zì', [4, 4], 'Chinese characters', 'চীনা অক্ষর (হানজি)', 'হান জি', 'term',
    ['汉字很有意思。', 'Hànzì hěn yǒu yìsi.', 'Chinese characters are very interesting.', 'চীনা অক্ষরগুলো খুব মজার।']),
  vocab('zh-v-003', '拼音', 'pīn yīn', [1, 1], 'Pinyin (the Chinese phonetic spelling system)', 'পিনইন (চীনা ধ্বনিভিত্তিক বানান পদ্ধতি)', 'পিন ইন', 'term',
    ['拼音帮助我们读汉字。', 'Pīnyīn bāngzhù wǒmen dú Hànzì.', 'Pinyin helps us read Chinese characters.', 'পিনইন আমাদের চীনা অক্ষর পড়তে সাহায্য করে।']),
  vocab('zh-v-004', '普通话', 'pǔ tōng huà', [3, 1, 4], 'Putonghua; standard Mandarin', 'পুতংহুয়া; মান্দারিন চীনা ভাষার প্রমিত রূপ', 'পু থোং হুয়া', 'term',
    ['他说普通话。', 'Tā shuō pǔtōnghuà.', 'He speaks Putonghua (standard Mandarin).', 'সে পুতংহুয়া (প্রমিত মান্দারিন) বলে।']),
];

export const vocabulary = V;

export const lesson = {
  id: 'mm180-l001', dayId: 'mm180-d001', day: 1, ...base,
  title: b('Welcome: Mandarin, Putonghua and the Chinese writing system', 'স্বাগতম: মান্দারিন, পুতংহুয়া ও চীনা লেখনপদ্ধতি'),
  objectives: [
    b('Explain the difference between Mandarin (Putonghua), Pinyin and Hanzi.', 'মান্দারিন (পুতংহুয়া), পিনইন ও হানজির মধ্যে পার্থক্য ব্যাখ্যা করতে পারা।'),
    b('Describe how the 180-day course is organised.', '১৮০ দিনের কোর্সটি কীভাবে সাজানো তা বর্ণনা করতে পারা।'),
    b('Recognise and say four key terms: 中文, 汉字, 拼音 and 普通话.', 'চারটি মূল শব্দ চিনতে ও বলতে পারা: 中文, 汉字, 拼音 ও 普通话।'),
  ],
  revision: null,
  introduction: b(
    'Chinese is a family of related languages and dialects. In this course you will learn Standard Mandarin, called Putonghua (普通话, "common speech"), the official standard spoken language of mainland China. It is written with Chinese characters (汉字), and Pinyin (拼音) is the system that spells its sounds with the Latin alphabet.',
    'চীনা ভাষা পরস্পর সম্পর্কিত বহু ভাষা ও উপভাষার একটি পরিবার। এই কোর্সে আপনি প্রমিত মান্দারিন শিখবেন, যাকে বলা হয় পুতংহুয়া (普通话, "সাধারণ কথ্যভাষা")—মূল চীনের সরকারি প্রমিত কথ্যভাষা। এটি লেখা হয় চীনা অক্ষর (汉字) দিয়ে, আর পিনইন (拼音) হলো লাতিন বর্ণমালা দিয়ে এর ধ্বনি বানান করার পদ্ধতি।'),
  theory: [
    { heading: b('Spoken and written Chinese', 'কথ্য ও লেখ্য চীনা'),
      body: b('Mandarin is the spoken language; Hanzi are the written characters. This course teaches Simplified characters, which are used in mainland China.',
        'মান্দারিন হলো কথ্য ভাষা; হানজি হলো লেখার অক্ষর। এই কোর্সে সরলীকৃত (Simplified) অক্ষর শেখানো হয়, যা মূল চীনে ব্যবহৃত হয়।') },
    { heading: b('What Pinyin is', 'পিনইন কী'),
      body: b('Pinyin spells Mandarin sounds using Latin letters and tone marks. It is a pronunciation tool for learners; it does not replace Chinese characters.',
        'পিনইন লাতিন অক্ষর ও টোন চিহ্ন দিয়ে মান্দারিনের ধ্বনি বানান করে। এটি শিক্ষার্থীর জন্য উচ্চারণের সহায়ক; এটি চীনা অক্ষরের বিকল্প নয়।') },
    { heading: b('Tones', 'টোন (সুরভেদ)'),
      body: b('Mandarin syllables carry a tone, a pitch pattern that is part of the word. You will study the four tones and the neutral tone tomorrow.',
        'মান্দারিনের প্রতিটি শব্দাংশে একটি টোন থাকে, যা শব্দের অংশ। আগামীকাল আপনি চারটি টোন ও নিরপেক্ষ টোন শিখবেন।') },
    { heading: b('How this course works', 'কোর্সটি কীভাবে চলে'),
      body: b('Each day has one lesson of about 60–90 minutes with revision, exercises and a completion assessment. Each week ends with a weekly assessment, and each month with a cumulative examination. You open the next lesson by completing the previous one.',
        'প্রতিদিন প্রায় ৬০–৯০ মিনিটের একটি পাঠ থাকে—পুনরালোচনা, অনুশীলনী ও সমাপ্তি মূল্যায়নসহ। প্রতি সপ্তাহের শেষে সাপ্তাহিক মূল্যায়ন এবং প্রতি মাসের শেষে সমষ্টিগত পরীক্ষা হয়। আগের পাঠ শেষ করলে পরের পাঠ খোলে।') },
  ],
  vocabIds: V.map((v) => v.id),
  pronunciation: [
    { heading: b('Pinyin letters are not English letters', 'পিনইনের অক্ষর ইংরেজির মতো নয়'),
      body: b('Some Pinyin letters sound different from English: for example q and x are not like English "k" or "ks". You will learn every initial and final step by step in Weeks 1–3. Until then, rely on the audio and on the Pinyin, not on guesses from English spelling.',
        'পিনইনের কিছু অক্ষর ইংরেজির চেয়ে আলাদা শোনায়: যেমন q ও x ইংরেজি "k" বা "ks"-এর মতো নয়। প্রথম থেকে তৃতীয় সপ্তাহে আপনি প্রতিটি ধ্বনি ধাপে ধাপে শিখবেন। ততদিন অনুমান না করে অডিও ও পিনইনের ওপর নির্ভর করুন।'),
      examples: ['pīnyīn', 'pǔtōnghuà'] },
    { heading: b('About the Bangla pronunciation guide', 'বাংলা উচ্চারণ-নির্দেশিকা সম্পর্কে'),
      body: b('The Bangla spelling beside each word is only an approximation. Bangla has no tones, so it cannot show them. Pinyin and the audio are the reliable guides.',
        'প্রতিটি শব্দের পাশে বাংলা বানান শুধু আনুমানিক। বাংলায় টোন নেই, তাই তা দেখানো যায় না। নির্ভরযোগ্য নির্দেশিকা হলো পিনইন ও অডিও।') },
  ],
  characters: [
    { text: '中', reading: 'zhōng', note: b('"middle, centre". In 中文 it is part of the word for "Chinese".', '"মধ্য, কেন্দ্র"। 中文 শব্দে এটি "চীনা" অর্থের অংশ।') },
    { text: '文', reading: 'wén', note: b('"writing, language, culture". 中文 means the Chinese language.', '"লিখন, ভাষা, সংস্কৃতি"। 中文 মানে চীনা ভাষা।') },
    { text: '汉', reading: 'hàn', note: b('"Han (the main Chinese ethnic group)". 汉字 means "Chinese characters".', '"হান (প্রধান চীনা জাতিগোষ্ঠী)"। 汉字 মানে "চীনা অক্ষর"।') },
    { text: '字', reading: 'zì', note: b('"character, written word".', '"অক্ষর, লিখিত শব্দ"।') },
  ],
  grammar: [
    { id: 'zh-gr-001', heading: b('Language note: Chinese verbs do not conjugate', 'ভাষা-টীকা: চীনা ক্রিয়া রূপ বদলায় না'),
      body: b('In Chinese the verb keeps the same form for every person: 我学 (I study) and 他学 (he studies) use the same verb 学. You show who does the action with a separate word, not by changing the verb.',
        'চীনা ভাষায় ক্রিয়া সব পুরুষের জন্য একই থাকে: 我学 (আমি শিখি) ও 他学 (সে শেখে)—দুটোতেই একই ক্রিয়া 学। কে কাজটি করছে তা আলাদা শব্দে বোঝানো হয়, ক্রিয়ার রূপ বদলে নয়।'),
      examples: ['我学中文。', '他学中文。'] },
  ],
  examples: [
    ex('e1', V[0]), ex('e2', V[1]), ex('e3', V[2]), ex('e4', V[3]),
    { id: 'e5', text: '他学中文。', reading: 'Tā xué Zhōngwén.', en: 'He is learning Chinese.', bn: 'সে চীনা ভাষা শেখে।', audioId: null },
  ],
  explanation: b(
    'Today you met the three parts of written and spoken Chinese: Putonghua is the standard spoken language, Hanzi are the characters you read and write, and Pinyin is the Latin-letter spelling that helps you pronounce them. Pinyin supports characters; it does not replace them.',
    'আজ আপনি চীনা ভাষার তিনটি অংশ চিনলেন: পুতংহুয়া হলো প্রমিত কথ্যভাষা, হানজি হলো যে অক্ষর পড়া ও লেখা হয়, আর পিনইন হলো লাতিন অক্ষরের বানান যা উচ্চারণে সাহায্য করে। পিনইন অক্ষরকে সহায়তা করে, প্রতিস্থাপন করে না।'),
  audioPractice: {
    instruction: b('Listen to each word, then repeat it aloud. Use the slow button for a second listen.', 'প্রতিটি শব্দ শুনুন, তারপর জোরে পুনরাবৃত্তি করুন। আবার শুনতে ধীর বোতাম ব্যবহার করুন।'),
    vocabIds: V.map((v) => v.id),
  },
  listening: [
    mcq('zh-q-0101', 'listening', b('Listen and choose the Pinyin you hear.', 'শুনে যে পিনইন শুনলেন তা বেছে নিন।'), ['zhōngwén', 'pīnyīn', 'hànzì', 'pǔtōnghuà'], 'zhōngwén',
      b('The word is 中文 (zhōngwén), "Chinese language".', 'শব্দটি 中文 (zhōngwén), "চীনা ভাষা"।'), '中文'),
    mcq('zh-q-0102', 'listening', b('Listen and choose the Pinyin you hear.', 'শুনে যে পিনইন শুনলেন তা বেছে নিন।'), ['zhōngwén', 'pīnyīn', 'hànzì', 'pǔtōnghuà'], 'pǔtōnghuà',
      b('The word is 普通话 (pǔtōnghuà), three syllables.', 'শব্দটি 普通话 (pǔtōnghuà), তিন শব্দাংশের।'), '普通话'),
  ],
  speaking: [
    { id: 's1', prompt: b('Read the four key terms aloud, slowly.', 'চারটি মূল শব্দ ধীরে ধীরে জোরে পড়ুন।'), target: '中文 汉字 拼音 普通话', reading: 'Zhōngwén, hànzì, pīnyīn, pǔtōnghuà', en: 'Chinese language, Chinese characters, Pinyin, Putonghua', bn: 'চীনা ভাষা, চীনা অক্ষর, পিনইন, পুতংহুয়া' },
    { id: 's2', prompt: b('Say the sentence aloud.', 'বাক্যটি জোরে বলুন।'), target: '他说普通话。', reading: 'Tā shuō pǔtōnghuà.', en: 'He speaks Putonghua.', bn: 'সে পুতংহুয়া বলে।' },
  ],
  reading: {
    passage: { text: '我学中文。他说普通话。拼音帮助我们读汉字。', reading: 'Wǒ xué Zhōngwén. Tā shuō pǔtōnghuà. Pīnyīn bāngzhù wǒmen dú Hànzì.', en: 'I am learning Chinese. He speaks Putonghua. Pinyin helps us read Chinese characters.', bn: 'আমি চীনা ভাষা শিখি। সে পুতংহুয়া বলে। পিনইন আমাদের চীনা অক্ষর পড়তে সাহায্য করে।' },
    questions: [
      mcq('zh-q-0103', 'reading', b('What does he speak?', 'সে কী বলে?'), ['Putonghua (standard Mandarin)', 'Pinyin', 'Hanzi', 'English'], 'Putonghua (standard Mandarin)',
        b('The second sentence says 他说普通话: he speaks Putonghua.', 'দ্বিতীয় বাক্যে বলা হয়েছে 他说普通话: সে পুতংহুয়া বলে।')),
      mcq('zh-q-0104', 'reading', b('What does Pinyin help us do?', 'পিনইন আমাদের কী করতে সাহায্য করে?'), ['Read Chinese characters', 'Cook food', 'Count money', 'Travel by train'], 'Read Chinese characters',
        b('拼音帮助我们读汉字: Pinyin helps us read Chinese characters.', '拼音帮助我们读汉字: পিনইন আমাদের চীনা অক্ষর পড়তে সাহায্য করে।')),
    ],
  },
  writing: [
    typed('zh-q-0105', 'writing', b('Type the Pinyin for 汉字 (tone marks or tone numbers, e.g. han4zi4).', '汉字-এর পিনইন টাইপ করুন (টোন চিহ্ন বা টোন সংখ্যা, যেমন han4zi4)।'), ['hànzì'],
      b('汉字 is hànzì: both syllables take the fourth tone.', '汉字 হলো hànzì: দুটি শব্দাংশেই চতুর্থ টোন।')),
    typed('zh-q-0106', 'writing', b('Type the Chinese characters for "Chinese language" (use a Chinese input method).', '"চীনা ভাষা"-র চীনা অক্ষর টাইপ করুন (চীনা ইনপুট পদ্ধতি ব্যবহার করুন)।'), ['中文'],
      b('The characters are 中文 (zhōngwén). Stroke-by-stroke writing practice comes later in the course.', 'অক্ষরগুলো 中文 (zhōngwén)। স্ট্রোক ধরে লেখার অনুশীলন কোর্সের পরের অংশে আসবে।')),
  ],
  quiz: [
    mcq('zh-q-0107', 'vocabulary', b('What is Pinyin?', 'পিনইন কী?'), ['A system that spells Mandarin sounds with Latin letters', 'A type of Chinese character', 'A regional Chinese dialect', 'A tone mark'], 'A system that spells Mandarin sounds with Latin letters',
      b('Pinyin is a phonetic spelling system, not a script that replaces characters.', 'পিনইন একটি ধ্বনিভিত্তিক বানান পদ্ধতি; এটি অক্ষরের বিকল্প লিপি নয়।')),
    mcq('zh-q-0108', 'vocabulary', b('Which word means "Chinese characters"?', 'কোন শব্দের অর্থ "চীনা অক্ষর"?'), ['hànzì', 'pīnyīn', 'pǔtōnghuà', 'zhōngwén'], 'hànzì',
      b('汉字 (hànzì) means Chinese characters; 中文 means the language.', '汉字 (hànzì) মানে চীনা অক্ষর; 中文 মানে ভাষা।')),
    mcq('zh-q-0109', 'grammar', b('Which script does this course teach?', 'এই কোর্সে কোন লিপি শেখানো হয়?'), ['Simplified Chinese characters', 'Traditional Chinese characters', 'Pinyin only', 'Latin letters only'], 'Simplified Chinese characters',
      b('The course uses Simplified characters, as used in mainland China.', 'কোর্সটি সরলীকৃত অক্ষর ব্যবহার করে, যা মূল চীনে প্রচলিত।')),
    typed('zh-q-0110', 'characters', b('Type the Pinyin for 普通话.', '普通话-এর পিনইন টাইপ করুন।'), ['pǔtōnghuà'],
      b('普通话 is pǔtōnghuà: third, first and fourth tones.', '普通话 হলো pǔtōnghuà: তৃতীয়, প্রথম ও চতুর্থ টোন।')),
  ],
  homework: [
    b('Say the four key terms aloud five times, using the audio as a model.', 'অডিওকে আদর্শ ধরে চারটি মূল শব্দ পাঁচবার জোরে বলুন।'),
    b('Write the Pinyin of each term on paper from memory, then check it against the vocabulary list.', 'কাগজে স্মৃতি থেকে প্রতিটি শব্দের পিনইন লিখুন, তারপর শব্দতালিকার সঙ্গে মিলিয়ে দেখুন।'),
    b('Think of one reason you are learning Chinese and say it in your own language: it will be your goal for the 180 days.', 'আপনি কেন চীনা শিখছেন তার একটি কারণ নিজের ভাষায় বলুন: এটিই হবে ১৮০ দিনের লক্ষ্য।'),
  ],
  assessment: [
    mcq('zh-q-0111', 'vocabulary', b('Which statement is true?', 'কোন বিবৃতিটি সত্য?'), ['Pinyin helps you pronounce Chinese but does not replace characters', 'Pinyin replaces Chinese characters', 'Putonghua is a kind of character', 'Hanzi is a tone mark'], 'Pinyin helps you pronounce Chinese but does not replace characters',
      b('Pinyin is a pronunciation aid; Hanzi are the writing system.', 'পিনইন উচ্চারণের সহায়ক; হানজি হলো লেখনপদ্ধতি।')),
    typed('zh-q-0112', 'characters', b('Type the Pinyin for 中文.', '中文-এর পিনইন টাইপ করুন।'), ['zhōngwén'],
      b('中文 is zhōngwén: first tone then second tone.', '中文 হলো zhōngwén: প্রথম টোন, তারপর দ্বিতীয় টোন।')),
    mcq('zh-q-0113', 'vocabulary', b('Which term means the standard spoken Mandarin of mainland China?', 'মূল চীনের প্রমিত কথ্য মান্দারিনকে কোন শব্দ বোঝায়?'), ['pǔtōnghuà', 'hànzì', 'pīnyīn', 'zhōng'], 'pǔtōnghuà',
      b('普通话 (pǔtōnghuà) is Putonghua, standard Mandarin.', '普通话 (pǔtōnghuà) মানে পুতংহুয়া, প্রমিত মান্দারিন।')),
  ],
};
