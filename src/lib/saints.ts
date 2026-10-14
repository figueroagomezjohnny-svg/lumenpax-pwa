import { supabase } from './supabase'

export type SaintCategory = 'mariana' | 'apostol' | 'martir' | 'doctor' | 'contemporaneo'

export interface SaintTranslationRecord {
  language_code: string
  title: string
  biography?: string | null
  patronage?: string | null
  prayer?: string | null
}

export interface SaintRecord {
  id: string
  canonical_name: string
  feast_date: string // Formato 'MM-DD'
  category: SaintCategory | string
  image_url?: string | null
  // Relación con traducciones estrictamente filtrada
  saints_translations: SaintTranslationRecord[]
  // Campos traducidos para el idioma activo (compatibilidad)
  title: string
  biography: string
  patronage: string
  prayer: string
  language_code: string
  formattedDate?: string
}

export function countryDevotionMap(c: string = 'ES'): { s: string; m: string } {
  const code = (c || 'ES').trim().toUpperCase();
  switch (code) {
    case 'MX': return { s: 'San Felipe de Jesús', m: 'Nuestra Señora de Guadalupe' };
    case 'AR': return { s: 'San Martín de Tours', m: 'Virgen de Luján' };
    case 'CO': return { s: 'San Pedro Claver', m: 'Virgen de Chiquinquirá' };
    case 'ES': return { s: 'Santiago Apóstol', m: 'Virgen del Pilar' };
    case 'BR': return { s: 'San Antonio de Padua', m: 'Nuestra Señora de Aparecida' };
    case 'PE': return { s: 'San Martín de Porres', m: 'Santa Rosa de Lima' };
    case 'CL': return { s: 'San Alberto Hurtado', m: 'Virgen del Carmen' };
    case 'VE': return { s: 'San José Gregorio Hernández', m: 'Nuestra Señora de Coromoto' };
    case 'CU': return { s: 'San Juan Bosco', m: 'Virgen de la Caridad del Cobre' };
    case 'US': return { s: 'St. Patrick', m: 'Immaculate Conception' };
    case 'PL': return { s: 'San Juan Pablo II', m: 'Nuestra Señora de Czestochowa' };
    case 'IT': return { s: 'San Francisco de Asís', m: 'San Pío de Pietrelcina' };
    case 'FR': return { s: 'Santa Teresa de Lisieux', m: 'Nuestra Señora de Lourdes' };
    default: return { s: 'San Pío de Pietrelcina', m: 'Nuestra Señora del Socorro' };
  }
}

export const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  mariana: {
    es: 'Advocaciones Marianas',
    en: 'Marian Devotions',
    pt: 'Invocações Marianas',
    it: 'Apparizioni Mariane',
    fr: 'Dévotions Mariales',
    pl: 'Kult Maryjny'
  },
  apostol: {
    es: 'Apóstoles',
    en: 'Apostles',
    pt: 'Apóstolos',
    it: 'Apostoli',
    fr: 'Apôtres',
    pl: 'Apostołowie'
  },
  martir: {
    es: 'Mártires',
    en: 'Martyrs',
    pt: 'Mártires',
    it: 'Martiri',
    fr: 'Martyrs',
    pl: 'Męczennicy'
  },
  doctor: {
    es: 'Doctores de la Iglesia',
    en: 'Doctors of the Church',
    pt: 'Doutores da Igreja',
    it: 'Dottori della Chiesa',
    fr: 'Docteurs de l\'Église',
    pl: 'Doktorzy Kościoła'
  },
  contemporaneo: {
    es: 'Santos Contemporáneos',
    en: 'Contemporary Saints',
    pt: 'Santos Contemporâneos',
    it: 'Santi Contemporanei',
    fr: 'Saints Contemporains',
    pl: 'Współcześni Święci'
  }
}

/**
 * Diccionario de títulos canónicos conocidos para asegurar precisión teológica
 * en las traducciones del santoral universal.
 */
