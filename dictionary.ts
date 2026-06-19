export interface VocabularyItem {
  word: string;
  translation: string;
  partOfSpeech: string;
}

export const sportsDictionary: Record<string, VocabularyItem> = {
  // Spanish to Armenian
  "ayer": { word: "Ayer", translation: "Երեկ", partOfSpeech: "Adverb" },
  "yo": { word: "Yo", translation: "Esp (Ես)", partOfSpeech: "Pronoun" },
  "un": { word: "Un", translation: "Մի", partOfSpeech: "Article" },
  "gol": { word: "Gol", translation: "Գոլ", partOfSpeech: "Noun" },
  "el": { word: "El", translation: "Արական որոշիչ հոդ", partOfSpeech: "Article" },
  "la": { word: "La", translation: "Իգական որոշիչ հոդ", partOfSpeech: "Article" },
  "de": { word: "De", translation: "-ի / -ից (նախդիր)", partOfSpeech: "Preposition" },
  "victoria": { word: "Victoria", translation: "Հաղթանակ", partOfSpeech: "Noun" },
  "en": { word: "En", translation: "Մեջ / վրա (նախդիր)", partOfSpeech: "Preposition" },
  "último": { word: "Último", translation: "Վերջին", partOfSpeech: "Adjective" },
  "minuto": { word: "Minuto", translation: "Րոպե", partOfSpeech: "Noun" },
  
  "mañana": { word: "Mañana", translation: "Վաղը", partOfSpeech: "Adverb/Noun" },
  "nuestro": { word: "Nuestro", translation: "Մեր", partOfSpeech: "Pronoun" },
  "equipo": { word: "Equipo", translation: "Թիմ / Համազգեստ", partOfSpeech: "Noun" },
  "este": { word: "Este", translation: "Այս", partOfSpeech: "Pronoun" },
  "difícil": { word: "Difícil", translation: "Դժվարին / Բարդ", partOfSpeech: "Adjective" },
  "campeonato": { word: "Campeonato", translation: "Առաջնություն", partOfSpeech: "Noun" },
  
  "semana": { word: "Semana", translation: "Շաբաթ", partOfSpeech: "Noun" },
  "pasada": { word: "Pasada", translation: "Անցած", partOfSpeech: "Adjective" },
  "ellos": { word: "Ellos", translation: "Նրանք", partOfSpeech: "Pronoun" },
  "muy": { word: "Muy", translation: "Շատ", partOfSpeech: "Adverb" },
  "bien": { word: "Bien", translation: "Լավ", partOfSpeech: "Adverb" },
  "contra": { word: "Contra", translation: "Դեմ", partOfSpeech: "Preposition" },
  "español": { word: "Español", translation: "Իսպանական / Իսպաներեն", partOfSpeech: "Adjective" },
  
  "próximo": { word: "Próximo", translation: "Հաջորդ / Մյուս", partOfSpeech: "Adjective" },
  "domingo": { word: "Domingo", translation: "Կիրակի", partOfSpeech: "Noun" },
  "nosotros": { word: "Nosotros", translation: "Մենք", partOfSpeech: "Pronoun" },
  "hacia": { word: "Hacia", translation: "Դեպի", partOfSpeech: "Preposition" },
  "nuevo": { word: "Nuevo", translation: "Նոր", partOfSpeech: "Adjective" },
  "estadio": { word: "Estadio", translation: "Մարզադաշտ", partOfSpeech: "Noun" },
  
  "año": { word: "Año", translation: "Տարի", partOfSpeech: "Noun" },
  "vosotros": { word: "Vosotros", translation: "Դուք (հոգնակի, Իսպանիայում)", partOfSpeech: "Pronoun" },
  "uniforme": { word: "Uniforme", translation: "Համազգեստ / Մարզահագուստ", partOfSpeech: "Noun" },
  
  "pronto": { word: "Pronto", translation: "Շուտով", partOfSpeech: "Adverb" },
  "tú": { word: "Tú", translation: "Դու", partOfSpeech: "Pronoun" },
  "máximo": { word: "Máximo", translation: "Առավելագույն", partOfSpeech: "Adjective" },
  "goleador": { word: "Goleador", translation: "Ռմբարկու", partOfSpeech: "Noun" },
  
  "primer": { word: "Primer", translation: "Առաջին", partOfSpeech: "Adjective" },
  "torneo": { word: "Torneo", translation: "Մրցաշար", partOfSpeech: "Noun" },
  "tenis": { word: "Tenis", translation: "Թենիս", partOfSpeech: "Noun" },
  
  "pelota": { word: "Pelota", translation: "Գնդակ", partOfSpeech: "Noun" },
  "con": { word: "Con", translation: "Հետ / -ով (նախդիր)", partOfSpeech: "Preposition" },
  "servicio": { word: "Servicio", translation: "Սպասարկում (սերվ)", partOfSpeech: "Noun" },
  "potente": { word: "Potente", translation: "Հզոր / Ուժեղ", partOfSpeech: "Adjective" },
  
  "oportunidad": { word: "Oportunidad", translation: "Հնարավորություն", partOfSpeech: "Noun" },
  "partido": { word: "Partido", translation: "Խաղ / Մրցախաղ", partOfSpeech: "Noun" },
  "dobles": { word: "Dobles", translation: "Զուգախաղ (թենիսում)", partOfSpeech: "Noun" },
  
  "cancha": { word: "Cancha", translation: "Կորտ / Խաղադաշտ", partOfSpeech: "Noun" },
  "profesional": { word: "Profesional", translation: "Պրոֆեսիոնալ", partOfSpeech: "Adjective" },
  
  "viejas": { word: "Viejas", translation: "Հին (իգական, հոգնակի)", partOfSpeech: "Adjective" },
  "raquetas": { word: "Raquetas", translation: "Ռակետներ", partOfSpeech: "Noun" },
  
  "para": { word: "Para", translation: "Համար", partOfSpeech: "Preposition" },
  "ganar": { word: "Ganar", translation: "Հաղթել / Նվաճել", partOfSpeech: "Verb" },
  "copa": { word: "Copa", translation: "Գավաթ", partOfSpeech: "Noun" },
  
  "piscina": { word: "Piscina", translation: "Լողավազան", partOfSpeech: "Noun" },
  "entrenador": { word: "Entrenador", translation: "Մարզիչ", partOfSpeech: "Noun" },
  "programa": { word: "Programa", translation: "Ծրագիր", partOfSpeech: "Noun" },
  "natación": { word: "Natación", translation: "Լող / Լողալ", partOfSpeech: "Noun" },
  "intensiva": { word: "Intensiva", translation: "Ինտենսիվ", partOfSpeech: "Adjective" },
  
  "trampolín": { word: "Trampolín", translation: "Տրամպլին / Ցատկահարթակ", partOfSpeech: "Noun" },
  "más": { word: "Más", translation: "Ավելի", partOfSpeech: "Adverb" },
  "alto": { word: "Alto", translation: "Բարձր", partOfSpeech: "Adjective" },
  
  "nadadores": { word: "Nadadores", translation: "Լողորդներ", partOfSpeech: "Noun" },
  "mes": { word: "Mes", translation: "Ամիս", partOfSpeech: "Noun" },
  
  "estilos": { word: "Estilos", translation: "Ոճեր", partOfSpeech: "Noun" },
  "medallas": { word: "Medallas", translation: "Մեդալներ", partOfSpeech: "Noun" },
  "oro": { word: "Oro", translation: "Ոսկի", partOfSpeech: "Noun" },
};

export function lookupWord(word: string): VocabularyItem | null {
  const cleanWord = word.toLowerCase().replace(/[.,:;!?()]/g, "").trim();
  return sportsDictionary[cleanWord] || null;
}
