// Hand-authored Pinyin dataset. `npm run build:pinyin` expands it into pinyin.json.
// Status: authored by the course builder, NOT yet reviewed by a Mandarin teacher or a native Bangla speaker.
// Readings are written one space-separated syllable per character, with tone marks.
const b = (en, bn) => ({ en, bn });
// ex(hanzi, reading, English, Bangla)
const ex = (text, reading, en, bn) => ({ text, reading, en, bn });

export const meta = {
  reviewStatus: 'needs-review',
  note: 'Initials: 21 standard initials. y and w are spelling conventions for i-/u-/ü-initial finals, not initials. IPA values are approximate teaching values.',
};

export const initialGroups = [
  { id: 'labial', name: b('Labial (lip sounds)', 'ওষ্ঠ্য (ঠোঁটের ধ্বনি)'),
    description: b('Made with the lips (f uses the upper teeth and lower lip). b and p differ by aspiration, not voicing: b has no puff of air (like the p in "spin"), p has a strong puff.',
      'ঠোঁট দিয়ে উচ্চারিত (f-এ ওপরের দাঁত নিচের ঠোঁট ছোঁয়)। b ও p-এর পার্থক্য শ্বাসবায়ুতে, কণ্ঠস্বরে নয়: b-তে ফুঁ নেই (ইংরেজি "spin"-এর p-এর মতো), p-তে জোরালো ফুঁ আছে।') },
  { id: 'alveolar', name: b('Alveolar (tongue tip)', 'দন্তমূলীয় (জিহ্বার ডগা)'),
    description: b('The tongue tip touches the ridge behind the upper teeth. d is unaspirated, t is aspirated; n and l are as usual.',
      'জিহ্বার ডগা ওপরের দাঁতের পিছনের উঁচু অংশ ছোঁয়। d অশ্বাসিত, t শ্বাসিত; n ও l স্বাভাবিক।') },
  { id: 'velar', name: b('Velar (back of the tongue)', 'কণ্ঠ্য (জিহ্বার পিছন)'),
    description: b('The back of the tongue rises towards the soft palate. g is unaspirated, k is aspirated. h is a rough breathy friction, often like the ch in Scottish "loch".',
      'জিহ্বার পিছনের অংশ নরম তালুর দিকে ওঠে। g অশ্বাসিত, k শ্বাসিত। h একটি খসখসে ঘর্ষণ-ধ্বনি, প্রায়ই স্কটিশ "loch"-এর ch-এর মতো।') },
  { id: 'palatal', name: b('Palatal (j q x)', 'তালব্য (j q x)'),
    description: b('The front of the tongue rises towards the hard palate with spread lips. j is unaspirated, q is aspirated, x is a soft hissing sound. They only combine with finals that start with i or ü.',
      'জিহ্বার সামনের অংশ শক্ত তালুর দিকে ওঠে, ঠোঁট প্রসারিত। j অশ্বাসিত, q শ্বাসিত, x একটি নরম হিস-ধ্বনি। এগুলো শুধু i বা ü দিয়ে শুরু হওয়া ফাইনালের সঙ্গে বসে।') },
  { id: 'retroflex', name: b('Retroflex (zh ch sh r)', 'মূর্ধন্য (zh ch sh r)'),
    description: b('The tongue tip curls back towards the roof of the mouth. zh is unaspirated, ch is aspirated, sh is a hushing sound, r is voiced and is not the English r.',
      'জিহ্বার ডগা পেছনে মুখের ছাদের দিকে গুটিয়ে যায়। zh অশ্বাসিত, ch শ্বাসিত, sh একটি শ-ধ্বনি, r সঘোষ এবং ইংরেজি r নয়।') },
  { id: 'dental', name: b('Dental sibilants (z c s)', 'দন্ত্য ঊষ্ম (z c s)'),
    description: b('The tongue tip stays flat behind the upper teeth. z is unaspirated, c is aspirated, s is a plain hiss. Do not confuse them with zh, ch and sh.',
      'জিহ্বার ডগা ওপরের দাঁতের পিছনে সমতল থাকে। z অশ্বাসিত, c শ্বাসিত, s সাধারণ হিস। এগুলোকে zh, ch ও sh-এর সঙ্গে গুলিয়ে ফেলবেন না।') },
];

