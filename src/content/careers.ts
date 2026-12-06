import type { GL, PathId } from '../engine/types';

export interface CareerDef {
  id: PathId;
  /** Noun for the person on this path. */
  name: GL;
  /** Yearly income at level 0; each level adds 35%. Negative = costs money. */
  salary: number;
  /** Yearly stat drift while working. */
  stress: number;
  /** Legal income? Illegal careers raise the yearly arrest risk. */
  illegal?: boolean;
}

const c = (id: PathId, en: string, ru: string, uz: string, salary: number, stress: number, extra: Partial<CareerDef> = {}, ruF?: string): CareerDef => ({
  id,
  name: { en, ru, uz, ...(ruF ? { ruF } : {}) },
  salary,
  stress,
  ...extra,
});

export const CAREERS: Record<PathId, CareerDef> = {
  doctor: c('doctor', 'Doctor', 'Врач', 'Shifokor', 60000, 3),
  lawyer: c('lawyer', 'Lawyer', 'Адвокат', 'Advokat', 70000, 3),
  programmer: c('programmer', 'Programmer', 'Программист', 'Dasturchi', 65000, 2),
  scientist: c('scientist', 'Scientist', 'Учёный', 'Olim', 45000, 1, {}, 'Учёная'),
  teacher: c('teacher', 'Teacher', 'Учитель', "O'qituvchi", 25000, 1, {}, 'Учительница'),
  artist: c('artist', 'Artist', 'Художник', 'Rassom', 15000, 0, {}, 'Художница'),
  musician: c('musician', 'Musician', 'Музыкант', 'Musiqachi', 18000, 1),
  writer: c('writer', 'Writer', 'Писатель', 'Yozuvchi', 16000, 0, {}, 'Писательница'),
  actor: c('actor', 'Actor', 'Актёр', 'Aktyor', 22000, 2, {}, 'Актриса'),
  athlete: c('athlete', 'Athlete', 'Спортсмен', 'Sportchi', 40000, 2, {}, 'Спортсменка'),
  soldier: c('soldier', 'Soldier', 'Военный', 'Harbiy', 28000, 3, {}, 'Военная'),
  police: c('police', 'Police officer', 'Полицейский', 'Politsiyachi', 30000, 3, {}, 'Полицейская'),
  business: c('business', 'Entrepreneur', 'Бизнесмен', 'Tadbirkor', 50000, 4, {}, 'Бизнесвумен'),
  politician: c('politician', 'Politician', 'Политик', 'Siyosatchi', 80000, 4),
  chef: c('chef', 'Chef', 'Повар', 'Oshpaz', 24000, 2),
  farmer: c('farmer', 'Farmer', 'Фермер', 'Fermer', 20000, 1, {}, 'Фермерша'),
  worker: c('worker', 'Worker', 'Рабочий', 'Ishchi', 18000, 2, {}, 'Рабочая'),
  thief: c('thief', 'Thief', 'Вор', "O'g'ri", 20000, 3, { illegal: true }, 'Воровка'),
  mafia: c('mafia', 'Crime boss', 'Криминальный авторитет', 'Jinoyat olami boshlig\'i', 120000, 5, { illegal: true }),
  homeless: c('homeless', 'Drifter', 'Бездомный', 'Uysiz sarson', 0, 2, {}, 'Бездомная'),
};

export function salaryOf(id: PathId, level: number): number {
  return Math.round(CAREERS[id].salary * Math.pow(1.35, level));
}

for (const c of Object.values(CAREERS)) c.name.k = `career.${c.id}`;
