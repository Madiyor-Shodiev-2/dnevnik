import type { GL } from '../engine/types';

const g = (en: string, ru: string, uz: string, ruF?: string): GL => ({ en, ru, uz, ...(ruF ? { ruF } : {}) });

/** Diary lines written by the engine itself (not by events). Params in {braces}. */
export const LINES: Record<string, GL> = {
  born: g(
    'I was born. My name is {name}. The world is loud and bright.',
    'Я родился. Меня зовут {name}. Мир громкий и яркий.',
    "Men tug'ildim. Ismim {name}. Dunyo shovqinli va yorug'.",
    'Я родилась. Меня зовут {name}. Мир громкий и яркий.',
  ),
  quiet_year: g(
    'A quiet year. Nothing to write about, and maybe that is happiness.',
    'Тихий год. Писать не о чем, и, может быть, это и есть счастье.',
    "Sokin yil. Yozadigan narsa yo'q, balki baxt shudir.",
  ),
  salary: g('My salary is now {amount} a year.', 'Моя зарплата теперь {amount} в год.', 'Maoshim endi yiliga {amount}.'),
  prison_year: g(
    'Another year behind bars. {left} left.',
    'Ещё один год за решёткой. Осталось: {left}.',
    "Panjara ortida yana bir yil. Qoldi: {left}.",
  ),
  released: g(
    'I walked out of the prison gate. The air tastes different.',
    'Я вышел за ворота тюрьмы. Воздух на вкус совсем другой.',
    'Qamoqxona darvozasidan chiqdim. Havoning ta\'mi boshqacha.',
    'Я вышла за ворота тюрьмы. Воздух на вкус совсем другой.',
  ),
  jailed: g(
    'The court gave me {years}. They took my things at the gate.',
    'Суд дал мне срок: {years}. На входе забрали все вещи.',
    'Sud menga {years} berdi. Darvozada hamma narsamni olib qolishdi.',
  ),
  item_got: g('Got: {item}.', 'Получено: {item}.', 'Olindi: {item}.'),
  item_lost: g('Lost: {item}. No room to carry it.', 'Потеряно: {item}. Некуда было положить.', "Yo'qotildi: {item}. Qo'yishga joy yo'q edi."),
  item_stash: g('{item} went home, no room in my pockets.', '{item} — отнёс домой, в карманах нет места.', "{item} uyga qoldi, cho'ntaklarda joy yo'q.", '{item} — отнесла домой, в карманах нет места.'),
  parent_died: g('One of my parents died. The house became very quiet.', 'Умер один из моих родителей. В доме стало очень тихо.', 'Ota-onamdan biri vafot etdi. Uy juda jimjit bo\'lib qoldi.'),
  partner_aged: g('{partner} and I spent another year together.', 'Мы с {partner} провели вместе ещё один год.', '{partner} bilan yana bir yilni birga o\'tkazdik.'),
  partner_left: g('{partner} packed a bag and left.', '{partner} собрал(а) сумку и ушёл(ушла).', '{partner} sumkasini yig\'ib, ketdi.'),
  retire: g('I retired. The alarm clock is finally silent.', 'Я вышел на пенсию. Будильник наконец молчит.', 'Nafaqaga chiqdim. Budilnik nihoyat jim.', 'Я вышла на пенсию. Будильник наконец молчит.'),
  bankrupt: g('My debts grew so big that I lost my home.', 'Долги выросли настолько, что я потерял дом.', 'Qarzlarim shunchalik ko\'paydiki, uyimdan ayrildim.', 'Долги выросли настолько, что я потеряла дом.'),
  arrested_career: g(
    'The police finally caught up with my line of work.',
    'Полиция всё-таки добралась до моего «ремесла».',
    'Politsiya nihoyat mening «kasbim»ga yetib keldi.',
  ),
  search_found: g(
    'Police searched my pockets and found {item}.',
    'Полиция обыскала карманы и нашла: {item}.',
    "Politsiya cho'ntaklarimni tintib, {item} topdi.",
  ),
  bday_child: g(
    'My birthday! I am {age}. Cake, candles, and everyone sang.',
    'Мой день рождения! Мне {age}. Торт, свечи, и все пели.',
    "Tug'ilgan kunim! Men {age} yoshdaman. Tort, shamlar, hamma qo'shiq aytdi.",
  ),
  bday_teen: g(
    'Turned {age}. I feel older than the number.',
    'Исполнилось {age}. Чувствую себя старше, чем эта цифра.',
    "{age} yoshga to'ldim. O'zimni bu raqamdan kattaroq his qilyapman.",
  ),
  bday_adult: g(
    '{age} today. Another year written into this diary.',
    'Сегодня мне {age}. Ещё один год вписан в этот дневник.',
    "Bugun {age} yoshga to'ldim. Bu kundalikka yana bir yil yozildi.",
  ),
  bday_old: g(
    '{age}. The candles cost more than the cake now.',
    '{age}. Свечи теперь стоят дороже торта.',
    '{age} yosh. Endi shamlar tortdan qimmatroq.',
  ),
  job_got: g('I got a job: {job}.', 'Меня взяли на работу: {job}.', 'Ishga qabul qilindim: {job}.'),
  job_rejected: g('Applied for a job ({job}). They said no.', 'Пытался устроиться ({job}). Отказали.', 'Ishga kirishga urindim ({job}). Rad etishdi.', 'Пыталась устроиться ({job}). Отказали.'),
  job_quit: g('I quit my job ({job}). Freedom, and no salary.', 'Я уволился ({job}). Свобода и никакой зарплаты.', "Ishdan ketdim ({job}). Erkinlik, lekin maosh yo'q.", 'Я уволилась ({job}). Свобода и никакой зарплаты.'),
  heir_start_m: g(
    'I am {name}. Today we buried my father, {parent}. Now this diary is mine. Generation {n}.',
    'Я — {name}. Сегодня мы похоронили отца, {parent}. Теперь этот дневник мой. Поколение {n}.',
    "Men — {name}. Bugun otamni — {parent} — dafn etdik. Endi bu kundalik meniki. {n}-avlod.",
  ),
  heir_start_f: g(
    'I am {name}. Today we buried my mother, {parent}. Now this diary is mine. Generation {n}.',
    'Я — {name}. Сегодня мы похоронили маму, {parent}. Теперь этот дневник мой. Поколение {n}.',
    "Men — {name}. Bugun onamni — {parent} — dafn etdik. Endi bu kundalik meniki. {n}-avlod.",
  ),
  heir_money: g('The inheritance: {amount}.', 'Наследство: {amount}.', 'Meros: {amount}.'),
  heir_home: g('The family home is mine now.', 'Теперь семейный дом мой.', 'Endi oilaviy uy meniki.'),
  // death lines (last page)
  death_old_age: g('I fell asleep and did not wake up.', 'Я уснул и не проснулся.', 'Uxladim va boshqa uyg\'onmadim.', 'Я уснула и не проснулась.'),
  death_illness: g('The illness won in the end.', 'Болезнь в конце концов победила.', 'Oxir-oqibat kasallik g\'olib chiqdi.'),
  death_heart: g('My heart simply stopped.', 'Сердце просто остановилось.', 'Yuragim shunchaki to\'xtadi.'),
  death_cancer: g('The doctors said it was too late.', 'Врачи сказали, что уже слишком поздно.', 'Shifokorlar endi kech ekanini aytishdi.'),
  death_accident: g('One second on the road changed everything.', 'Одна секунда на дороге всё изменила.', 'Yo\'ldagi bir soniya hamma narsani o\'zgartirdi.'),
  death_murdered: g('Someone decided my story should end here.', 'Кто-то решил, что моя история закончится здесь.', 'Kimdir hikoyam shu yerda tugashi kerak, deb qaror qildi.'),
  death_overdose: g('One dose too many.', 'Одна доза оказалась лишней.', 'Bir doza ortiqcha bo\'ldi.'),
  death_in_prison: g('I died behind prison walls.', 'Я умер за тюремными стенами.', 'Qamoqxona devorlari ortida jon berdim.', 'Я умерла за тюремными стенами.'),
  death_war: g('The war took me, like so many others.', 'Война забрала меня, как и многих других.', 'Urush meni ham ko\'plar qatori olib ketdi.'),
  death_adventure: g('I died doing what I loved most: chasing adventure.', 'Я погиб, делая то, что любил больше всего, — в погоне за приключением.', 'Eng sevgan ishim — sarguzasht ortidan quvib halok bo\'ldim.', 'Я погибла, делая то, что любила больше всего, — в погоне за приключением.'),
};

for (const [k, v] of Object.entries(LINES)) v.k = `line.${k}`;
