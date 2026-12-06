import type { Choice, Effect, GameEvent, GL, Outcome } from '../../engine/types';

/** en, ru, uz and optional Russian feminine form (used when the hero is a woman). */
export const L3 = (en: string, ru: string, uz: string, ruF?: string): GL => (ruF ? { en, ru, uz, ruF } : { en, ru, uz });
export const o = (text: GL, fx?: Effect, w?: Outcome['w']): Outcome => ({ text, fx, w });
export const c = (text: GL, outcomes: Outcome[], extra: Partial<Choice> = {}): Choice => ({ text, outcomes, ...extra });
export const ev = (e: GameEvent): GameEvent => e;
