import type { GameEvent, LifeState } from '../../engine/types';
import { c, ev, L3, o } from './dsl';

/**
 * Memories: earlier choices come back years later.
 * MARKS put a flag on an earlier outcome; the events below need that flag.
 */
export const MARKS: [eventId: string, choice: number, outcome: number | '*', flag: string][] = [
  ['kindergarten_fight', 0, '*', 'kg_hit'],
  ['kindergarten_fight', 0, '*', 'kg_met'],
  ['kindergarten_fight', 1, '*', 'kg_met'],
  ['found_wallet', 0, '*', 'wallet_returned'],
  ['found_wallet', 1, '*', 'wallet_kept'],
  ['bully', 0, '*', 'bully_met'],
  ['bully', 1, '*', 'bully_met'],
  ['bully', 2, '*', 'bully_met'],
  ['teen_crush', 0, 0, 'first_love_mutual'],
  ['teen_crush', 1, 0, 'first_love_secret'],
  ['grandma_stories', 0, '*', 'grandma_listened'],
  ['school_play', 0, 1, 'stage_fright'],
  ['broken_window', 1, 0, 'window_secret'],
  ['friend_moves', 0, 0, 'pen_friend'],
  ['steal_candy', 0, '*', 'candy_thief'],
  ['science_fair', 0, 0, 'science_win'],
  ['run_away', 0, 1, 'street_friends'],
  ['witness_crime', 0, 0, 'saved_woman'],
  ['jury_duty', 1, 0, 'jury_saved'],
];

const f = (s: LifeState, k: string) => !!s.flags[k];
const kids = (s: LifeState) => s.rel.children.length > 0;

