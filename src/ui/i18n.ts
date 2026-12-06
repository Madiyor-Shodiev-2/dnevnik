import { createContext, useContext } from 'react';
import { CAREERS } from '../content/careers';
import { localizeMoney, money } from '../content/countries';
import { EVENT_MAP } from '../content/events';
import { ITEMS } from '../content/items';
import { LINES } from '../content/lines';
import type { CountryId, Delta, DiaryEntry, Gender, PathId } from '../engine/types';
import { fmt, gendered, Lang, Params, txt } from '../i18n/lang';
import type { DailyGoal } from '../engine/daily';
import { TRAIT_MAP } from '../engine/traits';
import { ui, UIKey } from '../i18n/ui';

export const LangContext = createContext<Lang>('en');

export function useT() {
  const lang = useContext(LangContext);
  return { lang, t: (k: UIKey, p?: Params) => fmt(ui(lang)[k], p) };
}

export function itemName(id: string, lang: Lang) {
  const it = ITEMS[id];
  return it ? txt(it.name, lang) : id;
}

function localParams(p: Params | undefined, lang: Lang, gender: Gender, country: CountryId): Params | undefined {
  if (!p) return p;
  const out: Params = { ...p };
  if (typeof p.item === 'string') out.item = itemName(p.item, lang);
  if (typeof p.job === 'string' && CAREERS[p.job as PathId]) out.job = txt(CAREERS[p.job as PathId].name, lang, gender);
  if (typeof p.amount === 'number') out.amount = money(p.amount, country);
  for (const k of ['years', 'left'] as const) if (typeof p[k] === 'number') out[k] = yearsText(p[k] as number, lang);
  return out;
}

/** "3 years" with the right plural form. */
export function yearsText(n: number, lang: Lang): string {
  switch (lang) {
    case 'ru': {
      const m10 = n % 10, m100 = n % 100;
      const w = m10 === 1 && m100 !== 11 ? 'год' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'года' : 'лет';
      return `${n} ${w}`;
    }
    case 'uz': return `${n} yil`;
    case 'es': return `${n} ${n === 1 ? 'año' : 'años'}`;
    case 'pt': return `${n} ${n === 1 ? 'ano' : 'anos'}`;
    case 'de': return `${n} ${n === 1 ? 'Jahr' : 'Jahre'}`;
    case 'tr': return `${n} yıl`;
    case 'fr': return `${n} ${n === 1 ? 'an' : 'ans'}`;
    default: return `${n} ${n === 1 ? 'year' : 'years'}`;
  }
}

export interface RenderedEntry {
  event?: string;
  choice?: string;
  outcome?: string;
  line?: string;
  month?: number;
  /** "❤️ +5 · 💵 −$200" — what the choice changed. */
  delta?: string;
}

const DELTA_ICON: Record<string, string> = { health: '❤️', happiness: '😊', smarts: '🧠', looks: '✨', morality: '⚖️', fame: '⭐', money: '💵' };
const DELTA_ORDER = ['money', 'health', 'happiness', 'smarts', 'looks', 'morality', 'fame'];

export function deltaText(d: Delta | undefined, country: CountryId): string | undefined {
  if (!d) return undefined;
  const parts = DELTA_ORDER.filter((k) => d[k as keyof Delta]).map((k) => {
    const v = d[k as keyof Delta]!;
    const sign = v > 0 ? '+' : '−';
    const num = k === 'money' ? money(Math.abs(v), country) : String(Math.abs(v));
    return `${DELTA_ICON[k]} ${sign}${num}`;
  });
  return parts.length ? parts.join('  ·  ') : undefined;
}

export function renderEntry(e: DiaryEntry, lang: Lang, gender: Gender, country: CountryId): RenderedEntry {
  const L = (s: string) => localizeMoney(s, country);
  if ('k' in e) {
    const l = LINES[e.k];
    return { line: l ? L(fmt(txt(l, lang, gender), localParams(e.p, lang, gender, country))) : e.k, month: e.m };
  }
  const ev = EVENT_MAP[e.e];
  if (!ev) return {};
  const p = e.p;
  const out: RenderedEntry = { event: (ev.echo ? '↺ ' : '') + L(fmt(txt(ev.text, lang, gender), p)), month: e.m };
  if (e.c !== undefined && ev.choices?.[e.c]) {
    const ch = ev.choices[e.c];
    out.choice = L(fmt(txt(ch.text, lang, gender), p));
    const o = ch.outcomes[e.o ?? 0];
    if (o) out.outcome = L(fmt(txt(o.text, lang, gender), p));
    out.delta = deltaText(e.d, country);
  } else if (ev.auto && e.o !== undefined) {
    out.outcome = L(fmt(txt(ev.auto[e.o].text, lang, gender), p));
  }
  return out;
}

/** "🎯 Live to 85" for the daily life goal. */
export function goalText(goal: DailyGoal, lang: Lang, gender: Gender, country: CountryId): string {
  const raw = ui(lang)[`goal_${goal.id}` as UIKey];
  return `${goal.icon} ${gendered(fmt(raw, goal.amount ? { amount: money(goal.amount, country) } : undefined), gender)}`;
}

export function traitName(id: string, lang: Lang, gender: Gender): string {
  return `${TRAIT_MAP[id]?.icon ?? ''} ${gendered(ui(lang)[`trait_${id}` as UIKey] ?? id, gender)}`;
}

export function traitDesc(id: string, lang: Lang, gender: Gender): string {
  return gendered(ui(lang)[`traitd_${id}` as UIKey] ?? '', gender);
}
