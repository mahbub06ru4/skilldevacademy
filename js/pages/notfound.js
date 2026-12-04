import { icon } from '../core/icons.js';
import { esc } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { routes } from '../core/routes.js';

export const meta = () => ({ title: { bn: 'পেজটি পাওয়া যায়নি', en: 'Page not found' }, description: { bn: '', en: '' } });

export function render() {
  return `<section class="section"><div class="container"><div class="empty-state notfound">
    <p class="notfound__code">404</p><h1>${esc(t('notFoundTitle'))}</h1>
    <p>${esc(t('cd_not_found_text'))}</p>
    <div class="cta-final__btns"><a class="btn btn--primary" href="${routes.home}">${icon('arrow-right', 18)} ${esc(t('go_home'))}</a>
    <a class="btn btn--outline" href="${routes.courses}">${esc(t('explore_courses'))}</a></div></div></div></section>`;
}
