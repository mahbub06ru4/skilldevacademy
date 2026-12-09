/**
 * Page copy (bilingual). Facts about the founder are used exactly as supplied by the owner —
 * nothing here invents degrees, employers, dates, statistics, awards or reviews.
 */
const L = (bn, en) => ({ bn, en });

/** Credential highlights — wording follows the supplied profile exactly. */
export const BADGES = [
  { i: 'star', k: 'TALENT', t: L('ট্যালেন্ট স্কলারশিপ — ক্লাস ৫ ও ক্লাস ৮', 'Talent Scholarship — Class 5 and Class 8') },
  { i: 'cap', k: 'BUET', t: L('IAC, BUET', 'IAC, BUET') },
  { i: 'award', k: 'ILO', t: L('সাবেক মাস্টার ট্রেইনার, ILO', 'Former Master Trainer, ILO') },
  { i: 'users', k: 'LICT', t: L('সাবেক ট্রেইনার, LICT প্রজেক্ট', 'Former Trainer, LICT Project') },
  { i: 'smartphone', k: 'BCC', t: L('BCC, ICT মন্ত্রণালয় — মোবাইল গেম ও অ্যাপ প্রজেক্ট', 'BCC, Ministry of ICT — Mobile Game & App Project') },
  { i: 'plane', k: 'GDS', t: L('সার্টিফায়েড কনসালটেন্ট — ভিসা প্রসেস ও এয়ার টিকেটিং', 'Certified Consultant — Visa Process & Air Ticketing') },
  { i: 'globe', k: 'INTL', t: L('USA · China · Australia · UAE অভিজ্ঞতা', 'USA · China · Australia · UAE experience') },
];

