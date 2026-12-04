/**
 * Order service — the ONLY place that knows how an enroll request leaves the browser.
 *
 * Today: a WhatsApp message (static hosting, manual bKash verification, no central database).
 * Later: swap `gateway` for an HTTP adapter (e.g. POST /api/orders on a Laravel backend) that returns
 *        an order id + payment-session URL. The checkout page only calls `submitOrder()`.
 */
import { SITE } from '../config.js';
import { money } from '../core/i18n.js';
import { openWhatsApp } from '../core/whatsapp.js';

const enName = (c) => c.title.en;
const variantName = (course, vid) => course.variants?.find((v) => v.id === vid)?.label.en;

/** Pure function → easy to unit-test. */
export function buildEnrollMessage({ student, lines, totals, trx }) {
  const rows = lines.map((l, i) => {
    const name = enName(l.course) + (l.course.variants ? ` (${variantName(l.course, l.variant)})` : '');
    let fee;
    if (!l.unit) fee = 'Fee: to be confirmed';
    else if (l.course.qtyUnit === 'month')
      fee = `${money(l.unit.amount)} x ${l.qty} month(s) = ${money(l.subtotal)}`;
    else fee = `${l.unit.from ? 'from ' : ''}${money(l.unit.amount)}`;
    return `${i + 1}. ${name} - ${fee}`;
  });

  const parts = [
    '*SkillDev Academy - Enroll Request*',
    '(Manual bKash payment - pending verification)',
    '',
    '*Student*',
    `Name: ${student.name}`,
    `Mobile: ${student.mobile}`,
    `Email: ${student.email || '-'}`,
    '',
    '*Courses*',
    ...rows,
    '',
    `*Total (priced items):* ${money(totals.total)}`,
  ];
  if (totals.hasUnpriced) parts.push('Note: some courses have fees to be confirmed.');
  if (totals.hasFrom) parts.push('Note: "from" fees are minimum; final fee to be confirmed.');
  parts.push(
    '',
    '*Payment*',
    `Method: bKash Send Money to ${SITE.bkashNumber}`,
    `Transaction ID: ${trx}`,
    '',
    'Please verify my payment and confirm my enrollment. Thank you.'
  );
  return parts.join('\n');
}

/** Free-class / inquiry message. */
export function buildInquiryMessage({ kind, name, mobile, courseTitle, time, message }) {
  const head = kind === 'free' ? '*Free Class Request*' : kind === 'inquiry' ? '*Course Inquiry*' : '*General Inquiry*';
  const lines = [`*SkillDev Academy* - ${head}`, '', `Name: ${name}`, `Mobile: ${mobile}`];
  if (courseTitle) lines.push(`Course: ${courseTitle}`);
  if (time) lines.push(`Preferred time: ${time}`);
  if (message) lines.push('', `Message: ${message}`);
  return lines.join('\n');
}

/* ---- gateway adapters ---- */
const whatsappGateway = {
  name: 'whatsapp',
  async submit(order) {
    const text = buildEnrollMessage(order);
    openWhatsApp(text);
    return { ok: true, channel: 'whatsapp', saved: false, verified: false, text };
  },
};

let gateway = whatsappGateway;
export const setOrderGateway = (g) => {
  gateway = g;
};

/** @returns {Promise<{ok:boolean, channel:string, saved:boolean, verified:boolean}>} */
export const submitOrder = (order) => gateway.submit(order);
