import { checkLifeAchievements, checkMetaAchievements, Profile } from './achievements';
import { dailySetup } from './daily';
import { computeEnding, EndingResult } from './endings';
import { advanceYear, choose } from './life';
import type { LifeState } from './types';

export interface StepResult {
  state: LifeState;
  profile: Profile;
  newAchievements: string[];
  ending: EndingResult | null;
  /** ending ids discovered for the first time by this life */
  newEndings: string[];
}

/** Records achievements and, if the hero died, the ending. */
export function settle(state: LifeState, profile: Profile): StepResult {
  const r = { ...checkLifeAchievements(state, profile) };
  let { profile: p } = r;
  const newAchievements = [...r.unlocked];
  let ending: EndingResult | null = null;
  const newEndings: string[] = [];
  if (!r.state.alive && r.state.death && !r.state.flags.ended) {
    r.state = { ...r.state, flags: { ...r.state.flags, ended: 1 } };
    ending = computeEnding(r.state);
    p = { ...p, lives: p.lives + 1, endings: { ...p.endings } };
    for (const id of [ending.id, ...ending.specials]) {
      if (!p.endings[id]) {
        p.endings[id] = { age: r.state.age, name: r.state.name, at: Date.now() };
        newEndings.push(id);
      }
    }
    if (r.state.daily) {
      const won = dailySetup(r.state.daily).goal.check(r.state) ? 1 : 0;
      p.daily = { ...p.daily, [r.state.daily]: Math.max(won, p.daily?.[r.state.daily] ?? 0) };
    }
    const m = checkMetaAchievements(p);
    p = m.profile;
    newAchievements.push(...m.unlocked);
  }
  return { state: r.state, profile: p, newAchievements, ending, newEndings };
}

export function nextYear(state: LifeState, profile: Profile): StepResult {
  return settle(advanceYear(state), profile);
}

export function makeChoice(state: LifeState, profile: Profile, choiceIndex: number): StepResult {
  return settle(choose(state, choiceIndex), profile);
}
