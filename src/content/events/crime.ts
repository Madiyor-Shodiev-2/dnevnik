import { contraband } from '../../engine/inventory';
import { item } from '../items';
import { c, ev, L3, o } from './dsl';

export const CRIME = [
  ev({
    id: 'police_search', minAge: 14, maxAge: 80, weight: (s) => (contraband(s.inv).length ? 10 : 1),
    text: L3('Police stop me on the street: "Empty your pockets."', 'Полиция останавливает на улице: «Выверните карманы».', 'Politsiya ko\'chada to\'xtatdi: «Cho\'ntaklaringizni bo\'shating».'),
    choices: [
      c(L3('Obey', 'Подчиниться', 'Bo\'ysunish'), [
        o(L3('They found nothing and let me go.', 'Ничего не нашли и отпустили.', 'Hech narsa topishmadi va qo\'yib yuborishdi.'), { stats: { happiness: -1 } }, (s) => (contraband(s.inv).length ? 0 : 1)),
        o(L3('They found what I was carrying. Handcuffs.', 'Нашли то, что я носил с собой. Наручники.', 'Yonimdagi narsani topishdi. Kishanlar.', 'Нашли то, что я носила с собой. Наручники.'), {
          set: ['searched_found'],
          jail: (s) => Math.min(8, contraband(s.inv).reduce((n, id) => n + (id === 'gun' ? 3 : id === 'drugs' ? 2 : 1), 0)),
        }, (s) => (contraband(s.inv).length ? 1 : 0)),
      ]),
      c(L3('Run', 'Бежать', 'Qochish'), [
        o(L3('Got away through the courtyards.', 'Ушёл дворами.', 'Hovlilar orqali qochib qutuldim.', 'Ушла дворами.'), { stats: { health: -1 }, path: { thief: 1 } }, (s) => s.stats.health / 20 + 1),
        o(L3('Caught and charged with resisting arrest.', 'Догнали. Статья за сопротивление.', 'Ushlashdi. Qarshilik ko\'rsatganlik uchun ayblov.'), { jail: 1 }, 2),
      ]),
      c(L3('Offer a bribe', 'Предложить взятку', 'Pora taklif qilish'), [
        o(L3('The officer took it and walked away.', 'Полицейский взял и ушёл.', 'Politsiyachi olib, ketib qoldi.'), { money: -500, stats: { morality: -4 } }, 2),
        o(L3('Wrong officer. Attempted bribery.', 'Не тот полицейский. Попытка дачи взятки.', 'Noto\'g\'ri politsiyachi. Pora berishga urinish.'), { money: -500, jail: 2 }, 1),
      ], { req: (s) => s.money >= 500 }),
    ],
  }),
  ev({
    id: 'robbery_chance', minAge: 16, maxAge: 60, weight: (s) => (s.stats.morality < 40 || s.career === 'thief' ? 8 : 2),
    text: L3('Late at night, a man with an expensive watch in an empty alley.', 'Поздно ночью в пустом переулке мужчина с дорогими часами.', 'Kech tunda bo\'m-bo\'sh tor ko\'chada qimmatbaho soatli bir erkak.'),
    choices: [
      c(L3('Threaten him with the knife', 'Пригрозить ножом', 'Pichoq bilan qo\'rqitish'), [
        o(L3('He gave me everything and ran.', 'Он отдал всё и убежал.', 'U hammasini berib, qochib ketdi.'), { give: ['gold_watch', 'cash'], money: 800, stats: { morality: -12 }, path: { thief: 4 } }, 3),
        o(L3('He fought back. I ran, bleeding.', 'Он дал отпор. Я убежал, истекая кровью.', 'U qarshilik ko\'rsatdi. Qonga belanib qochdim.', 'Он дал отпор. Я убежала, истекая кровью.'), { stats: { health: -20, morality: -8 } }, 1),
        o(L3('A patrol car turned the corner.', 'Из-за угла выехала патрульная машина.', 'Burchakdan patrul mashinasi chiqib keldi.'), { stats: { morality: -8 }, jail: 4 }, 1),
      ], { item: 'knife' }),
      c(L3('Pick his pocket quietly', 'Тихо вытащить кошелёк', 'Jimgina hamyonini o\'g\'irlash'), [
        o(L3('Smooth. He never noticed.', 'Чисто. Он даже не заметил.', 'Toza ish. U sezmadi ham.'), { money: 600, give: ['wallet'], stats: { morality: -6 }, path: { thief: 3 } }, (s) => (s.career === 'thief' ? 5 : 2)),
        o(L3('He grabbed my wrist and shouted for the police.', 'Он схватил меня за руку и позвал полицию.', 'U bilagimdan ushlab, politsiyani chaqirdi.'), { jail: 1 }, 2),
      ]),
      c(L3('Walk past', 'Пройти мимо', 'O\'tib ketish'), [o(L3('Not my night, not my life.', 'Не моя ночь, не моя жизнь.', 'Mening tunim emas, mening hayotim emas.'), { stats: { morality: 1 } })]),
    ],
  }),
  ev({
    id: 'buy_gun', minAge: 18, maxAge: 70, cond: (s) => !!s.flags.gang_contact || s.career === 'thief' || s.career === 'mafia', weight: 4,
    text: L3('A guy offers a pistol, no questions asked.', 'Один тип предлагает пистолет без лишних вопросов.', 'Bir kimsa ortiqcha savollarsiz to\'pponcha taklif qilyapti.'),
    choices: [
      c(L3('Buy it ($800)', 'Купить ($800)', 'Sotib olish ($800)'), [o(L3('Heavy. It needs a big pocket or a bag.', 'Тяжёлый. Нужен большой карман или сумка.', 'Og\'ir. Katta cho\'ntak yoki sumka kerak.'), { money: -800, give: ['gun'], stats: { morality: -5 } })], { req: (s) => s.money >= 800 }),
      c(L3('No', 'Нет', 'Yo\'q'), [o(L3('Some doors are better left closed.', 'Некоторые двери лучше не открывать.', 'Ba\'zi eshiklarni ochmagan ma\'qul.'), {})]),
    ],
  }),
  ev({
    id: 'drug_deal', minAge: 16, maxAge: 60, cond: (s) => !!s.flags.gang_contact || s.stats.morality < 35, weight: 5,
    text: L3('They offer me to sell a few bags on the side. Good money.', 'Мне предлагают продавать пакетики. Хорошие деньги.', 'Menga paketchalar sotishni taklif qilishyapti. Yaxshi pul.'),
    choices: [
      c(L3('Take the bags', 'Взять пакетики', 'Paketchalarni olish'), [o(L3('A bag went into my pocket. Customers called every night.', 'Пакетик лёг в карман. Клиенты звонили каждую ночь.', 'Paketcha cho\'ntagimga tushdi. Mijozlar har kecha qo\'ng\'iroq qilishardi.'), { give: ['drugs'], money: 4000, stats: { morality: -10 }, path: { mafia: 3 } })]),
      c(L3('Try it myself', 'Попробовать самому', 'O\'zim tatib ko\'rish', 'Попробовать самой'), [
        o(L3('The world became bright. Then grey. Then I needed more.', 'Мир стал ярким. Потом серым. Потом захотелось ещё.', 'Dunyo yorqin bo\'ldi. Keyin kulrang. Keyin yana kerak bo\'lib qoldi.'), { set: ['addict'], stats: { happiness: 5, health: -8 } }, 3),
        o(L3('My heart nearly stopped. Never again.', 'Сердце чуть не остановилось. Больше никогда.', 'Yuragim to\'xtab qolishiga sal qoldi. Boshqa hech qachon.'), { stats: { health: -15 } }, 1),
      ]),
      c(L3('Refuse', 'Отказаться', 'Rad etish'), [o(L3('I blocked their number.', 'Я заблокировал их номер.', 'Ularning raqamini blokladim.', 'Я заблокировала их номер.'), { stats: { morality: 2 } })]),
    ],
  }),
  ev({
    id: 'addiction', minAge: 16, maxAge: 80, cond: (s) => !!s.flags.addict, weight: 15,
    text: L3('I need another dose. Everything else fades.', 'Мне нужна ещё доза. Всё остальное меркнет.', 'Menga yana doza kerak. Qolgan hamma narsa so\'nib qoldi.'),
    choices: [
      c(L3('Go to rehab', 'Лечь в реабилитационный центр', 'Reabilitatsiya markaziga yotish'), [
        o(L3('Clean. One day at a time.', 'Чист. Один день за раз.', 'Tozaman. Har kuni bir qadam.', 'Чиста. Один день за раз.'), { unset: ['addict'], set: ['recovered'], stats: { health: 10, happiness: 5 }, money: -5000 }, 2),
        o(L3('Ran away after a week.', 'Сбежал через неделю.', 'Bir haftadan keyin qochib ketdim.', 'Сбежала через неделю.'), { money: -5000, stats: { happiness: -5 } }, 2),
      ]),
      c(L3('One more dose', 'Ещё одна доза', 'Yana bir doza'), [
        o(L3('It was enough. For now.', 'Хватило. Пока.', 'Yetarli bo\'ldi. Hozircha.'), { stats: { health: -8 }, money: -2000 }, 6),
        o(L3('Too much.', 'Слишком много.', 'Juda ko\'p.'), { die: 'overdose' }, 1),
      ]),
    ],
  }),
  ev({
    id: 'heist', minAge: 20, maxAge: 60, cond: (s) => s.career === 'thief' || s.career === 'mafia', weight: 10,
    text: L3('The crew is planning a jewellery store job.', 'Банда готовит налёт на ювелирный магазин.', 'Guruh zargarlik do\'koniga bostirib kirishni rejalashtirmoqda.'),
    choices: [
      c(L3('I\'m in', 'Я в деле', 'Men ham qatnashaman'), [
        o(L3('Clean job. My share is $80,000.', 'Чистая работа. Моя доля — $80 000.', 'Toza ish. Mening ulushim — $80 000.'), { money: 80000, careerLevel: 1, stats: { morality: -10 }, fame: 5, give: ['cash'] }, (s) => (hasLockpick(s) ? 5 : 3)),
        o(L3('Alarm. Sirens. Handcuffs.', 'Сигнализация. Сирены. Наручники.', 'Signalizatsiya. Sirenalar. Kishanlar.'), { jail: 7, fame: 5 }, 3),
        o(L3('The guard had a gun.', 'У охранника был пистолет.', 'Qorovulda to\'pponcha bor ekan.'), { die: 'murdered' }, 0.5),
      ]),
      c(L3('Pass this time', 'В этот раз пропущу', 'Bu safar qatnashmayman'), [o(L3('Two of them were caught. I was lucky.', 'Двоих взяли. Мне повезло.', 'Ikkitasini ushlashdi. Menga omad kulib boqdi.'), {})]),
    ],
  }),
  ev({
    id: 'mafia_invite', minAge: 22, maxAge: 55, cond: (s) => (s.career === 'thief' && s.careerLevel >= 1) || (s.pathScores.mafia ?? 0) >= 6, once: true,
    text: L3('A man in an expensive suit says the boss wants to meet me.', 'Мужчина в дорогом костюме говорит, что босс хочет со мной встретиться.', 'Qimmatbaho kostyumli bir erkak xo\'jayin men bilan uchrashmoqchi ekanini aytdi.'),
    choices: [
      c(L3('Accept and climb the ladder', 'Согласиться и подниматься по лестнице', 'Rozi bo\'lib, zinapoyadan ko\'tarilish'), [o(L3('Years later, they call me "boss" now.', 'Спустя годы «боссом» теперь называют меня.', 'Yillar o\'tib, endi meni «xo\'jayin» deb chaqirishadi.'), { career: 'mafia', wear: ['coat', 'trousers'], give: ['gun'], fame: 15, stats: { morality: -15 } })]),
      c(L3('Refuse politely', 'Вежливо отказаться', 'Muloyimlik bilan rad etish'), [
        o(L3('He smiled and left. I left the city.', 'Он улыбнулся и ушёл. Я уехал из города.', 'U jilmayib ketdi. Men shahardan ketdim.', 'Он улыбнулся и ушёл. Я уехала из города.'), { career: null, set: ['fled_city'] }, 3),
        o(L3('Bosses don\'t like the word "no".', 'Боссы не любят слово «нет».', 'Xo\'jayinlar «yo\'q» so\'zini yoqtirmaydi.'), { die: 'murdered' }, 1),
      ]),
    ],
  }),
  ev({
    id: 'mafia_war', minAge: 25, maxAge: 80, cond: (s) => s.career === 'mafia', weight: 10,
    text: L3('A rival family wants my territory.', 'Конкурирующая семья хочет мою территорию.', 'Raqib oila mening hududimni xohlayapti.'),
    choices: [
      c(L3('Strike first', 'Ударить первым', 'Birinchi bo\'lib zarba berish', 'Ударить первой'), [
        o(L3('The city is mine.', 'Город мой.', 'Shahar meniki.'), { careerLevel: 1, money: 200000, fame: 10, stats: { morality: -10 } }, 3),
        o(L3('They were faster.', 'Они оказались быстрее.', 'Ular tezroq chiqdi.'), { die: 'murdered' }, 1),
      ]),
      c(L3('Negotiate', 'Договориться', 'Kelishish'), [o(L3('We split the city. Peace, for now.', 'Мы поделили город. Мир, пока что.', 'Shaharni bo\'lishib oldik. Hozircha tinchlik.'), { money: 50000 })]),
      c(L3('Go to the police and testify', 'Пойти в полицию и дать показания', 'Politsiyaga borib, ko\'rsatma berish'), [o(L3('Witness protection. A new name, a new city.', 'Программа защиты свидетелей. Новое имя, новый город.', 'Guvohlarni himoya qilish dasturi. Yangi ism, yangi shahar.'), { career: null, set: ['fugitive', 'witness'], stats: { morality: 10 }, fame: -10 })]),
    ],
  }),
];

function hasLockpick(s: { inv: Parameters<typeof contraband>[0] }) {
  return contraband(s.inv).some((id) => item(id).id === 'lockpick');
}