// letter, group, IPA (approximate), aspirated?
export const initials = [
  ['b', 'labial', 'p', ex('八', 'bā', 'eight', 'আট')],
  ['p', 'labial', 'pʰ', ex('怕', 'pà', 'to be afraid', 'ভয় পাওয়া')],
  ['m', 'labial', 'm', ex('妈', 'mā', 'mum', 'মা')],
  ['f', 'labial', 'f', ex('飞', 'fēi', 'to fly', 'ওড়া')],
  ['d', 'alveolar', 't', ex('大', 'dà', 'big', 'বড়')],
  ['t', 'alveolar', 'tʰ', ex('他', 'tā', 'he', 'সে (পুরুষ)')],
  ['n', 'alveolar', 'n', ex('你', 'nǐ', 'you', 'তুমি')],
  ['l', 'alveolar', 'l', ex('来', 'lái', 'to come', 'আসা')],
  ['g', 'velar', 'k', ex('狗', 'gǒu', 'dog', 'কুকুর')],
  ['k', 'velar', 'kʰ', ex('看', 'kàn', 'to look', 'দেখা')],
  ['h', 'velar', 'x', ex('好', 'hǎo', 'good', 'ভালো')],
  ['j', 'palatal', 'tɕ', ex('家', 'jiā', 'home', 'বাড়ি')],
  ['q', 'palatal', 'tɕʰ', ex('去', 'qù', 'to go', 'যাওয়া')],
  ['x', 'palatal', 'ɕ', ex('小', 'xiǎo', 'small', 'ছোট')],
  ['zh', 'retroflex', 'ʈʂ', ex('中', 'zhōng', 'middle', 'মধ্য')],
  ['ch', 'retroflex', 'ʈʂʰ', ex('吃', 'chī', 'to eat', 'খাওয়া')],
  ['sh', 'retroflex', 'ʂ', ex('是', 'shì', 'to be', 'হওয়া')],
  ['r', 'retroflex', 'ɻ', ex('人', 'rén', 'person', 'মানুষ')],
  ['z', 'dental', 'ts', ex('在', 'zài', 'at; in', '-এ; অবস্থান')],
  ['c', 'dental', 'tsʰ', ex('菜', 'cài', 'dish; vegetable', 'তরকারি; সবজি')],
  ['s', 'dental', 's', ex('三', 'sān', 'three', 'তিন')],
].map(([letter, group, ipa, example]) => ({ letter, group, ipa, example }));

export const ywNote = b(
  'y and w are not extra initials. They are spelling conventions: a final beginning with i, u or ü is written with y or w when it has no initial (i → yi, u → wu, ü → yu).',
  'y ও w অতিরিক্ত ইনিশিয়াল নয়। এগুলো বানানের রীতি: i, u বা ü দিয়ে শুরু হওয়া ফাইনালের আগে ইনিশিয়াল না থাকলে y বা w লেখা হয় (i → yi, u → wu, ü → yu)।');

export const finalGroups = [
  { id: 'simple', name: b('Simple finals', 'সরল ফাইনাল'), description: b('Single-vowel finals.', 'একক স্বরের ফাইনাল।') },
  { id: 'compound', name: b('Compound finals', 'যৌগিক ফাইনাল'), description: b('Two or three vowel sounds glided together.', 'দুই বা তিনটি স্বরধ্বনি মিলিয়ে গড়ানো।') },
  { id: 'nasal-n', name: b('Front nasal finals (-n)', 'সম্মুখ নাসিক্য ফাইনাল (-n)'), description: b('End with the tongue tip touching the ridge behind the upper teeth.', 'শেষে জিহ্বার ডগা ওপরের দাঁতের পিছনের উঁচু অংশ ছোঁয়।') },
  { id: 'nasal-ng', name: b('Back nasal finals (-ng)', 'পশ্চাৎ নাসিক্য ফাইনাল (-ng)'), description: b('End with the back of the tongue raised, as in English "sing".', 'শেষে জিহ্বার পিছন উঁচু হয়, ইংরেজি "sing"-এর মতো।') },
  { id: 'special', name: b('Special final', 'বিশেষ ফাইনাল'), description: b('er: the tongue curls back during the vowel.', 'er: স্বরধ্বনির সময় জিহ্বা পেছনে গুটিয়ে যায়।') },
];

