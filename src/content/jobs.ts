import type { L } from '../i18n/lang';
import type { Effect, LifeState, PathId } from '../engine/types';

export interface JobDef {
  id: string;
  career: PathId;
  /** What the place is (the career name is shown next to it). */
  place: L;
  /** Shown when the requirement is not met. */
  needs?: L;
  req?: (s: LifeState) => boolean;
  chance: (s: LifeState) => number;
  fx?: Effect;
}

const l = (en: string, ru: string, uz: string): L => ({ en, ru, uz });
const f = (s: LifeState, k: string) => !!s.flags[k];

export const JOBS: JobDef[] = [
  { id: 'hospital', career: 'doctor', place: l('City hospital', 'Городская больница', 'Shahar shifoxonasi'), needs: l('medical degree', 'медицинский диплом', 'tibbiyot diplomi'), req: (s) => f(s, 'deg_doctor'), chance: () => 0.9 },
  { id: 'law_firm', career: 'lawyer', place: l('Law firm', 'Юридическая фирма', 'Yuridik firma'), needs: l('law degree', 'юридический диплом', 'huquqshunoslik diplomi'), req: (s) => f(s, 'deg_lawyer'), chance: () => 0.8 },
  { id: 'it_company', career: 'programmer', place: l('IT company', 'IT-компания', 'IT kompaniya'), needs: l('IT degree or smarts 70+', 'IT-диплом или ум 70+', 'IT diplomi yoki aql 70+'), req: (s) => f(s, 'deg_programmer') || s.stats.smarts >= 70, chance: (s) => (f(s, 'deg_programmer') ? 0.85 : s.stats.smarts / 140) },
  { id: 'school', career: 'teacher', place: l('School', 'Школа', 'Maktab'), needs: l('teaching degree', 'педагогический диплом', 'pedagogika diplomi'), req: (s) => f(s, 'deg_teacher'), chance: () => 0.9 },
  { id: 'lab', career: 'scientist', place: l('Research institute', 'Научный институт', 'Ilmiy-tadqiqot instituti'), needs: l('physics degree', 'диплом физика', 'fizika diplomi'), req: (s) => f(s, 'deg_scientist'), chance: () => 0.6 },
  { id: 'police', career: 'police', place: l('Police academy', 'Полицейская академия', 'Politsiya akademiyasi'), needs: l('clean record, age under 40', 'без судимости, до 40 лет', "sudlanmagan, 40 yoshgacha"), req: (s) => !f(s, 'ex_con') && s.age < 40 && s.age >= 18, chance: (s) => 0.4 + s.stats.health / 200, fx: { wear: ['belt'] } },
  { id: 'army', career: 'soldier', place: l('Army (contract)', 'Армия (контракт)', 'Armiya (shartnoma)'), needs: l('age 18–35, health 40+', 'возраст 18–35, здоровье 40+', '18–35 yosh, sog\'liq 40+'), req: (s) => s.age >= 18 && s.age <= 35 && s.stats.health >= 40, chance: () => 0.85, fx: { wear: ['belt'] } },
  { id: 'restaurant', career: 'chef', place: l('Restaurant kitchen', 'Кухня ресторана', 'Restoran oshxonasi'), chance: () => 0.7 },
  { id: 'farm', career: 'farmer', place: l('Farm in the village', 'Ферма в деревне', 'Qishloqdagi ferma'), chance: () => 0.9, fx: { stats: { health: 2 } } },
  { id: 'factory', career: 'worker', place: l('Factory or construction site', 'Завод или стройка', 'Zavod yoki qurilish'), chance: () => 0.95 },
  { id: 'street', career: 'thief', place: l('The streets (stealing)', 'Улица (воровство)', "Ko'cha (o'g'rilik)"), chance: () => 1, fx: { give: ['lockpick'], stats: { morality: -8 } } },
];

for (const j of JOBS) {
  j.place.k = `job.${j.id}`;
  if (j.needs) j.needs.k = `job.${j.id}.needs`;
}