const KNOWN_SAINT_NAMES: Record<string, Record<string, string>> = {
  'Nuestra Señora de Guadalupe': {
    en: 'Our Lady of Guadalupe',
    pt: 'Nossa Senhora de Guadalupe',
    it: 'Nostra Signora di Guadalupe',
    fr: 'Notre-Dame de Guadalupe',
    pl: 'Matka Boża z Guadalupe'
  },
  'Nuestra Señora de Fátima': {
    en: 'Our Lady of Fátima',
    pt: 'Nossa Senhora de Fátima',
    it: 'Nostra Signora di Fatima',
    fr: 'Notre-Dame de Fátima',
    pl: 'Matka Boża z Fatimy'
  },
  'Nuestra Señora de Lourdes': {
    en: 'Our Lady of Lourdes',
    pt: 'Nossa Senhora de Lourdes',
    it: 'Nostra Signora di Lourdes',
    fr: 'Notre-Dame de Lourdes',
    pl: 'Matka Boża z Lourdes'
  },
  'Nuestra Señora de Aparecida': {
    en: 'Our Lady of Aparecida',
    pt: 'Nossa Senhora Aparecida',
    it: 'Nostra Signora di Aparecida',
    fr: 'Notre-Dame d\'Aparecida',
    pl: 'Matka Boża z Aparecidy'
  },
  'Nuestra Señora de Czestochowa': {
    en: 'Our Lady of Czestochowa',
    pt: 'Nossa Senhora de Czestochowa',
    it: 'Nostra Signora di Czestochowa',
    fr: 'Notre-Dame de Czestochowa',
    pl: 'Matka Boża Częstochowska'
  },
  'Nuestra Señora del Carmen': {
    en: 'Our Lady of Mount Carmel',
    pt: 'Nossa Senhora do Carmo',
    it: 'Nostra Signora del Carmine',
    fr: 'Notre-Dame du Mont-Carmel',
    pl: 'Matka Boża Szkaplerzna'
  },
  'Nuestra Señora del Rosario': {
    en: 'Our Lady of the Rosary',
    pt: 'Nossa Senhora do Rosário',
    it: 'Nostra Signora del Rosario',
    fr: 'Notre-Dame du Rosaire',
    pl: 'Matka Boża Różańcowa'
  },
  'Nuestra Señora de los Dolores': {
    en: 'Our Lady of Sorrows',
    pt: 'Nossa Senhora das Dores',
    it: 'Nostra Signora dei Dolori',
    fr: 'Notre-Dame des Douleurs',
    pl: 'Matka Boża Bolesna'
  },
  'San Juan Pablo II': {
    en: 'Pope Saint John Paul II',
    pt: 'São João Paulo II',
    it: 'San Giovanni Paolo II',
    fr: 'Saint Jean-Paul II',
    pl: 'Święty Jan Paweł II'
  },
  'San Francisco de Asís': {
    en: 'Saint Francis of Assisi',
    pt: 'São Francisco de Assis',
    it: 'San Francesco d\'Assisi',
    fr: 'Saint François d\'Assise',
    pl: 'Święty Franciszek z Asyżu'
  },
  'Santa Teresa de Lisieux': {
    en: 'Saint Thérèse of Lisieux',
    pt: 'Santa Teresinha do Menino Jesus',
    it: 'Santa Teresa di Lisieux',
    fr: 'Sainte Thérèse de Lisieux',
    pl: 'Święta Teresa z Lisieux'
  },
  'Santa Teresita del Niño Jesús': {
    en: 'Saint Thérèse of the Child Jesus',
    pt: 'Santa Teresinha do Menino Jesus',
    it: 'Santa Teresa del Bambin Gesù',
    fr: 'Sainte Thérèse de l\'Enfant-Jésus',
    pl: 'Święta Teresa od Dzieciątka Jezus'
  },
  'San José': {
    en: 'Saint Joseph',
    pt: 'São José',
    it: 'San Giuseppe',
    fr: 'Saint Joseph',
    pl: 'Święty Józef'
  },
  'San Judas Tadeo': {
    en: 'Saint Jude Thaddaeus',
    pt: 'São Judas Tadeu',
    it: 'San Giuda Taddeo',
    fr: 'Saint Jude Thaddée',
    pl: 'Święty Juda Tadeusz'
  },
  'San Miguel Arcángel': {
    en: 'Saint Michael the Archangel',
    pt: 'São Miguel Arcanjo',
    it: 'San Michele Arcangelo',
    fr: 'Saint Michel Archange',
    pl: 'Święty Michał Archanioł'
  },
  'San Antonio de Padua': {
    en: 'Saint Anthony of Padua',
    pt: 'Santo Antônio de Pádua',
    it: 'Sant\'Antonio di Padova',
    fr: 'Saint Antoine de Padoue',
    pl: 'Święty Antoni z Padwy'
  },
  'San Benito de Nursia': {
    en: 'Saint Benedict of Nursia',
    pt: 'São Bento de Núrsia',
    it: 'San Benedetto da Norcia',
    fr: 'Saint Benoît de Nursie',
    pl: 'Święty Benedykt z Nursji'
  },
  'Santa Rita de Casia': {
    en: 'Saint Rita of Cascia',
    pt: 'Santa Rita de Cássia',
    it: 'Santa Rita da Cascia',
    fr: 'Sainte Rita de Cascia',
    pl: 'Święta Rita z Cascii'
  },
  'San Pedro Apóstol': {
    en: 'Saint Peter the Apostle',
    pt: 'São Pedro Apóstolo',
    it: 'San Pietro Apostolo',
    fr: 'Saint Pierre Apôtre',
    pl: 'Święty Piotr Apostoł'
  },
  'San Pablo Apóstol': {
    en: 'Saint Paul the Apostle',
    pt: 'São Paulo Apóstolo',
    it: 'San Paolo Apostolo',
    fr: 'Saint Paul Apôtre',
    pl: 'Święty Paweł Apostoł'
  },
  'Santiago Apóstol': {
    en: 'Saint James the Apostle',
    pt: 'São Tiago Apóstolo',
    it: 'San Giacomo Apostolo',
    fr: 'Saint Jacques l\'Apôtre',
    pl: 'Święty Jakub Apostoł'
  },
  'Santa Faustina Kowalska': {
    en: 'Saint Faustina Kowalska',
    pt: 'Santa Faustina Kowalska',
    it: 'Santa Faustina Kowalska',
    fr: 'Sainte Faustine Kowalska',
    pl: 'Święta Faustyna Kowalska'
  },
  'San Pío de Pietrelcina': {
    en: 'Saint Pio of Pietrelcina',
    pt: 'São Pio de Pietrelcina',
    it: 'San Pio da Pietrelcina',
    fr: 'Saint Pio de Pietrelcina',
    pl: 'Święty Ojciec Pio'
  }
}

