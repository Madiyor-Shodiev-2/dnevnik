import { c, ev, L3, o } from './dsl';

export const CHILDHOOD = [
  ev({
    id: 'baby_first_word', minAge: 1, maxAge: 2, once: true,
    text: L3('Everyone is waiting for my first word.', 'Все ждут моего первого слова.', 'Hamma birinchi so\'zimni kutyapti.'),
    choices: [
      c(L3('"Mama"', '«Мама»', '«Ona»'), [o(L3('Mom cried with happiness.', 'Мама расплакалась от счастья.', 'Onam baxtdan yig\'lab yubordi.'), { stats: { happiness: 5 } })]),
      c(L3('"Papa"', '«Папа»', '«Dada»'), [o(L3('Dad told the whole street.', 'Папа рассказал всей улице.', 'Dadam butun mahallaga aytib chiqdi.'), { stats: { happiness: 5 } })]),
      c(L3('"No!"', '«Нет!»', '«Yo\'q!»'), [o(L3('A strong character, they said.', 'Сказали, что у меня сильный характер.', 'Xarakteri kuchli ekan, deyishdi.'), { stats: { smarts: 2 } })]),
    ],
  }),
  ev({
    id: 'toddler_clothes', minAge: 3, maxAge: 4, once: true,
    text: L3('Mom brought home my first real clothes with pockets!', 'Мама принесла мою первую настоящую одежду с карманами!', 'Onam cho\'ntakli birinchi haqiqiy kiyimimni olib keldi!'),
    choices: [
      c(L3('Fill the pockets with stones', 'Набить карманы камушками', 'Cho\'ntaklarni toshchalar bilan to\'ldirish'), [o(L3('Shorts on, T-shirt on, pockets heavy. Happy.', 'Шорты, футболка, тяжёлые карманы. Счастье.', 'Shortik, futbolka, og\'ir cho\'ntaklar. Baxt.'), { wear: ['shorts', 'tshirt'], stats: { happiness: 4 } })]),
      c(L3('Hide my teddy in them', 'Спрятать туда мишку', 'U yerga ayiqchani yashirish'), [o(L3('The teddy did not fit, so I carried it by hand.', 'Мишка не влез, пришлось носить в руках.', 'Ayiqcha sig\'madi, qo\'lda ko\'tarib yurdim.'), { wear: ['shorts', 'tshirt'], give: ['teddy'], take: ['rattle'] })]),
    ],
  }),
  ev({
    id: 'kindergarten_fight', minAge: 4, maxAge: 6,
    text: L3('A boy in kindergarten took my toy.', 'В садике мальчик отобрал у меня игрушку.', 'Bog\'chada bir bola o\'yinchog\'imni tortib oldi.'),
    choices: [
      c(L3('Hit him', 'Ударить его', 'Uni urish'), [
        o(L3('I won. The teacher called my parents.', 'Я победил. Воспитательница вызвала родителей.', 'Yutdim. Tarbiyachi ota-onamni chaqirdi.', 'Я победила. Воспитательница вызвала родителей.'), { stats: { morality: -3, happiness: 2 }, inc: ['fights'] }, 2),
        o(L3('He was bigger. I came home with a bruise.', 'Он был больше. Я пришёл домой с синяком.', 'U kattaroq edi. Uyga ko\'kargan holda qaytdim.', 'Он был больше. Я пришла домой с синяком.'), { stats: { health: -3, happiness: -3 }, inc: ['fights'] }),
      ]),
      c(L3('Tell the teacher', 'Пожаловаться воспитательнице', 'Tarbiyachiga aytish'), [o(L3('Got the toy back, and the nickname "snitch".', 'Игрушку вернули, а мне дали кличку «ябеда».', 'O\'yinchoq qaytdi, menga esa «chaqimchi» laqabi berildi.'), { stats: { morality: 2, happiness: -1 } })]),
      c(L3('Let it go', 'Отпустить', 'Qo\'yib yuborish'), [o(L3('I found a better toy anyway.', 'Я всё равно нашёл игрушку получше.', 'Baribir yaxshiroq o\'yinchoq topdim.', 'Я всё равно нашла игрушку получше.'), { stats: { morality: 2 } })]),
    ],
  }),
  ev({
    id: 'school_start', minAge: 6, maxAge: 7, once: true,
    text: L3('First day of school. A new backpack, new jeans, a lot of strangers.', 'Первый день в школе. Новый рюкзак, новые джинсы и куча незнакомцев.', 'Maktabdagi birinchi kun. Yangi ryukzak, yangi jinsi shim va ko\'plab notanish odamlar.'),
    choices: [
      c(L3('Sit at the front', 'Сесть за первую парту', 'Birinchi partaga o\'tirish'), [o(L3('The teacher noticed me right away.', 'Учительница сразу меня заметила.', 'O\'qituvchi meni darhol payqadi.'), { stats: { smarts: 4 }, education: 'school', wear: ['school_bag', 'jeans'], give: ['book'] })]),
      c(L3('Sit at the back', 'Сесть на заднюю парту', 'Orqa partaga o\'tirish'), [o(L3('Found two friends who also hate getting up early.', 'Нашёл двух друзей, которые тоже ненавидят рано вставать.', 'Erta turishni yomon ko\'radigan ikki do\'st topdim.', 'Нашла двух подруг, которые тоже ненавидят рано вставать.'), { friends: 2, education: 'school', wear: ['school_bag', 'jeans'], give: ['book'] })]),
    ],
  }),
  ev({
    id: 'school_test', minAge: 7, maxAge: 17,
    text: L3('Big test tomorrow.', 'Завтра большая контрольная.', 'Ertaga katta nazorat ishi.'),
    choices: [
      c(L3('Study all evening', 'Учить весь вечер', 'Kechqurun bo\'yi o\'qish'), [
        o(L3('Top grade. Mom framed it.', 'Пятёрка. Мама повесила её на стену.', 'A\'lo baho. Onam uni devorga osib qo\'ydi.'), { stats: { smarts: 4, happiness: 2 } }, (s) => s.stats.smarts),
        o(L3('Studied, still failed. Life is unfair.', 'Учил, но всё равно завалил. Жизнь несправедлива.', 'O\'qidim, baribir yiqildim. Hayot adolatsiz.', 'Учила, но всё равно завалила. Жизнь несправедлива.'), { stats: { smarts: 2, happiness: -3 } }, 30),
      ]),
      c(L3('Copy from a friend', 'Списать у друга', 'Do\'stimdan ko\'chirish'), [
        o(L3('Nobody noticed.', 'Никто не заметил.', 'Hech kim sezmadi.'), { stats: { morality: -2 } }, 3),
        o(L3('Caught. Parents called in.', 'Поймали. Вызвали родителей.', 'Ushlandim. Ota-onamni chaqirishdi.'), { stats: { morality: -2, happiness: -4 } }, 1),
      ]),
      c(L3('Play outside instead', 'Пойти гулять', 'O\'rniga ko\'chada o\'ynash'), [o(L3('Bad grade, great day.', 'Плохая оценка, отличный день.', 'Yomon baho, ajoyib kun.'), { stats: { smarts: -2, happiness: 4, health: 1 } })]),
    ],
  }),
  ev({
    id: 'found_wallet', minAge: 8, maxAge: 70,
    text: L3('I found a wallet on the street. There is money inside and an ID.', 'Я нашёл на улице кошелёк. Внутри деньги и документы.', 'Ko\'chada hamyon topib oldim. Ichida pul va hujjatlar bor.', 'Я нашла на улице кошелёк. Внутри деньги и документы.'),
    choices: [
      c(L3('Return it to the owner', 'Вернуть владельцу', 'Egasiga qaytarish'), [
        o(L3('The owner hugged me and gave me a reward.', 'Владелец обнял меня и дал вознаграждение.', 'Egasi meni quchoqlab, mukofot berdi.'), { stats: { morality: 6, happiness: 3 }, money: 50 }, 2),
        o(L3('The owner just took it and left. Still, I feel clean.', 'Владелец просто забрал и ушёл. Но совесть чиста.', 'Egasi shunchaki olib ketdi. Lekin vijdonim pok.'), { stats: { morality: 6 } }),
      ]),
      c(L3('Keep the money', 'Оставить деньги себе', 'Pulni o\'zimga olish'), [o(L3('$200 richer, a little heavier inside.', 'Стал богаче на $200 и чуть тяжелее на душе.', '$200 boyidim, ichimda biroz og\'irlik.', 'Стала богаче на $200 и чуть тяжелее на душе.'), { money: 200, stats: { morality: -6 }, give: ['wallet'], path: { thief: 1 } })]),
    ],
  }),
  ev({
    id: 'pet_dog', minAge: 6, maxAge: 14, once: true,
    text: L3('A stray puppy followed me home.', 'За мной до дома увязался бездомный щенок.', 'Uygacha orqamdan daydi kuchukcha ergashib keldi.', 'За мной до дома увязался бездомный щенок.'),
    choices: [
      c(L3('Beg parents to keep it', 'Упросить родителей оставить', 'Ota-onamdan qoldirishni iltimos qilish'), [
        o(L3('They said yes. His name is Bars.', 'Разрешили. Его зовут Барс.', 'Rozi bo\'lishdi. Uning ismi Bars.'), { stats: { happiness: 10 }, set: ['dog'] }, 2),
        o(L3('They said no. I cried all night.', 'Не разрешили. Я плакал всю ночь.', 'Ruxsat berishmadi. Tun bo\'yi yig\'ladim.', 'Не разрешили. Я плакала всю ночь.'), { stats: { happiness: -6 } }),
      ]),
      c(L3('Give it food and let it go', 'Накормить и отпустить', 'Ovqat berib, qo\'yib yuborish'), [o(L3('It wagged its tail and ran away.', 'Он вильнул хвостом и убежал.', 'U dumini likillatib, qochib ketdi.'), { stats: { morality: 2 } })]),
    ],
  }),
  ev({
    id: 'child_hobby', minAge: 7, maxAge: 12, once: true,
    text: L3('Parents want me to choose an after-school club.', 'Родители хотят, чтобы я выбрал кружок.', 'Ota-onam to\'garak tanlashimni xohlashyapti.', 'Родители хотят, чтобы я выбрала кружок.'),
    choices: [
      c(L3('Football', 'Футбол', 'Futbol'), [o(L3('I run faster than anyone in class.', 'Я бегаю быстрее всех в классе.', 'Sinfda hammadan tez yuguraman.'), { stats: { health: 5 }, path: { athlete: 4 }, give: ['ball'], set: ['sporty'] })]),
      c(L3('Music school', 'Музыкальная школа', 'Musiqa maktabi'), [o(L3('Scales every day. My fingers hurt, but it sounds nice.', 'Гаммы каждый день. Пальцы болят, но звучит красиво.', 'Har kuni gammalar. Barmoqlarim og\'riydi, lekin chiroyli yangraydi.'), { stats: { smarts: 2 }, path: { musician: 4 }, set: ['music'] })]),
      c(L3('Drawing', 'Рисование', 'Rasm chizish'), [o(L3('My drawing hangs in the school hallway.', 'Мой рисунок висит в школьном коридоре.', 'Rasmim maktab yo\'lagida osilib turibdi.'), { stats: { happiness: 3 }, path: { artist: 4 } })]),
      c(L3('Chess and robotics', 'Шахматы и робототехника', 'Shaxmat va robototexnika'), [o(L3('I built a robot that can almost walk.', 'Я собрал робота, который почти ходит.', 'Deyarli yura oladigan robot yasadim.', 'Я собрала робота, который почти ходит.'), { stats: { smarts: 6 }, path: { programmer: 2, scientist: 2 } })]),
      c(L3('Nothing, I like the street', 'Ничего, мне нравится улица', 'Hech narsa, ko\'cha menga yoqadi'), [o(L3('The street teaches its own lessons.', 'Улица учит своим урокам.', 'Ko\'cha o\'z saboqlarini beradi.'), { stats: { morality: -2 }, path: { thief: 2 }, friends: 2 })]),
    ],
  }),
  ev({
    id: 'parents_fight', minAge: 5, maxAge: 16, cond: (s) => s.rel.parentsAlive === 2,
    text: L3('Parents are shouting in the kitchen again.', 'Родители опять кричат на кухне.', 'Ota-onam yana oshxonada baqirishyapti.'),
    choices: [
      c(L3('Put on headphones', 'Надеть наушники', 'Quloqchin taqish'), [o(L3('I learned to disappear into my own world.', 'Я научился исчезать в своём мире.', 'O\'z dunyomga g\'oyib bo\'lishni o\'rgandim.', 'Я научилась исчезать в своём мире.'), { stats: { happiness: -2, smarts: 1 } })]),
      c(L3('Go in and ask them to stop', 'Зайти и попросить перестать', 'Kirib, to\'xtashlarini so\'rash'), [
        o(L3('They went silent and hugged me.', 'Они замолчали и обняли меня.', 'Ular jim bo\'lib, meni quchoqlashdi.'), { stats: { happiness: 3, morality: 2 } }),
        o(L3('Dad slammed the door and left for a week.', 'Папа хлопнул дверью и ушёл на неделю.', 'Dadam eshikni qarsillatib, bir haftaga ketib qoldi.'), { stats: { happiness: -5 } }),
      ]),
    ],
  }),
  ev({
    id: 'steal_candy', minAge: 6, maxAge: 13,
    text: L3('The shop owner turned away. Chocolate is right there.', 'Продавец отвернулся. Шоколадка прямо перед носом.', 'Sotuvchi teskari o\'girildi. Shokolad ko\'z oldimda.'),
    choices: [
      c(L3('Slip it into a pocket', 'Сунуть в карман', 'Cho\'ntakka solish'), [
        o(L3('Sweetest chocolate of my life.', 'Самая сладкая шоколадка в жизни.', 'Hayotimdagi eng shirin shokolad.'), { stats: { morality: -3, happiness: 2 }, path: { thief: 3 }, inc: ['petty_theft'] }, 3),
        o(L3('Caught by the ear. Mom paid and was ashamed.', 'Поймали за ухо. Мама заплатила и сгорала от стыда.', 'Qulog\'imdan ushlashdi. Onam to\'ladi va uyaldi.'), { stats: { morality: -3, happiness: -4 } }, 2),
      ]),
      c(L3('Pay with my savings', 'Заплатить из копилки', 'Cho\'chqachadagi pulimdan to\'lash'), [o(L3('Honest chocolate tastes fine too.', 'Честная шоколадка тоже вкусная.', 'Halol shokolad ham mazali.'), { stats: { morality: 2 } })]),
    ],
  }),
];
