import { createContext, useContext } from 'react';
import { ITEMS } from '../content/items';
import { LINES } from '../content/lines';
import { EVENT_MAP } from '../content/events';
import { g } from '../engine/endings';
import type { DiaryEntry, Gender } from '../engine/types';
import { fmt, Lang, Params } from '../i18n/lang';
import { UI, UIKey } from '../i18n/ui';

export const LangContext = createContext<Lang>('en');

export function useT() {
  const lang = useContext(LangContext);
  return { lang, t: (k: UIKey, p?: Params) => fmt(UI[lang][k], p) };
}

export function itemName(id: string, lang: Lang) {
  return ITEMS[id]?.name[lang] ?? id;
}

function localParams(p: Params | undefined, lang: Lang): Params | undefined {
  if (!p) return p;
  const out: Params = { ...p };
  if (typeof p.item === 'string') out.item = itemName(p.item, lang);
  if (typeof p.amount === 'number') out.amount = p.amount.toLocaleString('en-US');
  if (typeof p.years === 'number') out.years = UI[lang].age.replace('{age}', String(p.years));
  return out;
}

export interface RenderedEntry {
  event?: string;
  choice?: string;
  outcome?: string;
  line?: string;
}

export function renderEntry(e: DiaryEntry, lang: Lang, gender: Gender): RenderedEntry {
  if ('k' in e) {
    const l = LINES[e.k];
    return { line: l ? fmt(g(l, lang, gender), localParams(e.p, lang)) : e.k };
  }
  const ev = EVENT_MAP[e.e];
  if (!ev) return {};
  const p = e.p;
  const out: RenderedEntry = { event: fmt(g(ev.text, lang, gender), p) };
  if (e.c !== undefined && ev.choices?.[e.c]) {
    const ch = ev.choices[e.c];
    out.choice = fmt(g(ch.text, lang, gender), p);
    const o = ch.outcomes[e.o ?? 0];
    if (o) out.outcome = fmt(g(o.text, lang, gender), p);
  } else if (ev.auto && e.o !== undefined) {
    out.outcome = fmt(g(ev.auto[e.o].text, lang, gender), p);
  }
  return out;
}
