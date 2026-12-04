import { SITE } from '../config.js';
import { t, tr } from './i18n.js';

/** Delivery modes the platform understands. Availability is controlled by SITE.modes. */
export const MODES = ['online', 'offline', 'hybrid'];

export const MODE_LABEL = {
  online: { bn: 'অনলাইন', en: 'Online' },
  offline: { bn: 'অফলাইন', en: 'Offline' },
  hybrid: { bn: 'হাইব্রিড (অনলাইন + অফলাইন)', en: 'Hybrid (online + offline)' },
};

export const isModeOpen = (mode) => !mode || SITE.modes[mode] === true;

/** Is this course option (variant) orderable right now? */
export const isVariantOpen = (v) => isModeOpen(v?.mode);

export const modeName = (mode) => tr(MODE_LABEL[mode]);

/** "Online" — the modes a course is actually running in now. */
export function activeModesText(course) {
  const active = (course.modes ?? ['online']).filter(isModeOpen);
  return active.map(modeName).join(' + ') || t('contact_for_details');
}

export const soonText = () => t('mode_soon');