/**
 * Función helper de i18n para formatear y traducir prefijos canónicos ("San", "Santa", "Nuestra Señora", etc.)
 * si no vienen explícitamente traducidos en el título almacenado en la base de datos.
 */
export function formatSaintTitle(title?: string | null, locale: string = 'es'): string {
  if (!title) return ''
  const trimmed = title.trim()
  if (locale === 'es') return trimmed

  // 1. Verificación directa en el catálogo de nombres solemnes
  if (KNOWN_SAINT_NAMES[trimmed]?.[locale]) {
    return KNOWN_SAINT_NAMES[trimmed][locale]
  }

  // 2. Mapeo de prefijos canónicos para nombres generales
  const PREFIX_REPLACEMENTS: Record<string, Array<{ pattern: RegExp; replacement: string }>> = {
    en: [
      { pattern: /^Nuestra Señora de la /i, replacement: 'Our Lady of the ' },
      { pattern: /^Nuestra Señora de las /i, replacement: 'Our Lady of the ' },
      { pattern: /^Nuestra Señora de los /i, replacement: 'Our Lady of the ' },
      { pattern: /^Nuestra Señora del /i, replacement: 'Our Lady of ' },
      { pattern: /^Nuestra Señora de /i, replacement: 'Our Lady of ' },
      { pattern: /^Nuestra Señora /i, replacement: 'Our Lady ' },
      { pattern: /^Virgen de la /i, replacement: 'Our Lady of the ' },
      { pattern: /^Virgen de /i, replacement: 'Our Lady of ' },
      { pattern: /^Virgen /i, replacement: 'Virgin ' },
      { pattern: /^San /i, replacement: 'Saint ' },
      { pattern: /^Santa /i, replacement: 'Saint ' },
      { pattern: /^Santo /i, replacement: 'Saint ' },
      { pattern: /^Santos /i, replacement: 'Saints ' },
      { pattern: /^Santas /i, replacement: 'Saints ' },
      { pattern: /^Beato /i, replacement: 'Blessed ' },
      { pattern: /^Beata /i, replacement: 'Blessed ' }
    ],
    pt: [
      { pattern: /^Nuestra Señora de la /i, replacement: 'Nossa Senhora da ' },
      { pattern: /^Nuestra Señora de las /i, replacement: 'Nossa Senhora das ' },
      { pattern: /^Nuestra Señora de los /i, replacement: 'Nossa Senhora dos ' },
      { pattern: /^Nuestra Señora del /i, replacement: 'Nossa Senhora do ' },
      { pattern: /^Nuestra Señora de /i, replacement: 'Nossa Senhora de ' },
      { pattern: /^Nuestra Señora /i, replacement: 'Nossa Senhora ' },
      { pattern: /^Virgen de la /i, replacement: 'Nossa Senhora da ' },
      { pattern: /^Virgen de /i, replacement: 'Nossa Senhora de ' },
      { pattern: /^Virgen /i, replacement: 'Virgem ' },
      { pattern: /^San ([AEIOUÁÉÍÓÚH])/i, replacement: 'Santo $1' },
      { pattern: /^San /i, replacement: 'São ' },
      { pattern: /^Santa /i, replacement: 'Santa ' },
      { pattern: /^Santo /i, replacement: 'Santo ' },
      { pattern: /^Santos /i, replacement: 'Santos ' },
      { pattern: /^Santas /i, replacement: 'Santas ' },
      { pattern: /^Beato /i, replacement: 'Beato ' },
      { pattern: /^Beata /i, replacement: 'Beata ' }
    ],
    it: [
      { pattern: /^Nuestra Señora de la /i, replacement: 'Nostra Signora della ' },
      { pattern: /^Nuestra Señora de las /i, replacement: 'Nostra Signora delle ' },
      { pattern: /^Nuestra Señora de los /i, replacement: 'Nostra Signora dei ' },
      { pattern: /^Nuestra Señora del /i, replacement: 'Nostra Signora del ' },
      { pattern: /^Nuestra Señora de /i, replacement: 'Nostra Signora di ' },
      { pattern: /^Nuestra Señora /i, replacement: 'Nostra Signora ' },
      { pattern: /^Virgen de la /i, replacement: 'Nostra Signora della ' },
      { pattern: /^Virgen de /i, replacement: 'Nostra Signora di ' },
      { pattern: /^Virgen /i, replacement: 'Vergine ' },
      { pattern: /^San /i, replacement: 'San ' },
      { pattern: /^Santa /i, replacement: 'Santa ' },
      { pattern: /^Santo /i, replacement: 'Santo ' },
      { pattern: /^Santos /i, replacement: 'Santi ' },
      { pattern: /^Santas /i, replacement: 'Sante ' }
    ],
    fr: [
      { pattern: /^Nuestra Señora de la /i, replacement: 'Notre-Dame de la ' },
      { pattern: /^Nuestra Señora de las /i, replacement: 'Notre-Dame des ' },
      { pattern: /^Nuestra Señora de los /i, replacement: 'Notre-Dame des ' },
      { pattern: /^Nuestra Señora del /i, replacement: 'Notre-Dame du ' },
      { pattern: /^Nuestra Señora de /i, replacement: 'Notre-Dame de ' },
      { pattern: /^Nuestra Señora /i, replacement: 'Notre-Dame ' },
      { pattern: /^Virgen de la /i, replacement: 'Notre-Dame de la ' },
      { pattern: /^Virgen de /i, replacement: 'Notre-Dame de ' },
      { pattern: /^Virgen /i, replacement: 'Vierge ' },
      { pattern: /^San /i, replacement: 'Saint ' },
      { pattern: /^Santa /i, replacement: 'Sainte ' },
      { pattern: /^Santo /i, replacement: 'Saint ' },
      { pattern: /^Santos /i, replacement: 'Saints ' },
      { pattern: /^Santas /i, replacement: 'Saintes ' },
      { pattern: /^Beato /i, replacement: 'Bienheureux ' },
      { pattern: /^Beata /i, replacement: 'Bienheureuse ' }
    ],
    pl: [
      { pattern: /^Nuestra Señora de la /i, replacement: 'Matka Boża z ' },
      { pattern: /^Nuestra Señora de las /i, replacement: 'Matka Boża z ' },
      { pattern: /^Nuestra Señora de los /i, replacement: 'Matka Boża z ' },
      { pattern: /^Nuestra Señora del /i, replacement: 'Matka Boża z ' },
      { pattern: /^Nuestra Señora de /i, replacement: 'Matka Boża z ' },
      { pattern: /^Nuestra Señora /i, replacement: 'Matka Boża ' },
      { pattern: /^Virgen de la /i, replacement: 'Matka Boża z ' },
      { pattern: /^Virgen de /i, replacement: 'Matka Boża z ' },
      { pattern: /^Virgen /i, replacement: 'Dziewica ' },
      { pattern: /^San /i, replacement: 'Święty ' },
      { pattern: /^Santa /i, replacement: 'Święta ' },
      { pattern: /^Santo /i, replacement: 'Święty ' },
      { pattern: /^Santos /i, replacement: 'Święci ' },
      { pattern: /^Santas /i, replacement: 'Święte ' },
      { pattern: /^Beato /i, replacement: 'Błogosławiony ' },
      { pattern: /^Beata /i, replacement: 'Błogosławiona ' }
    ]
  }

  const rules = PREFIX_REPLACEMENTS[locale]
  if (rules) {
    for (const rule of rules) {
      if (rule.pattern.test(trimmed)) {
        return trimmed.replace(rule.pattern, rule.replacement)
      }
    }
  }

  return trimmed
}

