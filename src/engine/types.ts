import type { L, Params } from '../i18n/lang';
export type { L };

export type Gender = 'm' | 'f';

export const COUNTRIES = ['us', 'ru', 'uz', 'tr', 'de', 'br', 'es', 'fr'] as const;
export type CountryId = (typeof COUNTRIES)[number];

/** Text that can differ by the hero's gender: `ruF` (Russian) or `<key>.f` in translation tables. */
export type GL = L;

export type StatKey = 'health' | 'happiness' | 'smarts' | 'looks' | 'morality';
export type Stats = Record<StatKey, number>;
export const STAT_KEYS: StatKey[] = ['health', 'happiness', 'smarts', 'looks', 'morality'];

export const PATHS = [
  'doctor', 'lawyer', 'programmer', 'scientist', 'teacher',
  'artist', 'musician', 'writer', 'actor', 'athlete',
  'soldier', 'police', 'business', 'politician', 'chef',
  'farmer', 'worker', 'thief', 'mafia', 'homeless',
] as const;
export type PathId = (typeof PATHS)[number];

export const DEATH_CAUSES = [
  'old_age', 'illness', 'heart', 'cancer', 'accident',
  'murdered', 'overdose', 'in_prison', 'war', 'adventure',
] as const;
export type DeathCause = (typeof DEATH_CAUSES)[number];

export const LEGACIES = ['forgotten', 'humble', 'beloved', 'notorious', 'wealthy', 'legendary'] as const;
export type Legacy = (typeof LEGACIES)[number];

export type Education = 'none' | 'school' | 'university' | 'dropout';

export interface Person {
  name: string;
  gender: Gender;
  /** 0..100 */
  love: number;
  /** For children: the parent's age when they were born. */
  bornAt?: number;
}

/** One finished life in a family line. */
export interface Ancestor {
  name: string;
  gender: Gender;
  age: number;
  ending: string;
}

export interface Relationships {
  partner: Person | null;
  married: boolean;
  marriages: number;
  exes: number;
  lovers: number;
  children: Person[];
  parentsAlive: number;
  friends: number;
}

export interface Prison {
  monthsLeft: number;
  totalMonths: number;
  convictions: number;
}

/* ---------- Inventory ---------- */

export type WearSlot = 'legs' | 'torso' | 'waist' | 'outer' | 'shoulder' | 'back';
export const WEAR_SLOTS: WearSlot[] = ['torso', 'legs', 'waist', 'outer', 'shoulder', 'back'];

/** Marker stored in the second hand while a two-handed item is held. */
export const BOTH_HANDS = '#both';

export interface InventoryState {
  worn: Partial<Record<WearSlot, string>>;
  /** slotId -> itemId (or BOTH_HANDS). Slot ids: hand.0, hand.1, <wearSlot>.<n> */
  slots: Record<string, string | null>;
  /** Things kept at home. Only usable when the hero has a home. */
  stash: string[];
  /** Taken away at the prison gate, returned on release. */
  confiscated: { worn: Partial<Record<WearSlot, string>>; slots: Record<string, string | null> } | null;
}

/* ---------- Diary ---------- */

export type DiaryEntry =
  | { e: string; c?: number; o?: number; p?: Params; m?: number; d?: Delta }
  | { k: string; p?: Params; m?: number };

/** What a choice changed, shown under the outcome ("❤️ +5 · 💵 −$200"). */
export type Delta = Partial<Record<StatKey | 'money' | 'fame', number>>;

export interface DiaryYear {
  age: number;
  entries: DiaryEntry[];
}

/** Entries carry the month they happened in (m, 0..11). */

/* ---------- Life state (the save file) ---------- */

export interface LifeState {
  v: 1;
  seed: number;
  name: string;
  gender: Gender;
  country: CountryId;
  age: number;
  /** Current month 0..11 (0 = January). */
  month: number;
  birthMonth: number;
  /** Months lived. */
  t: number;
  alive: boolean;
  stats: Stats;
  money: number;
  fame: number;
  flags: Record<string, number>;
  career: PathId | null;
  lastCareer: PathId | null;
  careerYears: number;
  careerLevel: number;
  education: Education;
  pathScores: Partial<Record<PathId, number>>;
  rel: Relationships;
  prison: Prison;
  hasHome: boolean;
  inv: InventoryState;
  diary: DiaryYear[];
  /** Events waiting for the player's choice this year, oldest first. */
  pending: string[];
  seen: Record<string, number>;
  death: { cause: DeathCause; age: number } | null;
  /** Family line: 1 = first life, 2 = playing as a child of a finished life... */
  gen?: number;
  /** Earlier lives of this family, oldest first. */
  family?: Ancestor[];
  /** Achievements unlocked during this life (ids). */
  unlocked: string[];
  /** Innate traits (see traits.ts). */
  traits?: string[];
  /** Set for the daily life: its date key, e.g. "2026-12-06". */
  daily?: string;
}

/* ---------- Content ---------- */

export interface Effect {
  stats?: Partial<Stats>;
  money?: number;
  fame?: number;
  /** flags to set to 1 */
  set?: string[];
  unset?: string[];
  /** flags to increment */
  inc?: string[];
  give?: string[];
  take?: string[];
  wear?: string[];
  career?: PathId | null;
  careerLevel?: number;
  path?: Partial<Record<PathId, number>>;
  education?: Education;
  home?: boolean;
  partner?: 'new' | 'leave' | 'marry' | 'divorce' | 'widow';
  love?: number;
  child?: boolean;
  friends?: number;
  parentDies?: boolean;
  /** Years in prison; a function can compute them from the state. */
  jail?: number | ((s: LifeState) => number);
  release?: boolean;
  die?: DeathCause;
  /** Escape hatch for logic that does not fit the fields above. */
  run?: (s: LifeState, rng: { next(): number; int(a: number, b: number): number }) => void;
}

export interface Outcome {
  /** Relative weight; may depend on the state (e.g. success grows with smarts). */
  w?: number | ((s: LifeState) => number);
  text: GL;
  fx?: Effect;
}

export interface Choice {
  text: GL;
  /** Choice is shown only if this returns true. */
  req?: (s: LifeState) => boolean;
  /** Choice needs this item on the hero (hands, pockets, bag). */
  item?: string;
  outcomes: Outcome[];
}

export interface GameEvent {
  id: string;
  minAge: number;
  maxAge: number;
  weight?: number | ((s: LifeState) => number);
  /** Only in these birth countries. */
  countries?: CountryId[];
  /** true: only in prison. false/undefined: only outside. 'any': both. */
  prison?: boolean | 'any';
  cond?: (s: LifeState) => boolean;
  /** A memory: the past comes back (shown with ↺ in the diary). */
  echo?: boolean;
  text: GL;
  /** No choices = happens automatically, first outcome list is rolled. */
  choices?: Choice[];
  auto?: Outcome[];
}
