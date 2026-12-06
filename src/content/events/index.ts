import type { GameEvent } from '../../engine/types';
import { ADULT } from './adult';
import { CHILDHOOD } from './childhood';
import { CRIME } from './crime';
import { OLD_AGE } from './old';
import { PRISON } from './prison';
import { YOUTH } from './youth';

export const EVENTS: GameEvent[] = [...CHILDHOOD, ...YOUTH, ...ADULT, ...CRIME, ...PRISON, ...OLD_AGE];

export const EVENT_MAP: Record<string, GameEvent> = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
