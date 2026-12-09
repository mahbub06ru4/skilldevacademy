#!/usr/bin/env node
/**
 * Generates the static HTML shells (index.html, 404.html, pages/*.html), sitemap.xml, robots.txt,
 * manifest.webmanifest, CNAME and .nojekyll.  Run:  node tools/build-pages.mjs
 *
 * This is a dev-time convenience only — the deployed site needs NO build step; the generated files
 * are committed. Page content itself is rendered by js/pages/*.js.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSES } from '../js/data/courses.js';

const ROOT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOMAIN = 'https://skilldev.org';
const NAME = 'SkillDev Academy';

const PAGES = [
  { file: 'index.html', page: 'home', title: 'SkillDev Academy — দক্ষতা দিয়ে গড়ুন ভবিষ্যৎ', desc: 'অ্যাবাকাস, ফনিক্স, ভাষা, ভিসা প্রসেস, এয়ার টিকেটিং, প্রোগ্রামিং ও সফটওয়্যার ডেভেলপমেন্টের অনলাইন প্রশিক্ষণ। ফ্রি ইন্ট্রোডাক্টরি ক্লাসের সুযোগ।', priority: '1.0' },
  { file: 'pages/about.html', page: 'about', title: 'SkillDev Academy সম্পর্কে', desc: 'SkillDev Academy একটি স্কিল ট্রেনিং একাডেমি — আমাদের লক্ষ্য, শেখানোর পদ্ধতি ও কোর্সসমূহ সম্পর্কে জানুন।', priority: '0.7' },
  { file: 'pages/founder.html', page: 'founder', title: 'ফাউন্ডার প্রোফাইল — ইঞ্জি. মাহবুব মাহি', desc: 'ইঞ্জি. মাহবুব মাহি — প্রফেশনাল সফটওয়্যার ইঞ্জিনিয়ার, ট্রেইনার ও SkillDev Academy-র ফাউন্ডার।', priority: '0.7' },
  { file: 'pages/courses.html', page: 'courses', title: 'সব কোর্স', desc: 'অ্যাবাকাস, ফনিক্স, ভাষা, ভিসা প্রসেস, এয়ার টিকেটিং, স্কুল প্রোগ্রামিং ও সফটওয়্যার ডেভেলপমেন্ট — সব কোর্স।', priority: '0.9' },
  { file: 'pages/course.html', page: 'course', title: 'কোর্সের বিস্তারিত', desc: 'SkillDev Academy কোর্সের বিস্তারিত — কারিকুলাম, ফি, সময়কাল ও ভর্তির তথ্য।', priority: '0.8', noSitemap: true },
  { file: 'pages/abacus-simulator.html', page: 'abacus-simulator', title: 'অ্যাবাকাস সিমুলেটর', desc: 'বিনামূল্যে ইন্টারেক্টিভ সোরোবান অ্যাবাকাস সিমুলেটর: গাইডেড শেখা, সংখ্যা চেনা, যোগ-বিয়োগ অনুশীলন, র‍্যান্ডম প্রশ্ন ও স্কোর।', priority: '0.8', extraCss: ['css/abacus.css'] },
  { file: 'pages/free-class.html', page: 'free-class', title: 'ফ্রি ইন্ট্রোডাক্টরি ক্লাস', desc: 'নির্বাচিত কোর্সে ফ্রি ইন্ট্রোডাক্টরি ক্লাস বুক করুন — ফর্ম পূরণ করে বা WhatsApp-এ যোগাযোগ করে।', priority: '0.8' },
  { file: 'pages/cart.html', page: 'cart', title: 'আপনার কার্ট', desc: 'নির্বাচিত কোর্সগুলো দেখুন ও চেকআউটে যান।', priority: '0.3', noindex: true },
  { file: 'pages/favourites.html', page: 'favourites', title: 'প্রিয় কোর্সসমূহ', desc: 'আপনার সংরক্ষিত প্রিয় কোর্সের তালিকা।', priority: '0.3', noindex: true },
  { file: 'pages/checkout.html', page: 'checkout', title: 'চেকআউট — ম্যানুয়াল bKash পেমেন্ট', desc: 'bKash-এ পেমেন্ট করে WhatsApp-এর মাধ্যমে Enroll Request পাঠান।', priority: '0.3', noindex: true },
  { file: 'pages/contact.html', page: 'contact', title: 'যোগাযোগ করুন', desc: 'SkillDev Academy-এর সাথে যোগাযোগ করুন — WhatsApp হটলাইন +880 1818-120900, উত্তরা, ঢাকা।', priority: '0.7' },
  { file: 'pages/careers.html', page: 'careers', title: 'ক্যারিয়ার — ট্রেইনার ও শিক্ষক নিয়োগ', desc: 'SkillDev Academy-তে পেশাদার ও অভিজ্ঞ ট্রেইনার ও শিক্ষক নিয়োগ: অ্যাবাকাস, ফনিক্স, IELTS, স্পোকেন ইংলিশ ও সব ভাষা। অনলাইন, অফলাইন ও হাইব্রিড।', priority: '0.6' },
  { file: 'pages/privacy.html', page: 'privacy', title: 'প্রাইভেসি পলিসি', desc: 'SkillDev Academy প্রাইভেসি পলিসি।', priority: '0.2' },
  { file: 'pages/terms.html', page: 'terms', title: 'শর্তাবলি', desc: 'SkillDev Academy শর্তাবলি।', priority: '0.2' },
  { file: 'pages/refund.html', page: 'refund', title: 'রিফান্ড পলিসি', desc: 'SkillDev Academy রিফান্ড পলিসি।', priority: '0.2' },
  { file: '404.html', page: '404', title: 'পেজটি পাওয়া যায়নি', desc: 'পেজটি পাওয়া যায়নি।', noindex: true, is404: true },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function html(p) {
  const root = p.file.startsWith('pages/') ? '../' : '';
  const title = p.page === 'home' ? p.title : `${p.title} | ${NAME}`;
  const canonical = p.is404 ? '' : p.page === 'home' ? `${DOMAIN}/` : `${DOMAIN}/${p.file}`;
  // 404.html is served from ANY missing URL, so relative paths must be anchored with <base>.
  // Custom domain → "/"; GitHub project page (user.github.io/repo/) → "/repo/".
  const base = p.is404
    ? `<script>(function(){var h=location.hostname,s=location.pathname.split('/')[1];document.write('<base href="'+(/\\.github\\.io$/.test(h)&&s?'/'+s+'/':'/')+'">');})();</script>\n`
    : '';
  const r = p.is404 ? '' : root;
  return `<!doctype html>
<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${base}<title>${esc(title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="#155EEF">
${p.noindex ? '<meta name="robots" content="noindex, follow">\n' : ''}${canonical ? `<link rel="canonical" href="${canonical}">\n` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.desc)}">
${canonical ? `<meta property="og:url" content="${canonical}">\n` : ''}<meta property="og:image" content="${DOMAIN}/assets/logo/og-image.jpg">
<meta property="og:locale" content="bn_BD">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${DOMAIN}/assets/logo/og-image.jpg">
<link rel="icon" href="${r}assets/logo/favicon.ico?v=2" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="${r}assets/logo/icon-32.png?v=2">
<link rel="apple-touch-icon" href="${r}assets/logo/icon-180.png">
<link rel="manifest" href="${r}manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Bengali:wght@400;600&family=Poppins:wght@600;700;800&display=swap">
<link rel="stylesheet" href="${r}css/tokens.css">
<link rel="stylesheet" href="${r}css/base.css">
<link rel="stylesheet" href="${r}css/components.css">
<link rel="stylesheet" href="${r}css/pages.css">
${(p.extraCss ?? []).map((f) => `<link rel="stylesheet" href="${r}${f}">\n`).join('')}<noscript><style>body{opacity:1}</style></noscript>
<script>document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){document.body.classList.add('is-ready')},2500)})</script>
<script type="module" src="${r}js/main.js"></script>
</head>
<body data-page="${p.page}" data-root="${r}">
<a class="skip-link" href="#main" data-i18n="skip">মূল কন্টেন্টে যান</a>
<div id="announce" class="announce"></div>
<div id="site-header"></div>
<main id="main" tabindex="-1">
  <div id="app">
    <noscript><div class="container section"><p>এই ওয়েবসাইট চালাতে JavaScript প্রয়োজন। / This website requires JavaScript.</p><p>${esc(p.desc)}</p></div></noscript>
  </div>
</main>
<div id="site-footer"></div>
</body>
</html>
`;
}

const write = (rel, content) => {
  const full = join(ROOT_DIR, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
  console.log('wrote', rel);
};

PAGES.forEach((p) => write(p.file, html(p)));

/* sitemap: static pages + every course detail URL */
const urls = [
  ...PAGES.filter((p) => !p.noindex && !p.noSitemap).map((p) => ({ loc: p.page === 'home' ? `${DOMAIN}/` : `${DOMAIN}/${p.file}`, pr: p.priority })),
  ...COURSES.map((c) => ({ loc: `${DOMAIN}/pages/course.html?id=${c.id}`, pr: '0.8' })),
];
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc.replace(/&/g, '&amp;')}</loc><priority>${u.pr}</priority></url>`)
    .join('\n')}\n</urlset>\n`
);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /pages/cart.html\nDisallow: /pages/checkout.html\nDisallow: /pages/favourites.html\n\nSitemap: ${DOMAIN}/sitemap.xml\n`);
write(
  'manifest.webmanifest',
  JSON.stringify(
    {
      name: NAME,
      short_name: 'SkillDev',
      start_url: './',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#155EEF',
      icons: [
        { src: 'assets/logo/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
        { src: 'assets/logo/icon-512.png?v=2', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2
  ) + '\n'
);
write('CNAME', 'skilldev.org\n');
write('.nojekyll', '');
