import type { DeathCause, GL, Legacy, LifeState, PathId } from '../engine/types';

const g = (en: string, ru: string, uz: string, ruF?: string): GL => ({ en, ru, uz, ...(ruF ? { ruF } : {}) });

export const LEGACY_ADJ: Record<Legacy, GL> = {
  forgotten: g('forgotten', 'Забытый', 'Unutilgan', 'Забытая'),
  humble: g('humble', 'Скромный', 'Kamtar', 'Скромная'),
  beloved: g('beloved', 'Любимый', 'Sevimli', 'Любимая'),
  notorious: g('notorious', 'Печально известный', 'Badnom', 'Печально известная'),
  wealthy: g('wealthy', 'Богатый', 'Boy', 'Богатая'),
  legendary: g('legendary', 'Легендарный', 'Afsonaviy', 'Легендарная'),
};

export const CAUSE_TEXT: Record<DeathCause, GL> = {
  old_age: g('Died peacefully of old age at {age}.', 'Тихо ушёл от старости в возрасте {age}.', '{age} yoshida keksalikdan tinchgina vafot etdi.', 'Тихо ушла от старости в возрасте {age}.'),
  illness: g('Lost to illness at {age}.', 'Сгорел от болезни в возрасте {age}.', '{age} yoshida kasallikdan vafot etdi.', 'Сгорела от болезни в возрасте {age}.'),
  heart: g('Heart gave out at {age}.', 'Сердце остановилось в возрасте {age}.', '{age} yoshida yuragi to\'xtadi.'),
  cancer: g('Taken by cancer at {age}.', 'Умер от рака в возрасте {age}.', '{age} yoshida saraton kasalligidan vafot etdi.', 'Умерла от рака в возрасте {age}.'),
  accident: g('Killed in an accident at {age}.', 'Погиб в аварии в возрасте {age}.', '{age} yoshida baxtsiz hodisada halok bo\'ldi.', 'Погибла в аварии в возрасте {age}.'),
  murdered: g('Murdered at {age}.', 'Убит в возрасте {age}.', '{age} yoshida o\'ldirildi.', 'Убита в возрасте {age}.'),
  overdose: g('Overdosed at {age}.', 'Умер от передозировки в возрасте {age}.', '{age} yoshida dozani oshirib yuborib vafot etdi.', 'Умерла от передозировки в возрасте {age}.'),
  in_prison: g('Died in prison at {age}.', 'Умер в тюрьме в возрасте {age}.', '{age} yoshida qamoqxonada vafot etdi.', 'Умерла в тюрьме в возрасте {age}.'),
  war: g('Fell in war at {age}.', 'Пал на войне в возрасте {age}.', '{age} yoshida urushda halok bo\'ldi.', 'Пала на войне в возрасте {age}.'),
  adventure: g('Died chasing adventure at {age}.', 'Погиб в погоне за приключением в возрасте {age}.', '{age} yoshida sarguzasht ortidan quvib halok bo\'ldi.', 'Погибла в погоне за приключением в возрасте {age}.'),
};

export const LEGACY_EPILOGUE: Record<Legacy, GL> = {
  forgotten: g(
    'A few years later, nobody remembered the name {name}. Only this diary did.',
    'Через несколько лет имя {name} никто не помнил. Помнил только этот дневник.',
    "Bir necha yildan so'ng {name} ismini hech kim eslamadi. Faqat shu kundalik esladi.",
  ),
  humble: g(
    'A small crowd came to say goodbye. Quiet, honest, enough.',
    'Попрощаться пришли немногие. Тихо, честно, достаточно.',
    "Xayrlashishga oz odam keldi. Sokin, halol, yetarli.",
  ),
  beloved: g(
    'The family kept the diary on the shelf, and the grandchildren read it aloud.',
    'Семья хранила дневник на полке, а внуки читали его вслух.',
    "Oila kundalikni tokchada saqladi, nevaralar uni ovoz chiqarib o'qishdi.",
  ),
  notorious: g(
    'The newspapers wrote about {name} for a week. Not one of them kindly.',
    'Газеты писали о {name} целую неделю. Ни одна — по-доброму.',
    "Gazetalar bir hafta {name} haqida yozdi. Birortasi ham yaxshi gap yozmadi.",
  ),
  wealthy: g(
    'The fortune was divided among the heirs within a month.',
    'Состояние поделили между наследниками за месяц.',
    "Boylik bir oy ichida merosxo'rlar o'rtasida bo'lindi.",
  ),
  legendary: g(
    'They named a street after {name}. People still argue about this life.',
    'В честь {name} назвали улицу. Об этой жизни спорят до сих пор.',
    "{name} sharafiga ko'chaga nom berildi. Bu hayot haqida hali ham bahslashishadi.",
  ),
};

