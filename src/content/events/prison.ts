import { c, ev, L3, o } from './dsl';

export const PRISON = [
  ev({
    id: 'prison_first_day', minAge: 14, maxAge: 100, prison: true, weight: (s) => (s.flags.prison_first_done ? 0 : 50),
    text: L3('First day in the cell. A big man is sitting on my bunk.', 'Первый день в камере. На моей койке сидит здоровяк.', 'Kameradagi birinchi kun. Karavotimda bahaybat bir odam o\'tiribdi.'),
    choices: [
      c(L3('Tell him to get off', 'Сказать ему слезть', 'Unga turishni aytish'), [
        o(L3('He looked at me for a long time and moved. Respect.', 'Он долго смотрел на меня и пересел. Уважение.', 'U menga uzoq qaradi va joyini bo\'shatdi. Hurmat.'), { set: ['prison_first_done', 'prison_respect'], stats: { happiness: 3 } }, (s) => s.stats.health / 20),
        o(L3('I woke up in the infirmary.', 'Очнулся в медчасти.', 'Tibbiyot bo\'limida o\'zimga keldim.', 'Очнулась в медчасти.'), { set: ['prison_first_done'], stats: { health: -15 } }, 3),
      ]),
      c(L3('Sleep on the floor', 'Спать на полу', 'Polda uxlash'), [o(L3('Cold floor, quiet night.', 'Холодный пол, тихая ночь.', 'Sovuq pol, sokin tun.'), { set: ['prison_first_done'], stats: { happiness: -4 } })]),
    ],
  }),
  ev({
    id: 'prison_gang', minAge: 14, maxAge: 100, prison: true, once: true,
    text: L3('A gang offers protection. In exchange: "favours".', 'Банда предлагает защиту. Взамен — «услуги».', 'To\'da himoya taklif qilyapti. Evaziga — «xizmatlar».'),
    choices: [
      c(L3('Join them', 'Вступить', 'Qo\'shilish'), [o(L3('Nobody touches me now. I owe them, though.', 'Теперь меня никто не трогает. Но я им должен.', 'Endi menga hech kim tegmaydi. Lekin ulardan qarzdorman.', 'Теперь меня никто не трогает. Но я им должна.'), { set: ['prison_gang', 'gang_contact'], path: { mafia: 4 }, stats: { morality: -5 } })]),
      c(L3('Stay alone', 'Держаться особняком', 'Alohida yurish'), [o(L3('Every day is a little war.', 'Каждый день — маленькая война.', 'Har kuni kichik bir urush.'), { stats: { health: -5, happiness: -3 } })]),
    ],
  }),
  ev({
    id: 'prison_shiv', minAge: 14, maxAge: 100, prison: true,
    text: L3('In the workshop I could sharpen a piece of metal.', 'В мастерской можно заточить кусок металла.', 'Ustaxonada bir parcha temirni charxlash mumkin.'),
    choices: [
      c(L3('Make a shiv and hide it in the uniform pocket', 'Сделать заточку и спрятать в кармане робы', 'Charxlangan temir yasab, forma cho\'ntagiga yashirish'), [o(L3('It fits in a small pocket. I feel safer.', 'Влезла в маленький карман. Мне спокойнее.', 'Kichik cho\'ntakka sig\'di. O\'zimni xavfsizroq his qilyapman.'), { give: ['shiv'], stats: { morality: -3 } })]),
      c(L3('Don\'t risk it', 'Не рисковать', 'Tavakkal qilmaslik'), [o(L3('A clean record helps with parole.', 'Чистое дело помогает с УДО.', 'Toza nom muddatidan oldin ozod bo\'lishga yordam beradi.'), { set: ['good_behaviour'] })]),
    ],
  }),
  ev({
    id: 'prison_fight', minAge: 14, maxAge: 100, prison: true, weight: 12,
    text: L3('A fight breaks out in the yard. Someone is coming at me.', 'Во дворе драка. Кто-то идёт прямо на меня.', 'Hovlida mushtlashuv. Kimdir to\'g\'ri menga qarab kelyapti.'),
    choices: [
      c(L3('Use the shiv', 'Пустить в ход заточку', 'Charxlangan temirni ishlatish'), [
        o(L3('He backed off. The guards added two years.', 'Он отступил. Охрана добавила два года.', 'U chekindi. Qorovullar ikki yil qo\'shishdi.'), { take: ['shiv'], stats: { morality: -8 }, run: (s) => { s.prison.yearsLeft += 2; } }, 3),
        o(L3('He had one too.', 'У него тоже была.', 'Unda ham bor ekan.'), { die: 'in_prison' }, 1),
      ], { item: 'shiv' }),
      c(L3('Fight with fists', 'Драться кулаками', 'Mushtlashish'), [
        o(L3('Won. Bruised but respected.', 'Победил. В синяках, но с уважением.', 'Yutdim. Ko\'karib ketdim, lekin hurmat qozondim.', 'Победила. В синяках, но с уважением.'), { stats: { health: -6 }, set: ['prison_respect'] }, (s) => s.stats.health / 15),
        o(L3('Lost badly.', 'Сильно проиграл.', 'Qattiq yutqazdim.', 'Сильно проиграла.'), { stats: { health: -18 } }, 3),
      ]),
      c(L3('Call the guards', 'Позвать охрану', 'Qorovullarni chaqirish'), [o(L3('Safe today. "Snitch" forever.', 'Сегодня цел. Но «стукач» навсегда.', 'Bugun omon qoldim. Lekin «chaqimchi» abadiy.', 'Сегодня цела. Но «стукачка» навсегда.'), { stats: { happiness: -6 }, set: ['good_behaviour'] })]),
    ],
  }),
  ev({
    id: 'prison_study', minAge: 14, maxAge: 100, prison: true,
    text: L3('The prison library has a correspondence course.', 'В тюремной библиотеке есть заочные курсы.', 'Qamoqxona kutubxonasida sirtqi kurslar bor.'),
    choices: [
      c(L3('Study law', 'Изучать право', 'Huquqni o\'rganish'), [o(L3('I know my case better than my lawyer.', 'Я знаю своё дело лучше адвоката.', 'O\'z ishimni advokatdan yaxshiroq bilaman.'), { stats: { smarts: 6 }, path: { lawyer: 3 }, set: ['good_behaviour'] })]),
      c(L3('Write my story', 'Написать свою историю', 'O\'z hikoyamni yozish'), [o(L3('A hundred pages of the truth.', 'Сто страниц правды.', 'Yuz sahifa haqiqat.'), { stats: { smarts: 3, happiness: 4 }, path: { writer: 4 } })]),
      c(L3('Lift weights instead', 'Лучше качаться', 'Yaxshisi og\'irlik ko\'tarish'), [o(L3('Stronger every month.', 'С каждым месяцем сильнее.', 'Har oy kuchliroq.'), { stats: { health: 5, looks: 2 } })]),
    ],
  }),
  ev({
    id: 'prison_parole', minAge: 14, maxAge: 100, prison: true, cond: (s) => s.prison.yearsLeft >= 2,
    text: L3('Parole hearing.', 'Слушание об условно-досрочном освобождении.', 'Muddatidan oldin ozod qilish bo\'yicha sud majlisi.'),
    choices: [
      c(L3('Show sincere regret', 'Искренне раскаяться', 'Chin dildan pushaymon bo\'lish'), [
        o(L3('Released early!', 'Освобождён досрочно!', 'Muddatidan oldin ozod qilindim!', 'Освобождена досрочно!'), { release: true, stats: { morality: 4, happiness: 10 } }, (s) => (s.flags.good_behaviour ? 4 : 1) + s.stats.morality / 25),
        o(L3('Denied.', 'Отказано.', 'Rad etildi.'), { stats: { happiness: -6 } }, (s) => (s.flags.prison_gang ? 5 : 2)),
      ]),
      c(L3('Tell them what I really think', 'Сказать, что я думаю на самом деле', 'Aslida nima o\'ylayotganimni aytish'), [o(L3('The judge added nothing and smiled. Denied.', 'Судья ничего не сказал и улыбнулся. Отказано.', 'Sudya hech narsa demay jilmaydi. Rad etildi.'), { stats: { happiness: -3 } })]),
    ],
  }),
  ev({
    id: 'prison_escape', minAge: 16, maxAge: 80, prison: true, cond: (s) => s.prison.yearsLeft >= 3, weight: 5,
    text: L3('My cellmate found a weak spot in the wall.', 'Сокамерник нашёл слабое место в стене.', 'Kameradoshim devorda zaif joy topdi.'),
    choices: [
      c(L3('Escape tonight', 'Бежать этой ночью', 'Shu kecha qochish'), [
        o(L3('Free. Running. A new name from now on.', 'Свобода. Бег. Отныне новое имя.', 'Ozodlik. Qochish. Bundan buyon yangi ism.'), { release: true, set: ['escaped', 'fugitive'], stats: { happiness: 10 } }, 2),
        o(L3('Searchlight. Dogs. Five more years.', 'Прожектор. Собаки. Ещё пять лет.', 'Projektor. Itlar. Yana besh yil.'), { run: (s) => { s.prison.yearsLeft += 5; } }, 3),
        o(L3('The guard on the tower did not miss.', 'Охранник на вышке не промахнулся.', 'Minoradagi qorovul xato qilmadi.'), { die: 'in_prison' }, 1),
      ]),
      c(L3('Stay and serve my time', 'Остаться и отсидеть', 'Qolib, muddatni o\'tash'), [o(L3('He went alone. They brought him back in a week.', 'Он ушёл один. Через неделю его вернули.', 'U yolg\'iz ketdi. Bir haftadan keyin qaytarib kelishdi.'), { set: ['good_behaviour'] })]),
    ],
  }),
  ev({
    id: 'prison_letter', minAge: 14, maxAge: 100, prison: true,
    text: L3('A letter came for me.', 'Мне пришло письмо.', 'Menga xat keldi.'),
    auto: [
      o(L3('From {partner}: "I\'m waiting for you."', 'От {partner}: «Я жду тебя».', '{partner}dan: «Seni kutyapman».'), { stats: { happiness: 10 }, love: 10 }, (s) => (s.rel.partner ? 3 : 0)),
      o(L3('From mom. She cried, I could tell by the ink.', 'От мамы. Она плакала, это видно по чернилам.', 'Onamdan. U yig\'lagan, siyohdan bilinib turibdi.'), { stats: { happiness: 5 } }, (s) => (s.rel.parentsAlive ? 3 : 0)),
      o(L3('From an old friend. Nobody else wrote.', 'От старого друга. Больше никто не написал.', 'Eski do\'stimdan. Boshqa hech kim yozmadi.'), { stats: { happiness: 3 } }, 1),
    ],
  }),
];
