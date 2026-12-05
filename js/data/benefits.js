/**
 * "Exclusive Free Student Benefits" copy (Bangla + English).
 * The apps are private, in-house learning apps: no download links, no store links. Access is handed over by the
 * Academy after enrollment — keep it that way (see the `access` / `note` wording below).
 */
import { L } from '../core/i18n.js';

export const BENEFITS = {
  eyebrow: L('এনরোল্ড শিক্ষার্থীদের জন্য', 'For enrolled students'),
  title: L('এক্সক্লুসিভ ফ্রি স্টুডেন্ট বেনিফিট', 'Exclusive Free Student Benefits'),
  text: L(
    'যেকোনো যোগ্য SkillDev Academy কোর্সে এনরোল করলে পাবেন আমাদের নিজস্বভাবে তৈরি দুটি লার্নিং অ্যাপে বিনামূল্যে অ্যাক্সেস।',
    'Enrol in any eligible SkillDev Academy course and get FREE access to two learning apps developed by us.'
  ),
  free: L('এনরোল্ড শিক্ষার্থীদের জন্য ফ্রি', 'FREE for Enrolled Students'),

  apps: [
    {
      id: 'games',
      i: 'brain',
      tone: 'blue',
      name: L('স্পেশাল ব্রেইন ডেভেলপমেন্ট গেমস', 'Special Brain Development Games'),
      tag: L('আমাদের নিজস্ব অ্যাপ', 'Our own app'),
      desc: L('আমাদের নিজস্ব তৈরি ব্রেইন ডেভেলপমেন্ট গেম অ্যাপ — এনরোল্ড শিক্ষার্থীদের জন্য বিশেষ সুবিধা।', 'Our own brain development game app — a special extra for enrolled students.'),
    },
    {
      id: 'ielts',
      i: 'mic',
      tone: 'orange',
      name: L('IELTS ও স্পোকেন ইংলিশ অ্যাপ', 'IELTS & Spoken English App'),
      tag: L('আমাদের নিজস্ব অ্যাপ', 'Our own app'),
      desc: L('আমাদের নিজস্ব অ্যাপ — IELTS প্রস্তুতি ও স্পোকেন ইংলিশ অনুশীলনের জন্য।', 'Our own app for IELTS preparation and spoken English practice.'),
    },
  ],

  access: [
    { i: 'lock', t: L('শুধু এনরোল্ড SkillDev Academy শিক্ষার্থীদের জন্য — সবার জন্য উন্মুক্ত নয়', 'Only for enrolled SkillDev Academy students — not open to the public') },
    { i: 'shield', t: L('এনরোলমেন্টের পর একাডেমি ব্যক্তিগতভাবে অ্যাক্সেস প্রদান করবে', 'Access is provided privately by the Academy after enrollment') },
  ],

  note: L(
    'যোগ্য কোর্স ও অ্যাক্সেসের বিস্তারিত এনরোলমেন্টের সময় একাডেমি নিশ্চিত করবে। অ্যাপগুলোর কোনো পাবলিক ডাউনলোড নেই। IELTS অ্যাপ অনুশীলনের সহায়ক — এটি স্কোরের নিশ্চয়তা দেয় না।',
    'Eligible courses and access details are confirmed by the Academy at enrollment. The apps have no public download. The IELTS app is a practice aid and does not guarantee any score.'
  ),
  cta: L('কোর্স দেখুন ও এনরোল করুন', 'Explore courses & enrol'),
};