export const PATH_EPILOGUE: Record<PathId, GL> = {
  doctor: g('Patients remembered warm hands and a tired smile.', 'Пациенты помнили тёплые руки и усталую улыбку.', "Bemorlar iliq qo'llar va charchagan tabassumni eslashdi."),
  lawyer: g('Every argument was won except the last one.', 'Все споры были выиграны, кроме последнего.', "Oxirgisidan boshqa barcha bahslarda g'alaba qozonildi."),
  programmer: g('The code still runs somewhere on a server nobody visits.', 'Код до сих пор работает где-то на сервере, куда никто не заходит.', "Kod hali ham kimdir kirmaydigan serverda ishlab turibdi."),
  scientist: g('The notebooks were full of questions, and a few answers.', 'Тетради были полны вопросов и нескольких ответов.', "Daftarlar savollarga va bir nechta javoblarga to'la edi."),
  teacher: g('Hundreds of former students carried something of this teacher with them.', 'Сотни бывших учеников унесли с собой частичку этого учителя.', "Yuzlab sobiq o'quvchilar bu ustozdan bir parchani o'zlari bilan olib ketishdi."),
  artist: g('The paintings were worth more after death, as always.', 'Картины подорожали после смерти, как это всегда бывает.', "Rasmlar o'limdan keyin qimmatlashdi, har doimgidek."),
  musician: g('Somewhere, a song still plays on an old radio.', 'Где-то на старом радио всё ещё звучит та самая песня.', "Qayerdadir eski radioda o'sha qo'shiq hali ham yangraydi."),
  writer: g('The last book was left unfinished on the desk.', 'Последняя книга осталась недописанной на столе.', "Oxirgi kitob stol ustida tugallanmay qoldi."),
  actor: g('The final role was the most honest one.', 'Последняя роль оказалась самой честной.', "Oxirgi rol eng samimiysi bo'ldi."),
  athlete: g('The medals gathered dust, the memories did not.', 'Медали покрылись пылью, воспоминания — нет.', "Medallar chang bosdi, xotiralar esa yo'q."),
  soldier: g('A folded flag and a box of letters stayed behind.', 'Остались сложенный флаг и коробка писем.', "Buklangan bayroq va bir quti xatlar qoldi."),
  police: g('The badge went into a drawer with a hundred stories.', 'Значок лёг в ящик вместе с сотней историй.', "Nishon yuzlab hikoyalar bilan birga tortmaga tushdi."),
  business: g('The company kept the name on the door.', 'Компания оставила имя на двери.', "Kompaniya eshikdagi ismni saqlab qoldi."),
  politician: g('The speeches were quoted, the promises forgotten.', 'Речи цитировали, обещания забыли.', "Nutqlar iqtibos qilindi, va'dalar esa unutildi."),
  chef: g('The family still cooks the recipes from the stained notebook.', 'Семья до сих пор готовит по рецептам из заляпанной тетради.', "Oila hali ham dog' bosgan daftardagi retseptlar bo'yicha ovqat pishiradi."),
  farmer: g('The trees planted years ago still give fruit.', 'Деревья, посаженные много лет назад, до сих пор плодоносят.', "Yillar oldin ekilgan daraxtlar hali ham meva beradi."),
  worker: g('The hands were rough, the heart was not.', 'Руки были грубыми, сердце — нет.', "Qo'llar dag'al edi, yurak esa yo'q."),
  thief: g('Some locks in this city still remember those fingers.', 'Некоторые замки этого города до сих пор помнят эти пальцы.', "Bu shahardagi ba'zi qulflar hali ham o'sha barmoqlarni eslaydi."),
  mafia: g('Half the city was relieved. The other half was afraid.', 'Полгорода вздохнуло с облегчением. Другая половина испугалась.', "Shaharning yarmi yengil nafas oldi. Qolgan yarmi qo'rqib ketdi."),
  homeless: g('The streets were home, and the stars were the ceiling.', 'Улицы были домом, а звёзды — потолком.', "Ko'chalar uy, yulduzlar esa shift edi."),
};

export interface SpecialEnding {
  id: string;
  title: GL;
  text: GL;
  check: (s: LifeState) => boolean;
}

const sp = (id: string, title: GL, text: GL, check: (s: LifeState) => boolean): SpecialEnding => ({ id, title, text, check });

