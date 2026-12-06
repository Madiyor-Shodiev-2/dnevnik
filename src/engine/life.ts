import type { Lang, Params } from '../i18n/lang';
import { CAREERS, salaryOf } from '../content/careers';
import { EVENT_MAP, EVENTS } from '../content/events';
import { item } from '../content/items';
import { randomName } from '../content/names';
import * as Inv from './inventory';
import { Rng } from './rng';
import type { Choice, DeathCause, Effect, Gender, GameEvent, LifeState, Outcome, StatKey } from './types';
import { STAT_KEYS } from './types';

export const MAX_AGE = 100;

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));
const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, Math.round(v)));

export function inPrison(s: LifeState): boolean {
  return s.prison.yearsLeft > 0;
}

export function flag(s: LifeState, f: string): number {
  return s.flags[f] ?? 0;
}

export function hasItem(s: LifeState, id: string): boolean {
  return Inv.hasOnHero(s.inv, id);
}

export function params(s: LifeState): Params {
  return {
    name: s.name,
    partner: s.rel.partner?.name ?? '',
    child: s.rel.children[s.rel.children.length - 1]?.name ?? '',
    age: s.age,
    money: s.money,
  };
}

/* ---------------- creation ---------------- */

export interface NewLifeOptions {
  name: string;
  gender: Gender;
  seed?: number;
  /** Language used to name the people the hero meets. */
  lang: Lang;
}

export function createLife(o: NewLifeOptions): LifeState {
  const rng = new Rng(o.seed ?? Math.floor(Math.random() * 2 ** 31));
  const stat = () => rng.int(25, 85);
  const s: LifeState = {
    v: 1,
    seed: 0,
    name: o.name.trim() || randomName(o.lang, o.gender, rng.next()),
    gender: o.gender,
    age: 0,
    alive: true,
    stats: { health: rng.int(60, 100), happiness: rng.int(60, 90), smarts: stat(), looks: stat(), morality: rng.int(45, 70) },
    money: 0,
    fame: 0,
    flags: { lang_uz: o.lang === 'uz' ? 1 : 0, lang_ru: o.lang === 'ru' ? 1 : 0 },
    career: null,
    lastCareer: null,
    careerYears: 0,
    careerLevel: 0,
    education: 'none',
    pathScores: {},
    rel: { partner: null, married: false, marriages: 0, exes: 0, lovers: 0, children: [], parentsAlive: rng.chance(0.85) ? 2 : 1, friends: 0 },
    prison: { yearsLeft: 0, totalYears: 0, convictions: 0 },
    hasHome: true,
    inv: Inv.emptyInventory(),
    diary: [{ age: 0, entries: [] }],
    pending: [],
    seen: {},
    death: null,
    unlocked: [],
  };
  s.flags.rich_family = rng.chance(0.15) ? 1 : 0;
  s.flags.poor_family = !s.flags.rich_family && rng.chance(0.3) ? 1 : 0;
  line(s, 'born', { name: s.name });
  const r = Inv.addItem(s.inv, 'rattle', true);
  s.inv = r.inv;
  s.seed = rng.seed;
  return s;
}

/* ---------------- diary helpers ---------------- */

function page(s: LifeState) {
  let p = s.diary[s.diary.length - 1];
  if (!p || p.age !== s.age) {
    p = { age: s.age, entries: [] };
    s.diary.push(p);
  }
  return p;
}

function line(s: LifeState, k: string, p?: Params) {
  page(s).entries.push(p ? { k, p } : { k });
}

/* ---------------- events ---------------- */

export function langOf(s: LifeState): Lang {
  return s.flags.lang_uz ? 'uz' : s.flags.lang_ru ? 'ru' : 'en';
}

function eventWeight(ev: GameEvent, s: LifeState): number {
  const w = ev.weight ?? 10;
  return typeof w === 'function' ? w(s) : w;
}

export function eligible(ev: GameEvent, s: LifeState): boolean {
  if (s.age < ev.minAge || s.age > ev.maxAge) return false;
  const jail = inPrison(s);
  if (ev.prison === true ? !jail : ev.prison === 'any' ? false : jail) return false;
  if (ev.once && s.seen[ev.id]) return false;
  if (s.pending.includes(ev.id)) return false;
  if (ev.cond && !ev.cond(s)) return false;
  return eventWeight(ev, s) > 0;
}

export function choiceAvailable(c: Choice, s: LifeState): boolean {
  if (c.item && !hasItem(s, c.item)) return false;
  return !c.req || c.req(s);
}

/** Choices the player can see for an event, with their original index (kept in the diary). */
export function visibleChoices(s: LifeState, ev: GameEvent): { choice: Choice; index: number }[] {
  return (ev.choices ?? []).map((choice, index) => ({ choice, index })).filter((x) => choiceAvailable(x.choice, s));
}

