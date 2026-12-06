import { c, ev, L3, o } from './dsl';

export const OLD_AGE = [
  ev({
    id: 'grandchild', minAge: 45, maxAge: 95, cond: (s) => s.rel.children.length > 0 && !s.flags.grandparent, weight: 8,
    text: L3('{child} called: "You are going to be a grandparent!"', '{child} позвонил(а): «Ты скоро станешь дедушкой... или бабушкой!»', '{child} qo\'ng\'iroq qildi: «Tez orada buvi yoki bobo bo\'lasan!»'),
    choices: [
      c(L3('Cry with joy', 'Расплакаться от счастья', 'Xursandchilikdan yig\'lash'), [o(L3('A tiny hand held my finger.', 'Крошечная ладошка сжала мой палец.', 'Mitti qo\'lcha barmog\'imni ushladi.'), { set: ['grandparent'], stats: { happiness: 15 } })]),
      c(L3('Grumble about getting old', 'Поворчать про старость', 'Qarilikdan noliyish'), [o(L3('Secretly I was happy.', 'Втайне я был счастлив.', 'Ichimda baxtli edim.', 'Втайне я была счастлива.'), { set: ['grandparent'], stats: { happiness: 8 } })]),
    ],
  }),
  ev({
    id: 'old_hobby', minAge: 60, maxAge: 100,
    text: L3('Retirement is long. What do I fill it with?', 'Пенсия длинная. Чем её заполнить?', 'Nafaqa uzoq. Uni nima bilan to\'ldiraman?'),
    choices: [
      c(L3('A garden', 'Сад', 'Bog\''), [o(L3('Tomatoes, apricots and quiet.', 'Помидоры, абрикосы и тишина.', 'Pomidorlar, o\'riklar va sokinlik.'), { stats: { happiness: 6, health: 2 }, path: { farmer: 1 } })]),
      c(L3('Write memoirs', 'Писать мемуары', 'Xotiralar yozish'), [o(L3('This diary helped a lot.', 'Этот дневник очень помог.', 'Bu kundalik juda yordam berdi.'), { stats: { smarts: 2, happiness: 5 }, fame: 2 })]),
      c(L3('Chess in the park', 'Шахматы в парке', 'Bog\'da shaxmat'), [o(L3('I lose to the same old man every day.', 'Каждый день проигрываю одному и тому же старику.', 'Har kuni o\'sha bir cholga yutqazaman.'), { stats: { happiness: 4 }, friends: 2 })]),
    ],
  }),
  ev({
    id: 'old_will', minAge: 65, maxAge: 100, once: true, cond: (s) => s.money > 10000,
    text: L3('Time to write a will.', 'Пора написать завещание.', 'Vasiyatnoma yozish vaqti keldi.'),
    choices: [
      c(L3('Everything to family', 'Всё семье', 'Hammasini oilaga'), [o(L3('Fair and simple.', 'Честно и просто.', 'Adolatli va oddiy.'), { stats: { morality: 3 } })]),
      c(L3('Half to charity', 'Половину на благотворительность', 'Yarmini xayriyaga'), [o(L3('A new school wing will carry my name.', 'Новое крыло школы будет носить моё имя.', 'Maktabning yangi qanoti mening ismim bilan ataladi.'), { run: (s) => { s.money = Math.round(s.money / 2); }, stats: { morality: 10 }, fame: 10 })]),
      c(L3('Spend it all before I go', 'Потратить всё, пока жив(а)', 'Tirik ekanman, hammasini sarflash'), [o(L3('Cruise, champagne, a red convertible.', 'Круиз, шампанское, красный кабриолет.', 'Kruiz, shampan, qizil kabriolet.'), { run: (s) => { s.money = Math.round(s.money * 0.1); }, set: ['traveled'], stats: { happiness: 15 } })]),
    ],
  }),
  ev({
    id: 'old_memory', minAge: 70, maxAge: 100,
    text: L3('I found an old photo in a drawer.', 'Нашёл в ящике старую фотографию.', 'Tortmadan eski surat topib oldim.', 'Нашла в ящике старую фотографию.'),
    choices: [
      c(L3('Keep it in my pocket', 'Носить в кармане', 'Cho\'ntakda olib yurish'), [o(L3('Now it travels with me.', 'Теперь она всегда со мной.', 'Endi u doim men bilan.'), { give: ['photo'], stats: { happiness: 4 } })]),
      c(L3('Call someone from the photo', 'Позвонить кому-то с фото', 'Suratdagi kimgadir qo\'ng\'iroq qilish'), [
        o(L3('We talked for three hours like nothing changed.', 'Проговорили три часа, будто ничего не изменилось.', 'Hech narsa o\'zgarmagandek uch soat gaplashdik.'), { stats: { happiness: 8 }, friends: 1 }, 2),
        o(L3('The number belongs to someone else now.', 'Номер теперь принадлежит кому-то другому.', 'Raqam endi boshqa birovniki.'), { stats: { happiness: -3 } }, 1),
      ], { item: 'phone' }),
    ],
  }),
  ev({
    id: 'old_fall', minAge: 75, maxAge: 100, weight: 4,
    text: L3('I slipped on the stairs.', 'Поскользнулся на лестнице.', 'Zinapoyada toyib ketdim.', 'Поскользнулась на лестнице.'),
    auto: [
      o(L3('Only a bruise. Lucky.', 'Только синяк. Повезло.', 'Faqat ko\'karish. Omadim keldi.'), { stats: { health: -3 } }, 4),
      o(L3('Broken hip. Months in bed.', 'Перелом шейки бедра. Месяцы в постели.', 'Son suyagi sindi. Oylab to\'shakda yotdim.'), { stats: { health: -20, happiness: -6 } }, 2),
    ],
  }),
];