/* ------------------------------ HOME ------------------------------ */
export const HOME = {
  hero: {
    eyebrow: L('অনলাইন স্কিল ট্রেনিং একাডেমি', 'Online skills training academy'),
    title: L('শুধু স্বপ্ন নয়, দক্ষতা দিয়ে গড়ুন আপনার ভবিষ্যৎ।', 'Not just dreams — build your future with skills.'),
    text: L(
      'Abacus থেকে Software Development, Language Learning থেকে Professional Career Training — আপনার প্রয়োজনীয় দক্ষতা অর্জনের নির্ভরযোগ্য ঠিকানা SkillDev Academy।',
      'From Abacus to Software Development, from Language Learning to Professional Career Training — SkillDev Academy is your trusted place to gain the skills you need.'
    ),
    primary: L('কোর্স দেখুন', 'Explore Courses'),
    secondary: L('ফ্রি ক্লাস করুন', 'Try a Free Class'),
    chips: [L('অ্যাবাকাস', 'Abacus'), L('প্রোগ্রামিং', 'Programming'), L('ভাষা', 'Languages'), L('এয়ার টিকেটিং', 'Air Ticketing')],
    live: L('লাইভ অনলাইন ক্লাস', 'Live online classes'),
    lesson: L('আজকের পাঠ', 'Today’s lesson'),
  },

  trust: [
    { i: 'award', t: L('অভিজ্ঞ ট্রেইনার', 'Experienced Trainer'), d: L('প্রফেশনাল সফটওয়্যার ইঞ্জিনিয়ার ও ট্রেইনারের তত্ত্বাবধানে।', 'Guided by a professional software engineer and trainer.') },
    { i: 'laptop', t: L('অনলাইন লার্নিং', 'Online Learning'), d: L('ঘরে বসেই লাইভ ক্লাসে অংশ নিন।', 'Join live classes from wherever you are.') },
    { i: 'target', t: L('প্র্যাক্টিক্যাল স্কিল ডেভেলপমেন্ট', 'Practical Skill Development'), d: L('হাতে-কলমে অনুশীলনভিত্তিক শিক্ষা।', 'Hands-on, practice-based learning.') },
    { i: 'layers', t: L('শুরু থেকে উন্নত কোর্স', 'Beginner to Advanced Courses'), d: L('স্তর অনুযায়ী ধাপে ধাপে শেখা।', 'Learn step by step, level by level.') },
    { i: 'sparkles', t: L('ফ্রি ইন্ট্রোডাক্টরি ক্লাস', 'Free Introductory Classes'), d: L('ভর্তি হওয়ার আগে নিজে দেখে নিন।', 'Experience a class before you enroll.') },
  ],

  flagship: {
    eyebrow: L('আমাদের প্রধান আকর্ষণ', 'Our flagship programmes'),
    title: L('অ্যাবাকাস ও ফনিক্স — শিশুদের দক্ষতার ভিত্তি', 'Abacus & Phonics — building blocks for young learners'),
    text: L(
      'গণিত ও ইংরেজির মজবুত ভিত্তি গড়ে তুলতে আমাদের দুটি প্রধান কোর্স। দুটিতেই ফ্রি ইন্ট্রোডাক্টরি ক্লাসের সুযোগ আছে।',
      'Our two flagship courses build strong foundations in maths and English. Both include a free introductory class.'
    ),
    abacusPoints: [
      L('৮টি লেভেল · ২৪ মাসের কাঠামোবদ্ধ শেখা', '8 levels · a structured 24-month path'),
      L('মানসিক গণনা, একাগ্রতা ও গতি', 'Mental arithmetic, focus and speed'),
      L('প্রতি লেভেলে আলাদা মূল্যায়ন', 'A separate assessment for every level'),
    ],
    phonicsPoints: [
      L('ধ্বনি থেকে ব্লেন্ডিং ও সাবলীল পড়া', 'From sounds to blending and fluent reading'),
      L('উচ্চারণ, বানান, শোনা ও বলার অনুশীলন', 'Pronunciation, spelling, listening and speaking'),
      L('শুরু থেকে উন্নত মডিউল', 'Modules from beginner to advanced'),
    ],
  },

  featured: {
    eyebrow: L('আমাদের কোর্স', 'Our courses'),
    title: L('আপনার জন্য সঠিক কোর্স বেছে নিন', 'Choose the right course for you'),
    text: L('শিশুদের দক্ষতা থেকে প্রফেশনাল ক্যারিয়ার ট্রেনিং — সব এক জায়গায়।', 'From children’s skills to professional career training — all in one place.'),
  },

  why: {
    eyebrow: L('কেন SkillDev Academy?', 'Why SkillDev Academy?'),
    title: L('শেখাকে করি কাজে লাগার মতো', 'Learning that is built to be used'),
    items: [
      { i: 'briefcase', t: L('ইন্ডাস্ট্রি-ওরিয়েন্টেড শিক্ষা', 'Industry-oriented learning'), d: L('বাস্তব কাজের চাহিদা মাথায় রেখে কারিকুলাম সাজানো।', 'Curriculum shaped around real-world needs.') },
      { i: 'target', t: L('প্র্যাক্টিক্যাল ট্রেনিং', 'Practical training'), d: L('তত্ত্বের সাথে হাতে-কলমে অনুশীলন।', 'Theory combined with hands-on practice.') },
      { i: 'user', t: L('অভিজ্ঞ প্রফেশনাল ট্রেইনার', 'Experienced professional trainer'), d: L('প্রফেশনাল অভিজ্ঞতা থেকে সরাসরি শেখার সুযোগ।', 'Learn directly from professional experience.') },
      { i: 'globe', t: L('অনলাইনে শেখার নমনীয়তা', 'Online learning flexibility'), d: L('যেকোনো জায়গা থেকে ক্লাসে যুক্ত হোন।', 'Join classes from anywhere.') },
      { i: 'book', t: L('বিগিনার-ফ্রেন্ডলি পাঠ', 'Beginner-friendly lessons'), d: L('একদম শূন্য থেকে শুরু করা যায়।', 'Start from zero with confidence.') },
      { i: 'layers', t: L('কাঠামোবদ্ধ লার্নিং পাথ', 'Structured learning paths'), d: L('স্পষ্ট ধাপ ও মূল্যায়নসহ শেখার পথ।', 'Clear steps and assessments along the way.') },
      { i: 'trending', t: L('ক্যারিয়ার-ফোকাসড স্কিল', 'Career-focused skills'), d: L('ভবিষ্যৎ প্রস্তুতির জন্য প্রয়োজনীয় দক্ষতা।', 'Skills that prepare you for what comes next.') },
    ],
  },

  founder: {
    eyebrow: L('ফাউন্ডার ও লিড ট্রেইনার', 'Founder & Lead Trainer'),
    title: L('ইঞ্জি. মাহবুব মাহি', 'Eng. Mahbub Mahi'),
    text: L(
      'ইউনিভার্সিটি অব রাজশাহী থেকে ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিংয়ে বিএসসি ও এমএসসি। প্রফেশনাল সফটওয়্যার ইঞ্জিনিয়ার ও ট্রেইনার — যার রয়েছে আন্তর্জাতিক পেশাগত অভিজ্ঞতা।',
      'BSc and MSc in Electrical and Electronic Engineering from the University of Rajshahi. A professional software engineer and trainer with international professional experience.'
    ),
    points: [
      L('ট্যালেন্ট স্কলারশিপ — ক্লাস ৫ ও ক্লাস ৮', 'Talent Scholarship — Class 5 and Class 8'),
      L('বোর্ড স্কলারশিপ — SSC ও HSC', 'Board Scholarship — SSC and HSC'),
      L('সাবেক মাস্টার ট্রেইনার, ILO', 'Former Master Trainer, ILO'),
      L('আন্তর্জাতিক অভিজ্ঞতা — USA, China, Australia, UAE', 'International experience — USA, China, Australia, UAE'),
    ],
    cta: L('ফাউন্ডার প্রোফাইল দেখুন', 'View founder profile'),
  },

  free: {
    eyebrow: L('ফ্রি ইন্ট্রোডাক্টরি ক্লাস', 'Free introductory class'),
    title: L('আগে দেখুন, তারপর সিদ্ধান্ত নিন', 'See it first, then decide'),
    text: L(
      'নির্বাচিত কোর্সে ফ্রি ইন্ট্রোডাক্টরি ক্লাসের সুযোগ আছে। ক্লাসের সময় ঠিক করতে ফ্রি ক্লাসের ফর্ম পূরণ করুন অথবা সরাসরি WhatsApp-এ মেসেজ করুন — আমরা আপনার সাথে যোগাযোগ করে সময় জানিয়ে দেব।',
      'Free introductory classes are available for selected courses. Fill in the free-class form or message us directly on WhatsApp — we will get in touch and confirm a time.'
    ),
    points: [
      L('ফর্ম পূরণ করে অথবা WhatsApp-এ জানান', 'Fill in the form or message us on WhatsApp'),
      L('আমরা সময় ও ক্লাসের লিংক জানাব', 'We confirm the time and class details'),
      L('ক্লাস করে কোর্স বুঝে নিন — কোনো বাধ্যবাধকতা নেই', 'Try the class and understand the course — no obligation'),
    ],
    cta: L('ফ্রি ক্লাস বুক করুন', 'Book a Free Class'),
  },

  steps: {
    eyebrow: L('শেখার যাত্রা', 'Learning journey'),
    title: L('মাত্র ৪টি ধাপে শুরু', 'Start in just 4 steps'),
    items: [
      { i: 'search', t: L('কোর্স বেছে নিন', 'Choose Your Course'), d: L('আপনার লক্ষ্য অনুযায়ী কোর্স দেখুন ও তুলনা করুন।', 'Browse and pick the course that matches your goal.') },
      { i: 'video', t: L('ফ্রি ক্লাস বুক করুন', 'Book a Free Class'), d: L('নির্বাচিত কোর্সে ফ্রি ইন্ট্রোডাক্টরি ক্লাসে অংশ নিন।', 'Join a free introductory class for selected courses.') },
      { i: 'card', t: L('এনরোল ও পেমেন্ট করুন', 'Enroll and Make Payment'), d: L('bKash-এ পেমেন্ট করে Enroll Request পাঠান।', 'Pay via bKash and send your enroll request.') },
      { i: 'play', t: L('শেখা শুরু করুন', 'Start Learning'), d: L('পেমেন্ট যাচাইয়ের পর ক্লাস শুরু।', 'Classes begin once payment is verified.') },
    ],
  },

  testimonials: {
    eyebrow: L('শিক্ষার্থীদের মতামত', 'Student feedback'),
    title: L('শীঘ্রই এখানে প্রকৃত মতামত যুক্ত হবে', 'Genuine feedback will appear here soon'),
    text: L(
      'নিচের কার্ডগুলো কেবল নমুনা প্লেসহোল্ডার — এগুলো কোনো প্রকৃত শিক্ষার্থীর মতামত নয়। আমাদের শিক্ষার্থীদের অনুমতিসাপেক্ষে প্রকৃত ফিডব্যাক এখানে প্রকাশ করা হবে।',
      'The cards below are sample placeholders only — they are not real student reviews. Genuine feedback will be published here, with students’ permission.'
    ),
    badge: L('নমুনা প্লেসহোল্ডার', 'Sample placeholder'),
    quote: L('এখানে শিক্ষার্থী বা অভিভাবকের প্রকৃত মতামত যুক্ত হবে।', 'A genuine student or parent testimonial will be added here.'),
    who: L('শিক্ষার্থীর নাম — কোর্স', 'Student name — Course'),
  },

  final: {
    title: L('আপনার দক্ষতা উন্নয়নের যাত্রা শুরু হোক আজই!', 'Let your skill-development journey begin today!'),
    text: L('কোর্স দেখুন অথবা যেকোনো প্রশ্নে আমাদের সাথে যোগাযোগ করুন।', 'Explore the courses, or contact us with any question.'),
  },
};

