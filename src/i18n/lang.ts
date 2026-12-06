import { TABLES } from './tables';

export type Lang = 'en' | 'ru' | 'uz' | 'es' | 'pt' | 'de' | 'tr' | 'fr';
export const LANGS: Lang[] = ['en', 'ru', 'uz', 'es', 'pt', 'de', 'tr', 'fr'];
export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  ru: 'Русский',
  uz: "O'zbekcha",
  es: 'Español',
  pt: 'Português (Brasil)',
  de: 'Deutsch',
  tr: 'Türkçe',
  fr: 'Français',
};

type G = 'm' | 'f';

/**
 * Authoring text. English, Russian and Uzbek (Latin) are written inline next to the game logic.
 * Other languages come from translation tables (src/i18n/content/<lang>.ts) by the key `k`,
 * which is assigned when the content module loads. `ruF` / `<key>.f` = feminine form for a female hero.
 */
export interface L {
  en: string;
  ru: string;
  uz: string;
  ruF?: string;
  k?: string;
}

export type Params = Record<string, string | number>;

export function fmt(text: string, params?: Params): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
}

export function txt(t: L, lang: Lang, gender: G = 'm'): string {
  if (lang === 'en' || lang === 'uz') return t[lang];
  if (lang === 'ru') return gender === 'f' && t.ruF ? t.ruF : t.ru;
  const table = TABLES[lang];
  if (t.k && table) {
    const v = (gender === 'f' && table[t.k + '.f']) || table[t.k];
    if (v) return gendered(v, gender);
  }
  return t.en;
}

/** Table strings may hold inline gender forms: "cansad[o|a]" → "cansado" / "cansada". */
export function gendered(text: string, gender: G): string {
  return text.replace(/\[([^\[\]|]*)\|([^\[\]]*)\]/g, (_, m, f) => (gender === 'f' ? f : m));
}

export function tr(l: L, lang: Lang, params?: Params, gender: G = 'm'): string {
  return fmt(txt(l, lang, gender), params);
}

/** Assigns translation keys to every text object inside `obj`, using the path as the key. */
export function assignKeys(prefix: string, t: L | undefined) {
  if (t && !t.k) t.k = prefix;
}
