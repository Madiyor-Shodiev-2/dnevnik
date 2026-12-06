import { CAREERS } from '../content/careers';
import { CAUSE_TEXT, LEGACY_ADJ, LEGACY_EPILOGUE, PATH_EPILOGUE, SPECIAL_ENDINGS } from '../content/endingTexts';
import { EVENTS } from '../content/events';
import { ITEMS } from '../content/items';
import { JOBS } from '../content/jobs';
import { LINES } from '../content/lines';
import { ACHIEVEMENTS } from '../engine/achievements';
import type { L } from './lang';

/** Every translatable content text (with its key). Used by the extraction script and tests. */
export function allTexts(): L[] {
  const out: L[] = [];
  for (const e of EVENTS) {
    out.push(e.text);
    e.choices?.forEach((c) => {
      out.push(c.text);
      c.outcomes.forEach((o) => out.push(o.text));
    });
    e.auto?.forEach((o) => out.push(o.text));
  }
  Object.values(ITEMS).forEach((i) => out.push(i.name));
  Object.values(CAREERS).forEach((c) => out.push(c.name));
  Object.values(LINES).forEach((l) => out.push(l));
  [LEGACY_ADJ, CAUSE_TEXT, LEGACY_EPILOGUE, PATH_EPILOGUE].forEach((m) => Object.values(m).forEach((l) => out.push(l)));
  SPECIAL_ENDINGS.forEach((e) => out.push(e.title, e.text));
  ACHIEVEMENTS.forEach((a) => out.push(a.title, a.desc));
  JOBS.forEach((j) => {
    out.push(j.place);
    if (j.needs) out.push(j.needs);
  });
  return out;
}