export const FAQ_GENERAL = [
  { q: L('ক্লাসগুলো কি অনলাইনে হয়?', 'Are classes held online?'), a: L('হ্যাঁ, বর্তমানে সব ক্লাস অনলাইনে পরিচালিত হয়। ভবিষ্যতে অফলাইন ক্লাস চালু হতে পারে; চালু হলে এই ওয়েবসাইটে জানানো হবে।', 'Yes — all classes are currently online. Offline classes may start in the future and will be announced on this website.') },
  { q: L('ফ্রি ক্লাস কীভাবে নেব?', 'How do I get a free class?'), a: L('ফ্রি ক্লাস পেজে ফর্ম পূরণ করুন অথবা WhatsApp-এ মেসেজ করুন। আমরা যোগাযোগ করে সময় নিশ্চিত করব। ফ্রি ক্লাস নির্বাচিত কোর্সে প্রযোজ্য।', 'Fill in the form on the Free Class page or message us on WhatsApp. We will contact you to confirm a time. Free classes apply to selected courses.') },
  { q: L('কীভাবে এনরোল করব এবং পেমেন্ট দেব?', 'How do I enroll and pay?'), a: L('কোর্স কার্টে যোগ করে Checkout-এ যান। bKash নম্বরে Send Money করে Transaction ID লিখে Enroll Request পাঠান। পেমেন্ট ম্যানুয়ালি যাচাই করা হয়।', 'Add courses to your cart and go to Checkout. Send money to the bKash number, enter your Transaction ID and submit the enroll request. Payments are verified manually.') },
  { q: L('পেমেন্ট করার সাথে সাথেই কি এনরোলমেন্ট নিশ্চিত হয়?', 'Is enrollment confirmed as soon as I pay?'), a: L('না। কর্তৃপক্ষ আপনার পেমেন্ট যাচাই করে যোগাযোগ করার পরই এনরোলমেন্ট নিশ্চিত হয়।', 'No. Enrollment is confirmed only after the academy verifies your payment and contacts you.') },
  { q: L('কোর্স সম্পর্কে আরও জানতে কোথায় যোগাযোগ করব?', 'Where can I ask more about a course?'), a: L('WhatsApp হটলাইন +880 1818-120900 নম্বরে অথবা যোগাযোগ পেজের ফর্মের মাধ্যমে।', 'On our WhatsApp hotline +880 1818-120900 or through the form on the Contact page.') },
  { q: L('এই কোর্সগুলো কি চাকরি বা ভিসার নিশ্চয়তা দেয়?', 'Do the courses guarantee a job or a visa?'), a: L('না। এগুলো দক্ষতা-ভিত্তিক প্রশিক্ষণ কোর্স; চাকরি, আয় বা ভিসা অনুমোদনের কোনো নিশ্চয়তা দেওয়া হয় না।', 'No. These are skill-training courses; no job, income or visa approval is guaranteed.') },
];