// Catálogo base de respaldo garantizado (offline / fallback instantáneo)
export const BASE_SAINTS_FALLBACK: SaintRecord[] = [
  {
    id: 's-guadalupe',
    canonical_name: 'Nuestra Señora de Guadalupe',
    feast_date: '12-12',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    title: 'Nuestra Señora de Guadalupe',
    biography: 'Emperatriz de América. Se apareció a San Juan Diego en el cerro del Tepeyac en 1531, dejando su imagen milagrosamente plasmada en su tilma.',
    patronage: 'Patrona de América y México, protectora de los no nacidos.',
    prayer: `Virgen Santísima de Guadalupe, Madre del verdadero Dios por quien se vive.
En estos momentos, como hijos tuyos, nos postramos con devoción ante tu sagrada imagen.
Guarda a nuestras familias en la paz y la concordia cristiana,
protege el don divino de la vida desde su concepción,
consuela a los enfermos, a los afligidos y a los más necesitados,
y cobíjanos siempre bajo el manto bendito de tu protección maternal.
Santa María de Guadalupe, Reina de México y Emperatriz de América, ruega por nosotros. Amén.`,
    language_code: 'es',
    saints_translations: [
      {
        language_code: 'es',
        title: 'Nuestra Señora de Guadalupe',
        biography: 'Emperatriz de América. Se apareció a San Juan Diego en el cerro del Tepeyac en 1531, dejando su imagen milagrosamente plasmada en su tilma.',
        patronage: 'Patrona de América y México, protectora de los no nacidos.',
        prayer: `Virgen Santísima de Guadalupe, Madre del verdadero Dios por quien se vive.
En estos momentos, como hijos tuyos, nos postramos con devoción ante tu sagrada imagen.
Guarda a nuestras familias en la paz y la concordia cristiana,
protege el don divino de la vida desde su concepción,
consuela a los enfermos, a los afligidos y a los más necesitados,
y cobíjanos siempre bajo el manto bendito de tu protección maternal.
Santa María de Guadalupe, Reina de México y Emperatriz de América, ruega por nosotros. Amén.`
      }
    ]
  },
  {
    id: 's-jp2',
    canonical_name: 'San Juan Pablo II',
    feast_date: '10-22',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    title: 'San Juan Pablo II',
    biography: 'El Papa peregrino. Dirigió la Iglesia Católica durante 26 años, llevando el mensaje de la Divina Misericordia y la esperanza a todos los rincones del mundo.',
    patronage: 'Patrono de las familias y de la Jornada Mundial de la Juventud.',
    prayer: `¡Oh San Juan Pablo II, vicario de Cristo y pastor incansable de la Iglesia!
Desde la ventana del cielo derrama tu bendición sobre nuestras familias, nuestros pueblos y la juventud del mundo.
Tú que proclamaste con valentía: "¡No tengáis miedo, abrid de par en par las puertas a Cristo!",
infunde en nuestros corazones el coraje de anunciar el Evangelio sin titubeos.
Intercede ante la Virgen María, a quien te consagraste con tu "Totus Tuus",
para que crezcamos en la fe, la esperanza y el amor fraternal. Amén.`,
    language_code: 'es',
    saints_translations: [
      {
        language_code: 'es',
        title: 'San Juan Pablo II',
        biography: 'El Papa peregrino. Dirigió la Iglesia Católica durante 26 años, llevando el mensaje de la Divina Misericordia y la esperanza a todos los rincones del mundo.',
        patronage: 'Patrono de las familias y de la Jornada Mundial de la Juventud.',
        prayer: `¡Oh San Juan Pablo II, vicario de Cristo y pastor incansable de la Iglesia!
Desde la ventana del cielo derrama tu bendición sobre nuestras familias, nuestros pueblos y la juventud del mundo.
Tú que proclamaste con valentía: "¡No tengáis miedo, abrid de par en par las puertas a Cristo!",
infunde en nuestros corazones el coraje de anunciar el Evangelio sin titubeos.
Intercede ante la Virgen María, a quien te consagraste con tu "Totus Tuus",
para que crezcamos en la fe, la esperanza y el amor fraternal. Amén.`
      }
    ]
  },
  {
    id: 's-francisco',
    canonical_name: 'San Francisco de Asís',
    feast_date: '10-04',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    title: 'San Francisco de Asís',
    biography: 'El pobrecillo de Asís. Renunció a sus riquezas para abrazar la pobreza evangélica, fundando la orden franciscana y promoviendo la paz y el cuidado de la creación.',
    patronage: 'Patrono de la ecología, los animales y la paz.',
    prayer: `Señor, haz de mí un instrumento de tu paz:
donde haya odio, siembre yo amor;
donde haya ofensa, perdón;
donde haya discordia, unión;
donde haya error, verdad;
donde haya duda, fe;
donde haya desesperación, esperanza;
donde haya tinieblas, luz;
donde haya tristeza, alegría.
¡Oh Maestro!, que no busque yo tanto ser consolado, como consolar;
ser comprendido, como comprender;
ser amado, como amar.
Porque dando, es como se recibe;
olvidándose de sí, es como se encuentra;
perdonando, es como se es perdonado;
y muriendo, es como se resucita a la vida eterna. Amén.`,
    language_code: 'es',
    saints_translations: [
      {
        language_code: 'es',
        title: 'San Francisco de Asís',
        biography: 'El pobrecillo de Asís. Renunció a sus riquezas para abrazar la pobreza evangélica, fundando la orden franciscana y promoviendo la paz y el cuidado de la creación.',
        patronage: 'Patrono de la ecología, los animales y la paz.',
        prayer: `Señor, haz de mí un instrumento de tu paz:
donde haya odio, siembre yo amor;
donde haya ofensa, perdón;
donde haya discordia, unión;
donde haya error, verdad;
donde haya duda, fe;
donde haya desesperación, esperanza;
donde haya tinieblas, luz;
donde haya tristeza, alegría.
¡Oh Maestro!, que no busque yo tanto ser consolado, como consolar;
ser comprendido, como comprender;
ser amado, como amar.
Porque dando, es como se recibe;
olvidándose de sí, es como se encuentra;
perdonando, es como se es perdonado;
y muriendo, es como se resucita a la vida eterna. Amén.`
      }
    ]
  },
  {
    id: 's-teresita',
    canonical_name: 'Santa Teresa de Lisieux',
    feast_date: '10-01',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    title: 'Santa Teresita del Niño Jesús',
    biography: 'Doctora de la Iglesia. Su "caminito" espiritual se basa en hacer pequeñas cosas con gran amor y confianza absoluta en Dios.',
    patronage: 'Patrona de las misiones y de los floristas.',
    prayer: `Santa Teresita del Niño Jesús y de la Santa Faz,
Doctora de la Iglesia y patrona de las misiones:
Tú que prometiste pasar tu cielo haciendo el bien en la tierra
y derramando una incesante lluvia de rosas sobre las almas,
alcánzame del Señor la gracia de amar con la sencillez, abandono y confianza de un niño pequeño.
Guíame por tu caminito de santidad cotidiana
para que toda mi vida sea una ofrenda agradable al amor misericordioso de Jesús. Amén.`,
    language_code: 'es',
    saints_translations: [
      {
        language_code: 'es',
        title: 'Santa Teresita del Niño Jesús',
        biography: 'Doctora de la Iglesia. Su "caminito" espiritual se basa en hacer pequeñas cosas con gran amor y confianza absoluta en Dios.',
        patronage: 'Patrona de las misiones y de los floristas.',
        prayer: `Santa Teresita del Niño Jesús y de la Santa Faz,
Doctora de la Iglesia y patrona de las misiones:
Tú que prometiste pasar tu cielo haciendo el bien en la tierra
y derramando una incesante lluvia de rosas sobre las almas,
alcánzame del Señor la gracia de amar con la sencillez, abandono y confianza de un niño pequeño.
Guíame por tu caminito de santidad cotidiana
para que toda mi vida sea una ofrenda agradable al amor misericordioso de Jesús. Amén.`
      }
    ]
  }
]

