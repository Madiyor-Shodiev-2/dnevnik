import { describe, expect, it } from 'vitest';
import { EVENTS } from '../src/content/events';
import { ITEMS } from '../src/content/items';
import { LINES } from '../src/content/lines';
import type { GL } from '../src/engine/types';

const texts = (t: GL) => [t.en, t.ru, t.uz];

import { allTexts } from '../src/i18n/registry';

describe('content', () => {
  it('every text has a unique translation key', () => {
    const all = allTexts();
    const keys = all.map((t) => t.k);
    expect(keys.every(Boolean)).toBe(true);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('event ids are unique', () => {
    const ids = EVENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every event has text in all three languages and a way out', () => {
    for (const e of EVENTS) {
      expect(texts(e.text).every((x) => x.length > 0), e.id).toBe(true);
      const outs = [...(e.choices ?? []).flatMap((c) => [c.text, ...c.outcomes.map((o) => o.text)]), ...(e.auto ?? []).map((o) => o.text)];
      for (const t of outs) expect(texts(t).every((x) => x.length > 0), `${e.id}: ${t.en}`).toBe(true);
      const free = (e.choices ?? []).some((c) => !c.req && !c.item);
      expect(free || !!e.auto?.length, `${e.id} needs an unconditional choice`).toBe(true);
    }
  });

  it('all referenced items exist', () => {
    for (const e of EVENTS) {
      const fxs = [...(e.choices ?? []).flatMap((c) => c.outcomes), ...(e.auto ?? [])].map((o) => o.fx).filter(Boolean);
      for (const fx of fxs) for (const id of [...(fx!.give ?? []), ...(fx!.take ?? []), ...(fx!.wear ?? [])]) expect(ITEMS[id], `${e.id} -> ${id}`).toBeTruthy();
      for (const c of e.choices ?? []) if (c.item) expect(ITEMS[c.item], `${e.id} -> ${c.item}`).toBeTruthy();
    }
  });

  it('diary lines exist for every cause of death', () => {
    for (const k of ['old_age', 'illness', 'heart', 'cancer', 'accident', 'murdered', 'overdose', 'in_prison', 'war', 'adventure'])
      expect(LINES[`death_${k}`]).toBeTruthy();
  });
});
