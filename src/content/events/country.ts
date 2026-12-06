import type { LifeState } from '../../engine/types';
import { c, ev, L3, o } from './dsl';

const male = (s: LifeState) => s.gender === 'm';

/** Events that only happen in some birth countries. */
export const COUNTRY_EVENTS = [
  /* ---------- conscription: Russia, Uzbekistan, Turkey ---------- */
  ev({
    id: 'conscription', minAge: 18, maxAge: 27, weight: 40, countries: ['ru', 'uz', 'tr'],
    cond: (s) => male(s) && !s.flags.served && s.career !== 'soldier',
    text: L3('A notice from the military office: time for my mandatory service.', 'Повестка из военкомата: пора отдавать долг Родине.', "Harbiy komissariatdan chaqiruv qog'ozi: majburiy xizmat vaqti keldi."),
    choices: [
      c(L3('Serve my year', 'Отслужить год', 'Bir yil xizmat qilish'), [
        o(L3('A year of boots, sand and friends for life. I came back a different man.', 'Год сапог, песка и друзей на всю жизнь. Вернулся другим человеком.', "Bir yil etik, qum va bir umrlik do'stlar. Boshqa odam bo'lib qaytdim."), { set: ['served', 'veteran'], stats: { health: 5, smarts: -1 }, friends: 3, career: null }, 5),
        o(L3('An accident at the training ground. I came home with a limp.', 'Несчастный случай на полигоне. Вернулся хромым.', 'Poligonda baxtsiz hodisa. Uyga oqsoqlanib qaytdim.'), { set: ['served', 'veteran'], stats: { health: -20 } }, 1),
      ]),
      c(L3('Get a deferment as a student', 'Получить отсрочку как студент', 'Talaba sifatida kechiktirish olish'), [o(L3('Paperwork, stamps, and I am free for now.', 'Бумажки, печати, и я пока свободен.', "Qog'ozlar, muhrlar va hozircha ozodman."), { set: ['served'] })], { req: (s) => !!s.flags.student || s.education === 'university' }),
      c(L3('Pay someone to "lose" my file', 'Заплатить, чтобы моё дело «потерялось»', "Hujjatlarim «yo'qolib qolishi» uchun pul to'lash"), [
        o(L3('My file disappeared. So did $3,000.', 'Дело исчезло. Вместе с $3,000.', "Hujjatlarim g'oyib bo'ldi. $3,000 bilan birga."), { money: -3000, set: ['served'], stats: { morality: -8 } }, 3),
        o(L3('The officer was honest. Court for bribery.', 'Офицер оказался честным. Суд за взятку.', "Ofitser halol chiqdi. Pora uchun sud."), { money: -3000, jail: 2, stats: { morality: -8 } }, 1),
      ], { req: (s) => s.money >= 3000 }),
      c(L3('Hide from the draft', 'Скрываться от призыва', 'Chaqiruvdan yashirinish'), [
        o(L3('Two years of living at friends\' places. They gave up.', 'Два года по квартирам друзей. От меня отстали.', "Ikki yil do'stlarnikida yashadim. Mendan qo'l siltashdi."), { set: ['served'], stats: { happiness: -5 } }, 2),
        o(L3('Caught at a checkpoint.', 'Поймали на проверке документов.', 'Hujjat tekshiruvida ushlandim.'), { jail: 1 }, 1),
      ]),
    ],
  }),

  /* ---------- Uzbekistan ---------- */
  ev({
    id: 'uz_toy', minAge: 8, maxAge: 85, countries: ['uz'],
    text: L3('A cousin\'s wedding: six hundred guests, plov at dawn, a singer from the radio.', 'Свадьба двоюродного брата: шестьсот гостей, плов на рассвете, певец с радио.', "Amakivachchaning to'yi: olti yuz mehmon, tongda osh, radiodagi xonanda."),
    choices: [
      c(L3('Dance until the last song', 'Танцевать до последней песни', "Oxirgi qo'shiqqacha raqs tushish"), [o(L3('My legs hurt for three days. Worth it.', 'Ноги болели три дня. Оно того стоило.', "Uch kun oyoqlarim og'ridi. Bunga arzirdi."), { stats: { happiness: 8, health: 1 }, friends: 2 })]),
      c(L3('Help in the kitchen with the plov', 'Помогать на кухне с пловом', 'Oshxonada osh pishirishga yordam berish'), [o(L3('The old oshpaz showed me his secret. Now I know it too.', 'Старый ошпаз показал мне свой секрет. Теперь я его знаю.', "Keksa oshpaz menga sirini ko'rsatdi. Endi men ham bilaman."), { path: { chef: 4 }, stats: { morality: 2 } })]),
      c(L3('Look for someone special among the guests', 'Высматривать кого-то особенного среди гостей', 'Mehmonlar orasidan maxsus birovni izlash'), [
        o(L3('Our mothers noticed before we did. Meet {partner}.', 'Наши мамы заметили раньше нас. Знакомьтесь: {partner}.', "Onalarimiz bizdan oldin payqashdi. Tanishing: {partner}."), { partner: 'new', stats: { happiness: 8 } }, 2),
        o(L3('Aunties asked "when is your wedding?" forty times.', 'Тётушки сорок раз спросили: «А когда твоя свадьба?»', "Xolalar qirq marta «Sening to'ying qachon?» deb so'rashdi."), { stats: { happiness: -2 } }, 2),
      ], { req: (s) => s.age >= 18 && !s.rel.partner }),
    ],
  }),
  ev({
    id: 'uz_migrant', minAge: 19, maxAge: 45, countries: ['uz'], cond: (s) => !s.career || s.career === 'worker',
    text: L3('A neighbour says there is good money on construction sites in Moscow.', 'Сосед говорит, что на стройках в Москве хорошие деньги.', "Qo'shni Moskvadagi qurilishlarda yaxshi pul borligini aytyapti."),
    choices: [
      c(L3('Go and work there', 'Поехать работать', 'Borib ishlash'), [
        o(L3('Three winters in a cold dormitory. I sent money home every month and built my parents a new roof.', 'Три зимы в холодном общежитии. Каждый месяц отправлял деньги домой и построил родителям новую крышу.', "Uch qish sovuq yotoqxonada. Har oy uyga pul yubordim va ota-onamga yangi tom qurib berdim."), { career: 'worker', money: 15000, set: ['traveled', 'migrant'], give: ['passport'], stats: { health: -5, morality: 5 } }, 4),
        o(L3('The boss disappeared with three months of our wages.', 'Бригадир исчез с нашей зарплатой за три месяца.', "Brigadir uch oylik maoshimiz bilan g'oyib bo'ldi."), { set: ['traveled', 'migrant'], give: ['passport'], stats: { happiness: -10 } }, 1),
      ]),
      c(L3('Stay home and find something here', 'Остаться и найти что-то здесь', 'Uyda qolib, shu yerdan biror narsa topish'), [o(L3('Less money, but mom\'s plov every Thursday.', 'Денег меньше, зато мамин плов каждый четверг.', "Pul kamroq, lekin har payshanba onamning oshi."), { stats: { happiness: 3 } })]),
    ],
  }),
  ev({
    id: 'uz_navruz', minAge: 4, maxAge: 95, countries: ['uz'],
    text: L3('Navruz. The whole mahalla stirs sumalak all night.', 'Навруз. Вся махалля всю ночь мешает сумаляк.', "Navro'z. Butun mahalla tun bo'yi sumalak kovlaydi."),
    choices: [
      c(L3('Stir and make a wish', 'Мешать и загадать желание', 'Kovlab, niyat qilish'), [o(L3('I made a wish. I won\'t write it here, or it won\'t come true.', 'Я загадал желание. Не напишу его здесь, а то не сбудется.', "Niyat qildim. Bu yerga yozmayman, aks holda amalga oshmaydi.", 'Я загадала желание. Не напишу его здесь, а то не сбудется.'), { stats: { happiness: 6, morality: 2 } })]),
      c(L3('Sleep, and eat it in the morning', 'Поспать, а утром поесть', 'Uxlab, ertalab yeyish'), [o(L3('Sweet, warm and still the best taste of spring.', 'Сладкий, тёплый, и всё ещё лучший вкус весны.', "Shirin, iliq va hali ham bahorning eng yaxshi ta'mi."), { stats: { happiness: 3 } })]),
    ],
  }),

  /* ---------- Russia ---------- */
  ev({
    id: 'ru_dacha', minAge: 5, maxAge: 90, countries: ['ru'],
    text: L3('Summer at the dacha: mosquitoes, potatoes and grandma\'s pancakes.', 'Лето на даче: комары, картошка и бабушкины блины.', "Dachadagi yoz: chivinlar, kartoshka va buvimning quymoqlari."),
    choices: [
      c(L3('Dig the potatoes honestly', 'Честно копать картошку', 'Kartoshkani halol kavlash'), [o(L3('Forty buckets. My back remembers every one.', 'Сорок вёдер. Спина помнит каждое.', "Qirq chelak. Belim har birini eslaydi."), { stats: { health: 2, morality: 2 }, path: { farmer: 2 } })]),
      c(L3('Escape to the river with the neighbours\' kids', 'Сбежать на речку с соседскими ребятами', "Qo'shni bolalar bilan daryoga qochish"), [
        o(L3('The best summer of my life.', 'Лучшее лето в жизни.', 'Hayotimdagi eng yaxshi yoz.'), { stats: { happiness: 8 }, friends: 2 }, 6),
        o(L3('The current was stronger than I thought. A fisherman pulled me out.', 'Течение оказалось сильнее, чем я думал. Меня вытащил рыбак.', "Oqim o'ylaganimdan kuchliroq ekan. Meni baliqchi tortib oldi.", 'Течение оказалось сильнее, чем я думала. Меня вытащил рыбак.'), { stats: { health: -5 } }, 1),
      ]),
    ],
  }),
  ev({
    id: 'ru_new_year', minAge: 3, maxAge: 95, countries: ['ru'],
    text: L3('New Year\'s Eve. Salad, the President on TV, the chimes.', 'Новый год. Оливье, президент по телевизору, куранты.', "Yangi yil. Olivye salati, televizorda prezident, kurantlar."),
    choices: [
      c(L3('Write a wish on paper, burn it, drink the ashes', 'Написать желание, сжечь и выпить пепел', "Niyatni qog'ozga yozib, yoqib, kulini ichish"), [o(L3('Swallowed it in time. This year will be different.', 'Успел проглотить. В этом году всё будет иначе.', "Vaqtida yutib yubordim. Bu yil hammasi boshqacha bo'ladi.", 'Успела проглотить. В этом году всё будет иначе.'), { stats: { happiness: 5 } })]),
      c(L3('Go out to the snowy yard for fireworks', 'Выйти во двор на салют', 'Mushakbozlik uchun qorli hovliga chiqish'), [o(L3('Snow in my collar, sparks in the sky.', 'Снег за шиворотом, искры в небе.', "Yoqamda qor, osmonda uchqunlar."), { stats: { happiness: 6 }, friends: 1 })]),
    ],
  }),

  /* ---------- Turkey ---------- */
  ev({
    id: 'tr_bayram', minAge: 4, maxAge: 14, countries: ['tr'],
    text: L3('Bayram morning: new clothes and visits to every elder in the family.', 'Утро байрама: новая одежда и визиты ко всем старшим в семье.', "Bayram tongi: yangi kiyim va oiladagi barcha kattalarnikiga tashrif."),
    choices: [
      c(L3('Kiss every hand politely', 'Вежливо целовать руки старшим', "Har bir kattaning qo'lini odob bilan o'pish"), [o(L3('My pockets filled with sweets and coins.', 'Карманы набиты конфетами и монетами.', "Cho'ntaklarim shirinlik va tangalarga to'ldi."), { money: 100, stats: { happiness: 5, morality: 2 } })]),
      c(L3('Run off to play with cousins', 'Убежать играть с двоюродными', 'Amakivachchalar bilan o\'ynashga qochish'), [o(L3('Grandma frowned, then laughed.', 'Бабушка нахмурилась, а потом рассмеялась.', "Buvim qovog'ini soldi, keyin kulib yubordi."), { stats: { happiness: 6 }, friends: 2 })]),
    ],
  }),
  ev({
    id: 'tr_tea_garden', minAge: 25, maxAge: 95, countries: ['tr'],
    text: L3('An old man at the tea garden invites me to a game of tavla.', 'Старик в чайном саду зовёт сыграть в нарды.', 'Choyxonadagi bir chol meni nard o\'ynashga taklif qildi.'),
    choices: [
      c(L3('Play for the tea', 'Играть на чай', "Choy uchun o'ynash"), [
        o(L3('I won. He paid for the tea and told me about his youth.', 'Я выиграл. Он заплатил за чай и рассказал о своей молодости.', "Yutdim. U choy pulini to'ladi va yoshligi haqida gapirib berdi.", 'Я выиграла. Он заплатил за чай и рассказал о своей молодости.'), { stats: { happiness: 4, smarts: 1 }, friends: 1 }, 1),
        o(L3('He destroyed me in ten minutes. We are friends now.', 'Он разгромил меня за десять минут. Теперь мы друзья.', "U meni o'n daqiqada yutib oldi. Endi do'stmiz."), { stats: { happiness: 3 }, friends: 1 }, 2),
      ]),
      c(L3('Politely decline', 'Вежливо отказаться', 'Muloyimlik bilan rad etish'), [o(L3('Tea alone tastes fine too.', 'Чай в одиночестве тоже вкусный.', "Yolg'iz ichilgan choy ham mazali."), {})]),
    ],
  }),

  /* ---------- Germany ---------- */
  ev({
    id: 'de_oktoberfest', minAge: 18, maxAge: 80, countries: ['de'],
    text: L3('Oktoberfest in Munich. Giant beer mugs, brass band, a stranger in lederhosen hugging me.', 'Октоберфест в Мюнхене. Огромные кружки, духовой оркестр, незнакомец в ледерхозе обнимает меня.', "Myunxendagi Oktoberfest. Ulkan krujkalar, duxovoy orkestr, ledergozendagi notanish odam meni quchoqlayapti."),
    choices: [
      c(L3('One more Maß!', 'Ещё одну кружку!', 'Yana bir krujka!'), [
        o(L3('I sang songs I don\'t know with people I\'ll never see again.', 'Пел песни, которых не знаю, с людьми, которых больше не увижу.', "Bilmagan qo'shiqlarimni boshqa ko'rmaydigan odamlar bilan kuyladim.", 'Пела песни, которых не знаю, с людьми, которых больше не увижу.'), { stats: { happiness: 7, health: -2 }, friends: 2 }, 3),
        o(L3('I woke up on a bench with someone else\'s hat.', 'Проснулся на скамейке в чужой шляпе.', "Skameykada birovning shlyapasi bilan uyg'ondim.", 'Проснулась на скамейке в чужой шляпе.'), { stats: { health: -4 } }, 1),
      ]),
      c(L3('Just the pretzel and the rides', 'Только крендель и аттракционы', 'Faqat kulcha va attraksionlar'), [o(L3('Sober, happy, sticky fingers.', 'Трезвый, счастливый, липкие пальцы.', "Hushyor, baxtli, barmoqlar yopishqoq."), { stats: { happiness: 4 } })]),
    ],
  }),
  ev({
    id: 'de_bureaucracy', minAge: 18, maxAge: 90, countries: ['de'],
    text: L3('A letter from the office: a form is missing. The form to request the form.', 'Письмо из ведомства: не хватает формуляра. Формуляра для запроса формуляра.', "Idoradan xat: bir blanka yetishmaydi. Blankani so'rash uchun blanka."),
    choices: [
      c(L3('Fill everything in, in triplicate', 'Заполнить всё в трёх экземплярах', "Hammasini uch nusxada to'ldirish"), [o(L3('Six weeks later: approved. I framed the stamp.', 'Через шесть недель: одобрено. Я повесил печать в рамку.', "Olti haftadan keyin: tasdiqlandi. Muhrni ramkaga solib qo'ydim.", 'Через шесть недель: одобрено. Я повесила печать в рамку.'), { stats: { smarts: 2, happiness: -1 } })]),
      c(L3('Ignore the letter', 'Проигнорировать письмо', "Xatga e'tibor bermaslik"), [o(L3('A fine arrived. Then a second letter about the fine.', 'Пришёл штраф. Потом второе письмо о штрафе.', "Jarima keldi. Keyin jarima haqida ikkinchi xat."), { money: -150, stats: { happiness: -2 } })]),
    ],
  }),

  /* ---------- Brazil ---------- */
  ev({
    id: 'br_carnaval', minAge: 16, maxAge: 80, countries: ['br'],
    text: L3('Carnaval! The samba school needs one more dancer.', 'Карнавал! Школе самбы нужен ещё один танцор.', "Karnaval! Samba maktabiga yana bitta raqqos kerak."),
    choices: [
      c(L3('Put on the feathers and dance', 'Надеть перья и танцевать', 'Patlarni kiyib, raqsga tushish'), [o(L3('Four nights without sleep. Some photos of me are now famous.', 'Четыре ночи без сна. Некоторые мои фото теперь знамениты.', "To'rt kecha uyqusiz. Ba'zi suratlarim endi mashhur."), { stats: { happiness: 10, health: -2 }, fame: 3, friends: 3 })]),
      c(L3('Watch from the street with a cold drink', 'Смотреть с улицы с холодным напитком', 'Ko\'chadan sovuq ichimlik bilan tomosha qilish'), [
        o(L3('Music in my chest until morning.', 'Музыка в груди до самого утра.', "Tonggacha ko'kragimda musiqa."), { stats: { happiness: 5 } }, 4),
        o(L3('Someone took my phone from my pocket in the crowd.', 'В толпе у меня из кармана вытащили телефон.', "Olomon ichida cho'ntagimdan telefonimni o'g'irlashdi."), { take: ['phone'], stats: { happiness: -4 } }, (s) => (s.inv && JSON.stringify(s.inv.slots).includes('"phone"') ? 1 : 0)),
      ]),
    ],
  }),
  ev({
    id: 'br_football', minAge: 6, maxAge: 16, countries: ['br'],
    text: L3('Barefoot football on the beach. A man in sunglasses has been watching me for an hour.', 'Футбол босиком на пляже. Мужчина в тёмных очках смотрит на меня уже час.', "Plyajda yalangoyoq futbol. Qora ko'zoynakli bir odam bir soatdan beri menga qarab turibdi."),
    choices: [
      c(L3('Show him my best tricks', 'Показать свои лучшие финты', "Unga eng zo'r fintlarimni ko'rsatish"), [
        o(L3('He was a scout. "Come to the academy on Monday."', 'Это был скаут. «Приходи в академию в понедельник».', "U skaut ekan. «Dushanba kuni akademiyaga kel»."), { path: { athlete: 8 }, set: ['sporty'], give: ['ball'], stats: { happiness: 8 } }, (s) => s.stats.health / 20),
        o(L3('He just liked football. Still, he clapped.', 'Он просто любил футбол. Но всё равно похлопал.', "U shunchaki futbolni yaxshi ko'rar ekan. Baribir qarsak chaldi."), { stats: { happiness: 3 } }, 3),
      ]),
      c(L3('Keep playing like nobody is watching', 'Играть, будто никто не смотрит', "Hech kim qaramayotgandek o'ynash"), [o(L3('Sunset, sand, and the ball. Perfect.', 'Закат, песок и мяч. Идеально.', "Quyosh botishi, qum va to'p. Mukammal."), { stats: { happiness: 4, health: 2 } })]),
    ],
  }),

  /* ---------- Spain ---------- */
  ev({
    id: 'es_sanfermin', minAge: 18, maxAge: 60, countries: ['es'],
    text: L3('Pamplona, San Fermín. Friends dare me to run with the bulls.', 'Памплона, Сан-Фермин. Друзья подбивают бежать перед быками.', "Pamplona, San-Fermin. Do'stlarim buqalar oldidan yugurishga undashyapti."),
    choices: [
      c(L3('Run!', 'Бежать!', 'Yugurish!'), [
        o(L3('Eight hundred metres of pure fear. I made it.', 'Восемьсот метров чистого страха. Я добежал.', "Sakkiz yuz metr sof qo'rquv. Yetib keldim.", 'Восемьсот метров чистого страха. Я добежала.'), { stats: { happiness: 10 }, fame: 2 }, 10),
        o(L3('A horn caught my leg.', 'Рог зацепил ногу.', 'Shox oyog\'imga ilindi.'), { stats: { health: -25 } }, 2),
        o(L3('I tripped in front of the bull.', 'Я споткнулся прямо перед быком.', "Buqaning oldida qoqilib ketdim.", 'Я споткнулась прямо перед быком.'), { die: 'adventure' }, 0.3),
      ]),
      c(L3('Watch from the balcony', 'Смотреть с балкона', 'Balkondan tomosha qilish'), [o(L3('Safer, louder, still unforgettable.', 'Безопаснее, громче, всё равно незабываемо.', "Xavfsizroq, shovqinliroq, baribir unutilmas."), { stats: { happiness: 4 } })]),
    ],
  }),
  ev({
    id: 'es_siesta', minAge: 20, maxAge: 80, countries: ['es'],
    text: L3('The boss proposes to cancel the siesta at work.', 'Начальник предлагает отменить сиесту на работе.', "Boshliq ishdagi siyestani bekor qilishni taklif qilyapti."),
    cond: (s) => !!s.career,
    choices: [
      c(L3('Lead the protest', 'Возглавить протест', "Norozilikka boshchilik qilish"), [o(L3('The siesta survived. I am a local hero.', 'Сиеста выжила. Я местный герой.', "Siyesta saqlanib qoldi. Men mahalliy qahramonman."), { stats: { happiness: 5 }, fame: 2, friends: 3 })]),
      c(L3('Work through the afternoon', 'Работать весь день', 'Kun bo\'yi ishlash'), [o(L3('Promotion points, and a sore head.', 'Очки к повышению и больная голова.', "Lavozim uchun ochkolar va og'riyotgan bosh."), { careerLevel: 1, stats: { happiness: -4 } })]),
    ],
  }),

  /* ---------- France ---------- */
  ev({
    id: 'fr_greve', minAge: 18, maxAge: 80, countries: ['fr'],
    text: L3('A national strike. No trains, no metro, everyone is in the street.', 'Национальная забастовка. Ни поездов, ни метро, все на улице.', "Umummilliy ish tashlash. Poyezd ham, metro ham yo'q, hamma ko'chada."),
    choices: [
      c(L3('Join the march', 'Присоединиться к шествию', "Yurishga qo'shilish"), [
        o(L3('We sang, we shouted, we ate sandwiches. It felt like history.', 'Мы пели, кричали и ели сэндвичи. Чувствовалось, что это история.', "Qo'shiq aytdik, baqirdik, sendvich yedik. Bu tarixdek tuyuldi."), { stats: { happiness: 4, morality: 2 }, friends: 2 }, 5),
        o(L3('Tear gas. My eyes burned for hours.', 'Слезоточивый газ. Глаза горели несколько часов.', "Ko'zyosh gazi. Ko'zlarim soatlab achishdi."), { stats: { health: -4 } }, 1),
      ]),
      c(L3('Walk to work, grumbling', 'Идти на работу пешком и ворчать', 'Ishga piyoda borib, to\'ng\'illash'), [o(L3('Twelve kilometres. Very French.', 'Двенадцать километров. Очень по-французски.', "O'n ikki kilometr. Juda fransuzcha."), { stats: { health: 2, happiness: -2 } })]),
    ],
  }),
  ev({
    id: 'fr_bakery', minAge: 6, maxAge: 95, countries: ['fr'],
    text: L3('The baker on the corner offers me the last warm baguette.', 'Булочник на углу предлагает мне последний тёплый багет.', "Burchakdagi novvoy menga oxirgi issiq bagetni taklif qildi."),
    choices: [
      c(L3('Eat the end on the way home', 'Съесть горбушку по дороге домой', "Uyga ketayotib uchini yeb qo'yish"), [o(L3('Tradition. Nobody at home was surprised.', 'Традиция. Дома никто не удивился.', "An'ana. Uyda hech kim ajablanmadi."), { stats: { happiness: 3 } })]),
      c(L3('Give it to the old lady behind me', 'Отдать старушке за мной', "Orqamdagi kampirga berish"), [o(L3('She smiled like it was her birthday.', 'Она улыбнулась так, будто у неё день рождения.', "U go'yo tug'ilgan kuni kabi jilmaydi."), { stats: { morality: 4, happiness: 2 } })]),
    ],
  }),

  /* ---------- USA ---------- */
  ev({
    id: 'us_road_trip', minAge: 18, maxAge: 70, countries: ['us'],
    text: L3('A friend has an old car and a plan: Route 66, coast to coast.', 'У друга старая машина и план: шоссе 66, от побережья до побережья.', "Do'stimning eski mashinasi va rejasi bor: 66-yo'l, qirg'oqdan qirg'oqqacha."),
    choices: [
      c(L3('Pack a bag and go', 'Собрать сумку и ехать', 'Sumkani yig\'ib, yo\'lga chiqish'), [
        o(L3('Diners, deserts, and the best conversations of my life.', 'Закусочные, пустыни и лучшие разговоры в моей жизни.', "Kafelar, cho'llar va hayotimdagi eng yaxshi suhbatlar."), { set: ['traveled'], money: -1500, wear: ['shoulder_bag'], give: ['photo'], stats: { happiness: 12 }, friends: 1 }, 6),
        o(L3('The car died in Arizona. We hitchhiked home.', 'Машина умерла в Аризоне. Домой ехали автостопом.', "Mashina Arizonada buzildi. Uyga avtostop bilan qaytdik."), { set: ['traveled'], money: -800, stats: { happiness: 4 } }, 2),
      ]),
      c(L3('Too busy, maybe next year', 'Слишком занят, может, в следующем году', "Juda bandman, balki keyingi yil", 'Слишком занята, может, в следующем году'), [o(L3('Next year never came.', 'Следующий год так и не наступил.', "Keyingi yil hech qachon kelmadi."), { stats: { happiness: -2 } })]),
    ],
  }),
  ev({
    id: 'us_student_loan', minAge: 22, maxAge: 40, countries: ['us'], cond: (s) => s.education === 'university',
    text: L3('The student loan letter arrived. The number has five digits.', 'Пришло письмо о студенческом кредите. В сумме пять цифр.', "Talabalik krediti haqida xat keldi. Summada besh xonali raqam."),
    choices: [
      c(L3('Pay it off aggressively', 'Агрессивно гасить', "Tezroq to'lab qutulish"), [o(L3('Ten years of rice and beans. Then: freedom.', 'Десять лет риса и фасоли. А потом свобода.', "O'n yil guruch va loviya. Keyin ozodlik."), { money: -30000, stats: { happiness: -4, morality: 2 } })]),
      c(L3('Pay the minimum and live a little', 'Платить минимум и немного пожить', "Minimal to'lab, biroz yashash"), [o(L3('The debt will probably outlive me.', 'Похоже, долг меня переживёт.', "Qarz mendan uzoqroq yashasa kerak."), { money: -10000, stats: { happiness: 2 } })]),
    ],
  }),
];