/* ------------------------------ ABOUT ------------------------------ */
export const ABOUT = {
  title: L('SkillDev Academy সম্পর্কে', 'About SkillDev Academy'),
  lead: L(
    'SkillDev Academy একটি অনলাইন স্কিল ট্রেনিং একাডেমি — যেখানে শিশুদের অ্যাবাকাস ও ফনিক্স থেকে শুরু করে ভাষা, ভিসা প্রসেস, এয়ার টিকেটিং, প্রোগ্রামিং ও সফটওয়্যার ডেভেলপমেন্ট পর্যন্ত ব্যবহারিক দক্ষতা শেখানো হয়।',
    'SkillDev Academy is an online skills training academy — teaching practical skills from children’s abacus and phonics to languages, visa processing, air ticketing, programming and software development.'
  ),
  tagline: L('Brain আপনার, বিকশিত করার দায়িত্ব আমাদের।', 'Your Brain, Our Responsibility to Develop Your Potential.'),
  blocks: [
    { i: 'target', t: L('আমাদের লক্ষ্য', 'Our mission'), d: L('সহজ, কাঠামোবদ্ধ ও ব্যবহারিক প্রশিক্ষণের মাধ্যমে প্রত্যেককে প্রয়োজনীয় দক্ষতা অর্জনে সহায়তা করা।', 'To help every learner gain the skills they need through simple, structured and practical training.') },
    { i: 'globe', t: L('অনলাইন-ফার্স্ট', 'Online first'), d: L('আমরা এখন সম্পূর্ণ অনলাইনে ক্লাস নিই, যাতে যেকোনো জায়গা থেকে শেখা যায়। ভবিষ্যতে অফলাইন ক্লাসও চালু হতে পারে।', 'We currently teach fully online so you can learn from anywhere. Offline classes may be introduced in the future.') },
    { i: 'layers', t: L('ধাপে ধাপে শেখা', 'Step-by-step learning'), d: L('প্রতিটি কোর্সে স্পষ্ট কারিকুলাম, অনুশীলন ও মূল্যায়ন রয়েছে।', 'Every course has a clear curriculum, practice and assessment.') },
    { i: 'shield', t: L('স্বচ্ছতা', 'Transparency'), d: L('আমরা ফলাফল, চাকরি, আয় বা ভিসা অনুমোদনের নিশ্চয়তা দিই না; যা প্রযোজ্য নয় তা দাবি করি না।', 'We do not promise results, jobs, income or visa approval — and we do not claim certifications we do not offer.') },
  ],
  approachTitle: L('আমাদের শেখানোর পদ্ধতি', 'How we teach'),
  approach: [
    L('লাইভ অনলাইন ক্লাস ও সরাসরি নির্দেশনা', 'Live online classes with direct guidance'),
    L('অনুশীলন ও হোমওয়ার্কভিত্তিক শিক্ষা', 'Practice- and homework-based learning'),
    L('নিয়মিত মূল্যায়ন ও ফিডব্যাক', 'Regular assessment and feedback'),
    L('ফ্রি ইন্ট্রোডাক্টরি ক্লাসে আগে অভিজ্ঞতা নেওয়ার সুযোগ (নির্বাচিত কোর্সে)', 'A free introductory class to try first (for selected courses)'),
  ],
};

