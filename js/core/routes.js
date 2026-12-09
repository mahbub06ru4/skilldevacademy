import { ROOT, url } from '../config.js';

/** All internal links are built here so they work from / and /pages/ (and on any GitHub Pages base path). */
export const routes = {
  home: ROOT || './',
  about: url('pages/about.html'),
  founder: url('pages/founder.html'),
  courses: url('pages/courses.html'),
  free: url('pages/free-class.html'),
  cart: url('pages/cart.html'),
  favourites: url('pages/favourites.html'),
  checkout: url('pages/checkout.html'),
  contact: url('pages/contact.html'),
  careers: url('pages/careers.html'),
  privacy: url('pages/privacy.html'),
  terms: url('pages/terms.html'),
  refund: url('pages/refund.html'),
  abacusSim: url('pages/abacus-simulator.html'),
};

export const courseUrl = (id, extra = '') => url(`pages/course.html?id=${encodeURIComponent(id)}${extra}`);
export const coursesUrl = (cat) => url(`pages/courses.html${cat ? `?cat=${encodeURIComponent(cat)}` : ''}`);
export const freeUrl = (id) => url(`pages/free-class.html${id ? `?course=${encodeURIComponent(id)}` : ''}`);
export const contactUrl = (id) => url(`pages/contact.html${id ? `?course=${encodeURIComponent(id)}` : ''}`);
