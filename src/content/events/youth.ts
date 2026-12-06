import { c, ev, L3, o } from './dsl';

export const YOUTH = [
  ev({
    id: 'teen_phone', minAge: 11, maxAge: 15,
    text: L3('Everyone in class has a phone except me.', 'У всех в классе есть телефон, кроме меня.', 'Sinfda mendan boshqa hammada telefon bor.'),
    choices: [
      c(L3('Ask parents for one', 'Попросить у родителей', 'Ota-onamdan so\'rash'), [
        o(L3('A phone for my birthday! It lives in my pocket now.', 'Телефон на день рождения! Теперь он живёт в кармане.', 'Tug\'ilgan kunimga telefon! Endi u cho\'ntagimda yashaydi.'), { give: ['phone'], stats: { happiness: 6 } }, (s) => (s.flags.poor_family ? 1 : 4)),
        o(L3('"We can\'t afford it." I understood.', '«Нам это не по карману». Я понял.', '«Bunga pulimiz yetmaydi». Tushundim.', '«Нам это не по карману». Я поняла.'), { stats: { happiness: -4 } }, (s) => (s.flags.poor_family ? 3 : 1)),
      ]),
      c(L3('Save up from odd jobs', 'Накопить на подработках', 'Qo\'shimcha ishlab jamg\'arish'), [o(L3('A year of washing cars, and it is mine.', 'Год мыл машины — и он мой.', 'Bir yil mashina yuvdim va u meniki.', 'Год мыла машины — и он мой.'), { give: ['phone'], stats: { happiness: 4, morality: 2 }, path: { business: 2 } })]),
    ],
  }),
  ev({
    id: 'teen_smoke', minAge: 13, maxAge: 19, cond: (s) => !s.flags.smoker,
    text: L3('Behind the school, the older kids offer me a cigarette.', 'За школой старшие предлагают сигарету.', 'Maktab orqasida kattalar menga sigaret taklif qilishyapti.'),
    choices: [
      c(L3('Take it', 'Взять', 'Olish'), [o(L3('I coughed, but now I am one of them. A pack went into my pocket.', 'Я закашлялся, но теперь я свой. Пачка отправилась в карман.', 'Yo\'taldim, lekin endi ulardan biriman. Bir quti cho\'ntagimga tushdi.', 'Я закашлялась, но теперь я своя. Пачка отправилась в карман.'), { set: ['smoker'], give: ['cigarettes', 'lighter'], friends: 1, stats: { health: -2 } })]),
      c(L3('Refuse', 'Отказаться', 'Rad etish'), [
        o(L3('They laughed. I did not care.', 'Они посмеялись. Мне было всё равно.', 'Ular kulishdi. Menga farqi yo\'q edi.'), { stats: { health: 1, morality: 1 } }, 2),
        o(L3('They called me a baby for a month.', 'Месяц меня дразнили малышом.', 'Bir oy meni go\'dak deb masxara qilishdi.'), { stats: { happiness: -3 } }),
      ]),
    ],
  }),
  ev({
    id: 'quit_smoking', minAge: 18, maxAge: 90, cond: (s) => !!s.flags.smoker, weight: 6,
    text: L3('The morning cough is getting worse.', 'Утренний кашель всё сильнее.', 'Ertalabki yo\'tal kuchayib bormoqda.'),
    choices: [
      c(L3('Quit for good', 'Бросить навсегда', 'Butunlay tashlash'), [
        o(L3('Hard month. Then I could breathe again.', 'Тяжёлый месяц. А потом я снова смог дышать.', 'Og\'ir oy. Keyin yana nafas ola boshladim.', 'Тяжёлый месяц. А потом я снова смогла дышать.'), { unset: ['smoker'], set: ['quit_smoking'], take: ['cigarettes'], stats: { health: 6 } }, (s) => s.stats.morality / 10 + 3),
        o(L3('Lasted three days.', 'Продержался три дня.', 'Uch kun chidadim.', 'Продержалась три дня.'), { stats: { happiness: -2 } }, 4),
      ]),
      c(L3('One more pack', 'Ещё одну пачку', 'Yana bir quti'), [o(L3('Tomorrow. Definitely tomorrow.', 'Завтра. Точно завтра.', 'Ertaga. Albatta ertaga.'), { stats: { health: -2 } })]),
    ],
  }),
  ev({
    id: 'teen_crush', minAge: 13, maxAge: 17,
    text: L3('I can\'t stop looking at someone in my class.', 'Я не могу перестать смотреть на одного человека из класса.', 'Sinfimdagi bir odamga qarashdan o\'zimni to\'xtata olmayapman.'),
    choices: [
      c(L3('Write a love letter', 'Написать любовное письмо', 'Sevgi maktubi yozish'), [
        o(L3('The answer: "Me too." We held hands after school.', 'Ответ: «Я тоже». Мы держались за руки после уроков.', 'Javob: «Men ham». Darsdan keyin qo\'l ushlashib yurdik.'), { partner: 'new', give: ['love_letter'], stats: { happiness: 10 } }, (s) => s.stats.looks / 20 + 1),
        o(L3('The letter was read out loud to the whole class.', 'Письмо прочитали вслух всему классу.', 'Maktubni butun sinfga ovoz chiqarib o\'qishdi.'), { stats: { happiness: -10 } }, 2),
      ]),
      c(L3('Keep it a secret', 'Хранить в секрете', 'Sir saqlash'), [o(L3('Some loves live only in a diary.', 'Некоторая любовь живёт только в дневнике.', 'Ba\'zi muhabbatlar faqat kundalikda yashaydi.'), { stats: { happiness: -1 }, give: ['diary'] })]),
    ],
  }),
  ev({
    id: 'teen_party', minAge: 15, maxAge: 19,
    text: L3('A party at a friend\'s flat. Parents are away. There is alcohol.', 'Вечеринка у друга. Родителей нет. Есть алкоголь.', 'Do\'stimning uyida ziyofat. Ota-onasi yo\'q. Spirtli ichimlik bor.'),
    choices: [
      c(L3('Drink with everyone', 'Пить со всеми', 'Hamma bilan ichish'), [
        o(L3('Best night ever. Worst morning ever.', 'Лучшая ночь в жизни. Худшее утро в жизни.', 'Eng zo\'r kecha. Eng yomon tong.'), { stats: { happiness: 5, health: -2 }, friends: 2 }, 3),
        o(L3('I woke up at the police station.', 'Я проснулся в отделении полиции.', 'Politsiya bo\'limida uyg\'ondim.', 'Я проснулась в отделении полиции.'), { stats: { happiness: -5 }, inc: ['police_record'] }, 1),
      ]),
      c(L3('Dance, but no alcohol', 'Танцевать, но без алкоголя', 'Raqsga tushish, lekin ichmasdan'), [o(L3('I remember everything, and that\'s great.', 'Я помню всё, и это прекрасно.', 'Hammasini eslayman va bu ajoyib.'), { stats: { happiness: 3, health: 1 } })]),
      c(L3('Stay home', 'Остаться дома', 'Uyda qolish'), [o(L3('Read a book. Missed all the stories on Monday.', 'Читал книгу. В понедельник пропустил все истории.', 'Kitob o\'qidim. Dushanba kuni barcha hikoyalardan bexabar qoldim.', 'Читала книгу. В понедельник пропустила все истории.'), { stats: { smarts: 2 } })]),
    ],
  }),
  ev({
    id: 'bad_company', minAge: 14, maxAge: 22,
    text: L3('Some older guys from the block say they can make quick money. I just have to carry a package.', 'Ребята постарше с района говорят, что можно быстро заработать. Надо просто отнести пакет.', 'Mahalladagi kattaroq yigitlar tez pul topish mumkin deyishyapti. Faqat bir paketni yetkazish kerak.'),
    choices: [
      c(L3('Carry it', 'Отнести', 'Yetkazish'), [
        o(L3('Easy $500. They gave me a knife "just in case".', 'Лёгкие $500. Мне дали нож «на всякий случай».', 'Oson $500. «Har ehtimolga qarshi» deb pichoq berishdi.'), { money: 500, stats: { morality: -6 }, path: { thief: 3, mafia: 3 }, give: ['knife'], set: ['gang_contact'] }, 3),
        o(L3('Police stopped me on the way. There were drugs inside.', 'По дороге остановила полиция. Внутри были наркотики.', 'Yo\'lda politsiya to\'xtatdi. Ichida giyohvand modda bor ekan.'), { stats: { morality: -6 }, jail: 2 }, 1),
      ]),
      c(L3('Say no and walk away', 'Отказаться и уйти', 'Rad etib, ketish'), [o(L3('They looked at me differently after that.', 'После этого на меня смотрели иначе.', 'Shundan keyin menga boshqacha qarashdi.'), { stats: { morality: 3 } })]),
    ],
  }),
  ev({
    id: 'final_exams', minAge: 17, maxAge: 18, weight: 60, cond: (s) => s.education === 'school',
    text: L3('Final exams, then the big one: {exam}. After that, university, work or the army?', 'Выпускные экзамены, а потом самое главное: {exam}. Дальше университет, работа или армия?', "Bitiruv imtihonlari, keyin eng muhimi: {exam}. Undan keyin universitet, ish yoki armiya?"),
    choices: [
      c(L3('Apply to university', 'Поступать в университет', 'Universitetga hujjat topshirish'), [
        o(L3('I got in! A student now.', 'Поступил! Теперь я студент.', 'O\'qishga kirdim! Endi talabaman.', 'Поступила! Теперь я студентка.'), { set: ['student'], stats: { happiness: 8 } }, (s) => s.stats.smarts),
        o(L3('Not enough points. Maybe next year.', 'Не хватило баллов. Может, в следующем году.', 'Ball yetmadi. Balki keyingi yil.'), { stats: { happiness: -8 } }, 40),
      ]),
      c(L3('Start working right away', 'Сразу пойти работать', 'Darhol ishga kirish'), [o(L3('A job on a construction site. My own money.', 'Работа на стройке. Свои деньги.', 'Qurilishda ish. O\'z pulim.'), { career: 'worker', set: ['left_home'], give: ['keys'] })]),
      c(L3('Join the army', 'Пойти в армию', 'Armiyaga borish'), [o(L3('Haircut, uniform, discipline.', 'Стрижка, форма, дисциплина.', 'Soch olish, forma, intizom.'), { career: 'soldier', stats: { health: 5 }, wear: ['belt'] })]),
      c(L3('Drop out and live free', 'Бросить всё и жить свободно', 'Hammasini tashlab, erkin yashash'), [o(L3('No diploma, no plan, no regrets. For now.', 'Ни диплома, ни плана, ни сожалений. Пока.', 'Diplom ham, reja ham, afsus ham yo\'q. Hozircha.'), { education: 'dropout', stats: { happiness: 3, smarts: -2 } })]),
    ],
  }),
  ev({
    id: 'university_years', minAge: 18, maxAge: 24, weight: 60, cond: (s) => !!s.flags.student,
    text: L3('University. What do I study?', 'Университет. На кого учиться?', 'Universitet. Qaysi yo\'nalishda o\'qiyman?'),
    choices: [
      c(L3('Medicine', 'Медицина', 'Tibbiyot'), [o(L3('Six years of anatomy and no sleep. Diploma in hand.', 'Шесть лет анатомии и бессонницы. Диплом в руках.', 'Olti yil anatomiya va uyqusizlik. Diplom qo\'limda.'), { education: 'university', career: 'doctor', set: ['deg_doctor', 'left_home'], give: ['diploma'], unset: ['student'], stats: { smarts: 8 } })]),
      c(L3('Law', 'Юриспруденция', 'Huquqshunoslik'), [o(L3('I can argue with anyone now. Diploma in hand.', 'Теперь могу спорить с кем угодно. Диплом в руках.', 'Endi har kim bilan bahslasha olaman. Diplom qo\'limda.'), { education: 'university', career: 'lawyer', set: ['deg_lawyer', 'left_home'], give: ['diploma'], unset: ['student'], stats: { smarts: 6 } })]),
      c(L3('Computer science', 'Информатика', 'Informatika'), [o(L3('Coffee, code, a laptop that never closes.', 'Кофе, код и ноутбук, который не закрывается.', 'Qahva, kod va hech yopilmaydigan noutbuk.'), { education: 'university', career: 'programmer', set: ['deg_programmer', 'left_home'], give: ['diploma', 'laptop'], unset: ['student'], stats: { smarts: 7 } })]),
      c(L3('Pedagogy', 'Педагогика', 'Pedagogika'), [o(L3('Practice in a school. The kids liked me.', 'Практика в школе. Дети меня полюбили.', 'Maktabda amaliyot. Bolalar meni yaxshi ko\'rib qolishdi.'), { education: 'university', career: 'teacher', set: ['deg_teacher', 'left_home'], give: ['diploma'], unset: ['student'], stats: { morality: 3 } })]),
      c(L3('Physics', 'Физика', 'Fizika'), [o(L3('I discovered that I like questions more than answers.', 'Я понял, что вопросы мне нравятся больше ответов.', 'Savollar menga javoblardan ko\'ra ko\'proq yoqishini angladim.', 'Я поняла, что вопросы мне нравятся больше ответов.'), { education: 'university', career: 'scientist', set: ['deg_scientist', 'left_home'], give: ['diploma'], unset: ['student'], stats: { smarts: 9 } })]),
      c(L3('Party and drop out', 'Гулять и вылететь', 'Ko\'ngilxushlik qilib, haydalish'), [o(L3('Expelled after the second year. Great memories, though.', 'Отчислили после второго курса. Зато какие воспоминания.', 'Ikkinchi kursdan keyin haydaldim. Lekin xotiralar ajoyib.'), { education: 'dropout', unset: ['student'], set: ['left_home'], friends: 4, stats: { happiness: 4 } })]),
    ],
  }),
  ev({
    id: 'leave_home', minAge: 18, maxAge: 26, weight: 20, cond: (s) => !s.flags.left_home,
    text: L3('It\'s time to move out of my parents\' place.', 'Пора съезжать от родителей.', 'Ota-onamning uyidan ko\'chish vaqti keldi.'),
    choices: [
      c(L3('Rent a small room', 'Снять комнатку', 'Kichik xona ijaraga olish'), [o(L3('My own keys. My own rules. My own dirty dishes.', 'Свои ключи. Свои правила. Своя грязная посуда.', 'O\'z kalitlarim. O\'z qoidalarim. O\'z iflos idishlarim.'), { set: ['left_home'], give: ['keys', 'wallet'], wear: ['jacket'], stats: { happiness: 5 } })]),
      c(L3('Stay a bit longer', 'Пожить ещё немного', 'Yana biroz yashash'), [o(L3('Mom\'s cooking is worth it.', 'Мамина еда того стоит.', 'Onamning ovqati bunga arziydi.'), { stats: { happiness: 2 }, money: 2000 })]),
    ],
  }),
  ev({
    id: 'army_service', minAge: 18, maxAge: 40, cond: (s) => s.career === 'soldier', weight: 14,
    text: L3('The unit is sent on a dangerous mission.', 'Часть отправляют на опасное задание.', 'Qismni xavfli topshiriqqa jo\'natishyapti.'),
    choices: [
      c(L3('Volunteer for the front line', 'Вызваться на передовую', 'Oldingi saflarga ko\'ngilli bo\'lish'), [
        o(L3('I came back with a medal on my chest.', 'Я вернулся с медалью на груди.', 'Ko\'kragimda medal bilan qaytdim.', 'Я вернулась с медалью на груди.'), { give: ['medal'], set: ['medal'], fame: 10, careerLevel: 1, stats: { happiness: 4 } }, 6),
        o(L3('Shrapnel. Months in hospital.', 'Осколок. Месяцы в госпитале.', 'Parcha tegdi. Oylab gospitalda yotdim.'), { stats: { health: -25 } }, 3),
        o(L3('I did not come back.', 'Я не вернулся.', 'Qaytmadim.', 'Я не вернулась.'), { die: 'war' }, 1),
      ]),
      c(L3('Stay at the base', 'Остаться на базе', 'Bazada qolish'), [o(L3('Paperwork and guard duty. Safe.', 'Бумаги и караулы. Безопасно.', 'Qog\'ozbozlik va qorovullik. Xavfsiz.'), { stats: { happiness: -1 } })]),
      c(L3('Leave the army', 'Уйти из армии', 'Armiyadan ketish'), [o(L3('Civilian life again.', 'Снова гражданская жизнь.', 'Yana fuqarolik hayoti.'), { career: null, set: ['left_home', 'veteran'] })]),
    ],
  }),
];