/* ------------------------------ FOUNDER ------------------------------ */
export const FOUNDER = {
  role: L('ফাউন্ডার ও লিড ট্রেইনার', 'Founder & Lead Trainer'),
  name: L('ইঞ্জি. মাহবুব মাহি', 'Eng. Mahbub Mahi'),
  intro: L(
    'ইঞ্জি. মাহবুব মাহি একজন অভিজ্ঞ প্রফেশনাল সফটওয়্যার ইঞ্জিনিয়ার, ট্রেইনার ও প্রযুক্তি বিশেষজ্ঞ, যার একাডেমিক ব্যাকগ্রাউন্ড ইউনিভার্সিটি অব রাজশাহী থেকে ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিংয়ে।',
    'Eng. Mahbub Mahi is an experienced professional Software Engineer, trainer, and technology specialist with an academic background in Electrical and Electronic Engineering from the University of Rajshahi.'
  ),
  portraitNote: L('প্রফেশনাল পোর্ট্রেট শীঘ্রই যুক্ত হবে', 'Professional portrait coming soon'),
  academicTitle: L('একাডেমিক ব্যাকগ্রাউন্ড', 'Academic background'),
  academic: [
    L('ক্লাস ৫-এ ট্যালেন্ট স্কলারশিপ প্রাপ্ত', 'Talent Scholarship recipient in Class 5'),
    L('ক্লাস ৮-এ ট্যালেন্ট স্কলারশিপ প্রাপ্ত', 'Talent Scholarship recipient in Class 8'),
    L('SSC-তে বোর্ড স্কলারশিপ', 'Board Scholarship in SSC'),
    L('HSC-তে বোর্ড স্কলারশিপ', 'Board Scholarship in HSC'),
    L('BSc ও MSc (EEE), ইউনিভার্সিটি অব রাজশাহী', 'BSc and MSc in EEE, University of Rajshahi'),
    L('IAC, BUET', 'IAC, BUET'),
  ],
  trainingTitle: L('প্রশিক্ষণ অভিজ্ঞতা', 'Training experience'),
  training: [
    L('সাবেক মাস্টার ট্রেইনার, ILO', 'Former Master Trainer at ILO'),
    L('সাবেক ট্রেইনার, LICT প্রজেক্ট', 'Former Trainer at LICT Project'),
    L('মোবাইল গেম ও অ্যাপ্লিকেশন প্রজেক্ট, BCC, ICT মন্ত্রণালয়ের স্কিল ডেভেলপমেন্টে কাজ করেছেন', 'Worked on skill development for the Mobile Game and Application Project, BCC, Ministry of ICT'),
    L('গেস্ট ট্রেইনার, eShikhon', 'Guest Trainer at eShikhon'),
  ],
  proTitle: L('পেশাগত অভিজ্ঞতা', 'Professional experience'),
  pro: [
    L('প্রফেশনাল সফটওয়্যার ইঞ্জিনিয়ার', 'Professional Software Engineer'),
    L('USA, China, Australia ও UAE-সংশ্লিষ্ট আন্তর্জাতিক পেশাগত অভিজ্ঞতা', 'International professional experience involving USA, China, Australia, and UAE'),
    L('সার্টিফায়েড কনসালটেন্ট — ভিসা প্রসেস', 'Certified Consultant — Visa Process'),
    L('সার্টিফায়েড কনসালটেন্ট — এয়ার টিকেটিং (Sabre, Amadeus, Galileo)', 'Certified Consultant — Air Ticketing (Sabre, Amadeus, Galileo)'),
  ],
  skillsTitle: L('দক্ষতা ও বিশেষত্ব', 'Skills and expertise'),
  skills: [
    { i: 'code', t: L('সফটওয়্যার ইঞ্জিনিয়ারিং', 'Software engineering') },
    { i: 'users', t: L('টেকনিক্যাল ট্রেনিং ও স্কিল ডেভেলপমেন্ট', 'Technical training and skill development') },
    { i: 'smartphone', t: L('মোবাইল গেম ও অ্যাপ স্কিল ট্রেনিং', 'Mobile game and app skill training') },
    { i: 'plane', t: L('ভিসা প্রসেস কনসালটেন্সি', 'Visa process consultancy') },
    { i: 'file', t: L('এয়ার টিকেটিং — Sabre, Amadeus ও Galileo GDS', 'Air ticketing — Sabre, Amadeus and Galileo GDS') },
    { i: 'layers', t: L('ইলেকট্রিক্যাল ও ইলেকট্রনিক ইঞ্জিনিয়ারিং ব্যাকগ্রাউন্ড', 'Electrical and electronic engineering background') },
  ],
  skillsNote: L('এই তালিকা উপরের প্রদত্ত অভিজ্ঞতা থেকে সংক্ষেপে সাজানো।', 'This list is summarised from the experience supplied above.'),
  timelineTitle: L('ক্যারিয়ার যাত্রা', 'Career journey'),
  timelineNote: L('সময়সূচি ছাড়াই ধাপগুলো সাজানো হয়েছে।', 'Steps are shown in order, without dates.'),
  timeline: [
    { t: L('স্কুল পর্যায়', 'School years'), d: L('ক্লাস ৫ ও ক্লাস ৮-এ ট্যালেন্ট স্কলারশিপ।', 'Talent Scholarships in Class 5 and Class 8.') },
    { t: L('বোর্ড পরীক্ষা', 'Board examinations'), d: L('SSC ও HSC-তে বোর্ড স্কলারশিপ।', 'Board Scholarships in SSC and HSC.') },
    { t: L('বিশ্ববিদ্যালয়', 'University'), d: L('ইউনিভার্সিটি অব রাজশাহী থেকে EEE-তে BSc ও MSc।', 'BSc and MSc in EEE from the University of Rajshahi.') },
    { t: L('প্রযুক্তি প্রশিক্ষণ', 'Technology training'), d: L('IAC, BUET; ILO-তে মাস্টার ট্রেইনার; LICT প্রজেক্টে ট্রেইনার; BCC-র মোবাইল গেম ও অ্যাপ্লিকেশন প্রজেক্টে স্কিল ডেভেলপমেন্ট; eShikhon-এ গেস্ট ট্রেইনার।', 'IAC, BUET; Master Trainer at ILO; Trainer at LICT Project; skill development for the BCC Mobile Game and Application Project; Guest Trainer at eShikhon.') },
    { t: L('প্রফেশনাল সফটওয়্যার ইঞ্জিনিয়ার', 'Professional software engineer'), d: L('USA, China, Australia ও UAE-সংশ্লিষ্ট আন্তর্জাতিক অভিজ্ঞতা।', 'International experience involving USA, China, Australia and UAE.') },
    { t: L('ভিসা প্রসেস ও এয়ার টিকেটিং', 'Visa process & air ticketing'), d: L('ভিসা প্রসেস এবং এয়ার টিকেটিং (Sabre, Amadeus, Galileo)-এ সার্টিফায়েড কনসালটেন্ট।', 'Certified Consultant in Visa Process and Air Ticketing (Sabre, Amadeus, Galileo).') },
    { t: L('SkillDev Academy', 'SkillDev Academy'), d: L('স্কিল ট্রেনিং একাডেমির ফাউন্ডার ও লিড ট্রেইনার।', 'Founder and Lead Trainer of the academy.') },
  ],
  cta: L('ফাউন্ডারের সাথে কথা বলুন', 'Talk to the founder'),
};

