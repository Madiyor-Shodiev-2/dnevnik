import json, os
L = {}
L['en'] = dict(
 name="Diary: A Life in Choices",
 subtitle="Live from 0 to 100",
 promo="One life, month by month. Love, career, crime, prison, old age. 1,212 endings. What will your diary say?",
 keywords="life simulator,choices,story,text game,life sim,decisions,endings,narrative,rpg,interactive",
 short="Live a whole life from 0 to 100. Every choice is written in your diary.",
 desc="""You are born. The diary opens. Every page is a month of your life, and every choice stays written forever.

DIARY is a life simulator told through the pages of a personal diary. Grow up, fall in love, choose a career, break the law or keep your hands clean, raise children, grow old, and see how your story ends.

• A whole life, month by month, from your first word to your last page
• 1,212 endings: 20 life paths × 10 fates × 6 legacies, plus 12 rare special endings
• Choose where you are born: USA, Russia, Uzbekistan, Turkey, Germany, Brazil, Spain or France, each with its own names, money, exams, holidays and army
• Love and heartbreak, marriage, children and grandchildren
• Careers: doctor, lawyer, programmer, teacher, artist, athlete, politician, even president
• Crime and prison: steal, get caught, survive behind bars, escape or start over
• A realistic inventory: two hands, and every pocket, jacket, belt and bag adds space. Prison takes it all away
• No event repeats in one life, so every life is different
• 41 achievements and a book of every ending you have discovered
• 8 languages: English, Русский, O'zbekcha, Español, Português, Deutsch, Türkçe, Français

One payment. No ads, no in-app purchases, no account. The game works fully offline and collects no data.

Made with the help of Claude, an AI by Anthropic.

Mature themes: alcohol, drugs, violence, crime and adult relationships (never explicit).""")
L['ru'] = dict(
 name="Дневник: жизнь из выборов",
 subtitle="Проживи жизнь от 0 до 100",
 promo="Одна жизнь, месяц за месяцем. Любовь, карьера, преступления, тюрьма, старость. 1212 концовок. Что напишет ваш дневник?",
 keywords="симулятор жизни,выбор,битлайф,история,текстовая игра,решения,концовки,сюжет,рпг,судьба",
 short="Проживи целую жизнь от 0 до 100 лет. Каждый выбор остаётся в дневнике.",
 desc="""Вы родились. Дневник открыт. Каждая страница — месяц жизни, и каждый выбор остаётся записанным навсегда.

ДНЕВНИК — симулятор жизни, рассказанный страницами личного дневника. Взрослейте, влюбляйтесь, выбирайте профессию, нарушайте закон или живите честно, растите детей, стареете — и узнайте, чем закончится ваша история.

• Целая жизнь, месяц за месяцем: от первого слова до последней страницы
• 1212 концовок: 20 жизненных путей × 10 судеб × 6 наследий и 12 редких особых финалов
• Выберите страну рождения: США, Россия, Узбекистан, Турция, Германия, Бразилия, Испания или Франция — свои имена, деньги, экзамены, праздники и армия
• Любовь и расставания, свадьба, дети и внуки
• Профессии: врач, юрист, программист, учитель, художник, спортсмен, политик и даже президент
• Преступления и тюрьма: воруйте, попадайтесь, выживайте за решёткой, бегите или начинайте заново
• Реалистичный инвентарь: две руки, а каждый карман, куртка, ремень и сумка добавляют места. В тюрьме всё отберут
• События не повторяются в одной жизни — каждая жизнь своя
• 41 достижение и книга всех открытых концовок
• 8 языков: Русский, English, O'zbekcha, Español, Português, Deutsch, Türkçe, Français

Одна покупка. Без рекламы, без встроенных покупок, без аккаунта. Игра полностью работает офлайн и не собирает данные.

Создано с помощью Claude — ИИ от Anthropic.

Взрослые темы: алкоголь, наркотики, насилие, преступность и отношения (без откровенных сцен).""")
L['es'] = dict(
 name="Diario: una vida en decisiones",
 subtitle="Vive de los 0 a los 100 años",
 promo="Una vida, mes a mes. Amor, carrera, crimen, cárcel, vejez. 1.212 finales. ¿Qué dirá tu diario?",
 keywords="simulador de vida,decisiones,historia,juego de texto,finales,narrativo,rpg,destino,vida",
 short="Vive una vida entera de 0 a 100 años. Cada decisión queda en tu diario.",
 desc="""Naces. Se abre el diario. Cada página es un mes de tu vida, y cada decisión queda escrita para siempre.

DIARIO es un simulador de vida contado a través de las páginas de un diario personal. Crece, enamórate, elige una profesión, rompe la ley o mantén las manos limpias, cría a tus hijos, envejece y descubre cómo termina tu historia.

• Una vida entera, mes a mes, desde tu primera palabra hasta la última página
• 1.212 finales: 20 caminos × 10 destinos × 6 legados, más 12 finales especiales raros
• Elige dónde naces: EE. UU., Rusia, Uzbekistán, Turquía, Alemania, Brasil, España o Francia, cada uno con sus nombres, su dinero, sus exámenes, sus fiestas y su ejército
• Amor y desamor, boda, hijos y nietos
• Profesiones: médico, abogado, programador, maestro, artista, deportista, político e incluso presidente
• Crimen y cárcel: roba, que te pillen, sobrevive entre rejas, fúgate o empieza de nuevo
• Un inventario realista: dos manos, y cada bolsillo, chaqueta, cinturón y bolsa suma espacio. En la cárcel te lo quitan todo
• Ningún suceso se repite en una misma vida: cada vida es distinta
• 41 logros y un libro con todos los finales descubiertos
• 8 idiomas: Español, English, Русский, O'zbekcha, Português, Deutsch, Türkçe, Français

Un solo pago. Sin anuncios, sin compras dentro de la app, sin cuenta. Funciona sin conexión y no recoge ningún dato.

Creado con la ayuda de Claude, una IA de Anthropic.

Temas para adultos: alcohol, drogas, violencia, crimen y relaciones (nunca explícitas).""")
L['pt'] = dict(
 name="Diário: uma vida em escolhas",
 subtitle="Viva dos 0 aos 100 anos",
 promo="Uma vida, mês a mês. Amor, carreira, crime, prisão, velhice. 1.212 finais. O que o seu diário vai contar?",
 keywords="simulador de vida,escolhas,história,jogo de texto,finais,narrativo,rpg,destino,vida",
 short="Viva uma vida inteira dos 0 aos 100 anos. Cada escolha fica no seu diário.",
 desc="""Você nasce. O diário se abre. Cada página é um mês da sua vida, e cada escolha fica escrita para sempre.

DIÁRIO é um simulador de vida contado pelas páginas de um diário pessoal. Cresça, se apaixone, escolha uma profissão, quebre a lei ou mantenha as mãos limpas, crie filhos, envelheça e descubra como sua história termina.

• Uma vida inteira, mês a mês, da primeira palavra à última página
• 1.212 finais: 20 caminhos × 10 destinos × 6 legados, mais 12 finais especiais raros
• Escolha onde nascer: EUA, Rússia, Uzbequistão, Turquia, Alemanha, Brasil, Espanha ou França, cada um com seus nomes, dinheiro, provas, festas e exército
• Amor e desilusão, casamento, filhos e netos
• Carreiras: médico, advogado, programador, professor, artista, atleta, político e até presidente
• Crime e prisão: roube, seja pego, sobreviva atrás das grades, fuja ou recomece
• Inventário realista: duas mãos, e cada bolso, jaqueta, cinto e bolsa dá mais espaço. Na prisão, levam tudo
• Nenhum evento se repete na mesma vida: cada vida é diferente
• 41 conquistas e um livro com todos os finais descobertos
• 8 idiomas: Português, English, Русский, O'zbekcha, Español, Deutsch, Türkçe, Français

Pagamento único. Sem anúncios, sem compras no app, sem conta. Funciona offline e não coleta nenhum dado.

Criado com a ajuda do Claude, uma IA da Anthropic.

Temas adultos: álcool, drogas, violência, crime e relacionamentos (nunca explícitos).""")
L['de'] = dict(
 name="Tagebuch: Ein Leben wählen",
 subtitle="Lebe von 0 bis 100",
 promo="Ein Leben, Monat für Monat. Liebe, Karriere, Verbrechen, Gefängnis, Alter. 1.212 Enden. Was wird in deinem Tagebuch stehen?",
 keywords="lebenssimulation,entscheidungen,geschichte,textspiel,enden,story,rpg,schicksal,leben",
 short="Lebe ein ganzes Leben von 0 bis 100. Jede Entscheidung steht im Tagebuch.",
 desc="""Du wirst geboren. Das Tagebuch öffnet sich. Jede Seite ist ein Monat deines Lebens, und jede Entscheidung bleibt für immer geschrieben.

TAGEBUCH ist eine Lebenssimulation, erzählt in den Seiten eines persönlichen Tagebuchs. Werde erwachsen, verliebe dich, wähle einen Beruf, brich das Gesetz oder bleib sauber, zieh Kinder groß, werde alt und finde heraus, wie deine Geschichte endet.

• Ein ganzes Leben, Monat für Monat, vom ersten Wort bis zur letzten Seite
• 1.212 Enden: 20 Lebenswege × 10 Schicksale × 6 Vermächtnisse, plus 12 seltene Spezial-Enden
• Wähle dein Geburtsland: USA, Russland, Usbekistan, Türkei, Deutschland, Brasilien, Spanien oder Frankreich, jedes mit eigenen Namen, Geld, Prüfungen, Festen und Armee
• Liebe und Herzschmerz, Hochzeit, Kinder und Enkel
• Berufe: Arzt, Anwalt, Programmierer, Lehrer, Künstler, Sportler, Politiker, sogar Präsident
• Verbrechen und Gefängnis: stehlen, erwischt werden, hinter Gittern überleben, ausbrechen oder neu anfangen
• Realistisches Inventar: zwei Hände, und jede Tasche, Jacke, jeder Gürtel und Rucksack schafft Platz. Im Gefängnis wird alles abgenommen
• Kein Ereignis wiederholt sich in einem Leben, jedes Leben ist anders
• 41 Erfolge und ein Buch aller entdeckten Enden
• 8 Sprachen: Deutsch, English, Русский, O'zbekcha, Español, Português, Türkçe, Français

Einmal zahlen. Keine Werbung, keine In-App-Käufe, kein Konto. Das Spiel läuft komplett offline und sammelt keine Daten.

Entstanden mit Hilfe von Claude, einer KI von Anthropic.

Erwachsene Themen: Alkohol, Drogen, Gewalt, Kriminalität und Beziehungen (nie explizit).""")
L['tr'] = dict(
 name="Günlük: Seçimlerle Bir Hayat",
 subtitle="0'dan 100'e bir hayat yaşa",
 promo="Tek bir hayat, ay ay. Aşk, kariyer, suç, cezaevi, yaşlılık. 1.212 son. Günlüğün ne yazacak?",
 keywords="hayat simülasyonu,seçimler,hikaye,metin oyunu,sonlar,rpg,kader,karar,yaşam",
 short="0'dan 100 yaşına bütün bir hayat yaşa. Her seçim günlüğüne yazılır.",
 desc="""Doğdun. Günlük açıldı. Her sayfa hayatının bir ayı, ve her seçim sonsuza dek yazılı kalıyor.

GÜNLÜK, kişisel bir günlüğün sayfalarıyla anlatılan bir hayat simülasyonu. Büyü, âşık ol, meslek seç, yasaları çiğne ya da ellerini temiz tut, çocuk büyüt, yaşlan ve hikâyenin nasıl bittiğini gör.

• Bütün bir hayat, ay ay: ilk kelimenden son sayfana kadar
• 1.212 son: 20 hayat yolu × 10 kader × 6 miras, artı 12 nadir özel son
• Nerede doğacağını seç: ABD, Rusya, Özbekistan, Türkiye, Almanya, Brezilya, İspanya ya da Fransa; her birinin kendi isimleri, parası, sınavları, bayramları ve askerliği var
• Aşk ve ayrılık, düğün, çocuklar ve torunlar
• Meslekler: doktor, avukat, programcı, öğretmen, sanatçı, sporcu, politikacı, hatta cumhurbaşkanı
• Suç ve cezaevi: çal, yakalan, parmaklıklar ardında hayatta kal, kaç ya da yeniden başla
• Gerçekçi envanter: iki el, ve her cep, ceket, kemer ve çanta yer açar. Cezaevinde hepsini alırlar
• Bir hayatta hiçbir olay tekrarlanmaz, her hayat farklıdır
• 41 başarım ve keşfettiğin bütün sonların kitabı
• 8 dil: Türkçe, English, Русский, O'zbekcha, Español, Português, Deutsch, Français

Tek ödeme. Reklam yok, uygulama içi satın alma yok, hesap yok. Oyun tamamen çevrimdışı çalışır ve hiçbir veri toplamaz.

Anthropic'in yapay zekâsı Claude'un yardımıyla yapıldı.

Yetişkin temalar: alkol, uyuşturucu, şiddet, suç ve ilişkiler (asla açık değil).""")
L['fr'] = dict(
 name="Journal : une vie de choix",
 subtitle="Vivez de 0 à 100 ans",
 promo="Une vie, mois après mois. Amour, carrière, crime, prison, vieillesse. 1 212 fins. Que dira votre journal ?",
 keywords="simulateur de vie,choix,histoire,jeu textuel,fins,narratif,rpg,destin,vie",
 short="Vivez toute une vie de 0 à 100 ans. Chaque choix s'écrit dans votre journal.",
 desc="""Vous naissez. Le journal s'ouvre. Chaque page est un mois de votre vie, et chaque choix reste écrit pour toujours.

JOURNAL est un simulateur de vie raconté à travers les pages d'un journal intime. Grandissez, tombez amoureux, choisissez un métier, enfreignez la loi ou gardez les mains propres, élevez vos enfants, vieillissez et découvrez comment finit votre histoire.

• Toute une vie, mois après mois, du premier mot à la dernière page
• 1 212 fins : 20 parcours × 10 destins × 6 héritages, plus 12 fins spéciales rares
• Choisissez où naître : États-Unis, Russie, Ouzbékistan, Turquie, Allemagne, Brésil, Espagne ou France, chacun avec ses prénoms, sa monnaie, ses examens, ses fêtes et son armée
• L'amour et les ruptures, le mariage, les enfants et petits-enfants
• Métiers : médecin, avocat, programmeur, enseignant, artiste, sportif, politicien, et même président
• Crime et prison : volez, faites-vous prendre, survivez derrière les barreaux, évadez-vous ou recommencez
• Un inventaire réaliste : deux mains, et chaque poche, veste, ceinture ou sac ajoute de la place. En prison, on vous prend tout
• Aucun événement ne se répète dans une même vie : chaque vie est différente
• 41 succès et un livre de toutes les fins découvertes
• 8 langues : Français, English, Русский, O'zbekcha, Español, Português, Deutsch, Türkçe

Un seul achat. Sans publicité, sans achats intégrés, sans compte. Le jeu fonctionne entièrement hors ligne et ne collecte aucune donnée.

Réalisé avec l'aide de Claude, une IA d'Anthropic.

Thèmes pour adultes : alcool, drogues, violence, crime et relations (jamais explicites).""")
L['uz'] = dict(
 name="Kundalik: tanlovlar hayoti",
 subtitle="0 dan 100 yoshgacha yasha",
 promo="Bir hayot, oyma-oy. Sevgi, kasb, jinoyat, qamoq, keksalik. 1212 ta yakun. Kundaligingiz nima deydi?",
 keywords="hayot simulyatori,tanlov,hikoya,matnli o'yin,yakunlar,rpg,taqdir",
 short="0 dan 100 yoshgacha butun bir hayotni yashang. Har bir tanlov kundalikda qoladi.",
 desc="""Siz tug'ildingiz. Kundalik ochildi. Har bir sahifa hayotingizning bir oyi, har bir tanlov esa abadiy yozilib qoladi.

KUNDALIK — shaxsiy kundalik sahifalari orqali hikoya qilinadigan hayot simulyatori. Ulg'aying, sevib qoling, kasb tanlang, qonunni buzing yoki halol yashang, farzand o'stiring, qariyang va hikoyangiz qanday tugashini ko'ring.

• Butun bir hayot, oyma-oy: birinchi so'zdan oxirgi sahifagacha
• 1212 ta yakun: 20 hayot yo'li × 10 taqdir × 6 meros va 12 ta noyob maxsus yakun
• Tug'ilgan mamlakatni tanlang: AQSh, Rossiya, O'zbekiston, Turkiya, Germaniya, Braziliya, Ispaniya yoki Fransiya — har birining o'z ismlari, puli, imtihonlari, bayramlari va armiyasi bor
• Sevgi va ayriliq, to'y, farzandlar va nevaralar
• Kasblar: shifokor, advokat, dasturchi, o'qituvchi, rassom, sportchi, siyosatchi va hatto prezident
• Jinoyat va qamoq: o'g'irlang, qo'lga tushing, panjara ortida omon qoling, qoching yoki qaytadan boshlang
• Haqiqiy inventar: ikki qo'l, har bir cho'ntak, kurtka, kamar va sumka joy qo'shadi. Qamoqda hammasini olib qo'yishadi
• Bir hayotda hech bir voqea takrorlanmaydi
• 41 ta yutuq va barcha ochilgan yakunlar kitobi
• 8 til: O'zbekcha, English, Русский, Español, Português, Deutsch, Türkçe, Français

Bir martalik to'lov. Reklama yo'q, ichki xaridlar yo'q, akkaunt yo'q. O'yin to'liq oflayn ishlaydi va hech qanday ma'lumot yig'maydi.

Anthropic kompaniyasining Claude sun'iy intellekti yordamida yaratilgan.

Kattalar uchun mavzular: alkogol, giyohvandlik, zo'ravonlik, jinoyat va munosabatlar (ochiq sahnalarsiz).""")

