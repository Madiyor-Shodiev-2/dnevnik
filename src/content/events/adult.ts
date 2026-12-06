import type { LifeState } from '../../engine/types';
import { c, ev, L3, o } from './dsl';

const unemployed = (s: LifeState) => !s.career && !s.flags.retired && !s.flags.student;
const single = (s: LifeState) => !s.rel.partner;

export const ADULT = [
  /* ---------- work ---------- */
  ev({
    id: 'job_search', minAge: 18, maxAge: 60, weight: (s) => (unemployed(s) ? 30 : 0),
    text: L3('I need a job. What do I look for?', 'Мне нужна работа. Что искать?', 'Menga ish kerak. Nima izlayman?'),
    choices: [
      c(L3('Hospital (needs a diploma)', 'Больница (нужен диплом)', 'Shifoxona (diplom kerak)'), [o(L3('They hired me.', 'Меня взяли.', 'Meni ishga olishdi.'), { career: 'doctor' })], { req: (s) => s.education === 'university' }),
      c(L3('IT company', 'IT-компания', 'IT kompaniya'), [
        o(L3('Passed the interview!', 'Прошёл собеседование!', 'Suhbatdan o\'tdim!', 'Прошла собеседование!'), { career: 'programmer' }, (s) => s.stats.smarts),
        o(L3('"We\'ll call you back." They did not.', '«Мы вам перезвоним». Не перезвонили.', '«Sizga qo\'ng\'iroq qilamiz». Qilishmadi.'), { stats: { happiness: -3 } }, 50),
      ]),
      c(L3('A restaurant kitchen', 'Кухня ресторана', 'Restoran oshxonasi'), [o(L3('Burns on my hands, but I love it.', 'Ожоги на руках, но мне нравится.', 'Qo\'llarimda kuyiklar, lekin bu menga yoqadi.'), { career: 'chef' })]),
      c(L3('Police academy', 'Полицейская академия', 'Politsiya akademiyasi'), [o(L3('Badge and uniform.', 'Значок и форма.', 'Nishon va forma.'), { career: 'police', wear: ['belt'] })], { req: (s) => !s.flags.ex_con }),
      c(L3('Farm work in the village', 'Работа на ферме в деревне', 'Qishloqda fermada ishlash'), [o(L3('Early mornings and fresh air.', 'Ранние подъёмы и свежий воздух.', 'Erta turish va toza havo.'), { career: 'farmer', stats: { health: 3 } })]),
      c(L3('Factory / construction', 'Завод или стройка', 'Zavod yoki qurilish'), [o(L3('Hard work, honest pay.', 'Тяжёлая работа, честные деньги.', 'Og\'ir ish, halol pul.'), { career: 'worker' })]),
      c(L3('Steal for a living', 'Жить воровством', 'O\'g\'rilik bilan kun ko\'rish'), [o(L3('The city is full of open windows.', 'Город полон открытых окон.', 'Shahar ochiq derazalarga to\'la.'), { career: 'thief', give: ['lockpick'], stats: { morality: -8 } })]),
    ],
  }),
  ev({
    id: 'creative_break', minAge: 16, maxAge: 45, cond: (s) => unemployed(s) || s.career === 'worker' || s.career === 'chef',
    weight: (s) => ((s.pathScores.musician ?? 0) + (s.pathScores.artist ?? 0) + (s.pathScores.athlete ?? 0) >= 4 ? 12 : 2),
    text: L3('Someone saw my talent and offered a chance.', 'Кто-то заметил мой талант и предложил шанс.', 'Kimdir iste\'dodimni payqab, imkoniyat taklif qildi.'),
    choices: [
      c(L3('Sign with a music label', 'Подписать контракт с лейблом', 'Musiqa leybli bilan shartnoma imzolash'), [o(L3('My first song is on the radio.', 'Моя первая песня на радио.', 'Birinchi qo\'shig\'im radioda.'), { career: 'musician', fame: 15, give: ['guitar'] })], { req: (s) => (s.pathScores.musician ?? 0) >= 3 }),
      c(L3('Exhibit my paintings', 'Выставить картины', 'Rasmlarimni ko\'rgazmaga qo\'yish'), [o(L3('Two paintings sold on the first night.', 'Две картины продали в первый же вечер.', 'Birinchi kechadayoq ikkita rasm sotildi.'), { career: 'artist', fame: 8, money: 3000 })], { req: (s) => (s.pathScores.artist ?? 0) >= 3 }),
      c(L3('Go to a pro team tryout', 'Пойти на просмотр в профессиональную команду', 'Professional jamoa saralashiga borish'), [
        o(L3('Signed! A professional athlete.', 'Взяли! Я профессиональный спортсмен.', 'Olishdi! Men professional sportchiman.', 'Взяли! Я профессиональная спортсменка.'), { career: 'athlete', fame: 10 }, (s) => s.stats.health),
        o(L3('Not good enough. Yet.', 'Пока недостаточно хорош.', 'Hali yetarlicha yaxshi emasman.', 'Пока недостаточно хороша.'), { stats: { happiness: -5 } }, 40),
      ], { req: (s) => (s.pathScores.athlete ?? 0) >= 3 }),
      c(L3('Audition as an actor', 'Пойти на кастинг', 'Aktyorlik kastingiga borish'), [
        o(L3('A small role in a TV series!', 'Небольшая роль в сериале!', 'Serialda kichik rol!'), { career: 'actor', fame: 10 }, (s) => s.stats.looks),
        o(L3('"Next!"', '«Следующий!»', '«Keyingisi!»'), { stats: { happiness: -3 } }, 50),
      ]),
      c(L3('Write a novel', 'Написать роман', 'Roman yozish'), [o(L3('A small publisher said yes.', 'Небольшое издательство согласилось.', 'Kichik nashriyot rozi bo\'ldi.'), { career: 'writer', fame: 5, give: ['book'] })], { req: (s) => s.stats.smarts >= 55 }),
      c(L3('Not now', 'Не сейчас', 'Hozir emas'), [o(L3('Maybe in another life.', 'Может, в другой жизни.', 'Balki boshqa hayotda.'), {})]),
    ],
  }),
  ev({
    id: 'work_promotion', minAge: 20, maxAge: 64, cond: (s) => !!s.career && s.careerYears >= 2 && s.career !== 'homeless',
    text: L3('There is a chance for a promotion at work.', 'На работе появился шанс на повышение.', 'Ishda lavozim ko\'tarilishi imkoniyati paydo bo\'ldi.'),
    choices: [
      c(L3('Work overtime for months', 'Месяцами работать сверхурочно', 'Oylab qo\'shimcha ishlash'), [
        o(L3('Promoted! A new office and a new salary.', 'Повышение! Новый кабинет и новая зарплата.', 'Lavozimim ko\'tarildi! Yangi xona va yangi maosh.'), { careerLevel: 1, stats: { happiness: 4, health: -3 }, fame: 2 }, 3),
        o(L3('The boss\'s nephew got it.', 'Место досталось племяннику начальника.', 'O\'rinni boshliqning jiyani oldi.'), { stats: { happiness: -6, health: -3 } }, 2),
      ]),
      c(L3('Flatter the boss', 'Подлизаться к начальнику', 'Boshliqqa xushomad qilish'), [
        o(L3('It worked. I feel a little dirty.', 'Сработало. Чувствую себя немного грязно.', 'Ish berdi. O\'zimni biroz iflos his qilyapman.'), { careerLevel: 1, stats: { morality: -3 } }, 2),
        o(L3('The boss saw right through me.', 'Начальник меня раскусил.', 'Boshliq meni darhol fahmlab qoldi.'), { stats: { happiness: -3 } }, 1),
      ]),
      c(L3('Don\'t bother', 'Не стараться', 'Urinib ham o\'tirmaslik'), [o(L3('Life is not only work.', 'Жизнь — это не только работа.', 'Hayot faqat ishdan iborat emas.'), { stats: { happiness: 2 } })]),
    ],
  }),
  ev({
    id: 'start_business', minAge: 22, maxAge: 60, cond: (s) => s.money >= 15000 && s.career !== 'business', weight: 6,
    text: L3('I have savings and an idea for my own business.', 'У меня есть сбережения и идея своего бизнеса.', 'Jamg\'armam va o\'z biznesim uchun g\'oyam bor.'),
    choices: [
      c(L3('Risk everything', 'Рискнуть всем', 'Hammasini tavakkal qilish'), [
        o(L3('The business took off!', 'Бизнес взлетел!', 'Biznes gullab-yashnadi!'), { career: 'business', money: 60000, careerLevel: 1, stats: { happiness: 10 } }, (s) => s.stats.smarts / 10),
        o(L3('Bankrupt in a year. Back to zero.', 'Банкротство через год. Снова ноль.', 'Bir yilda bankrot. Yana noldan.'), { run: (s) => { s.money = Math.min(s.money, 0); }, stats: { happiness: -15 } }, 5),
      ]),
      c(L3('Keep the safe job', 'Остаться на надёжной работе', 'Ishonchli ishda qolish'), [o(L3('Sleep well, dream small.', 'Сплю спокойно, мечтаю скромно.', 'Tinch uxlayman, kamtarona orzu qilaman.'), {})]),
    ],
  }),
  ev({
    id: 'politics', minAge: 30, maxAge: 70, weight: (s) => (s.fame >= 20 || s.career === 'lawyer' || s.career === 'business' ? 8 : 1),
    text: L3('People suggest that I run for city council.', 'Мне предлагают баллотироваться в горсовет.', 'Menga shahar kengashiga nomzodimni qo\'yishni taklif qilishyapti.'),
    choices: [
      c(L3('Run an honest campaign', 'Честная кампания', 'Halol saylov kampaniyasi'), [
        o(L3('Elected! A politician now.', 'Избран! Теперь я политик.', 'Saylandim! Endi siyosatchiman.', 'Избрана! Теперь я политик.'), { career: 'politician', fame: 15 }, (s) => s.stats.morality / 10 + s.fame / 10),
        o(L3('Lost by 300 votes.', 'Проиграл с разницей в 300 голосов.', '300 ovoz farq bilan yutqazdim.', 'Проиграла с разницей в 300 голосов.'), { stats: { happiness: -5 } }, 6),
      ]),
      c(L3('Buy votes', 'Купить голоса', 'Ovoz sotib olish'), [
        o(L3('Elected. The price was high.', 'Избран. Цена была высокой.', 'Saylandim. Narxi baland bo\'ldi.', 'Избрана. Цена была высокой.'), { career: 'politician', fame: 10, money: -20000, stats: { morality: -12 } }, 3),
        o(L3('A journalist found out. Scandal and court.', 'Журналист всё раскопал. Скандал и суд.', 'Jurnalist hammasini fosh qildi. Janjal va sud.'), { fame: 10, stats: { morality: -12 }, jail: 3 }, 1),
      ], { req: (s) => s.money >= 20000 }),
      c(L3('No, politics is dirty', 'Нет, политика — грязное дело', 'Yo\'q, siyosat iflos ish'), [o(L3('I stayed out of it.', 'Я держусь от этого подальше.', 'Undan uzoqda turdim.'), {})]),
    ],
  }),
  ev({
    id: 'presidency', minAge: 40, maxAge: 80, cond: (s) => s.career === 'politician' && s.careerLevel >= 2 && !s.flags.president, weight: 10,
    text: L3('The party wants me to run for president.', 'Партия хочет выдвинуть меня в президенты.', 'Partiya meni prezidentlikka nomzod qilib ko\'rsatmoqchi.'),
    choices: [
      c(L3('Run', 'Баллотироваться', 'Nomzod bo\'lish'), [
        o(L3('I won. The whole country is watching.', 'Я победил. Вся страна смотрит на меня.', 'G\'alaba qozondim. Butun mamlakat menga qarab turibdi.', 'Я победила. Вся страна смотрит на меня.'), { set: ['president'], fame: 40, careerLevel: 2 }, 1),
        o(L3('Lost. Back to the council.', 'Проиграл. Обратно в совет.', 'Yutqazdim. Kengashga qaytdim.', 'Проиграла. Обратно в совет.'), { stats: { happiness: -8 }, fame: 5 }, 3),
      ]),
      c(L3('Decline', 'Отказаться', 'Rad etish'), [o(L3('Some power is too heavy.', 'Некоторая власть слишком тяжела.', 'Ba\'zi hokimiyat juda og\'ir.'), {})]),
    ],
  }),

  /* ---------- love ---------- */
  ev({
    id: 'meet_someone', minAge: 18, maxAge: 75, weight: (s) => (single(s) ? 18 : 0),
    text: L3('I keep meeting the same eyes at the coffee shop.', 'В кофейне я всё время встречаю одни и те же глаза.', 'Qahvaxonada doim bir xil ko\'zlarga duch kelaman.'),
    choices: [
      c(L3('Say hello', 'Поздороваться', 'Salom berish'), [
        o(L3('We talked until closing time. Meet {partner}.', 'Проговорили до закрытия. Знакомьтесь: {partner}.', 'Yopilguncha gaplashdik. Tanishing: {partner}.'), { partner: 'new', stats: { happiness: 8 } }, (s) => s.stats.looks / 10 + 3),
        o(L3('A polite smile, and nothing more.', 'Вежливая улыбка, и ничего больше.', 'Odobli tabassum, boshqa hech narsa.'), { stats: { happiness: -2 } }, 4),
      ]),
      c(L3('Send flowers', 'Отправить цветы', 'Gul yuborish'), [
        o(L3('It worked. Meet {partner}.', 'Сработало. Знакомьтесь: {partner}.', 'Ish berdi. Tanishing: {partner}.'), { partner: 'new', money: -50, stats: { happiness: 8 } }, 3),
        o(L3('The flowers came back with a note: "Taken."', 'Цветы вернули с запиской: «Занято».', 'Gullar «Band» degan yozuv bilan qaytarildi.'), { money: -50, give: ['flowers'] }, 1),
      ]),
      c(L3('Swipe on a dating app instead', 'Лучше полистать приложение знакомств', 'Yaxshisi tanishuv ilovasini varaqlash'), [
        o(L3('A match! Meet {partner}.', 'Мэтч! Знакомьтесь: {partner}.', 'Mos keldi! Tanishing: {partner}.'), { partner: 'new', stats: { happiness: 5 } }, 2),
        o(L3('Forty matches, zero conversations.', 'Сорок мэтчей, ноль разговоров.', 'Qirqta moslik, nolta suhbat.'), { stats: { happiness: -3 } }, 2),
      ], { item: 'phone' }),
      c(L3('Stay alone for now', 'Пока побыть одному', 'Hozircha yolg\'iz qolish', 'Пока побыть одной'), [o(L3('Freedom has its taste.', 'У свободы свой вкус.', 'Erkinlikning o\'z ta\'mi bor.'), {})]),
    ],
  }),
  ev({
    id: 'intimacy', minAge: 18, maxAge: 70, cond: (s) => !!s.rel.partner, weight: 8,
    text: L3('A long evening with {partner}. Candles. Nobody wants to leave.', 'Долгий вечер с {partner}. Свечи. Никто не хочет уходить.', '{partner} bilan uzoq oqshom. Shamlar. Hech kim ketgisi kelmayapti.'),
    choices: [
      c(L3('Stay the night (use protection)', 'Остаться на ночь (с защитой)', 'Tunda qolish (himoya bilan)'), [o(L3('The rest of the night stays between us.', 'Остальное останется между нами.', 'Qolgani oramizda qoladi.'), { take: ['condom'], love: 8, stats: { happiness: 8 } })], { item: 'condom' }),
      c(L3('Stay the night', 'Остаться на ночь', 'Tunda qolish'), [
        o(L3('The rest of the night stays between us.', 'Остальное останется между нами.', 'Qolgani oramizda qoladi.'), { love: 8, stats: { happiness: 8 } }, 3),
        o(L3('Two months later: two lines on the test. We are having a baby.', 'Через два месяца — две полоски на тесте. У нас будет ребёнок.', 'Ikki oydan keyin testda ikki chiziq. Farzandli bo\'lamiz.'), { love: 5, child: true, stats: { happiness: 4 }, set: ['unplanned_child'] }, (s) => (s.age < 45 ? 1 : 0)),
      ]),
      c(L3('Take it slow', 'Не торопиться', 'Shoshilmaslik'), [o(L3('We talked until sunrise instead.', 'Вместо этого мы проговорили до рассвета.', 'Buning o\'rniga tong otguncha gaplashdik.'), { love: 4 })]),
    ],
  }),
  ev({
    id: 'buy_condoms', minAge: 18, maxAge: 60, cond: (s) => !!s.rel.partner && !s.rel.married, weight: 4,
    text: L3('Passing a pharmacy.', 'Прохожу мимо аптеки.', 'Dorixona yonidan o\'tyapman.'),
    choices: [
      c(L3('Buy condoms', 'Купить презервативы', 'Prezervativ sotib olish'), [o(L3('Responsible adult.', 'Ответственный взрослый.', 'Mas\'uliyatli katta odam.'), { give: ['condom', 'condom'], money: -10 })]),
      c(L3('Buy vitamins', 'Купить витамины', 'Vitamin sotib olish'), [o(L3('Health first.', 'Здоровье прежде всего.', 'Avvalo sog\'liq.'), { give: ['medicine'], stats: { health: 2 }, money: -20 })]),
      c(L3('Walk past', 'Пройти мимо', 'O\'tib ketish'), [o(L3('Nothing needed today.', 'Сегодня ничего не нужно.', 'Bugun hech narsa kerak emas.'), {})]),
    ],
  }),
  ev({
    id: 'proposal', minAge: 19, maxAge: 80, cond: (s) => !!s.rel.partner && !s.rel.married && (s.rel.partner?.love ?? 0) >= 55, weight: 10,
    text: L3('{partner} and I have been together a long time. Maybe it\'s time?', 'Мы с {partner} давно вместе. Может, пора?', '{partner} bilan anchadan beri birgamiz. Balki vaqti kelgandir?'),
    choices: [
      c(L3('Propose', 'Сделать предложение', 'Turmush qurishni taklif qilish'), [
        o(L3('Yes! The wedding had two hundred guests and one cake.', 'Да! На свадьбе было двести гостей и один торт.', 'Ha! To\'yda ikki yuz mehmon va bitta tort bor edi.'), { partner: 'marry', money: -5000, stats: { happiness: 15 }, wear: ['trousers', 'shirt'] }, (s) => s.rel.partner?.love ?? 50),
        o(L3('"I\'m not ready." It hurt.', '«Я не готов(а)». Было больно.', '«Men tayyor emasman». Og\'ir botdi.'), { love: -15, stats: { happiness: -8 } }, 30),
      ]),
      c(L3('Not yet', 'Пока нет', 'Hozircha yo\'q'), [o(L3('We are fine as we are.', 'Нам и так хорошо.', 'Bizga shunday ham yaxshi.'), { love: -3 })]),
      c(L3('Break up', 'Расстаться', 'Ajralish'), [o(L3('We cried and went different ways.', 'Мы поплакали и разошлись.', 'Yig\'lashib, har kim o\'z yo\'liga ketdi.'), { partner: 'leave', stats: { happiness: -8 } })]),
    ],
  }),
  ev({
    id: 'baby_plan', minAge: 20, maxAge: 45, cond: (s) => s.rel.married, weight: (s) => (s.rel.children.length < 3 ? 10 : 3),
    text: L3('{partner} asks: "Do you want a child?"', '{partner} спрашивает: «Хочешь ребёнка?»', '{partner} so\'rayapti: «Farzand xohlaysanmi?»'),
    choices: [
      c(L3('Yes', 'Да', 'Ha'), [
        o(L3('A child was born. We named the baby {child}.', 'Родился ребёнок. Мы назвали малыша {child}.', 'Farzandimiz tug\'ildi.'), { child: true, love: 10, stats: { happiness: 15 } }, 4),
        o(L3('It did not work this year. We keep hoping.', 'В этом году не получилось. Мы надеемся.', 'Bu yil bo\'lmadi. Umid qilamiz.'), { stats: { happiness: -4 } }, 1),
      ]),
      c(L3('Not now', 'Не сейчас', 'Hozir emas'), [o(L3('We have time.', 'У нас есть время.', 'Vaqtimiz bor.'), { love: -2 })]),
    ],
  }),
  ev({
    id: 'affair', minAge: 22, maxAge: 70, cond: (s) => s.rel.married, weight: 5,
    text: L3('A colleague is clearly flirting with me. {partner} is away for a week.', 'Коллега явно флиртует со мной. {partner} уехал(а) на неделю.', 'Hamkasbim ochiqchasiga noz-karashma qilyapti. {partner} bir haftaga ketgan.'),
    choices: [
      c(L3('Give in', 'Поддаться', 'Berilish'), [
        o(L3('Nobody found out. I know, though.', 'Никто не узнал. Но я-то знаю.', 'Hech kim bilmadi. Lekin men bilaman.'), { stats: { morality: -10, happiness: 3 }, inc: ['affairs'], run: (s) => { s.rel.lovers += 1; } }, 2),
        o(L3('{partner} found the messages. Divorce.', '{partner} нашёл(ла) переписку. Развод.', '{partner} yozishmalarni topib oldi. Ajrashish.'), { stats: { morality: -10, happiness: -15 }, partner: 'divorce', inc: ['affairs'], run: (s) => { s.rel.lovers += 1; } }, 2),
      ]),
      c(L3('Stay faithful', 'Сохранить верность', 'Sodiq qolish'), [o(L3('I went home and called {partner}.', 'Я ушёл домой и позвонил {partner}.', 'Uyga ketib, {partner}ga qo\'ng\'iroq qildim.', 'Я ушла домой и позвонила {partner}.'), { stats: { morality: 4 }, love: 5 })]),
    ],
  }),
  ev({
    id: 'marriage_crisis', minAge: 25, maxAge: 80, cond: (s) => s.rel.married && (s.rel.partner?.love ?? 100) < 45, weight: 10,
    text: L3('{partner} and I barely talk anymore.', 'Мы с {partner} почти не разговариваем.', '{partner} bilan deyarli gaplashmay qo\'ydik.'),
    choices: [
      c(L3('Family therapy', 'Семейный психолог', 'Oilaviy psixolog'), [
        o(L3('It\'s hard, but we are trying again.', 'Тяжело, но мы снова пытаемся.', 'Qiyin, lekin yana urinib ko\'ryapmiz.'), { love: 20, money: -1500 }, 3),
        o(L3('Therapy showed it was over.', 'Терапия показала, что всё кончено.', 'Terapiya hammasi tugaganini ko\'rsatdi.'), { partner: 'divorce', money: -1500, stats: { happiness: -10 } }, 1),
      ]),
      c(L3('A trip together', 'Совместная поездка', 'Birgalikda sayohat'), [o(L3('The sea reminded us why.', 'Море напомнило нам, ради чего всё это.', 'Dengiz bizga nima uchun ekanini eslatdi.'), { love: 15, money: -3000, set: ['traveled'] })]),
      c(L3('File for divorce', 'Подать на развод', 'Ajrashish uchun ariza berish'), [o(L3('Lawyers, papers, silence.', 'Адвокаты, бумаги, тишина.', 'Advokatlar, qog\'ozlar, jimlik.'), { partner: 'divorce', stats: { happiness: -8 } })]),
    ],
  }),
  ev({
    id: 'partner_dies', minAge: 55, maxAge: 100, cond: (s) => !!s.rel.partner, weight: (s) => Math.max(0, s.age - 55) / 3,
    text: L3('{partner} has been ill for a long time.', '{partner} давно болеет.', '{partner} anchadan beri kasal.'),
    choices: [
      c(L3('Stay by the bed every day', 'Каждый день сидеть у кровати', 'Har kuni yonida o\'tirish'), [o(L3('{partner} died holding my hand.', '{partner} умер(ла), держа меня за руку.', '{partner} qo\'limni ushlagan holda vafot etdi.'), { partner: 'widow', stats: { happiness: -20, morality: 3 } })]),
    ],
  }),

  /* ---------- money & life ---------- */
  ev({
    id: 'buy_car', minAge: 18, maxAge: 80, cond: (s) => s.money >= 8000 && !s.flags.car, weight: 6,
    text: L3('A used car is for sale nearby.', 'Неподалёку продаётся подержанная машина.', 'Yaqin atrofda ishlatilgan mashina sotilyapti.'),
    choices: [
      c(L3('Buy it', 'Купить', 'Sotib olish'), [o(L3('Freedom on four wheels.', 'Свобода на четырёх колёсах.', 'To\'rt g\'ildirakdagi erkinlik.'), { money: -8000, set: ['car'], give: ['car_keys'], stats: { happiness: 6 } })]),
      c(L3('Keep walking', 'Ходить пешком', 'Piyoda yurish'), [o(L3('Good for the legs.', 'Полезно для ног.', 'Oyoqlar uchun foydali.'), { stats: { health: 1 } })]),
    ],
  }),
  ev({
    id: 'car_accident', minAge: 18, maxAge: 90, cond: (s) => !!s.flags.car, weight: 3,
    text: L3('Night road, rain, I\'m tired.', 'Ночная дорога, дождь, я устал.', 'Tungi yo\'l, yomg\'ir, charchaganman.', 'Ночная дорога, дождь, я устала.'),
    choices: [
      c(L3('Pull over and sleep', 'Остановиться и поспать', 'To\'xtab, uxlab olish'), [o(L3('Got home in the morning, alive.', 'Добрался утром, живой.', 'Ertalab uyga tirik yetib keldim.', 'Добралась утром, живая.'), {})]),
      c(L3('Push on', 'Ехать дальше', 'Yo\'lda davom etish'), [
        o(L3('Made it home. Lucky.', 'Доехал. Повезло.', 'Yetib keldim. Omadim keldi.', 'Доехала. Повезло.'), {}, 6),
        o(L3('A crash. Broken ribs, a broken car.', 'Авария. Сломанные рёбра, разбитая машина.', 'Avariya. Singan qovurg\'alar, singan mashina.'), { stats: { health: -25 }, unset: ['car'], take: ['car_keys'] }, 3),
        o(L3('The last thing I saw were headlights.', 'Последнее, что я видел, — фары.', 'Oxirgi ko\'rganim — faralar bo\'ldi.', 'Последнее, что я видела, — фары.'), { die: 'accident' }, 1),
      ]),
      c(L3('Drink a bottle "for warmth" and drive', 'Выпить «для согрева» и ехать', '«Isinish uchun» ichib, haydash'), [
        o(L3('Police stopped me. License gone, court case.', 'Остановила полиция. Права отобрали, суд.', 'Politsiya to\'xtatdi. Guvohnomani olishdi, sud.'), { take: ['vodka'], unset: ['car'], jail: 1, stats: { morality: -5 } }, 2),
        o(L3('I did not see the tree.', 'Я не увидел дерево.', 'Daraxtni ko\'rmadim.', 'Я не увидела дерево.'), { die: 'accident' }, 1),
      ], { item: 'vodka' }),
    ],
  }),
  ev({
    id: 'buy_home', minAge: 25, maxAge: 80, cond: (s) => s.money >= 80000 && !s.flags.own_home, weight: 8,
    text: L3('An apartment I love is for sale.', 'Продаётся квартира моей мечты.', 'Orzuimdagi kvartira sotilyapti.'),
    choices: [
      c(L3('Buy it', 'Купить', 'Sotib olish'), [o(L3('My own walls. A wardrobe for all my things.', 'Свои стены. Шкаф для всех моих вещей.', 'O\'z devorlarim. Barcha narsalarim uchun shkaf.'), { money: -80000, set: ['own_home'], home: true, wear: ['coat'], stats: { happiness: 12 } })]),
      c(L3('Keep renting', 'Продолжать снимать', 'Ijarada yashashda davom etish'), [o(L3('Money stays in the bank.', 'Деньги остаются в банке.', 'Pul bankda qoladi.'), {})]),
    ],
  }),
  ev({
    id: 'lottery', minAge: 18, maxAge: 100, weight: 3,
    text: L3('A lottery ticket costs $5.', 'Лотерейный билет стоит $5.', 'Lotereya chiptasi $5 turadi.'),
    choices: [
      c(L3('Buy one', 'Купить', 'Sotib olish'), [
        o(L3('Nothing. As always.', 'Ничего. Как всегда.', 'Hech narsa. Har doimgidek.'), { money: -5 }, 95),
        o(L3('$1,000! Dinner for everyone.', '$1 000! Ужин для всех.', '$1 000! Hammaga kechki ovqat.'), { money: 1000, stats: { happiness: 5 } }, 4),
        o(L3('JACKPOT. Two million dollars.', 'ДЖЕКПОТ. Два миллиона долларов.', 'DJEKPOT. Ikki million dollar.'), { money: 2_000_000, fame: 10, stats: { happiness: 20 }, give: ['gold_watch'] }, 0.05),
      ]),
      c(L3('Waste of money', 'Пустая трата денег', 'Pulni behuda sarflash'), [o(L3('I kept my $5.', 'Мои $5 при мне.', '$5 im o\'zimda qoldi.'), {})]),
    ],
  }),
  ev({
    id: 'travel', minAge: 18, maxAge: 85, cond: (s) => s.money >= 3000, weight: 5,
    text: L3('A cheap flight abroad.', 'Дешёвый билет за границу.', 'Chet elga arzon chipta.'),
    choices: [
      c(L3('Pack a backpack and go', 'Собрать рюкзак и лететь', 'Ryukzakni yig\'ib, uchish'), [
        o(L3('Mountains, the sea, new food. I came back a little different.', 'Горы, море, новая еда. Я вернулся немного другим.', 'Tog\'lar, dengiz, yangi taomlar. Biroz o\'zgacha bo\'lib qaytdim.', 'Горы, море, новая еда. Я вернулась немного другой.'), { money: -3000, set: ['traveled'], wear: ['backpack'], give: ['passport', 'photo'], stats: { happiness: 12 } }, 10),
        o(L3('I tried to climb a mountain alone.', 'Я попытался подняться на гору в одиночку.', 'Tog\'ga yolg\'iz chiqishga urindim.', 'Я попыталась подняться на гору в одиночку.'), { set: ['traveled'], die: 'adventure' }, 0.2),
      ]),
      c(L3('Stay home', 'Остаться дома', 'Uyda qolish'), [o(L3('Maybe next year.', 'Может, в следующем году.', 'Balki keyingi yil.'), {})]),
    ],
  }),
  ev({
    id: 'gym', minAge: 16, maxAge: 75, weight: 5,
    text: L3('A gym opened next to my house.', 'Рядом с домом открылся спортзал.', 'Uyim yonida sport zali ochildi.'),
    choices: [
      c(L3('Train three times a week', 'Тренироваться три раза в неделю', 'Haftada uch marta shug\'ullanish'), [o(L3('Stronger. Better. Tired.', 'Сильнее. Лучше. Устал.', 'Kuchliroq. Yaxshiroq. Charchadim.', 'Сильнее. Лучше. Устала.'), { stats: { health: 6, looks: 4 }, money: -300, path: { athlete: 1 } })]),
      c(L3('Buy a membership and never go', 'Купить абонемент и не ходить', 'Abonement olib, umuman bormaslik'), [o(L3('A classic.', 'Классика.', 'Klassika.'), { money: -300 })]),
    ],
  }),
  ev({
    id: 'illness', minAge: 25, maxAge: 100, weight: (s) => (s.age > 60 ? 3 : 1),
    text: L3('The doctor looks at my scans for a very long time.', 'Врач очень долго смотрит на мои снимки.', 'Shifokor rentgen suratlarimga juda uzoq qarab turibdi.'),
    choices: [
      c(L3('Expensive treatment abroad', 'Дорогое лечение за границей', 'Chet elda qimmat davolanish'), [
        o(L3('It worked. I got my life back.', 'Помогло. Мне вернули жизнь.', 'Yordam berdi. Hayotim qaytdi.'), { money: -30000, stats: { health: 25 } }, 4),
        o(L3('Too late.', 'Слишком поздно.', 'Juda kech.'), { die: 'cancer' }, 0.5),
      ], { req: (s) => s.money >= 30000 }),
      c(L3('Regular treatment', 'Обычное лечение', 'Oddiy davolanish'), [
        o(L3('Months of treatment. I made it.', 'Месяцы лечения. Я выкарабкался.', 'Oylab davolandim. Tuzaldim.', 'Месяцы лечения. Я выкарабкалась.'), { stats: { health: 10, happiness: -5 }, give: ['medicine'] }, (s) => s.stats.health / 10 + 2),
        o(L3('The treatment did not help.', 'Лечение не помогло.', 'Davolanish yordam bermadi.'), { stats: { health: -30 } }, 2),
      ]),
      c(L3('Ignore it', 'Не обращать внимания', 'E\'tibor bermaslik'), [o(L3('It got worse.', 'Стало хуже.', 'Ahvol yomonlashdi.'), { stats: { health: -20 } })]),
    ],
  }),
  ev({
    id: 'drinking', minAge: 18, maxAge: 80, cond: (s) => !s.flags.drinker, weight: (s) => (s.stats.happiness < 40 ? 10 : 3),
    text: L3('Bad week. A bottle is on the shelf in the shop.', 'Плохая неделя. В магазине на полке стоит бутылка.', 'Yomon hafta. Do\'kon javonida bir shisha turibdi.'),
    choices: [
      c(L3('Buy it and drink alone', 'Купить и выпить одному', 'Sotib olib, yolg\'iz ichish', 'Купить и выпить одной'), [
        o(L3('It helped. For a night. Then it became a habit.', 'Помогло. На одну ночь. Потом это стало привычкой.', 'Yordam berdi. Bir kechaga. Keyin odatga aylandi.'), { set: ['drinker'], give: ['vodka'], stats: { happiness: 3, health: -3 } }, 2),
        o(L3('Just one evening, nothing more.', 'Всего один вечер, не больше.', 'Faqat bir oqshom, boshqa emas.'), { give: ['vodka'], stats: { happiness: 2 } }, 3),
      ]),
      c(L3('Call a friend instead', 'Лучше позвонить другу', 'Yaxshisi do\'stga qo\'ng\'iroq qilish'), [o(L3('We talked for two hours. It helped more.', 'Говорили два часа. Помогло больше.', 'Ikki soat gaplashdik. Ko\'proq yordam berdi.'), { stats: { happiness: 5 } })], { item: 'phone' }),
      c(L3('Go for a walk', 'Пойти погулять', 'Sayr qilish'), [o(L3('Fresh air, clear head.', 'Свежий воздух, ясная голова.', 'Toza havo, tiniq bosh.'), { stats: { happiness: 2, health: 1 } })]),
    ],
  }),
  ev({
    id: 'friend_in_need', minAge: 16, maxAge: 90, weight: 4,
    text: L3('An old friend asks to borrow $2,000.', 'Старый друг просит в долг $2 000.', 'Eski do\'stim $2 000 qarz so\'rayapti.'),
    choices: [
      c(L3('Lend it', 'Одолжить', 'Qarz berish'), [
        o(L3('Paid back in a year with a bottle of good wine.', 'Вернул через год с бутылкой хорошего вина.', 'Bir yildan keyin yaxshi vino bilan qaytardi.'), { stats: { morality: 3 }, friends: 1 }, 2),
        o(L3('Never saw that money or that friend again.', 'Больше не видел ни денег, ни друга.', 'O\'sha pulni ham, do\'stni ham boshqa ko\'rmadim.', 'Больше не видела ни денег, ни друга.'), { money: -2000, stats: { morality: 3 }, friends: -1 }, 2),
      ], { req: (s) => s.money >= 2000 }),
      c(L3('Refuse', 'Отказать', 'Rad etish'), [o(L3('The friendship cooled.', 'Дружба остыла.', 'Do\'stlik soviydi.'), { friends: -1 })]),
    ],
  }),
  ev({
    id: 'war_draft', minAge: 18, maxAge: 45, once: true, weight: 2, cond: (s) => s.career !== 'soldier',
    text: L3('War broke out. A draft notice is in my mailbox.', 'Началась война. В почтовом ящике повестка.', 'Urush boshlandi. Pochta qutimda chaqiruv qog\'ozi.'),
    choices: [
      c(L3('Go and serve', 'Пойти служить', 'Borib xizmat qilish'), [
        o(L3('Two years in hell. I came home.', 'Два года ада. Я вернулся домой.', 'Ikki yil do\'zaxda. Uyga qaytdim.', 'Два года ада. Я вернулась домой.'), { set: ['veteran', 'medal'], give: ['medal'], stats: { health: -10, happiness: -10, morality: 3 } }, 6),
        o(L3('I did not come home.', 'Я не вернулся домой.', 'Uyga qaytmadim.', 'Я не вернулась домой.'), { die: 'war' }, 1),
      ]),
      c(L3('Flee the country', 'Бежать из страны', 'Mamlakatdan qochish'), [o(L3('A new country, a new language, no way back.', 'Новая страна, новый язык, пути назад нет.', 'Yangi mamlakat, yangi til, ortga yo\'l yo\'q.'), { set: ['traveled', 'emigrant'], career: null, money: -2000, give: ['passport'], stats: { happiness: -5 } })]),
      c(L3('Hide', 'Спрятаться', 'Yashirinish'), [
        o(L3('They never found me.', 'Меня так и не нашли.', 'Meni hech qachon topishmadi.'), { stats: { morality: -3 } }, 2),
        o(L3('They found me. Court for evasion.', 'Нашли. Суд за уклонение.', 'Topishdi. Bo\'yin tovlaganim uchun sud.'), { jail: 3 }, 1),
      ]),
    ],
  }),
];