/* ------------------------------ FREE CLASS ------------------------------ */
export const FREE = {
  title: L('ফ্রি ইন্ট্রোডাক্টরি ক্লাস', 'Free Introductory Class'),
  lead: L(
    'কোর্সে ভর্তি হওয়ার আগে একটি ফ্রি ইন্ট্রোডাক্টরি ক্লাসে অংশ নিয়ে পড়ানোর ধরন বুঝে নিন। নির্বাচিত কোর্সে এই সুযোগ রয়েছে।',
    'Before enrolling, join a free introductory class and get a feel for how we teach. This is available for selected courses.'
  ),
  how: L('কীভাবে ফ্রি ক্লাস পাবেন', 'How to get your free class'),
  steps: [
    L('নিচের ফর্মে আপনার তথ্য ও পছন্দের কোর্স দিন (অথবা সরাসরি WhatsApp-এ মেসেজ করুন)।', 'Enter your details and preferred course in the form below (or message us on WhatsApp).'),
    L('ফর্ম সাবমিট করলে WhatsApp খুলবে — মেসেজটি সেন্ড করুন।', 'Submitting opens WhatsApp — press send on the prepared message.'),
    L('আমরা যোগাযোগ করে ক্লাসের সময় ও বিস্তারিত জানাব।', 'We will contact you with the class time and details.'),
  ],
  note: L('ফ্রি ক্লাস শুধু নির্বাচিত কোর্সে প্রযোজ্য। ক্লাসের সময় আমাদের সময়সূচি অনুযায়ী নিশ্চিত করা হয়।', 'Free classes are available for selected courses only. Timing is confirmed according to our schedule.'),
  available: L('ফ্রি ক্লাস পাওয়া যায় এমন কোর্স', 'Courses with a free class'),
};