export const MEMORIES: GameEvent[] = [
  ev({
    id: 'mem_kg_boss', echo: true, minAge: 25, maxAge: 50, weight: 60, cond: (s) => f(s, 'kg_met') && !!s.career,
    text: L3("My new boss looks familiar. It's the boy from kindergarten who took my toy.", "Мой новый начальник кого-то напоминает. Это тот мальчик из садика, который отобрал мою игрушку.", "Yangi boshlig'im kimgadir o'xshaydi. Bu bog'chada o'yinchog'imni tortib olgan bola."),
    choices: [
      c(L3('Remind him about the toy', 'Напомнить ему про игрушку', "Unga o'yinchoqni eslatish"), [
        o(L3('He laughed until he cried. Now we have lunch every Friday.', 'Он смеялся до слёз. Теперь мы обедаем вместе по пятницам.', "U yig'lagudek kuldi. Endi har juma birga tushlik qilamiz."), { stats: { happiness: 6 }, friends: 1 }, 2),
        o(L3('He remembered my punch too. He has not forgotten.', 'Он вспомнил и мой удар. И ничего не забыл.', "U mening mushtimni ham esladi. Hech narsani unutmagan ekan."), { stats: { happiness: -6 } }, (s) => (f(s, 'kg_hit') ? 3 : 0)),
      ]),
      c(L3("Pretend I don't know him", 'Сделать вид, что не узнал', 'Tanimaganga olish', 'Сделать вид, что не узнала'), [o(L3('Some toys are better left in the sandbox.', 'Некоторые игрушки лучше оставить в песочнице.', "Ba'zi o'yinchoqlar qum maydonchasida qolgani yaxshi."), { stats: { smarts: 1 } })]),
    ],
  }),
  ev({
    id: 'mem_wallet_thanks', echo: true, minAge: 25, maxAge: 75, weight: 50, cond: (s) => f(s, 'wallet_returned'),
    text: L3('A man in an expensive coat stops me: “Years ago you returned my wallet. I have been looking for you.”', 'Мужчина в дорогом пальто останавливает меня: «Много лет назад ты вернул мне кошелёк. Я тебя искал».', "Qimmat palto kiygan kishi meni to'xtatdi: «Yillar oldin hamyonimni qaytargan edingiz. Sizni qidirib yurgandim».", 'Мужчина в дорогом пальто останавливает меня: «Много лет назад ты вернула мне кошелёк. Я тебя искал».'),
    choices: [
      c(L3('Accept his thanks', 'Принять благодарность', 'Minnatdorchilikni qabul qilish'), [o(L3('He owns a company now. He gave me a cheque and a handshake I still remember.', 'Теперь у него своя компания. Он дал мне чек и рукопожатие, которое я помню до сих пор.', "Endi uning o'z kompaniyasi bor. U menga chek berdi va qo'limni qisdi, buni hali ham eslayman."), { money: 3000, stats: { happiness: 6 } })]),
      c(L3('Say it was nothing', 'Сказать, что это пустяк', 'Arzimas narsa, deyish'), [o(L3('He insisted on paying for dinner. A good evening.', 'Он настоял, чтобы угостить меня ужином. Хороший вечер.', "U kechki ovqatga mehmon qilishni talab qildi. Yaxshi oqshom bo'ldi."), { stats: { happiness: 4, morality: 2 } })]),
    ],
  }),
  ev({
    id: 'mem_wallet_guilt', echo: true, minAge: 25, maxAge: 75, weight: 50, cond: (s) => f(s, 'wallet_kept'),
    text: L3('On TV a man says he once lost a wallet with his late mother\'s photo inside. I recognise his face from the ID.', 'По телевизору мужчина рассказывает, как когда-то потерял кошелёк с фото покойной мамы. Я узнаю его лицо с той карточки.', "Televizorda bir kishi bir paytlar marhum onasining surati bor hamyonni yo'qotganini aytyapti. Uning yuzini o'sha hujjatdan taniyman."),
    choices: [
      c(L3('Find him and give the money back', 'Найти его и вернуть деньги', 'Uni topib, pulni qaytarish'), [o(L3('He did not care about the money. Only about the photo, which I had kept all these years.', 'Деньги ему были не важны. Только фото, которое я все эти годы хранил.', "Unga pul muhim emas edi. Faqat surat muhim edi, men uni shuncha yil saqlagan ekanman.", 'Деньги ему были не важны. Только фото, которое я все эти годы хранила.'), { money: -500, stats: { morality: 10, happiness: 5 } })]),
      c(L3('Change the channel', 'Переключить канал', 'Kanalni almashtirish'), [o(L3('The photo is still in my drawer.', 'Фото до сих пор лежит у меня в ящике.', 'Surat hali ham tortmamda yotibdi.'), { stats: { morality: -4, happiness: -3 } })]),
    ],
  }),
  ev({
    id: 'mem_bully_job', echo: true, minAge: 26, maxAge: 55, weight: 50, cond: (s) => f(s, 'bully_met') && !!s.career,
    text: L3('The boy who took my lunch money every day is sitting in front of me. He needs a job.', 'Передо мной сидит тот, кто каждый день отбирал мои деньги на обед. Ему нужна работа.', "Qarshimda har kuni tushlik pulimni tortib oladigan bola o'tiribdi. Unga ish kerak."),
    choices: [
      c(L3('Hire him', 'Взять его на работу', 'Uni ishga olish'), [
        o(L3('He works harder than anyone. And he finally apologised.', 'Он работает больше всех. И наконец извинился.', "U hammadan ko'p ishlaydi. Va nihoyat kechirim so'radi."), { stats: { morality: 6, happiness: 5 } }, 2),
        o(L3("Some people don't change. He stole from the office.", 'Некоторые люди не меняются. Он обокрал офис.', "Ba'zi odamlar o'zgarmaydi. U ofisdan o'g'irlik qildi."), { money: -1000, stats: { happiness: -4 } }, 1),
      ]),
      c(L3("Tell him there's no job", 'Сказать, что работы нет', "Ish yo'q, deyish"), [o(L3('It felt better than I expected. Then worse.', 'Было приятнее, чем я ожидал. Потом стало хуже.', "Kutganimdan ham yoqimli bo'ldi. Keyin yomonroq.", 'Было приятнее, чем я ожидала. Потом стало хуже.'), { stats: { morality: -2, happiness: 2 } })]),
      c(L3('Tell him I remember everything', 'Сказать, что я всё помню', 'Hammasini eslashimni aytish'), [o(L3('He went red. “I was a stupid kid.” We both were.', 'Он покраснел. «Я был глупым ребёнком». Мы оба были.', "U qizarib ketdi. «Ahmoq bola edim». Ikkimiz ham shunday edik."), { stats: { happiness: 3, morality: 2 } })]),
    ],
  }),
  ev({
    id: 'mem_first_love', echo: true, minAge: 40, maxAge: 75, weight: 50, cond: (s) => f(s, 'first_love_secret'),
    text: L3('At a school reunion, the one I could not stop looking at sits next to me. “You know, I liked you too, back then.”', 'На встрече выпускников рядом садится та, на кого я не мог насмотреться. «Знаешь, ты мне тогда тоже нравился».', "Bitiruvchilar uchrashuvida men ko'zimni uza olmagan odam yonimga o'tirdi. «Bilasanmi, o'shanda sen ham menga yoqarding».", 'На встрече выпускников рядом садится тот, на кого я не могла насмотреться. «Знаешь, ты мне тогда тоже нравилась».'),
    choices: [
      c(L3('Tell them about this diary', 'Рассказать про этот дневник', 'Bu kundalik haqida aytib berish'), [o(L3('We laughed and cried. Some pages close softly.', 'Мы смеялись и плакали. Некоторые страницы закрываются тихо.', "Kuldik va yig'ladik. Ba'zi sahifalar ohista yopiladi."), { stats: { happiness: 8 } })]),
      c(L3('Smile and say nothing', 'Улыбнуться и промолчать', 'Jilmayib, indamaslik'), [o(L3('Some loves live only in a diary. Still.', 'Некоторая любовь живёт только в дневнике. До сих пор.', 'Ba\'zi sevgilar faqat kundalikda yashaydi. Hamon.'), { stats: { happiness: 2 } })]),
    ],
  }),
  ev({
    id: 'mem_first_love_call', echo: true, minAge: 35, maxAge: 75, weight: 40, cond: (s) => f(s, 'first_love_mutual'),
    text: L3('After twenty years, my first love\'s name appeared on my phone.', 'Спустя двадцать лет на экране телефона появилось имя моей первой любви.', 'Yigirma yildan keyin telefonim ekranida birinchi sevgimning ismi paydo bo\'ldi.'),
    choices: [
      c(L3('Answer', 'Ответить', 'Javob berish'), [o(L3('We talked about the letter and the hand-holding after school. This time we said goodbye properly.', 'Мы вспомнили записку и как держались за руки после уроков. В этот раз мы попрощались по-настоящему.', "Xatni va darsdan keyin qo'l ushlashib yurganimizni esladik. Bu safar chin dildan xayrlashdik."), { stats: { happiness: 6 } })]),
      c(L3('Let it ring', 'Пусть звонит', "Jiringlayversin"), [o(L3('Some calls are better as memories.', 'Некоторые звонки лучше оставить воспоминанием.', "Ba'zi qo'ng'iroqlar xotira bo'lib qolgani yaxshi."), { stats: { happiness: -1 } })]),
    ],
  }),
  ev({
    id: 'mem_dog_old', echo: true, minAge: 13, maxAge: 22, weight: 70, cond: (s) => f(s, 'dog'),
    text: L3('Bars is old now. He sleeps by my bed and no longer runs to the door.', 'Барс постарел. Он спит у моей кровати и больше не бежит к двери.', "Bars qarib qoldi. U karavotim yonida uxlaydi va endi eshik tomon yugurmaydi."),
    choices: [
      c(L3('Take him to his favourite field one more time', 'Отвести его ещё раз на любимое поле', 'Uni yana bir bor sevimli dalasiga olib borish'), [o(L3('He ran, slowly, like a puppy. A week later he was gone.', 'Он бежал, медленно, как щенок. Через неделю его не стало.', "U sekin, xuddi kuchukchadek yugurdi. Bir haftadan keyin u o'lib qoldi."), { stats: { happiness: -4, morality: 2 }, unset: ['dog'] })]),
      c(L3('Stay with him every evening', 'Каждый вечер быть рядом', "Har kecha uning yonida bo'lish"), [o(L3('He fell asleep with his head on my knee and did not wake up.', 'Он уснул, положив голову мне на колено, и не проснулся.', "U boshini tizzamga qo'yib uxladi va boshqa uyg'onmadi."), { stats: { happiness: -6, morality: 2 }, unset: ['dog'] })]),
    ],
  }),
  ev({
    id: 'mem_grandma_story', echo: true, minAge: 28, maxAge: 75, weight: 50, cond: (s) => f(s, 'grandma_listened') && kids(s),
    text: L3("{child} can't sleep and asks for a story.", '{child} не может уснуть и просит сказку.', "{child} uxlay olmayapti va ertak so'rayapti."),
    choices: [
      c(L3("Tell grandma's stories from this diary", 'Рассказать бабушкины истории из этого дневника', 'Shu kundalikdagi buvimning hikoyalarini aytib berish'), [o(L3('Her voice lives on in mine. {child} fell asleep smiling.', 'Её голос живёт в моём. {child} уснул с улыбкой.', "Uning ovozi meniki ichida yashaydi. {child} jilmayib uxlab qoldi."), { stats: { happiness: 6, smarts: 1 } })]),
      c(L3('Put on a cartoon', 'Включить мультик', 'Multfilm qo\'yib berish'), [o(L3('Quick and easy. Something small was lost.', 'Быстро и просто. Что-то маленькое потерялось.', "Tez va oson. Nimadir kichik narsa yo'qoldi."), {})]),
    ],
  }),
  ev({
    id: 'mem_stage_speech', echo: true, minAge: 22, maxAge: 65, weight: 50, cond: (s) => f(s, 'stage_fright'),
    text: L3('I have to give a speech in front of a hundred people. My hands shake like at the school play.', 'Мне нужно выступить перед сотней людей. Руки дрожат, как на школьном спектакле.', "Yuzta odam oldida nutq so'zlashim kerak. Qo'llarim maktab spektaklidagidek titrayapti."),
    choices: [
      c(L3('Go on stage anyway', 'Всё равно выйти на сцену', 'Baribir sahnaga chiqish'), [
        o(L3('This time I remembered every word. The little me would be proud.', 'В этот раз я помнил каждое слово. Маленький я бы гордился.', "Bu safar har bir so'zni esladim. Kichkina men faxrlangan bo'lardim.", 'В этот раз я помнила каждое слово. Маленькая я бы гордилась.'), { stats: { happiness: 8 }, fame: 1 }, 2),
        o(L3('Forgot again. But this time I laughed with them.', 'Снова забыл. Но в этот раз смеялся вместе со всеми.', "Yana unutdim. Lekin bu safar hamma bilan birga kuldim.", 'Снова забыла. Но в этот раз смеялась вместе со всеми.'), { stats: { happiness: 3 } }, 1),
      ]),
      c(L3('Ask someone else to speak', 'Попросить выступить кого-то другого', "Boshqa birovdan so'zlashni so'rash"), [o(L3('Safe. The school play still wins.', 'Безопасно. Школьный спектакль всё ещё побеждает.', 'Xavfsiz. Maktab spektakli hamon g\'olib.'), { stats: { happiness: -2 } })]),
    ],
  }),
  ev({
    id: 'mem_window', echo: true, minAge: 30, maxAge: 70, weight: 40, cond: (s) => f(s, 'window_secret'),
    text: L3('I walked down my childhood street. The neighbour with the broken window is very old now, sitting on his bench.', 'Я прошёл по улице детства. Сосед с разбитым окном совсем состарился и сидит на своей лавочке.', "Bolaligim o'tgan ko'chadan o'tdim. Derazasi singan qo'shni juda qarib qolibdi, o'z o'rindig'ida o'tiribdi.", 'Я прошла по улице детства. Сосед с разбитым окном совсем состарился и сидит на своей лавочке.'),
    choices: [
      c(L3('Confess after all these years', 'Признаться спустя столько лет', 'Shuncha yildan keyin tan olish'), [o(L3('He laughed: “I always knew it was you. I was waiting for you to say it.”', 'Он засмеялся: «Я всегда знал, что это ты. Ждал, когда сам скажешь».', "U kuldi: «Sen ekaningni doim bilardim. O'zing aytishingni kutayotgandim»."), { stats: { morality: 6, happiness: 5 } })]),
      c(L3('Just say hello', 'Просто поздороваться', "Shunchaki salom berish"), [o(L3("He nodded. I still don't know if he knew.", 'Он кивнул. Я до сих пор не знаю, знал ли он.', "U bosh irg'adi. Bilarmidi-yo'qmi, hali ham bilmayman."), {})]),
    ],
  }),
  ev({
    id: 'mem_pen_friend', echo: true, minAge: 30, maxAge: 75, weight: 50, cond: (s) => f(s, 'pen_friend'),
    text: L3('My pen friend from childhood is coming to my city. We have never met as adults.', 'Мой друг по переписке из детства приезжает в мой город. Взрослыми мы ни разу не виделись.', "Bolalikdagi xat yozishadigan do'stim shahrimga kelyapti. Katta bo'lib hali hech ko'rishmaganmiz."),
    choices: [
      c(L3('Meet at the station', 'Встретить на вокзале', 'Vokzalda kutib olish'), [o(L3('I recognised the smile from the photos at once. Thirty years of letters, one long hug.', 'Я сразу узнал улыбку с фотографий. Тридцать лет писем и одно долгое объятие.', "Suratlardagi tabassumni darhol tanidim. O'ttiz yillik xatlar va bitta uzun quchoq.", 'Я сразу узнала улыбку с фотографий. Тридцать лет писем и одно долгое объятие.'), { stats: { happiness: 8 }, friends: 1 })]),
      c(L3('Too busy this time', 'В этот раз слишком занят', 'Bu safar juda bandman', 'В этот раз слишком занята'), [o(L3('We promised to meet next time. There was no next time.', 'Мы пообещали встретиться в следующий раз. Следующего раза не было.', "Keyingi safar uchrashishga va'da berdik. Keyingi safar bo'lmadi."), { stats: { happiness: -3 } })]),
    ],
  }),
  ev({
    id: 'mem_candy_child', echo: true, minAge: 28, maxAge: 60, weight: 50, cond: (s) => f(s, 'candy_thief') && kids(s),
    text: L3('In the shop I saw {child} slip a chocolate into a pocket. Just like I once did.', 'В магазине я увидел, как {child} сунул шоколадку в карман. Точно как когда-то я.', "Do'konda {child} shokoladni cho'ntagiga solganini ko'rdim. Xuddi bir paytlar men qilgandek.", 'В магазине я увидела, как {child} сунул шоколадку в карман. Точно как когда-то я.'),
    choices: [
      c(L3('Make them go back and pay', 'Заставить вернуться и заплатить', "Qaytib, pulini to'lashga majbur qilish"), [o(L3('Tears, then they paid. In a way, I paid for my own chocolate too.', 'Слёзы, потом заплатил. В каком-то смысле я заплатил и за свою шоколадку.', "Ko'z yosh, keyin to'ladi. Qaysidir ma'noda men ham o'z shokoladim uchun to'ladim.", 'Слёзы, потом заплатил. В каком-то смысле я заплатила и за свою шоколадку.'), { stats: { morality: 5 } })]),
      c(L3('Laugh, I did the same', 'Засмеяться, я делал так же', 'Kulib qo\'yish, men ham shunday qilganman', 'Засмеяться, я делала так же'), [o(L3('We kept the secret together. Was that right?', 'Мы сохранили секрет вместе. Правильно ли это?', "Sirni birga saqladik. To'g'rimi bu?"), { stats: { morality: -2, happiness: 3 } })]),
    ],
  }),
  ev({
    id: 'mem_science_judge', echo: true, minAge: 30, maxAge: 70, weight: 40, cond: (s) => f(s, 'science_win'),
    text: L3('My old school asks me to judge the science fair. A nervous kid shows me a volcano.', 'Моя старая школа просит меня судить научную ярмарку. Взволнованный ребёнок показывает мне вулкан.', "Eski maktabim fan ko'rgazmasida hakam bo'lishimni so'radi. Hayajonlangan bola menga vulqon ko'rsatyapti."),
    choices: [
      c(L3('Give the volcano first prize', 'Дать вулкану первое место', "Vulqonga birinchi o'rinni berish"), [o(L3('The kid hugged the microscope exactly like I did.', 'Ребёнок обнял микроскоп точно так же, как когда-то я.', "Bola mikroskopni xuddi men kabi quchoqladi."), { stats: { happiness: 6, morality: 2 } })]),
      c(L3('Judge strictly', 'Судить строго', "Qattiq baholash"), [o(L3('Fair is fair. The kid will try again.', 'Честно есть честно. Ребёнок попробует ещё раз.', "Adolat — adolat. Bola yana urinib ko'radi."), { stats: { smarts: 1 } })]),
    ],
  }),
  ev({
    id: 'mem_street_friend', echo: true, minAge: 30, maxAge: 70, weight: 40, cond: (s) => f(s, 'street_friends'),
    text: L3('A homeless man calls me by my teenage nickname. He is one of the people from the train station.', 'Бездомный зовёт меня подростковой кличкой. Это один из тех, с вокзала.', "Uysiz bir kishi meni o'smirlikdagi laqabim bilan chaqirdi. U vokzaldagi odamlardan biri."),
    choices: [
      c(L3('Buy him dinner and listen', 'Накормить его ужином и выслушать', 'Unga ovqat olib berib, gapini tinglash'), [o(L3('He taught me to survive once. Tonight I paid him back a little.', 'Когда-то он научил меня выживать. Сегодня я немного вернул долг.', "Bir paytlar u menga omon qolishni o'rgatgan. Bugun qarzimni ozgina uzdim.", 'Когда-то он научил меня выживать. Сегодня я немного вернула долг.'), { money: -50, stats: { morality: 6, happiness: 3 } })]),
      c(L3('Give him money and leave', 'Дать денег и уйти', 'Pul berib ketish'), [o(L3('He took it without looking at me.', 'Он взял, не глядя на меня.', 'U menga qaramasdan oldi.'), { money: -100, stats: { morality: 2 } })]),
      c(L3("Pretend I don't know him", 'Сделать вид, что не знаю его', 'Tanimaganga olish'), [o(L3('I walked fast. His voice followed me for a block.', 'Я шёл быстро. Его голос догонял меня ещё квартал.', "Tez yurdim. Uning ovozi bir mavze bo'yi ortimdan keldi.", 'Я шла быстро. Его голос догонял меня ещё квартал.'), { stats: { morality: -5, happiness: -2 } })]),
    ],
  }),
  ev({
    id: 'mem_saved_woman', echo: true, minAge: 25, maxAge: 80, weight: 40, cond: (s) => f(s, 'saved_woman'),
    text: L3('A woman stops me in a shop: “You don\'t remember me? The parking lot. You stepped in.”', 'Женщина останавливает меня в магазине: «Вы меня не помните? Парковка. Вы вступились».', "Do'konda bir ayol meni to'xtatdi: «Meni eslamaysizmi? Avtoturargoh. Siz himoya qilgandingiz»."),
    choices: [
      c(L3('Ask how she is', 'Спросить, как она', "Ahvolini so'rash"), [o(L3('Married, two kids, safe. She said I was the first person who did not walk away.', 'Замужем, двое детей, в безопасности. Сказала, что я был первым, кто не прошёл мимо.', "Turmushga chiqqan, ikki farzandi bor, xavfsiz. Men o'tib ketmagan birinchi odam ekanimni aytdi.", 'Замужем, двое детей, в безопасности. Сказала, что я была первой, кто не прошёл мимо.'), { stats: { happiness: 8, morality: 3 } })]),
      c(L3('Say it was nothing', 'Сказать, что это пустяк', 'Arzimas narsa, deyish'), [o(L3('She hugged me anyway.', 'Она всё равно меня обняла.', 'U baribir meni quchoqladi.'), { stats: { happiness: 4 } })]),
    ],
  }),
  ev({
    id: 'mem_jury_doctor', echo: true, minAge: 30, maxAge: 85, weight: 40, cond: (s) => f(s, 'jury_saved'),
    text: L3('My new doctor looks at me strangely. “You were on my jury. You were the one who asked to check again.”', 'Мой новый врач странно на меня смотрит. «Вы были в моём жюри. Это вы попросили всё перепроверить».', "Yangi shifokorim menga g'alati qarayapti. «Siz mening sudimda hakamlar orasida edingiz. Qayta tekshirishni so'ragan siz edingiz»."),
    choices: [
      c(L3('Ask about his life', 'Расспросить о его жизни', "Hayoti haqida so'rash"), [o(L3('He became a doctor because someone believed him once. He treats me for free.', 'Он стал врачом, потому что однажды ему поверили. Лечит меня бесплатно.', "U shifokor bo'ldi, chunki bir paytlar unga ishonishgan. Meni tekinga davolaydi."), { stats: { health: 8, happiness: 5 } })]),
      c(L3('Just get treated', 'Просто лечиться', 'Shunchaki davolanish'), [o(L3('He was very careful with me. I felt it.', 'Он был очень внимателен ко мне. Я это чувствовал.', "U menga juda e'tiborli bo'ldi. Buni his qildim.", 'Он был очень внимателен ко мне. Я это чувствовала.'), { stats: { health: 5 } })]),
    ],
  }),
];
