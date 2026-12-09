import { SITE } from '../config.js';
import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes } from '../core/routes.js';
import { waLink, openWhatsApp } from '../core/whatsapp.js';
import { field, validate, liveClear, values, cleanMobile } from '../components/forms.js';
import { pageHero, sectionHead, checkList } from '../components/sections.js';

const L = (bn, en) => ({ bn, en });

const TITLE = L('ক্যারিয়ার — আমাদের সাথে শেখান', 'Careers — teach with us');
const LEAD = L(
  'SkillDev Academy-তে আমরা শুধু পেশাদার ও অভিজ্ঞ ট্রেইনার ও শিক্ষক খুঁজছি।',
  'SkillDev Academy is looking only for professional, experienced trainers and teachers.'
);

const SUBJECTS = [
  { i: 'abacus', t: L('অ্যাবাকাস', 'Abacus'), d: L('মানসিক গণনা, গতি ও একাগ্রতা', 'Mental arithmetic, speed and focus') },
  { i: 'abc', t: L('ফনিক্স', 'Phonics'), d: L('ইংরেজি ধ্বনি, ব্লেন্ডিং ও পড়া', 'English sounds, blending and reading') },
  { i: 'target', t: L('IELTS', 'IELTS'), d: L('Listening, Reading, Writing, Speaking', 'Listening, Reading, Writing, Speaking') },
  { i: 'mic', t: L('স্পোকেন ইংলিশ', 'Spoken English'), d: L('কথোপকথন, উচ্চারণ ও আত্মবিশ্বাস', 'Conversation, pronunciation and confidence') },
  { i: 'languages', t: L('সব বিদেশি ভাষা', 'All foreign languages'), d: L('চাইনিজ, জাপানি, কোরিয়ান, জার্মান, ইতালিয়ান, আরবি ও অন্যান্য', 'Chinese, Japanese, Korean, German, Italian, Arabic and more') },
  { i: 'sparkles', t: L('অন্যান্য স্কিল', 'Other skills'), d: L('প্রোগ্রামিং, সফটওয়্যার, ভিসা প্রসেস, এয়ার টিকেটিং ও আরও যেকোনো বিষয়', 'Programming, software, visa process, air ticketing and any other subject') },
];

const FORMATS = [
  { i: 'video', t: L('অনলাইন', 'Online'), d: L('লাইভ ক্লাস, স্ক্রিন শেয়ার ও ডিজিটাল উপকরণে দক্ষ', 'Confident with live classes, screen sharing and digital material') },
  { i: 'building', t: L('অফলাইন', 'Offline'), d: L('সামনাসামনি ক্লাসরুম শেখানোর অভিজ্ঞতা', 'Experience teaching face-to-face in a classroom') },
  { i: 'layers', t: L('হাইব্রিড', 'Hybrid'), d: L('অনলাইন ও অফলাইন মিলিয়ে ক্লাস চালাতে সক্ষম', 'Able to run classes that mix online and offline') },
];

const WANT = [
  L('শিক্ষক বা ট্রেইনার হিসেবে প্রমাণযোগ্য পেশাদার অভিজ্ঞতা। এই পোস্ট নতুন বা অভিজ্ঞতাহীনদের জন্য নয়।', 'Proven professional experience as a teacher or trainer. This post is not for beginners or people without teaching experience.'),
  L('যে বিষয় শেখাবেন তাতে গভীর দক্ষতা (প্রযোজ্য হলে সার্টিফিকেট বা ফলাফল)।', 'Deep command of the subject you will teach (certificates or results where they apply).'),
  L('পরিষ্কার যোগাযোগ, ধৈর্য এবং শিশু বা প্রাপ্তবয়স্ক, যাদের শেখাবেন তাদের সাথে ভালো আচরণ।', 'Clear communication, patience and a good manner with the learners you teach, children or adults.'),
  L('অনলাইন, অফলাইন বা হাইব্রিড, যেকোনো ফরম্যাটে শেখানোর সামর্থ্য এবং আগ্রহ।', 'Ability and interest to teach in any format: online, offline or hybrid.'),
  L('নিয়মিত ক্লাস, শিক্ষার্থীর অগ্রগতি রিপোর্ট ও সময়ানুবর্তিতা মেনে চলার মানসিকতা।', 'Willingness to keep regular classes, report learner progress and be punctual.'),
  L('অনলাইন ক্লাসের জন্য নিজস্ব ডিভাইস ও স্থিতিশীল ইন্টারনেট।', 'Your own device and a stable internet connection for online classes.'),
];

const STEPS = [
  L('নিচের ফর্ম পূরণ করুন। এটি WhatsApp-এ আপনার তথ্যসহ একটি বার্তা খুলবে।', 'Fill in the form below. It opens a WhatsApp message with your details.'),
  L('একই চ্যাটে আপনার সিভি (CV), সার্টিফিকেট ও অভিজ্ঞতার প্রমাণ পাঠান।', 'Send your CV, certificates and proof of experience in the same chat.'),
  L('আমরা আবেদন দেখব এবং বাছাই করা প্রার্থীদের সাথে যোগাযোগ করব। শর্ত ও পারিশ্রমিক বাছাই করা প্রার্থীদের সাথে আলোচনা হবে।', 'We review applications and contact shortlisted candidates. Terms and pay are discussed with shortlisted candidates.'),
];

