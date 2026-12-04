import { SITE } from '../config.js';

export const waLink = (text = '') =>
  `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Opens WhatsApp (app on mobile, WhatsApp Web / desktop app on desktop). Call from a click handler. */
export function openWhatsApp(text) {
  const link = waLink(text);
  const w = window.open(link, '_blank', 'noopener');
  if (!w) window.location.href = link; // popup blocked → same tab
}