// letter(s) as written after an initial, group, note?, example
export const finals = [
  ['a', 'simple', ex('大', 'dà', 'big', 'বড়')],
  ['o', 'simple', ex('波', 'bō', 'wave', 'ঢেউ')],
  ['e', 'simple', ex('喝', 'hē', 'to drink', 'পান করা')],
  ['i', 'simple', ex('米', 'mǐ', 'rice', 'চাল')],
  ['u', 'simple', ex('书', 'shū', 'book', 'বই')],
  ['ü', 'simple', ex('女', 'nǚ', 'woman', 'নারী')],
  ['ai', 'compound', ex('爱', 'ài', 'love', 'ভালোবাসা')],
  ['ei', 'compound', ex('黑', 'hēi', 'black', 'কালো')],
  ['ao', 'compound', ex('好', 'hǎo', 'good', 'ভালো')],
  ['ou', 'compound', ex('手', 'shǒu', 'hand', 'হাত')],
  ['ia', 'compound', ex('家', 'jiā', 'home', 'বাড়ি')],
  ['ie', 'compound', ex('谢', 'xiè', 'to thank', 'ধন্যবাদ দেওয়া')],
  ['iao', 'compound', ex('小', 'xiǎo', 'small', 'ছোট')],
  ['iu', 'compound', ex('六', 'liù', 'six', 'ছয়')],
  ['ua', 'compound', ex('花', 'huā', 'flower', 'ফুল')],
  ['uo', 'compound', ex('我', 'wǒ', 'I; me', 'আমি')],
  ['uai', 'compound', ex('快', 'kuài', 'fast', 'দ্রুত')],
  ['ui', 'compound', ex('水', 'shuǐ', 'water', 'পানি')],
  ['üe', 'compound', ex('学', 'xué', 'to study', 'শেখা')],
  ['an', 'nasal-n', ex('山', 'shān', 'mountain', 'পাহাড়')],
  ['en', 'nasal-n', ex('人', 'rén', 'person', 'মানুষ')],
  ['in', 'nasal-n', ex('新', 'xīn', 'new', 'নতুন')],
  ['un', 'nasal-n', ex('春', 'chūn', 'spring', 'বসন্ত')],
  ['ün', 'nasal-n', ex('云', 'yún', 'cloud', 'মেঘ')],
  ['ian', 'nasal-n', ex('天', 'tiān', 'sky; day', 'আকাশ; দিন')],
  ['uan', 'nasal-n', ex('关', 'guān', 'to close', 'বন্ধ করা')],
  ['üan', 'nasal-n', ex('远', 'yuǎn', 'far', 'দূর')],
  ['ang', 'nasal-ng', ex('上', 'shàng', 'up; above', 'ওপর')],
  ['eng', 'nasal-ng', ex('冷', 'lěng', 'cold', 'ঠান্ডা')],
  ['ing', 'nasal-ng', ex('听', 'tīng', 'to listen', 'শোনা')],
  ['ong', 'nasal-ng', ex('红', 'hóng', 'red', 'লাল')],
  ['iang', 'nasal-ng', ex('想', 'xiǎng', 'to think; to want', 'ভাবা; চাওয়া')],
  ['uang', 'nasal-ng', ex('床', 'chuáng', 'bed', 'বিছানা')],
  ['iong', 'nasal-ng', ex('用', 'yòng', 'to use', 'ব্যবহার করা')],
  ['ueng', 'nasal-ng', ex('翁', 'wēng', 'old man', 'বৃদ্ধ লোক')],
  ['er', 'special', ex('二', 'èr', 'two', 'দুই')],
].map(([letters, group, example]) => ({ letters, group, example }));

// Spelling of finals with no initial (y/w), and of ü after j q x.
export const zeroInitial = {
  i: 'yi', in: 'yin', ing: 'ying', ia: 'ya', ie: 'ye', iao: 'yao', iu: 'you', ian: 'yan', iang: 'yang', iong: 'yong',
  u: 'wu', ua: 'wa', uo: 'wo', uai: 'wai', ui: 'wei', uan: 'wan', un: 'wen', uang: 'wang', ueng: 'weng',
  ü: 'yu', üe: 'yue', üan: 'yuan', ün: 'yun',
  a: 'a', o: 'o', e: 'e', ai: 'ai', ei: 'ei', ao: 'ao', ou: 'ou', an: 'an', en: 'en', ang: 'ang', eng: 'eng', er: 'er',
};

