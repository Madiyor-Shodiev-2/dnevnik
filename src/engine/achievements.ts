import { dailyStreak } from './daily';
import type { L } from '../i18n/lang';
import type { LifeState } from './types';
import { capacity } from './inventory';

/** Progress that survives between lives. */
export interface Profile {
  v: 1;
  lives: number;
  /** endingId -> { age, name, at } of the first life that reached it */
  endings: Record<string, { age: number; name: string; at: number }>;
  achievements: Record<string, number>;
  /** Daily life results by date key: 1 = goal reached, 0 = tried and missed. */
  daily?: Record<string, number>;
}

export function emptyProfile(): Profile {
  return { v: 1, lives: 0, endings: {}, achievements: {} };
}

export interface AchievementDef {
  id: string;
  icon: string;
  title: L;
  desc: L;
  /** Checked after every step of a life. */
  life?: (s: LifeState) => boolean;
  /** Checked when a life ends, against the updated profile. */
  meta?: (p: Profile) => boolean;
  secret?: boolean;
}

const l = (en: string, ru: string, uz: string): L => ({ en, ru, uz });
const a = (id: string, icon: string, title: L, desc: L, rest: Partial<AchievementDef>): AchievementDef => ({ id, icon, title, desc, ...rest });
const dead = (s: LifeState) => !s.alive;

