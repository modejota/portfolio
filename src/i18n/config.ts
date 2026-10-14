export const languages = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_GB' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_ES' },
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const langs = Object.keys(languages) as Lang[];

export function homePath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}