export const spellingRules = [
  { id: 'rule-yw', text: b('With no initial: i-finals take y, u-finals take w, ü-finals take yu: yi, ya, ye, yao, you, yan, yin, yang, ying, yong; wu, wa, wo, wai, wei, wan, wen, wang, weng; yu, yue, yuan, yun.',
    'ইনিশিয়াল না থাকলে: i-ফাইনালে y, u-ফাইনালে w, ü-ফাইনালে yu: yi, ya, ye, yao, you, yan, yin, yang, ying, yong; wu, wa, wo, wai, wei, wan, wen, wang, weng; yu, yue, yuan, yun।') },
  { id: 'rule-jqx', text: b('After j, q and x the sound ü is written u without dots: ju, qu, xu, jue, que, xue, juan, quan, xuan, jun, qun, xun. After n and l the dots stay: nü, lü, nüe, lüe.',
    'j, q ও x-এর পরে ü ধ্বনি বিন্দুছাড়া u লেখা হয়: ju, qu, xu, jue, que, xue, juan, quan, xuan, jun, qun, xun। n ও l-এর পরে বিন্দু থাকে: nü, lü, nüe, lüe।') },
  { id: 'rule-abbrev', text: b('With an initial, iou, uei and uen are written iu, ui and un: liu, gui, chun. The tone mark of iu and ui goes on the second vowel.',
    'ইনিশিয়ালের সঙ্গে iou, uei ও uen লেখা হয় iu, ui ও un: liu, gui, chun। iu ও ui-তে টোন চিহ্ন দ্বিতীয় স্বরের ওপর বসে।') },
  { id: 'rule-apical', text: b('The letter i after z, c, s, zh, ch, sh and r is not the "ee" vowel: zi, ci, si, zhi, chi, shi and ri use a buzzed, sustained vowel produced with the tongue in the same position as the initial.',
    'z, c, s, zh, ch, sh ও r-এর পরে i অক্ষরটি "ই" স্বর নয়: zi, ci, si, zhi, chi, shi ও ri-তে ইনিশিয়ালের জিহ্বা-অবস্থানেই একটি গুঞ্জনযুক্ত দীর্ঘ স্বর উচ্চারিত হয়।') },
  { id: 'rule-mark', text: b('Tone mark placement: on a if present; otherwise on o or e; in iu and ui on the second vowel; otherwise on the only vowel. Replace the dot of i with the mark: nǐ.',
    'টোন চিহ্ন বসানো: a থাকলে a-তে; না থাকলে o বা e-তে; iu ও ui-তে দ্বিতীয় স্বরে; নইলে একমাত্র স্বরে। i-এর বিন্দুর জায়গায় চিহ্ন বসে: nǐ।') },
];

// Common syllables (toneless). Not exhaustive: rare or colloquial syllables are omitted.
export const syllables = {
  b: 'ba bo bai bei bao ban ben bang beng bi bie biao bian bin bing bu',
  p: 'pa po pai pei pao pou pan pen pang peng pi pie piao pian pin ping pu',
  m: 'ma mo me mai mei mao mou man men mang meng mi mie miao miu mian min ming mu',
  f: 'fa fo fei fou fan fen fang feng fu',
  d: 'da de dai dei dao dou dan den dang deng dong di die diao diu dian ding du duo dui duan dun',
  t: 'ta te tai tao tou tan tang teng tong ti tie tiao tian ting tu tuo tui tuan tun',
  n: 'na ne nai nei nao nou nan nen nang neng nong ni nie niao niu nian nin niang ning nu nuo nuan nü nüe',
  l: 'la le lai lei lao lou lan lang leng long li lie liao liu lian lin liang ling lu luo luan lun lü lüe',
  g: 'ga ge gai gei gao gou gan gen gang geng gong gu gua guo guai gui guan gun guang',
  k: 'ka ke kai kei kao kou kan ken kang keng kong ku kua kuo kuai kui kuan kun kuang',
  h: 'ha he hai hei hao hou han hen hang heng hong hu hua huo huai hui huan hun huang',
  j: 'ji jia jie jiao jiu jian jin jiang jing jiong ju jue juan jun',
  q: 'qi qia qie qiao qiu qian qin qiang qing qiong qu que quan qun',
  x: 'xi xia xie xiao xiu xian xin xiang xing xiong xu xue xuan xun',
  zh: 'zha zhe zhi zhai zhei zhao zhou zhan zhen zhang zheng zhong zhu zhuo zhuai zhui zhuan zhun zhuang',
  ch: 'cha che chi chai chao chou chan chen chang cheng chong chu chuo chuai chui chuan chun chuang',
  sh: 'sha she shi shai shei shao shou shan shen shang sheng shu shua shuo shuai shui shuan shun shuang',
  r: 're ri rao rou ran ren rang reng rong ru ruo rui ruan run',
  z: 'za ze zi zai zei zao zou zan zen zang zeng zong zu zuo zui zuan zun',
  c: 'ca ce ci cai cao cou can cen cang ceng cong cu cuo cui cuan cun',
  s: 'sa se si sai sao sou san sen sang seng song su suo sui suan sun',
  '': 'a o e ai ei ao ou an en ang eng er yi ya ye yao you yan yin yang ying yong wu wa wo wai wei wan wen wang weng yu yue yuan yun',
};

