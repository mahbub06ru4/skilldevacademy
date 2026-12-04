import { SITE, url } from '../config.js';
import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr, money } from '../core/i18n.js';
import { routes } from '../core/routes.js';
import { cart } from '../core/store.js';
import { formatPrice } from '../core/pricing.js';
import { toast } from '../core/toast.js';
import { PAYMENT_STEPS } from '../data/content.js';
import { submitOrder, buildEnrollMessage } from '../services/order.js';
import { field, validate, liveClear, values, cleanMobile } from '../components/forms.js';
import { cartNotes } from '../components/cart-lines.js';
import { pageHero, emptyState } from '../components/sections.js';

export const meta = () => ({
  title: { bn: 'চেকআউট — ম্যানুয়াল bKash পেমেন্ট', en: 'Checkout — Manual bKash Payment' },
  description: {
    bn: 'bKash-এ পেমেন্ট করে WhatsApp-এর মাধ্যমে Enroll Request পাঠান। পেমেন্ট ম্যানুয়ালি যাচাই করা হয়।',
    en: 'Pay via bKash and send your enroll request through WhatsApp. Payments are verified manually.',
  },
});

function summaryHtml() {
  const lines = cart.lines();
  const totals = cart.totals();
  return `
    <h2>${esc(t('co_summary'))}</h2>
    <ul class="summary__lines">${lines
      .map(
        (l) => `<li><div><strong>${esc(tr(l.course.title))}</strong>
          <small>${l.course.variants ? esc(tr(l.course.variants.find((v) => v.id === l.variant).label)) + ' · ' : ''}${esc(formatPrice(l.unit))}${l.course.qtyUnit === 'month' ? ` × ${l.qty} ${esc(t('months'))}` : ''}</small></div>
          <span>${l.subtotal === null ? esc(t('tbc')) : esc(money(l.subtotal))}</span></li>`
      )
      .join('')}</ul>
    <dl><div class="summary__total"><dt>${esc(t('total'))}</dt><dd>${esc(money(totals.total))}</dd></div></dl>
    ${cartNotes(totals)}
    <a class="link-arrow" href="${routes.cart}">${icon('chevron-right', 16)} ${esc(t('co_back_cart'))}</a>`;
}

export function render() {
  const totals = cart.totals();
  if (!totals.count) {
    return `${pageHero({ title: t('co_title'), crumbs: [{ label: t('co_title') }] })}
      <section class="section section--flush"><div class="container">${emptyState({ icon: 'cart', title: t('co_empty'), text: t('cart_empty_hint'), cta: { href: routes.courses, label: t('explore_courses') } })}</div></section>`;
  }
  return `
  ${pageHero({ title: t('co_title'), lead: t('co_sub'), crumbs: [{ label: t('cart'), href: routes.cart }, { label: t('co_title') }] })}
  <section class="section section--flush"><div class="container checkout">
    <form id="checkout-form" class="checkout__main" novalidate>
      <div class="notice notice--warn reveal">${icon('alert', 20)}<div><p>${esc(t('co_manual_note'))}</p><p>${esc(t('co_no_backend'))}</p></div></div>

      <fieldset class="panel reveal"><legend>${icon('user', 20)} ${esc(t('co_student'))}</legend>
        ${field('name', t('f_name'), 'text', { required: true, autocomplete: 'name' })}
        <div class="two-col two-col--tight">
          ${field('mobile', t('f_mobile'), 'tel', { required: true, autocomplete: 'tel', placeholder: '01XXXXXXXXX', dir: 'ltr' })}
          ${field('email', t('f_email'), 'email', { optional: true, autocomplete: 'email', dir: 'ltr' })}
        </div>
      </fieldset>

      <fieldset class="panel reveal" id="payment"><legend>${icon('card', 20)} ${esc(t('co_payment'))}</legend>
        <p class="method"><span class="method__logo">bKash</span><span>${esc(t('co_method'))}</span></p>
        <div class="pay-grid">
          <div class="pay-info">
            <p class="pay-info__label">${esc(t('co_bkash_number'))}</p>
            <p class="pay-info__number"><bdi dir="ltr" id="bkash-number">${esc(SITE.bkashNumber)}</bdi>
              <button type="button" class="btn btn--outline btn--sm" id="copy-number">${icon('copy', 16)} ${esc(t('co_copy_number'))}</button></p>
            <p class="pay-info__label">${esc(t('co_amount_to_send'))}</p>
            <p class="pay-info__amount" id="pay-amount">${esc(money(totals.total))}</p>
            <small class="pay-info__small" id="pay-amount-note"></small>
            <h3 class="mt-md">${esc(t('co_instructions'))}</h3>
            <ol class="num-list num-list--compact">${PAYMENT_STEPS.map((s, i) => `<li><span>${i + 1}</span>${esc(tr(s))}</li>`).join('')}</ol>
          </div>
          <figure class="qr">
            <img src="${url(SITE.bkashQr)}" alt="bKash QR — ${esc(SITE.bkashNumber)}" width="260" height="412" loading="lazy" decoding="async" data-qr>
            <figcaption>${esc(t('co_scan'))}</figcaption>
          </figure>
        </div>
        ${field('trx', t('co_trx'), 'text', { required: true, upper: true, dir: 'ltr', hint: t('co_trx_hint'), placeholder: 'e.g. 9G7H2K1LMN' })}
      </fieldset>

      <details class="panel panel--preview reveal"><summary>${icon('chat', 18)} ${esc(t('co_preview'))}</summary>
        <pre id="msg-preview" dir="auto"></pre>
        <button type="button" class="btn btn--outline btn--sm" id="copy-msg">${icon('copy', 16)} ${esc(t('co_copy_msg'))}</button>
      </details>

      <button class="btn btn--wa btn--block btn--lg" type="submit">${icon('whatsapp', 22)} ${esc(t('co_submit'))}</button>

      <div class="sent" id="co-sent" hidden>${icon('circle-check', 30)}
        <div><strong>${esc(t('co_sent_title'))}</strong><p>${esc(t('co_sent_text'))}</p>
        <div class="sent__actions"><button type="button" class="btn btn--outline btn--sm" id="resend">${icon('whatsapp', 16)} ${esc(t('f_send_whatsapp'))}</button>
        <button type="button" class="btn btn--ghost btn--sm" id="clear-cart">${esc(t('co_clear_after'))}</button></div></div></div>
    </form>
    <aside class="summary summary--sticky" id="co-summary" aria-label="${esc(t('co_summary'))}">${summaryHtml()}</aside>
  </div></section>`;
}