export const meta = () => ({
  title: TITLE,
  description: L(
    'SkillDev Academy-তে ক্যারিয়ার: অ্যাবাকাস, ফনিক্স, IELTS, স্পোকেন ইংলিশ ও সব বিদেশি ভাষার জন্য পেশাদার ও অভিজ্ঞ ট্রেইনার ও শিক্ষক নিয়োগ। অনলাইন, অফলাইন ও হাইব্রিড।',
    'Careers at SkillDev Academy: hiring professional, experienced trainers and teachers for abacus, phonics, IELTS, spoken English and all foreign languages. Online, offline and hybrid.'
  ),
});

export function render() {
  return `
  ${pageHero({ title: TITLE, lead: LEAD, crumbs: [{ label: t('nav_careers') }] })}

  <section class="section section--flush"><div class="container">
    <div class="notice notice--info reveal" role="note">${icon('briefcase', 22)}
      <div><strong>${esc(tr(L('নিয়োগ বিজ্ঞপ্তি: ট্রেইনার / শিক্ষক', 'We are hiring: trainers / teachers')))}</strong>
      <p>${esc(tr(L(
        'আমরা শুধু পেশাদার ও অভিজ্ঞ ট্রেইনার ও শিক্ষক খুঁজছি, যাঁরা অনলাইন, অফলাইন বা হাইব্রিড, যেকোনো ফরম্যাটে শেখাতে সক্ষম এবং আগ্রহী। অ্যাবাকাস, ফনিক্স, IELTS, স্পোকেন ইংলিশ ও সব ভাষাসহ আমাদের সব বিষয়ের জন্য আবেদন করা যাবে।',
        'We are looking only for professional, experienced trainers and teachers who are capable of, and interested in, teaching in any format: online, offline or hybrid. You can apply for any subject we teach, from abacus, phonics, IELTS and spoken English to all languages.'
      )))}</p></div></div>
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead({ eyebrow: L('বিষয়', 'Subjects'), title: L('কোন বিষয়ে শেখাতে পারবেন', 'What you can teach'), text: L('নিজের দক্ষতার এক বা একাধিক বিষয়ে আবেদন করুন।', 'Apply for one or more subjects in your area of expertise.') })}
    <div class="grid grid--3">${SUBJECTS.map((s, i) => `<div class="why-card reveal" style="--d:${(i % 3) * 70}ms"><span class="why-card__icon">${icon(s.i, 24)}</span><h3>${esc(tr(s.t))}</h3><p>${esc(tr(s.d))}</p></div>`).join('')}</div>
  </div></section>

  <section class="section section--tint"><div class="container">
    ${sectionHead({ eyebrow: L('ফরম্যাট', 'Format'), title: L('অনলাইন, অফলাইন ও হাইব্রিড', 'Online, offline and hybrid'), text: L('যেকোনো এক বা একাধিক ফরম্যাটে শেখানোর সামর্থ্য আমাদের কাছে গুরুত্বপূর্ণ।', 'Being able to teach in one or more of these formats matters to us.') })}
    <div class="grid grid--3">${FORMATS.map((s, i) => `<div class="why-card reveal" style="--d:${i * 70}ms"><span class="why-card__icon">${icon(s.i, 24)}</span><h3>${esc(tr(s.t))}</h3><p>${esc(tr(s.d))}</p></div>`).join('')}</div>
    <p class="muted-note reveal">${icon('info', 16)} ${esc(tr(L('বর্তমানে আমাদের ক্লাস অনলাইনে চলছে। অফলাইন ও হাইব্রিড ক্লাস চালু হলে অভিজ্ঞ প্রার্থীদের আগে বিবেচনা করা হবে।', 'Our classes currently run online. When offline and hybrid classes open, experienced candidates who can teach in those formats will be considered first.')))}</p>
  </div></section>

  <section class="section"><div class="container two-col two-col--center">
    <div class="reveal"><span class="eyebrow">${esc(tr(L('যোগ্যতা', 'Who we want')))}</span><h2>${esc(tr(L('আমরা যাঁদের খুঁজছি', 'Who we are looking for')))}</h2>${checkList(WANT)}</div>
    <div class="note-card reveal">${icon('award', 26)}<h3>${esc(tr(L('কীভাবে আবেদন করবেন', 'How to apply')))}</h3>
      <ol class="steps">${STEPS.map((s) => `<li class="step"><span>${esc(tr(s))}</span></li>`).join('')}</ol></div>
  </div></section>

  <section class="section section--tint" id="apply"><div class="container two-col two-col--form">
    <div class="reveal"><span class="eyebrow">${esc(tr(L('আবেদন', 'Apply')))}</span><h2>${esc(tr(L('এখনই আবেদন করুন', 'Apply now')))}</h2>
      <p>${esc(tr(L('আবেদনের তথ্য কোনো সার্ভারে জমা হয় না। ফর্ম পূরণ করলে সেটি WhatsApp-এ আমাদের কাছে পাঠানোর জন্য প্রস্তুত বার্তা হিসেবে খোলে।', 'Nothing is stored on a server. The form opens a ready-made WhatsApp message to us with your details.')))}</p>
      <a class="wa-card" href="${waLink(tr(L('আসসালামু আলাইকুম, আমি SkillDev Academy-তে ট্রেইনার/শিক্ষক পদে আবেদন করতে আগ্রহী।', 'Hello, I am interested in applying as a trainer/teacher at SkillDev Academy.')))}" target="_blank" rel="noopener noreferrer">
        <span class="wa-card__icon">${icon('whatsapp', 30)}</span><span><strong>${esc(tr(L('সরাসরি WhatsApp-এ যোগাযোগ', 'Message us on WhatsApp')))}</strong><span dir="ltr">${esc(SITE.whatsappDisplay)}</span></span>${icon('arrow-right', 22)}</a>
    </div>
    <div class="form-card reveal">
      <h2>${esc(tr(L('আবেদন ফর্ম', 'Application form')))}</h2>
      <form id="career-form" novalidate>
        ${field('name', t('f_name'), 'text', { required: true, autocomplete: 'name' })}
        ${field('mobile', t('f_mobile'), 'tel', { required: true, autocomplete: 'tel', placeholder: '01XXXXXXXXX', dir: 'ltr' })}
        ${field('subjects', tr(L('কোন বিষয়(গুলো)তে শেখাতে চান', 'Subject(s) you can teach')), 'text', { required: true, placeholder: tr(L('যেমন: IELTS, স্পোকেন ইংলিশ, জাপানি', 'e.g. IELTS, Spoken English, Japanese')) })}
        ${field('experience', tr(L('শেখানোর অভিজ্ঞতা (কত বছর, কোথায়)', 'Teaching experience (years and where)')), 'textarea', { required: true, rows: 3 })}
        ${field('mode', tr(L('যে ফরম্যাটে শেখাতে পারেন', 'Formats you can teach in')), 'select', { required: true, options: [
          { v: '', l: t('f_select') }, { v: 'Online', l: tr(L('শুধু অনলাইন', 'Online only')) }, { v: 'Offline', l: tr(L('শুধু অফলাইন', 'Offline only')) },
          { v: 'Hybrid', l: tr(L('হাইব্রিড', 'Hybrid')) }, { v: 'Online, Offline and Hybrid', l: tr(L('অনলাইন, অফলাইন ও হাইব্রিড সবই', 'Online, offline and hybrid (all)')) } ] })}
        ${field('qualification', tr(L('শিক্ষাগত যোগ্যতা ও সার্টিফিকেট', 'Qualifications and certificates')), 'text', { optional: true })}
        ${field('message', tr(L('আপনার সম্পর্কে সংক্ষেপে', 'A short note about you')), 'textarea', { optional: true, rows: 3 })}
        <button class="btn btn--wa btn--block btn--lg" type="submit">${icon('whatsapp', 20)} ${esc(tr(L('WhatsApp-এ আবেদন পাঠান', 'Send application on WhatsApp')))}</button>
        <p class="field__hint">${esc(tr(L('WhatsApp খুললে সিভি ও সার্টিফিকেট একই চ্যাটে সংযুক্ত করুন।', 'When WhatsApp opens, attach your CV and certificates in the same chat.')))}</p>
      </form>
      <div class="sent" id="career-sent" hidden>${icon('circle-check', 28)}<p>${esc(tr(L('ধন্যবাদ! WhatsApp-এ বার্তাটি পাঠিয়ে দিন এবং সিভি সংযুক্ত করুন।', 'Thank you! Send the message in WhatsApp and attach your CV.')))}</p></div>
    </div>
  </div></section>

  <section class="section section--flush"><div class="container"><p class="muted-note">${icon('info', 16)} ${esc(tr(L('সাধারণ প্রশ্নের জন্য ', 'For general questions, use the ')))}<a href="${routes.contact}">${esc(t('nav_contact'))}</a>.</p></div></section>`;
}

export function mount(root) {
  const form = root.querySelector('#career-form');
  liveClear(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const v = values(form);
    const lines = [
      'SkillDev Academy: Trainer / Teacher application',
      `Name: ${v.name.trim()}`,
      `Mobile: ${cleanMobile(v.mobile)}`,
      `Subject(s): ${v.subjects.trim()}`,
      `Experience: ${v.experience.trim()}`,
      `Formats: ${v.mode}`,
      v.qualification?.trim() ? `Qualifications: ${v.qualification.trim()}` : '',
      v.message?.trim() ? `Note: ${v.message.trim()}` : '',
      'I will attach my CV and certificates in this chat.',
    ].filter(Boolean);
    openWhatsApp(lines.join('\n'));
    root.querySelector('#career-sent').hidden = false;
  });
}