// Tones: contour on a five-level scale (1 lowest, 5 highest), as [relative time 0-1, level].
export const tones = [
  { tone: 1, name: b('First tone', 'প্রথম টোন'), mark: '¯', chao: '55', points: [[0, 5], [1, 5]],
    description: b('High and level. Keep the pitch high and steady.', 'উঁচু ও সমতল। সুর উঁচু ও স্থির রাখুন।') },
  { tone: 2, name: b('Second tone', 'দ্বিতীয় টোন'), mark: '´', chao: '35', points: [[0, 3], [1, 5]],
    description: b('Rising, from the middle to high, like "What?"', 'ওঠা, মাঝামাঝি থেকে উঁচুতে, "কী?"-র মতো।') },
  { tone: 3, name: b('Third tone', 'তৃতীয় টোন'), mark: 'ˇ', chao: '214', points: [[0, 2], [0.45, 1], [1, 4]],
    description: b('Low, dipping and then rising. In ordinary speech, before another syllable, only the low part is usually pronounced.', 'নিচু, নেমে আবার ওঠে। সাধারণ কথায় অন্য শব্দাংশের আগে সাধারণত শুধু নিচু অংশটুকু উচ্চারিত হয়।') },
  { tone: 4, name: b('Fourth tone', 'চতুর্থ টোন'), mark: '`', chao: '51', points: [[0, 5], [1, 1]],
    description: b('Sharp fall from high to low.', 'উঁচু থেকে নিচে তীব্রভাবে নামা।') },
];

export const neutral = {
  name: b('Neutral tone', 'নিরপেক্ষ টোন'),
  description: b('Short, light and unmarked. Its pitch depends on the tone before it: after the first tone it is mid-low (about 2), after the second mid (3), after the third fairly high (4), after the fourth low (1).',
    'ছোট, হালকা ও চিহ্নহীন। এর সুর আগের টোনের ওপর নির্ভর করে: প্রথম টোনের পরে মাঝারি-নিচু (প্রায় ২), দ্বিতীয়ের পরে মাঝারি (৩), তৃতীয়ের পরে মোটামুটি উঁচু (৪), চতুর্থের পরে নিচু (১)।'),
  afterTone: [
    { after: 1, level: 2, example: ex('妈妈', 'mā ma', 'mum', 'মা') },
    { after: 2, level: 3, example: ex('爷爷', 'yé ye', 'grandfather (paternal)', 'দাদু (পিতার পিতা)') },
    { after: 3, level: 4, example: ex('姐姐', 'jiě jie', 'elder sister', 'বড় বোন') },
    { after: 4, level: 1, example: ex('爸爸', 'bà ba', 'dad', 'বাবা') },
  ],
};