export function mount(root) {
  const form = root.querySelector('#checkout-form');
  if (!form) return;
  const preview = root.querySelector('#msg-preview');
  const summary = root.querySelector('#co-summary');
  const amount = root.querySelector('#pay-amount');
  const note = root.querySelector('#pay-amount-note');

  // QR must be the supplied image; if the file is missing, say so instead of showing anything fake.
  const qr = root.querySelector('[data-qr]');
  qr?.addEventListener('error', () => {
    const p = document.createElement('p');
    p.className = 'qr__missing';
    p.textContent = t('co_qr_missing');
    qr.replaceWith(p);
  });

  const order = () => {
    const v = values(form);
    return {
      student: { name: v.name?.trim() || '—', mobile: cleanMobile(v.mobile) || '—', email: v.email?.trim() },
      lines: cart.lines(),
      totals: cart.totals(),
      trx: (v.trx || '').trim().toUpperCase() || '—',
    };
  };
  const refresh = () => {
    const o = order();
    preview.textContent = buildEnrollMessage(o);
    amount.textContent = money(o.totals.total);
    note.textContent = o.totals.hasUnpriced || o.totals.hasFrom ? t('co_unconfirmed_total') : '';
  };
  refresh();
  liveClear(form);
  form.addEventListener('input', refresh);

  // the cart can change from the drawer while on this page
  window.addEventListener('cartchange', () => {
    if (!document.body.contains(form)) return;
    if (!cart.count()) return window.dispatchEvent(new CustomEvent('langchange')); // re-render → empty state
    summary.innerHTML = summaryHtml();
    refresh();
  });

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast(t('toast_copied'));
    } catch {
      toast(t('toast_copy_failed'), 'error');
    }
  };
  root.querySelector('#copy-number').addEventListener('click', () => copy(SITE.bkashNumber));
  root.querySelector('#copy-msg').addEventListener('click', () => copy(preview.textContent));

  const send = async () => {
    await submitOrder(order());
    const sent = root.querySelector('#co-sent');
    sent.hidden = false;
    sent.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    send();
  });
  root.querySelector('#resend').addEventListener('click', () => submitOrder(order()));
  root.querySelector('#clear-cart').addEventListener('click', () => {
    cart.clear();
    window.dispatchEvent(new CustomEvent('langchange'));
  });
}
