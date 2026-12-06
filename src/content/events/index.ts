import type { GameEvent } from '../../engine/types';
import { ADULT } from './adult';
import { CHILDHOOD } from './childhood';
import { COUNTRY_EVENTS } from './country';
import { CRIME } from './crime';
import { MORE } from './more';
import { OLD_AGE } from './old';
import { PRISON } from './prison';
import { YOUTH } from './youth';

export const EVENTS: GameEvent[] = [...CHILDHOOD, ...YOUTH, ...ADULT, ...CRIME, ...PRISON, ...OLD_AGE, ...COUNTRY_EVENTS, ...MORE];

export const EVENT_MAP: Record<string, GameEvent> = Object.fromEntries(EVENTS.map((e) => [e.id, e]));

// Translation keys: ev.<id>.t · ev.<id>.c<i> · ev.<id>.c<i>.o<j> · ev.<id>.a<j>
for (const e of EVENTS) {
  e.text.k = `ev.${e.id}.t`;
  e.choices?.forEach((c, i) => {
    c.text.k = `ev.${e.id}.c${i}`;
    c.outcomes.forEach((o, j) => (o.text.k = `ev.${e.id}.c${i}.o${j}`));
  });
  e.auto?.forEach((o, j) => (o.text.k = `ev.${e.id}.a${j}`));
}
