import { describe, expect, it } from 'vitest';
import { allTexts } from '../src/i18n/registry';
import { TABLES } from '../src/i18n/tables';
import { txt, type Lang } from '../src/i18n/lang';
import { endingTitle, endingId } from '../src/engine/endings';
import { PATHS, DEATH_CAUSES, LEGACIES } from '../src/engine/types';

const TABLE_LANGS: Lang[] = ['es', 'pt', 'de', 'tr', 'fr'];
const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');

describe('content translations', () => {
  const texts: Record<string, { en: string }> = {};
  for (const t of allTexts()) if (t.k) texts[t.k] = t;

  it.each(TABLE_LANGS)('%s covers every text with the same placeholders', (lang) => {
    const table = TABLES[lang]!;
    const missing: string[] = [];
    const bad: string[] = [];
    for (const [k, t] of Object.entries(texts)) {
      const v = table[k];
      if (!v) missing.push(k);
      else if (ph(v) !== ph(t.en)) bad.push(`${k}: ${v}`);
    }
    expect(missing).toEqual([]);
    expect(bad).toEqual([]);
  });

  it.each(TABLE_LANGS)('%s has no unknown keys and well-formed gender brackets', (lang) => {
    const table = TABLES[lang]!;
    const extra = Object.keys(table).filter((k) => !(k in texts) && !(k.endsWith('.f') && k.slice(0, -2) in texts));
    expect(extra).toEqual([]);
    for (const t of allTexts()) {
      for (const g of ['m', 'f'] as const) expect(txt(t, lang, g)).not.toMatch(/[[\]|]/);
    }
  });

  it('ending titles read naturally in every language and gender', () => {
    const sample = endingId(PATHS[0], DEATH_CAUSES[0], LEGACIES[2]);
    expect(endingTitle(sample, 'es', 'f')).toBe('Médica querida');
    expect(endingTitle(sample, 'de', 'm')).toBe('Geliebter Arzt');
    expect(endingTitle(sample, 'de', 'f')).toBe('Geliebte Ärztin');
    expect(endingTitle(sample, 'fr', 'f')).toBe('Médecin bien-aimée');
    expect(endingTitle(endingId('worker', DEATH_CAUSES[0], 'legendary'), 'tr', 'm')).toBe('Efsanevi işçi');
    for (const lang of TABLE_LANGS)
      for (const p of PATHS) for (const l of LEGACIES) for (const g of ['m', 'f'] as const)
        expect(endingTitle(endingId(p, DEATH_CAUSES[0], l), lang, g)).not.toMatch(/[[\]|]/);
  });
});
