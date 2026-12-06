import { describe, expect, it } from 'vitest';
import { emptyProfile, Profile } from '../src/engine/achievements';
import { COMBO_ENDINGS, endingSubtitle, endingTitle, TOTAL_ENDINGS } from '../src/engine/endings';
import { makeChoice, nextYear } from '../src/engine/game';
import { advanceYear, choose, createLife, currentEvent, visibleChoices } from '../src/engine/life';
import { Rng } from '../src/engine/rng';
import { DEATH_CAUSES, LEGACIES, PATHS } from '../src/engine/types';

function playLife(seed: number, profile: Profile) {
  const pick = new Rng(seed * 7 + 1);
  let s = createLife({ name: 'Test', gender: seed % 2 ? 'm' : 'f', seed, lang: (['en', 'ru', 'uz'] as const)[seed % 3] });
  let p = profile;
  let ending = null;
  for (let i = 0; i < 3000 && s.alive; i++) {
    let r;
    if (s.pending.length) {
      const vis = visibleChoices(s, currentEvent(s)!);
      r = makeChoice(s, p, pick.pick(vis).index);
    } else r = nextYear(s, p);
    s = r.state;
    p = r.profile;
    ending = r.ending ?? ending;
  }
  return { s, p, ending };
}

describe('life engine', () => {
  it('is deterministic for a seed', () => {
    const a = playLife(42, emptyProfile());
    const b = playLife(42, emptyProfile());
    expect(a.s).toEqual(b.s);
  });

  it('refuses to turn the page while a choice is pending', () => {
    let s = createLife({ name: 'A', gender: 'm', seed: 1, lang: 'en' });
    while (!s.pending.length && s.alive) s = advanceYear(s);
    expect(() => advanceYear(s)).toThrow();
    const ev = currentEvent(s)!;
    s = choose(s, visibleChoices(s, ev)[0].index);
    expect(s.diary.at(-1)!.entries.some((e) => 'e' in e && e.e === ev.id)).toBe(true);
  });

  it('300 random lives all end by 100 and produce many different endings', () => {
    let p = emptyProfile();
    const ages: number[] = [];
    let jailed = 0;
    for (let seed = 1; seed <= 300; seed++) {
      const r = playLife(seed, p);
      p = r.p;
      expect(r.s.alive).toBe(false);
      expect(r.s.age).toBeLessThanOrEqual(100);
      expect(r.ending).toBeTruthy();
      ages.push(r.s.age);
      if (r.s.prison.convictions) jailed++;
    }
    const avg = ages.reduce((a, b) => a + b, 0) / ages.length;
    const distinct = Object.keys(p.endings).length;
    console.log(`avg age ${avg.toFixed(1)}, distinct endings ${distinct}, jailed ${jailed}/300, achievements ${Object.keys(p.achievements).length}`);
    expect(p.lives).toBe(300);
    expect(avg).toBeGreaterThan(45);
    expect(distinct).toBeGreaterThan(60);
  });
});

describe('endings', () => {
  it('there are 1000+ endings', () => {
    expect(COMBO_ENDINGS).toBe(1200);
    expect(TOTAL_ENDINGS).toBeGreaterThan(1200);
  });

  it('every combination has a title and subtitle in every language', () => {
    for (const p of PATHS) for (const c of DEATH_CAUSES) for (const l of LEGACIES)
      for (const lang of ['en', 'ru', 'uz'] as const) for (const g of ['m', 'f'] as const) {
        const id = `${p}.${c}.${l}`;
        expect(endingTitle(id, lang, g).length).toBeGreaterThan(3);
        expect(endingSubtitle(id, lang, g, 70)).toContain('70');
      }
  });

  it('example titles read well', () => {
    expect(endingTitle('teacher.old_age.beloved', 'ru', 'f')).toBe('Любимая учительница');
    expect(endingTitle('teacher.old_age.beloved', 'en', 'm')).toBe('The Beloved Teacher');
    expect(endingTitle('mafia.in_prison.notorious', 'uz', 'm')).toBe("Badnom jinoyat olami boshlig'i");
  });
});