export const ACHIEVEMENTS: AchievementDef[] = [
  a('first_page', '📖', l('First page', 'Первая страница', 'Birinchi sahifa'), l('Start your first life.', 'Начните первую жизнь.', 'Birinchi hayotingizni boshlang.'), { life: () => true }),
  a('first_end', '🕯️', l('The last page', 'Последняя страница', 'Oxirgi sahifa'), l('Finish a life.', 'Доживите жизнь до конца.', 'Bir hayotni oxirigacha yashang.'), { life: dead }),
  a('age_50', '🎂', l('Half a century', 'Полвека', 'Yarim asr'), l('Live to 50.', 'Доживите до 50.', '50 yoshgacha yashang.'), { life: (s) => s.age >= 50 }),
  a('age_80', '👴', l('Silver hair', 'Седина', 'Oq sochlar'), l('Live to 80.', 'Доживите до 80.', '80 yoshgacha yashang.'), { life: (s) => s.age >= 80 }),
  a('age_100', '💯', l('Centenarian', 'Долгожитель', 'Uzoq umr ko\'ruvchi'), l('Live to 100.', 'Доживите до 100.', '100 yoshgacha yashang.'), { life: (s) => s.age >= 100 }),
  a('die_young', '🥀', l('Too soon', 'Слишком рано', 'Juda erta'), l('Die before 25.', 'Умрите до 25 лет.', '25 yoshdan oldin vafot eting.'), { life: (s) => dead(s) && s.age < 25 }),
  a('first_love', '💘', l('First love', 'Первая любовь', 'Birinchi muhabbat'), l('Start your first relationship.', 'Начните первые отношения.', 'Birinchi munosabatni boshlang.'), { life: (s) => s.rel.lovers >= 1 }),
  a('married', '💍', l('Just married', 'Молодожёны', 'Yangi turmush'), l('Get married.', 'Вступите в брак.', 'Turmush quring.'), { life: (s) => s.rel.marriages >= 1 }),
  a('three_marriages', '🎎', l('Third time lucky', 'Бог любит троицу', 'Uchinchisi omadli'), l('Marry three times.', 'Вступите в брак трижды.', 'Uch marta turmush quring.'), { life: (s) => s.rel.marriages >= 3 }),
  a('divorce', '💔', l('Split', 'Развод', 'Ajrashish'), l('Get divorced.', 'Разведитесь.', 'Ajrashing.'), { life: (s) => (s.flags.divorced ?? 0) >= 1 }),
  a('parent', '👶', l('Parent', 'Родитель', 'Ota-ona'), l('Have a child.', 'Заведите ребёнка.', 'Farzandli bo\'ling.'), { life: (s) => s.rel.children.length >= 1 }),
  a('big_family', '👨‍👩‍👧‍👦', l('Full house', 'Полный дом', 'To\'la uy'), l('Have five children.', 'Пятеро детей.', 'Besh farzand.'), { life: (s) => s.rel.children.length >= 5 }),
  a('heartbreaker', '💋', l('Heartbreaker', 'Сердцеед', 'Yurak o\'g\'risi'), l('Have ten lovers in one life.', 'Десять романов за одну жизнь.', 'Bir hayotda o\'nta muhabbat.'), { life: (s) => s.rel.lovers >= 10 }),
  a('graduate', '🎓', l('Graduate', 'Выпускник', 'Bitiruvchi'), l('Finish university.', 'Окончите университет.', 'Universitetni tugating.'), { life: (s) => s.education === 'university' }),
  a('dropout', '🚪', l('Dropout', 'Недоучка', 'O\'qishni tashlagan'), l('Drop out of school.', 'Бросьте учёбу.', 'O\'qishni tashlang.'), { life: (s) => s.education === 'dropout' }),
  a('first_job', '💼', l('Payday', 'Первая зарплата', 'Birinchi maosh'), l('Get your first job.', 'Устройтесь на первую работу.', 'Birinchi ishga kiring.'), { life: (s) => !!s.lastCareer }),
  a('promoted', '📈', l('Climbing up', 'Вверх по лестнице', 'Yuqoriga'), l('Reach career level 3.', 'Достигните 3-го уровня карьеры.', 'Martabaning 3-darajasiga yeting.'), { life: (s) => s.careerLevel >= 3 }),
  a('rich_100k', '💰', l('Savings', 'Сбережения', 'Jamg\'arma'), l('Have $100,000.', 'Накопите $100 000.', '$100 000 to\'plang.'), { life: (s) => s.money >= 100_000 }),
  a('millionaire', '🤑', l('Millionaire', 'Миллионер', 'Millioner'), l('Have $1,000,000.', 'Накопите $1 000 000.', '$1 000 000 to\'plang.'), { life: (s) => s.money >= 1_000_000 }),
  a('broke', '🕳️', l('Rock bottom', 'Дно', 'Tubida'), l('Lose your home to debt.', 'Потеряйте дом из-за долгов.', 'Qarz tufayli uyingizdan ayriling.'), { life: (s) => !s.hasHome }),
  a('famous', '🌟', l('Famous', 'Знаменитость', 'Mashhur'), l('Reach 75 fame.', 'Наберите 75 славы.', '75 shuhratga erishing.'), { life: (s) => s.fame >= 75 }),
  a('jailed', '⛓️', l('Behind bars', 'За решёткой', 'Panjara ortida'), l('Go to prison.', 'Попадите в тюрьму.', 'Qamoqqa tushing.'), { life: (s) => s.prison.convictions >= 1 }),
  a('repeat_offender', '🔁', l('Repeat offender', 'Рецидивист', 'Qayta jinoyatchi'), l('Be convicted three times.', 'Получите три судимости.', 'Uch marta sudlaning.'), { life: (s) => s.prison.convictions >= 3 }),
  a('escape', '🏃', l('The great escape', 'Побег', 'Qochish'), l('Escape from prison.', 'Сбегите из тюрьмы.', 'Qamoqdan qoching.'), { life: (s) => !!s.flags.escaped }),
  a('ex_con_success', '🦋', l('Second chance', 'Второй шанс', 'Ikkinchi imkoniyat'), l('Get a legal job after prison.', 'Найдите законную работу после тюрьмы.', 'Qamoqdan keyin qonuniy ishga kiring.'), { life: (s) => !!s.flags.ex_con && !!s.career && !['thief', 'mafia', 'homeless'].includes(s.career) }),
  a('daily_win', '📅', l('Goal of the day', 'Цель дня', 'Kun maqsadi'), l('Reach the goal of a daily life.', 'Выполните цель жизни дня.', 'Kun hayotining maqsadiga erishing.'), { meta: (p) => Object.values(p.daily ?? {}).some((x) => x === 1) }),
  a('daily_streak', '🔥', l('A week on fire', 'Неделя в огне', 'Olovli hafta'), l('Reach the daily goal 7 days in a row.', 'Выполните цель дня 7 дней подряд.', 'Kun maqsadiga 7 kun ketma-ket erishing.'), { meta: (p) => dailyStreak(p.daily) >= 7 }),
  a('dynasty', '🌳', l('Dynasty', 'Династия', 'Sulola'), l('Reach the third generation of a family.', 'Дойдите до третьего поколения семьи.', 'Oilaning uchinchi avlodiga yeting.'), { life: (s) => (s.gen ?? 1) >= 3 }),
  a('bloodline', '🏰', l('Bloodline', 'Родословная', 'Shajara'), l('Reach the fifth generation of a family.', 'Дойдите до пятого поколения семьи.', 'Oilaning beshinchi avlodiga yeting.'), { life: (s) => (s.gen ?? 1) >= 5 }),
  a('mafia', '🎩', l('The boss', 'Босс', 'Xo\'jayin'), l('Become a crime boss.', 'Станьте криминальным авторитетом.', 'Jinoyat olami boshlig\'i bo\'ling.'), { life: (s) => s.career === 'mafia' }),
  a('president', '🏛️', l('Mr. or Madam President', 'Президент', 'Prezident'), l('Become president.', 'Станьте президентом.', 'Prezident bo\'ling.'), { life: (s) => !!s.flags.president }),
  a('saint', '😇', l('Pure heart', 'Чистое сердце', 'Pok qalb'), l('Reach 95 morality.', 'Достигните морали 95.', '95 axloqqa erishing.'), { life: (s) => s.stats.morality >= 95 }),
  a('villain', '😈', l('Rotten', 'Гнилое нутро', 'Chirigan qalb'), l('Fall to 5 morality.', 'Опуститесь до морали 5.', 'Axloqni 5 gacha tushiring.'), { life: (s) => s.stats.morality <= 5 }),
  a('genius', '🧠', l('Genius', 'Гений', 'Daho'), l('Reach 100 smarts.', 'Достигните 100 ума.', '100 aqlga erishing.'), { life: (s) => s.stats.smarts >= 100 }),
  a('smoker', '🚬', l('Bad habit', 'Вредная привычка', 'Yomon odat'), l('Start smoking.', 'Начните курить.', 'Chekishni boshlang.'), { life: (s) => !!s.flags.smoker }),
  a('quit_smoking', '🌬️', l('Clean lungs', 'Чистые лёгкие', 'Toza o\'pka'), l('Quit smoking.', 'Бросьте курить.', 'Chekishni tashlang.'), { life: (s) => !!s.flags.quit_smoking }),
  a('full_pockets', '🎒', l('Pack mule', 'Вьючный мул', 'Yuk tashuvchi'), l('Carry 15 things at once.', 'Носите с собой 15 вещей одновременно.', 'Bir vaqtda 15 ta narsa ko\'taring.'), { life: (s) => capacity(s.inv).used >= 15 }),
  a('soldier_medal', '🎖️', l('Hero', 'Герой', 'Qahramon'), l('Earn a medal.', 'Получите медаль.', 'Medal oling.'), { life: (s) => !!s.flags.medal }),
  a('travel', '✈️', l('Wanderer', 'Странник', 'Sayyoh'), l('Travel abroad.', 'Съездите за границу.', 'Chet elga sayohat qiling.'), { life: (s) => !!s.flags.traveled }),
  // meta (across lives)
  a('lives_5', '🔄', l('Reincarnation', 'Перерождение', 'Qayta tug\'ilish'), l('Live 5 lives.', 'Проживите 5 жизней.', '5 ta hayot yashang.'), { meta: (p) => p.lives >= 5 }),
  a('lives_25', '♾️', l('Old soul', 'Старая душа', 'Qadimiy ruh'), l('Live 25 lives.', 'Проживите 25 жизней.', '25 ta hayot yashang.'), { meta: (p) => p.lives >= 25 }),
  a('endings_10', '📚', l('Collector', 'Коллекционер', 'Kolleksioner'), l('Discover 10 endings.', 'Откройте 10 концовок.', '10 ta yakunni oching.'), { meta: (p) => Object.keys(p.endings).length >= 10 }),
  a('endings_50', '🗄️', l('Archivist', 'Архивариус', 'Arxivchi'), l('Discover 50 endings.', 'Откройте 50 концовок.', '50 ta yakunni oching.'), { meta: (p) => Object.keys(p.endings).length >= 50 }),
  a('endings_100', '🏆', l('Book of lives', 'Книга жизней', 'Hayotlar kitobi'), l('Discover 100 endings.', 'Откройте 100 концовок.', '100 ta yakunni oching.'), { meta: (p) => Object.keys(p.endings).length >= 100 }),
  a('special_3', '✨', l('Rare lives', 'Редкие жизни', 'Noyob hayotlar'), l('Discover 3 special endings.', 'Откройте 3 особые концовки.', '3 ta maxsus yakunni oching.'), { meta: (p) => Object.keys(p.endings).filter((k) => k.startsWith('special.')).length >= 3 }),
];