export const SPECIAL_ENDINGS: SpecialEnding[] = [
  sp('special.short_life', g('A short story', 'Короткая история', 'Qisqa hikoya'), g('The diary ends before it really began.', 'Дневник закончился, едва начавшись.', 'Kundalik boshlanar-boshlanmas tugadi.'), (s) => (s.death?.age ?? 99) < 16),
  sp('special.centenarian', g('A full century', 'Целый век', "To'liq bir asr"), g('One hundred years, every page filled.', 'Сто лет, исписана каждая страница.', "Yuz yil, har bir sahifa to'ldirilgan."), (s) => s.age >= 100),
  sp('special.lifer', g('Life behind bars', 'Жизнь за решёткой', 'Panjara ortidagi hayot'), g('More than twenty years of life were spent in a cell.', 'Больше двадцати лет жизни прошли в камере.', "Hayotning yigirma yildan ortig'i kamerada o'tdi."), (s) => s.prison.totalMonths >= 240),
  sp('special.saint', g('Almost a saint', 'Почти святой', 'Deyarli avliyo', 'Почти святая'), g('Not one dark stain on the conscience.', 'Ни одного тёмного пятна на совести.', "Vijdonda birorta ham qora dog' yo'q."), (s) => s.stats.morality >= 95),
  sp('special.heartbreaker', g('Heartbreaker', 'Сердцеед', 'Yurak o\'g\'risi', 'Сердцеедка'), g('Ten or more loves, and every one of them remembered differently.', 'Десять и больше романов, и каждый помнится по-своему.', "O'ntadan ortiq muhabbat, har biri o'zgacha esda qolgan."), (s) => s.rel.lovers >= 10),
  sp('special.big_family', g('A big family', 'Большая семья', 'Katta oila'), g('Five children and a table that was never empty.', 'Пятеро детей и стол, который никогда не пустовал.', "Besh farzand va hech qachon bo'sh qolmagan dasturxon."), (s) => s.rel.children.length >= 5),
  sp('special.self_made', g('From nothing', 'Из ничего', "Yo'qdan bor qilgan"), g('Born poor, died a millionaire.', 'Родился бедным, умер миллионером.', "Kambag'al tug'ilib, millioner bo'lib o'ldi.", 'Родилась бедной, умерла миллионершей.'), (s) => !!s.flags.poor_family && s.money >= 1_000_000),
  sp('special.fugitive', g('Never caught', 'Так и не поймали', 'Hech qachon tutilmadi'), g('Died free, with a new name and an old secret.', 'Умер на свободе, с новым именем и старой тайной.', "Yangi ism va eski sir bilan ozodlikda vafot etdi.", 'Умерла на свободе, с новым именем и старой тайной.'), (s) => !!s.flags.fugitive && s.death?.cause !== 'in_prison'),
  sp('special.president', g('Head of state', 'Глава государства', 'Davlat rahbari'), g('Once, the whole country listened.', 'Когда-то его слушала вся страна.', "Bir paytlar butun mamlakat uni tinglardi.", 'Когда-то её слушала вся страна.'), (s) => !!s.flags.president),
  sp('special.lonely_rich', g('Rich and alone', 'Богатство и одиночество', 'Boy va yolg\'iz'), g('A million in the bank and nobody at the funeral.', 'Миллион на счету и никого на похоронах.', "Hisobda million, dafn marosimida esa hech kim yo'q."), (s) => s.money >= 1_000_000 && !s.rel.partner && s.rel.children.length === 0),
  sp('special.prison_to_power', g('From prison to power', 'Из тюрьмы во власть', 'Qamoqdan hokimiyatga'), g('A former convict who ended up running things.', 'Бывший заключённый, который в итоге стал у руля.', "Oxir-oqibat boshqaruvga kelgan sobiq mahbus.", 'Бывшая заключённая, которая в итоге стала у руля.'), (s) => !!s.flags.ex_con && (s.career === 'politician' || s.lastCareer === 'politician')),
  sp('special.true_love', g('One love for life', 'Одна любовь на всю жизнь', 'Bir umrlik muhabbat'), g('Married once, and never regretted it.', 'Один брак и ни одного сожаления.', "Bir marta turmush qurdi va hech qachon afsuslanmadi."), (s) => s.rel.marriages === 1 && s.rel.married && s.rel.exes === 0 && s.age >= 60),
];

for (const [k, v] of Object.entries(LEGACY_ADJ)) v.k = `legacy.${k}`;
for (const [k, v] of Object.entries(CAUSE_TEXT)) v.k = `cause.${k}`;
for (const [k, v] of Object.entries(LEGACY_EPILOGUE)) v.k = `epi.legacy.${k}`;
for (const [k, v] of Object.entries(PATH_EPILOGUE)) v.k = `epi.path.${k}`;
for (const e of SPECIAL_ENDINGS) {
  e.title.k = `${e.id}.title`;
  e.text.k = `${e.id}.text`;
}