const MONTH_NAMES: Record<string, string[]> = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  pl: ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia']
}

export function formatFeastDate(feast_date: string, locale: string = 'es'): string {
  if (!feast_date || !feast_date.includes('-')) return feast_date
  const [mm, dd] = feast_date.split('-').map(Number)
  const months = MONTH_NAMES[locale] || MONTH_NAMES.es
  const monthName = months[mm - 1] || ''

  if (locale === 'en') {
    return `${monthName} ${dd}`
  }
  if (locale === 'pl') {
    return `${dd} ${monthName}`
  }
  return `${dd} de ${monthName}`
}

export function getTodayMMDD(date: Date = new Date()): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `${mm}-${dd}`
}

export const COUNTRY_TIMEZONE_MAP: Record<string, string> = {
  MX: 'America/Mexico_City',
  AR: 'America/Argentina/Buenos_Aires',
  CO: 'America/Bogota',
  ES: 'Europe/Madrid',
  BR: 'America/Sao_Paulo',
  PE: 'America/Lima',
  CL: 'America/Santiago',
  VE: 'America/Caracas',
  CU: 'America/Havana',
  US: 'America/New_York',
  PL: 'Europe/Warsaw',
  IT: 'Europe/Rome',
  FR: 'Europe/Paris',
}

