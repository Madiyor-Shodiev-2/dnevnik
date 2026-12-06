import { hasOnHero } from '../../engine/inventory';
import type { LifeState } from '../../engine/types';
import { c, ev, L3, o } from './dsl';

const job = (...ids: string[]) => (s: LifeState) => !!s.career && ids.includes(s.career);
const carries = (id: string) => (s: LifeState) => hasOnHero(s.inv, id);

export const MORE = [
  /* ---------- childhood ---------- */
  ev({
    id: 'first_steps', minAge: 0, maxAge: 1, weight: 40,
    text: L3('I let go of the sofa and walked.', 'Я отпустил диван и пошёл.', 'Divanni qo\'yib yubordim va yurdim.', 'Я отпустила диван и пошла.'),
    auto: [
      o(L3('Three steps, then straight into dad\'s arms.', 'Три шага, и прямо в руки папе.', "Uch qadam, keyin to'ppa-to'g'ri dadamning quchog'iga."), { stats: { happiness: 3 } }, 3),
      o(L3('Two steps, then a bump on the forehead. Everyone clapped anyway.', 'Два шага и шишка на лбу. Все всё равно хлопали.', "Ikki qadam va peshonamda g'urra. Baribir hamma qarsak chaldi."), { stats: { health: -1 } }, 1),
    ],
  }),
  ev({
    id: 'lost_bazaar', minAge: 4, maxAge: 8,
    text: L3('I let go of mom\'s hand at the big market. Everyone is taller than me.', 'Я отпустил мамину руку на большом базаре. Все вокруг выше меня.', "Katta bozorda onamning qo'lini qo'yib yubordim. Hamma mendan baland.", 'Я отпустила мамину руку на большом базаре. Все вокруг выше меня.'),
    choices: [
      c(L3('Stand still and cry loudly', 'Стоять на месте и громко плакать', "Joyida turib, baland ovozda yig'lash"), [o(L3('A fruit seller found my mom in five minutes and gave me an apple.', 'Продавец фруктов за пять минут нашёл маму и дал мне яблоко.', "Meva sotuvchi besh daqiqada onamni topdi va menga olma berdi."), { stats: { happiness: 1 } })]),
      c(L3('Go look for her myself', 'Пойти искать самому', 'O\'zim izlashga ketish', 'Пойти искать самой'), [
        o(L3('I found her near the bread stalls. She cried more than I did.', 'Нашёл её у хлебных рядов. Она плакала сильнее меня.', "Uni non rastasi yonidan topdim. U mendan ko'proq yig'ladi.", 'Нашла её у хлебных рядов. Она плакала сильнее меня.'), { stats: { smarts: 2 } }, 3),
        o(L3('The police brought me home at night.', 'Ночью меня привела домой полиция.', 'Kechasi meni politsiya uyga olib keldi.'), { stats: { happiness: -3 } }, 1),
      ]),
    ],
  }),
  ev({
    id: 'broken_window', minAge: 7, maxAge: 13,
    text: L3('My ball flew through the neighbour\'s window. Glass everywhere.', 'Мой мяч влетел в соседское окно. Стекло повсюду.', "To'pim qo'shnining derazasidan uchib kirdi. Hamma yoq shisha."),
    choices: [
      c(L3('Knock and confess', 'Постучать и признаться', "Eshikni taqillatib, tan olish"), [o(L3('He grumbled, then let me help fix it. We became friends.', 'Он поворчал, потом разрешил помочь чинить. Мы подружились.', "U to'ng'illadi, keyin tuzatishga yordam berishga ruxsat berdi. Do'stlashib qoldik."), { stats: { morality: 5 }, friends: 1 })]),
      c(L3('Run and hide', 'Убежать и спрятаться', 'Qochib, yashirinish'), [
        o(L3('Nobody found out. I still feel it when I pass that window.', 'Никто не узнал. Но я до сих пор чувствую это, проходя мимо окна.', "Hech kim bilmadi. Lekin o'sha deraza yonidan o'tganimda hali ham his qilaman."), { stats: { morality: -3 } }, 2),
        o(L3('He saw my face. Dad paid, then I paid.', 'Он видел моё лицо. Папа заплатил, а потом расплатился я.', "U yuzimni ko'rgan ekan. Dadam to'ladi, keyin men javob berdim.", 'Он видел моё лицо. Папа заплатил, а потом расплатилась я.'), { stats: { morality: -3, happiness: -4 } }, 2),
      ]),
    ],
  }),
  ev({
    id: 'bully', minAge: 8, maxAge: 14,
    text: L3('A bigger kid wants my lunch money every day.', 'Ребёнок постарше каждый день требует мои деньги на обед.', "Kattaroq bir bola har kuni tushlik pulimni talab qilyapti."),
    choices: [
      c(L3('Pay and stay quiet', 'Платить и молчать', "To'lab, jim turish"), [o(L3('Hungry and ashamed for a whole year.', 'Голодный и пристыженный целый год.', "Butun yil och va uyatda.", 'Голодная и пристыженная целый год.'), { stats: { happiness: -6 } })]),
      c(L3('Fight back', 'Дать сдачи', 'Javob qaytarish'), [
        o(L3('One punch, and he never came back.', 'Один удар, и он больше не подходил.', "Bitta musht va u boshqa yaqinlashmadi."), { stats: { happiness: 5 }, inc: ['fights'] }, (s) => s.stats.health / 25),
        o(L3('Black eye. But he respects me now.', 'Синяк под глазом. Но теперь он меня уважает.', "Ko'zim ko'kardi. Lekin endi u meni hurmat qiladi."), { stats: { health: -4, happiness: 2 }, inc: ['fights'] }, 2),
      ]),
      c(L3('Tell the teacher and my parents', 'Рассказать учителю и родителям', "O'qituvchi va ota-onamga aytish"), [o(L3('Adults handled it. It actually worked.', 'Взрослые разобрались. И это сработало.', "Kattalar hal qilishdi. Rostdan ham yordam berdi."), { stats: { morality: 2 } })]),
    ],
  }),
  ev({
    id: 'school_play', minAge: 7, maxAge: 12,
    text: L3('The school play needs someone for the main role.', 'В школьном спектакле нужен кто-то на главную роль.', "Maktab spektakliga bosh rolga kimdir kerak."),
    choices: [
      c(L3('Raise my hand', 'Поднять руку', "Qo'l ko'tarish"), [
        o(L3('Standing ovation from forty parents.', 'Овации от сорока родителей.', "Qirqta ota-onadan olqishlar."), { path: { actor: 4 }, stats: { happiness: 6 }, fame: 1 }, (s) => s.stats.looks / 20 + 1),
        o(L3('I forgot every word. Everybody laughed, and not kindly.', 'Я забыл все слова. Все смеялись, и не по-доброму.', "Hamma so'zni unutdim. Hamma kuldi, yaxshi ma'noda emas.", 'Я забыла все слова. Все смеялись, и не по-доброму.'), { stats: { happiness: -5 } }, 2),
      ]),
      c(L3('Paint the scenery instead', 'Лучше рисовать декорации', 'Yaxshisi dekoratsiya chizish'), [o(L3('The painted moon was the best part of the show.', 'Нарисованная луна была лучшим в спектакле.', "Chizilgan oy spektaklning eng yaxshi qismi bo'ldi."), { path: { artist: 3 } })]),
    ],
  }),
  ev({
    id: 'chickenpox', minAge: 3, maxAge: 10,
    text: L3('Red spots everywhere. Chickenpox.', 'Красные пятна по всему телу. Ветрянка.', "Butun tanamda qizil dog'lar. Suvchechak."),
    auto: [
      o(L3('Two weeks at home, covered in green dots. Cartoons all day.', 'Две недели дома в зелёных точках. Мультики весь день.', "Ikki hafta uyda, yashil nuqtalar bilan. Kun bo'yi multfilmlar."), { stats: { happiness: 1 } }, 3),
      o(L3('A high fever. Mom did not sleep for three nights.', 'Высокая температура. Мама не спала три ночи.', "Yuqori harorat. Onam uch kecha uxlamadi."), { stats: { health: -5 } }, 1),
    ],
  }),
  ev({
    id: 'friend_moves', minAge: 9, maxAge: 15,
    text: L3('My best friend is moving to another city.', 'Мой лучший друг переезжает в другой город.', "Eng yaqin do'stim boshqa shaharga ko'chib ketyapti."),
    choices: [
      c(L3('Promise to write every week', 'Пообещать писать каждую неделю', 'Har hafta yozishga va\'da berish'), [
        o(L3('We kept writing for years. Some friendships survive distance.', 'Мы переписывались годами. Некоторая дружба выдерживает расстояние.', "Yillar davomida yozishib turdik. Ba'zi do'stliklar masofaga bardosh beradi."), { stats: { happiness: 2, morality: 2 } }, 1),
        o(L3('Three letters, then silence. That is how it goes.', 'Три письма, потом тишина. Так бывает.', "Uchta xat, keyin jimlik. Shunday bo'ladi."), { stats: { happiness: -3 } }, 2),
      ]),
      c(L3('Give my favourite toy as a goodbye gift', 'Подарить любимую игрушку на прощание', "Xayrlashuv sovg'asi sifatida sevimli o'yinchog'imni berish"), [o(L3('Twenty years later, a photo arrived: the toy on his shelf.', 'Двадцать лет спустя пришло фото: игрушка у него на полке.', "Yigirma yildan keyin surat keldi: o'yinchoq uning tokchasida."), { take: ['teddy'], stats: { morality: 4 } })]),
    ],
  }),
  ev({
    id: 'science_fair', minAge: 10, maxAge: 15,
    text: L3('The school science fair. First prize is a real microscope.', 'Школьная научная ярмарка. Главный приз — настоящий микроскоп.', "Maktab ilmiy ko'rgazmasi. Bosh sovrin — haqiqiy mikroskop."),
    choices: [
      c(L3('Build a volcano that really erupts', 'Сделать вулкан, который правда извергается', "Haqiqatan otilib chiqadigan vulqon yasash"), [
        o(L3('First prize! The microscope lives on my desk.', 'Первое место! Микроскоп живёт на моём столе.', "Birinchi o'rin! Mikroskop stolimda turibdi."), { stats: { smarts: 5, happiness: 5 }, path: { scientist: 4 } }, (s) => s.stats.smarts / 20),
        o(L3('It erupted on the principal\'s shoes.', 'Он извергся на туфли директора.', "U direktorning tuflisiga otilib chiqdi."), { stats: { happiness: -2, smarts: 2 } }, 2),
      ]),
      c(L3('Skip it', 'Пропустить', "O'tkazib yuborish"), [o(L3('Someone else got the microscope.', 'Микроскоп достался кому-то другому.', "Mikroskop boshqa birovga nasib qildi."), {})]),
    ],
  }),
  ev({
    id: 'grandma_stories', minAge: 5, maxAge: 12, cond: (s) => s.rel.parentsAlive > 0,
    text: L3('Grandma tells stories about the old days every evening.', 'Бабушка каждый вечер рассказывает истории о старых временах.', "Buvim har oqshom o'tgan zamonlar haqida hikoya qiladi."),
    choices: [
      c(L3('Listen and write them down', 'Слушать и записывать', 'Tinglab, yozib olish'), [o(L3('Half of this diary\'s first pages are her stories.', 'Половина первых страниц этого дневника — её истории.', "Bu kundalikning birinchi sahifalarining yarmi uning hikoyalari."), { stats: { smarts: 3, morality: 3 }, path: { writer: 3 } })]),
      c(L3('Play games on the phone', 'Играть в телефоне', "Telefonda o'yin o'ynash"), [o(L3('Years later I wished I had listened.', 'Годы спустя я жалел, что не слушал.', "Yillar o'tib tinglamaganimdan afsuslandim.", 'Годы спустя я жалела, что не слушала.'), { stats: { happiness: 1 } })]),
    ],
  }),

  /* ---------- youth ---------- */
  ev({
    id: 'summer_job', minAge: 14, maxAge: 17,
    text: L3('A café by the park is hiring students for the summer.', 'Кафе у парка берёт школьников на лето.', "Bog' yonidagi kafe yozga maktab o'quvchilarini ishga olyapti."),
    choices: [
      c(L3('Work all summer', 'Работать всё лето', "Butun yoz ishlash"), [o(L3('Sore feet, my first own money, and a lot of free ice cream.', 'Больные ноги, первые свои деньги и много бесплатного мороженого.', "Og'riyotgan oyoqlar, birinchi o'z pulim va ko'p bepul muzqaymoq."), { money: 1200, stats: { happiness: 3 }, path: { chef: 2, business: 1 }, give: ['wallet'] })]),
      c(L3('Enjoy the summer instead', 'Лучше насладиться летом', 'Yaxshisi yozdan zavqlanish'), [o(L3('Lazy, sunny and short.', 'Ленивое, солнечное и короткое.', "Dangasa, quyoshli va qisqa."), { stats: { happiness: 5 } })]),
    ],
  }),
  ev({
    id: 'tattoo', minAge: 16, maxAge: 40,
    text: L3('A friend is getting a tattoo and says I should too.', 'Друг делает татуировку и говорит, что мне тоже надо.', "Do'stim tatuirovka qildiryapti va menga ham kerak deyapti."),
    choices: [
      c(L3('A small one, somewhere hidden', 'Маленькую, где-нибудь незаметно', "Kichkinasini, biror yashirin joyga"), [o(L3('Only three people in the world know about it.', 'О ней знают только три человека в мире.', "U haqida dunyoda faqat uch kishi biladi."), { stats: { happiness: 3 }, set: ['tattoo'] })]),
      c(L3('A big one, on the arm', 'Большую, на руку', "Kattasini, qo'lga"), [
        o(L3('I love it. Grandma does not.', 'Я её обожаю. Бабушка — нет.', "Men uni yaxshi ko'raman. Buvim esa yo'q."), { stats: { happiness: 5, looks: 2 }, set: ['tattoo'] }, 3),
        o(L3('The artist misspelled the word.', 'Мастер ошибся в слове.', "Usta so'zda xato qildi."), { stats: { happiness: -6, looks: -2 }, set: ['tattoo'] }, 1),
      ]),
      c(L3('No, thanks', 'Нет, спасибо', "Yo'q, rahmat"), [o(L3('My skin stays a blank page.', 'Моя кожа остаётся чистой страницей.', "Terim toza sahifa bo'lib qoladi."), {})]),
    ],
  }),
  ev({
    id: 'viral_video', minAge: 13, maxAge: 35, cond: carries('phone'),
    text: L3('I filmed something funny. It has a million views overnight.', 'Я снял что-то смешное. За ночь — миллион просмотров.', "Bir kulgili narsani suratga oldim. Bir kechada million ko'rish.", 'Я сняла что-то смешное. За ночь — миллион просмотров.'),
    choices: [
      c(L3('Make more videos', 'Снимать ещё', "Yana video olish"), [
        o(L3('Brands are writing to me. I am a blogger now.', 'Мне пишут бренды. Теперь я блогер.', "Menga brendlar yozishyapti. Endi men blogerman."), { fame: 20, money: 5000, stats: { happiness: 6 }, path: { actor: 3, business: 2 } }, 2),
        o(L3('The second video flopped. So did the third.', 'Второе видео провалилось. И третье тоже.', "Ikkinchi video omadsiz chiqdi. Uchinchisi ham."), { fame: 3, stats: { happiness: -3 } }, 3),
      ]),
      c(L3('Delete it, too much attention', 'Удалить: слишком много внимания', "O'chirish: e'tibor juda ko'p"), [o(L3('Quiet again. The internet forgot me in a week.', 'Снова тихо. Интернет забыл меня за неделю.', "Yana jimjitlik. Internet meni bir haftada unutdi."), {})]),
    ],
  }),
  ev({
    id: 'driving_test', minAge: 17, maxAge: 30,
    text: L3('Driving test today. The examiner has not smiled once.', 'Сегодня экзамен по вождению. Экзаменатор ни разу не улыбнулся.', "Bugun haydovchilik imtihoni. Imtihonchi bir marta ham jilmaymadi."),
    choices: [
      c(L3('Drive carefully, by the book', 'Ехать аккуратно, по правилам', "Qoidaga ko'ra ehtiyotkorlik bilan haydash"), [
        o(L3('Passed! A plastic card that means freedom.', 'Сдал! Пластиковая карточка, которая значит свободу.', "O'tdim! Erkinlikni anglatadigan plastik karta.", 'Сдала! Пластиковая карточка, которая значит свободу.'), { set: ['license'], stats: { happiness: 6 } }, (s) => s.stats.smarts / 15),
        o(L3('Failed on parallel parking. Again in a month.', 'Провалил параллельную парковку. Снова через месяц.', "Parallel to'xtashda yiqildim. Bir oydan keyin yana.", 'Провалила параллельную парковку. Снова через месяц.'), { stats: { happiness: -3 } }, 2),
      ]),
      c(L3('Slip the examiner an envelope', 'Сунуть экзаменатору конверт', "Imtihonchiga konvert uzatish"), [
        o(L3('Passed without driving a metre.', 'Сдал, не проехав и метра.', "Bir metr ham haydamay o'tdim.", 'Сдала, не проехав и метра.'), { set: ['license'], money: -300, stats: { morality: -5 } }, 2),
        o(L3('He was a hidden camera inspector.', 'Он оказался проверяющим со скрытой камерой.', "U yashirin kamerali tekshiruvchi bo'lib chiqdi."), { money: -300, jail: 1 }, 1),
      ], { req: (s) => s.money >= 300 }),
    ],
  }),
  ev({
    id: 'run_away', minAge: 13, maxAge: 17, cond: (s) => s.stats.happiness < 45,
    text: L3('After another fight at home, I packed a bag.', 'После очередного скандала дома я собрал сумку.', "Uydagi navbatdagi janjaldan keyin sumkamni yig'dim.", 'После очередного скандала дома я собрала сумку.'),
    choices: [
      c(L3('Leave tonight', 'Уйти этой ночью', 'Shu kecha ketish'), [
        o(L3('Three nights at the train station. Then I went home. Everyone cried.', 'Три ночи на вокзале. Потом я вернулся домой. Все плакали.', "Uch kecha vokzalda. Keyin uyga qaytdim. Hamma yig'ladi.", 'Три ночи на вокзале. Потом я вернулась домой. Все плакали.'), { stats: { happiness: 4, health: -3 } }, 3),
        o(L3('I met people who taught me to survive on the street.', 'Я встретил людей, которые научили меня выживать на улице.', "Ko'chada yashashni o'rgatgan odamlarni uchratdim.", 'Я встретила людей, которые научили меня выживать на улице.'), { path: { thief: 4, homeless: 2 }, set: ['gang_contact'], stats: { morality: -4 } }, 1),
      ]),
      c(L3('Unpack and talk to mom', 'Разобрать сумку и поговорить с мамой', "Sumkani bo'shatib, onam bilan gaplashish"), [o(L3('We talked until 2 a.m. It got a little better.', 'Мы говорили до двух ночи. Стало чуть легче.', "Tungi soat ikkigacha gaplashdik. Biroz yengil bo'ldi."), { stats: { happiness: 6 } })]),
    ],
  }),
  ev({
    id: 'sports_final', minAge: 13, maxAge: 19, cond: (s) => !!s.flags.sporty,
    text: L3('The city championship final. The score is tied, one minute left.', 'Финал городского чемпионата. Ничья, осталась одна минута.', "Shahar chempionati finali. Hisob teng, bir daqiqa qoldi."),
    choices: [
      c(L3('Take the shot myself', 'Бить самому', "O'zim zarba berish", 'Бить самой'), [
        o(L3('Goal! They carried me on their shoulders.', 'Гол! Меня несли на руках.', "Gol! Meni qo'llarida ko'tarib ketishdi."), { path: { athlete: 5 }, fame: 5, stats: { happiness: 10 } }, (s) => s.stats.health / 20),
        o(L3('Missed. I still see that ball in my dreams.', 'Мимо. Этот мяч до сих пор снится мне.', "Yiqildi. O'sha to'p hali ham tushlarimga kiradi."), { stats: { happiness: -6 } }, 3),
      ]),
      c(L3('Pass to the open teammate', 'Отдать открытому партнёру', "Ochiq turgan sherikka uzatish"), [o(L3('He scored. We won. I was the assist, and that\'s fine.', 'Он забил. Мы победили. Я отдал пас, и это нормально.', "U gol urdi. Yutdik. Men pas berdim va bu yaxshi.", 'Он забил. Мы победили. Я отдала пас, и это нормально.'), { path: { athlete: 3 }, stats: { happiness: 6, morality: 2 }, friends: 1 })]),
    ],
  }),
  ev({
    id: 'school_dance', minAge: 14, maxAge: 17,
    text: L3('The school dance. Everyone is standing along the walls.', 'Школьная дискотека. Все стоят вдоль стен.', "Maktab diskotekasi. Hamma devor bo'ylab turibdi."),
    choices: [
      c(L3('Be the first on the dance floor', 'Выйти танцевать первым', 'Birinchi bo\'lib raqsga chiqish', 'Выйти танцевать первой'), [o(L3('Ten seconds of shame, then everyone joined.', 'Десять секунд позора, потом все присоединились.', "O'n soniya uyat, keyin hamma qo'shildi."), { stats: { happiness: 6, looks: 1 }, friends: 2 })]),
      c(L3('Stand by the wall with everyone else', 'Стоять у стенки со всеми', "Hamma bilan devor yonida turish"), [o(L3('Safe, boring, forgettable.', 'Безопасно, скучно, забываемо.', "Xavfsiz, zerikarli, unutiladigan."), {})]),
    ],
  }),

  /* ---------- adult life ---------- */
  ev({
    id: 'noisy_neighbors', minAge: 20, maxAge: 85, cond: (s) => s.flags.left_home === 1,
    text: L3('The neighbours upstairs have a party every night until 3 a.m.', 'Соседи сверху каждую ночь гуляют до трёх.', "Yuqoridagi qo'shnilar har kecha soat uchgacha ziyofat qilishadi."),
    choices: [
      c(L3('Go up and join them', 'Подняться и присоединиться', "Chiqib, ularga qo'shilish"), [o(L3('Best neighbours ever, as it turned out.', 'Лучшие соседи на свете, как оказалось.', "Ma'lum bo'lishicha, dunyodagi eng yaxshi qo'shnilar."), { friends: 3, stats: { happiness: 4, health: -1 } })]),
      c(L3('Call the police', 'Вызвать полицию', 'Politsiyani chaqirish'), [o(L3('Quiet nights, cold looks in the elevator.', 'Тихие ночи, холодные взгляды в лифте.', "Sokin tunlar, liftda sovuq nigohlar."), { stats: { happiness: 1 } })]),
      c(L3('Buy earplugs', 'Купить беруши', "Quloq tiqinlari sotib olish"), [o(L3('Problem solved, in the most adult way.', 'Проблема решена самым взрослым способом.', "Muammo eng kattalarcha usulda hal bo'ldi."), { money: -10 })]),
    ],
  }),
  ev({
    id: 'stray_cat', minAge: 18, maxAge: 90, cond: (s) => !s.flags.cat,
    text: L3('A thin cat has been sitting at my door for three days.', 'Худая кошка третий день сидит у моей двери.', "Ozg'in bir mushuk uch kundan beri eshigim oldida o'tiribdi."),
    choices: [
      c(L3('Let her in', 'Впустить её', 'Uni ichkariga kiritish'), [o(L3('She owns the apartment now. I just pay the rent.', 'Теперь квартира её. Я просто плачу аренду.', "Endi kvartira uniki. Men faqat ijara to'layman."), { set: ['cat'], stats: { happiness: 8, morality: 2 } })]),
      c(L3('Feed her, but keep the door closed', 'Кормить, но дверь не открывать', "Ovqat berish, lekin eshikni ochmaslik"), [o(L3('She comes every evening. A polite arrangement.', 'Она приходит каждый вечер. Вежливый договор.', "U har oqshom keladi. Odobli kelishuv."), { stats: { morality: 2 } })]),
    ],
  }),
  ev({
    id: 'crypto', minAge: 18, maxAge: 70, cond: (s) => s.money >= 2000,
    text: L3('Everyone at work talks about a new coin that will go "to the moon".', 'Все на работе говорят о новой монете, которая полетит «на Луну».', "Ishda hamma «Oyga uchadigan» yangi tanga haqida gapiryapti."),
    choices: [
      c(L3('Put in all my savings', 'Вложить все сбережения', "Barcha jamg'armani tikish"), [
        o(L3('It went to the moon. I am rich!', 'Она улетела на Луну. Я богат!', "U Oyga uchdi. Men boyman!", 'Она улетела на Луну. Я богата!'), { run: (s) => { s.money = s.money * 6; }, stats: { happiness: 15 } }, 1),
        o(L3('It went to zero. So did I.', 'Она упала до нуля. И я вместе с ней.', "U nolga tushdi. Men ham u bilan birga."), { run: (s) => { s.money = Math.min(s.money, 0); }, stats: { happiness: -15 } }, 4),
      ]),
      c(L3('A small amount, just for fun', 'Немного, ради интереса', "Ozgina, qiziqish uchun"), [
        o(L3('Doubled. Bought everyone pizza.', 'Удвоилось. Купил всем пиццу.', "Ikki baravar oshdi. Hammaga pitsa oldim.", 'Удвоилось. Купила всем пиццу.'), { money: 500, stats: { happiness: 3 } }, 1),
        o(L3('Lost it. Cheap lesson.', 'Потерял. Дешёвый урок.', "Yo'qotdim. Arzon saboq.", 'Потеряла. Дешёвый урок.'), { money: -500 }, 1),
      ]),
      c(L3('No, thanks', 'Нет, спасибо', "Yo'q, rahmat"), [o(L3('My money stays boring and safe.', 'Мои деньги остаются скучными и целыми.', "Pulim zerikarli va butun qoladi."), {})]),
    ],
  }),
  ev({
    id: 'inheritance', minAge: 25, maxAge: 75,
    text: L3('A letter from a lawyer: a great-uncle I never met left me something.', 'Письмо от нотариуса: двоюродный дед, которого я никогда не видел, мне что-то оставил.', "Notariusdan xat: hech ko'rmagan katta bobom menga nimadir qoldiribdi.", 'Письмо от нотариуса: двоюродный дед, которого я никогда не видела, мне что-то оставил.'),
    auto: [
      o(L3('An old gold watch and a box of letters.', 'Старые золотые часы и коробка писем.', "Eski oltin soat va bir quti xatlar."), { give: ['gold_watch'], stats: { happiness: 4 } }, 3),
      o(L3('$40,000 and a note: "Don\'t waste it."', '$40,000 и записка: «Не растрать».', "$40,000 va yozuv: «Behuda sovurma»."), { money: 40000, stats: { happiness: 8 } }, 2),
      o(L3('His debts. The lawyer apologised.', 'Его долги. Нотариус извинился.', "Uning qarzlari. Notarius uzr so'radi."), { money: -5000, stats: { happiness: -4 } }, 1),
    ],
  }),
  ev({
    id: 'midlife_crisis', minAge: 40, maxAge: 52,
    text: L3('I looked in the mirror and asked: is this it?', 'Посмотрел в зеркало и спросил: и это всё?', "Ko'zguga qarab so'radim: shumi hammasi?", 'Посмотрела в зеркало и спросила: и это всё?'),
    choices: [
      c(L3('Buy a motorbike', 'Купить мотоцикл', 'Mototsikl sotib olish'), [
        o(L3('Wind in my face. I feel twenty again.', 'Ветер в лицо. Мне снова двадцать.', "Yuzimga shamol. Yana yigirma yoshdaman."), { money: -7000, stats: { happiness: 10 }, set: ['motorbike'] }, 5),
        o(L3('First week: a crash and a cast.', 'Первая неделя: авария и гипс.', "Birinchi hafta: avariya va gips."), { money: -7000, stats: { health: -15 } }, 1),
      ], { req: (s) => s.money >= 7000 }),
      c(L3('Learn something new', 'Научиться чему-то новому', "Yangi narsa o'rganish"), [o(L3('Guitar lessons at forty-five. Terrible and wonderful.', 'Уроки гитары в сорок пять. Ужасно и прекрасно.', "Qirq besh yoshda gitara darslari. Dahshatli va ajoyib."), { give: ['guitar'], path: { musician: 2 }, stats: { happiness: 6, smarts: 2 } })]),
      c(L3('Talk to someone about it', 'Поговорить об этом с кем-то', "Bu haqda kimdir bilan gaplashish"), [o(L3('It helped to say it out loud.', 'Помогло сказать это вслух.', "Buni ovoz chiqarib aytish yordam berdi."), { stats: { happiness: 5 } })]),
    ],
  }),
  ev({
    id: 'burglary', minAge: 22, maxAge: 90, cond: (s) => s.hasHome && s.inv.stash.length > 0,
    text: L3('I came home and the door was open.', 'Я пришёл домой, а дверь открыта.', "Uyga keldim, eshik ochiq ekan.", 'Я пришла домой, а дверь открыта.'),
    auto: [
      o(L3('Burglars took the things I kept at home.', 'Воры забрали вещи, которые я хранил дома.', "O'g'rilar uyda saqlagan narsalarimni olib ketishdi.", 'Воры забрали вещи, которые я хранила дома.'), { run: (s) => { s.inv.stash = s.inv.stash.slice(Math.ceil(s.inv.stash.length / 2)); }, stats: { happiness: -8 } }, 3),
      o(L3('Just the wind. I forgot to lock it. Nothing missing.', 'Просто ветер. Я забыл запереть. Ничего не пропало.', "Shunchaki shamol. Qulflashni unutibman. Hech narsa yo'qolmagan.", 'Просто ветер. Я забыла запереть. Ничего не пропало.'), {}, 2),
    ],
  }),
  ev({
    id: 'pickpocket', minAge: 16, maxAge: 90, cond: (s) => carries('wallet')(s) || carries('phone')(s),
    text: L3('A crowded bus. Someone pressed against me a little too long.', 'Переполненный автобус. Кто-то прижался ко мне чуть дольше, чем нужно.', "Odam to'la avtobus. Kimdir menga keragidan ko'proq qisildi."),
    choices: [
      c(L3('Check my pockets right away', 'Сразу проверить карманы', "Darhol cho'ntaklarni tekshirish"), [
        o(L3('I grabbed his hand while it was still in my pocket.', 'Я схватил его руку, пока она была в моём кармане.', "Qo'li hali cho'ntagimda turganida uni ushlab oldim.", 'Я схватила его руку, пока она была в моём кармане.'), { stats: { happiness: 4 } }, (s) => s.stats.smarts / 20),
        o(L3('Too late. The wallet was gone.', 'Поздно. Кошелька уже не было.', "Kech. Hamyon allaqachon yo'q edi."), { take: ['wallet'], money: -200, stats: { happiness: -4 } }, (s) => (carries('wallet')(s) ? 2 : 0)),
        o(L3('Too late. My phone was gone.', 'Поздно. Телефона уже не было.', "Kech. Telefonim allaqachon yo'q edi."), { take: ['phone'], stats: { happiness: -5 } }, (s) => (carries('phone')(s) ? 2 : 0)),
      ]),
      c(L3('Ignore it, I\'m just paranoid', 'Не обращать внимания, это паранойя', "E'tibor bermaslik, bu shunchaki vahima"), [
        o(L3('At home I found my pockets lighter.', 'Дома карманы оказались легче.', "Uyda cho'ntaklarim yengillashganini ko'rdim."), { take: ['wallet', 'phone'], stats: { happiness: -6 } }, 1),
        o(L3('It really was nothing.', 'Правда ничего не было.', "Rostdan ham hech narsa yo'q ekan."), {}, 1),
      ]),
    ],
  }),
  ev({
    id: 'scam_call', minAge: 55, maxAge: 95, cond: carries('phone'),
    text: L3('A call: "This is your bank. Your account is under attack. Tell me the code from the SMS."', 'Звонок: «Это ваш банк. Ваш счёт атакуют. Назовите код из СМС».', "Qo'ng'iroq: «Bu sizning bankingiz. Hisobingizga hujum qilinmoqda. SMS-dagi kodni ayting»."),
    choices: [
      c(L3('Tell them the code', 'Назвать код', 'Kodni aytish'), [o(L3('The account was empty an hour later.', 'Через час счёт был пуст.', "Bir soatdan keyin hisob bo'm-bo'sh edi."), { run: (s) => { s.money = Math.round(s.money * 0.3); }, stats: { happiness: -12 } })]),
      c(L3('Hang up and call the bank myself', 'Положить трубку и позвонить в банк самому', "Go'shakni qo'yib, bankka o'zim qo'ng'iroq qilish", 'Положить трубку и позвонить в банк самой'), [o(L3('The bank said: "Good thing you hung up."', 'В банке сказали: «Хорошо, что вы положили трубку».', "Bankda aytishdi: «Yaxshiyamki, go'shakni qo'ygansiz»."), { stats: { smarts: 2 } })]),
    ],
  }),
  ev({
    id: 'child_trouble', minAge: 35, maxAge: 65, cond: (s) => s.rel.children.length > 0,
    text: L3('The police called: {child} was caught shoplifting.', 'Позвонили из полиции: {child} поймали на краже в магазине.', "Politsiyadan qo'ng'iroq: {child} do'konda o'g'irlik qilayotganda ushlanibdi."),
    choices: [
      c(L3('Shout, then ground them for a month', 'Накричать и запретить гулять месяц', "Baqirib, bir oy ko'chaga chiqishni taqiqlash"), [o(L3('Silence at dinner for a month.', 'Месяц молчания за ужином.', "Bir oy kechki ovqatda jimlik."), { stats: { happiness: -4 } })]),
      c(L3('Sit down and talk honestly', 'Сесть и честно поговорить', "O'tirib, ochiq gaplashish"), [o(L3('I told them about my own mistakes. We both cried a little.', 'Я рассказал о своих ошибках. Мы оба немного поплакали.', "O'z xatolarim haqida gapirib berdim. Ikkalamiz ham biroz yig'ladik.", 'Я рассказала о своих ошибках. Мы обе немного поплакали.'), { stats: { happiness: 3, morality: 3 } })]),
    ],
  }),
  ev({
    id: 'child_wedding', minAge: 45, maxAge: 80, cond: (s) => s.rel.children.length > 0,
    text: L3('{child} is getting married!', '{child} женится... или выходит замуж!', "{child} turmush quryapti!"),
    choices: [
      c(L3('Pay for a big wedding', 'Оплатить большую свадьбу', "Katta to'y uchun pul to'lash"), [o(L3('The whole city came. My wallet is still crying.', 'Пришёл весь город. Кошелёк до сих пор плачет.', "Butun shahar keldi. Hamyonim hali ham yig'layapti."), { money: -15000, stats: { happiness: 12 }, fame: 2 })], { req: (s) => s.money >= 15000 }),
      c(L3('A small family celebration', 'Скромное семейное торжество', "Kichik oilaviy bazm"), [o(L3('Close people, real tears, good food.', 'Близкие люди, настоящие слёзы, вкусная еда.', "Yaqin odamlar, chin ko'z yoshlar, mazali taom."), { money: -3000, stats: { happiness: 10 } })]),
    ],
  }),
  ev({
    id: 'adoption', minAge: 30, maxAge: 50, cond: (s) => s.rel.children.length === 0 && !!s.rel.partner,
    text: L3('{partner} and I visited an orphanage. A small girl would not let go of my hand.', 'Мы с {partner} были в детском доме. Маленькая девочка не отпускала мою руку.', "{partner} bilan bolalar uyiga bordik. Kichkina qizcha qo'limni qo'yib yubormadi."),
    choices: [
      c(L3('Start the adoption papers', 'Начать оформлять удочерение', "Asrab olish hujjatlarini boshlash"), [o(L3('A year of paperwork. Then she came home.', 'Год бумажной волокиты. А потом она пришла домой.', "Bir yil qog'ozbozlik. Keyin u uyga keldi."), { child: true, money: -5000, stats: { happiness: 15, morality: 8 } })]),
      c(L3('We are not ready', 'Мы не готовы', 'Biz tayyor emasmiz'), [o(L3('I still think about her sometimes.', 'Я иногда до сих пор думаю о ней.', "Hali ham ba'zan u haqida o'ylayman."), { stats: { happiness: -3 } })]),
    ],
  }),
  ev({
    id: 'reunion', minAge: 30, maxAge: 60,
    text: L3('A school reunion. Twenty years later, same faces, different lives.', 'Встреча выпускников. Двадцать лет спустя: те же лица, другие жизни.', "Bitiruvchilar uchrashuvi. Yigirma yildan keyin: o'sha yuzlar, boshqa hayotlar."),
    choices: [
      c(L3('Go and tell everyone how I\'m doing', 'Пойти и рассказать, как у меня дела', "Borib, hammaga ahvolimni aytib berish"), [
        o(L3('My old crush is single again.', 'Моя школьная любовь снова свободна.', "Maktabdagi muhabbatim yana yolg'iz ekan."), { stats: { happiness: 5 }, run: (s) => { if (!s.rel.partner) s.flags.reunion_crush = 1; } }, 1),
        o(L3('We laughed until midnight about the old teachers.', 'До полуночи смеялись над старыми учителями.', "Yarim tungacha eski o'qituvchilar haqida kulishdik."), { stats: { happiness: 6 }, friends: 2 }, 2),
      ]),
      c(L3('Skip it', 'Не пойти', 'Bormaslik'), [o(L3('Some pages are better left closed.', 'Некоторые страницы лучше не открывать.', "Ba'zi sahifalarni ochmagan ma'qul."), {})]),
    ],
  }),
  ev({
    id: 'volunteer', minAge: 16, maxAge: 85,
    text: L3('A shelter needs volunteers on weekends.', 'Приюту нужны волонтёры по выходным.', "Boshpanaga dam olish kunlari ko'ngillilar kerak."),
    choices: [
      c(L3('Sign up', 'Записаться', "Yozilish"), [o(L3('Every Saturday for a year. The best hours of my week.', 'Каждую субботу целый год. Лучшие часы моей недели.', "Bir yil davomida har shanba. Haftamning eng yaxshi soatlari."), { stats: { morality: 8, happiness: 5 }, friends: 2 })]),
      c(L3('Donate money instead', 'Лучше пожертвовать деньги', "Yaxshisi pul xayriya qilish"), [o(L3('A thank-you card arrived with children\'s drawings.', 'Пришла открытка с благодарностью и детскими рисунками.', "Bolalar rasmlari bilan minnatdorchilik otkritkasi keldi."), { money: -500, stats: { morality: 5 } })], { req: (s) => s.money >= 500 }),
      c(L3('Not now', 'Не сейчас', 'Hozir emas'), [o(L3('Maybe someday.', 'Может быть, когда-нибудь.', "Balki qachondir."), {})]),
    ],
  }),
  ev({
    id: 'marathon', minAge: 20, maxAge: 60,
    text: L3('A friend signed us both up for a marathon. 42 kilometres.', 'Друг записал нас обоих на марафон. 42 километра.', "Do'stim ikkalamizni marafonga yozdirib qo'ydi. 42 kilometr."),
    choices: [
      c(L3('Train for months and run it', 'Тренироваться месяцами и пробежать', "Oylab mashq qilib, yugurib chiqish"), [
        o(L3('I crossed the finish line crying. Medal on the wall.', 'Я пересёк финиш в слезах. Медаль на стене.', "Marra chizig'ini yig'lab kesib o'tdim. Medal devorda.", 'Я пересекла финиш в слезах. Медаль на стене.'), { stats: { health: 8, happiness: 8 }, give: ['medal'] }, (s) => s.stats.health / 20),
        o(L3('Knee gave out at kilometre 30.', 'Колено сдалось на 30-м километре.', "30-kilometrda tizzam bardosh bermadi."), { stats: { health: -6, happiness: -3 } }, 2),
      ]),
      c(L3('Cheer from the side', 'Болеть с обочины', "Chetdan qo'llab-quvvatlash"), [o(L3('I held the sign. He finished. We both earned dinner.', 'Я держал плакат. Он финишировал. Ужин заслужили оба.', "Men plakat ushladim. U marraga yetdi. Kechki ovqatga ikkalamiz ham loyiq bo'ldik.", 'Я держала плакат. Он финишировал. Ужин заслужили оба.'), { stats: { happiness: 3 } })]),
    ],
  }),
  ev({
    id: 'earthquake', minAge: 5, maxAge: 95,
    weight: 3,
    text: L3('At night the ground shook. Plates fell, the lights went out.', 'Ночью земля задрожала. Падали тарелки, погас свет.', "Kechasi yer silkindi. Likopchalar tushdi, chiroq o'chdi."),
    auto: [
      o(L3('We spent the night outside in blankets. The house survived.', 'Ночь провели на улице в одеялах. Дом устоял.', "Tunni ko'chada adyollarga o'ranib o'tkazdik. Uy omon qoldi."), { stats: { happiness: -3 } }, 6),
      o(L3('A wall fell. I got out with a broken arm.', 'Обрушилась стена. Я выбрался со сломанной рукой.', "Devor qulab tushdi. Singan qo'l bilan chiqib oldim.", 'Обрушилась стена. Я выбралась со сломанной рукой.'), { stats: { health: -15, happiness: -6 } }, 2),
      o(L3('The house did not survive. Neither did I.', 'Дом не устоял. И я тоже.', "Uy omon qolmadi. Men ham."), { die: 'accident' }, 0.15),
    ],
  }),
  ev({
    id: 'old_love_calls', minAge: 35, maxAge: 85, cond: (s) => s.rel.exes > 0,
    text: L3('A message from an old love: "I still think about you."', 'Сообщение от бывшей любви: «Я до сих пор думаю о тебе».', "Eski muhabbatimdan xabar: «Hali ham seni o'ylayman»."),
    choices: [
      c(L3('Meet for coffee', 'Встретиться на кофе', "Qahvaga uchrashish"), [
        o(L3('The spark was still there. We started again.', 'Искра никуда не делась. Мы начали заново.', "Uchqun hali ham bor ekan. Qaytadan boshladik."), { partner: 'new', stats: { happiness: 10 } }, (s) => (s.rel.partner ? 0 : 2)),
        o(L3('Nice coffee. But we are different people now.', 'Хороший кофе. Но мы теперь другие люди.', "Yaxshi qahva. Lekin endi biz boshqa odamlarmiz."), { stats: { happiness: 2 } }, 2),
      ]),
      c(L3('Don\'t answer', 'Не отвечать', 'Javob bermaslik'), [o(L3('Some doors should stay closed.', 'Некоторые двери должны оставаться закрытыми.', "Ba'zi eshiklar yopiq qolishi kerak."), { stats: { morality: 2 } })]),
    ],
  }),
  ev({
    id: 'jury_duty', minAge: 25, maxAge: 70, cond: (s) => !s.flags.ex_con,
    text: L3('I was called to serve on a jury. The young man on trial looks scared.', 'Меня вызвали присяжным. Молодой подсудимый выглядит напуганным.', "Meni sudga maslahatchi sifatida chaqirishdi. Sudlanuvchi yigit qo'rqib ketgandek."),
    choices: [
      c(L3('Vote guilty with the others', 'Голосовать «виновен» вместе со всеми', "Hamma bilan birga «aybdor» deb ovoz berish"), [o(L3('Fast and easy. I still wonder if we were right.', 'Быстро и просто. Я до сих пор думаю, были ли мы правы.', "Tez va oson. Hali ham haq edikmi deb o'ylayman."), { stats: { morality: -2 } })]),
      c(L3('Insist on checking the evidence again', 'Настоять на повторной проверке улик', "Dalillarni qayta tekshirishni talab qilish"), [o(L3('Three days of arguing. He walked free. He was innocent.', 'Три дня споров. Его отпустили. Он был невиновен.', "Uch kun bahs. Uni ozod qilishdi. U aybsiz edi."), { stats: { morality: 8, smarts: 2 } })]),
    ],
  }),
  ev({
    id: 'witness_crime', minAge: 16, maxAge: 80,
    text: L3('I saw a man hit a woman in a parking lot.', 'Я увидел, как мужчина ударил женщину на парковке.', "Avtoturargohda bir erkak ayolni urganini ko'rdim.", 'Я увидела, как мужчина ударил женщину на парковке.'),
    choices: [
      c(L3('Step in', 'Вмешаться', 'Aralashish'), [
        o(L3('He ran. She thanked me in tears.', 'Он убежал. Она благодарила меня в слезах.', "U qochib ketdi. Ayol ko'z yoshlari bilan menga rahmat aytdi."), { stats: { morality: 8 } }, 3),
        o(L3('He turned on me. Stitches above the eye.', 'Он переключился на меня. Швы над глазом.', "U menga hamla qildi. Ko'zim ustiga chok solishdi."), { stats: { morality: 8, health: -10 } }, 1),
      ]),
      c(L3('Call the police and film it', 'Вызвать полицию и снимать', "Politsiyani chaqirib, suratga olish"), [o(L3('My video helped in court.', 'Моё видео помогло в суде.', "Videom sudda yordam berdi."), { stats: { morality: 4 } })], { item: 'phone' }),
      c(L3('Walk away', 'Пройти мимо', "O'tib ketish"), [o(L3('I did not sleep that night.', 'В ту ночь я не спал.', "O'sha kechasi uxlamadim.", 'В ту ночь я не спала.'), { stats: { morality: -6, happiness: -3 } })]),
    ],
  }),

  /* ---------- work-specific ---------- */
  ev({
    id: 'doctor_night', minAge: 25, maxAge: 65, cond: job('doctor'),
    text: L3('Night shift. Two critical patients at once and only one operating room.', 'Ночная смена. Два тяжёлых пациента сразу и одна операционная.', "Tungi navbatchilik. Bir vaqtda ikki og'ir bemor va bitta operatsiya xonasi."),
    choices: [
      c(L3('Take the younger one first', 'Сначала младшего', "Avval yoshrog'ini"), [
        o(L3('Both survived. I slept in my car at dawn.', 'Оба выжили. На рассвете я уснул в машине.', "Ikkalasi ham tirik qoldi. Tongda mashinamda uxlab qoldim.", 'Оба выжили. На рассвете я уснула в машине.'), { careerLevel: 1, stats: { happiness: 6, health: -3 }, fame: 3 }, 3),
        o(L3('I lost the second one. I keep his name in this diary.', 'Второго я потерял. Его имя я храню в этом дневнике.', "Ikkinchisini yo'qotdim. Uning ismini bu kundalikda saqlayman.", 'Второго я потеряла. Его имя я храню в этом дневнике.'), { stats: { happiness: -10 } }, 2),
      ]),
      c(L3('Call in a colleague, whatever it costs', 'Вызвать коллегу, чего бы это ни стоило', "Qanday bo'lmasin hamkasbni chaqirish"), [o(L3('He came at 3 a.m. in pajamas. Both patients lived.', 'Он приехал в три ночи в пижаме. Оба пациента выжили.', "U tungi soat uchda pijamada keldi. Ikkala bemor ham tirik qoldi."), { stats: { happiness: 5, morality: 2 }, friends: 1 })]),
    ],
  }),
  ev({
    id: 'lawyer_guilty', minAge: 25, maxAge: 70, cond: job('lawyer'),
    text: L3('My rich client admitted to me that he is guilty.', 'Богатый клиент признался мне, что виновен.', "Boy mijozim menga aybdor ekanini tan oldi."),
    choices: [
      c(L3('Defend him anyway and win', 'Всё равно защищать и выиграть', "Baribir himoya qilib, yutish"), [o(L3('A big win and a big fee. A small voice inside.', 'Большая победа, большой гонорар. Тихий голос внутри.', "Katta g'alaba va katta gonorar. Ichimdagi kichik ovoz."), { money: 30000, careerLevel: 1, stats: { morality: -8 }, fame: 3 })]),
      c(L3('Drop the case', 'Отказаться от дела', "Ishdan voz kechish"), [o(L3('He found another lawyer. I sleep well.', 'Он нашёл другого адвоката. Я сплю спокойно.', "U boshqa advokat topdi. Men tinch uxlayman."), { stats: { morality: 6 } })]),
    ],
  }),
  ev({
    id: 'hacker_offer', minAge: 20, maxAge: 55, cond: job('programmer'),
    text: L3('An anonymous message: "$100,000 for a back door into your company\'s system."', 'Анонимное сообщение: «$100,000 за лазейку в системе вашей компании».', "Anonim xabar: «Kompaniyangiz tizimiga yashirin kirish uchun $100,000»."),
    choices: [
      c(L3('Do it', 'Сделать', 'Qilish'), [
        o(L3('The money arrived in crypto. Nobody suspects me.', 'Деньги пришли в крипте. Меня никто не подозревает.', "Pul kriptovalyutada keldi. Hech kim mendan shubhalanmaydi."), { money: 100000, stats: { morality: -15 }, path: { thief: 3 } }, 2),
        o(L3('It was an FBI-style sting.', 'Это была подстава спецслужб.', "Bu maxsus xizmatlarning qopqoni ekan."), { jail: 6, fame: 5 }, 2),
      ]),
      c(L3('Report it to security', 'Сообщить в службу безопасности', "Xavfsizlik xizmatiga xabar berish"), [o(L3('A bonus and a handshake from the CEO.', 'Премия и рукопожатие директора.', "Mukofot va direktorning qo'l siqishi."), { money: 5000, careerLevel: 1, stats: { morality: 5 } })]),
    ],
  }),
  ev({
    id: 'teacher_student', minAge: 23, maxAge: 65, cond: job('teacher'),
    text: L3('A quiet student sleeps in class every day. Today I saw bruises.', 'Тихий ученик каждый день спит на уроке. Сегодня я заметил синяки.', "Jim o'quvchi har kuni darsda uxlaydi. Bugun ko'karishlarni payqadim.", 'Тихий ученик каждый день спит на уроке. Сегодня я заметила синяки.'),
    choices: [
      c(L3('Talk to him and call social services', 'Поговорить с ним и вызвать соцслужбу', "U bilan gaplashib, ijtimoiy xizmatni chaqirish"), [o(L3('Years later he came to thank me. He is a doctor now.', 'Годы спустя он пришёл сказать спасибо. Теперь он врач.', "Yillar o'tib u rahmat aytgani keldi. Endi u shifokor."), { stats: { morality: 10, happiness: 8 }, fame: 2 })]),
      c(L3('It\'s not my business', 'Это не моё дело', "Bu mening ishim emas"), [o(L3('He stopped coming to school.', 'Он перестал ходить в школу.', "U maktabga kelmay qo'ydi."), { stats: { morality: -6 } })]),
    ],
  }),
  ev({
    id: 'police_bribe', minAge: 22, maxAge: 60, cond: job('police'),
    text: L3('A local businessman offers me an envelope "for my troubles".', 'Местный бизнесмен протягивает мне конверт «за беспокойство».', "Mahalliy tadbirkor menga «bezovtaligim uchun» konvert uzatyapti."),
    choices: [
      c(L3('Take it', 'Взять', 'Olish'), [
        o(L3('Easy money. Many more envelopes followed.', 'Лёгкие деньги. За ним последовали ещё конверты.', "Oson pul. Uning ortidan yana konvertlar keldi."), { money: 10000, stats: { morality: -12 } }, 3),
        o(L3('Internal affairs were filming.', 'Собственная безопасность всё снимала.', "Ichki xavfsizlik bo'limi hammasini suratga olgan ekan."), { jail: 4 }, 1),
      ]),
      c(L3('Arrest him for bribery', 'Арестовать за дачу взятки', "Pora bergani uchun hibsga olish"), [o(L3('A medal, and a few new enemies.', 'Медаль и несколько новых врагов.', "Medal va bir nechta yangi dushman."), { careerLevel: 1, set: ['medal'], give: ['medal'], stats: { morality: 8 } })]),
    ],
  }),
  ev({
    id: 'chef_critic', minAge: 22, maxAge: 65, cond: job('chef'),
    text: L3('A famous food critic is at table five.', 'За пятым столиком сидит знаменитый ресторанный критик.', "Beshinchi stolda mashhur restoran tanqidchisi o'tiribdi."),
    choices: [
      c(L3('Cook my grandmother\'s recipe', 'Приготовить бабушкин рецепт', "Buvimning retsepti bo'yicha pishirish"), [
        o(L3('"Honest, warm, unforgettable." The restaurant is booked for months.', '«Честно, тепло, незабываемо». Ресторан расписан на месяцы.', "«Samimiy, iliq, unutilmas». Restoran oylar oldin band qilingan."), { careerLevel: 1, fame: 10, stats: { happiness: 10 } }, 3),
        o(L3('"Rustic." He did not mean it kindly.', '«Деревенски». Он сказал это не в комплимент.', "«Qishloqcha». U buni maqtov sifatida aytmadi."), { stats: { happiness: -6 } }, 1),
      ]),
      c(L3('Something modern and fancy', 'Что-то модное и изысканное', "Zamonaviy va nafis narsa"), [o(L3('"Technically perfect, emotionally empty."', '«Технически безупречно, эмоционально пусто».', "«Texnik jihatdan mukammal, his-tuyg'u jihatdan bo'sh»."), { fame: 3 })]),
    ],
  }),
  ev({
    id: 'farmer_drought', minAge: 22, maxAge: 80, cond: job('farmer'),
    text: L3('No rain for two months. The field is cracking.', 'Два месяца без дождя. Поле трескается.', "Ikki oy yomg'ir yo'q. Dala yorilib ketyapti."),
    choices: [
      c(L3('Take a loan for irrigation', 'Взять кредит на полив', "Sug'orish uchun kredit olish"), [o(L3('The harvest was saved. The loan will take five years.', 'Урожай спасён. Кредит — на пять лет.', "Hosil saqlab qolindi. Kredit besh yilga."), { money: -8000, stats: { happiness: 2 } })]),
      c(L3('Pray and wait', 'Молиться и ждать', "Duo qilib, kutish"), [
        o(L3('The rain came in time.', 'Дождь пришёл вовремя.', "Yomg'ir o'z vaqtida yog'di."), { stats: { happiness: 8 } }, 1),
        o(L3('It did not. A lost year.', 'Не пришёл. Потерянный год.', "Yog'madi. Yo'qotilgan yil."), { money: -5000, stats: { happiness: -8 } }, 1),
      ]),
    ],
  }),
  ev({
    id: 'worker_injury', minAge: 18, maxAge: 65, cond: job('worker'),
    text: L3('The scaffolding at work looks unsafe. The boss says "work faster".', 'Леса на стройке выглядят опасно. Бригадир говорит: «Работай быстрее».', "Qurilishdagi havozalar xavfli ko'rinadi. Brigadir «Tezroq ishla» deyapti."),
    choices: [
      c(L3('Refuse to climb until it\'s fixed', 'Отказаться лезть, пока не починят', "Tuzatilmaguncha chiqishdan bosh tortish"), [o(L3('Fined a day\'s pay. A week later, it collapsed. Nobody was on it.', 'Оштрафовали на дневную зарплату. Через неделю леса рухнули. На них никого не было.', "Bir kunlik maoshim jarimaga ketdi. Bir haftadan keyin havoza qulab tushdi. Ustida hech kim yo'q edi."), { money: -100, stats: { morality: 4 } })]),
      c(L3('Climb anyway', 'Всё равно залезть', 'Baribir chiqish'), [
        o(L3('Nothing happened. This time.', 'Ничего не случилось. В этот раз.', "Hech narsa bo'lmadi. Bu safar."), {}, 4),
        o(L3('I fell three metres. Months in a cast.', 'Упал с трёх метров. Месяцы в гипсе.', "Uch metrdan yiqildim. Oylab gipsda.", 'Упала с трёх метров. Месяцы в гипсе.'), { stats: { health: -25 }, money: 2000 }, 1),
      ]),
    ],
  }),
  ev({
    id: 'musician_tour', minAge: 18, maxAge: 60, cond: job('musician'),
    text: L3('A promoter offers a tour: twenty cities in thirty days.', 'Промоутер предлагает тур: двадцать городов за тридцать дней.', "Promouter gastrol taklif qilyapti: o'ttiz kunda yigirma shahar."),
    choices: [
      c(L3('Go on tour', 'Ехать в тур', "Gastrolga chiqish"), [
        o(L3('Sold-out shows. My song is everywhere.', 'Аншлаги. Моя песня повсюду.', "Aншлаглар. Qo'shig'im hamma joyda."), { fame: 20, money: 30000, careerLevel: 1, stats: { health: -4 } }, 2),
        o(L3('Half-empty clubs and a broken van.', 'Полупустые клубы и сломанный фургон.', "Yarim bo'sh klublar va buzilgan furgon."), { money: -2000, stats: { happiness: -5 } }, 1),
      ]),
      c(L3('Stay and write new songs', 'Остаться и писать новые песни', "Qolib, yangi qo'shiqlar yozish"), [o(L3('The best album of my life came out of that winter.', 'Из той зимы вышел лучший альбом моей жизни.', "O'sha qishdan hayotimdagi eng yaxshi albom chiqdi."), { fame: 8, stats: { happiness: 5 } })]),
    ],
  }),
  ev({
    id: 'athlete_doping', minAge: 18, maxAge: 36, cond: job('athlete'),
    text: L3('The team doctor offers "vitamins" that nobody checks.', 'Врач команды предлагает «витамины», которые никто не проверяет.', "Jamoa shifokori hech kim tekshirmaydigan «vitaminlar» taklif qilyapti."),
    choices: [
      c(L3('Take them', 'Принимать', 'Qabul qilish'), [
        o(L3('Record season. Gold medal.', 'Рекордный сезон. Золотая медаль.', "Rekord mavsum. Oltin medal."), { fame: 20, careerLevel: 1, give: ['medal'], stats: { morality: -10, health: -6 } }, 2),
        o(L3('Positive test. Banned for four years.', 'Положительный тест. Дисквалификация на четыре года.', "Ijobiy test. To'rt yilga diskvalifikatsiya."), { career: null, fame: 10, stats: { morality: -10, happiness: -15 } }, 2),
      ]),
      c(L3('Refuse and train harder', 'Отказаться и тренироваться больше', "Rad etib, ko'proq mashq qilish"), [o(L3('Fourth place, clean conscience.', 'Четвёртое место, чистая совесть.', "To'rtinchi o'rin, pok vijdon."), { stats: { morality: 6, health: 3 } })]),
    ],
  }),
  ev({
    id: 'writer_bestseller', minAge: 22, maxAge: 85, cond: job('writer'),
    text: L3('A big publisher wants my novel, but with a happier ending.', 'Крупное издательство хочет мой роман, но с более счастливым концом.', "Katta nashriyot romanimni xohlayapti, lekin baxtliroq yakun bilan."),
    choices: [
      c(L3('Change the ending', 'Изменить финал', "Yakunni o'zgartirish"), [o(L3('A bestseller. I never reread it.', 'Бестселлер. Я его ни разу не перечитывал.', "Bestseller. Uni hech qachon qayta o'qimadim.", 'Бестселлер. Я его ни разу не перечитывала.'), { money: 50000, fame: 15, careerLevel: 1, stats: { happiness: -2 } })]),
      c(L3('Keep my ending', 'Оставить свой финал', "O'z yakunimni qoldirish"), [
        o(L3('A small publisher, a small print run, and letters from readers who cried.', 'Маленькое издательство, маленький тираж и письма плачущих читателей.', "Kichik nashriyot, kichik tiraj va yig'lagan o'quvchilardan xatlar."), { fame: 5, stats: { happiness: 6, morality: 3 } }, 3),
        o(L3('Ten years later it became a classic.', 'Через десять лет он стал классикой.', "O'n yildan keyin u klassikaga aylandi."), { fame: 25, stats: { happiness: 10 } }, 1),
      ]),
    ],
  }),
  ev({
    id: 'business_partner', minAge: 25, maxAge: 70, cond: job('business'),
    text: L3('My business partner has been quietly moving money to his own account.', 'Партнёр по бизнесу тихо выводил деньги на свой счёт.', "Biznes sherigim jimgina pulni o'z hisobiga o'tkazib kelgan ekan."),
    choices: [
      c(L3('Sue him', 'Подать в суд', "Sudga berish"), [o(L3('Two years in court. I got most of it back.', 'Два года судов. Вернул большую часть.', "Ikki yil sud. Ko'p qismini qaytarib oldim.", 'Два года судов. Вернула большую часть.'), { money: -5000, stats: { happiness: -3 } })]),
      c(L3('Do the same to him first', 'Опередить его и сделать то же самое', "Undan oldin xuddi shunday qilish"), [o(L3('I won the race. We both lost the company.', 'Я выиграл гонку. Компанию потеряли оба.', "Poygada yutdim. Kompaniyani ikkalamiz ham yo'qotdik.", 'Я выиграла гонку. Компанию потеряли оба.'), { money: 20000, career: null, stats: { morality: -10 } })]),
    ],
  }),
  ev({
    id: 'layoffs', minAge: 22, maxAge: 63, cond: job('programmer', 'worker', 'scientist', 'chef', 'teacher', 'lawyer'),
    weight: 4,
    text: L3('The company announced layoffs. My name is on the list.', 'Компания объявила сокращения. Моё имя в списке.', "Kompaniya qisqartirishlarni e'lon qildi. Ismim ro'yxatda."),
    choices: [
      c(L3('Take the severance and rest', 'Взять выходное пособие и отдохнуть', "Kompensatsiyani olib, dam olish"), [o(L3('Three months of severance and a lot of sleep.', 'Три зарплаты и много сна.', "Uch oylik kompensatsiya va ko'p uyqu."), { career: null, money: 8000, stats: { happiness: 2 } })]),
      c(L3('Beg to stay', 'Упросить оставить', "Qolishga yolvorish"), [
        o(L3('They kept me, at a lower salary.', 'Оставили, но с меньшей зарплатой.', "Qoldirishdi, lekin kamroq maosh bilan."), { careerLevel: -1, stats: { happiness: -4 } }, 1),
        o(L3('No. Security walked me out with a box.', 'Нет. Охрана вывела меня с коробкой в руках.', "Yo'q. Qo'riqchilar meni qutim bilan chiqarib yuborishdi."), { career: null, stats: { happiness: -8 } }, 1),
      ]),
    ],
  }),

  /* ---------- prison ---------- */
  ev({
    id: 'prison_cigarettes', minAge: 14, maxAge: 100, prison: true,
    text: L3('In here, cigarettes are money. Someone wants to trade.', 'Здесь сигареты — это деньги. Кто-то хочет обменяться.', "Bu yerda sigaret — pul. Kimdir almashmoqchi."),
    choices: [
      c(L3('Trade for a shiv', 'Обменять на заточку', "Charxlangan temirga almashtirish"), [o(L3('It fits in my small pocket.', 'Влезла в маленький карман.', "Kichik cho'ntagimga sig'di."), { give: ['shiv'], stats: { morality: -3 } })]),
      c(L3('Trade for extra food', 'Обменять на еду', "Ovqatga almashtirish"), [o(L3('A warm meal, a friend in the kitchen.', 'Тёплая еда и друг на кухне.', "Issiq ovqat va oshxonada do'st."), { stats: { health: 3 }, friends: 1 })]),
    ],
  }),
  ev({
    id: 'prison_riot', minAge: 14, maxAge: 100, prison: true, weight: 4,
    text: L3('A riot starts in the block. Smoke, shouting, doors open.', 'В блоке начинается бунт. Дым, крики, двери открыты.', "Blokda g'alayon boshlandi. Tutun, qichqiriq, eshiklar ochiq."),
    choices: [
      c(L3('Hide in my cell', 'Спрятаться в камере', "Kamerada yashirinish"), [o(L3('Hours of noise. Then silence and searches.', 'Часы шума. Потом тишина и обыски.', "Soatlab shovqin. Keyin jimlik va tintuvlar."), { set: ['good_behaviour'] })]),
      c(L3('Join the riot', 'Присоединиться к бунту', "G'alayonga qo'shilish"), [
        o(L3('Two more years added.', 'Добавили ещё два года.', "Yana ikki yil qo'shishdi."), { run: (s) => { s.prison.monthsLeft += 24; }, stats: { morality: -5 }, set: ['prison_respect'] }, 3),
        o(L3('I didn\'t make it out of the smoke.', 'Я не выбрался из дыма.', "Tutundan chiqa olmadim.", 'Я не выбралась из дыма.'), { die: 'in_prison' }, 1),
      ]),
      c(L3('Protect a guard', 'Защитить охранника', "Qorovulni himoya qilish"), [o(L3('He testified for me. Early release.', 'Он дал показания в мою пользу. Досрочное освобождение.', "U men foydamga guvohlik berdi. Muddatidan oldin ozodlik."), { release: true, stats: { morality: 10 } })]),
    ],
  }),
  ev({
    id: 'prison_visit', minAge: 14, maxAge: 100, prison: true, cond: (s) => !!s.rel.partner || s.rel.parentsAlive > 0,
    text: L3('Visiting day. Someone came for me.', 'День свиданий. Ко мне кто-то пришёл.', "Uchrashuv kuni. Kimdir meni ko'rgani keldi."),
    auto: [
      o(L3('{partner} sat behind the glass and put a hand on it. So did I.', '{partner} сел(а) за стекло и приложил(а) ладонь. Я тоже.', "{partner} oyna ortida o'tirib, kaftini qo'ydi. Men ham."), { stats: { happiness: 10 }, love: 10 }, (s) => (s.rel.partner ? 2 : 0)),
      o(L3('Mom. She brought food and did not ask anything.', 'Мама. Принесла еды и ни о чём не спрашивала.', "Onam. Ovqat olib keldi va hech narsa so'ramadi."), { stats: { happiness: 8, health: 2 } }, (s) => (s.rel.parentsAlive ? 2 : 0)),
    ],
  }),
  ev({
    id: 'prison_cellmate', minAge: 14, maxAge: 100, prison: true,
    text: L3('My cellmate tells his story every night: how one bad evening ruined everything.', 'Сокамерник каждую ночь рассказывает, как один плохой вечер всё разрушил.', "Kameradoshim har kecha bir yomon oqshom hammasini qanday buzganini gapiradi."),
    choices: [
      c(L3('Listen and share my own', 'Слушать и рассказать свою', "Tinglab, o'zimnikini aytib berish"), [o(L3('Strange place to find a friend.', 'Странное место, чтобы найти друга.', "Do'st topish uchun g'alati joy."), { friends: 1, stats: { happiness: 4 } })]),
      c(L3('Tell him to shut up', 'Сказать ему заткнуться', "Unga jim bo'lishni aytish"), [o(L3('Quiet nights, cold days.', 'Тихие ночи, холодные дни.', "Jim tunlar, sovuq kunlar."), { stats: { happiness: -2 } })]),
    ],
  }),

  /* ---------- old age ---------- */
  ev({
    id: 'great_grandchild', minAge: 70, maxAge: 100, cond: (s) => !!s.flags.grandparent,
    text: L3('Four generations in one photo. I am the oldest one in it.', 'Четыре поколения на одном фото. Я в нём самый старший.', "Bitta suratda to'rt avlod. Men eng kattasiman.", 'Четыре поколения на одном фото. Я в нём самая старшая.'),
    auto: [o(L3('I keep that photo in my pocket.', 'Эту фотографию я ношу в кармане.', "O'sha suratni cho'ntagimda olib yuraman."), { give: ['photo'], stats: { happiness: 12 } })],
  }),
  ev({
    id: 'nursing_home', minAge: 80, maxAge: 100, cond: (s) => s.stats.health < 45,
    text: L3('The family thinks I should move to a care home.', 'Семья считает, что мне пора в дом престарелых.', "Oila meni qariyalar uyiga ko'chishim kerak deb hisoblaydi."),
    choices: [
      c(L3('Agree', 'Согласиться', "Rozi bo'lish"), [o(L3('Nurses, bingo, and a neighbour who flirts with me.', 'Медсёстры, лото и сосед, который со мной заигрывает.', "Hamshiralar, loto va men bilan noz qiladigan qo'shni."), { stats: { health: 5, happiness: 2 }, friends: 2 })]),
      c(L3('Refuse, I stay home', 'Отказаться: я остаюсь дома', "Rad etish: uyda qolaman"), [o(L3('My house, my rules, my slow stairs.', 'Мой дом, мои правила, моя медленная лестница.', "Mening uyim, mening qoidalarim, mening sekin zinapoyam."), { stats: { happiness: 4, health: -3 } })]),
    ],
  }),
  ev({
    id: 'old_lesson', minAge: 65, maxAge: 100,
    text: L3('A grandchild asks: "What is the most important thing you learned?"', 'Внук спрашивает: «Что самое важное ты понял в жизни?»', "Nevaram so'rayapti: «Hayotda eng muhim nimani angladingiz?»"),
    choices: [
      c(L3('"Love people while they are here."', '«Любить людей, пока они рядом».', "«Odamlarni yoningda ekanida sev»."), [o(L3('She wrote it on the first page of her own diary.', 'Она записала это на первой странице своего дневника.', "U buni o'z kundaligining birinchi sahifasiga yozib qo'ydi."), { stats: { happiness: 6, morality: 2 } })]),
      c(L3('"Money. Always have money."', '«Деньги. Всегда имей деньги».', "«Pul. Doim pulingiz bo'lsin»."), [o(L3('He nodded seriously. Maybe too seriously.', 'Он серьёзно кивнул. Может, слишком серьёзно.', "U jiddiy bosh irg'adi. Balki juda jiddiy."), { stats: { happiness: 1 } })]),
      c(L3('"Don\'t be afraid to choose."', '«Не бойся выбирать».', "«Tanlashdan qo'rqma»."), [o(L3('Every page of this diary says the same.', 'Каждая страница этого дневника говорит то же самое.', "Bu kundalikning har bir sahifasi shuni aytadi."), { stats: { happiness: 5, smarts: 1 } })]),
    ],
  }),
];
