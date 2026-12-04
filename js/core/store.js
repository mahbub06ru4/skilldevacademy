import { SITE } from '../config.js';
import { storage } from './dom.js';
import { COURSES, getCourse, defaultVariant, unitPrice, variantOf } from './pricing.js';
import { isVariantOpen } from './modes.js';

/* ---------------------------- CART ---------------------------- */
const clampQty = (course, q) => {
  if (course.qtyUnit !== 'month') return 1;
  const n = Math.round(Number(q));
  return Math.min(course.maxQty ?? 24, Math.max(1, Number.isFinite(n) ? n : 1));
};

function sanitizeCart(raw) {
  const seen = new Set();
  const out = [];
  (Array.isArray(raw) ? raw : []).forEach((it) => {
    const course = getCourse(it?.id);
    if (!course || seen.has(course.id)) return; // no unknown / duplicate courses
    seen.add(course.id);
    const valid = course.variants?.some((v) => v.id === it.variant && isVariantOpen(v));
    out.push({
      id: course.id,
      variant: course.variants ? (valid ? it.variant : defaultVariant(course)) : null,
      qty: clampQty(course, it.qty),
    });
  });
  return out;
}

let items = sanitizeCart(storage.get(SITE.storage.cart, []));
const emitCart = () => window.dispatchEvent(new CustomEvent('cartchange'));
const saveCart = () => {
  storage.set(SITE.storage.cart, items);
  emitCart();
};

export const cart = {
  count: () => items.length,
  has: (id) => items.some((i) => i.id === id),
  items: () => items.map((i) => ({ ...i })),

  /** @returns 'added' | 'exists' | 'updated' */
  add(id, variant) {
    const course = getCourse(id);
    if (!course) return 'exists';
    const v = course.variants ? (course.variants.some((x) => x.id === variant && isVariantOpen(x)) ? variant : defaultVariant(course)) : null;
    const existing = items.find((i) => i.id === id);
    if (existing) {
      if (variant && v !== existing.variant) {
        existing.variant = v;
        saveCart();
        return 'updated';
      }
      return 'exists';
    }
    items.push({ id, variant: v, qty: 1 });
    saveCart();
    return 'added';
  },
  remove(id) {
    items = items.filter((i) => i.id !== id);
    saveCart();
  },
  setQty(id, qty) {
    const it = items.find((i) => i.id === id);
    if (!it) return;
    it.qty = clampQty(getCourse(id), qty);
    saveCart();
  },
  setVariant(id, variant) {
    const it = items.find((i) => i.id === id);
    const course = getCourse(id);
    if (!it || !course?.variants?.some((v) => v.id === variant && isVariantOpen(v))) return;
    it.variant = variant;
    saveCart();
  },
  clear() {
    items = [];
    saveCart();
  },

  lines() {
    return items.map((i) => {
      const course = getCourse(i.id);
      const unit = unitPrice(course, i.variant);
      return { course, variant: i.variant, qty: i.qty, unit, subtotal: unit ? unit.amount * i.qty : null };
    });
  },
  totals() {
    const ls = this.lines();
    return {
      total: ls.reduce((s, l) => s + (l.subtotal ?? 0), 0),
      hasUnpriced: ls.some((l) => l.subtotal === null),
      hasFrom: ls.some((l) => l.unit?.from),
      count: ls.length,
    };
  },
};

/* -------------------------- FAVOURITES -------------------------- */
let favs = (() => {
  const raw = storage.get(SITE.storage.favs, []);
  const valid = (Array.isArray(raw) ? raw : []).filter((id) => COURSES.some((c) => c.id === id));
  return [...new Set(valid)];
})();
const saveFavs = () => {
  storage.set(SITE.storage.favs, favs);
  window.dispatchEvent(new CustomEvent('favchange'));
};

export const favourites = {
  count: () => favs.length,
  has: (id) => favs.includes(id),
  ids: () => favs.slice(),
  /** @returns true when now favourite */
  toggle(id) {
    if (!getCourse(id)) return false;
    if (favs.includes(id)) {
      favs = favs.filter((x) => x !== id);
      saveFavs();
      return false;
    }
    favs.push(id);
    saveFavs();
    return true;
  },
  remove(id) {
    favs = favs.filter((x) => x !== id);
    saveFavs();
  },
};

/* Keep several tabs in sync. */
window.addEventListener('storage', (e) => {
  if (e.key === SITE.storage.cart) {
    items = sanitizeCart(storage.get(SITE.storage.cart, []));
    emitCart();
  }
  if (e.key === SITE.storage.favs) {
    const raw = storage.get(SITE.storage.favs, []);
    favs = [...new Set((Array.isArray(raw) ? raw : []).filter((id) => getCourse(id)))];
    window.dispatchEvent(new CustomEvent('favchange'));
  }
});