// Same syllable, four tones. Each entry: [hanzi, reading, English, Bangla]
export const toneSets = [
  { syllable: 'ma', items: [ex('妈', 'mā', 'mum', 'মা'), ex('麻', 'má', 'hemp; numb', 'শণ; অসাড়'), ex('马', 'mǎ', 'horse', 'ঘোড়া'), ex('骂', 'mà', 'to scold', 'বকা দেওয়া')] },
  { syllable: 'ba', items: [ex('巴', 'bā', 'to hope for; (in names)', 'আশা করা; (নামে)'), ex('拔', 'bá', 'to pull out', 'টেনে তোলা'), ex('把', 'bǎ', 'to hold; (measure word)', 'ধরা; (পরিমাপক শব্দ)'), ex('爸', 'bà', 'dad', 'বাবা')] },
  { syllable: 'shi', items: [ex('诗', 'shī', 'poem', 'কবিতা'), ex('十', 'shí', 'ten', 'দশ'), ex('史', 'shǐ', 'history', 'ইতিহাস'), ex('是', 'shì', 'to be', 'হওয়া')] },
  { syllable: 'yi', items: [ex('衣', 'yī', 'clothes', 'পোশাক'), ex('姨', 'yí', 'maternal aunt', 'খালা'), ex('椅', 'yǐ', 'chair', 'চেয়ার'), ex('意', 'yì', 'meaning', 'অর্থ')] },
  { syllable: 'ji', items: [ex('鸡', 'jī', 'chicken', 'মুরগি'), ex('急', 'jí', 'urgent; anxious', 'জরুরি; উদ্বিগ্ন'), ex('几', 'jǐ', 'how many', 'কয়টি'), ex('记', 'jì', 'to remember; to record', 'মনে রাখা; লিখে রাখা')] },
  { syllable: 'tang', items: [ex('汤', 'tāng', 'soup', 'স্যুপ'), ex('糖', 'táng', 'sugar; sweet', 'চিনি; মিষ্টি'), ex('躺', 'tǎng', 'to lie down', 'শুয়ে পড়া'), ex('烫', 'tàng', 'scalding hot', 'গরম (পুড়িয়ে দেওয়ার মতো)')] },
];

// Listening discrimination: two syllables that differ in one feature.
export const minimalPairs = [
  { id: 'mp-b-p', contrast: b('b vs p (aspiration)', 'b ও p (শ্বাসবায়ু)'), a: ex('爸', 'bà', 'dad', 'বাবা'), b: ex('怕', 'pà', 'to be afraid', 'ভয় পাওয়া') },
  { id: 'mp-d-t', contrast: b('d vs t (aspiration)', 'd ও t (শ্বাসবায়ু)'), a: ex('大', 'dà', 'big', 'বড়'), b: ex('踏', 'tà', 'to step on', 'পা রাখা') },
  { id: 'mp-g-k', contrast: b('g vs k (aspiration)', 'g ও k (শ্বাসবায়ু)'), a: ex('个', 'gè', 'measure word', 'পরিমাপক শব্দ'), b: ex('课', 'kè', 'lesson', 'পাঠ') },
  { id: 'mp-z-zh', contrast: b('z vs zh (flat vs curled tongue)', 'z ও zh (সমতল ও গুটানো জিহ্বা)'), a: ex('在', 'zài', 'at; in', '-এ'), b: ex('债', 'zhài', 'debt', 'ঋণ') },
  { id: 'mp-s-sh', contrast: b('s vs sh (flat vs curled tongue)', 's ও sh (সমতল ও গুটানো জিহ্বা)'), a: ex('三', 'sān', 'three', 'তিন'), b: ex('山', 'shān', 'mountain', 'পাহাড়') },
  { id: 'mp-n-l', contrast: b('n vs l', 'n ও l'), a: ex('你', 'nǐ', 'you', 'তুমি'), b: ex('里', 'lǐ', 'inside', 'ভেতর') },
  { id: 'mp-an-ang', contrast: b('-n vs -ng', '-n ও -ng'), a: ex('山', 'shān', 'mountain', 'পাহাড়'), b: ex('上', 'shàng', 'up; above', 'ওপর') },
  { id: 'mp-in-ing', contrast: b('-in vs -ing', '-in ও -ing'), a: ex('新', 'xīn', 'new', 'নতুন'), b: ex('星', 'xīng', 'star', 'তারা') },
  { id: 'mp-en-eng', contrast: b('-en vs -eng', '-en ও -eng'), a: ex('人', 'rén', 'person', 'মানুষ'), b: ex('仍', 'réng', 'still', 'তবুও') },
  { id: 'mp-u-v', contrast: b('u vs ü', 'u ও ü'), a: ex('五', 'wǔ', 'five', 'পাঁচ'), b: ex('鱼', 'yú', 'fish', 'মাছ') },
];