/* ------------------------------ CONTACT ------------------------------ */
export const CONTACT = {
  title: L('যোগাযোগ করুন', 'Contact Us'),
  lead: L('কোর্স, ফি, ফ্রি ক্লাস বা পেমেন্ট নিয়ে যেকোনো প্রশ্ন থাকলে আমাদের জানান।', 'Questions about courses, fees, free classes or payment? Get in touch.'),
  wa: L('WhatsApp-এ সরাসরি মেসেজ করুন', 'Message us directly on WhatsApp'),
  waText: L('হ্যালো SkillDev Academy, আমি কোর্স সম্পর্কে জানতে চাই।', 'Hello SkillDev Academy, I would like to know about your courses.'),
  introTitle: L('একাডেমি পরিচিতি', 'About the academy'),
  intro: L(
    'SkillDev Academy একটি স্কিল ট্রেনিং একাডেমি। বর্তমানে সব ক্লাস অনলাইনে হয়; ভবিষ্যতে অফলাইন ও হাইব্রিড ক্লাস চালু হলে এখানে জানানো হবে।',
    'SkillDev Academy is a skills training academy. All classes are currently online; offline and hybrid classes will be announced here when they start.'
  ),
  infoTitle: L('ব্যবসায়িক যোগাযোগ তথ্য', 'Business contact information'),
  info: [
    { i: 'whatsapp', t: L('WhatsApp হটলাইন', 'WhatsApp hotline') },
    { i: 'building', t: L('ক্লাস: বর্তমানে অনলাইন (অফলাইন ও হাইব্রিড ভবিষ্যতে)', 'Classes: currently online (offline and hybrid later)') },
    { i: 'user', t: L('ফাউন্ডার: ইঞ্জি. মাহবুব মাহি', 'Founder: Eng. Mahbub Mahi') },
    { i: 'globe', t: L('ওয়েবসাইট: skilldev.org', 'Website: skilldev.org') },
  ],
  addressTitle: L('অফিসের ঠিকানা', 'Office address'),
  addressNote: L('আসার আগে WhatsApp-এ যোগাযোগ করে নেওয়ার অনুরোধ রইল।', 'Please contact us on WhatsApp before visiting.'),
  formTitle: L('মেসেজ পাঠান', 'Send a message'),
  inquiryTitle: L('কোর্স ইনকোয়ারি', 'Course inquiry'),
  inquiryText: L('কোনো কোর্সে আগ্রহী হলে ফর্মে কোর্স নির্বাচন করুন — আমরা ফি, সময়কাল ও ব্যাচ সম্পর্কে জানাব।', 'Interested in a course? Select it in the form and we will share fees, duration and batch details.'),
  freeTitle: L('ফ্রি ক্লাসের অনুরোধ', 'Free class request'),
  freeText: L('ফ্রি ক্লাসের অনুরোধ করতে ফর্মে “ফ্রি ক্লাসের অনুরোধ” নির্বাচন করুন অথবা ফ্রি ক্লাস পেজে যান।', 'To request a free class, choose “Free class request” in the form or visit the Free Class page.'),
};

/* ------------------------------ PAYMENT ------------------------------ */
export const PAYMENT_STEPS = [
  L('আপনার নির্বাচিত কোর্সের মোট টাকা হিসাব করুন।', 'Calculate the total for your selected courses.'),
  L('প্রদত্ত bKash নম্বরে টাকা Send Money করুন।', 'Send Money to the bKash number shown.'),
  L('Payment Transaction ID লিখুন।', 'Enter the payment Transaction ID.'),
  L('প্রয়োজনীয় তথ্য দিয়ে Enroll Request Submit করুন।', 'Submit the Enroll Request with the required details.'),
  L('কর্তৃপক্ষ Payment যাচাই করে যোগাযোগ করবে।', 'The academy will verify the payment and contact you.'),
];

/* ------------------------------ LEGAL (draft — to be reviewed by the academy) ------------------------------ */
const DRAFT = L(
  'এটি একটি খসড়া নীতিমালা। জনসমক্ষে চালু করার আগে একাডেমি কর্তৃপক্ষ এটি পর্যালোচনা ও চূড়ান্ত করবে।',
  'This is a draft policy. The academy should review and finalise it before public launch.'
);

