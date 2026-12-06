// Hand-authored character facts. Stroke GEOMETRY (order, direction, shape) comes only from
// public/data/strokes (Make Me a Hanzi via hanzi-writer-data, Arphic Public License) - never authored here.
// strokeCount is authored independently and cross-checked against that data by the validator.
// c = visible components [char, role: 'meaning' | 'sound' | 'part', note]. Left empty where not sure.
const V = 'needs-review';
const ch = (char, pinyin, strokeCount, en, bn, components = [], tier = 'basic') =>
  ({ char, pinyin, strokeCount, en, bn, components, tier, verification: V, sourceId: 'src-authored-mm180' });

export const characters = [
  ch('一', 'yī', 1, 'one', 'এক'), ch('二', 'èr', 2, 'two', 'দুই'), ch('三', 'sān', 3, 'three', 'তিন'),
  ch('十', 'shí', 2, 'ten', 'দশ'), ch('五', 'wǔ', 4, 'five', 'পাঁচ'),
  ch('人', 'rén', 2, 'person', 'মানুষ'), ch('大', 'dà', 3, 'big', 'বড়'), ch('小', 'xiǎo', 3, 'small', 'ছোট'),
  ch('口', 'kǒu', 3, 'mouth', 'মুখ'), ch('日', 'rì', 4, 'sun; day', 'সূর্য; দিন'), ch('月', 'yuè', 4, 'moon; month', 'চাঁদ; মাস'),
  ch('木', 'mù', 4, 'tree; wood', 'গাছ; কাঠ'), ch('水', 'shuǐ', 4, 'water', 'পানি'), ch('火', 'huǒ', 4, 'fire', 'আগুন'),
  ch('山', 'shān', 3, 'mountain', 'পাহাড়'), ch('女', 'nǚ', 3, 'female; woman', 'নারী'), ch('米', 'mǐ', 6, 'uncooked rice', 'চাল'),
  ch('马', 'mǎ', 3, 'horse', 'ঘোড়া'), ch('鱼', 'yú', 8, 'fish', 'মাছ'),
  ch('不', 'bù', 4, 'not; no', 'না'), ch('文', 'wén', 4, 'writing; language; culture', 'লেখা; ভাষা; সংস্কৃতি'),
  ch('中', 'zhōng', 4, 'middle; China (in 中国, 中文)', 'মাঝখান; চীন (中国, 中文-এ)'),
  ch('我', 'wǒ', 7, 'I; me', 'আমি'), ch('你', 'nǐ', 7, 'you', 'তুমি/আপনি', [['亻', 'meaning', 'person radical (left)']]),
  ch('他', 'tā', 5, 'he; him', 'সে (পুরুষ)', [['亻', 'meaning', 'person radical (left)']]),
  ch('好', 'hǎo', 6, 'good; well', 'ভালো', [['女', 'part', 'woman (left)'], ['子', 'part', 'child (right)']]),
  ch('的', 'de', 8, 'possessive/descriptive particle (neutral tone)', 'সম্বন্ধসূচক অব্যয় (লঘু স্বর)'),
  ch('是', 'shì', 9, 'to be', 'হওয়া (is/am/are)'),
  ch('汉', 'hàn', 5, 'Han (Chinese)', 'হান (চীনা)', [['氵', 'meaning', 'water radical (left)']]),
  ch('字', 'zì', 6, 'character; written word', 'অক্ষর', [['宀', 'part', 'roof (top)'], ['子', 'part', 'child (bottom)']]),
  ch('拼', 'pīn', 9, 'to put together; to spell', 'জোড়া লাগানো; বানান করা', [['扌', 'meaning', 'hand radical (left)']]),
  ch('音', 'yīn', 9, 'sound', 'ধ্বনি'),
  ch('普', 'pǔ', 12, 'general; universal', 'সাধারণ; সর্বজনীন'),
  ch('通', 'tōng', 10, 'to go through; common', 'মধ্য দিয়ে যাওয়া; সাধারণ', [['辶', 'meaning', 'walking radical (left/bottom)']]),
  ch('话', 'huà', 8, 'speech; words', 'কথা', [['讠', 'meaning', 'speech radical (left)']]),
  ch('妈', 'mā', 6, 'mum', 'মা', [['女', 'meaning', 'woman radical (left)'], ['马', 'sound', 'mǎ - similar sound (right)']]),
  ch('麻', 'má', 11, 'hemp; numb', 'শণ; অসাড়'),
  ch('骂', 'mà', 9, 'to scold', 'বকা দেওয়া'),
  ch('爸', 'bà', 8, 'dad', 'বাবা'),
  ch('摸', 'mō', 13, 'to touch', 'ছোঁয়া', [['扌', 'meaning', 'hand radical (left)']]),
  ch('喝', 'hē', 12, 'to drink', 'পান করা', [['口', 'meaning', 'mouth radical (left)']]),
];

// The eight basic stroke types, each shown with one stroke of one dataset character.
// Shape and direction come from the dataset; only the names and wording are authored.
export const strokeTypes = [
  { zh: '横', pinyin: 'héng', en: 'horizontal: left to right', bn: 'আড়াআড়ি: বাঁ থেকে ডানে', char: '一', stroke: 0 },
  { zh: '竖', pinyin: 'shù', en: 'vertical: top to bottom', bn: 'খাড়া: ওপর থেকে নিচে', char: '十', stroke: 1 },
  { zh: '撇', pinyin: 'piě', en: 'left-falling: top right to bottom left', bn: 'বাঁ-ঢাল: ওপরের ডান থেকে নিচের বাঁয়ে', char: '人', stroke: 0 },
  { zh: '捺', pinyin: 'nà', en: 'right-falling: top left to bottom right', bn: 'ডান-ঢাল: ওপরের বাঁ থেকে নিচের ডানে', char: '人', stroke: 1 },
];

// General stroke-order rules, each demonstrated on a dataset character. Names/wording authored.
export const orderRules = [
  { en: 'Top to bottom', bn: 'ওপর থেকে নিচে', char: '三' },
  { en: 'Left to right', bn: 'বাঁ থেকে ডানে', char: '汉' },
  { en: 'Horizontal before vertical when they cross', bn: 'আড়াআড়ি আগে, খাড়া পরে (যখন কাটাকাটি হয়)', char: '十' },
  { en: 'Left-falling before right-falling', bn: 'বাঁ-ঢাল আগে, ডান-ঢাল পরে', char: '人' },
  { en: 'Middle before the two sides', bn: 'মাঝখান আগে, দুই পাশ পরে', char: '小' },
  { en: 'Outside before inside; close the box last', bn: 'বাইরে আগে, ভেতরে পরে; বাক্স সবার শেষে বন্ধ', char: '日' },
];
