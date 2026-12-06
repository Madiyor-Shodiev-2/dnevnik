import { COUNTRIES } from './types';
import type { CountryId, Gender, LifeState } from './types';
import { Rng } from './rng';

/**
 * The daily life: everyone on Earth gets the same birth (country, gender, seed, traits)
 * and the same goal on the same day. Same choices give the same life.
 */
export interface DailyGoal {
  id: string;
  icon: string;
  /** Money goals are in dollars and shown in the local currency. */
  amount?: number;
  check: (s: LifeState) => boolean;
}

export const DAILY_GOALS: DailyGoal[] = [
  { id: 'age85', icon: '👵', check: (s) => s.age >= 85 },
  { id: 'million', icon: '💰', amount: 1_000_000, check: (s) => s.money >= 1_000_000 },
  { id: 'famous', icon: '⭐', check: (s) => s.fame >= 50 },
  { id: 'clean70', icon: '😇', check: (s) => s.prison.totalMonths === 0 && s.age >= 70 },
  { id: 'saint', icon: '🕊️', check: (s) => s.stats.morality >= 85 },
  { id: 'happy', icon: '😊', check: (s) => s.stats.happiness >= 80 },
  { id: 'kids2', icon: '👶', check: (s) => s.rel.children.length >= 2 },
  { id: 'onelove', icon: '💍', check: (s) => s.rel.marriages === 1 && s.rel.married },
  { id: 'convict80', icon: '⛓', check: (s) => s.prison.totalMonths > 0 && s.age >= 80 },
];

export const GOAL_MAP: Record<string, DailyGoal> = Object.fromEntries(DAILY_GOALS.map((g) => [g.id, g]));

/** Local calendar date, e.g. "2026-12-06". */
export function dailyKey(d: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function hash(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

export interface DailySetup {
  key: string;
  seed: number;
  gender: Gender;
  country: CountryId;
  goal: DailyGoal;
}

export function dailySetup(key: string = dailyKey()): DailySetup {
  const rng = new Rng(hash('dnevnik:' + key));
  const country = rng.pick(COUNTRIES);
  const gender: Gender = rng.chance(0.5) ? 'm' : 'f';
  const goal = rng.pick(DAILY_GOALS);
  return { key, seed: rng.int(1, 2 ** 31 - 1), gender, country, goal };
}

/** Days in a row with a reached goal, ending today (or yesterday if today isn't won yet). */
export function dailyStreak(results: Record<string, number> | undefined, today: Date = new Date()): number {
  if (!results) return 0;
  const d = new Date(today);
  if (!results[dailyKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (results[dailyKey(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
