import { describe, expect, it } from 'vitest';
import { emptyProfile, Profile } from '../src/engine/achievements';
import { COMBO_ENDINGS, endingSubtitle, endingTitle, TOTAL_ENDINGS } from '../src/engine/endings';
import { makeChoice, nextYear } from '../src/engine/game';
import { advanceYear, choose, createLife, currentEvent, visibleChoices } from '../src/engine/life';
import { Rng } from '../src/engine/rng';
import { COUNTRIES, DEATH_CAUSES, LEGACIES, PATHS } from '../src/engine/types';
import { applyForJob, quitJob } from '../src/engine/life';
import { money, localizeMoney } from '../src/content/countries';

function playLife(seed: number, profile: Profile) {
  const pick = new Rng(seed * 7 + 1);
  let s = createLife({ name: 'Test', gender: seed % 2 ? 'm' : 'f', seed, country: COUNTRIES[seed % COUNTRIES.length] });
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
    let s = createLife({ name: 'A', gender: 'm', seed: 1, country: 'uz' });
    while (!s.pending.length && s.alive) s = advanceYear(s);
    expect(() => advanceYear(s)).toThrow();
    const ev = currentEvent(s)!;
    s = choose(s, visibleChoices(s, ev)[0].index);
    expect(s.diary.at(-1)!.entries.some((e) => 'e' in e && e.e === ev.id)).toBe(true);
  });

  it('events never repeat within one life and time moves by months', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const { s } = playLife(seed, emptyProfile());
      const ids = s.diary.flatMap((p) => p.entries).filter((e) => 'e' in e).map((e) => (e as { e: string }).e);
      expect(new Set(ids).size, `seed ${seed}`).toBe(ids.length);
      expect(s.t).toBeGreaterThanOrEqual(s.age * 12);
      expect(s.month).toBeGreaterThanOrEqual(0);
      expect(s.month).toBeLessThan(12);
    }
  });

  it('job search is an action: one try per month, needs requirements', () => {
    let s = createLife({ name: 'J', gender: 'f', seed: 7, country: 'de' });
    while (s.age < 18 || s.pending.length) s = s.pending.length ? choose(s, visibleChoices(s, currentEvent(s)!)[0].index) : advanceYear(s);
    s = { ...s, flags: { ...s.flags, student: 0 }, career: null };
    const noDegree = applyForJob(s, 'hospital');
    expect(noDegree.hired).toBe(false);
    expect(noDegree.state).toBe(s);
    const r = applyForJob(s, 'factory');
    const again = applyForJob(r.state, 'farm');
    expect(again.state).toBe(r.state);
    if (r.hired) {
      expect(r.state.career).toBe('worker');
      expect(quitJob(r.state).career).toBeNull();
    }
  });

  it('money is shown in the local currency', () => {
    expect(money(1000, 'us')).toBe('$1,000');
    expect(money(1000, 'uz')).toBe("2 800 000 so'm");
    expect(money(1000, 'ru')).toBe('30 000 ₽');
    expect(localizeMoney('A ticket costs $5.', 'uz')).toBe("A ticket costs 14 000 so'm.");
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

describe('generations', () => {
  it('a finished life with children can be continued as a child, with inheritance', async () => {
    const { createLife, autoplay, heirs, createHeir, childAge } = await import('../src/engine/life');
    let parent = null as null | ReturnType<typeof createLife>;
    for (let seed = 1; seed < 300 && !parent; seed++) {
      const s = autoplay(createLife({ name: 'P', gender: 'f', country: 'tr', seed }), () => 0);
      if (heirs(s).length) parent = s;
    }
    expect(parent).not.toBeNull();
    const i = heirs(parent!)[0];
    const heir = createHeir(parent!, i, 'x', 7);
    expect(heir.alive).toBe(true);
    expect(heir.name).toBe(parent!.rel.children[i].name);
    expect(heir.age).toBe(childAge(parent!, i));
    expect(heir.gen).toBe(2);
    expect(heir.family?.[0].name).toBe('P');
    expect(heir.money).toBeGreaterThanOrEqual(0);
    const grandchild = autoplay(heir, () => 0);
    expect(grandchild.alive).toBe(false);
  });
});

describe('daily life and traits', () => {
  it('gives everyone the same life on the same day', async () => {
    const { dailySetup, dailyStreak, dailyKey } = await import('../src/engine/daily');
    const { createLife, autoplay } = await import('../src/engine/life');
    const a = dailySetup('2026-12-06');
    expect(dailySetup('2026-12-06')).toEqual(a);
    expect(dailySetup('2026-12-07').seed).not.toBe(a.seed);
    const play = () => autoplay(createLife({ name: '', gender: a.gender, country: a.country, seed: a.seed, daily: a.key }), (n) => n - 1);
    const x = play();
    const y = play();
    expect(x.name).toBe(y.name);
    expect(x.age).toBe(y.age);
    expect(x.money).toBe(y.money);
    expect(x.traits).toEqual(y.traits);
    expect(x.daily).toBe('2026-12-06');
    const today = new Date(2026, 11, 6);
    expect(dailyStreak({ '2026-12-04': 1, '2026-12-05': 1, '2026-12-06': 1 }, today)).toBe(3);
    expect(dailyStreak({ '2026-12-04': 1, '2026-12-05': 1 }, today)).toBe(2);
    expect(dailyStreak({ '2026-12-04': 1, '2026-12-06': 0 }, today)).toBe(0);
    expect(dailyKey(today)).toBe('2026-12-06');
  });

  it('records the daily result in the profile', async () => {
    const { dailySetup } = await import('../src/engine/daily');
    const { createLife, autoplay } = await import('../src/engine/life');
    const { settle } = await import('../src/engine/game');
    const { emptyProfile } = await import('../src/engine/achievements');
    const d = dailySetup('2026-12-06');
    const s = autoplay(createLife({ name: '', gender: d.gender, country: d.country, seed: d.seed, daily: d.key }));
    const r = settle(s, emptyProfile());
    expect(r.profile.daily?.['2026-12-06']).toBe(d.goal.check(r.state) ? 1 : 0);
  });

  it('gives every life two traits that fit together', async () => {
    const { createLife } = await import('../src/engine/life');
    const { TRAIT_MAP } = await import('../src/engine/traits');
    for (let seed = 1; seed < 300; seed++) {
      const s = createLife({ name: 'T', gender: 'm', country: 'us', seed });
      expect(s.traits).toHaveLength(2);
      const [a, b] = s.traits!;
      expect(a).not.toBe(b);
      expect(TRAIT_MAP[a].not ?? []).not.toContain(b);
    }
    expect(createLife({ name: 'T', gender: 'm', country: 'us', seed: 5, inherit: 'lucky' }).traits![0]).toBe('lucky');
  });
});