for (const a of ACHIEVEMENTS) {
  a.title.k = `ach.${a.id}.title`;
  a.desc.k = `ach.${a.id}.desc`;
}

export const ACHIEVEMENT_MAP: Record<string, AchievementDef> = Object.fromEntries(ACHIEVEMENTS.map((x) => [x.id, x]));

/** Returns ids newly unlocked by this state and records them in the state & profile copies. */
export function checkLifeAchievements(s: LifeState, p: Profile): { state: LifeState; profile: Profile; unlocked: string[] } {
  const unlocked = ACHIEVEMENTS.filter((x) => x.life && !p.achievements[x.id] && x.life(s)).map((x) => x.id);
  if (!unlocked.length) return { state: s, profile: p, unlocked };
  const now = Date.now();
  const profile: Profile = { ...p, achievements: { ...p.achievements } };
  unlocked.forEach((id) => (profile.achievements[id] = now));
  return { state: { ...s, unlocked: [...s.unlocked, ...unlocked] }, profile, unlocked };
}

export function checkMetaAchievements(p: Profile): { profile: Profile; unlocked: string[] } {
  const unlocked = ACHIEVEMENTS.filter((x) => x.meta && !p.achievements[x.id] && x.meta(p)).map((x) => x.id);
  if (!unlocked.length) return { profile: p, unlocked };
  const now = Date.now();
  const profile: Profile = { ...p, achievements: { ...p.achievements } };
  unlocked.forEach((id) => (profile.achievements[id] = now));
  return { profile, unlocked };
}
