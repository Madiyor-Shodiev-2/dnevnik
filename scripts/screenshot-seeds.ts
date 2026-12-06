/** Builds saved games used for store screenshots (one per language): `npx tsx scripts/screenshot-seeds.ts out.json`. */
import { writeFileSync } from 'fs';
import { createLife, advance, choose, currentEvent, visibleChoices } from '../src/engine/life';
import { settle } from '../src/engine/game';
import { emptyProfile, type Profile } from '../src/engine/achievements';
import type { CountryId, LifeState } from '../src/engine/types';
import type { Lang } from '../src/i18n/lang';

const COUNTRY: Record<Lang, CountryId> = { en: 'us', ru: 'ru', uz: 'uz', es: 'es', pt: 'br', de: 'de', tr: 'tr', fr: 'fr' };

function step(s: LifeState, p: Profile, pick: number): { s: LifeState; p: Profile } {
  let next: LifeState;
  if (s.pending.length) {
    const vis = visibleChoices(s, currentEvent(s)!);
    next = choose(s, vis[pick % vis.length].index);
  } else next = advance(s);
  const r = settle(next, p);
  return { s: r.state, p: r.profile };
}

const out: Record<string, { life: LifeState; profile: Profile }> = {};
for (const lang of Object.keys(COUNTRY) as Lang[]) {
  const country = COUNTRY[lang];
  let profile = emptyProfile();
  // A few finished lives fill the book of endings and achievements.
  for (let i = 0; i < 14; i++) {
    let s = createLife({ name: '', gender: i % 2 ? 'f' : 'm', country, seed: 1000 + i * 7 });
    for (let n = 0; n < 6000 && s.alive; n++) ({ s, p: profile } = step(s, profile, (n * 7 + i) % 5));
  }
  // The life on screen: an adult with a full diary, items, and an open choice.
  let best: LifeState | null = null;
  for (let seed = 1; seed < 400 && !best; seed++) {
    let s = createLife({ name: '', gender: seed % 2 ? 'f' : 'm', country, seed: seed * 31 });
    let p = profile;
    for (let n = 0; n < 4000 && s.alive; n++) {
      if (s.age >= 24 && s.age <= 34 && s.pending.length && s.inv) {
        const ev = currentEvent(s)!;
        const vis = visibleChoices(s, ev);
        const items = Object.values(s.inv.slots).filter(Boolean).length + Object.keys(s.inv.worn).length;
        if (vis.length >= 3 && s.prison.monthsLeft === 0 && items >= 4 && !!s.career) { best = s; profile = p; break; }
      }
      if (s.age > 34) break;
      ({ s, p } = step(s, p, (n * 3 + seed) % 4));
    }
  }
  if (!best) throw new Error('no state for ' + lang);
  out[lang] = { life: best, profile };
  console.log(lang, best.name, best.age, best.career, Object.keys(profile.endings).length, 'endings');
}
writeFileSync(process.argv[2] ?? 'seeds.json', JSON.stringify(out));