/**
 * Resuelve la zona horaria del usuario a partir del encabezado `x-vercel-ip-timezone`
 * o deduce la zona más representativa según el país `x-vercel-ip-country`.
 */
export function resolveTimezone(tzHeader?: string | null, countryCode?: string | null): string {
  if (tzHeader && typeof tzHeader === 'string' && tzHeader.trim().length > 0) {
    return tzHeader.trim()
  }
  const code = (countryCode || '').trim().toUpperCase()
  if (code && COUNTRY_TIMEZONE_MAP[code]) {
    return COUNTRY_TIMEZONE_MAP[code]
  }
  return 'America/Mexico_City'
}

/**
 * Calcula la fecha actual en la zona horaria del usuario para evitar desfases con UTC.
 * Genera el identificador 'MM-DD', la fecha ISO y un objeto Date centrado a mediodía UTC.
 */
export function getUserLocalDate(timeZone: string = 'UTC', baseDate: Date = new Date()): {
  year: number;
  month: string;
  day: string;
  mmdd: string;
  isoDate: string;
  dateObj: Date;
  timeZone: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour12: false,
    })
    const parts = formatter.formatToParts(baseDate)
    const getPart = (type: string) => parts.find(p => p.type === type)?.value || ''
    const year = parseInt(getPart('year'), 10) || baseDate.getUTCFullYear()
    const month = getPart('month') || String(baseDate.getUTCMonth() + 1).padStart(2, '0')
    const day = getPart('day') || String(baseDate.getUTCDate()).padStart(2, '0')
    const mmdd = `${month}-${day}`
    const isoDate = `${year}-${month}-${day}`
    // Mediodía UTC para preservar el día sin corrimientos por horario de verano
    const dateObj = new Date(Date.UTC(year, parseInt(month, 10) - 1, parseInt(day, 10), 12, 0, 0))
    return { year, month, day, mmdd, isoDate, dateObj, timeZone }
  } catch {
    const mm = String(baseDate.getUTCMonth() + 1).padStart(2, '0')
    const dd = String(baseDate.getUTCDate()).padStart(2, '0')
    const yyyy = baseDate.getUTCFullYear()
    return {
      year: yyyy,
      month: mm,
      day: dd,
      mmdd: `${mm}-${dd}`,
      isoDate: `${yyyy}-${mm}-${dd}`,
      dateObj: baseDate,
      timeZone: 'UTC',
    }
  }
}