lim=dict(name=30,subtitle=30,promo=170,keywords=100,short=80,desc=4000)
bad=False
for l,d in L.items():
    for k,m in lim.items():
        n=len(d[k])
        if n>m: print('TOO LONG',l,k,n,m); bad=True
if bad: raise SystemExit(1)

# EAS Metadata (App Store) store.config.json
asc_loc={'en':'en-US','ru':'ru','es':'es-MX','pt':'pt-BR','de':'de-DE','tr':'tr','fr':'fr-FR'}
info={}
for l,loc in asc_loc.items():
    d=L[l]
    info[loc]=dict(title=d['name'],subtitle=d['subtitle'],promoText=d['promo'],description=d['desc'],keywords=[k.strip() for k in d['keywords'].split(',')],
                   privacyPolicyUrl="https://madiyor-shodiev-2.github.io/dnevnik/privacy.html",supportUrl="https://madiyor-shodiev-2.github.io/dnevnik/")
info['es-ES']=dict(info['es-MX'])
cfg={"configVersion":0,"apple":{"copyright":"2026 Dnevnik","info":info,
  "categories":["GAMES","GAMES_SIMULATION","GAMES_ROLE_PLAYING"],
  "release":{"automaticRelease":False}}}
json.dump(cfg,open('./store.config.json','w'),ensure_ascii=False,indent=2)

