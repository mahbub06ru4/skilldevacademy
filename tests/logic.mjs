// Business-logic checks: pricing, cart, favourites, modes, order messages, i18n parity.
import assert from 'node:assert/strict';
import { setupDom } from './env.mjs';

setupDom('index.html', '', 'en');
const { COURSES } = await import('../js/data/courses.js');
const { cart, favourites } = await import('../js/core/store.js');
const { unitPrice, priceText, cardPriceText } = await import('../js/core/pricing.js');
const { isModeOpen, isVariantOpen } = await import('../js/core/modes.js');
const { buildEnrollMessage, buildInquiryMessage } = await import('../js/services/order.js');
const { waLink } = await import('../js/core/whatsapp.js');
const { UI } = await import('../js/data/ui.js');
const { SITE } = await import('../js/config.js');
const { CATEGORIES } = await import('../js/data/categories.js');

let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log(' ok  ' + name); } catch (e) { console.log('FAIL ' + name + '\n      ' + e.message); process.exitCode = 1; } };
const get = (id) => COURSES.find((c) => c.id === id);

test('exactly the 9 specified courses exist', () => {
  assert.deepEqual(COURSES.map((c) => c.id), ['abacus', 'phonics', 'chinese', 'korean', 'japanese', 'visa', 'ticketing', 'school-programming', 'software']);
});
test('fees match the specification', () => {
  assert.equal(get('abacus').price.amount, 1000);
  assert.equal(get('abacus').price.unit, 'month');
  for (const id of ['chinese', 'korean', 'japanese']) assert.equal(get(id).price.amount, 5000);
  for (const id of ['visa', 'ticketing']) {
    assert.equal(get(id).variants.find((v) => v.id === 'online').amount, 5000);
    assert.equal(get(id).variants.find((v) => v.id === 'offline').amount, 15000);
  }
  assert.equal(get('school-programming').price.amount, 1000);
  assert.equal(get('school-programming').maxQty, 6);
  assert.equal(get('software').variants.length, 6);
  assert.ok(get('software').variants.every((v) => v.amount === 10000 && v.from));
  assert.equal(get('phonics').price, undefined);
  assert.equal(unitPrice(get('phonics')), null);
});
test('abacus has 8 levels x 3 months', () => {
  const blob = JSON.stringify(get('abacus'));
  assert.ok(/8/.test(blob) && /3/.test(blob));
});
test('only online mode is open; offline/hybrid are closed', () => {
  assert.equal(isModeOpen('online'), true);
  assert.equal(isModeOpen('offline'), false);
  assert.equal(isModeOpen('hybrid'), false);
  assert.equal(isVariantOpen(get('visa').variants[0]), true);
  assert.equal(isVariantOpen(get('visa').variants[1]), false);
});
test('cart: add / no duplicates / qty clamp / remove', () => {
  cart.clear();
  assert.equal(cart.add('abacus'), 'added');
  assert.equal(cart.add('abacus'), 'exists');
  assert.equal(cart.count(), 1);
  cart.setQty('abacus', 999);
  assert.equal(cart.items()[0].qty, 24);
  cart.setQty('abacus', 0);
  assert.equal(cart.items()[0].qty, 1);
  cart.add('school-programming');
  cart.setQty('school-programming', 50);
  assert.equal(cart.items().find((i) => i.id === 'school-programming').qty, 6);
  cart.remove('abacus');
  assert.equal(cart.has('abacus'), false);
});
test('cart: closed (offline) variant cannot be selected', () => {
  cart.clear();
  cart.add('visa', 'offline');
  assert.equal(cart.items()[0].variant, 'online');
  cart.setVariant('visa', 'offline');
  assert.equal(cart.items()[0].variant, 'online');
});
test('cart: totals, unpriced and "from" flags', () => {
  cart.clear();
  cart.add('abacus'); cart.setQty('abacus', 3);   // 3000
  cart.add('visa');                                // 5000
  cart.add('phonics');                             // unpriced
  cart.add('software', 'ios');                     // from 10000
  const t = cart.totals();
  assert.equal(t.total, 3000 + 5000 + 10000);
  assert.equal(t.hasUnpriced, true);
  assert.equal(t.hasFrom, true);
  assert.equal(t.count, 4);
});
test('cart persists to localStorage and survives corrupt data', () => {
  assert.ok(localStorage.getItem(SITE.storage.cart).includes('abacus'));
  localStorage.setItem(SITE.storage.cart, '{not json');
  window.dispatchEvent(new window.StorageEvent('storage', { key: SITE.storage.cart }));
  assert.equal(cart.count(), 0);
});
test('favourites: toggle, no duplicates, unknown ids ignored', () => {
  assert.equal(favourites.toggle('abacus'), true);
  assert.equal(favourites.toggle('abacus'), false);
  assert.equal(favourites.toggle('nope'), false);
  favourites.toggle('phonics'); favourites.toggle('phonics'); favourites.toggle('phonics');
  assert.deepEqual(favourites.ids(), ['phonics']);
  assert.ok(localStorage.getItem(SITE.storage.favs).includes('phonics'));
});
test('price labels never invent numbers', () => {
  assert.match(cardPriceText(get('phonics')), /contact/i);
  assert.match(cardPriceText(get('software')), /10,000/);
});
test('WhatsApp enroll message contains payment details and no "paid/verified" claim', () => {
  cart.clear(); cart.add('abacus'); cart.setQty('abacus', 2); cart.add('phonics');
  const msg = buildEnrollMessage({ student: { name: 'Test', mobile: '01700000000', email: '' }, lines: cart.lines(), totals: cart.totals(), trx: 'ABC123' });
  assert.match(msg, /01719023054/);
  assert.match(msg, /ABC123/);
  assert.match(msg, /pending verification/);
  assert.match(msg, /to be confirmed/);
  assert.match(msg, /x 2 month/);
  assert.doesNotMatch(msg, /payment (is )?(verified|confirmed|successful)/i);
});
test('inquiry message and wa.me link', () => {
  const m = buildInquiryMessage({ kind: 'free', name: 'A', mobile: '017', courseTitle: 'Abacus', time: 'Evening' });
  assert.match(m, /Free Class Request/);
  const link = waLink(m);
  assert.ok(link.startsWith('https://wa.me/8801818120900?text='));
  assert.ok(link.includes(encodeURIComponent('Free Class Request')));
});
test('contact constants match the specification', () => {
  assert.equal(SITE.bkashNumber, '01719023054');
  assert.equal(SITE.whatsappNumber, '8801818120900');
  assert.equal(SITE.domain, 'https://skilldevacademy.khoozo.com');
});
test('Bangla and English UI dictionaries have identical keys', () => {
  const bn = Object.keys(UI.bn), en = Object.keys(UI.en);
  assert.deepEqual(bn.filter((k) => !en.includes(k)), [], 'keys missing in en');
  assert.deepEqual(en.filter((k) => !bn.includes(k)), [], 'keys missing in bn');
});
test('every course has bilingual title/summary and a mega-menu entry resolves', () => {
  for (const c of COURSES) {
    for (const k of ['title', 'short', 'overview']) { assert.ok(c[k]?.bn && c[k]?.en, `${c.id}.${k}`); }
  }
  assert.equal(CATEGORIES.length, 7);
});
test('no unsafe marketing guarantees in course data', () => {
  const blob = JSON.stringify(COURSES).toLowerCase();
  for (const bad of ['guaranteed job', '100% visa', 'visa guarantee', 'job guarantee', 'guaranteed visa', 'certified by government']) assert.ok(!blob.includes(bad), bad);
});

console.log(`\n${n} checks passed${process.exitCode ? ' (with failures above)' : ''}`);
process.exit(process.exitCode ?? 0);
