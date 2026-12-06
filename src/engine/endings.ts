import type { Lang } from '../i18n/lang';
import { fmt, txt } from '../i18n/lang';
import { CAREERS } from '../content/careers';
import { CAUSE_TEXT, LEGACY_ADJ, LEGACY_EPILOGUE, PATH_EPILOGUE, SPECIAL_ENDINGS } from '../content/endingTexts';
import type { DeathCause, Gender, GL, Legacy, LifeState, PathId } from './types';
import { DEATH_CAUSES, LEGACIES, PATHS } from './types';

/**
 * Endings = life path × cause of death × legacy  (20 × 10 × 6 = 1200)
 * plus special endings for rare lives. Every combination has its own title and epilogue.
 */

export const COMBO_ENDINGS = PATHS.length * DEATH_CAUSES.length * LEGACIES.length;
export const TOTAL_ENDINGS = COMBO_ENDINGS + SPECIAL_ENDINGS.length;

export function g(text: GL, lang: Lang, gender: Gender): string {
  return txt(text, lang, gender);
}

export function finalPath(s: LifeState): PathId {
  if (s.career) return s.career;
  if (s.lastCareer) return s.lastCareer;
  let best: PathId | null = null;
  let bestV = 0;
  for (const p of PATHS) {
    const v = s.pathScores[p] ?? 0;
    if (v > bestV) {
      best = p;
      bestV = v;
    }
  }
  if (best) return best;
  return !s.hasHome || s.money < 0 ? 'homeless' : 'worker';
}

export function legacyOf(s: LifeState): Legacy {
  const m = s.stats.morality;
  if (m < 25 && (s.fame >= 40 || s.prison.convictions >= 2)) return 'notorious';
  if (s.fame >= 75) return 'legendary';
  if (s.money >= 1_000_000) return 'wealthy';
  if (s.rel.children.length >= 1 && (s.rel.partner || s.rel.marriages > 0) && s.stats.happiness >= 55 && m >= 45) return 'beloved';
  if (m >= 50) return 'humble';
  return 'forgotten';
}

export interface EndingResult {
  id: string;
  path: PathId;
  cause: DeathCause;
  legacy: Legacy;
  /** Special endings unlocked by this life (in addition to the main one). */
  specials: string[];
}

export function endingId(path: PathId, cause: DeathCause, legacy: Legacy): string {
  return `${path}.${cause}.${legacy}`;
}

export function computeEnding(s: LifeState): EndingResult {
  if (!s.death) throw new Error('Hero is alive');
  const path = finalPath(s);
  const legacy = legacyOf(s);
  const cause = s.death.cause;
  const specials = SPECIAL_ENDINGS.filter((e) => e.check(s)).map((e) => e.id);
  return { id: endingId(path, cause, legacy), path, cause, legacy, specials };
}

export function parseEndingId(id: string): { path: PathId; cause: DeathCause; legacy: Legacy } | null {
  const [path, cause, legacy] = id.split('.') as [PathId, DeathCause, Legacy];
  if (!PATHS.includes(path) || !DEATH_CAUSES.includes(cause) || !LEGACIES.includes(legacy)) return null;
  return { path, cause, legacy };
}

/** Turkish lower-casing: İ→i and I→ı (String.toLowerCase would turn "İ" into "i̇"). */
function trLower(x: string): string {
  return x.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
}

export function endingTitle(id: string, lang: Lang, gender: Gender): string {
  const sp = SPECIAL_ENDINGS.find((e) => e.id === id);
  if (sp) return g(sp.title, lang, gender);
  const p = parseEndingId(id);
  if (!p) return id;
  const adj = g(LEGACY_ADJ[p.legacy], lang, gender);
  const noun = g(CAREERS[p.path].name, lang, gender);
  const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
  let title: string;
  if (lang === 'en') title = `The ${cap(adj)} ${noun}`;
  // Romance languages: noun first, adjective after ("El médico olvidado").
  else if (lang === 'es' || lang === 'pt' || lang === 'fr') title = `${noun} ${adj.toLowerCase()}`;
  else if (lang === 'de') title = `${adj} ${noun}`;
  else if (lang === 'tr') title = `${adj} ${trLower(noun)}`;
  else title = `${adj} ${noun.toLowerCase()}`;
  return title.charAt(0).toUpperCase() + title.slice(1);
}

export function endingSubtitle(id: string, lang: Lang, gender: Gender, age?: number): string {
  const sp = SPECIAL_ENDINGS.find((e) => e.id === id);
  if (sp) return g(sp.text, lang, gender);
  const p = parseEndingId(id);
  if (!p) return '';
  return fmt(g(CAUSE_TEXT[p.cause], lang, gender), { age: age ?? '?' });
}

export function endingEpilogue(r: EndingResult, s: LifeState, lang: Lang): string {
  const gen = s.gender;
  return [
    fmt(g(PATH_EPILOGUE[r.path], lang, gen), { name: s.name }),
    fmt(g(LEGACY_EPILOGUE[r.legacy], lang, gen), { name: s.name }),
  ].join(' ');
}
