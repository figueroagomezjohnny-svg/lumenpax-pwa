import { unstable_cache } from 'next/cache';

export type LiturgicalColor = 'green' | 'purple' | 'red' | 'white' | 'rose';

export interface LiturgicalColorData {
  key: LiturgicalColor;
  name: Record<string, string>;
  latinName: string;
  theologicalMeaning: Record<string, string>;
  spiritualAdvice: Record<string, string>;
  hex: string;
  rgbBase: string;
  haloRgba: string;
  haloClass: string;
  borderClass: string;
  textClass: string;
  bgClass: string;
}

export interface DailyLiturgy {
  date: string;
  formattedDate: string;
  weekdayName: string;
  season: string;
  seasonName: string;
  seasonWeek?: number;
  celebrationTitle: string;
  celebrationRank?: string;
  cycle?: string;
  color: LiturgicalColor;
  rawColor: string;
  hex: string;
  rgbBase: string;
  haloRgba: string;
  haloClass: string;
  borderClass: string;
  textClass: string;
  bgClass: string;
  colorName: Record<string, string>;
  latinColorName: string;
  theologicalMeaning: Record<string, string>;
  spiritualAdvice: Record<string, string>;
  optionalCelebrationTitle?: string;
}

export const LITURGICAL_COLORS: Record<LiturgicalColor, LiturgicalColorData> = {
  green: {
    key: 'green',
    latinName: 'Viridis',
    name: {
      es: 'Verde (Tiempo Ordinario)',
      en: 'Green (Ordinary Time)',
      pt: 'Verde (Tempo Comum)',
      it: 'Verde (Tempo Ordinario)',
      fr: 'Vert (Temps Ordinaire)',
      pl: 'Zielony (Okres Zwykły)',
      la: 'Viridis (Tempus per Annum)'
    },
    theologicalMeaning: {
      es: 'El verde es el color litúrgico de la esperanza, el crecimiento interior y la perseverancia en el seguimiento a Cristo. La Iglesia lo viste durante las semanas del Tiempo Ordinario, acompañando la fecundidad de la fe en la vida diaria.',
      en: 'Green is the liturgical color of hope, spiritual growth, and perseverance in following Christ. The Church wears it during Ordinary Time, nurturing faith in everyday life.',
      pt: 'O verde é a cor da esperança, do crescimento espiritual e da perseverança no seguimento de Cristo durante o Tempo Comum.',
      it: 'Il verde è il colore liturgico della speranza, della crescita interiore e della perseveranza nel seguire Cristo durante il Tempo Ordinario.',
      fr: 'Le vert est la couleur de l\'espérance, de la croissance spirituelle et de la fidélité quotidienne pendant le Temps Ordinaire.',
      pl: 'Zieleń jest kolorem nadziei, duchowego wzrostu i wytrwałości w naśladowaniu Chrystusa w Okresie Zwykłym.',
      la: 'Color spei et vitae christianae in Tempore per Annum.'
    },
    spiritualAdvice: {
      es: 'Ofrece hoy tu jornada cotidiana con alegría y paciencia, dejando que la gracia de Dios santifique cada una de tus acciones.',
      en: 'Offer your daily routine with joy and patience, allowing God\'s grace to sanctify every small task.',
      pt: 'Ofereça o seu dia com alegria e paciência, permitindo que a graça de Deus santifique cada ação.',
      it: 'Offri la tua giornata quotidiana con gioia e pazienza, lasciando che la grazia santifichi ogni opera.',
      fr: 'Offrez votre journée avec joie et patience, laissant la grâce divine sanctifier chaque instant.',
      pl: 'Ofiaruj dzisiejszy dzień z radością i cierpliwością, uświęcając codzienne obowiązki.',
      la: 'Omnia opera tua Domino hodie humiliter offer.'
    },
    hex: '#1D5A3A',
    rgbBase: '29, 90, 58',
    haloRgba: 'rgba(29, 90, 58, 0.35)',
    haloClass: 'from-[#1D5A3A]/25 to-transparent',
    borderClass: 'border-[#1D5A3A]/40',
    textClass: 'text-[#1D5A3A] dark:text-[#34D399]',
    bgClass: 'bg-[#1D5A3A]'
  },
  purple: {
    key: 'purple',
    latinName: 'Violaceus',
    name: {
      es: 'Morado (Adviento y Cuaresma)',
      en: 'Purple (Advent & Lent)',
      pt: 'Roxo (Advento e Quaresma)',
      it: 'Viola (Avvento e Quaresima)',
      fr: 'Violet (Avent et Carême)',
      pl: 'Fioletowy (Adwent i Wielki Post)',
      la: 'Violaceus (Adventus et Quadragesima)'
    },
    theologicalMeaning: {
      es: 'El morado simboliza la penitencia, el recogimiento interior, la humildad y la conversión sincera. Se viste durante el Adviento (espera vigilante del Salvador) y la Cuaresma (camino de purificación hacia la Pascua).',
      en: 'Purple signifies penance, watchful waiting, humility, and heartfelt conversion. It marks the holy seasons of Advent and Lent.',
      pt: 'O roxo simboliza a penitência, o recolhimento, a humildade e a conversão do coração no Advento e na Quaresma.',
      it: 'Il viola simboleggia la penitenza, il raccoglimento, l\'umiltà e la conversione sincera in Avvento e Quaresima.',
      fr: 'Le violet symbolise la pénitence, le recueillement intérieur, l\'humilité et la conversion spirituelle en Avent et Carême.',
      pl: 'Fiolet symbolizuje pokutę, skupienie, pokorę i szczere nawrócenie w Adwencie i Wielkim Poście.',
      la: 'Color paenitentiae, humilitatis et conversionis cordis.'
    },
    spiritualAdvice: {
      es: 'Dedica hoy unos momentos de silencio y oración para abrir tu corazón a la infinita misericordia del Señor.',
      en: 'Spend a moment in quiet prayer and reflection, welcoming God\'s infinite mercy.',
      pt: 'Dedique momentos de silêncio e oração para acolher a misericórdia do Senhor.',
      it: 'Dedica oggi del tempo al silenzio e alla preghiera per accogliere la misericordia divina.',
      fr: 'Prenez un moment de silence et de prière pour accueillir la miséricorde du Seigneur.',
      pl: 'Poświęć dziś chwilę na cichą modlitwę i otwórz serce na Boże miłosierdzie.',
      la: 'In silentio et oratione cor tuum Domino aperi.'
    },
    hex: '#582A6E',
    rgbBase: '88, 42, 110',
    haloRgba: 'rgba(88, 42, 110, 0.35)',
    haloClass: 'from-[#582A6E]/25 to-transparent',
    borderClass: 'border-[#582A6E]/40',
    textClass: 'text-[#582A6E] dark:text-[#C084FC]',
    bgClass: 'bg-[#582A6E]'
  },
  red: {
    key: 'red',
    latinName: 'Ruber',
    name: {
      es: 'Rojo (Pasión, Pentecostés y Mártires)',
      en: 'Red (Passion, Pentecost & Martyrs)',
      pt: 'Vermelho (Paixão, Pentecostes e Mártires)',
      it: 'Rosso (Passione, Pentecoste e Martiri)',
      fr: 'Rouge (Passion, Pentecôte et Martyrs)',
      pl: 'Czerwony (Męka Pańska, Zesłanie Ducha Św. i Męczennicy)',
      la: 'Ruber (Passio, Pentecoste et Martyres)'
    },
    theologicalMeaning: {
      es: 'El rojo evoca el fuego ardiente del Espíritu Santo, la Sangre redentora de Jesucristo en su Pasión y el supremo testimonio de los mártires que entregaron su vida por el Evangelio.',
      en: 'Red signifies the fire of the Holy Spirit, the sacrificial Blood of Christ in His Passion, and the courageous witness of holy martyrs.',
      pt: 'O vermelho evoca o fogo do Espírito Santo, o Sangue redentor de Cristo e o testemunho dos mártires.',
      it: 'Il rosso evoca il fuoco dello Spirito Santo, il Sangue redentore di Cristo e la testimonianza dei martiri.',
      fr: 'Le rouge évoque le feu de l\'Esprit Saint, le Sang rédempteur du Christ et le martyre des témoins de la foi.',
      pl: 'Czerwień symbolizuje ogień Ducha Świętego, krew Chrystusa i męczeńskie świadectwo wiary.',
      la: 'Color ignis Spiritus Sancti, Sanguinis Christi et testimonii martyrum.'
    },
    spiritualAdvice: {
      es: 'Pide hoy los dones del Espíritu Santo para dar testimonio valiente y lleno de caridad en tu familia y comunidad.',
      en: 'Ask the Holy Spirit for fortitude and charity to give joyful witness to your Catholic faith.',
      pt: 'Peça a força do Espírito Santo para testemunhar com coragem e amor a sua fé.',
      it: 'Chiedi allo Spirito Santo la grazia del coraggio e della carità per testimoniare la tua fede.',
      fr: 'Demandez à l\'Esprit Saint la force et la charité nécessaires pour témoigner de votre foi.',
      pl: 'Proś Ducha Świętego o męstwo i miłość w odważnym wyznawaniu wiary.',
      la: 'Veni Sancte Spiritus, reple corda fidelium tuorum.'
    },
    hex: '#8B1E1E',
    rgbBase: '139, 30, 30',
    haloRgba: 'rgba(139, 30, 30, 0.35)',
    haloClass: 'from-[#8B1E1E]/25 to-transparent',
    borderClass: 'border-[#8B1E1E]/40',
    textClass: 'text-[#8B1E1E] dark:text-[#F87171]',
    bgClass: 'bg-[#8B1E1E]'
  },
  white: {
    key: 'white',
    latinName: 'Albus / Aureus',
    name: {
      es: 'Blanco / Oro (Pascua, Navidad y Solemnidades)',
      en: 'White / Gold (Easter, Christmas & Solemnities)',
      pt: 'Branco / Dourado (Páscoa, Natal e Solenidades)',
      it: 'Bianco / Oro (Pasqua, Natale e Solennità)',
      fr: 'Blanc / Or (Pâques, Noël et Solennités)',
      pl: 'Biały / Złoty (Wielkanoc, Boże Narodzenie i Uroczystości)',
      la: 'Albus / Aureus (Pascha, Nativitas et Sollemnitates)'
    },
    theologicalMeaning: {
      es: 'El blanco y dorado simboliza la gloria de la Resurrección, la luz inmarcesible de Dios, la pureza virginal y el gozo de la victoria sobre el pecado. Se viste en Navidad, Pascua y fiestas de la Virgen María.',
      en: 'White and gold signifies the light of the Resurrection, celestial glory, virginal purity, and joyful triumph over sin. It is worn in Christmas, Easter, and Marian feasts.',
      pt: 'O branco e dourado simboliza a glória da Ressurreição, a pureza divina e a alegria da vitória sobre o pecado.',
      it: 'Il bianco e l\'oro simboleggiano la luce della Risurrezione, la purezza verginale e la vittoria di Cristo sulla morte.',
      fr: 'Le blanc et l\'or symbolisent la lumière de la Résurrection, la gloire divine et la pureté virginale.',
      pl: 'Biel i złoto to symbole chwały Zmartwychwstania, światłości Bożej, czystości i radości paschalnej.',
      la: 'Color luminis Resurrectionis, gloriae caelestis et laetitiae paschalis.'
    },
    spiritualAdvice: {
      es: 'Renueva tu alegría y dale gracias al Señor por el don de la salvación y la maternal intercesión de la Virgen María.',
      en: 'Renew your joy and offer thanksgiving to the Lord for the gift of redemption and Our Lady\'s intercession.',
      pt: 'Renove a sua alegria pascal e dê graças a Deus pela redenção e pela intercessão de Nossa Senhora.',
      it: 'Rinnova la tua gioia e ringrazia il Signore per la salvezza e l\'intercessione di Maria Santissima.',
      fr: 'Rendez grâce au Seigneur pour le don du salut et la protection maternelle de la Sainte Vierge.',
      pl: 'Dziękuj Panu za dar zbawienia i macierzyńską opiekę Matki Bożej.',
      la: 'Gratias agamus Domino Deo nostro in sancta laetitia.'
    },
    hex: '#D4AF37',
    rgbBase: '212, 175, 55',
    haloRgba: 'rgba(212, 175, 55, 0.35)',
    haloClass: 'from-[#D4AF37]/25 to-transparent',
    borderClass: 'border-[#D4AF37]/40',
    textClass: 'text-[#78540B] dark:text-[#D4AF37]',
    bgClass: 'bg-[#D4AF37]'
  },
  rose: {
    key: 'rose',
    latinName: 'Rosaceus',
    name: {
      es: 'Rosa (Gaudete y Laetare)',
      en: 'Rose (Gaudete & Laetare)',
      pt: 'Rosa (Gaudete e Laetare)',
      it: 'Rosa (Gaudete e Laetare)',
      fr: 'Rose (Gaudete et Laetare)',
      pl: 'Różowy (Gaudete i Laetare)',
      la: 'Rosaceus (Gaudete et Laetare)'
    },
    theologicalMeaning: {
      es: 'El rosa expresa una alegría mitigada y un respiro de gozo en medio de la penitencia. Se viste exclusivamente en el III Domingo de Adviento (Gaudete) y el IV Domingo de Cuaresma (Laetare), anunciando que la fiesta está cerca.',
      en: 'Rose expresses joyful anticipation within penitential seasons, reserved for Gaudete Sunday (Advent III) and Laetare Sunday (Lent IV).',
      pt: 'O rosa expressa alegria antecipada em meio à penitência, nos domingos Gaudete e Laetare.',
      it: 'Il rosa esprime la gioia anticipata durante i tempi penitenziali, nelle domeniche Gaudete e Laetare.',
      fr: 'Le rose exprime la joie anticipée au cœur du temps pénitentiel (dimanches Gaudete et Laetare).',
      pl: 'Róż wyraża radosne wytchnienie w pokucie w niedziele Gaudete i Laetare.',
      la: 'Color laetitiae anticipatae in temporibus paenitentialibus.'
    },
    spiritualAdvice: {
      es: 'Alégrate en el Señor, pues la luz de su salvación está muy cerca de nosotros.',
      en: 'Rejoice in the Lord always, for the light of His salvation is drawing near.',
      pt: 'Alegre-se no Senhor, pois a salvação está próxima.',
      it: 'Rallegrati nel Signore, perché la salvezza è vicina.',
      fr: 'Réjouissez-vous dans le Seigneur, car son salut est proche.',
      pl: 'Raduj się w Panu, albowiem Zbawiciel jest blisko.',
      la: 'Gaudete in Domino semper: iterum dico, gaudete.'
    },
    hex: '#9E4770',
    rgbBase: '158, 71, 112',
    haloRgba: 'rgba(158, 71, 112, 0.35)',
    haloClass: 'from-[#9E4770]/25 to-transparent',
    borderClass: 'border-[#9E4770]/40',
    textClass: 'text-[#9E4770] dark:text-[#F472B6]',
    bgClass: 'bg-[#9E4770]'
  }
};

