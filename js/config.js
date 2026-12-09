/**
 * Central site configuration. Edit values here — nothing else needs to change.
 * (Social links left empty are simply not rendered, so no dead buttons appear.)
 */
export const SITE = {
  name: 'SkillDev Academy',
  domain: 'https://skilldev.org',
  founder: 'Mahbub Mahi',
  // Set to e.g. 'assets/images/founder/mahbub-mahi.jpg' after adding the portrait file; '' shows the "MM" monogram.
  founderPhoto: '',

  whatsappNumber: '8801818120900', // international format, digits only (wa.me)
  whatsappDisplay: '+880 1818-120900',

  bkashNumber: '01719023054',
  bkashQr: 'assets/payment/bkash-qr.png',

  currency: '৳',
  facebookGroup: 'https://web.facebook.com/groups/skilldevtrainingandforum',
  facebookPage: 'https://web.facebook.com/skilldevacademybd',

  /**
   * Course delivery modes. Everything is built for Online / Offline / Hybrid from day one,
   * but only the modes set to true here can be selected and ordered.
   * To open offline or hybrid classes later, flip the flag — no other code changes needed.
   */
  modes: { online: true, offline: false, hybrid: false },

  office: {
    bn: 'বাসা ৪৪/৪৬, ফ্ল্যাট ৭বি, রোড ২০সি, সেক্টর ০৪, উত্তরা মডেল টাউন, ঢাকা ১২৩০',
    en: 'House 44/46, Flat 7B, Road 20C, Sector 04, Uttara Model Town, Dhaka 1230',
  },

  social: {
    whatsapp: true,
    facebook: '', // e.g. 'https://facebook.com/yourpage'
    youtube: '',
    linkedin: '',
  },

  storage: {
    lang: 'sd_lang',
    cart: 'sd_cart_v1',
    favs: 'sd_favs_v1',
  },
};

/** Relative path prefix to the site root ('' on index.html, '../' on /pages/*). */
export const ROOT = document.body?.dataset.root ?? '';
export const url = (path) => ROOT + path;