// Tone combinations: first tone x second tone (+ neutral)
export const toneCombos = [
  [1, 1, ex('今天', 'jīn tiān', 'today', 'আজ')], [1, 2, ex('中国', 'Zhōng guó', 'China', 'চীন')], [1, 3, ex('英语', 'Yīng yǔ', 'English (language)', 'ইংরেজি ভাষা')], [1, 4, ex('吃饭', 'chī fàn', 'to eat (a meal)', 'ভাত খাওয়া')],
  [2, 1, ex('明天', 'míng tiān', 'tomorrow', 'আগামীকাল')], [2, 2, ex('学习', 'xué xí', 'to study', 'পড়াশোনা করা')], [2, 3, ex('啤酒', 'pí jiǔ', 'beer', 'বিয়ার')], [2, 4, ex('学校', 'xué xiào', 'school', 'স্কুল')],
  [3, 1, ex('老师', 'lǎo shī', 'teacher', 'শিক্ষক')], [3, 2, ex('旅游', 'lǚ yóu', 'to travel', 'ভ্রমণ করা')], [3, 3, ex('你好', 'nǐ hǎo', 'hello (pronounced ní hǎo)', 'হ্যালো (উচ্চারণ ní hǎo)')], [3, 4, ex('请问', 'qǐng wèn', 'may I ask', 'জিজ্ঞেস করতে পারি')],
  [4, 1, ex('上班', 'shàng bān', 'to go to work', 'কাজে যাওয়া')], [4, 2, ex('大学', 'dà xué', 'university', 'বিশ্ববিদ্যালয়')], [4, 3, ex('办法', 'bàn fǎ', 'method', 'পদ্ধতি')], [4, 4, ex('再见', 'zài jiàn', 'goodbye', 'বিদায়')],
].map(([first, second, example]) => ({ first, second, example }));

export const sandhi = [
  { id: 'sandhi-3', title: b('Third-tone sandhi', 'তৃতীয় টোনের সন্ধি'),
    rule: b('When two third tones come together, the first is pronounced as a second tone. The Pinyin spelling keeps the original mark.',
      'দুটি তৃতীয় টোন পাশাপাশি এলে প্রথমটি দ্বিতীয় টোনের মতো উচ্চারিত হয়। পিনইন বানানে মূল চিহ্নই থাকে।'),
    examples: [
      { ...ex('你好', 'nǐ hǎo', 'hello', 'হ্যালো'), spoken: 'ní hǎo' },
      { ...ex('很好', 'hěn hǎo', 'very good', 'খুব ভালো'), spoken: 'hén hǎo' },
      { ...ex('水果', 'shuǐ guǒ', 'fruit', 'ফল'), spoken: 'shuí guǒ' },
      { ...ex('雨伞', 'yǔ sǎn', 'umbrella', 'ছাতা'), spoken: 'yú sǎn' },
    ] },
  { id: 'sandhi-bu', title: b('不 (bù) before a fourth tone', '不 (bù) চতুর্থ টোনের আগে'),
    rule: b('不 is bù, but before a fourth-tone syllable it becomes bú. The changed tone is written in Pinyin.',
      '不 হলো bù, কিন্তু চতুর্থ টোনের শব্দাংশের আগে এটি bú হয়। পিনইনে পরিবর্তিত টোনটিই লেখা হয়।'),
    examples: [
      { ...ex('不是', 'bú shì', 'is not', 'নয়'), spoken: 'bú shì' },
      { ...ex('不要', 'bú yào', 'do not want', 'চাই না'), spoken: 'bú yào' },
      { ...ex('不好', 'bù hǎo', 'not good (no change)', 'ভালো নয় (পরিবর্তন নেই)'), spoken: 'bù hǎo' },
      { ...ex('不来', 'bù lái', 'not coming (no change)', 'আসছে না (পরিবর্তন নেই)'), spoken: 'bù lái' },
    ] },
  { id: 'sandhi-yi', title: b('一 (yī) before other tones', '一 (yī) অন্য টোনের আগে'),
    rule: b('一 is yī when counting, in numbers and at the end of a phrase. Before a fourth tone it is yí; before the first, second or third tone it is yì.',
      'গণনায়, সংখ্যায় ও বাক্যাংশের শেষে 一 হলো yī। চতুর্থ টোনের আগে এটি yí; প্রথম, দ্বিতীয় বা তৃতীয় টোনের আগে এটি yì।'),
    examples: [
      { ...ex('一个', 'yí gè', 'one (of)', 'একটি'), spoken: 'yí gè' },
      { ...ex('一天', 'yì tiān', 'one day', 'একদিন'), spoken: 'yì tiān' },
      { ...ex('一年', 'yì nián', 'one year', 'এক বছর'), spoken: 'yì nián' },
      { ...ex('一起', 'yì qǐ', 'together', 'একসঙ্গে'), spoken: 'yì qǐ' },
    ] },
];

