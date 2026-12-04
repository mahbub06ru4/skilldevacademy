import { esc } from '../core/dom.js';
import { t } from '../core/i18n.js';

export const MOBILE_RE = /^(?:\+?880|0)?1[3-9]\d{8}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const cleanMobile = (v) => String(v ?? '').replace(/[\s-]/g, '');

let n = 0;
/** Labeled field. type: text|tel|email|textarea|select. opts: {required, placeholder, options:[{v,l}], hint, autocomplete} */
export function field(name, label, type = 'text', opts = {}) {
  const id = `f-${name}-${++n}`;
  const req = opts.required ? ' <span class="req" aria-hidden="true">*</span>' : '';
  const common = `id="${id}" name="${name}" ${opts.required ? 'required aria-required="true"' : ''} aria-describedby="${id}-err${opts.hint ? ` ${id}-hint` : ''}" ${
    opts.autocomplete ? `autocomplete="${opts.autocomplete}"` : ''
  }`;
  let control;
  if (type === 'textarea') control = `<textarea class="input" ${common} rows="${opts.rows ?? 4}" placeholder="${esc(opts.placeholder ?? '')}"></textarea>`;
  else if (type === 'select')
    control = `<select class="select" ${common}>${opts.options.map((o) => `<option value="${esc(o.v)}">${esc(o.l)}</option>`).join('')}</select>`;
  else
    control = `<input class="input" type="${type}" ${common} placeholder="${esc(opts.placeholder ?? '')}" ${
      type === 'tel' ? 'inputmode="tel"' : ''
    } ${opts.dir ? `dir="${opts.dir}"` : ''} ${opts.upper ? 'style="text-transform:uppercase"' : ''}>`;
  return `<div class="field">
    <label class="field__label" for="${id}">${esc(label)}${req}${opts.optional ? ` <small>${esc(t('f_optional'))}</small>` : ''}</label>
    ${control}
    ${opts.hint ? `<p class="field__hint" id="${id}-hint">${esc(opts.hint)}</p>` : ''}
    <p class="field__error" id="${id}-err" role="alert"></p>
  </div>`;
}

const setError = (el, msg) => {
  const err = document.getElementById(`${el.id}-err`);
  if (err) err.textContent = msg ?? '';
  el.classList.toggle('is-invalid', !!msg);
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
};

/** Validate required/mobile/email. Returns true when valid; focuses the first invalid field. */
export function validate(form) {
  let first = null;
  form.querySelectorAll('input,select,textarea').forEach((el) => {
    let msg = '';
    const v = el.value.trim();
    if (el.required && !v) msg = t('f_required');
    else if (v && el.type === 'tel' && !MOBILE_RE.test(cleanMobile(v))) msg = t('f_invalid_mobile');
    else if (v && el.type === 'email' && !EMAIL_RE.test(v)) msg = t('f_invalid_email');
    setError(el, msg);
    if (msg && !first) first = el;
  });
  first?.focus();
  return !first;
}

export function liveClear(form) {
  form.addEventListener('input', (e) => {
    if (e.target.classList?.contains('is-invalid')) setError(e.target, '');
  });
}

export const values = (form) => Object.fromEntries(new FormData(form).entries());