/**
 * Consulta el catálogo de santos en Supabase uniendo saints_catalog y saints_translations!inner,
 * filtrando estrictamente la tabla relacionada mediante `language_code.eq(locale)`.
 */
export async function getSaintsCatalog(locale: string = 'es'): Promise<SaintRecord[]> {
  try {
    const { data, error } = await supabase
      .from('saints_catalog')
      .select(`
        id,
        canonical_name,
        feast_date,
        category,
        image_url,
        saints_translations!inner (
          language_code,
          title,
          biography,
          patronage,
          prayer
        )
      `)
      .eq('saints_translations.language_code', locale)
      .order('feast_date', { ascending: true })

    if (error || !data || data.length === 0) {
      return getLocalizedFallback(locale)
    }

    interface RawTranslation {
      language_code: string;
      title: string;
      biography?: string | null;
      patronage?: string | null;
      prayer?: string | null;
    }
    interface RawCatalogRow {
      id: string;
      canonical_name: string;
      feast_date: string;
      category: string;
      image_url?: string | null;
      saints_translations: RawTranslation[];
    }

    const rows = data as unknown as RawCatalogRow[]
    const records: SaintRecord[] = rows.map((item) => {
      const translation = item.saints_translations?.[0]
      const formattedTitle = formatSaintTitle(translation?.title || item.canonical_name, locale)
      const prayer = translation?.prayer || ''
      const biography = translation?.biography || ''
      const patronage = translation?.patronage || ''

      const translationRecord: SaintTranslationRecord = {
        language_code: translation?.language_code || locale,
        title: formattedTitle,
        biography,
        patronage,
        prayer
      }

      return {
        id: item.id,
        canonical_name: item.canonical_name,
        feast_date: item.feast_date,
        category: item.category,
        image_url: item.image_url,
        saints_translations: [translationRecord],
        title: formattedTitle,
        biography,
        patronage,
        prayer,
        language_code: translation?.language_code || locale,
        formattedDate: formatFeastDate(item.feast_date, locale)
      }
    })

    return records
  } catch (err) {
    console.warn('[LumenPax] Error cargando santos desde Supabase, usando catálogo base:', err)
    return getLocalizedFallback(locale)
  }
}