export const mistakes = [
  { id: 'm-23', text: b('Confusing the second and third tones: the second tone rises from the middle; the third stays low and dips.', 'দ্বিতীয় ও তৃতীয় টোন গুলিয়ে ফেলা: দ্বিতীয় টোন মাঝ থেকে ওঠে; তৃতীয় নিচু থাকে ও বাঁকে।') },
  { id: 'm-asp', text: b('Treating b, d, g as voiced like Bangla ব, দ, গ. In Mandarin they are unaspirated (voiceless); p, t, k are the aspirated ones with a clear puff of air.', 'b, d, g-কে বাংলা ব, দ, গ-এর মতো সঘোষ বলা। মান্দারিনে এগুলো অশ্বাসিত (অঘোষ); p, t, k হলো শ্বাসিত, স্পষ্ট ফুঁসহ।') },
  { id: 'm-jqx', text: b('Pronouncing j, q, x like zh, ch, sh. j, q, x use the flat front of the tongue and spread lips; zh, ch, sh curl the tongue back.', 'j, q, x-কে zh, ch, sh-এর মতো বলা। j, q, x-এ জিহ্বার সমতল সামনের অংশ ও প্রসারিত ঠোঁট ব্যবহৃত হয়; zh, ch, sh-এ জিহ্বা পেছনে গুটানো হয়।') },
  { id: 'm-uv', text: b('Saying ü as u. ü is "ee" with rounded lips: yú is not wú.', 'ü-কে u-এর মতো বলা। ü হলো গোল ঠোঁটে "ই": yú আর wú এক নয়।') },
  { id: 'm-nng', text: b('Dropping the difference between -n and -ng: shān (mountain) and shàng (up) are different words.', '-n ও -ng-এর পার্থক্য বাদ দেওয়া: shān (পাহাড়) ও shàng (ওপর) আলাদা শব্দ।') },
  { id: 'm-e', text: b('Reading e as the English "e" in "bed". The final e in hē is a back vowel made with relaxed lips.', 'e-কে ইংরেজি "bed"-এর "e"-র মতো পড়া। hē-এর e একটি পশ্চ-স্বর, শিথিল ঠোঁটে উচ্চারিত।') },
  { id: 'm-r', text: b('Pronouncing r like English r or Bangla র. Mandarin r is a retroflex sound close to the zh position, with voicing.', 'r-কে ইংরেজি r বা বাংলা র-এর মতো বলা। মান্দারিন r হলো zh-এর অবস্থানের কাছাকাছি একটি মূর্ধন্য, সঘোষ ধ্বনি।') },
  { id: 'm-ziv', text: b('Reading i in zhi, chi, shi, ri, zi, ci, si as "ee". It is a different, buzzed vowel.', 'zhi, chi, shi, ri, zi, ci, si-তে i-কে "ই" পড়া। এটি আলাদা, গুঞ্জনযুক্ত স্বর।') },
  { id: 'm-neutral', text: b('Giving the neutral tone full length and pitch. Neutral-tone syllables such as the second ma in māma are short and light.', 'নিরপেক্ষ টোনকে পূর্ণ দৈর্ঘ্য ও সুর দেওয়া। māma-র দ্বিতীয় ma-র মতো নিরপেক্ষ টোনের শব্দাংশ ছোট ও হালকা।') },
  { id: 'm-q', text: b('Raising the voice at the end of statements. Tones are part of the word, not question intonation.', 'বিবৃতির শেষে গলা তোলা। টোন শব্দের অংশ, প্রশ্নের সুর নয়।') },
];