# Google Play: fastlane "supply" layout
gp={'en':'en-US','ru':'ru-RU','es':'es-419','pt':'pt-BR','de':'de-DE','tr':'tr-TR','fr':'fr-FR'}
for l,loc in gp.items():
    p=f'./store/google-play/{loc}'
    os.makedirs(p,exist_ok=True)
    d=L[l]
    open(p+'/title.txt','w').write(d['name']+'\n')
    open(p+'/short_description.txt','w').write(d['short']+'\n')
    open(p+'/full_description.txt','w').write(d['desc']+'\n')
# Human-readable copy of everything incl. Uzbek
names={'en':'English','ru':'Русский','uz':"O'zbekcha",'es':'Español','pt':'Português (Brasil)','de':'Deutsch','tr':'Türkçe','fr':'Français'}
out=['# Store listings (App Store + Google Play)\n','Generated by scripts in this folder; limits checked: name/title ≤30, subtitle ≤30, promo ≤170, keywords ≤100, short ≤80, description ≤4000.\n']
for l,d in L.items():
    out.append(f"\n## {names[l]}\n\n**Name / title:** {d['name']}  \n**Subtitle (App Store):** {d['subtitle']}  \n**Promotional text:** {d['promo']}  \n**Keywords (App Store):** {d['keywords']}  \n**Short description (Google Play):** {d['short']}\n\n**Description:**\n\n{d['desc']}\n")
open('./store/LISTINGS.md','w').write(''.join(out))
for l,d in L.items(): print(l, {k:len(d[k]) for k in lim})
