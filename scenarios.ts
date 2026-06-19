export interface Scenario {
  id: string;
  sport: 'football' | 'tennis' | 'swimming';
  tense: 'past' | 'future';
  armenianSentence: string;
  spanishWithBlank: string;
  spanishCorrect: string;
  options: string[];
  grammarTipAr: string;
  grammarTipEs: string;
  subjectAr: string;
  verbBaseEs: string; // infinitive, e.g., "marcar"
  scenarioTextAr: string; // narrative for the sports action
}

export const sportScenarios: Scenario[] = [
  // ==================== FOOTBALL ====================
  {
    id: 'fb-1',
    sport: 'football',
    tense: 'past',
    armenianSentence: 'Երեկ ես խփեցի խաղի հաղթական գոլը։',
    spanishWithBlank: 'Ayer yo ___ el gol de la victoria en el último minuto.',
    spanishCorrect: 'marqué',
    options: ['marqué', 'marcaré', 'marco'],
    subjectAr: 'Ես (Yo)',
    verbBaseEs: 'marcar (խփել, նշանակել գոլ)',
    grammarTipAr: '«marcar» բայը առաջին դեմքով (yo) անցյալ կատարյալ ժամանակում (Pretérito Indefinido) դառնում է «marqué» (-c-ն դառնում է -qu-՝ արտասանությունը պահպանելու համար):',
    grammarTipEs: 'En Pretérito Indefinido, la primera persona (yo) de "marcar" cambia de c a qu para mantener el sonido k: "yo marqué".',
    scenarioTextAr: 'Գո՛ռ, դու գտնվում ես տասնմեկմետրանոցի կետում: Ճիշտ պատասխանիր, որպեսզի հուժկու հարվածով գնդակն ուղարկես դարպասի վերին անկյունը և գոլ խփես:'
  },
  {
    id: 'fb-2',
    sport: 'football',
    tense: 'future',
    armenianSentence: 'Վաղը մեր թիմը կհաղթի այս դժվարին առաջնությունում։',
    spanishWithBlank: 'Mañana nuestro equipo ___ este difícil campeonato.',
    spanishCorrect: 'ganará',
    options: ['ganará', 'ganó', 'gana'],
    subjectAr: 'Մեր թիմը / Նա (Nuestro equipo / Él)',
    verbBaseEs: 'ganar (հաղթել)',
    grammarTipAr: 'Ապառնի ժամանակում (Futuro Simple) երրորդ դեմքի (él/ella-նույնն է ինչ nuestro equipo) վերջավորությունը -á է, որն ավելանում է բայի անորոշ ձևին՝ «ganar» + «á» = «ganará»:',
    grammarTipEs: 'En Futuro Simple, para la tercera persona singular (él/ella/equipo) agregamos la terminación "-á" directamente al infinitivo: "ganará".',
    scenarioTextAr: 'Դուք փոխանցում ստացաք տուգանային հրապարակի կենտրոնում: Ընտրիր ճիշտ ապառնի բայաձևը, որ շրջանցես պաշտպանին ու գրավես դարպասը:'
  },
  {
    id: 'fb-3',
    sport: 'football',
    tense: 'past',
    armenianSentence: 'Անցյալ շաբաթ նրանք շատ լավ խաղացին իսպանական թիմի դեմ։',
    spanishWithBlank: 'La semana pasada ellos ___ muy bien contra el equipo español.',
    spanishCorrect: 'jugaron',
    options: ['jugaron', 'jugarán', 'juegan'],
    subjectAr: 'Նրանք (Ellos)',
    verbBaseEs: 'jugar (խաղալ)',
    grammarTipAr: '«jugar» բայը անցյալ կատարյալ ժամանակում (Pretérito Indefinido) նրանք (ellos) դեմքով ստանում է «-aron» վերջավորությունը՝ «jugaron»:',
    grammarTipEs: 'Para "ellos" (tercera persona plural) en Pretérito Indefinido, los verbos de primera conjugación (-ar) terminan en "-aron": "jugaron".',
    scenarioTextAr: 'Մրցակիցը հակագրոհում է: Ճիշտ ընտրիր անցյալ ժամանակի բայաձևը, որպեսզի Գոռը սահանկումով խլի գնդակը և սկսի նոր հակագրոհ:'
  },
  {
    id: 'fb-4',
    sport: 'football',
    tense: 'future',
    armenianSentence: 'Հաջորդ կիրակի մենք կվազենք դեպի նոր մարզադաշտը։',
    spanishWithBlank: 'El próximo domingo nosotros ___ hacia el nuevo estadio.',
    spanishCorrect: 'correremos',
    options: ['correremos', 'corrimos', 'corremos'],
    subjectAr: 'Մենք (Nosotros)',
    verbBaseEs: 'correr (վազել)',
    grammarTipAr: 'Ապառնի ժամանակում (Futuro) «correr» բայի «nosotros» (մենք) դեմքի վերջավորությունն է «-emos»՝ «correr» + «emos» = «correremos»:',
    grammarTipEs: 'En Futuro Simple, añadimos la terminación "-emos" al infinitivo del verbo para la primera persona del plural (nosotros): "correremos".',
    scenarioTextAr: 'Անկյունային հարվածի խաղարկում: Ճիշտ ընտրիր ապառնի բայը, որպեսզի գլխով թռիչքի ժամանակ հասնես գնդակին և հարվածես դեպի ցանցը:'
  },
  {
    id: 'fb-5',
    sport: 'football',
    tense: 'past',
    armenianSentence: 'Անցյալ տարի դուք (հոգնակի) գնեցիք նոր ֆուտբոլային համազգեստ։',
    spanishWithBlank: 'El año pasado vosotros ___ un nuevo uniforme de fútbol.',
    spanishCorrect: 'comprasteis',
    options: ['comprasteis', 'compraréis', 'compráis'],
    subjectAr: 'Դուք (Vosotros)',
    verbBaseEs: 'comprar (գնել)',
    grammarTipAr: '«Vosotros» դեմքի համար անցյալ կատարյալ ժամանակում (Pretérito Indefinido) վերջավորությունն է «-asteis» (-ar բայերի համար)՝ «comprasteis»:',
    grammarTipEs: 'En el Pretérito Indefinido de los verbos en "-ar", la segunda persona del plural (vosotros) lleva la terminación "-asteis": "comprasteis".',
    scenarioTextAr: 'Գոռը ստանում է գեղեցիկ երկար փոխանցում: Ճիշտ դիր անցյալ բայը, որպեսզի կրծքով ընդունես գնդակը և շրջադարձ հարված հասցնես:'
  },
  {
    id: 'fb-6',
    sport: 'football',
    tense: 'future',
    armenianSentence: 'Շուտով դրանից հետո դու կդառնաս թիմի լավագույն ռմբարկուն։',
    spanishWithBlank: 'Pronto tú ___ el máximo goleador del equipo.',
    spanishCorrect: 'serás',
    options: ['serás', 'fuiste', 'eres'],
    subjectAr: 'Դու (Tú)',
    verbBaseEs: 'ser (լինել / դառնալ)',
    grammarTipAr: '«ser» անկանոն բայի ապառնի (Futuro) ժամանակի երկրորդ դեմքի (tú) ձևն է «serás» (դու կլինես/կդառնաս):',
    grammarTipEs: 'Para la segunda persona del singular (tú) en Futuro Simple, agregamos "-ás" directamente al infinitivo del verbo "ser": "tú serás".',
    scenarioTextAr: 'Սուլիչից առաջ վերջին տուգանային հարվածն է: Ճիշտ պատասխանիր, որպեսզի իրացնես այն պատնեշի վրայով ուղիղ իննյակը:'
  },

  // ==================== TENNIS ====================
  {
    id: 'tn-1',
    sport: 'tennis',
    tense: 'past',
    armenianSentence: 'Անցյալ կիրակի ես հաղթեցի իմ առաջին թենիսի մրցաշարը։',
    spanishWithBlank: 'El domingo pasado yo ___ mi primer torneo de tenis.',
    spanishCorrect: 'gané',
    options: ['gané', 'ganaré', 'gano'],
    subjectAr: 'Ես (Yo)',
    verbBaseEs: 'ganar (հաղթել)',
    grammarTipAr: '«ganar» բայի անցյալ կատարյալ ժամանակի (Pretérito Indefinido) առաջին դեմքը (yo) վերջանում է «-é» տառով՝ «gané»:',
    grammarTipEs: 'Para los verbos regulares terminados en "-ar", la primera persona (yo) en el Pretérito Indefinido se forma con "-é": "yo gané".',
    scenarioTextAr: 'Մրցակիցը շատ հուժկու սպասարկում կատարեց: Ճիշտ ընտրիր անցյալ բայը, որպեսզի ետ մղես գնդակը հենց կորտի անկյունը (ռեթերն):'
  },
  {
    id: 'tn-2',
    sport: 'tennis',
    tense: 'future',
    armenianSentence: 'Վաղը նա կհարվածի գնդակին ուժեղ սպասարկմամբ (սերվ)։',
    spanishWithBlank: 'Mañana él ___ la pelota con un servicio muy potente.',
    spanishCorrect: 'golpeará',
    options: ['golpeará', 'golpeó', 'golpea'],
    subjectAr: 'Նա (Él/Ella)',
    verbBaseEs: 'golpear (հարվածել)',
    grammarTipAr: 'Ապառնի ժամանակում «golpear» (հարվածել) բայի երրորդ դեմքի (él) ձևը կազմվում է բայի անփոփոխ հիմքին «-á» ավելացնելով՝ «golpeará»:',
    grammarTipEs: 'En Futuro Simple, para los verbos terminados en "-ar", "-er", "-ir", la conjugación para "él" agrega "-á" al infinitivo: "golpeará".',
    scenarioTextAr: 'Գնդակը վերևում է (smash հնարավորություն): Ճիշտ պատասխանիր, որ թենիսի ռակետով օդից մեկ հարվածով հաղթական միավոր ստանաս:'
  },
  {
    id: 'tn-3',
    sport: 'tennis',
    tense: 'past',
    armenianSentence: 'Մենք անցյալ խաղում տանուլ տվեցինք (կորցրինք) հնարավորությունը։',
    spanishWithBlank: 'Nosotros ___ la oportunidad en el último partido de dobles.',
    spanishCorrect: 'perdimos',
    options: ['perdimos', 'perderemos', 'perdemos'],
    subjectAr: 'Մենք (Nosotros)',
    verbBaseEs: 'perder (կորցնել, պարտվել)',
    grammarTipAr: '«perder» բայը երկրորդ խմբի (-er) է: Անցյալ կատարյալում (Pretérito) «nosotros» (մենք) դեմքով վերջավորությունն է «-imos»՝ «perdimos»:',
    grammarTipEs: 'Los verbos de la segunda conjugación (-er) en Pretérito Indefinido toman la desinencia "-imos" para la primera persona del plural: "perdimos".',
    scenarioTextAr: 'Լարված ռալի կորտի հետևի գծում: Ճիշտ կռահիր անցյալ ժամանակի բայաձևը, որպեսզի պաշտպանվելիս հրաշալի «լոբ» (բարձր հարված) կատարես հակառակորդի գլխից վերևով:'
  },
  {
    id: 'tn-4',
    sport: 'tennis',
    tense: 'future',
    armenianSentence: 'Հաջորդ տարի դուք (հոգնակի) կխաղաք պրոֆեսիոնալ կորտում։',
    spanishWithBlank: 'El próximo año vosotros ___ en la cancha profesional.',
    spanishCorrect: 'jugaréis',
    options: ['jugaréis', 'jugasteis', 'jugáis'],
    subjectAr: 'Դուք (Vosotros)',
    verbBaseEs: 'jugar (խաղալ)',
    grammarTipAr: '«jugar» բայի ապառնի ժամանակը (Futuro Simple) «vosotros» (դուք) դեմքով ստանում է «-éis» վերջավորությունը՝ «jugaréis»:',
    grammarTipEs: 'Todos los verbos regulares e irregulares añaden "-éis" al infinitivo para la forma "vosotros" en Futuro Simple: "jugaréis".',
    scenarioTextAr: 'Մրցակիցը մոտեցավ ցանցին: Ընտրիր ճիշտ ապառնի ձևը, որ անցնող հարվածով (passing shot) ուղարկես գնդակը նրա կողքով:'
  },
  {
    id: 'tn-5',
    sport: 'tennis',
    tense: 'past',
    armenianSentence: 'Երեկ նրանք փոխեցին իրենց հին թենիսի ռակետները։',
    spanishWithBlank: 'Ayer ellos ___ sus viejas raquetas de tenis.',
    spanishCorrect: 'cambiaron',
    options: ['cambiaron', 'cambiarán', 'cambian'],
    subjectAr: 'Նրանք (Ellos)',
    verbBaseEs: 'cambiar (փոխել)',
    grammarTipAr: '«cambiar» (-ar խումբ) բայը «ellos» (նրանք) դեմքով անցյալ կատարյալում ստանում է «-aron» վերջավորությունը՝ «cambiaron»:',
    grammarTipEs: 'En Pretérito Indefinido, los verbos de primera conjugación conjugados con "ellos" obtienen la terminación "-aron": "cambiaron".',
    scenarioTextAr: 'Գնդակը դիպավ ցանցի ծայրին ու դժվարությամբ թռավ քո կողմը: Ճիշտ ընտրիր բայը, որպեսզի արագ վազես և հասցնես գնդակին գետնին դիպչելուց առաջ:'
  },
  {
    id: 'tn-6',
    sport: 'tennis',
    tense: 'future',
    armenianSentence: 'Դու վաղը լավ կմարզվես, որպեսզի հաղթես Գավաթը։',
    spanishWithBlank: 'Tú ___ bien mañana para ganar la Copa.',
    spanishCorrect: 'entrenarás',
    options: ['entrenarás', 'entrenaste', 'entrenas'],
    subjectAr: 'Դու (Tú)',
    verbBaseEs: 'entrenar (մարզվել)',
    grammarTipAr: 'Ապառնի ժամանակում (Futuro Single) «tú» (դու) դեմքի վերջավորությունն է «-ás»՝ ավելանալով բայի անորոշ ձևին՝ «entrenar» + «ás» = «entrenarás»:',
    grammarTipEs: 'Para "tú" en el Futuro Simple se añade "-ás" directamente al infinitivo del verbo regular: "entrenarás".',
    scenarioTextAr: 'Մրցախաղի վերջին միավորն է: Ճիշտ պատասխանիր, որպեսզի կատարես անորսալի սպասարկում (Ace) և հռչակվես չեմպիոն:'
  },

  // ==================== SWIMMING ====================
  {
    id: 'sw-1',
    sport: 'swimming',
    tense: 'past',
    armenianSentence: 'Անցյալ շաբաթ ես լողացի հինգ հարյուր մետր լողավազանում։',
    spanishWithBlank: 'La semana pasada yo ___ quinientos metros en la piscina.',
    spanishCorrect: 'nadé',
    options: ['nadé', 'nadaré', 'nado'],
    subjectAr: 'Ես (Yo)',
    verbBaseEs: 'nadar (լողալ)',
    grammarTipAr: '«nadar» բայը անցյալ կատարյալ ժամանակում (Pretérito Indefinido) առաջին դեմքով (yo) դառնում է «nadé» («-ar»-ը փոխարինվում է «-é»-ով):',
    grammarTipEs: 'El verbo "nadar" es regular. En Pretérito Indefinido, sustituimos "-ar" con "-é" para la primera persona singular (yo): "nadé".',
    scenarioTextAr: 'Մեկնարկային ազդանշանն է: Ճիշտ ընտրիր անցյալ բայը, որպեսզի կատարես իդեալական ցատկ ջրի մեջ և անմիջապես ստանաս առավելություն:'
  },
  {
    id: 'sw-2',
    sport: 'swimming',
    tense: 'future',
    armenianSentence: 'Մարզիչը վաղը կպատրաստի լողի նոր ինտենսիվ ծրագիրը։',
    spanishWithBlank: 'El entrenador ___ el nuevo programa de natación intensiva mañana.',
    spanishCorrect: 'preparará',
    options: ['preparará', 'preparó', 'prepara'],
    subjectAr: 'Մարզիչը / Նա (El entrenador / Él)',
    verbBaseEs: 'preparar (պատրաստել)',
    grammarTipAr: 'Ապառնի ժամանակում (Futuro Simple) երրորդ դեմքին (él/ella-մարզիչը) ավելացվում է «-á» վերջավորությունը ուղղակի անորոշ ձևին՝ «preparar» + «á» = «preparará»:',
    grammarTipEs: 'En Futuro Simple, la tercera persona (él/ella) toma el infinitivo entero y se le añade "-á": "preparará".',
    scenarioTextAr: 'Դուք լողում եք կրոլ ոճով: Ճիշտ պատասխանիր, որպեսզի ուժեղացնես ձեռքերի թափը ու շրջանցես քեզ հետապնդող լողորդներին:'
  },
  {
    id: 'sw-3',
    sport: 'swimming',
    tense: 'past',
    armenianSentence: 'Դու երեկ ցատկեցիր լողավազանի ամենաբարձր տրամպլինից։',
    spanishWithBlank: 'Ayer tú ___ desde el trampolín más alto de la piscina.',
    spanishCorrect: 'saltaste',
    options: ['saltaste', 'saltarás', 'saltas'],
    subjectAr: 'Դու (Tú)',
    verbBaseEs: 'saltar (ցատկել)',
    grammarTipAr: '«saltar» բայը անցյալ կատարյալ ժամանակում (Pretérito Indefinido) երկրորդ դեմքով (tú) ստանում է «-aste» վերջավորությունը՝ «saltaste»:',
    grammarTipEs: 'En el Pretérito Indefinido de los verbos terminados en "-ar", la segunda persona (tú) tiene la desinencia "-aste": "saltaste".',
    scenarioTextAr: 'Շրջադարձի պահն է լողուղու վերջում: Ճիշտ կատարիր անցյալ ժամանակի ընտրությունը, որպեսզի Գոռը ոտքերով հրվի պատից և արագ սլանա հետ:'
  },
  {
    id: 'sw-4',
    sport: 'swimming',
    tense: 'future',
    armenianSentence: 'Լողորդները հաջորդ ամիս կմեկնեն Իսպանիա առաջնության համար։',
    spanishWithBlank: 'Los nadadores ___ a España el próximo mes para el campeonato.',
    spanishCorrect: 'viajarán',
    options: ['viajarán', 'viajaron', 'viajan'],
    subjectAr: 'Լողորդները / Նրանք (Los nadadores / Ellos)',
    verbBaseEs: 'viajar (ճամփորդել, մեկնել)',
    grammarTipAr: 'Ապառնի ժամանակում (Futuro) «ellos» դեմքի վերջավորությունն է «-án»՝ միանալով բայի անորոշ ձևին՝ «viajar» + «án» = «viajarán»:',
    grammarTipEs: 'En el Futuro Simple de indicativo, agregamos "-án" al infinitivo entero del verbo para la tercera del plural (ellos/ellas): "viajarán".',
    scenarioTextAr: 'Դելֆին (բատերֆլայ) ոճով լարված վերջնագիծ: Ճիշտ պատասխանիր, որպեսզի վերջին 25 մետրում բացես քո տուրբո-արագությունը:'
  },
  {
    id: 'sw-5',
    sport: 'swimming',
    tense: 'past',
    armenianSentence: 'Անցյալ տարի դուք (հոգնակի) սովորեցիք լողալու նոր ոճեր։',
    spanishWithBlank: 'El año pasado vosotros ___ nuevos estilos de natación.',
    spanishCorrect: 'aprendisteis',
    options: ['aprendisteis', 'aprenderéis', 'aprendéis'],
    subjectAr: 'Դուք (Vosotros)',
    verbBaseEs: 'aprender (սովորել)',
    grammarTipAr: '«aprender»-ը երկրորդ խմբի (-er) բայ է: Անցյալ կատարյալում (Pretérito) «vosotros» դեմքով այն ստանում է «-isteis» վերջավորությունը՝ «aprendisteis»:',
    grammarTipEs: 'En Pretérito Indefinido de los verbos finalizados en "-er" o "-ir", la forma de "vosotros" termina con "-isteis": "aprendisteis".',
    scenarioTextAr: 'Թիկնալողի կատաղի մրցապայքար: Ճիշտ ընտրիր անցյալ ժամանակի բայը, որպեսզի ավելի արագ ու համաչափ թիավարես ջրում:'
  },
  {
    id: 'sw-6',
    sport: 'swimming',
    tense: 'future',
    armenianSentence: 'Մենք շատ շուտով կստանանք (կնվաճենք) լողի ոսկե մեդալները։',
    spanishWithBlank: 'Nosotros ___ las medallas de oro de natación muy pronto.',
    spanishCorrect: 'ganaremos',
    options: ['ganaremos', 'ganamos', 'ganábamos'],
    subjectAr: 'Մենք (Nosotros)',
    verbBaseEs: 'ganar (նվաճել, հաղթել)',
    grammarTipAr: 'Ապառնի ժամանակում «ganar» բայի «nosotros» (մենք) դեմքի վերջավորությունն է «-emos»՝ «ganar» + «emos» = «ganaremos» (մենք կհաղթենք):',
    grammarTipEs: 'En Futuro Simple, añadimos la terminación "-emos" al infinitivo del verbo "ganar" para la primera persona de plural: "ganaremos".',
    scenarioTextAr: 'Վերջին վայրկյանները և ձեռքի հարվածը լողավազանի եզրին: Ճիշտ պատասխանիր, որ առաջինը հարվես պատին և ռեկորդ սահմանես:'
  }
];
