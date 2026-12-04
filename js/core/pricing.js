import { COURSES, getCourse } from '../data/courses.js';
import { t, tr, money, getLang } from './i18n.js';
import { isVariantOpen } from './modes.js';

export { COURSES, getCourse };

/** First option that can actually be ordered today (e.g. Online while offline classes are not open). */
export const defaultVariant = (course) =>
  (course.variants?.find(isVariantOpen) ?? course.variants?.[0])?.id ?? null;

export const variantOf = (course, vid) =>
  course.variants?.find((v) => v.id === vid) ?? course.variants?.[0] ?? null;

/** → { amount, unit, from } or null when the fee is "contact for details". */
export function unitPrice(course, vid) {
  if (course.variants?.length) {
    const v = variantOf(course, vid);
    return v ? { amount: v.amount, unit: v.unit, from: !!v.from } : null;
  }
  if (course.price) return { amount: course.price.amount, unit: course.price.unit, from: false };
  return null;
}

const unitText = (unit) => {
  if (unit === 'month') return t('per_month');
  if (unit === 'course') return t('per_course');
  return '';
};

/** Human readable price for one price object. */
export function formatPrice(p) {
  if (!p) return t('contact_price');
  let main = money(p.amount);
  if (p.from) main = getLang() === 'bn' ? `${main} ${t('from')}` : `${t('from')} ${main}`;
  const u = unitText(p.unit);
  return u ? `${main} / ${u}` : main;
}

export const priceText = (course, vid) => formatPrice(unitPrice(course, vid));

/** Price text for cards: shows every variant when they differ (e.g. Online / Offline). */
export function cardPriceText(course) {
  const vs = course.variants;
  if (vs?.length && new Set(vs.map((v) => v.amount)).size > 1) {
    return vs.map((v) => `${tr(v.label)} ${money(v.amount)}`).join(' · ');
  }
  return priceText(course);
}

export const courseCartLabel = (course, vid) => {
  const v = course.variants ? variantOf(course, vid) : null;
  return v ? `${tr(course.title)} — ${tr(v.label)}` : tr(course.title);
};
