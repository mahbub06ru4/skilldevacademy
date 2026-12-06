// Hand-authored beginner grammar topics. Every sentence, Pinyin and Bangla line is authored for this
// course and flagged needs-review until a Mandarin teacher and a native Bangla speaker check it.
import { b, mcq, order, SOURCE } from '../lessons/source/helpers.mjs';

const ex = (text, reading, en, bn) => ({ text, reading, en, bn });
const bad = (text, correct, correctReading, why) => ({ text, correct, correctReading, why });
const Q = (id, kind, ...rest) => (kind === 'mcq' ? mcq(id, 'grammar', ...rest) : order(id, 'grammar', ...rest));

export const topics = [
  {
    id: 'gr-001', slug: 'word-order', zh: '语序', order: 1,
    title: b('Basic word order: Subject + Verb + Object', 'মূল বাক্যগঠন: কর্তা + ক্রিয়া + কর্ম'),
    definition: b('A basic Mandarin sentence puts the subject first, then the verb, then the object (S-V-O).', 'মান্দারিনের সাধারণ বাক্যে আগে কর্তা, তারপর ক্রিয়া, তারপর কর্ম বসে (S-V-O)।'),
    purpose: b('It tells the listener who does what to what. Mandarin has no verb endings, so word order carries the meaning.', 'কে কী করছে তা বোঝায়। মান্দারিনে ক্রিয়ার রূপ বদলায় না, তাই শব্দের ক্রম অর্থ বহন করে।'),
    structure: 'Subject + Verb + Object',
    rules: [
      b('The verb comes before the object: 我喝水 (I drink water).', 'ক্রিয়া কর্মের আগে বসে: 我喝水 (আমি জল পান করি)।'),
      b('The verb does not change for person or number: 我喝, 他喝, 我们喝.', 'ক্রিয়া পুরুষ বা বচন অনুসারে বদলায় না: 我喝, 他喝, 我们喝।'),
      b('Time words such as 今天 (today) normally go before the verb, usually right after the subject.', '今天 (আজ)-এর মতো সময়ের শব্দ সাধারণত ক্রিয়ার আগে, প্রায়ই কর্তার ঠিক পরে বসে।'),
    ],
    exceptions: [b('Later you will meet patterns that move the object before the verb (for example 把 sentences). They are not needed yet.', 'পরে এমন গঠন আসবে যেখানে কর্ম ক্রিয়ার আগে যায় (যেমন 把 বাক্য)। এখনই দরকার নেই।')],
    examples: [
      ex('我喝水。', 'Wǒ hē shuǐ.', 'I drink water.', 'আমি জল পান করি।'),
      ex('他学中文。', 'Tā xué Zhōngwén.', 'He studies Chinese.', 'সে চীনা ভাষা শেখে।'),
      ex('妈妈喝茶。', 'Māma hē chá.', 'Mum drinks tea.', 'মা চা পান করেন।'),
      ex('我今天学中文。', 'Wǒ jīntiān xué Zhōngwén.', 'I am studying Chinese today.', 'আমি আজ চীনা ভাষা শিখছি।'),
    ],
    incorrect: [bad('我水喝。', '我喝水。', 'Wǒ hē shuǐ.', b('Bangla and Japanese put the verb last (S-O-V). In Mandarin the verb comes before its object.', 'বাংলায় ক্রিয়া শেষে বসে (কর্তা-কর্ম-ক্রিয়া)। মান্দারিনে ক্রিয়া কর্মের আগে বসে।'))],
    mistakes: [b('Copying Bangla order and putting the verb at the end of the sentence.', 'বাংলার ক্রম নকল করে ক্রিয়াকে বাক্যের শেষে বসানো।'), b('Adding a verb ending such as -s or -ed. Mandarin verbs stay the same.', '-s বা -ed-এর মতো ক্রিয়ার প্রত্যয় যোগ করা। মান্দারিনে ক্রিয়া একই থাকে।')],
    exercises: [
      Q('gq-001-1', 'mcq', b('Which sentence means "I drink water"?', 'কোন বাক্যটির অর্থ "আমি জল পান করি"?'), ['我喝水。', '我水喝。', '喝我水。'], '我喝水。', b('Subject (我) + verb (喝) + object (水).', 'কর্তা (我) + ক্রিয়া (喝) + কর্ম (水)।')),
      Q('gq-001-2', 'order', b('Put the words in order: "Mum drinks tea."', 'শব্দগুলো সাজান: "মা চা পান করেন।"'), ['茶', '妈妈', '喝'], ['妈妈', '喝', '茶'], b('Subject 妈妈, verb 喝, object 茶.', 'কর্তা 妈妈, ক্রিয়া 喝, কর্ম 茶।')),
      Q('gq-001-3', 'order', b('Put the words in order: "I study Chinese today."', 'শব্দগুলো সাজান: "আমি আজ চীনা ভাষা শিখি।"'), ['学', '今天', '中文', '我'], ['我', '今天', '学', '中文'], b('The time word 今天 comes before the verb.', 'সময়ের শব্দ 今天 ক্রিয়ার আগে বসে।')),
    ],
  },
  {
    id: 'gr-002', slug: 'shi-sentences', zh: '是', order: 2,
    title: b('Linking two nouns with 是 (shì)', '是 (shì) দিয়ে দুটি বিশেষ্যকে যুক্ত করা'),
    definition: b('是 is the linking verb "to be" used between two nouns or noun phrases: A 是 B.', '是 হলো সংযোজক ক্রিয়া "হওয়া", যা দুটি বিশেষ্যের মাঝে বসে: A 是 B।'),
    purpose: b('It says who or what someone is: a name, job, nationality or identity.', 'কেউ বা কিছু কে/কী তা বলে: নাম, পেশা, জাতীয়তা বা পরিচয়।'),
    structure: 'A + 是 + B',
    rules: [
      b('Use 是 between nouns: 我是学生 (I am a student).', 'বিশেষ্যের মাঝে 是 ব্যবহার করুন: 我是学生 (আমি ছাত্র/ছাত্রী)।'),
      b('Negative: put 不 before 是: 我不是老师. Because 是 is fourth tone, 不 is read bú.', 'নেতিবাচক: 是-এর আগে 不: 我不是老师। 是 চতুর্থ স্বর, তাই 不 পড়া হয় bú।'),
      b('Do not use 是 before a plain adjective; see the 很 topic.', 'সাধারণ বিশেষণের আগে 是 ব্যবহার করবেন না; 很 অংশ দেখুন।'),
    ],
    exceptions: [b('是 can appear before adjectives in special emphasis patterns. They are not covered at this level.', 'বিশেষ জোর দেওয়ার গঠনে 是 বিশেষণের আগেও আসতে পারে। এই স্তরে তা নেই।')],
    examples: [
      ex('我是学生。', 'Wǒ shì xuésheng.', 'I am a student.', 'আমি ছাত্র/ছাত্রী।'),
      ex('她是老师。', 'Tā shì lǎoshī.', 'She is a teacher.', 'তিনি শিক্ষিকা।'),
      ex('他是中国人。', 'Tā shì Zhōngguórén.', 'He is Chinese.', 'সে চীনা (চীনের মানুষ)।'),
      ex('我不是老师。', 'Wǒ bú shì lǎoshī.', 'I am not a teacher.', 'আমি শিক্ষক নই।'),
    ],
    incorrect: [bad('我是高。', '我很高。', 'Wǒ hěn gāo.', b('高 (tall) is an adjective. Adjectives do not take 是; use 很 instead.', '高 (লম্বা) একটি বিশেষণ। বিশেষণের সঙ্গে 是 বসে না; এর বদলে 很 ব্যবহার করুন।'))],
    mistakes: [b('Using 是 before adjectives, as English "am/is" would suggest.', 'ইংরেজি "am/is"-এর মতো ভেবে বিশেষণের আগে 是 বসানো।'), b('Forgetting that 不 changes to bú before 是.', '是-এর আগে 不 যে bú হয়ে যায় তা ভুলে যাওয়া।')],
    exercises: [
      Q('gq-002-1', 'mcq', b('Choose the correct sentence for "She is a teacher."', '"তিনি শিক্ষিকা।"-এর জন্য সঠিক বাক্য বাছুন।'), ['她是老师。', '她老师。', '她是很老师。'], '她是老师。', b('Two nouns are linked with 是.', 'দুটি বিশেষ্য 是 দিয়ে যুক্ত হয়।')),
      Q('gq-002-2', 'order', b('Put the words in order: "I am not a teacher."', 'শব্দগুলো সাজান: "আমি শিক্ষক নই।"'), ['老师', '不', '我', '是'], ['我', '不', '是', '老师'], b('不 goes directly before 是.', '不 সরাসরি 是-এর আগে বসে।')),
      Q('gq-002-3', 'mcq', b('How is 不 read in 我不是学生?', '我不是学生-এ 不 কীভাবে পড়া হয়?'), ['bú (second tone)', 'bù (fourth tone)', 'bǔ (third tone)'], 'bú (second tone)', b('不 changes to bú before another fourth-tone syllable, and 是 is fourth tone.', 'চতুর্থ স্বরের আগে 不 হয় bú, আর 是 চতুর্থ স্বর।')),
    ],
  },
  {
    id: 'gr-003', slug: 'ma-questions', zh: '吗', order: 3,
    title: b('Yes/no questions with 吗 (ma)', '吗 (ma) দিয়ে হ্যাঁ/না প্রশ্ন'),
    definition: b('Add the question particle 吗 to the end of a statement to turn it into a yes/no question.', 'কোনো বাক্যের শেষে প্রশ্নসূচক কণা 吗 বসালে তা হ্যাঁ/না প্রশ্ন হয়।'),
    purpose: b('It lets you ask whether something is true without changing the word order.', 'শব্দের ক্রম না বদলে কিছু সত্য কিনা জিজ্ঞাসা করা যায়।'),
    structure: 'Statement + 吗？',
    rules: [
      b('The word order stays the same as the statement: 你是学生 → 你是学生吗？', 'শব্দের ক্রম বাক্যের মতোই থাকে: 你是学生 → 你是学生吗？'),
      b('吗 is always at the end and is said in the neutral (light) tone.', '吗 সবসময় শেষে বসে এবং লঘু স্বরে বলা হয়।'),
      b('Answer by repeating the verb: 你喝茶吗？ 喝。 or 不喝。', 'ক্রিয়া পুনরাবৃত্তি করে উত্তর দিন: 你喝茶吗？ 喝。 বা 不喝。'),
    ],
    exceptions: [b('Questions that already have a question word (for example 谁 who, 什么 what) do not take 吗.', 'যে প্রশ্নে আগেই প্রশ্নবাচক শব্দ আছে (যেমন 谁, 什么) সেখানে 吗 বসে না।')],
    examples: [
      ex('你是学生吗？', 'Nǐ shì xuésheng ma?', 'Are you a student?', 'তুমি কি ছাত্র/ছাত্রী?'),
      ex('你喝茶吗？', 'Nǐ hē chá ma?', 'Do you drink tea?', 'তুমি কি চা পান করো?'),
      ex('他是老师吗？', 'Tā shì lǎoshī ma?', 'Is he a teacher?', 'সে কি শিক্ষক?'),
      ex('你好吗？', 'Nǐ hǎo ma?', 'How are you?', 'তুমি কেমন আছো?'),
    ],
    incorrect: [bad('你吗是学生？', '你是学生吗？', 'Nǐ shì xuésheng ma?', b('吗 must come at the very end of the sentence.', '吗 অবশ্যই বাক্যের একেবারে শেষে বসবে।'))],
    mistakes: [b('Moving the verb or 吗 into the middle of the sentence.', 'ক্রিয়া বা 吗 বাক্যের মাঝখানে সরিয়ে আনা।'), b('Adding 吗 to a question that already has 什么 or 谁.', 'যে প্রশ্নে 什么 বা 谁 আছে সেখানে 吗 যোগ করা।')],
    exercises: [
      Q('gq-003-1', 'mcq', b('Which is the correct question "Are you a student?"', 'কোনটি সঠিক প্রশ্ন "তুমি কি ছাত্র/ছাত্রী?"'), ['你是学生吗？', '你吗是学生？', '吗你是学生？'], '你是学生吗？', b('吗 goes at the end.', '吗 শেষে বসে।')),
      Q('gq-003-2', 'order', b('Put the words in order: "Do you drink tea?"', 'শব্দগুলো সাজান: "তুমি কি চা পান করো?"'), ['吗', '茶', '你', '喝'], ['你', '喝', '茶', '吗'], b('Statement 你喝茶, then 吗.', 'আগে বাক্য 你喝茶, তারপর 吗।')),
      Q('gq-003-3', 'mcq', b('Which question word is NOT used together with 吗?', 'কোন প্রশ্নবাচক শব্দ 吗-এর সঙ্গে ব্যবহৃত হয় না?'), ['什么 (what)', '是 (to be)', '喝 (to drink)'], '什么 (what)', b('A sentence with 什么 is already a question, so it does not need 吗.', '什么 থাকলে বাক্য আগেই প্রশ্ন, তাই 吗 লাগে না।')),
    ],
  },
  {
    id: 'gr-004', slug: 'bu-negation', zh: '不', order: 4,
    title: b('Negation with 不 (bù)', '不 (bù) দিয়ে নেতিবাচক বাক্য'),
    definition: b('不 is placed directly before a verb or adjective to negate it.', '不 ক্রিয়া বা বিশেষণের ঠিক আগে বসিয়ে তাকে নেতিবাচক করা হয়।'),
    purpose: b('It says that something is not true, not done habitually, or not wanted.', 'কিছু সত্য নয়, অভ্যাসগত নয় বা ইচ্ছাকৃত নয় তা বোঝায়।'),
    structure: 'Subject + 不 + Verb / Adjective',
    rules: [
      b('不 comes right before the word it negates: 我不喝茶.', '不 যে শব্দকে নেতিবাচক করে তার ঠিক আগে বসে: 我不喝茶।'),
      b('不 is bù, but before a fourth-tone syllable it is read bú: 不是 (bú shì).', '不 হলো bù, কিন্তু চতুর্থ স্বরের আগে পড়া হয় bú: 不是 (bú shì)।'),
      b('不 is used for present, habitual and future meaning. To say you do not have something, use 没有 (méi yǒu), not 不有.', '不 বর্তমান, অভ্যাসগত ও ভবিষ্যৎ অর্থে ব্যবহৃত হয়। কিছু নেই বলতে 没有 (méi yǒu) বলুন, 不有 নয়।'),
    ],
    exceptions: [b('The tone change is written in Pinyin (bú) but the character stays 不.', 'স্বর-পরিবর্তন Pinyin-এ লেখা হয় (bú), কিন্তু অক্ষর 不-ই থাকে।')],
    examples: [
      ex('我不喝茶。', 'Wǒ bù hē chá.', 'I do not drink tea.', 'আমি চা পান করি না।'),
      ex('他不学中文。', 'Tā bù xué Zhōngwén.', 'He does not study Chinese.', 'সে চীনা ভাষা শেখে না।'),
      ex('我不是学生。', 'Wǒ bú shì xuésheng.', 'I am not a student.', 'আমি ছাত্র/ছাত্রী নই।'),
      ex('她不高。', 'Tā bù gāo.', 'She is not tall.', 'সে লম্বা নয়।'),
    ],
    incorrect: [bad('我不有书。', '我没有书。', 'Wǒ méi yǒu shū.', b('有 (to have) is negated with 没, not 不.', '有 (থাকা)-কে 没 দিয়ে নেতিবাচক করা হয়, 不 দিয়ে নয়।'))],
    mistakes: [b('Placing 不 at the end of the sentence, as Bangla "না" does.', 'বাংলার "না"-এর মতো 不 বাক্যের শেষে বসানো।'), b('Reading 不 as bù before 是 instead of bú.', '是-এর আগে 不 কে bú না পড়ে bù পড়া।')],
    exercises: [
      Q('gq-004-1', 'order', b('Put the words in order: "I do not drink tea."', 'শব্দগুলো সাজান: "আমি চা পান করি না।"'), ['茶', '不', '我', '喝'], ['我', '不', '喝', '茶'], b('不 goes before the verb 喝, not at the end like Bangla না.', '不 ক্রিয়া 喝-এর আগে বসে, বাংলা "না"-এর মতো শেষে নয়।')),
      Q('gq-004-2', 'mcq', b('How is 不 read in 我不喝茶?', '我不喝茶-এ 不 কীভাবে পড়া হয়?'), ['bù (fourth tone)', 'bú (second tone)', 'bǔ (third tone)'], 'bù (fourth tone)', b('喝 (hē) is first tone, so 不 keeps its fourth tone.', '喝 (hē) প্রথম স্বর, তাই 不 তার চতুর্থ স্বরেই থাকে।')),
      Q('gq-004-3', 'mcq', b('Which sentence means "I do not have a book"?', 'কোন বাক্যের অর্থ "আমার বই নেই"?'), ['我没有书。', '我不有书。', '我有不书。'], '我没有书。', b('有 is negated with 没.', '有 নেতিবাচক করতে 没 ব্যবহৃত হয়।')),
    ],
  },
  {
    id: 'gr-005', slug: 'de-possession', zh: '的', order: 5,
    title: b('Showing possession with 的 (de)', '的 (de) দিয়ে মালিকানা বোঝানো'),
    definition: b('的 links an owner or description to a noun: owner + 的 + noun, like "my book" or "Mum\'s tea".', '的 মালিক বা বর্ণনাকে বিশেষ্যের সঙ্গে যুক্ত করে: মালিক + 的 + বিশেষ্য, যেমন "আমার বই" বা "মায়ের চা"।'),
    purpose: b('It tells the listener whose something is.', 'কার জিনিস তা বোঝায়।'),
    structure: 'Owner + 的 + Noun',
    rules: [
      b('我的书 = my book; 妈妈的茶 = Mum\'s tea. 的 is said in the neutral tone.', '我的书 = আমার বই; 妈妈的茶 = মায়ের চা। 的 লঘু স্বরে বলা হয়।'),
      b('With very close people, 的 is often dropped: 我妈妈 (my mum).', 'খুব কাছের মানুষের ক্ষেত্রে 的 প্রায়ই বাদ যায়: 我妈妈 (আমার মা)।'),
    ],
    exceptions: [b('的 has other uses (for example with adjectives and in 是…的 sentences). Only possession is taught here.', '的-এর আরও ব্যবহার আছে (যেমন বিশেষণের সঙ্গে, 是…的 বাক্যে)। এখানে কেবল মালিকানা শেখানো হচ্ছে।')],
    examples: [
      ex('这是我的书。', 'Zhè shì wǒ de shū.', 'This is my book.', 'এটি আমার বই।'),
      ex('他是我的老师。', 'Tā shì wǒ de lǎoshī.', 'He is my teacher.', 'তিনি আমার শিক্ষক।'),
      ex('这是妈妈的茶。', 'Zhè shì māma de chá.', 'This is Mum\'s tea.', 'এটি মায়ের চা।'),
      ex('我妈妈是老师。', 'Wǒ māma shì lǎoshī.', 'My mum is a teacher.', 'আমার মা শিক্ষিকা।'),
    ],
    incorrect: [bad('这是书我的。', '这是我的书。', 'Zhè shì wǒ de shū.', b('The owner comes before the noun, and 的 sits between them.', 'মালিক বিশেষ্যের আগে আসে, আর 的 তাদের মাঝে বসে।'))],
    mistakes: [b('Putting the owner after the noun.', 'মালিককে বিশেষ্যের পরে বসানো।'), b('Reading 的 with a full tone; it is light (neutral).', '的 কে পূর্ণ স্বরে পড়া; এটি লঘু (neutral)।')],
    exercises: [
      Q('gq-005-1', 'mcq', b('Which means "my book"?', 'কোনটির অর্থ "আমার বই"?'), ['我的书', '书我的', '我书的'], '我的书', b('Owner + 的 + noun.', 'মালিক + 的 + বিশেষ্য।')),
      Q('gq-005-2', 'order', b('Put the words in order: "This is Mum\'s tea."', 'শব্দগুলো সাজান: "এটি মায়ের চা।"'), ['的', '这', '茶', '是', '妈妈'], ['这', '是', '妈妈', '的', '茶'], b('这是 + owner + 的 + noun.', '这是 + মালিক + 的 + বিশেষ্য।')),
      Q('gq-005-3', 'mcq', b('Which tone does 的 normally have here?', 'এখানে 的 সাধারণত কোন স্বরে হয়?'), ['neutral (light)', 'first', 'fourth'], 'neutral (light)', b('的 is unstressed and light.', '的 জোরহীন ও লঘু।')),
    ],
  },
  {
    id: 'gr-006', slug: 'hen-adjectives', zh: '很', order: 6,
    title: b('Describing with adjectives and 很 (hěn)', 'বিশেষণ ও 很 (hěn) দিয়ে বর্ণনা'),
    definition: b('In Mandarin an adjective can act as the predicate by itself, without 是. Subject + 很 + adjective is the normal way to describe someone or something.', 'মান্দারিনে বিশেষণ 是 ছাড়াই নিজে বিধেয় হতে পারে। কর্তা + 很 + বিশেষণ হলো বর্ণনার সাধারণ উপায়।'),
    purpose: b('It describes qualities: 我很好 (I am well), 她很高 (She is tall).', 'গুণ বর্ণনা করে: 我很好 (আমি ভালো আছি), 她很高 (সে লম্বা)।'),
    structure: 'Subject + 很 + Adjective',
    rules: [
      b('Do not put 是 before an adjective.', 'বিশেষণের আগে 是 বসাবেন না।'),
      b('In a plain statement 很 is light and often does not mean "very". Without it, a bare adjective sounds like a comparison.', 'সাধারণ বাক্যে 很 হালকা এবং প্রায়ই "খুব" বোঝায় না। এটি ছাড়া শুধু বিশেষণ তুলনা বোঝায়।'),
      b('In the negative drop 很: 她不高 (not 她不很高).', 'নেতিবাচক বাক্যে 很 বাদ দিন: 她不高 (她不很高 নয়)।'),
    ],
    exceptions: [b('To really mean "very", say 很 with stress, or use 非常 or 太.', 'সত্যিই "খুব" বোঝাতে 很-এ জোর দিন, অথবা 非常 বা 太 ব্যবহার করুন।')],
    examples: [
      ex('我很好。', 'Wǒ hěn hǎo.', 'I am well.', 'আমি ভালো আছি।'),
      ex('她很高。', 'Tā hěn gāo.', 'She is tall.', 'সে লম্বা।'),
      ex('中文很难。', 'Zhōngwén hěn nán.', 'Chinese is difficult.', 'চীনা ভাষা কঠিন।'),
      ex('他很忙。', 'Tā hěn máng.', 'He is busy.', 'সে ব্যস্ত।'),
    ],
    incorrect: [bad('我是好。', '我很好。', 'Wǒ hěn hǎo.', b('好 is an adjective, so it takes 很, not 是.', '好 একটি বিশেষণ, তাই এর সঙ্গে 很 বসে, 是 নয়।')), bad('她不很高。', '她不高。', 'Tā bù gāo.', b('Drop 很 in negative sentences.', 'নেতিবাচক বাক্যে 很 বাদ দিন।'))],
    mistakes: [b('Using 是 before adjectives because English uses "is/am".', 'ইংরেজি "is/am"-এর কারণে বিশেষণের আগে 是 ব্যবহার করা।'), b('Always translating 很 as "very".', 'সবসময় 很 কে "খুব" অনুবাদ করা।')],
    exercises: [
      Q('gq-006-1', 'mcq', b('Which means "She is tall"?', 'কোনটির অর্থ "সে লম্বা"?'), ['她很高。', '她是高。', '她高很。'], '她很高。', b('Subject + 很 + adjective.', 'কর্তা + 很 + বিশেষণ।')),
      Q('gq-006-2', 'order', b('Put the words in order: "Chinese is difficult."', 'শব্দগুলো সাজান: "চীনা ভাষা কঠিন।"'), ['难', '很', '中文'], ['中文', '很', '难'], b('Subject 中文, then 很, then the adjective 难.', 'কর্তা 中文, তারপর 很, তারপর বিশেষণ 难।')),
      Q('gq-006-3', 'mcq', b('Choose the correct negative: "She is not tall."', 'সঠিক নেতিবাচক বাক্য বাছুন: "সে লম্বা নয়।"'), ['她不高。', '她不很高。', '她不是高。'], '她不高。', b('Drop 很 and do not use 是.', '很 বাদ দিন এবং 是 ব্যবহার করবেন না।')),
    ],
  },
].map((t) => ({ ...t, sourceId: SOURCE, verification: 'needs-review' }));
