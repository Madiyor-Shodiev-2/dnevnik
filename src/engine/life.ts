import type { Params } from '../i18n/lang';
import { CAREERS, salaryOf } from '../content/careers';
import { country, randomName } from '../content/countries';
import { EVENT_MAP, EVENTS } from '../content/events';
import { JOBS } from '../content/jobs';
import * as Inv from './inventory';
import { Rng } from './rng';
import { hasTrait, rollTraits, TRAIT_MAP } from './traits';
import type { Choice, CountryId, DeathCause, Effect, Gender, GameEvent, DiaryEntry, Delta, LifeState, Outcome, PathId, StatKey } from './types';

export const MAX_AGE = 100;

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));
const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, Math.round(v)));

export function inPrison(s: LifeState): boolean {
  return s.prison.monthsLeft > 0;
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
    exam: country(s.country).exam,
  };
}

/* ---------------- creation ---------------- */

export interface NewLifeOptions {
  name: string;
  gender: Gender;
  country: CountryId;
  seed?: number;
  /** A trait passed down from a parent. */
  inherit?: string;
  daily?: string;
}

export function createLife(o: NewLifeOptions): LifeState {
  const rng = new Rng(o.seed ?? Math.floor(Math.random() * 2 ** 31));
  const stat = () => rng.int(25, 85);
  const birthMonth = rng.int(0, 11);
  const s: LifeState = {
    v: 1,
    seed: 0,
    name: o.name.trim() || randomName(o.country, o.gender, rng.next()),
    gender: o.gender,
    country: o.country,
    age: 0,
    month: birthMonth,
    birthMonth,
    t: 0,
    alive: true,
    stats: { health: rng.int(60, 100), happiness: rng.int(60, 90), smarts: stat(), looks: stat(), morality: rng.int(45, 70) },
    money: 0,
    fame: 0,
    flags: {},
    career: null,
    lastCareer: null,
    careerYears: 0,
    careerLevel: 0,
    education: 'none',
    pathScores: {},
    rel: { partner: null, married: false, marriages: 0, exes: 0, lovers: 0, children: [], parentsAlive: rng.chance(0.85) ? 2 : 1, friends: 0 },
    prison: { monthsLeft: 0, totalMonths: 0, convictions: 0 },
    hasHome: true,
    inv: Inv.emptyInventory(),
    diary: [{ age: 0, entries: [] }],
    pending: [],
    seen: {},
    death: null,
    unlocked: [],
  };
  s.traits = rollTraits(rng, o.inherit);
  for (const id of s.traits) for (const [k, v] of Object.entries(TRAIT_MAP[id].stats ?? {})) s.stats[k as StatKey] = clamp(s.stats[k as StatKey] + v);
  if (o.daily) s.daily = o.daily;
  s.flags.rich_family = rng.chance(0.15) ? 1 : 0;
  s.flags.poor_family = !s.flags.rich_family && rng.chance(0.3) ? 1 : 0;
  line(s, 'born', { name: s.name });
  s.inv = Inv.addItem(s.inv, 'rattle', true).inv;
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

export function line(s: LifeState, k: string, p?: Params) {
  page(s).entries.push(p ? { k, p, m: s.month } : { k, m: s.month });
}

/* ---------------- events ---------------- */

function eventWeight(ev: GameEvent, s: LifeState): number {
  const w = ev.weight ?? 10;
  return typeof w === 'function' ? w(s) : w;
}

/** Events never repeat within one life. */
export function eligible(ev: GameEvent, s: LifeState): boolean {
  if (s.seen[ev.id] || s.pending.includes(ev.id)) return false;
  if (s.age < ev.minAge || s.age > ev.maxAge) return false;
  if (ev.countries && !ev.countries.includes(s.country)) return false;
  const jail = inPrison(s);
  if (ev.prison === true ? !jail : ev.prison === 'any' ? false : jail) return false;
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

function newPerson(s: LifeState, rng: Rng, gender?: Gender) {
  const g: Gender = gender ?? (s.gender === 'm' ? 'f' : 'm');
  return { name: randomName(s.country, g, rng.next()), gender: g, love: rng.int(55, 80) };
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
  s.prison.monthsLeft += Math.round(years * 12);
  s.prison.convictions += 1;
  if (s.career) s.lastCareer = s.career;
  s.career = null;
  s.flags.ever_jailed = 1;
  line(s, 'jailed', { years });
  if (s.rel.partner && rng.chance(s.rel.married ? 0.35 : 0.6)) {
    line(s, 'partner_left', { partner: s.rel.partner.name });
    s.rel.partner = null;
    s.rel.married = false;
    s.rel.exes += 1;
    take(s, 'ring');
  }
}

function releaseFromPrison(s: LifeState) {
  s.prison.monthsLeft = 0;
  s.inv = Inv.release(s.inv);
  s.flags.ex_con = 1;
  line(s, 'released');
}

function setCareer(s: LifeState, c: PathId | null) {
  if (s.career) s.lastCareer = s.career;
  s.career = c;
  s.careerYears = 0;
  s.careerLevel = 0;
  if (c) {
    s.lastCareer = c;
    s.pathScores[c] = (s.pathScores[c] ?? 0) + 5;
  }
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
  if (fx.path) for (const [p, v] of Object.entries(fx.path)) s.pathScores[p as PathId] = (s.pathScores[p as PathId] ?? 0) + (v ?? 0);
  if (fx.career !== undefined) setCareer(s, fx.career);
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
  if (fx.child) s.rel.children.push({ ...newPerson(s, rng, rng.chance(0.5) ? 'm' : 'f'), bornAt: s.age });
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

/** Yearly chance to die, checked on the birthday. */
export function mortality(s: LifeState): number {
  if (s.age >= MAX_AGE) return 1;
  const base = s.age < 5 ? 0.0015 : 0.0004 * Math.exp(0.09 * (s.age - 30));
  const h = s.stats.health;
  const factor = h >= 50 ? 1 - (h - 50) / 100 : 1 + (50 - h) / 10;
  const t = (hasTrait(s, 'sickly') ? 1.4 : 1) * (hasTrait(s, 'lucky') ? 0.85 : 1);
  return Math.min(0.95, base * factor * t);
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

/* ---------------- time ---------------- */

/** Chance that something happens in a given month. */
function eventChance(s: LifeState): number {
  if (s.age < 3) return 0.08;
  if (s.age < 6) return 0.15;
  return inPrison(s) ? 0.2 : 0.3;
}

function monthOfLife(s: LifeState, rng: Rng) {
  // Money flows monthly.
  if (!inPrison(s)) {
    if (s.career) s.money += Math.round(salaryOf(s.career, s.careerLevel) / 12);
    else if (flag(s, 'retired')) s.money += 1000;
    const spend = hasTrait(s, 'thrifty') ? 0.8 : hasTrait(s, 'spender') ? 1.25 : 1;
    if (s.age >= 18 && flag(s, 'left_home')) s.money -= Math.round((spend * (9000 + 3000 * s.rel.children.length - (s.hasHome ? 0 : 6000))) / 12);
    if (s.money < -60000 && s.hasHome) {
      s.hasHome = false;
      line(s, 'bankrupt');
      s.stats.happiness = clamp(s.stats.happiness - 15);
      if (!s.career) s.pathScores.homeless = (s.pathScores.homeless ?? 0) + 10;
    }
  } else {
    s.prison.monthsLeft -= 1;
    s.prison.totalMonths += 1;
    if (s.prison.monthsLeft <= 0) releaseFromPrison(s);
  }
}

function birthday(s: LifeState, rng: Rng) {
  s.age += 1;
  page(s);
  // Body and mind drift with age and habits.
  if (s.age >= 50 && !(hasTrait(s, 'strong') && rng.chance(0.5))) s.stats.health = clamp(s.stats.health - rng.int(0, 2) - (s.age > 70 ? 1 : 0));
  else if (s.stats.health < 75) s.stats.health = clamp(s.stats.health + 2);
  if (s.age >= 40 && rng.chance(hasTrait(s, 'beauty') ? 0.15 : 0.3)) s.stats.looks = clamp(s.stats.looks - 1);
  if (flag(s, 'smoker')) s.stats.health = clamp(s.stats.health - 1);
  if (flag(s, 'drinker')) s.stats.health = clamp(s.stats.health - 1);
  if (flag(s, 'addict')) s.stats.health = clamp(s.stats.health - 3);
  if (s.age <= (hasTrait(s, 'genius') ? 25 : 18) && rng.chance(0.5)) s.stats.smarts = clamp(s.stats.smarts + 1);
  const mood = hasTrait(s, 'cheerful') ? 70 : hasTrait(s, 'gloomy') ? 40 : 55;
  s.stats.happiness = clamp(s.stats.happiness + Math.sign(mood - s.stats.happiness));

  if (inPrison(s)) {
    s.stats.happiness = clamp(s.stats.happiness - 3);
    line(s, 'prison_year', { left: Math.ceil(s.prison.monthsLeft / 12) });
  } else if (s.career) {
    const def = CAREERS[s.career];
    s.careerYears += 1;
    s.stats.happiness = clamp(s.stats.happiness - Math.floor(def.stress / 2));
    if (s.careerYears % 5 === 0) line(s, 'salary', { amount: salaryOf(s.career, s.careerLevel) });
    if (def.illegal && rng.chance((0.07 + s.careerLevel * 0.01) * (hasTrait(s, 'lucky') ? 0.5 : 1))) {
      line(s, 'arrested_career');
      sendToPrison(s, rng.int(2, 8), rng);
    } else if (s.age >= 65 && s.career !== 'mafia' && rng.chance(0.4)) {
      s.career = null;
      s.flags.retired = 1;
      line(s, 'retire');
    }
  }

  // Parents grow old.
  if (s.rel.parentsAlive > 0 && s.age > 25 && rng.chance((0.012 * (s.age - 20)) / 5)) {
    s.rel.parentsAlive -= 1;
    s.stats.happiness = clamp(s.stats.happiness - 10);
    line(s, 'parent_died');
  }

  // Love fades or grows.
  const p = s.rel.partner;
  if (p) {
    p.love = clamp(p.love + rng.int(-4, 3) + (s.stats.happiness > 60 ? 1 : 0) + (hasTrait(s, 'charmer') ? 1 : 0));
    if (p.love < 15 && !inPrison(s)) {
      line(s, 'partner_left', { partner: p.name });
      applyEffect(s, { partner: s.rel.married ? 'divorce' : 'leave', stats: { happiness: -10 } }, rng);
    }
  }

  if (s.stats.health <= 0 || rng.chance(mortality(s))) {
    die(s, s.age >= MAX_AGE ? 'old_age' : naturalCause(s, rng));
    return;
  }
  line(s, s.age < 13 ? 'bday_child' : s.age < 20 ? 'bday_teen' : s.age < 60 ? 'bday_adult' : 'bday_old', { age: s.age });
}

function pickEvent(s: LifeState, rng: Rng): boolean {
  const pool = EVENTS.filter((e) => eligible(e, s));
  const ev = rng.weighted(pool, (e) => eventWeight(e, s));
  if (!ev) return false;
  s.seen[ev.id] = 1;
  if (ev.auto && !ev.choices?.length) {
    const o = rollOutcome(ev.auto, s, rng);
    page(s).entries.push({ e: ev.id, o, p: params(s), m: s.month });
    applyEffect(s, ev.auto[o].fx, rng);
  } else {
    s.pending.push(ev.id);
  }
  return true;
}

/**
 * Turn the page. Time moves month by month; quiet months pass by themselves.
 * Stops when something happens (an event, a choice to make), on the birthday, or at death.
 */
export function advance(s0: LifeState): LifeState {
  if (!s0.alive) return s0;
  if (s0.pending.length) throw new Error('Resolve pending events first');
  const s = clone(s0);
  const rng = new Rng(s.seed);
  for (let i = 0; i < 12 && s.alive; i++) {
    const before = page(s).entries.length;
    s.month = (s.month + 1) % 12;
    s.t += 1;
    monthOfLife(s, rng);
    if (s.month === s.birthMonth) {
      birthday(s, rng);
      if (!s.alive) break;
      if (rng.chance(eventChance(s))) pickEvent(s, rng);
      break;
    }
    if (rng.chance(eventChance(s)) && pickEvent(s, rng)) break;
    if (page(s).entries.length > before) break; // a line was written (release, bankruptcy...)
  }
  s.seed = rng.seed;
  return s;
}

/** @deprecated kept for tests: one call = one page turn. */
export const advanceYear = advance;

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
  const entry: DiaryEntry = { e: ev.id, c: choiceIndex, o, p: params(s), m: s.month };
  page(s).entries.push(entry);
  const before = { ...s.stats, money: s.money, fame: s.fame };
  applyEffect(s, choice.outcomes[o].fx, rng);
  const after = { ...s.stats, money: s.money, fame: s.fame };
  const d: Delta = {};
  for (const k of Object.keys(after) as (keyof typeof after)[]) {
    const diff = Math.round(after[k] - before[k]);
    if (diff) d[k] = diff;
  }
  if (Object.keys(d).length) (entry as { d?: Delta }).d = d;
  s.pending = s.pending.filter((id) => {
    const e = EVENT_MAP[id];
    return e && (e.prison === 'any' || !!e.prison === inPrison(s));
  });
  s.seed = rng.seed;
  return s;
}

/* ---------------- generations ---------------- */

/** How old a child of a finished life is now. */
export function childAge(parent: LifeState, i: number): number {
  const c = parent.rel.children[i];
  const at = parent.death?.age ?? parent.age;
  return Math.max(0, at - (c?.bornAt ?? Math.max(0, at - 25)));
}

/** Children who can carry the diary on (alive and not too old). */
export function heirs(parent: LifeState): number[] {
  if (parent.alive) return [];
  return parent.rel.children.map((_, i) => i).filter((i) => childAge(parent, i) <= 80);
}

/** Continue the family: a new life as the parent's child, at the child's current age, with an inheritance. */
export function createHeir(parent: LifeState, childIndex: number, endingId: string, seed?: number): LifeState {
  const child = parent.rel.children[childIndex];
  if (!child || parent.alive) throw new Error('No heir to continue with');
  const pass = parent.traits?.length ? new Rng((parent.seed ^ (childIndex * 0x9e3779b1)) >>> 0) : null;
  const inherit = pass && pass.chance(0.5) ? pass.pick(parent.traits!) : undefined;
  const s = createLife({ name: child.name, gender: child.gender, country: parent.country, seed, inherit });
  const rng = new Rng(s.seed);
  const age = childAge(parent, childIndex);
  s.age = age;
  s.t = age * 12;
  s.diary = [{ age, entries: [] }];
  s.stats.smarts = clamp(Math.round((s.stats.smarts + parent.stats.smarts) / 2));
  s.stats.looks = clamp(Math.round((s.stats.looks + parent.stats.looks) / 2));
  s.rel.parentsAlive = parent.rel.partner && parent.rel.married ? 1 : 0;
  s.rel.children = [];
  if (age >= 7) s.education = 'school';
  if (age >= 18) s.flags.left_home = 1;
  s.inv = Inv.emptyInventory();
  applyEffect(s, { wear: ['tshirt', age >= 6 ? 'jeans' : 'shorts'], give: ['photo'] }, rng);
  const share = Math.max(0, Math.floor(parent.money / Math.max(1, parent.rel.children.length)));
  s.money = share;
  s.hasHome = parent.hasHome;
  s.gen = (parent.gen ?? 1) + 1;
  s.family = [...(parent.family ?? []), { name: parent.name, gender: parent.gender, age: parent.death?.age ?? parent.age, ending: endingId }];
  line(s, parent.gender === 'f' ? 'heir_start_f' : 'heir_start_m', { name: s.name, parent: parent.name, n: s.gen });
  if (share > 0) line(s, 'heir_money', { amount: share });
  if (s.hasHome) line(s, 'heir_home');
  s.seed = rng.seed;
  return s;
}

/* ---------------- job search (an action, not an event) ---------------- */

export function canLookForJob(s: LifeState): boolean {
  return s.alive && !inPrison(s) && s.age >= 16 && !s.flags.student && !s.pending.length;
}

/** Applying takes the rest of the month: one try per month. */
export function jobTriedThisMonth(s: LifeState): boolean {
  return s.flags.job_try_t === s.t + 1;
}

export function applyForJob(s0: LifeState, jobId: string): { state: LifeState; hired: boolean } {
  const job = JOBS.find((j) => j.id === jobId);
  if (!job || !canLookForJob(s0) || jobTriedThisMonth(s0) || (job.req && !job.req(s0))) return { state: s0, hired: false };
  const s = clone(s0);
  const rng = new Rng(s.seed);
  s.flags.job_try_t = s.t + 1;
  const hired = rng.chance(job.chance(s));
  if (hired) {
    setCareer(s, job.career);
    applyEffect(s, job.fx, rng);
    if (job.career !== 'thief') s.flags.left_home = s.age >= 18 ? 1 : s.flags.left_home ?? 0;
    line(s, 'job_got', { job: job.career });
  } else {
    line(s, 'job_rejected', { job: job.career });
    s.stats.happiness = clamp(s.stats.happiness - 2);
  }
  s.seed = rng.seed;
  return { state: s, hired };
}

export function quitJob(s0: LifeState): LifeState {
  if (!s0.career || inPrison(s0)) return s0;
  const s = clone(s0);
  line(s, 'job_quit', { job: s.career! });
  setCareer(s, null);
  return s;
}

/** Convenience for tests/simulations: picks choices until the life ends. */
export function autoplay(s: LifeState, pick: (n: number) => number = () => 0, maxSteps = 5000): LifeState {
  let cur = s;
  for (let i = 0; i < maxSteps && cur.alive; i++) {
    if (cur.pending.length) {
      const ev = currentEvent(cur)!;
      const vis = visibleChoices(cur, ev);
      cur = choose(cur, vis[pick(vis.length) % vis.length].index);
    } else cur = advance(cur);
  }
  return cur;
}