const SEASONS_MAP: Record<string, Record<string, string>> = {
  ordinary: {
    es: 'Tiempo Ordinario',
    en: 'Ordinary Time',
    pt: 'Tempo Comum',
    it: 'Tempo Ordinario',
    fr: 'Temps Ordinaire',
    pl: 'Okres Zwykły',
    la: 'Tempus per Annum'
  },
  advent: {
    es: 'Adviento',
    en: 'Advent',
    pt: 'Advento',
    it: 'Avvento',
    fr: 'Avent',
    pl: 'Adwent',
    la: 'Tempus Adventus'
  },
  christmas: {
    es: 'Tiempo de Navidad',
    en: 'Christmas Season',
    pt: 'Tempo do Natal',
    it: 'Tempo di Natale',
    fr: 'Temps de Noël',
    pl: 'Okres Narodzenia Pańskiego',
    la: 'Tempus Nativitatis'
  },
  lent: {
    es: 'Cuaresma',
    en: 'Lent',
    pt: 'Quaresma',
    it: 'Quaresima',
    fr: 'Carême',
    pl: 'Wielki Post',
    la: 'Tempus Quadragesimae'
  },
  easter: {
    es: 'Tiempo Pascual',
    en: 'Easter Season',
    pt: 'Tempo Pascal',
    it: 'Tempo di Pasqua',
    fr: 'Temps Pascal',
    pl: 'Okres Wielkanocny',
    la: 'Tempus Paschale'
  }
};

const RANK_NAMES: Record<string, Record<string, string>> = {
  sunday: {
    es: 'Domingo',
    en: 'Sunday',
    pt: 'Domingo',
    it: 'Domenica',
    fr: 'Dimanche',
    pl: 'Niedziela',
    la: 'Dominica'
  },
  solemnity: {
    es: 'Solemnidad',
    en: 'Solemnity',
    pt: 'Solenidade',
    it: 'Solennità',
    fr: 'Solennité',
    pl: 'Uroczystość',
    la: 'Sollemnitas'
  },
  feast: {
    es: 'Fiesta',
    en: 'Feast',
    pt: 'Festa',
    it: 'Festa',
    fr: 'Fête',
    pl: 'Święto',
    la: 'Festum'
  },
  memorial: {
    es: 'Memoria Obligatoria',
    en: 'Memorial',
    pt: 'Memória Obrigatória',
    it: 'Memoria Obbligatoria',
    fr: 'Mémoire Obligatoire',
    pl: 'Wspomnienie Obowiązkowe',
    la: 'Memoria'
  },
  optional_memorial: {
    es: 'Memoria Libre',
    en: 'Optional Memorial',
    pt: 'Memória Facultativa',
    it: 'Memoria Facoltativa',
    fr: 'Mémoire Facultative',
    pl: 'Wspomnienie Dowolne',
    la: 'Memoria ad libitum'
  },
  weekday: {
    es: 'Feria',
    en: 'Weekday',
    pt: 'Féria',
    it: 'Feriale',
    fr: 'Férie',
    pl: 'Dzień powszedni',
    la: 'Feria'
  },
  commemoration: {
    es: 'Conmemoración',
    en: 'Commemoration',
    pt: 'Comemoração',
    it: 'Commemorazione',
    fr: 'Commémoration',
    pl: 'Wspomnienie',
    la: 'Commemoratio'
  },
  triduum: {
    es: 'Triduo Pascual',
    en: 'Easter Triduum',
    pt: 'Tríduo Pascal',
    it: 'Triduo Pasquale',
    fr: 'Triduum Pascal',
    pl: 'Triduum Paschalne',
    la: 'Triduum Paschale'
  }
};