export function currentEvent(s: LifeState): GameEvent | null {
  return s.pending.length ? EVENT_MAP[s.pending[0]] ?? null : null;
}

function rollOutcome(outcomes: Outcome[], s: LifeState, rng: Rng): number {
  const idx = outcomes.map((_, i) => i);
  const picked = rng.weighted(idx, (i) => {
    const w = outcomes[i].w ?? 1;
    return typeof w === 'function' ? w(s) : w;
  });
  return picked ?? 0;
}

/* ---------------- effects ---------------- */

function newPerson(s: LifeState, rng: Rng, gender?: Gender): { name: string; gender: Gender; love: number } {
  const g: Gender = gender ?? (s.gender === 'm' ? 'f' : 'm');
  return { name: randomName(langOf(s), g, rng.next()), gender: g, love: rng.int(55, 80) };
}

function give(s: LifeState, id: string) {
  const r = Inv.addItem(s.inv, id, s.hasHome);
  s.inv = r.inv;
  const p = { item: id };
  if (r.placed.where === 'lost') line(s, 'item_lost', p);
  else if (r.placed.where === 'stash') line(s, 'item_stash', p);
}

function take(s: LifeState, id: string) {
  s.inv = Inv.removeItem(s.inv, id, s.hasHome).inv;
}

export function sendToPrison(s: LifeState, years: number, rng: Rng) {
  if (years <= 0) return;
  if (!inPrison(s)) s.inv = Inv.confiscate(s.inv);
  s.prison.yearsLeft += years;
  s.prison.convictions += 1;
  if (s.career) s.lastCareer = s.career;
  s.career = null;
  s.flags.ever_jailed = 1;
  line(s, 'jailed', { years });
  if (s.rel.partner && rng.chance(s.rel.married ? 0.35 : 0.6)) {
    line(s, 'partner_left', { partner: s.rel.partner.name });
    s.rel.partner = null;
    if (s.rel.married) s.rel.married = false;
    s.rel.exes += 1;
    take(s, 'ring');
  }
}

function releaseFromPrison(s: LifeState) {
  s.prison.yearsLeft = 0;
  s.inv = Inv.release(s.inv);
  s.flags.ex_con = 1;
  line(s, 'released');
}

export function applyEffect(s: LifeState, fx: Effect | undefined, rng: Rng) {
  if (!fx) return;
  if (fx.stats) for (const k of Object.keys(fx.stats) as StatKey[]) s.stats[k] = clamp(s.stats[k] + (fx.stats[k] ?? 0));
  if (fx.money) s.money += fx.money;
  if (fx.fame) s.fame = clamp(s.fame + fx.fame);
  fx.set?.forEach((f) => (s.flags[f] = 1));
  fx.unset?.forEach((f) => delete s.flags[f]);
  fx.inc?.forEach((f) => (s.flags[f] = (s.flags[f] ?? 0) + 1));
  fx.take?.forEach((id) => take(s, id));
  fx.give?.forEach((id) => give(s, id));
  fx.wear?.forEach((id) => {
    if (!Inv.owns(s.inv, id)) give(s, id);
    const r = Inv.equip(s.inv, id, s.hasHome);
    if (r.ok) s.inv = r.inv;
  });
  if (fx.education) s.education = fx.education;
  if (fx.home !== undefined) s.hasHome = fx.home;
  if (fx.path) for (const [p, v] of Object.entries(fx.path)) s.pathScores[p as keyof typeof s.pathScores] = (s.pathScores[p as keyof typeof s.pathScores] ?? 0) + (v ?? 0);
  if (fx.career !== undefined) {
    if (s.career) s.lastCareer = s.career;
    s.career = fx.career;
    s.careerYears = 0;
    s.careerLevel = 0;
    if (fx.career) {
      s.lastCareer = fx.career;
      s.pathScores[fx.career] = (s.pathScores[fx.career] ?? 0) + 5;
    }
  }
  if (fx.careerLevel) s.careerLevel = Math.max(0, s.careerLevel + fx.careerLevel);
  if (fx.friends) s.rel.friends = Math.max(0, s.rel.friends + fx.friends);
  if (fx.partner) {
    const r = s.rel;
    switch (fx.partner) {
      case 'new':
        if (r.partner) r.exes += 1;
        r.partner = newPerson(s, rng);
        r.married = false;
        r.lovers += 1;
        break;
      case 'leave':
        if (r.partner) r.exes += 1;
        r.partner = null;
        if (r.married) take(s, 'ring');
        r.married = false;
        break;
      case 'marry':
        if (!r.partner) r.partner = newPerson(s, rng);
        r.married = true;
        r.marriages += 1;
        give(s, 'ring');
        break;
      case 'divorce':
        if (r.partner) r.exes += 1;
        r.partner = null;
        r.married = false;
        if (s.money > 0) s.money = Math.round(s.money * 0.6);
        take(s, 'ring');
        s.flags.divorced = (s.flags.divorced ?? 0) + 1;
        break;
      case 'widow':
        r.partner = null;
        r.married = false;
        s.flags.widowed = 1;
        break;
    }
  }
  if (fx.love && s.rel.partner) s.rel.partner.love = clamp(s.rel.partner.love + fx.love);
  if (fx.child) s.rel.children.push(newPerson(s, rng, rng.chance(0.5) ? 'm' : 'f'));
  if (fx.parentDies && s.rel.parentsAlive > 0) s.rel.parentsAlive -= 1;
  if (fx.jail) sendToPrison(s, typeof fx.jail === 'function' ? fx.jail(s) : fx.jail, rng);
  if (fx.release && inPrison(s)) releaseFromPrison(s);
  fx.run?.(s, rng);
  if (fx.die) die(s, fx.die);
  else if (s.stats.health <= 0 && s.alive) die(s, inPrison(s) ? 'in_prison' : 'illness');
}