export const LEGAL = {
  privacy: {
    title: L('প্রাইভেসি পলিসি', 'Privacy Policy'),
    draft: DRAFT,
    sections: [
      { h: L('আমরা কী তথ্য সংগ্রহ করি', 'What information we handle'), p: L('এই ওয়েবসাইটে কোনো সার্ভার-সাইড ডাটাবেস নেই। আপনার ভাষা, কার্ট ও প্রিয় কোর্সের তালিকা শুধু আপনার ব্রাউজারের LocalStorage-এ সংরক্ষিত থাকে এবং আমাদের কাছে পাঠানো হয় না।', 'This website has no server-side database. Your language, cart and favourite courses are stored only in your browser’s LocalStorage and are not sent to us.') },
      { h: L('ফর্ম ও WhatsApp', 'Forms and WhatsApp'), p: L('Enroll Request, ফ্রি ক্লাস বা যোগাযোগের ফর্ম সাবমিট করলে আপনার দেওয়া তথ্য (নাম, মোবাইল, ইমেইল, কোর্স, Transaction ID) দিয়ে একটি WhatsApp মেসেজ তৈরি হয়। আপনি সেটি সেন্ড করলেই কেবল আমরা তা পাই। WhatsApp-এর নিজস্ব গোপনীয়তা নীতি এখানে প্রযোজ্য।', 'When you submit an enroll, free-class or contact form, a WhatsApp message is prepared from the details you entered (name, mobile, email, course, Transaction ID). We receive it only when you send it. WhatsApp’s own privacy policy applies.') },
      { h: L('তথ্যের ব্যবহার', 'How we use information'), p: L('আপনার পাঠানো তথ্য শুধু কোর্স সংক্রান্ত যোগাযোগ, পেমেন্ট যাচাই ও ভর্তি প্রক্রিয়ার জন্য ব্যবহৃত হবে।', 'Information you send is used only for course communication, payment verification and the enrollment process.') },
      { h: L('তৃতীয় পক্ষের সেবা', 'Third-party services'), p: L('এই ওয়েবসাইট Google Fonts ব্যবহার করে, যা ফন্ট লোড করার সময় Google-এর সার্ভারে সংযোগ করতে পারে।', 'This website uses Google Fonts, which may connect to Google’s servers to load fonts.') },
      { h: L('আপনার নিয়ন্ত্রণ', 'Your control'), p: L('ব্রাউজারের সাইট ডাটা মুছে ফেললে কার্ট ও প্রিয় তালিকা মুছে যাবে। কোনো তথ্য সংশোধন বা মুছতে চাইলে WhatsApp-এ যোগাযোগ করুন।', 'Clearing your browser’s site data removes your cart and favourites. To correct or delete information you sent us, contact us on WhatsApp.') },
    ],
  },
  terms: {
    title: L('শর্তাবলি', 'Terms & Conditions'),
    draft: DRAFT,
    sections: [
      { h: L('কোর্স ও তথ্য', 'Courses and information'), p: L('কোর্সের ফি, সময়কাল ও কারিকুলাম পরিবর্তনযোগ্য। চূড়ান্ত তথ্য এনরোলমেন্টের সময় নিশ্চিত করা হবে। “যোগাযোগ করুন” লেখা কোর্সের ফি যোগাযোগের পর জানানো হয়।', 'Fees, duration and curriculum may change. Final details are confirmed at enrollment. Courses marked “Contact us” have their fees shared after enquiry.') },
      { h: L('এনরোলমেন্ট ও পেমেন্ট', 'Enrollment and payment'), p: L('পেমেন্ট bKash-এর মাধ্যমে ম্যানুয়ালি যাচাই করা হয়। Enroll Request পাঠানো মানে এনরোলমেন্ট নিশ্চিত নয়; কর্তৃপক্ষ পেমেন্ট যাচাই করে নিশ্চিত করার পরই এনরোলমেন্ট কার্যকর হয়।', 'Payments via bKash are verified manually. Sending an enroll request does not confirm enrollment; it becomes effective only after the academy verifies the payment and confirms.') },
      { h: L('কোনো নিশ্চয়তা নয়', 'No guarantees'), p: L('আমাদের কোর্সগুলো দক্ষতা-ভিত্তিক প্রশিক্ষণ। চাকরি, আয়, পরীক্ষার ফলাফল বা ভিসা অনুমোদনের কোনো নিশ্চয়তা দেওয়া হয় না। আমরা আনুষ্ঠানিক সনদ (যেমন HSK, TOPIK, JLPT বা GDS) প্রদানের দাবি করি না।', 'Our courses are skills training. No job, income, exam result or visa approval is guaranteed. We do not claim to award official certifications (such as HSK, TOPIK, JLPT or GDS).') },
      { h: L('ক্লাসে আচরণ ও কনটেন্ট', 'Conduct and content'), p: L('ক্লাসের কনটেন্ট শুধু ব্যক্তিগত শেখার জন্য। অনুমতি ছাড়া রেকর্ড, কপি বা পুনর্বিতরণ করা যাবে না।', 'Class content is for personal learning only and may not be recorded, copied or redistributed without permission.') },
      { h: L('পরিবর্তন', 'Changes'), p: L('একাডেমি প্রয়োজনে এই শর্তাবলি হালনাগাদ করতে পারে।', 'The academy may update these terms when needed.') },
    ],
  },
  refund: {
    title: L('রিফান্ড পলিসি', 'Refund Policy'),
    draft: DRAFT,
    sections: [
      { h: L('রিফান্ডের অনুরোধ', 'Refund requests'), p: L('রিফান্ডের অনুরোধ করতে আপনার নাম, মোবাইল নম্বর, কোর্সের নাম ও Transaction ID সহ WhatsApp হটলাইনে যোগাযোগ করুন।', 'To request a refund, contact the WhatsApp hotline with your name, mobile number, course name and Transaction ID.') },
      { h: L('মূল্যায়ন', 'Review'), p: L('প্রতিটি অনুরোধ আলাদাভাবে পর্যালোচনা করা হয়। ক্লাস শুরুর আগে বা পরে অনুরোধ এবং ব্যবহৃত সেবার ভিত্তিতে সিদ্ধান্ত নেওয়া হতে পারে।', 'Each request is reviewed individually. The decision may depend on whether the request is made before or after classes begin and on the service already used.') },
      { h: L('ভুল বা ডুপ্লিকেট পেমেন্ট', 'Mistaken or duplicate payments'), p: L('ভুল নম্বরে বা একাধিকবার পেমেন্ট করলে দ্রুত যোগাযোগ করুন; যাচাইয়ের পর যথাযথ ব্যবস্থা নেওয়া হবে।', 'If you paid by mistake or more than once, contact us promptly; appropriate action will be taken after verification.') },
      { h: L('প্রক্রিয়াকরণ', 'Processing'), p: L('অনুমোদিত রিফান্ড bKash-এর মাধ্যমে ফেরত দেওয়া হয়। সময়সীমা ও নির্দিষ্ট শর্ত একাডেমি চূড়ান্ত করে জানাবে।', 'Approved refunds are returned via bKash. The academy will finalise and publish exact timelines and conditions.') },
    ],
  },
};