export function hexToRgba(hex: string, opacity: number): string {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function normalizeLiturgyColor(raw?: string): LiturgicalColor {
  if (!raw) return 'green';
  const c = raw.toLowerCase().trim();
  if (c.includes('violet') || c.includes('purple') || c.includes('morado') || c.includes('roxo') || c.includes('viola') || c.includes('fiolet')) return 'purple';
  if (c.includes('red') || c.includes('rojo') || c.includes('vermelho') || c.includes('rosso') || c.includes('rouge') || c.includes('czerwon')) return 'red';
  if (c.includes('white') || c.includes('gold') || c.includes('blanco') || c.includes('dorado') || c.includes('branco') || c.includes('bianco') || c.includes('blanc') || c.includes('biały')) return 'white';
  if (c.includes('rose') || c.includes('pink') || c.includes('rosa') || c.includes('róż')) return 'rose';
  return 'green';
}

function formatLiturgicalDate(date: Date, locale: string): string {
  try {
    const formatted = new Intl.DateTimeFormat(locale || 'es', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  } catch {
    return date.toLocaleDateString();
  }
}

function getLiturgicalCycle(date: Date, locale: string = 'es'): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  // Nuevo ciclo en Adviento (finales de noviembre)
  let liturgicalYear = year;
  if (month === 12 || (month === 11 && day >= 27)) {
    liturgicalYear = year + 1;
  }
  
  const cycles = ['B', 'C', 'A']; // 2024=B, 2025=C, 2026=A
  const cycleLetter = cycles[liturgicalYear % 3];
  const isEven = liturgicalYear % 2 === 0;

  if (locale === 'en') {
    return `Cycle ${cycleLetter} • Year ${isEven ? 'II (Even)' : 'I (Odd)'}`;
  } else if (locale === 'pt') {
    return `Ciclo ${cycleLetter} • Ano ${isEven ? 'II (Par)' : 'I (Ímpar)'}`;
  } else if (locale === 'it') {
    return `Ciclo ${cycleLetter} • Anno ${isEven ? 'II (Pari)' : 'I (Dispari)'}`;
  } else if (locale === 'fr') {
    return `Cycle ${cycleLetter} • Année ${isEven ? 'II (Paire)' : 'I (Impaire)'}`;
  } else if (locale === 'pl') {
    return `Cykl ${cycleLetter} • Rok ${isEven ? 'II (Parzysty)' : 'I (Nieparzysty)'}`;
  } else if (locale === 'de') {
    return `Lesejahr ${cycleLetter} • Jahr ${isEven ? 'II (Gerade)' : 'I (Ungerade)'}`;
  } else if (locale === 'tl') {
    return `Siklo ${cycleLetter} • Taon ${isEven ? 'II (Pares)' : 'I (Guni)'}`;
  }

  return `Ciclo ${cycleLetter} • Año ${isEven ? 'II (Par)' : 'I (Impar)'}`;
}

export function translateRank(rawRank: string | undefined, locale: string): string {
  if (!rawRank) return '';
  const key = rawRank.toLowerCase().replace(/\s+/g, '_');
  let mappedKey = key;
  if (key === 'ferial' || key === 'feria' || key === 'weekday') {
    mappedKey = 'weekday';
  } else if (key.includes('triduum')) {
    mappedKey = 'triduum';
  } else if (key.includes('primary_liturgical') || key.includes('primary')) {
    mappedKey = 'solemnity';
  } else if (key.includes('optional')) {
    mappedKey = 'optional_memorial';
  } else if (key.includes('memorial')) {
    mappedKey = 'memorial';
  } else if (key.includes('sunday')) {
    mappedKey = 'sunday';
  } else if (key.includes('feast')) {
    mappedKey = 'feast';
  } else if (key.includes('solemnity')) {
    mappedKey = 'solemnity';
  } else if (key.includes('commemoration')) {
    mappedKey = 'commemoration';
  }

  const match = RANK_NAMES[mappedKey];
  if (match) {
    return match[locale] || match.es || rawRank;
  }
  return rawRank;
}

const LITURGICAL_WEEKDAYS: Record<string, Record<string, string>> = {
  sunday: { es: 'Domingo', en: 'Sunday', pt: 'Domingo', it: 'Domenica', fr: 'Dimanche', pl: 'Niedziela', de: 'Sonntag', tl: 'Linggo' },
  monday: { es: 'Lunes', en: 'Monday', pt: 'Segunda-feira', it: 'Lunedì', fr: 'Lundi', pl: 'Poniedziałek', de: 'Montag', tl: 'Lunes' },
  tuesday: { es: 'Martes', en: 'Tuesday', pt: 'Terça-feira', it: 'Martedì', fr: 'Mardi', pl: 'Wtorek', de: 'Dienstag', tl: 'Martes' },
  wednesday: { es: 'Miércoles', en: 'Wednesday', pt: 'Quarta-feira', it: 'Mercoledì', fr: 'Mercredi', pl: 'Środa', de: 'Mittwoch', tl: 'Miyerkules' },
  thursday: { es: 'Jueves', en: 'Thursday', pt: 'Quinta-feira', it: 'Giovedì', fr: 'Jeudi', pl: 'Czwartek', de: 'Donnerstag', tl: 'Huwebes' },
  friday: { es: 'Viernes', en: 'Friday', pt: 'Sexta-feira', it: 'Venerdì', fr: 'Vendredi', pl: 'Piątek', de: 'Freitag', tl: 'Biyernes' },
  saturday: { es: 'Sábado', en: 'Saturday', pt: 'Sábado', it: 'Sabato', fr: 'Samedi', pl: 'Sobota', de: 'Samstag', tl: 'Sabado' }
};

const FEASTS_TRANSLATIONS: Record<string, Record<string, string>> = {
  'mary, mother of god (octave of christmas)': {
    es: 'Santa María, Madre de Dios (Octava de Navidad)',
    pt: 'Santa Maria, Mãe de Deus (Oitava do Natal)',
    it: 'Maria Santissima, Madre di Dio (Ottava di Natale)',
    fr: 'Sainte Marie, Mère de Dieu (Octave de la Nativité)',
    pl: 'Świętej Bożej Rodzicielki Maryi (Oktawa Narodzenia Pańskiego)'
  },
  'mary, mother of god': {
    es: 'Santa María, Madre de Dios',
    pt: 'Santa Maria, Mãe de Deus',
    it: 'Maria Santissima, Madre di Dio',
    fr: 'Sainte Marie, Mère de Dieu',
    pl: 'Świętej Bożej Rodzicielki Maryi'
  },
  'the epiphany': {
    es: 'La Epifanía del Señor',
    pt: 'A Epifania do Senhor',
    it: "L'Epifania del Signore",
    fr: "L'Épiphanie du Seigneur",
    pl: 'Objawienie Pańskie (Trzech Króli)'
  },
  'the epiphany of the lord': {
    es: 'La Epifanía del Señor',
    pt: 'A Epifania do Senhor',
    it: "L'Epifania del Signore",
    fr: "L'Épiphanie du Seigneur",
    pl: 'Objawienie Pańskie'
  },
  'the baptism of the lord': {
    es: 'El Bautismo del Señor',
    pt: 'O Batismo do Senhor',
    it: 'Il Battesimo del Signore',
    fr: 'Le Baptême du Seigneur',
    pl: 'Chrzest Pański'
  },
  'ash wednesday': {
    es: 'Miércoles de Ceniza',
    pt: 'Quarta-feira de Cinzas',
    it: 'Mercoledì delle Ceneri',
    fr: 'Mercredi des Cendres',
    pl: 'Środa Popielcowa'
  },
  'passion sunday (palm sunday)': {
    es: 'Domingo de Ramos en la Pasión del Señor',
    pt: 'Domingo de Ramos na Paixão do Senhor',
    it: 'Domenica delle Palme nella Passione del Signore',
    fr: 'Dimanche des Rameaux et de la Passion du Seigneur',
    pl: 'Niedziela Palmowa Męki Pańskiej'
  },
  'palm sunday': {
    es: 'Domingo de Ramos en la Pasión del Señor',
    pt: 'Domingo de Ramos na Paixão do Senhor',
    it: 'Domenica delle Palme nella Passione del Signore',
    fr: 'Dimanche des Rameaux et de la Passion du Seigneur',
    pl: 'Niedziela Palmowa Męki Pańskiej'
  },
  'monday of holy week': {
    es: 'Lunes Santo',
    pt: 'Segunda-feira Santa',
    it: 'Lunedì Santo',
    fr: 'Lundi Saint',
    pl: 'Wielki Poniedziałek'
  },
  'tuesday of holy week': {
    es: 'Martes Santo',
    pt: 'Terça-feira Santa',
    it: 'Martedì Santo',
    fr: 'Mardi Saint',
    pl: 'Wielki Wtorek'
  },
  'wednesday of holy week': {
    es: 'Miércoles Santo',
    pt: 'Quarta-feira Santa',
    it: 'Mercoledì Santo',
    fr: 'Mercredi Saint',
    pl: 'Wielka Środa'
  },
  'thursday of holy week': {
    es: 'Jueves Santo de la Cena del Señor',
    pt: 'Quinta-feira Santa da Ceia do Senhor',
    it: 'Giovedì Santo nella Cena del Signore',
    fr: 'Jeudi Saint de la Cène du Seigneur',
    pl: 'Wielki Czwartek Wieczerzy Pańskiej'
  },
  'holy thursday': {
    es: 'Jueves Santo de la Cena del Señor',
    pt: 'Quinta-feira Santa da Ceia do Senhor',
    it: 'Giovedì Santo nella Cena del Signore',
    fr: 'Jeudi Saint de la Cène du Seigneur',
    pl: 'Wielki Czwartek Wieczerzy Pańskiej'
  },
  'good friday': {
    es: 'Viernes Santo de la Pasión del Señor',
    pt: 'Sexta-feira Santa da Paixão do Senhor',
    it: 'Venerdì Santo della Passione del Signore',
    fr: 'Vendredi Saint de la Passion du Seigneur',
    pl: 'Wielki Piątek Męki Pańskiej'
  },
  'holy saturday': {
    es: 'Sábado Santo',
    pt: 'Sábado Santo',
    it: 'Sabato Santo',
    fr: 'Samedi Saint',
    pl: 'Wielka Sobota'
  },
  'easter sunday': {
    es: 'Domingo de Pascua de la Resurrección del Señor',
    pt: 'Domingo da Páscoa na Ressurreição do Senhor',
    it: 'Domenica di Pasqua della Risurrezione del Signore',
    fr: 'Dimanche de Pâques de la Résurrection du Seigneur',
    pl: 'Niedziela Zmartwychwstania Pańskiego'
  },
  'easter monday': {
    es: 'Lunes de la Octava de Pascua',
    pt: 'Segunda-feira na Oitava da Páscoa',
    it: "Lunedì nell'Ottava di Pasqua",
    fr: "Lundi dans l'Octave de Pâques",
    pl: 'Poniedziałek w Oktawie Wielkanocnej'
  },
  'the ascension of the lord': {
    es: 'La Ascensión del Señor',
    pt: 'A Ascensão do Senhor',
    it: 'Ascensione del Signore',
    fr: "L'Ascension du Seigneur",
    pl: 'Wniebowstąpienie Pańskie'
  },
  'ascension of the lord': {
    es: 'La Ascensión del Señor',
    pt: 'A Ascensão do Senhor',
    it: 'Ascensione del Signore',
    fr: "L'Ascension du Seigneur",
    pl: 'Wniebowstąpienie Pańskie'
  },
  'pentecost': {
    es: 'Domingo de Pentecostés',
    pt: 'Domingo de Pentecostes',
    it: 'Domenica di Pentecoste',
    fr: 'Dimanche de Pentecôte',
    pl: 'Niedziela Zesłania Ducha Świętego'
  },
  'pentecost sunday': {
    es: 'Domingo de Pentecostés',
    pt: 'Domingo de Pentecostes',
    it: 'Domenica di Pentecoste',
    fr: 'Dimanche de Pentecôte',
    pl: 'Niedziela Zesłania Ducha Świętego'
  },
  'the most holy trinity': {
    es: 'La Santísima Trinidad',
    pt: 'A Santíssima Trindade',
    it: 'Santissima Trinità',
    fr: 'La Sainte Trinité',
    pl: 'Najświętszej Trójcy'
  },
  'trinity sunday': {
    es: 'La Santísima Trinidad',
    pt: 'A Santíssima Trindade',
    it: 'Santissima Trinità',
    fr: 'La Sainte Trinité',
    pl: 'Najświętszej Trójcy'
  },
  'the most holy body and blood of christ': {
    es: 'El Santísimo Cuerpo y Sangre de Cristo (Corpus Christi)',
    pt: 'O Santíssimo Corpo e Sangue de Cristo (Corpus Christi)',
    it: 'Santissimo Corpo e Sangue di Cristo (Corpus Domini)',
    fr: 'Le Saint-Sacrement (Corpus Christi)',
    pl: 'Najświętszego Ciała i Krwi Chrystusa (Boże Ciało)'
  },
  'corpus christi': {
    es: 'El Santísimo Cuerpo y Sangre de Cristo (Corpus Christi)',
    pt: 'O Santíssimo Corpo e Sangue de Cristo (Corpus Christi)',
    it: 'Santissimo Corpo e Sangue di Cristo (Corpus Domini)',
    fr: 'Le Saint-Sacrement (Corpus Christi)',
    pl: 'Najświętszego Ciała i Krwi Chrystusa (Boże Ciało)'
  },
  'the most sacred heart of jesus': {
    es: 'El Sagrado Corazón de Jesús',
    pt: 'O Sagrado Coração de Jesus',
    it: 'Sacratissimo Cuore di Gesù',
    fr: 'Le Sacré-Cœur de Jésus',
    pl: 'Najświętszego Serca Pana Jezusa'
  },
  'sacred heart of jesus': {
    es: 'El Sagrado Corazón de Jesús',
    pt: 'O Sagrado Coração de Jesus',
    it: 'Sacratissimo Cuore di Gesù',
    fr: 'Le Sacré-Cœur de Jésus',
    pl: 'Najświętszego Serca Pana Jezusa'
  },
  'our lord jesus christ, king of the universe': {
    es: 'Jesucristo, Rey del Universo',
    pt: 'Jesus Cristo, Rei do Universo',
    it: "Gesù Cristo, Re dell'Universo",
    fr: "Jésus-Christ, Roi de l'Univers",
    pl: 'Jezusa Chrystusa, Króla Wszechświata'
  },
  'christ the king': {
    es: 'Jesucristo, Rey del Universo',
    pt: 'Jesus Cristo, Rei do Universo',
    it: "Gesù Cristo, Re dell'Universo",
    fr: "Jésus-Christ, Roi de l'Univers",
    pl: 'Jezusa Chrystusa, Króla Wszechświata'
  },
  'the holy family of jesus, mary and joseph': {
    es: 'La Sagrada Familia de Jesús, María y José',
    pt: 'A Sagrada Família de Jesus, Maria e José',
    it: 'Santa Famiglia di Gesù, Maria e Giuseppe',
    fr: 'La Sainte Famille de Jésus, Marie et Joseph',
    pl: 'Świętej Rodziny Jezusa, Maryi i Józefa'
  },
  'the annunciation of the lord': {
    es: 'La Anunciación del Señor',
    pt: 'A Anunciação do Senhor',
    it: 'Annunciazione del Signore',
    fr: "L'Annonciation du Seigneur",
    pl: 'Zwiastowanie Pańskie'
  },
  'the presentation of the lord': {
    es: 'La Presentación del Señor',
    pt: 'A Apresentação do Senhor',
    it: 'Presentazione del Signore',
    fr: 'La Présentation du Seigneur',
    pl: 'Ofiarowanie Pańskie'
  },
  'the transfiguration of the lord': {
    es: 'La Transfiguración del Señor',
    pt: 'A Transfiguração do Senhor',
    it: 'Trasfigurazione del Signore',
    fr: 'La Transfiguration du Seigneur',
    pl: 'Przemienienie Pańskie'
  },
  'the exaltation of the holy cross': {
    es: 'La Exaltación de la Santa Cruz',
    pt: 'A Exaltação da Santa Cruz',
    it: 'Esaltazione della Santa Croce',
    fr: 'La Croix Glorieuse',
    pl: 'Podwyższenie Krzyża Świętego'
  },
  'assumption of the blessed virgin mary': {
    es: 'La Asunción de la Santísima Virgen María',
    pt: 'A Assunção da Bem-aventurada Virgem Maria',
    it: 'Assunzione della Beata Vergine Maria',
    fr: "L'Assomption de la Bienheureuse Vierge Marie",
    pl: 'Wniebowzięcie Najświętszej Maryi Panny'
  },
  'the assumption of the blessed virgin mary': {
    es: 'La Asunción de la Santísima Virgen María',
    pt: 'A Assunção da Bem-aventurada Virgem Maria',
    it: 'Assunzione della Beata Vergine Maria',
    fr: "L'Assomption de la Bienheureuse Vierge Marie",
    pl: 'Wniebowzięcie Najświętszej Maryi Panny'
  },
  'immaculate conception of the blessed virgin mary': {
    es: 'La Inmaculada Concepción de la Santísima Virgen María',
    pt: 'A Imaculada Conceição da Bem-aventurada Virgem Maria',
    it: 'Immacolata Concezione della Beata Vergine Maria',
    fr: "L'Immaculée Conception de la Bienheureuse Vierge Marie",
    pl: 'Niepokalane Poczęcie Najświętszej Maryi Panny'
  },
  'the immaculate conception of the blessed virgin mary': {
    es: 'La Inmaculada Concepción de la Santísima Virgen María',
    pt: 'A Imaculada Conceição da Bem-aventurada Virgem Maria',
    it: 'Immacolata Concezione della Beata Vergine Maria',
    fr: "L'Immaculée Conception de la Bienheureuse Vierge Marie",
    pl: 'Niepokalane Poczęcie Najświętszej Maryi Panny'
  },
  'the nativity of saint john the baptist': {
    es: 'Natividad de San Juan Bautista',
    pt: 'Natividade de São João Batista',
    it: 'Natività di San Giovanni Battista',
    fr: 'Nativité de Saint Jean Baptiste',
    pl: 'Narodzenie Świętego Jana Chrzciciela'
  },
  'all saints': {
    es: 'Todos los Santos',
    pt: 'Todos os Santos',
    it: 'Tutti i Santi',
    fr: 'Tous les Saints',
    pl: 'Wszystkich Świętych'
  },
  'the commemoration of all the faithful departed': {
    es: 'Conmemoración de Todos los Fieles Difuntos',
    pt: 'Comemoração de Todos os Fiéis Defuntos',
    it: 'Commemorazione di tutti i fedeli defunti',
    fr: 'Commémoration de tous les fidèles défunts',
    pl: 'Wspomnienie Wszystkich Wiernych Zmarłych'
  },
  'all souls': {
    es: 'Conmemoración de Todos los Fieles Difuntos',
    pt: 'Comemoração de Todos os Fiéis Defuntos',
    it: 'Commemorazione di tutti i fedeli defunti',
    fr: 'Commémoration de tous les fidèles défunts',
    pl: 'Wspomnienie Wszystkich Wiernych Zmarłych'
  },
  'christmas': {
    es: 'La Natividad del Señor (Navidad)',
    pt: 'A Natividade do Senhor (Natal)',
    it: 'Natale del Signore',
    fr: 'La Nativité du Seigneur (Noël)',
    pl: 'Narodzenie Pańskie'
  },
  'guardian angels': {
    es: 'Santos Ángeles Custodios',
    pt: 'Santos Anjos da Guarda',
    it: 'Santi Angeli Custodi',
    fr: 'Saints Anges Gardiens',
    pl: 'Świętych Aniołów Stróżów'
  },
  'holy guardian angels': {
    es: 'Santos Ángeles Custodios',
    pt: 'Santos Anjos da Guarda',
    it: 'Santi Angeli Custodi',
    fr: 'Saints Anges Gardiens',
    pl: 'Świętych Aniołów Stróżów'
  },
  'our lady of the rosary': {
    es: 'Nuestra Señora del Rosario',
    pt: 'Nossa Senhora do Rosário',
    it: 'Nostra Signora del Rosario',
    fr: 'Notre-Dame du Rosaire',
    pl: 'Najświętszej Maryi Panny Różańcowej'
  },
  'our lady of mount carmel': {
    es: 'Nuestra Señora del Carmen',
    pt: 'Nossa Senhora do Carmo',
    it: 'Beata Vergine Maria del Monte Carmelo',
    fr: 'Notre-Dame du Mont-Carmel',
    pl: 'Najświętszej Maryi Panny z Góry Karmel'
  },
  'our lady of sorrows': {
    es: 'Nuestra Señora de los Dolores',
    pt: 'Nossa Senhora das Dores',
    it: 'Beata Vergine Maria Addolorata',
    fr: 'Notre-Dame des Douleurs',
    pl: 'Najświętszej Maryi Panny Bolesnej'
  },
  'our lady of lourdes': {
    es: 'Nuestra Señora de Lourdes',
    pt: 'Nossa Senhora de Lourdes',
    it: 'Nostra Signora di Lourdes',
    fr: 'Notre-Dame de Lourdes',
    pl: 'Najświętszej Maryi Panny z Lourdes'
  },
  'our lady of guadalupe': {
    es: 'Nuestra Señora de Guadalupe',
    pt: 'Nossa Senhora de Guadalupe',
    it: 'Nostra Signora di Guadalupe',
    fr: 'Notre-Dame de Guadalupe',
    pl: 'Najświętszej Maryi Panny z Guadalupe'
  },
  'saint joseph, spouse of the blessed virgin mary': {
    es: 'San José, Esposo de la Santísima Virgen María',
    pt: 'São José, Esposo da Bem-aventurada Virgem Maria',
    it: 'San Giuseppe, Sposo della Beata Vergine Maria',
    fr: 'Saint Joseph, Époux de la Bienheureuse Vierge Marie',
    pl: 'Świętego Józefa, Oblubieńca Najświętszej Maryi Panny'
  },
  'saint joseph the worker': {
    es: 'San José Obrero',
    pt: 'São José Operário',
    it: 'San Giuseppe Lavoratore',
    fr: 'Saint Joseph Artisan',
    pl: 'Świętego Józefa Rzemieślnika'
  }
};

const QUALIFIERS_ES: [RegExp, string][] = [
  [/\bvirgin and doctor(?:\s+of\s+the\s+church)?\b/gi, 'virgen y doctora de la Iglesia'],
  [/\bbishop and doctor(?:\s+of\s+the\s+church)?\b/gi, 'obispo y doctor de la Iglesia'],
  [/\bpriest and doctor(?:\s+of\s+the\s+church)?\b/gi, 'presbítero y doctor de la Iglesia'],
  [/\bdoctor of the church\b/gi, 'doctor de la Iglesia'],
  [/\bdoctor\b/gi, 'doctor de la Iglesia'],
  [/\bpope and martyr\b/gi, 'papa y mártir'],
  [/\bbishop and martyr\b/gi, 'obispo y mártir'],
  [/\bpriest and martyr\b/gi, 'presbítero y mártir'],
  [/\bdeacon and martyr\b/gi, 'diácono y mártir'],
  [/\bvirgin and martyr\b/gi, 'virgen y mártir'],
  [/\bapostle and martyr\b/gi, 'apóstol y mártir'],
  [/\band companions, martyrs\b/gi, 'y compañeros, mártires'],
  [/\band companions\b/gi, 'y compañeros'],
  [/\bpope\b/gi, 'papa'],
  [/\bpopes\b/gi, 'papas'],
  [/\bbishop\b/gi, 'obispo'],
  [/\bbishops\b/gi, 'obispos'],
  [/\bpriest\b/gi, 'presbítero'],
  [/\bpriests\b/gi, 'presbíteros'],
  [/\bdeacon\b/gi, 'diácono'],
  [/\bdeacons\b/gi, 'diáconos'],
  [/\bvirgin\b/gi, 'virgen'],
  [/\bvirgins\b/gi, 'vírgenes'],
  [/\bmartyr\b/gi, 'mártir'],
  [/\bmartyrs\b/gi, 'mártires'],
  [/\bapostle\b/gi, 'apóstol'],
  [/\bapostles\b/gi, 'apóstoles'],
  [/\bevangelist\b/gi, 'evangelista'],
  [/\breligious\b/gi, 'religioso/a'],
  [/\babbot\b/gi, 'abad'],
  [/\bmonk\b/gi, 'monje'],
  [/\bhermit\b/gi, 'ermitaño'],
  [/\bking\b/gi, 'rey'],
  [/\bqueen\b/gi, 'reina'],
  [/\bwidow\b/gi, 'viuda'],
  [/\bpastor\b/gi, 'pastor']
];

const SAINTS_NAMES_ES: [RegExp, string][] = [
  [/\bCallistus I\b/gi, 'Calixto I'],
  [/\bTeresa of Jesus\b/gi, 'Teresa de Jesús'],
  [/\bThérèse of the Child Jesus\b/gi, 'Teresa del Niño Jesús'],
  [/\bTherese of the Child Jesus\b/gi, 'Teresa del Niño Jesús'],
  [/\bFrancis of Assisi\b/gi, 'Francisco de Asís'],
  [/\bFrancis Xavier\b/gi, 'Francisco Javier'],
  [/\bFrancis de Sales\b/gi, 'Francisco de Sales'],
  [/\bIgnatius of Antioch\b/gi, 'Ignacio de Antioquía'],
  [/\bIgnatius of Loyola\b/gi, 'Ignacio de Loyola'],
  [/\bJohn Paul II\b/gi, 'Juan Pablo II'],
  [/\bJohn XXIII\b/gi, 'Juan XXIII'],
  [/\bJohn of the Cross\b/gi, 'Juan de la Cruz'],
  [/\bJohn the Baptist\b/gi, 'Juan Bautista'],
  [/\bJohn the Evangelist\b/gi, 'Juan Evangelista'],
  [/\bJohn Chrysostom\b/gi, 'Juan Crisóstomo'],
  [/\bJohn Bosco\b/gi, 'Juan Bosco'],
  [/\bJohn Vianney\b/gi, 'Juan María Vianney'],
  [/\bSimon and Saint Jude\b/gi, 'Simón y San Judas Tadeo'],
  [/\bSimon and Jude\b/gi, 'Simón y Judas Tadeo'],
  [/\bThomas Aquinas\b/gi, 'Tomás de Aquino'],
  [/\bThomas Becket\b/gi, 'Tomás Becket'],
  [/\bThomas More\b/gi, 'Tomás Moro'],
  [/\bVincent de Paul\b/gi, 'Vicente de Paúl'],
  [/\bGregory the Great\b/gi, 'Gregorio Magno'],
  [/\bLeo the Great\b/gi, 'León Magno'],
  [/\bAlbert the Great\b/gi, 'Alberto Magno'],
  [/\bMartin of Tours\b/gi, 'Martín de Tours'],
  [/\bMartin de Porres\b/gi, 'Martín de Porres'],
  [/\bAnthony of Padua\b/gi, 'Antonio de Padua'],
  [/\bAloysius Gonzaga\b/gi, 'Luis Gonzaga'],
  [/\bPius X\b/gi, 'Pío X'],
  [/\bPio of Pietrelcina\b/gi, 'Pío de Pietrelcina'],
  [/\bPadre Pio\b/gi, 'Padre Pío'],
  [/\bMaximilian Mary Kolbe\b/gi, 'Maximiliano María Kolbe'],
  [/\bMaximilian Kolbe\b/gi, 'Maximiliano Kolbe'],
  [/\bCharles Borromeo\b/gi, 'Carlos Borromeo'],
  [/\bCatherine of Siena\b/gi, 'Catalina de Siena'],
  [/\bRose of Lima\b/gi, 'Rosa de Lima'],
  [/\bRita of Cascia\b/gi, 'Rita de Casia'],
  [/\bFaustina Kowalska\b/gi, 'Faustina Kowalska'],
  [/\bMargaret Mary Alacoque\b/gi, 'Margarita María de Alacoque'],
  [/\bJane Frances de Chantal\b/gi, 'Juana Francisca de Chantal'],
  [/\bAngela Merici\b/gi, 'Ángela de Mérici'],
  [/\bMaria Goretti\b/gi, 'María Goretti'],
  [/\bTeresa Benedicta of the Cross\b/gi, 'Teresa Benedicta de la Cruz'],
  [/\bElizabeth of Hungary\b/gi, 'Isabel de Hungría'],
  [/\bElizabeth of Portugal\b/gi, 'Isabel de Portugal'],
  [/\bFrances of Rome\b/gi, 'Francisca Romana'],
  [/\bMary Magdalene\b/gi, 'María Magdalena'],
  [/\bHedwig\b/gi, 'Eduvigis'],
  [/\bRomuald\b/gi, 'Romualdo'],
  [/\bLuke\b/gi, 'Lucas'],
  [/\bMark\b/gi, 'Marcos'],
  [/\bMatthew\b/gi, 'Mateo'],
  [/\bPeter\b/gi, 'Pedro'],
  [/\bPaul\b/gi, 'Pablo'],
  [/\bJames\b/gi, 'Santiago'],
  [/\bAndrew\b/gi, 'Andrés'],
  [/\bPhilip\b/gi, 'Felipe'],
  [/\bBartholomew\b/gi, 'Bartolomé'],
  [/\bMatthias\b/gi, 'Matías'],
  [/\bStephen\b/gi, 'Esteban'],
  [/\bLawrence\b/gi, 'Lorenzo'],
  [/\bVincent\b/gi, 'Vicente'],
  [/\bAugustine\b/gi, 'Agustín'],
  [/\bJerome\b/gi, 'Jerónimo'],
  [/\bAmbrose\b/gi, 'Ambrosio'],
  [/\bBenedict\b/gi, 'Benito'],
  [/\bDominic\b/gi, 'Domingo de Guzmán'],
  [/\bPatrick\b/gi, 'Patricio'],
  [/\bGeorge\b/gi, 'Jorge'],
  [/\bBarnabas\b/gi, 'Bernabé'],
  [/\bBernard\b/gi, 'Bernardo'],
  [/\bBonaventure\b/gi, 'Buenaventura'],
  [/\bJustin\b/gi, 'Justino'],
  [/\bPolycarp\b/gi, 'Policarpo'],
  [/\bIrenaeus\b/gi, 'Ireneo'],
  [/\bCyprian\b/gi, 'Cipriano'],
  [/\bCornelius\b/gi, 'Cornelio'],
  [/\bStanislaus\b/gi, 'Estanislao'],
  [/\bNicholas\b/gi, 'Nicolás'],
  [/\bLucy\b/gi, 'Lucía'],
  [/\bAgnes\b/gi, 'Inés'],
  [/\bAgatha\b/gi, 'Águeda'],
  [/\bCecilia\b/gi, 'Cecilia'],
  [/\bScholastica\b/gi, 'Escolástica'],
  [/\bClare\b/gi, 'Clara'],
  [/\bMonica\b/gi, 'Mónica'],
  [/\bMartha\b/gi, 'Marta'],
  [/\bBridget\b/gi, 'Brígida'],
  [/\bTimothy\b/gi, 'Timoteo'],
  [/\bTitus\b/gi, 'Tito']
];

export function translateCelebrationTitle(title: string, locale: string = 'es'): string {
  if (!title) return '';
  if (locale === 'en') return title;

  let clean = title.trim();

  // 1. Direct match with universal feasts dictionary
  const lower = clean.toLowerCase();
  const directMatch = FEASTS_TRANSLATIONS[lower];
  if (directMatch) {
    return directMatch[locale] || directMatch.es || clean;
  }

  // 2. Weekdays in Ordinary Time
  // Format: "Wednesday, 28th week in Ordinary Time" or "Wednesday of the 28th week in Ordinary Time"
  const ordWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+(?:in|of)\s+Ordinary\s+Time$/i);
  if (ordWeekdayMatch) {
    const rawDay = ordWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.es || ordWeekdayMatch[1];
    const n = ordWeekdayMatch[2];
    if (locale === 'es') return `${day} de la ${n}ª semana del Tiempo Ordinario`;
    if (locale === 'pt') return `${day} da ${n}ª semana do Tempo Comum`;
    if (locale === 'it') return `${day} della ${n}ª settimana del Tempo Ordinario`;
    if (locale === 'fr') return `${day} de la ${n}e semaine du Temps Ordinaire`;
    if (locale === 'pl') return `${day} ${n}. tygodnia Zwykłego`;
    if (locale === 'de') return `${day} der ${n}. Woche im Jahreskreis`;
    if (locale === 'tl') return `${day} ng ika-${n} linggo sa Karaniwang Panahon`;
    return `${day} de la ${n}ª semana del Tiempo Ordinario`;
  }

  // 3. Weekdays in Advent
  const advWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+of\s+Advent$/i);
  if (advWeekdayMatch) {
    const rawDay = advWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.es || advWeekdayMatch[1];
    const n = advWeekdayMatch[2];
    if (locale === 'es') return `${day} de la ${n}ª semana de Adviento`;
    if (locale === 'pt') return `${day} da ${n}ª semana do Advento`;
    if (locale === 'it') return `${day} della ${n}ª settimana di Avvento`;
    if (locale === 'fr') return `${day} de la ${n}e semaine de l'Avent`;
    if (locale === 'pl') return `${day} ${n}. tygodnia Adwentu`;
    if (locale === 'de') return `${day} der ${n}. Adventswoche`;
    if (locale === 'tl') return `${day} ng ika-${n} linggo ng Adbiyento`;
    return `${day} de la ${n}ª semana de Adviento`;
  }

  // 4. Weekdays in Lent
  const lentWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+of\s+Lent$/i);
  if (lentWeekdayMatch) {
    const rawDay = lentWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.es || lentWeekdayMatch[1];
    const n = lentWeekdayMatch[2];
    if (locale === 'es') return `${day} de la ${n}ª semana de Cuaresma`;
    if (locale === 'pt') return `${day} da ${n}ª semana da Quaresma`;
    if (locale === 'it') return `${day} della ${n}ª settimana di Quaresima`;
    if (locale === 'fr') return `${day} de la ${n}e semaine de Carême`;
    if (locale === 'pl') return `${day} ${n}. tygodnia Wielkiego Postu`;
    if (locale === 'de') return `${day} der ${n}. Fastenwoche`;
    if (locale === 'tl') return `${day} ng ika-${n} linggo ng Kuwaresma`;
    return `${day} de la ${n}ª semana de Cuaresma`;
  }

  // 5. Weekdays in Easter
  const easterWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+of\s+Easter$/i);
  if (easterWeekdayMatch) {
    const rawDay = easterWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.es || easterWeekdayMatch[1];
    const n = easterWeekdayMatch[2];
    if (locale === 'es') return `${day} de la ${n}ª semana de Pascua`;
    if (locale === 'pt') return `${day} da ${n}ª semana da Páscoa`;
    if (locale === 'it') return `${day} della ${n}ª semana di Pasqua`;
    if (locale === 'fr') return `${day} de la ${n}e semaine de Pâques`;
    if (locale === 'pl') return `${day} ${n}. tygodnia Wielkanocnego`;
    if (locale === 'de') return `${day} der ${n}. Osterwoche`;
    if (locale === 'tl') return `${day} ng ika-${n} linggo ng Pasko ng Muling Pagkabuhay`;
    return `${day} de la ${n}ª semana de Pascua`;
  }

  // 6. Sundays
  const ordSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+(?:in|of)\s+Ordinary\s+Time$/i);
  if (ordSundayMatch) {
    const n = ordSundayMatch[1];
    if (locale === 'es') return `${n}º Domingo del Tiempo Ordinario`;
    if (locale === 'pt') return `${n}º Domingo do Tempo Comum`;
    if (locale === 'it') return `${n}ª Domenica del Tempo Ordinario`;
    if (locale === 'fr') return `${n}e Dimanche du Temps Ordinaire`;
    if (locale === 'pl') return `${n}. Niedziela Zwykła`;
    if (locale === 'de') return `${n}. Sonntag im Jahreskreis`;
    if (locale === 'tl') return `Ika-${n} Linggo sa Karaniwang Panahon`;
    return `${n}º Domingo del Tiempo Ordinario`;
  }

  const advSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+of\s+Advent$/i);
  if (advSundayMatch) {
    const n = advSundayMatch[1];
    if (locale === 'es') return `${n}º Domingo de Adviento`;
    if (locale === 'pt') return `${n}º Domingo do Advento`;
    if (locale === 'it') return `${n}ª Domenica di Avvento`;
    if (locale === 'fr') return `${n}e Dimanche de l'Avent`;
    if (locale === 'pl') return `${n}. Niedziela Adwentu`;
    if (locale === 'de') return `${n}. Adventssonntag`;
    if (locale === 'tl') return `Ika-${n} Linggo ng Adbiyento`;
    return `${n}º Domingo de Adviento`;
  }

  const lentSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+of\s+Lent$/i);
  if (lentSundayMatch) {
    const n = lentSundayMatch[1];
    if (locale === 'es') return `${n}º Domingo de Cuaresma`;
    if (locale === 'pt') return `${n}º Domingo da Quaresma`;
    if (locale === 'it') return `${n}ª Domenica di Quaresima`;
    if (locale === 'fr') return `${n}e Dimanche de Carême`;
    if (locale === 'pl') return `${n}. Niedziela Wielkiego Postu`;
    if (locale === 'de') return `${n}. Fastensonntag`;
    if (locale === 'tl') return `Ika-${n} Linggo ng Kuwaresma`;
    return `${n}º Domingo de Cuaresma`;
  }

  const easterSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+of\s+Easter$/i);
  if (easterSundayMatch) {
    const n = easterSundayMatch[1];
    if (locale === 'es') return `${n}º Domingo de Pascua`;
    if (locale === 'pt') return `${n}º Domingo da Páscoa`;
    if (locale === 'it') return `${n}ª Domenica di Pasqua`;
    if (locale === 'fr') return `${n}e Dimanche de Pâques`;
    if (locale === 'pl') return `${n}. Niedziela Wielkanocna`;
    if (locale === 'de') return `${n}. Sonntag der Osterzeit`;
    if (locale === 'tl') return `Ika-${n} Linggo ng Pasko ng Muling Pagkabuhay`;
    return `${n}º Domingo de Pascua`;
  }

  // 7. Days after Ash Wednesday
  const afterAshMatch = clean.match(/^(\w+)\s+after\s+Ash\s+Wednesday$/i);
  if (afterAshMatch) {
    const rawDay = afterAshMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.es || afterAshMatch[1];
    if (locale === 'es') return `${day} después de Ceniza`;
    if (locale === 'pt') return `${day} depois das Cinzas`;
    if (locale === 'it') return `${day} dopo le Ceneri`;
    if (locale === 'fr') return `${day} après les Cendres`;
    if (locale === 'pl') return `${day} po Popielcu`;
    if (locale === 'de') return `${day} nach Aschermittwoch`;
    if (locale === 'tl') return `${day} pagkatapos ng Miyerkules ng Abo`;
    return `${day} después de Ceniza`;
  }

  // 8. Easter octave
  const easterOctaveMatch = clean.match(/^Easter\s+(\w+)$/i);
  if (easterOctaveMatch) {
    const rawDay = easterOctaveMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.es || easterOctaveMatch[1];
    if (locale === 'es') return `${day} de la Octava de Pascua`;
    if (locale === 'pt') return `${day} na Oitava da Páscoa`;
    if (locale === 'it') return `${day} nell'Ottava di Pasqua`;
    if (locale === 'fr') return `${day} dans l'Octave de Pâques`;
    if (locale === 'pl') return `${day} w Oktawie Wielkanocnej`;
    if (locale === 'de') return `${day} in der Osteroktav`;
    if (locale === 'tl') return `${day} sa Walong-Araw ng Pasko ng Pagkabuhay`;
    return `${day} de la Octava de Pascua`;
  }

  // 9. Prefixes like "Memorial of", "Feast of", "Solemnity of"
  let prefix = '';
  if (/^Memorial of /i.test(clean)) {
    prefix = locale === 'pt' ? 'Memória de ' : locale === 'it' ? 'Memoria di ' : locale === 'fr' ? 'Mémoire de ' : locale === 'pl' ? 'Wspomnienie ' : locale === 'de' ? 'Gedenktag ' : locale === 'tl' ? 'Paggunita sa ' : 'Memoria de ';
    clean = clean.replace(/^Memorial of /i, '');
  } else if (/^Feast of /i.test(clean)) {
    prefix = locale === 'pt' ? 'Festa de ' : locale === 'it' ? 'Festa di ' : locale === 'fr' ? 'Fête de ' : locale === 'pl' ? 'Święto ' : locale === 'de' ? 'Fest ' : locale === 'tl' ? 'Pista ng ' : 'Fiesta de ';
    clean = clean.replace(/^Feast of /i, '');
  } else if (/^Solemnity of /i.test(clean)) {
    prefix = locale === 'pt' ? 'Solenidade de ' : locale === 'it' ? 'Solennità di ' : locale === 'fr' ? 'Solennité de ' : locale === 'pl' ? 'Uroczystość ' : locale === 'de' ? 'Hochfest ' : locale === 'tl' ? 'Dakilang Kapistahan ng ' : 'Solemnidad de ';
    clean = clean.replace(/^Solemnity of /i, '');
  }

  // 10. Split compound celebrations with ", or "
  if (clean.includes(', or ')) {
    const separator = locale === 'pt' ? ' ou ' : locale === 'it' ? ' o ' : locale === 'fr' ? ' ou ' : locale === 'pl' ? ' lub ' : ' o ';
    return clean.split(', or ').map(part => translateCelebrationTitle(part, locale)).join(separator);
  }

  // 11. Translate Saint names and Qualifiers
  let trans = clean;
  if (locale === 'es') {
    for (const [pattern, repl] of QUALIFIERS_ES) {
      trans = trans.replace(pattern, repl);
    }
    for (const [pattern, repl] of SAINTS_NAMES_ES) {
      trans = trans.replace(pattern, repl);
    }

    // Replace Saint / Saints prefixes intelligently:
    trans = trans.replace(/\bSaints\b/g, 'Santos');
    
    // Female saints list for Santa
    const femaleSaintsRegex = /\bSaint\s+(Teresa|Thérèse|Catalina|Catherine|Inés|Agnes|Clara|Clare|Lucía|Lucy|Cecilia|Águeda|Agatha|Mónica|Monica|Escolástica|Scholastica|Rosa|Rose|Rita|Marta|Martha|María|Mary|Isabel|Elizabeth|Eduvigis|Hedwig|Brígida|Bridget|Faustina|Gianna|Ángela|Angela|Margarita|Margaret|Juana|Jane|Francisca|Frances)\b/g;
    trans = trans.replace(femaleSaintsRegex, 'Santa $1');

    // Santo Domingo, Santo Tomás, Santo Toribio
    trans = trans.replace(/\bSaint\s+(Domingo|Tomás|Thomas|Toribio)\b/g, 'Santo $1');

    // General Saint -> San
    trans = trans.replace(/\bSaint\s+/g, 'San ');
    trans = trans.replace(/\bSt\.\s+/g, 'San ');

    // "or" -> "o"
    trans = trans.replace(/\s+or\s+/g, ' o ');
  } else if (locale === 'pt') {
    trans = trans.replace(/\bSaint\s+/g, 'São ')
      .replace(/\bSaints\s+/g, 'Santos ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'bispo')
      .replace(/\bpriest\b/gi, 'presbítero')
      .replace(/\bvirgin\b/gi, 'virgem')
      .replace(/\bmartyr\b/gi, 'mártir')
      .replace(/\bdoctor\b/gi, 'doutor');
  } else if (locale === 'it') {
    trans = trans.replace(/\bSaint\s+/g, 'San ')
      .replace(/\bSaints\s+/g, 'Santi ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'vescovo')
      .replace(/\bpriest\b/gi, 'sacerdote')
      .replace(/\bvirgin\b/gi, 'vergine')
      .replace(/\bmartyr\b/gi, 'martire')
      .replace(/\bdoctor\b/gi, 'dottore');
  } else if (locale === 'fr') {
    trans = trans.replace(/\bSaint\s+/g, 'Saint ')
      .replace(/\bSaints\s+/g, 'Saints ')
      .replace(/\bpope\b/gi, 'pape')
      .replace(/\bbishop\b/gi, 'évêque')
      .replace(/\bpriest\b/gi, 'prêtre')
      .replace(/\bvirgin\b/gi, 'vierge')
      .replace(/\bmartyr\b/gi, 'martyr')
      .replace(/\bdoctor\b/gi, 'docteur');
  } else if (locale === 'pl') {
    trans = trans.replace(/\bSaint\s+/g, 'Świętego ')
      .replace(/\bSaints\s+/g, 'Świętych ')
      .replace(/\bpope\b/gi, 'papieża')
      .replace(/\bbishop\b/gi, 'biskupa')
      .replace(/\bpriest\b/gi, 'prezbitera')
      .replace(/\bvirgin\b/gi, 'dziewicy')
      .replace(/\bmartyr\b/gi, 'męczennika')
      .replace(/\bdoctor\b/gi, 'doktora');
  }

  return prefix + trans;
}

/**
 * Obtiene la información litúrgica oficial del día desde Calapi.
 * Devuelve un objeto completamente serializable para componentes cliente.
 */
async function fetchDailyLiturgyFromSource(
  locale: string,
  dateIso: string,
  year: number,
  month: string,
  day: string
): Promise<DailyLiturgy> {
  const parts = dateIso.split('-');
  const today = new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0));
  const formattedDate = formatLiturgicalDate(today, locale);
  const cycle = getLiturgicalCycle(today, locale);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const calapiUrl = `http://calapi.inadiutorium.cz/api/v0/en/calendars/default/${year}/${parseInt(month, 10)}/${parseInt(day, 10)}`;

    const res = await fetch(calapiUrl, {
      signal: controller.signal,
      next: { revalidate: 86400 }
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Calapi returned HTTP status ${res.status}`);
    }

    const data = await res.json();
    const celebration = data.celebrations?.[0];
    const optionalCelebration = data.celebrations?.[1];
    const rawColor = celebration?.colour || celebration?.color || 'green';
    const colorKey = normalizeLiturgyColor(rawColor);
    const colorData = LITURGICAL_COLORS[colorKey];
    
    const seasonKey = (data.season || 'ordinary').toLowerCase();
    const seasonName = SEASONS_MAP[seasonKey]?.[locale] || SEASONS_MAP[seasonKey]?.es || SEASONS_MAP.ordinary.es;
    const rawTitle = celebration?.title || seasonName;
    const celebrationTitle = translateCelebrationTitle(rawTitle, locale);
    const celebrationRank = translateRank(celebration?.rank, locale);
    const optionalCelebrationTitle = optionalCelebration?.title
      ? translateCelebrationTitle(optionalCelebration.title, locale)
      : undefined;

    const weekdayName = data.weekday 
      ? (new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(today))
      : '';

    return {
      date: data.date || dateIso,
      formattedDate,
      weekdayName,
      season: seasonKey,
      seasonName,
      seasonWeek: data.season_week,
      celebrationTitle,
      celebrationRank,
      optionalCelebrationTitle,
      cycle,
      color: colorKey,
      rawColor,
      hex: colorData.hex,
      rgbBase: colorData.rgbBase,
      haloRgba: colorData.haloRgba,
      haloClass: colorData.haloClass,
      borderClass: colorData.borderClass,
      textClass: colorData.textClass,
      bgClass: colorData.bgClass,
      colorName: colorData.name,
      latinColorName: colorData.latinName,
      theologicalMeaning: colorData.theologicalMeaning,
      spiritualAdvice: colorData.spiritualAdvice
    };
  } catch {
    // Fallback litúrgico robusto y seguro calculado con el Calendario Romano General (Meeus/Jones/Butcher)
    const computedSeason = getLiturgicalSeasonColor(today);
    const fallbackColor: LiturgicalColor = computedSeason.color;
    const fallbackSeason = computedSeason.season;

    const colorData = LITURGICAL_COLORS[fallbackColor];
    const seasonName = SEASONS_MAP[fallbackSeason]?.[locale] || SEASONS_MAP[fallbackSeason]?.es || SEASONS_MAP.ordinary.es;
    const isSunday = today.getDay() === 0;
    const celebrationRank = translateRank(isSunday ? 'sunday' : 'weekday', locale);
    const weekdayName = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(today);
    const weekdayCapitalized = weekdayName.charAt(0).toUpperCase() + weekdayName.slice(1);
    const celebrationTitle = isSunday ? seasonName : `${weekdayCapitalized} de ${seasonName}`;

    return {
      date: dateIso,
      formattedDate,
      weekdayName,
      season: fallbackSeason,
      seasonName,
      celebrationTitle,
      celebrationRank,
      cycle,
      color: fallbackColor,
      rawColor: fallbackColor,
      hex: colorData.hex,
      rgbBase: colorData.rgbBase,
      haloRgba: colorData.haloRgba,
      haloClass: colorData.haloClass,
      borderClass: colorData.borderClass,
      textClass: colorData.textClass,
      bgClass: colorData.bgClass,
      colorName: colorData.name,
      latinColorName: colorData.latinName,
      theologicalMeaning: colorData.theologicalMeaning,
      spiritualAdvice: colorData.spiritualAdvice
    };
  }
}

const getCachedDailyLiturgy = unstable_cache(
  async (locale: string, dateIso: string, year: number, month: string, day: string) => {
    return fetchDailyLiturgyFromSource(locale, dateIso, year, month, day);
  },
  ['daily_liturgy_cache'],
  { revalidate: 86400, tags: ['liturgy'] }
);

/**
 * Obtiene la información litúrgica oficial del día en la Iglesia Católica desde Calapi + fallback local.
 * Extrae siempre: 1) Tiempo Litúrgico oficial, 2) Color litúrgico (green, purple, red, white, rose), 3) Festividad o Santo del día.
 * Sincroniza con la fecha de la zona horaria local real del dispositivo del usuario.
 */
export async function getDailyLiturgy(locale: string = 'es', targetDate?: Date, timeZone?: string): Promise<DailyLiturgy> {
  let today = targetDate;
  if (!today) {
    const now = new Date();
    const tz = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Mexico_City';
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(now);
      const y = parseInt(parts.find(p => p.type === 'year')?.value || String(now.getFullYear()), 10);
      const m = parseInt(parts.find(p => p.type === 'month')?.value || String(now.getMonth() + 1), 10);
      const d = parseInt(parts.find(p => p.type === 'day')?.value || String(now.getDate()), 10);
      today = new Date(y, m - 1, d, 12, 0, 0);
    } catch {
      today = now;
    }
  }
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const dateIso = `${year}-${month}-${day}`;

  return getCachedDailyLiturgy(locale, dateIso, year, month, day);
}

/**
 * Helper puro que calcula la estación litúrgica según el Calendario Romano General
 * para proyectar el halo ambiental sutil detrás del Crucifijo
 * (Morado en Adviento/Cuaresma, Dorado #D4AF37 en Navidad/Pascua, Verde esmeralda profundo en Tiempo Ordinario).
 */
export function getLiturgicalSeasonColor(targetDate: Date = new Date()): {
  season: 'advent' | 'lent' | 'christmas' | 'easter' | 'ordinary';
  color: LiturgicalColor;
  hex: string;
  name: Record<string, string>;
  seasonName: Record<string, string>;
} {
  const date = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  const year = date.getFullYear();

  // Algoritmo Meeus/Jones/Butcher para Domingo de Pascua Gregoriano
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const easterMonth = Math.floor((h + l - 7 * m + 114) / 31) - 1; // 0-indexed (2=Marzo, 3=Abril)
  const easterDay = ((h + l - 7 * m + 114) % 31) + 1;
  const easterSunday = new Date(year, easterMonth, easterDay);

  // Cuaresma: Miércoles de Ceniza (46 días antes) hasta Sábado Santo
  const ashWednesday = new Date(easterSunday);
  ashWednesday.setDate(easterSunday.getDate() - 46);
  const holySaturday = new Date(easterSunday);
  holySaturday.setDate(easterSunday.getDate() - 1);

  // Pascua: Domingo de Resurrección hasta Domingo de Pentecostés (49 días después)
  const pentecost = new Date(easterSunday);
  pentecost.setDate(easterSunday.getDate() + 49);

  // Adviento: 4 domingos antes de Navidad (Nov/Dic)
  const christmas = new Date(year, 11, 25);
  const christmasDayOfWeek = christmas.getDay();
  const fourthSundayAdvent = new Date(year, 11, 25 - (christmasDayOfWeek === 0 ? 7 : christmasDayOfWeek));
  const firstSundayAdvent = new Date(fourthSundayAdvent);
  firstSundayAdvent.setDate(fourthSundayAdvent.getDate() - 21);
  const christmasEve = new Date(year, 11, 24);

  // Fin del ciclo navideño (Bautismo del Señor, aprox 13 de enero)
  const baptismOfTheLord = new Date(year, 0, 13);

  const currentMs = date.getTime();

  // 1. Cuaresma (Lent) - Morado
  if (currentMs >= ashWednesday.getTime() && currentMs <= holySaturday.getTime()) {
    return {
      season: 'lent',
      color: 'purple',
      hex: '#7E22CE',
      name: {
        es: 'Morado (Cuaresma)',
        en: 'Purple (Lent)',
        pt: 'Roxo (Quaresma)',
        it: 'Viola (Quaresima)',
        fr: 'Violet (Carême)',
        pl: 'Fioletowy (Wielki Post)',
        de: 'Violett (Fastenzeit)',
        tl: 'Lila (Kwaresma)',
        la: 'Violaceus (Quadragesima)'
      },
      seasonName: {
        es: 'Cuaresma',
        en: 'Lent',
        pt: 'Quaresma',
        it: 'Quaresima',
        fr: 'Carême',
        pl: 'Wielki Post',
        de: 'Fastenzeit',
        tl: 'Kwaresma',
        la: 'Quadragesima'
      }
    };
  }

  // 2. Pascua (Easter) - Dorado #D4AF37
  if (currentMs >= easterSunday.getTime() && currentMs <= pentecost.getTime()) {
    return {
      season: 'easter',
      color: 'white',
      hex: '#D4AF37',
      name: {
        es: 'Dorado (Tiempo Pascual)',
        en: 'Gold (Easter Season)',
        pt: 'Dourado (Tempo Pascal)',
        it: 'Oro (Tempo Pasquale)',
        fr: 'Or (Temps Pascal)',
        pl: 'Złoty (Okres Wielkanocny)',
        de: 'Gold (Osterzeit)',
        tl: 'Ginto (Panahon ng Pasko ng Muling Pagkabuhay)',
        la: 'Aureus (Tempus Paschale)'
      },
      seasonName: {
        es: 'Tiempo Pascual',
        en: 'Easter Season',
        pt: 'Tempo Pascal',
        it: 'Tempo Pasquale',
        fr: 'Temps Pascal',
        pl: 'Okres Wielkanocny',
        de: 'Osterzeit',
        tl: 'Panahon ng Pasko ng Pagkabuhay',
        la: 'Tempus Paschale'
      }
    };
  }

  // 3. Adviento (Advent) - Morado
  if (currentMs >= firstSundayAdvent.getTime() && currentMs <= christmasEve.getTime()) {
    return {
      season: 'advent',
      color: 'purple',
      hex: '#7E22CE',
      name: {
        es: 'Morado (Adviento)',
        en: 'Purple (Advent)',
        pt: 'Roxo (Advento)',
        it: 'Viola (Avvento)',
        fr: 'Violet (Avent)',
        pl: 'Fioletowy (Adwent)',
        de: 'Violett (Advent)',
        tl: 'Lila (Adbiyento)',
        la: 'Violaceus (Adventus)'
      },
      seasonName: {
        es: 'Adviento',
        en: 'Advent',
        pt: 'Advento',
        it: 'Avvento',
        fr: 'Avent',
        pl: 'Adwent',
        de: 'Advent',
        tl: 'Adbiyento',
        la: 'Adventus'
      }
    };
  }

  // 4. Navidad (Christmas) - Dorado #D4AF37
  if (currentMs >= christmas.getTime() || currentMs <= baptismOfTheLord.getTime()) {
    return {
      season: 'christmas',
      color: 'white',
      hex: '#D4AF37',
      name: {
        es: 'Dorado (Navidad)',
        en: 'Gold (Christmas)',
        pt: 'Dourado (Natal)',
        it: 'Oro (Natale)',
        fr: 'Or (Noël)',
        pl: 'Złoty (Boże Narodzenie)',
        de: 'Gold (Weihnachten)',
        tl: 'Ginto (Pasko)',
        la: 'Aureus (Nativitas Domini)'
      },
      seasonName: {
        es: 'Navidad',
        en: 'Christmas',
        pt: 'Natal',
        it: 'Natale',
        fr: 'Noël',
        pl: 'Boże Narodzenie',
        de: 'Weihnachten',
        tl: 'Pasko',
        la: 'Nativitas'
      }
    };
  }

  // 5. Tiempo Ordinario (Ordinary Time) - Verde esmeralda profundo
  return {
    season: 'ordinary',
    color: 'green',
    hex: '#1D5A3A',
    name: {
      es: 'Verde (Tiempo Ordinario)',
      en: 'Green (Ordinary Time)',
      pt: 'Verde (Tempo Comum)',
      it: 'Verde (Tempo Ordinario)',
      fr: 'Vert (Temps Ordinaire)',
      pl: 'Zielony (Okres Zwykły)',
      de: 'Grün (Jahreskreis)',
      tl: 'Luntian (Karaniwang Panahon)',
      la: 'Viridis (Tempus per Annum)'
    },
    seasonName: {
      es: 'Tiempo Ordinario',
      en: 'Ordinary Time',
      pt: 'Tempo Comum',
      it: 'Tempo Ordinario',
      fr: 'Temps Ordinaire',
      pl: 'Okres Zwykły',
      de: 'Jahreskreis',
      tl: 'Karaniwang Panahon',
      la: 'Tempus per Annum'
    }
  };
}