/* ---------------- death ---------------- */

export function die(s: LifeState, cause: DeathCause) {
  if (!s.alive) return;
  s.alive = false;
  s.death = { cause, age: s.age };
  s.pending = [];
  line(s, `death_${cause}`);
}

export function mortality(s: LifeState): number {
  if (s.age >= MAX_AGE) return 1;
  const base = s.age < 5 ? 0.0015 : 0.0004 * Math.exp(0.09 * (s.age - 30));
  const h = s.stats.health;
  const factor = h >= 50 ? 1 - (h - 50) / 100 : 1 + (50 - h) / 10;
  return Math.min(0.95, base * factor);
}

function naturalCause(s: LifeState, rng: Rng): DeathCause {
  if (inPrison(s)) return 'in_prison';
  const causes: [DeathCause, number][] = [
    ['old_age', s.age >= 70 ? 4 + (s.stats.health > 40 ? 6 : 0) : 0],
    ['illness', 3],
    ['heart', 1 + (s.age > 50 ? 2 : 0) + (flag(s, 'drinker') ? 2 : 0)],
    ['cancer', 1 + (flag(s, 'smoker') ? 4 : 0)],
    ['accident', s.age < 60 ? 2 : 1],
    ['overdose', flag(s, 'addict') ? 5 : 0],
  ];
  return rng.weighted(causes, (c) => c[1])?.[0] ?? 'illness';
}

/* ---------------- the yearly step ---------------- */

/** Turn the page: one year passes. Requires all pending choices to be made. */
export function advanceYear(s0: LifeState): LifeState {
  if (!s0.alive) return s0;
  if (s0.pending.length) throw new Error('Resolve pending events first');
  const s = clone(s0);
  const rng = new Rng(s.seed);
  s.age += 1;
  page(s);

  // Body and mind drift with age and habits.
  if (s.age >= 50) s.stats.health = clamp(s.stats.health - rng.int(0, 2) - (s.age > 70 ? 1 : 0));
  else if (s.stats.health < 75) s.stats.health = clamp(s.stats.health + 2); // young bodies heal
  if (s.age >= 40 && rng.chance(0.3)) s.stats.looks = clamp(s.stats.looks - 1);
  if (flag(s, 'smoker')) s.stats.health = clamp(s.stats.health - 1);
  if (flag(s, 'drinker')) s.stats.health = clamp(s.stats.health - 1);
  if (flag(s, 'addict')) s.stats.health = clamp(s.stats.health - 3);
  if (s.age <= 18 && rng.chance(0.5)) s.stats.smarts = clamp(s.stats.smarts + 1);
  s.stats.happiness = clamp(s.stats.happiness + Math.sign(55 - s.stats.happiness));

  if (inPrison(s)) {
    s.prison.yearsLeft -= 1;
    s.prison.totalYears += 1;
    s.stats.happiness = clamp(s.stats.happiness - 3);
    if (s.prison.yearsLeft <= 0) releaseFromPrison(s);
    else line(s, 'prison_year', { left: s.prison.yearsLeft });
  } else {
    yearOfWork(s, rng);
  }

  // Parents grow old.
  if (s.rel.parentsAlive > 0 && s.age > 25 && rng.chance(0.012 * (s.age - 20) / 5)) {
    s.rel.parentsAlive -= 1;
    s.stats.happiness = clamp(s.stats.happiness - 10);
    line(s, 'parent_died');
  }

  // Love fades or grows.
  const p = s.rel.partner;
  if (p) {
    p.love = clamp(p.love + rng.int(-4, 3) + (s.stats.happiness > 60 ? 1 : 0));
    if (p.love < 15 && !inPrison(s)) {
      line(s, 'partner_left', { partner: p.name });
      applyEffect(s, { partner: s.rel.married ? 'divorce' : 'leave', stats: { happiness: -10 } }, rng);
    }
  }

  // Natural death.
  if (s.stats.health <= 0 || rng.chance(mortality(s))) {
    die(s, s.age >= MAX_AGE ? 'old_age' : naturalCause(s, rng));
    s.seed = rng.seed;
    return s;
  }

  pickEvents(s, rng);
  if (!page(s).entries.length && !s.pending.length) line(s, 'quiet_year');
  s.seed = rng.seed;
  return s;
}

