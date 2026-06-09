import { createI18n } from 'vue-i18n';
import en from '@/i18n/locales/en';
import uk from '@/i18n/locales/uk';

export const i18n = createI18n({
  legacy: false,
  locale: 'uk',
  fallbackLocale: 'en',
  messages: { en, uk },
});
