export type Lang = 'en' | 'ru' | 'uz';
export const LANGS: Lang[] = ['en', 'ru', 'uz'];

/** A piece of text in all three languages. Uzbek uses the Latin script. */
export type L = Record<Lang, string>;

export type Params = Record<string, string | number>;

export function fmt(text: string, params?: Params): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
}

export function tr(l: L, lang: Lang, params?: Params): string {
  return fmt(l[lang] ?? l.en, params);
}