function yearOfWork(s: LifeState, rng: Rng) {
  if (s.career) {
    const def = CAREERS[s.career];
    const pay = salaryOf(s.career, s.careerLevel);
    s.money += pay;
    s.careerYears += 1;
    s.stats.happiness = clamp(s.stats.happiness - Math.floor(def.stress / 2));
    if (pay > 0 && s.careerYears % 5 === 0) line(s, 'salary', { amount: pay });
    if (def.illegal && rng.chance(0.07 + (s.careerLevel * 0.01))) {
      line(s, 'arrested_career');
      sendToPrison(s, rng.int(2, 8), rng);
      return;
    }
    if (s.age >= 65 && s.career !== 'mafia' && rng.chance(0.4)) {
      s.career = null;
      s.flags.retired = 1;
      line(s, 'retire');
    }
  } else if (flag(s, 'retired')) {
    s.money += 12000;
  }
  // Cost of living for adults who left home.
  if (s.age >= 18 && flag(s, 'left_home')) {
    s.money -= 9000 + 3000 * s.rel.children.length + (s.hasHome ? 0 : -6000);
  }
  if (s.money < -60000 && s.hasHome) {
    s.hasHome = false;
    line(s, 'bankrupt');
    s.stats.happiness = clamp(s.stats.happiness - 15);
    if (!s.career) s.pathScores.homeless = (s.pathScores.homeless ?? 0) + 10;
  }
}

function pickEvents(s: LifeState, rng: Rng) {
  const r = rng.next();
  const count = s.age <= 2 ? 1 : r < 0.45 ? 1 : r < 0.92 ? 2 : 3;
  for (let i = 0; i < count && s.alive; i++) {
    const pool = EVENTS.filter((e) => eligible(e, s));
    const ev = rng.weighted(pool, (e) => eventWeight(e, s));
    if (!ev) break;
    s.seen[ev.id] = (s.seen[ev.id] ?? 0) + 1;
    if (ev.auto && !ev.choices?.length) {
      const o = rollOutcome(ev.auto, s, rng);
      page(s).entries.push({ e: ev.id, o, p: params(s) });
      applyEffect(s, ev.auto[o].fx, rng);
    } else {
      s.pending.push(ev.id);
    }
  }
}

/** The player picks a choice (by its original index) for the first pending event. */
export function choose(s0: LifeState, choiceIndex: number): LifeState {
  const ev = currentEvent(s0);
  if (!ev || !s0.alive) return s0;
  const choice = ev.choices?.[choiceIndex];
  if (!choice || !choiceAvailable(choice, s0)) throw new Error(`Choice ${choiceIndex} not available for ${ev.id}`);
  const s = clone(s0);
  const rng = new Rng(s.seed);
  s.pending.shift();
  const o = rollOutcome(choice.outcomes, s, rng);
  page(s).entries.push({ e: ev.id, c: choiceIndex, o, p: params(s) });
  applyEffect(s, choice.outcomes[o].fx, rng);
  // Drop pending events that no longer make sense (e.g. hero got jailed or died).
  s.pending = s.pending.filter((id) => {
    const e = EVENT_MAP[id];
    return e && (e.prison === 'any' || !!e.prison === inPrison(s));
  });
  s.seed = rng.seed;
  return s;
}

/** Convenience for tests/simulations: picks random available choices until the life ends. */
export function autoplay(s: LifeState, pick: (n: number) => number = () => 0, maxSteps = 2000): LifeState {
  let cur = s;
  for (let i = 0; i < maxSteps && cur.alive; i++) {
    if (cur.pending.length) {
      const ev = currentEvent(cur)!;
      const vis = visibleChoices(cur, ev);
      cur = choose(cur, vis[pick(vis.length) % vis.length].index);
    } else cur = advanceYear(cur);
  }
  return cur;
}

export { item as itemDef };
