import type { Rng } from './rng';
import type { LifeState, Stats } from './types';

/**
 * Innate traits: every life is born with two of them. They shift the starting stats
 * and quietly bend the rules of the whole life (see the hooks in life.ts).
 */
export interface TraitDef {
  id: string;
  icon: string;
  stats?: Partial<Stats>;
  /** Traits that can't come together. */
  not?: string[];
}

export const TRAITS: TraitDef[] = [
  { id: 'strong', icon: '💪', stats: { health: 15 }, not: ['sickly'] },
  { id: 'sickly', icon: '🤒', stats: { health: -20 }, not: ['strong'] },
  { id: 'genius', icon: '🧠', stats: { smarts: 20 } },
  { id: 'beauty', icon: '✨', stats: { looks: 20 } },
  { id: 'charmer', icon: '💘', stats: { looks: 5 } },
  { id: 'kind', icon: '🕊️', stats: { morality: 20 } },
  { id: 'lucky', icon: '🍀' },
  { id: 'cheerful', icon: '☀️', stats: { happiness: 10 }, not: ['gloomy'] },
  { id: 'gloomy', icon: '🌧️', stats: { happiness: -15, smarts: 5 }, not: ['cheerful'] },
  { id: 'thrifty', icon: '🪙', not: ['spender'] },
  { id: 'spender', icon: '🛍️', stats: { happiness: 5 }, not: ['thrifty'] },
];

export const TRAIT_MAP: Record<string, TraitDef> = Object.fromEntries(TRAITS.map((t) => [t.id, t]));

export function hasTrait(s: LifeState, id: string): boolean {
  return !!s.traits?.includes(id);
}

/** Two traits that don't contradict each other; `first` is kept if given (an inherited trait). */
export function rollTraits(rng: Rng, first?: string): string[] {
  const out: string[] = first && TRAIT_MAP[first] ? [first] : [];
  while (out.length < 2) {
    const t = rng.pick(TRAITS);
    if (out.includes(t.id) || out.some((o) => TRAIT_MAP[o].not?.includes(t.id))) continue;
    out.push(t.id);
  }
  return out;
}