function getLocalizedFallback(locale: string): SaintRecord[] {
  return BASE_SAINTS_FALLBACK.map(s => {
    let title = formatSaintTitle(s.title, locale)
    let biography = s.biography
    let patronage = s.patronage
    let prayer = s.prayer

    if (locale === 'en') {
      if (s.id === 's-guadalupe') {
        title = 'Our Lady of Guadalupe'
        biography = 'Empress of the Americas. She appeared to St. Juan Diego on Tepeyac Hill in 1531, miraculously leaving her image imprinted on his tilma.'
        patronage = 'Patroness of the Americas and Mexico, protector of the unborn.'
        prayer = 'Holy Virgin of Guadalupe, Mother of God, we ask you to intercede for us and shelter our families under your maternal mantle.'
      } else if (s.id === 's-jp2') {
        title = 'Pope Saint John Paul II'
        biography = 'The Pilgrim Pope. He led the Catholic Church for 26 years, spreading the message of Divine Mercy and hope to all corners of the world.'
        patronage = 'Patron of families and World Youth Day.'
        prayer = 'O Saint John Paul, from the window of heaven, grant us your blessing and pray for peace in the world.'
      } else if (s.id === 's-francisco') {
        title = 'Saint Francis of Assisi'
        biography = 'The Poverello of Assisi. He embraced evangelical poverty, founded the Franciscan order, and promoted peace and care for creation.'
        patronage = 'Patron of ecology, animals, and peace.'
      } else if (s.id === 's-teresita') {
        title = 'Saint Thérèse of Lisieux'
        biography = 'Doctor of the Church. Her spiritual "Little Way" teaches doing little things with great love.'
        patronage = 'Patroness of the missions and florists.'
      }
    }

    const translationRecord: SaintTranslationRecord = {
      language_code: locale,
      title,
      biography,
      patronage,
      prayer
    }

    return {
      ...s,
      saints_translations: [translationRecord],
      title,
      biography,
      patronage,
      prayer,
      language_code: locale,
      formattedDate: formatFeastDate(s.feast_date, locale)
    }
  })
}

/**
 * Consulta un santo por ID en Supabase uniendo saints_catalog y saints_translations!inner,
 * filtrando estrictamente por el idioma solicitado (locale).
 */
export async function getSaintById(id: string, locale: string = 'es'): Promise<SaintRecord | null> {
  try {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)

    let query = supabase
      .from('saints_catalog')
      .select(`
        id,
        canonical_name,
        feast_date,
        category,
        image_url,
        saints_translations!inner (
          language_code,
          title,
          biography,
          patronage,
          prayer
        )
      `)
      .eq('saints_translations.language_code', locale)

    if (isUuid) {
      query = query.eq('id', id)
    } else {
      query = query.ilike('canonical_name', `%${decodeURIComponent(id).replace(/-/g, ' ')}%`)
    }

    let { data, error } = await query.maybeSingle()

    if (!data && locale !== 'en') {
      let fbEnQuery = supabase
        .from('saints_catalog')
        .select(`
          id,
          canonical_name,
          feast_date,
          category,
          image_url,
          saints_translations!inner (
            language_code,
            title,
            biography,
            patronage,
            prayer
          )
        `)
        .eq('saints_translations.language_code', 'en');
      if (isUuid) fbEnQuery = fbEnQuery.eq('id', id);
      else fbEnQuery = fbEnQuery.ilike('canonical_name', `%${decodeURIComponent(id).replace(/-/g, ' ')}%`);
      const { data: fbEn } = await fbEnQuery.maybeSingle();
      if (fbEn) data = fbEn;
    }

    if (!data && locale !== 'es') {
      let fbEsQuery = supabase
        .from('saints_catalog')
        .select(`
          id,
          canonical_name,
          feast_date,
          category,
          image_url,
          saints_translations!inner (
            language_code,
            title,
            biography,
            patronage,
            prayer
          )
        `)
        .eq('saints_translations.language_code', 'es');
      if (isUuid) fbEsQuery = fbEsQuery.eq('id', id);
      else fbEsQuery = fbEsQuery.ilike('canonical_name', `%${decodeURIComponent(id).replace(/-/g, ' ')}%`);
      const { data: fbEs } = await fbEsQuery.maybeSingle();
      if (fbEs) data = fbEs;
    }

    if (!data) {
      const fallbackList = getLocalizedFallback(locale)
      return fallbackList.find(s => s.id === id || s.canonical_name.toLowerCase().includes(id.toLowerCase())) || null
    }

    interface RawTranslation {
      language_code: string;
      title: string;
      biography?: string | null;
      patronage?: string | null;
      prayer?: string | null;
    }
    interface RawCatalogRow {
      id: string;
      canonical_name: string;
      feast_date: string;
      category: string;
      image_url?: string | null;
      saints_translations: RawTranslation[];
    }

    const row = data as unknown as RawCatalogRow
    const translation = row.saints_translations?.[0]
    const formattedTitle = formatSaintTitle(translation?.title || row.canonical_name, locale)
    const prayer = translation?.prayer || ''
    const biography = translation?.biography || ''
    const patronage = translation?.patronage || ''

    const translationRecord: SaintTranslationRecord = {
      language_code: translation?.language_code || locale,
      title: formattedTitle,
      biography,
      patronage,
      prayer
    }

    return {
      id: row.id,
      canonical_name: row.canonical_name,
      feast_date: row.feast_date,
      category: row.category,
      image_url: row.image_url,
      saints_translations: [translationRecord],
      title: formattedTitle,
      biography,
      patronage,
      prayer,
      language_code: translation?.language_code || locale,
      formattedDate: formatFeastDate(row.feast_date, locale)
    }
  } catch (err) {
    console.error('[LumenPax] Error obteniendo santo por ID:', err)
    return null
  }
}
