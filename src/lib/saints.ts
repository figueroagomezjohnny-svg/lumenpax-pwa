import { supabase } from './supabase'
import { unstable_cache } from 'next/cache'
import Fuse from 'fuse.js'
import { translateCelebrationTitle, translateRank, getDailyLiturgy } from './liturgy'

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
    case 'DE': return { s: 'San Bonifacio de Maguncia', m: 'Nuestra Señora de Altötting' };
    case 'AT': return { s: 'San Leopoldo de Austria (Leopold III)', m: 'Nuestra Señora de Mariazell' };
    case 'CH': return { s: 'San Nicolás de Flüe (Bruder Klaus)', m: 'Nuestra Señora de Einsiedeln' };
    case 'PH': return { s: 'San Lorenzo Ruiz de Manila', m: 'Nuestra Señora de la Paz y Buen Viaje de Antipolo' };
    case 'VE': return { s: 'San José Gregorio Hernández', m: 'Nuestra Señora de Coromoto' };
    case 'CU': return { s: 'San Cristóbal', m: 'Virgen de la Caridad del Cobre' };
    case 'DO': return { s: 'Santo Domingo de Guzmán', m: 'Nuestra Señora de la Altagracia' };
    case 'PE': return { s: 'San Martín de Porres', m: 'Santa Rosa de Lima' };
    case 'CO': return { s: 'San Pedro Claver', m: 'Virgen de Chiquinquirá' };
    case 'EC': return { s: 'Santa Mariana de Jesús', m: 'Nuestra Señora del Quinche' };
    case 'BO': return { s: 'San Pedro Apóstol', m: 'Virgen de Copacabana' };
    case 'PY': return { s: 'San Roque', m: 'Nuestra Señora de Caacupé' };
    case 'CL': return { s: 'San Alberto Hurtado', m: 'Virgen del Carmen de Maipú' };
    case 'MX': return { s: 'San Juan Diego Cuauhtlatoatzin', m: 'Nuestra Señora de Guadalupe' };
    case 'AR': return { s: 'San José Gabriel Brochero', m: 'Nuestra Señora de Luján' };
    case 'BR': return { s: 'San Antonio de Padua', m: 'Nuestra Señora de Aparecida' };
    case 'UY': return { s: 'San Felipe Apóstol', m: 'Nuestra Señora de los Treinta y Tres' };
    case 'HN': return { s: 'San Miguel Arcángel', m: 'Nuestra Señora de Suyapa' };
    case 'ES': return { s: 'Santiago Apóstol', m: 'Nuestra Señora del Pilar' };
    case 'PL': return { s: 'San Juan Pablo II', m: 'Nuestra Señora de Czestochowa' };
    case 'IT': return { s: 'San Francisco de Asís', m: 'San Pío de Pietrelcina' };
    case 'FR': return { s: 'Santa Teresa de Lisieux', m: 'Nuestra Señora de Lourdes' };
    case 'US': return { s: 'San Patricio', m: 'Inmaculada Concepción' };
    default: return { s: 'San Pío de Pietrelcina', m: 'Nuestra Señora del Socorro' };
  }
}

export const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  catecismo: {
    es: '✝️ Oraciones del Catecismo',
    en: '✝️ Catechism Prayers',
    pt: '✝️ Orações do Catecismo',
    it: '✝️ Preghiere del Catechismo',
    fr: '✝️ Prières du Catéchisme',
    pl: '✝️ Modlitwy Katechizmu',
    de: '✝️ Grundgebete des Katechismus',
    tl: '✝️ Mga Panalangin ng Katekismo'
  },
  mariana: {
    es: 'Advocaciones Marianas',
    en: 'Marian Devotions',
    pt: 'Invocações Marianas',
    it: 'Apparizioni Mariane',
    fr: 'Dévotions Mariales',
    pl: 'Kult Maryjny',
    de: 'Marianische Andachten',
    tl: 'Mga Pamimintuho kay Maria'
  },
  apostol: {
    es: 'Apóstoles',
    en: 'Apostles',
    pt: 'Apóstolos',
    it: 'Apostoli',
    fr: 'Apôtres',
    pl: 'Apostołowie',
    de: 'Apostel',
    tl: 'Mga Apostol'
  },
  martir: {
    es: 'Mártires',
    en: 'Martyrs',
    pt: 'Mártires',
    it: 'Martiri',
    fr: 'Martyrs',
    pl: 'Męczennicy',
    de: 'Märtyrer',
    tl: 'Mga Martir'
  },
  doctor: {
    es: 'Doctores de la Iglesia',
    en: 'Doctors of the Church',
    pt: 'Doutores da Igreja',
    it: 'Dottori della Chiesa',
    fr: 'Docteurs de l\'Église',
    pl: 'Doktorzy Kościoła',
    de: 'Kirchenlehrer',
    tl: 'Mga Pantas ng Simbahan'
  },
  contemporaneo: {
    es: 'Santos Contemporáneos',
    en: 'Contemporary Saints',
    pt: 'Santos Contemporâneos',
    it: 'Santi Contemporanei',
    fr: 'Saints Contemporains',
    pl: 'Współcześni Święci',
    de: 'Zeitgenössische Heilige',
    tl: 'Mga Makabagong Santo'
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
  },
  'Nuestra Señora del Socorro': {
    en: 'Our Lady of Perpetual Help',
    pt: 'Nossa Senhora do Perpétuo Socorro',
    it: 'Nostra Signora del Perpetuo Soccorso',
    fr: 'Notre-Dame du Perpétuel Secours',
    pl: 'Matka Boża Nieustającej Pomocy'
  },
  'Virgen del Socorro': {
    en: 'Our Lady of Perpetual Help',
    pt: 'Nossa Senhora do Perpétuo Socorro',
    it: 'Nostra Signora del Perpetuo Soccorso',
    fr: 'Notre-Dame du Perpétuel Secours',
    pl: 'Matka Boża Nieustającej Pomocy'
  },
  'Nuestra Señora de Coromoto': {
    en: 'Our Lady of Coromoto',
    pt: 'Nossa Senhora de Coromoto',
    it: 'Nostra Signora di Coromoto',
    fr: 'Notre-Dame de Coromoto',
    pl: 'Matka Boża z Coromoto'
  },
  'San Lucas Evangelista': {
    en: 'Saint Luke the Evangelist',
    pt: 'São Lucas Evangelista',
    it: 'San Luca Evangelista',
    fr: 'Saint Luc l\'Évangéliste',
    pl: 'Święty Łukasz Ewangelista'
  },
  'Santos Cosme y Damián': {
    en: 'Saints Cosmas and Damian',
    pt: 'Santos Cosme e Damião',
    it: 'Santi Cosma e Damiano',
    fr: 'Saints Côme et Damien',
    pl: 'Święci Kosma i Damian'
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
  },
  {
    id: 's-padre-pio',
    canonical_name: 'San Pío de Pietrelcina',
    feast_date: '09-23',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    title: 'San Pío de Pietrelcina',
    biography: 'El santo de los estigmas de San Giovanni Rotondo. Religioso capuchino y sacerdote que dedicó su vida a la oración incesante, la dirección espiritual y el sacramento de la reconciliación.',
    patronage: 'Patrono de los enfermos, los confesores, el alivio del sufrimiento y los grupos de oración.',
    prayer: `Quédate conmigo, Señor, porque es necesario tenerte presente para no olvidarte.
Tú sabes con qué facilidad desfallezco y te abandono.
Quédate conmigo, Señor, porque soy débil y necesito tu fortaleza para no caer en la tentación.
Quédate conmigo, Señor, porque tú eres mi vida, mi luz y mi salvación.
San Pío de Pietrelcina, que llevaste en tu carne las señales sagradas de la Cruz,
ayúdanos a orar sin desmayar, a confiar plenamente en Dios y a encontrar la paz en su perdón. Amén.`,
    language_code: 'es',
    saints_translations: [
      {
        language_code: 'es',
        title: 'San Pío de Pietrelcina',
        biography: 'El santo de los estigmas de San Giovanni Rotondo. Religioso capuchino y sacerdote que dedicó su vida a la oración incesante, la dirección espiritual y el sacramento de la reconciliación.',
        patronage: 'Patrono de los enfermos, los confesores, el alivio del sufrimiento y los grupos de oración.',
        prayer: `Quédate conmigo, Señor, porque es necesario tenerte presente para no olvidarte.
Tú sabes con qué facilidad desfallezco y te abandono.
Quédate conmigo, Señor, porque soy débil y necesito tu fortaleza para no caer en la tentación.
Quédate conmigo, Señor, porque tú eres mi vida, mi luz y mi salvación.
San Pío de Pietrelcina, que llevaste en tu carne las señales sagradas de la Cruz,
ayúdanos a orar sin desmayar, a confiar plenamente en Dios y a encontrar la paz en su perdón. Amén.`
      }
    ]
  },
  {
    id: 's-socorro',
    canonical_name: 'Nuestra Señora del Socorro',
    feast_date: '11-13',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    title: 'Nuestra Señora del Socorro',
    biography: 'Advocación mariana multisecular que invoca a la Santísima Virgen María como auxilio incesante y socorro maternal en las tribulaciones corporales y espirituales de los fieles.',
    patronage: 'Patrona del amparo celestial en la angustia, alivio de las aflicciones y socorro perpetuo de los cristianos.',
    prayer: `Virgen del Socorro, Madre bondadosa y consuelo inagotable:
Bajo tu amparo maternal nos acogemos en nuestras tribulaciones y necesidades cotidianas.
No desoigas las súplicas que te dirigimos con fe humilde,
antes bien, líbranos de todo peligro del alma y del cuerpo.
Madre del Socorro, extiende tus manos protectoras sobre nosotros hoy y en la hora de nuestra muerte. Amén.`,
    language_code: 'es',
    saints_translations: [
      {
        language_code: 'es',
        title: 'Nuestra Señora del Socorro',
        biography: 'Advocación mariana multisecular que invoca a la Santísima Virgen María como auxilio incesante y socorro maternal en las tribulaciones corporales y espirituales de los fieles.',
        patronage: 'Patrona del amparo celestial en la angustia, alivio de las aflicciones y socorro perpetuo de los cristianos.',
        prayer: `Virgen del Socorro, Madre bondadosa y consuelo inagotable:
Bajo tu amparo maternal nos acogemos en nuestras tribulaciones y necesidades cotidianas.
No desoigas las súplicas que te dirigimos con fe humilde,
antes bien, líbranos de todo peligro del alma y del cuerpo.
Madre del Socorro, extiende tus manos protectoras sobre nosotros hoy y en la hora de nuestra muerte. Amén.`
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
  pl: ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  tl: ['Enero', 'Pebrero', 'Marso', 'Abril', 'Mayo', 'Hunyo', 'Hulyo', 'Agosto', 'Setyembre', 'Oktubre', 'Nobyembre', 'Disyembre']
}

export function formatFeastDate(feast_date?: string | null, locale: string = 'es'): string {
  if (!feast_date || typeof feast_date !== 'string' || !feast_date.includes('-')) return feast_date || ''
  const clean = feast_date.trim()
  const parts = clean.split('-')
  if (parts.length < 2) return clean
  const mm = parseInt(parts[0], 10)
  const dd = parseInt(parts[1], 10)
  if (isNaN(mm) || isNaN(dd) || mm < 1 || mm > 12) return clean

  const months = MONTH_NAMES[locale] || MONTH_NAMES.es
  const monthName = months[mm - 1] || ''

  if (locale === 'en' || locale === 'tl') {
    return `${monthName} ${dd}`
  }
  if (locale === 'de') {
    return `${dd}. ${monthName}`
  }
  if (locale === 'it' || locale === 'fr' || locale === 'pl') {
    return `${dd} ${monthName}`
  }
  return `${dd} de ${monthName}`
}

/**
 * Ordena un catálogo de santos cronológicamente a partir de la fecha de "hoy" ('MM-DD'):
 * 1. Festividades de "hoy" y días inmediatamente posteriores (orden ascendente MM-DD hasta fin de año).
 * 2. Festividades de los meses que ya transcurrieron en el año, desplazadas al fondo (orden ascendente desde enero).
 */
export function sortSaintsChronologically(saints: SaintRecord[], todayMMDD?: string): SaintRecord[] {
  if (!saints || !Array.isArray(saints) || saints.length === 0) return []
  const referenceMMDD = (todayMMDD || getTodayMMDD()).trim()
  if (!referenceMMDD || !referenceMMDD.includes('-')) return [...saints]

  return [...saints].sort((a, b) => {
    const aDate = (a.feast_date || '99-99').trim()
    const bDate = (b.feast_date || '99-99').trim()

    const aIsUpcoming = aDate >= referenceMMDD
    const bIsUpcoming = bDate >= referenceMMDD

    // Si 'a' es de hoy o futuro próximo y 'b' es del pasado del año, 'a' va primero
    if (aIsUpcoming && !bIsUpcoming) return -1
    // Si 'b' es de hoy o futuro próximo y 'a' es del pasado del año, 'b' va primero
    if (!aIsUpcoming && bIsUpcoming) return 1

    // Si ambos pertenecen al mismo ciclo temporal, ordenar ascendentemente por fecha (MM-DD)
    const dateComparison = aDate.localeCompare(bDate)
    if (dateComparison !== 0) return dateComparison

    // En caso de coincidencia en la misma fecha, ordenar alfabéticamente por título o nombre canónico
    return (a.title || a.canonical_name).localeCompare(b.title || b.canonical_name)
  })
}

/**
 * Normaliza una cadena removiendo tildes y diacríticos y convirtiéndola a minúsculas
 */
export function normalizeSearchText(str: string): string {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Identifica si un registro o cadena corresponde a San Pío de Pietrelcina
 */
export function isSanPioRecord(s: SaintRecord | string): boolean {
  const text = typeof s === 'string'
    ? s
    : `${s.id || ''} ${s.title || ''} ${s.canonical_name || ''} ${s.saints_translations?.[0]?.title || ''}`
  const norm = normalizeSearchText(text)
  return norm.includes('pietrelcina') ||
    norm.includes('padre pio') ||
    norm.includes('padrepio') ||
    (norm.includes('pio') && (norm.includes('san') || norm.includes('saint') || norm.includes('sao') || norm.includes('ojciec')))
}

/**
 * Identifica si un registro o cadena corresponde a Nuestra Señora del Socorro
 */
export function isSocorroRecord(s: SaintRecord | string): boolean {
  const text = typeof s === 'string'
    ? s
    : `${s.id || ''} ${s.title || ''} ${s.canonical_name || ''} ${s.saints_translations?.[0]?.title || ''}`
  const norm = normalizeSearchText(text)
  return norm.includes('socorro') ||
    norm.includes('soccorso') ||
    norm.includes('secours') ||
    norm.includes('succour') ||
    (norm.includes('perpetual') && norm.includes('help')) ||
    (norm.includes('nieustajac') && norm.includes('pomoc'))
}

/**
 * Aplica el orden de prioridad fijo exigido:
 * - Cuando se filtran/muestran las advocaciones marianas: "Nuestra Señora del Socorro" SIEMPRE de primera.
 * - En la lista general ('Todos') y santos: "San Pío de Pietrelcina" SIEMPRE de primero.
 * - El resto del catálogo continúa en su orden cronológico habitual.
 */
export function applyPinnedSaintsOrder(saints: SaintRecord[], category?: string): SaintRecord[] {
  if (!saints || !Array.isArray(saints) || saints.length === 0) return []
  const list = [...saints]

  if (category === 'mariana') {
    const socorroIdx = list.findIndex(isSocorroRecord)
    if (socorroIdx > 0) {
      const [socorroItem] = list.splice(socorroIdx, 1)
      list.unshift(socorroItem)
    }
    return list
  }

  const pioIdx = list.findIndex(isSanPioRecord)
  if (pioIdx > 0) {
    const [pioItem] = list.splice(pioIdx, 1)
    list.unshift(pioItem)
  }
  return list
}

interface SaintsSearchOptions {
  nameOnly?: boolean;
}

/**
 * Motor unificado de búsqueda difusa y exacta para el catálogo de santos.
 * Prioriza coincidencias exactas por subcadena y tokenización, complementado con Fuse.js.
 */
function executeSaintsSearch(
  saints: SaintRecord[],
  query: string,
  locale: string = 'es',
  options: SaintsSearchOptions = {}
): SaintRecord[] {
  const rawQ = (query || '').trim()
  if (!rawQ) return saints

  const q = normalizeSearchText(rawQ)
  if (!q) return saints

  const { nameOnly = false } = options

  const enriched = saints.map((s) => {
    const trTitle = formatSaintTitle(s.saints_translations?.[0]?.title || s.title || s.canonical_name, locale)
    const trPatronage = !nameOnly ? (s.saints_translations?.[0]?.patronage || s.patronage || '') : ''
    const trBio = !nameOnly ? (s.saints_translations?.[0]?.biography || s.biography || '') : ''

    return {
      record: s,
      title: trTitle,
      canonical_name: s.canonical_name,
      patronage: trPatronage,
      biography: trBio,
      normTitle: normalizeSearchText(trTitle),
      normCanonical: normalizeSearchText(s.canonical_name),
      normPatronage: !nameOnly ? normalizeSearchText(trPatronage) : '',
      normBio: !nameOnly ? normalizeSearchText(trBio) : '',
    }
  })

  // 1. Coincidencias exactas / subcadena / tokens completos (máxima prioridad)
  const exactMatches: SaintRecord[] = []
  const seenIds = new Set<string>()
  const queryTokens = q.split(/\s+/).filter(Boolean)

  enriched.forEach((item) => {
    const matchesAllTokens = queryTokens.length > 0 && queryTokens.every((tok) => {
      if (item.normTitle.includes(tok) || item.normCanonical.includes(tok)) return true
      if (!nameOnly && (item.normPatronage.includes(tok) || item.normBio.includes(tok))) return true
      return false
    })

    if (
      item.normTitle.includes(q) ||
      item.normCanonical.includes(q) ||
      matchesAllTokens
    ) {
      exactMatches.push(item.record)
      seenIds.add(item.record.id)
    }
  })

  // 2. Búsqueda difusa (Fuzzy Search) tolerante a errores tipográficos con Fuse.js
  const fuseKeys = nameOnly
    ? [
        { name: 'normTitle', weight: 0.7 },
        { name: 'title', weight: 0.6 },
        { name: 'normCanonical', weight: 0.5 },
        { name: 'canonical_name', weight: 0.4 },
      ]
    : [
        { name: 'normTitle', weight: 0.7 },
        { name: 'title', weight: 0.6 },
        { name: 'normCanonical', weight: 0.5 },
        { name: 'canonical_name', weight: 0.4 },
        { name: 'normPatronage', weight: 0.25 },
        { name: 'normBio', weight: 0.1 },
      ]

  const fuse = new Fuse(enriched, {
    keys: fuseKeys,
    threshold: nameOnly ? 0.4 : 0.45,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })

  const fuzzyResults = fuse.search(q)
  const results: SaintRecord[] = [...exactMatches]

  fuzzyResults.forEach((res) => {
    if (!seenIds.has(res.item.record.id)) {
      seenIds.add(res.item.record.id)
      results.push(res.item.record)
    }
  })

  return results
}

/**
 * Búsqueda difusa tolerante a errores tipográficos y sin tildes con Fuse.js para SaintRecord[].
 * Busca en nombre, patronazgo y biografía.
 */
export function fuzzySearchSaints(saints: SaintRecord[], query: string, locale: string = 'es'): SaintRecord[] {
  return executeSaintsSearch(saints, query, locale, { nameOnly: false })
}

/**
 * Búsqueda difusa limitada estrictamente al nombre de los santos (title, canonical_name).
 * Excluye patronazgo, biografía u oraciones para cumplir con la regla de búsqueda exclusiva por nombre.
 */
export function searchSaintsByName(saints: SaintRecord[], query: string, locale: string = 'es'): SaintRecord[] {
  return executeSaintsSearch(saints, query, locale, { nameOnly: true })
}

/**
 * Búsqueda difusa para listas de texto simple (ej. POPULAR_PATRONS, POPULAR_MARIAN).
 */
export function fuzzySearchStrings(items: string[], query: string, locale: string = 'es'): string[] {
  const rawQ = (query || '').trim()
  if (!rawQ) return items

  const q = normalizeSearchText(rawQ)
  if (!q) return items

  const enriched = items.map((item) => {
    const formatted = formatSaintTitle(item, locale)
    return {
      original: item,
      formatted,
      normOriginal: normalizeSearchText(item),
      normFormatted: normalizeSearchText(formatted),
    }
  })

  const exact: string[] = []
  const seen = new Set<string>()
  const queryTokens = q.split(/\s+/).filter(Boolean)

  enriched.forEach((it) => {
    const matchesAllTokens = queryTokens.length > 0 && queryTokens.every(tok =>
      it.normOriginal.includes(tok) || it.normFormatted.includes(tok)
    )

    if (it.normOriginal.includes(q) || it.normFormatted.includes(q) || matchesAllTokens) {
      exact.push(it.original)
      seen.add(it.original)
    }
  })

  const fuse = new Fuse(enriched, {
    keys: [
      { name: 'normFormatted', weight: 0.7 },
      { name: 'normOriginal', weight: 0.7 },
      { name: 'formatted', weight: 0.5 },
      { name: 'original', weight: 0.5 },
    ],
    threshold: 0.45,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })

  const fuzzyResults = fuse.search(q)
  const results: string[] = [...exact]

  fuzzyResults.forEach((res) => {
    if (!seen.has(res.item.original)) {
      seen.add(res.item.original)
      results.push(res.item.original)
    }
  })

  return results
}

const KNOWN_PATRONAGES: Record<string, Record<string, string>> = {
  'Patrona de Venezuela': {
    it: 'Patrona del Venezuela',
    en: 'Patroness of Venezuela',
    pt: 'Padroeira da Venezuela',
    fr: 'Patronne du Venezuela',
    pl: 'Patronka Wenezueli'
  },
  'Patrona de Venezuela y de su pueblo': {
    it: 'Patrona del Venezuela',
    en: 'Patroness of Venezuela',
    pt: 'Padroeira da Venezuela',
    fr: 'Patronne du Venezuela',
    pl: 'Patronka Wenezueli'
  },
  'Patrono de los médicos': {
    it: 'Patrono dei medici',
    en: 'Patron of physicians',
    pt: 'Padroeiro dos médicos',
    fr: 'Patron des médecins',
    pl: 'Patron lekarzy'
  },
  'Patrona de los médicos': {
    it: 'Patrona dei medici',
    en: 'Patroness of physicians',
    pt: 'Padroeira dos médicos',
    fr: 'Patronne des médecins',
    pl: 'Patronka lekarzy'
  },
  'Patrona de América y México, protectora de los no nacidos.': {
    it: 'Patrona delle Americhe e del Messico, protettrice dei nascituri.',
    en: 'Patroness of the Americas and Mexico, protector of the unborn.',
    pt: 'Padroeira das Américas e do México, protetora dos nascituros.',
    fr: 'Patronne des Amériques et du Mexique, protectrice des enfants à naître.',
    pl: 'Patronka Ameryki i Meksyku, obrończyni nienarodzonych.'
  },
  'Patrono de las familias y de la Jornada Mundial de la Juventud.': {
    it: 'Patrono delle famiglie e della Giornata Mondiale della Gioventù.',
    en: 'Patron of families and World Youth Day.',
    pt: 'Padroeiro das famílias e da Jornada Mundial da Juventude.',
    fr: 'Patron des familles et des Journées Mondiales de la Jeunesse.',
    pl: 'Patron rodzin i Światowych Dni Młodzieży.'
  },
  'Patrono de la ecología, los animales y la paz.': {
    it: 'Patrono dell\'ecologia, degli animali e della pace.',
    en: 'Patron of ecology, animals, and peace.',
    pt: 'Padroeiro da ecologia, dos animais e da paz.',
    fr: 'Patron de l\'écologie, des animaux et de la paix.',
    pl: 'Patron ekologii, zwierząt i pokoju.'
  },
  'Patrona de las misiones y de los floristas.': {
    it: 'Patrona delle missioni e dei fioristi.',
    en: 'Patroness of missions and florists.',
    pt: 'Padroeira das missões e dos floristas.',
    fr: 'Patronne des missions et des fleuristes.',
    pl: 'Patronka misji i kwiaciarzy.'
  }
}

export function formatSaintPatronage(
  idOrName: string = '',
  formattedTitle: string = '',
  patronage?: string | null,
  locale: string = 'es'
): string {
  void idOrName;
  void formattedTitle;
  if (!patronage) return ''
  const trimmed = patronage.trim()
  if (locale === 'es') return trimmed

  if (KNOWN_PATRONAGES[trimmed]?.[locale]) {
    return KNOWN_PATRONAGES[trimmed][locale]
  }

  for (const [key, mapping] of Object.entries(KNOWN_PATRONAGES)) {
    if (trimmed.toLowerCase().includes(key.toLowerCase()) && mapping[locale]) {
      return mapping[locale]
    }
  }

  if (/venezuela/i.test(trimmed)) {
    if (locale === 'it') return 'Patrona del Venezuela'
    if (locale === 'en') return 'Patroness of Venezuela'
    if (locale === 'pt') return 'Padroeira da Venezuela'
    if (locale === 'fr') return 'Patronne du Venezuela'
    if (locale === 'pl') return 'Patronka Wenezueli'
  }

  if (/m[eé]dicos/i.test(trimmed)) {
    if (locale === 'it') return 'Patrono dei medici'
    if (locale === 'en') return 'Patron of physicians'
    if (locale === 'pt') return 'Padroeiro dos médicos'
    if (locale === 'fr') return 'Patron des médecins'
    if (locale === 'pl') return 'Patron lekarzy'
  }

  let res = trimmed
  if (locale === 'it') {
    res = res
      .replace(/^Patrona de las /i, 'Patrona delle ')
      .replace(/^Patrona de los /i, 'Patrona dei ')
      .replace(/^Patrona de la /i, 'Patrona della ')
      .replace(/^Patrona del /i, 'Patrona del ')
      .replace(/^Patrona de /i, 'Patrona di ')
      .replace(/^Patrono de las /i, 'Patrono delle ')
      .replace(/^Patrono de los /i, 'Patrono dei ')
      .replace(/^Patrono de la /i, 'Patrono della ')
      .replace(/^Patrono del /i, 'Patrono del ')
      .replace(/^Patrono de /i, 'Patrono di ')
      .replace(/^Protector de los /i, 'Protettore dei ')
      .replace(/^Protectora de los /i, 'Protettrice dei ')
      .replace(/^Abogado de los /i, 'Avvocato dei ')
      .replace(/ y de la paz/i, ' e della pace')
      .replace(/ y de la /i, ' e della ')
      .replace(/ y de los /i, ' e dei ')
      .replace(/ y de /i, ' e di ')
  } else if (locale === 'en') {
    res = res
      .replace(/^Patrona de (las?|los?|la|l)?\s*/i, 'Patroness of ')
      .replace(/^Patrono de (las?|los?|la|l)?\s*/i, 'Patron of ')
      .replace(/^Protector(a)? de (las?|los?|la|l)?\s*/i, 'Protector of ')
  } else if (locale === 'pt') {
    res = res
      .replace(/^Patrona de las /i, 'Padroeira das ')
      .replace(/^Patrona de los /i, 'Padroeira dos ')
      .replace(/^Patrona de la /i, 'Padroeira da ')
      .replace(/^Patrona del /i, 'Padroeira do ')
      .replace(/^Patrona de /i, 'Padroeira de ')
      .replace(/^Patrono de las /i, 'Padroeiro das ')
      .replace(/^Patrono de los /i, 'Padroeiro dos ')
      .replace(/^Patrono de la /i, 'Padroeiro da ')
      .replace(/^Patrono del /i, 'Padroeiro do ')
      .replace(/^Patrono de /i, 'Padroeiro de ')
  } else if (locale === 'fr') {
    res = res
      .replace(/^Patrona de (las|los) /i, 'Patronne des ')
      .replace(/^Patrona de la /i, 'Patronne de la ')
      .replace(/^Patrona del /i, 'Patronne du ')
      .replace(/^Patrona de /i, 'Patronne de ')
      .replace(/^Patrono de (las|los) /i, 'Patron des ')
      .replace(/^Patrono de la /i, 'Patron de la ')
      .replace(/^Patrono del /i, 'Patron du ')
      .replace(/^Patrono de /i, 'Patron de ')
  } else if (locale === 'pl') {
    res = res
      .replace(/^Patrona de (las?|los?|la|l)?\s*/i, 'Patronka ')
      .replace(/^Patrono de (las?|los?|la|l)?\s*/i, 'Patron ')
  }

  return res
}

const KNOWN_PRAYERS: Record<string, Record<string, string>> = {
  's-guadalupe': {
    es: `Virgen Santísima de Guadalupe, Madre del verdadero Dios por quien se vive.
En estos momentos, como hijos tuyos, nos postramos con devoción ante tu sagrada imagen.
Guarda a nuestras familias en la paz y la concordia cristiana,
protege el don divino de la vida desde su concepción,
consuela a los enfermos, a los afligidos y a los más necesitados,
y cobíjanos siempre bajo el manto bendito de tu protección maternal.
Santa María de Guadalupe, Reina de México y Emperatriz de América, ruega por nosotros. Amén.`,
    en: `Holy Virgin of Guadalupe, Mother of the true God for Whom we live.
As your children, we prostrate ourselves with devotion before your sacred image.
Guard our families in Christian peace and concord,
protect the divine gift of life from conception,
comfort the sick, the afflicted, and the needy,
and shelter us always beneath the holy mantle of your maternal protection.
Holy Mary of Guadalupe, Queen of Mexico and Empress of the Americas, pray for us. Amen.`,
    it: `Vergine Santissima di Guadalupe, Madre del vero Dio per cui si vive.
Come tuoi figli, ci prostriamo con devozione dinanzi alla tua sacra immagine.
Custodisci le nostre famiglie nella pace e nella concordia cristiana,
proteggi il dono divino della vita fin dal concepimento,
consola i malati, gli afflitti e i bisognosi,
e accoglici sempre sotto il manto benedetto della tua materna protezione.
Santa Maria di Guadalupe, Regina del Messico e Imperatrice delle Americhe, prega per noi. Amen.`,
    pt: `Santíssima Virgem de Guadalupe, Mãe do verdadeiro Deus por Quem se vive.
Como vossos filhos, nos prostramos com devoção diante da vossa sagrada imagem.
Guardai nossas famílias na paz e na concórdia cristã,
protegei o dom divino da vida desde a concepção,
consolai os enfermos, os aflitos e os mais necessitados,
e acolhei-nos sempre sob o manto bendito da vossa proteção maternal.
Santa Maria de Guadalupe, Rainha do México e Imperatriz das Américas, rogai por nós. Amém.`,
    fr: `Très Sainte Vierge de Guadalupe, Mère du vrai Dieu par Qui l'on vit.
Comme vos enfants, nous nous prosternons avec dévotion devant votre sainte image.
Gardez nos familles dans la paix et la concorde chrétienne,
protégez le don divin de la vie dès la conception,
consolez les malades, les affligés et les nécessiteux,
et abritez-nous toujours sous le manteau béni de votre maternelle protection.
Sainte Marie de Guadalupe, Reine du Mexique et Impératrice des Amériques, priez pour nous. Amen.`,
    pl: `Najświętsza Dziewico z Guadalupe, Matko prawdziwego Boga, dla Którego żyjemy.
Jako Twoje dzieci z nabożeństwem upadamy przed Twym świętym obrazem.
Strzeż naszych rodzin w chrześcijańskim pokoju i zgodzie,
chroń boski dar życia od poczęcia,
pocieszaj chorych, strapionych i potrzebujących,
i przygarnij nas pod błogosławiony płaszcz Twej macierzyńskiej opieki.
Święta Mario z Guadalupe, Królowo Meksyku i Cesarzowo Ameryk, módl się za nami. Amen.`
  },
  's-jp2': {
    es: `¡Oh San Juan Pablo II, vicario de Cristo y pastor incansable de la Iglesia!
Desde la ventana del cielo derrama tu bendición sobre nuestras familias, nuestros pueblos y la juventud del mundo.
Tú que proclamaste con valentía: "¡No tengáis miedo, abrid de par en par las puertas a Cristo!",
infunde en nuestros corazones el coraje de anunciar el Evangelio sin titubeos.
Intercede ante la Virgen María, a quien te consagraste con tu "Totus Tuus",
para que crezcamos en la fe, la esperanza y el amor fraternal. Amén.`,
    en: `O Saint John Paul II, vicar of Christ and untiring shepherd of the Church!
From heaven's window pour down your blessing upon our families, our nations, and the youth of the world.
You who proclaimed with courage: "Do not be afraid, open wide the doors to Christ!",
instill in our hearts the bravery to proclaim the Gospel without hesitation.
Intercede before the Virgin Mary, to whom you consecrated yourself with your "Totus Tuus",
that we may grow in faith, hope, and fraternal love. Amen.`,
    it: `O San Giovanni Paolo II, vicario di Cristo e pastore instancabile della Chiesa!
Dalla finestra del cielo effondi la tua benedizione sulle nostre famiglie, sui nostri popoli e sui giovani del mondo.
Tu che hai proclamato con coraggio: "Non abbiate paura, aprite, anzi, spalancate le porte a Cristo!",
infondi nei nostri cuori l'ardore di annunciare il Vangelo senza esitazione.
Intercedi presso la Vergine Maria, a cui ti sei consacrato con il tuo "Totus Tuus",
affinché cresciamo nella fede, nella speranza e nell'amore fraterno. Amen.`,
    pt: `Ó São João Paulo II, vigário de Cristo e pastor incansável da Igreja!
Da janela do céu derramai vossa bênção sobre nossas famílias, nossos povos e a juventude do mundo.
Vós que proclamastes com coragem: "Não tenhais medo, abri de par em par as portas a Cristo!",
infundi em nossos corações a coragem de anunciar o Evangelho sem hesitação.
Intercedei junto à Virgem Maria, a quem vos consagrastes com vosso "Totus Tuus",
para que cresçamos na fé, na esperança e no amor fraterno. Amém.`,
    fr: `Ô Saint Jean-Paul II, vicaire du Christ et pasteur infatigable de l'Église !
De la fenêtre du ciel, répands ta bénédiction sur nos familles, nos nations et la jeunesse du monde.
Toi qui as proclamé avec courage : "N'ayez pas peur, ouvrez toutes grandes les portes au Christ !",
mets dans nos cœurs le zèle d'annoncer l'Évangile sans hésitation.
Intercède auprès de la Vierge Marie, à qui tu t'es consacré avec ton "Totus Tuus",
afin que nous grandissions dans la foi, l'espérance et la charité fraternelle. Amen.`,
    pl: `O Święty Janie Pawle II, namiestniku Chrystusa i niestrudzony pasterzu Kościoła!
Z okna niebios ześlij swe błogosławieństwo na nasze rodziny, nasze narody i młodzież całego świata.
Ty, który odważnie wołałeś: "Nie lękajcie się, otwórzcie na oścież drzwi Chrystusowi!",
wlej w nasze serca męstwo głoszenia Ewangelii bez wahania.
Wstawiaj się u Maryi, której oddałeś się całkowicie przez "Totus Tuus",
abyśmy wzrastali w wierze, nadziei i braterskiej miłości. Amen.`
  },
  's-francisco': {
    es: `Señor, haz de mí un instrumento de tu paz:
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
    en: `Lord, make me an instrument of your peace:
where there is hatred, let me sow love;
where there is injury, pardon;
where there is doubt, faith;
where there is despair, hope;
where there is darkness, light;
where there is sadness, joy.
O Divine Master, grant that I may not so much seek to be consoled as to console,
to be understood as to understand,
to be loved as to love.
For it is in giving that we receive,
it is in pardoning that we are pardoned,
and it is in dying that we are born to eternal life. Amen.`,
    it: `Signore, fa' di me uno strumento della tua pace:
dove c'è odio, che io porti l'amore;
dove c'è offesa, il perdono;
dove c'è discordia, l'unione;
dove c'è dubbio, la fede;
dove c'è errore, la verità;
dove c'è disperazione, la speranza;
dove c'è tristezza, la gioia;
dove ci sono le tenebre, la luce.
O Maestro, fa' che io non cerchi tanto di essere consolato, quanto di consolare;
di essere compreso, quanto di comprendere;
di essere amato, quanto di amare.
Poiché è dando che si riceve,
perdonando che si è perdonati,
morendo che si risuscita a vita eterna. Amen.`,
    pt: `Senhor, fazei-me um instrumento de vossa paz:
onde houver ódio, que eu leve o amor;
onde houver ofensa, que eu leve o perdão;
onde houver discórdia, que eu leve a união;
onde houver dúvida, que eu leve a fé;
onde houver erro, que eu leve a verdade;
onde houver desespero, que eu leve a esperança;
onde houver tristeza, que eu leve a alegria;
onde houver trevas, que eu leve a luz.
Ó Mestre, fazei que eu procure mais consolar que ser consolado;
compreender que ser compreendido;
amar que ser amado.
Pois é dando que se recebe,
é perdoando que se é perdoado,
e é morrendo que se ressuscita para a vida eterna. Amém.`,
    fr: `Seigneur, fais de moi un instrument de ta paix :
là où est la haine, que je mette l'amour ;
là où est l'offense, que je mette le pardon ;
là où est la discorde, que je mette l'union ;
là où est l'erreur, que je mette la vérité ;
là où est le doute, que je mette la foi ;
là où est le désespoir, que je mette l'espérance ;
là où sont les ténèbres, que je mette la lumière ;
là où est la tristesse, que je mette la joie.
Ô Maître, que je ne cherche pas tant à être consolé qu'à consoler,
à être compris qu'à comprendre,
à être aimé qu'à aimer.
Car c'est en donnant que l'on reçoit,
c'est en pardonnant que l'on est pardonné,
c'est en mourant que l'on ressuscite à la vie éternelle. Amen.`,
    pl: `O Panie, uczyń ze mnie narzędzie Twego pokoju:
tam, gdzie jest nienawiść, niech sieję miłość;
tam, gdzie krzywda, przebaczenie;
tam, gdzie zwątpienie, wiarę;
tam, gdzie rozpacz, nadzieję;
tam, gdzie ciemność, światło;
tam, gdzie smutek, radość.
O Boski Mistrzu, spraw, abym nie tyle szukał pocieszenia, co pocieszał;
nie tyle szukał zrozumienia, co rozumiał;
nie tyle szukał miłości, co kochał.
Albowiem dając, otrzymujemy;
przebaczając, zyskujemy przebaczenie;
a umierając, rodzimy się do życia wiecznego. Amen.`
  },
  's-teresita': {
    es: `Santa Teresita del Niño Jesús y de la Santa Faz,
Doctora de la Iglesia y patrona de las misiones:
Tú que prometiste pasar tu cielo haciendo el bien en la tierra
y derramando una incesante lluvia de rosas sobre las almas,
alcánzame del Señor la gracia de amar con la sencillez, abandono y confianza de un niño pequeño.
Guíame por tu caminito de santidad cotidiana
para que toda mi vida sea una ofrenda agradable al amor misericordioso de Jesús. Amén.`,
    en: `Saint Thérèse of the Child Jesus and the Holy Face,
Doctor of the Church and patroness of the missions:
You who promised to spend your heaven doing good on earth,
letting fall a shower of roses upon souls:
obtain for me from the Lord the grace to love with simplicity, abandon, and trust of a little child.
Guide me along your Little Way of daily holiness
so that my whole life may be an offering pleasing to Jesus' merciful love. Amen.`,
    it: `Santa Teresa del Bambin Gesù e del Santo Volto,
Dottore della Chiesa e patrona delle missioni:
Tu che hai promesso di trascorrere il tuo cielo facendo del bene sulla terra
e facendo scendere una pioggia di rose sulle anime:
ottienimi dal Signore la grazia di amare con la semplicità, l'abbandono e la fiducia di un piccolo bambino.
Guidami lungo la tua piccola via di santità quotidiana
affinché tutta la mia vita sia un'offerta gradita all'amore misericordioso di Gesù. Amen.`,
    pt: `Santa Teresinha do Menino Jesus e da Sagrada Face,
Doutora da Igreja e padroeira das missões:
Vós que prometestes passar o vosso céu fazendo o bem sobre a terra
e derramando uma chuva de rosas sobre as almas:
alcançai-me do Senhor a graça de amar com a simplicidade, abandono e confiança de uma criancinha.
Guiai-me pelo vosso pequeno caminho de santidade cotidiana
para que toda a minha vida seja uma oferta agradável ao amor misericordioso de Jesus. Amém.`,
    fr: `Sainte Thérèse de l'Enfant-Jésus et de la Sainte-Face,
Docteur de l'Église et patronne des missions :
Toi qui as promis de passer ton ciel à faire du bien sur la terre
en répandant une pluie de roses sur les âmes :
obtiens-moi du Seigneur la grâce d'aimer avec la simplicité, l'abandon et la confiance d'un petit enfant.
Guide-moi sur ta petite voie de sainteté quotidienne
pour que toute ma vie soit une offrande agréable à l'amour miséricordieux de Jésus. Amen.`,
    pl: `Święta Tereso od Dzieciątka Jezus i Najświętszego Oblicza,
Doktorze Kościoła i patronko misji:
Ty, która obiecałaś spędzić swe niebo czyniąc dobro na ziemi
i zsyłając deszcz róż na dusze:
uproś mi u Pana łaskę miłowania z prostotą, oddaniem i ufnością małego dziecka.
Prowadź mnie swą małą drogą codziennej świętości,
aby całe moje życie stało się miłą ofiarą miłosiernej miłości Jezusa. Amen.`
  },
  'coromoto': {
    es: `Bella Señora María, Virgen Madre del Redentor y Patrona de Venezuela:
con filial afecto nos consagramos a tu maternal protección.
Renueva en nuestros corazones la fe viva que sembraste en el cacique Coromoto,
aleja de nuestras tierras la discordia y el odio,
y concédenos vivir en la concordia fraterna, la justicia y la paz de Jesucristo.
Nuestra Señora de Coromoto, renueva la fe en toda nuestra patria y en el mundo entero. Amén.`,
    en: `Beautiful Lady Mary, Virgin Mother of the Redeemer and Patroness of Venezuela:
with filial affection we consecrate ourselves to your maternal protection.
Renew in our hearts the living faith you planted in the chief Coromoto,
turn away from our lands all discord and hatred,
and grant us to live in fraternal concord, justice, and the peace of Jesus Christ.
Our Lady of Coromoto, renew the faith throughout our homeland and the whole world. Amen.`,
    it: `Bella Signora Maria, Vergine Madre del Redentore e Patrona del Venezuela:
con affetto filiale ci consacriamo alla tua materna protezione.
Rinnova nei nostri cuori la fede viva che hai seminato nel cacicco Coromoto,
allontana dalle nostre terre ogni discordia e odio,
e concedici di vivere nella concordia fraterna, nella giustizia e nella pace di Gesù Cristo.
Nostra Signora di Coromoto, rinnova la fede in tutta la nostra patria e nel mondo intero. Amen.`,
    pt: `Bela Senhora Maria, Virgem Mãe do Redentor e Padroeira da Venezuela:
com afeto filial nos consagramos à vossa maternal proteção.
Renovai em nossos corações a fé viva que semeastes no cacique Coromoto,
afastai de nossas terras a discórdia e o ódio,
e concedei-nos viver na concórdia fraterna, na justiça e na paz de Jesus Cristo.
Nossa Senhora de Coromoto, renovai a fé em toda a nossa pátria e no mundo inteiro. Amém.`,
    fr: `Belle Dame Marie, Vierge Mère du Rédempteur et Patronne du Venezuela :
avec une affection filiale, nous nous consacrons à votre maternelle protection.
Renouvelez en nos cœurs la foi vivante que vous avez semée chez le cacique Coromoto,
éloignez de nos terres toute discorde et haine,
et accordez-nous de vivre dans la concorde fraternelle, la justice et la paix de Jésus-Christ.
Notre-Dame de Coromoto, renouvelez la foi dans notre patrie et dans le monde entier. Amen.`,
    pl: `Piękna Pani Mario, Dziewico Matko Odkupiciela i Patronko Wenezueli:
z synowską miłością poświęcamy się Twojej macierzyńskiej opiece.
Odnów w naszych sercach żywą wiarę, którą zasiałaś u wodza Coromoto,
oddal od naszych ziem wszelką niezgodę i nienawiść,
i daj nam żyć w braterskiej zgodzie, sprawiedliwości i pokoju Jezusa Chrystusa.
Matko Boża z Coromoto, odnów wiarę w naszej ojczyźnie i na całym świecie. Amen.`
  }
}

export function formatSaintPrayer(
  idOrName: string,
  formattedTitle: string,
  prayer?: string | null,
  locale: string = 'es'
): string {
  if (locale === 'es') return prayer || ''

  if (KNOWN_PRAYERS[idOrName]?.[locale]) {
    return KNOWN_PRAYERS[idOrName][locale]
  }

  const lower = idOrName.toLowerCase()
  if (lower.includes('guadalupe') && KNOWN_PRAYERS['s-guadalupe']?.[locale]) {
    return KNOWN_PRAYERS['s-guadalupe'][locale]
  }
  if ((lower.includes('juan pablo') || lower.includes('john paul')) && KNOWN_PRAYERS['s-jp2']?.[locale]) {
    return KNOWN_PRAYERS['s-jp2'][locale]
  }
  if ((lower.includes('francisco') || lower.includes('francis')) && KNOWN_PRAYERS['s-francisco']?.[locale]) {
    return KNOWN_PRAYERS['s-francisco'][locale]
  }
  if ((lower.includes('teresita') || lower.includes('teresa de lisieux')) && KNOWN_PRAYERS['s-teresita']?.[locale]) {
    return KNOWN_PRAYERS['s-teresita'][locale]
  }
  if (lower.includes('coromoto') && KNOWN_PRAYERS['coromoto']?.[locale]) {
    return KNOWN_PRAYERS['coromoto'][locale]
  }

  if (prayer && !/\b(ruega por nosotros|Dios te salve|Virgen Santísima|Señor Dios|Señor Jesús|intercede por nosotros|glorioso|bienaventurado|alcánzanos|Amén)\b/i.test(prayer)) {
    return prayer
  }

  const prayerTemplates: Record<string, string> = {
    it: `O glorioso ${formattedTitle}, intercedi per noi presso il trono dell'Altissimo. Proteggi le nostre famiglie, donaci fortezza nella fede, speranza nelle prove e ardente carità verso i fratelli. Per Cristo nostro Signore. Amen.`,
    en: `O glorious ${formattedTitle}, intercede for us before the throne of the Almighty. Protect our families, grant us strength in faith, hope in trials, and fervent charity towards all. Through Christ our Lord. Amen.`,
    pt: `Ó glorioso ${formattedTitle}, intercedei por nós junto ao trono do Altíssimo. Protegei nossas famílias, dai-nos fortaleza na fé, esperança nas provações e ardente caridade para com todos. Por Cristo nosso Senhor. Amém.`,
    fr: `Ô glorieux ${formattedTitle}, intercède pour nous devant le trône du Très-Haut. Protège nos familles, donne-nous la force dans la foi, l'espérance dans les épreuves et une ardente charité envers tous. Par le Christ notre Seigneur. Amen.`,
    pl: `O chwalebny ${formattedTitle}, wstawiaj się za nami przed tronem Najwyższego. Strzeż naszych rodzin, obdarz nas siłą w wierze, nadzieją w doświadczeniach i żarliwą miłością do bliźnich. Przez Chrystusa, Pana naszego. Amen.`
  }

  return prayerTemplates[locale] || prayer || ''
}

export function formatSaintBiography(
  idOrName: string,
  formattedTitle: string,
  biography?: string | null,
  locale: string = 'es'
): string {
  if (locale === 'es') return biography || ''
  const lower = idOrName.toLowerCase()

  if (lower.includes('guadalupe')) {
    const bios: Record<string, string> = {
      en: 'Empress of the Americas. She appeared to St. Juan Diego on Tepeyac Hill in 1531, miraculously leaving her image imprinted on his tilma.',
      it: 'Imperatrice delle Americhe. Apparve a San Juan Diego sulla collina del Tepeyac nel 1531, lasciando la sua immagine miracolosamente impressa sulla tilma.',
      pt: 'Imperatriz das Américas. Apareceu a São Juan Diego na colina do Tepeyac em 1531, deixando sua imagem milagrosamente estampada em sua tilma.',
      fr: 'Impératrice des Amériques. Elle est apparue à saint Juan Diego sur la colline de Tepeyac en 1531, laissant son image miraculeusement imprimée sur sa tilma.',
      pl: 'Cesarzowa Ameryk. Ukazała się świętemu Janowi Diego na wzgórzu Tepeyac w 1531 roku, pozostawiając swój cudowny wizerunek na tilmie.'
    }
    if (bios[locale]) return bios[locale]
  }

  if (lower.includes('juan pablo') || lower.includes('jp2') || lower.includes('john paul')) {
    const bios: Record<string, string> = {
      en: 'The Pilgrim Pope. He led the Catholic Church for 26 years, carrying the message of Divine Mercy and hope to all corners of the world.',
      it: 'Il Papa pellegrino. Ha guidato la Chiesa Cattolica per 26 anni, portando il messaggio della Divina Misericordia e della speranza in ogni angolo della terra.',
      pt: 'O Papa peregrino. Conduziu a Igreja Católica durante 26 anos, levando a mensagem da Divina Misericórdia e a esperança a todos os cantos do mundo.',
      fr: 'Le Pape pèlerin. Il a guidé l\'Église catholique pendant 26 ans, portant le message de la Miséricorde divine et de l\'espérance aux quatre coins du monde.',
      pl: 'Papież pielgrzym. Prowadził Kościół katolicki przez 26 lat, niosąc orędzie Bożego Miłosierdzia i nadzieję do wszystkich zakątków świata.'
    }
    if (bios[locale]) return bios[locale]
  }

  if (lower.includes('francisco') || lower.includes('francis')) {
    const bios: Record<string, string> = {
      en: 'The Poverello of Assisi. He embraced evangelical poverty, founded the Franciscan order, and promoted peace and care for creation.',
      it: 'Il Poverello d\'Assisi. Rinunciò alle ricchezze per abbracciare la povertà evangelica, fondando l\'ordine francescano e promuovendo la pace e la custodia del creato.',
      pt: 'O Pobrezinho de Assis. Renunciou às suas riquezas para abraçar a pobreza evangélica, fundando a ordem franciscana e promovendo a paz e o cuidado da criação.',
      fr: 'Le Poverello d\'Assise. Il renonça à ses richesses pour embrasser la pauvreté évangélique, fondant l\'ordre franciscain et promouvant la paix et le soin de la création.',
      pl: 'Biedaczyna z Asyżu. Zrzekł się bogactwa, by przyjąć ubóstwo ewangeliczne, zakładając zakon franciszkanów oraz krzewiąc pokój i troskę o stworzenie.'
    }
    if (bios[locale]) return bios[locale]
  }

  if (lower.includes('teresita') || lower.includes('teresa de lisieux')) {
    const bios: Record<string, string> = {
      en: 'Doctor of the Church. Her spiritual "Little Way" teaches doing small things with great love and absolute trust in God.',
      it: 'Dottore della Chiesa. La sua "piccola via" spirituale insegna a fare piccole cose con immenso amore e assoluta fiducia in Dio.',
      pt: 'Doutora da Igreja. O seu "pequeno caminho" espiritual ensina a fazer as pequenas coisas com grande amor e absoluta confiança em Deus.',
      fr: 'Docteur de l\'Église. Sa "petite voie" spirituelle consiste à accomplir de petites choses avec un grand amour et une confiance absolue en Dieu.',
      pl: 'Doktor Kościoła. Jej duchowa "mała droga" uczy czynienia małych rzeczy z wielką miłością i bezgranicznym zaufaniem Bogu.'
    }
    if (bios[locale]) return bios[locale]
  }

  if (lower.includes('coromoto')) {
    const bios: Record<string, string> = {
      en: 'Patroness of Venezuela. In 1652, the Mother of God appeared to the indigenous chief Coromoto and his family, inviting them to receive baptism and embrace the Christian faith.',
      it: 'Patrona del Venezuela. Nel 1652 la Madre di Dio apparve al capo indigeno Coromoto e alla sua famiglia, invitandoli a ricevere il battesimo e ad abbracciare la fede cristiana.',
      pt: 'Padroeira da Venezuela. Em 1652, a Mãe de Deus apareceu ao cacique indígena Coromoto e sua família, convidando-os a receber o batismo e abraçar a fé cristã.',
      fr: 'Patronne du Venezuela. En 1652, la Mère de Dieu est apparue au chef indigène Coromoto et à sa famille, les invitant à recevoir le baptême et à embrasser la foi chrétienne.',
      pl: 'Patronka Wenezueli. W 1652 roku Matka Boża ukazała się wodzowi Coromoto i jego rodzinie, wzywając ich do przyjęcia chrztu świętego i wiary chrześcijańskiej.'
    }
    if (bios[locale]) return bios[locale]
  }

  if (biography && !/\b(apareció|nació|murió|doctora de la iglesia|fundó|papa|orden|se celebra)\b/i.test(biography)) {
    return biography
  }

  return biography || ''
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

/**
 * Fallback limpio con early return para traducciones de santos:
 * Garantiza que ningún santo devuelva datos vacíos seleccionando
 * en orden de prioridad: translation[locale] ?? translation['en'] ?? translation['es']
 */
function resolveSaintTranslation(
  translations: RawTranslation[] | undefined,
  locale: string
): RawTranslation | undefined {
  if (!translations || translations.length === 0) return undefined;
  const translation: Record<string, RawTranslation> = {};
  for (const t of translations) {
    if (t?.language_code) {
      translation[t.language_code] = t;
    }
  }
  return translation[locale] ?? translation['en'] ?? translation['es'] ?? translations[0];
}

/**
 * Consulta el catálogo de santos en Supabase uniendo saints_catalog y saints_translations,
 * con fallback limpio de traducción (locale -> en -> es).
 */
async function fetchSaintsCatalogFromDb(locale: string = 'es'): Promise<SaintRecord[]> {
  try {
    const resInitial = await supabase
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

    let data = resInitial.data
    const error = resInitial.error

    if ((error || !data || data.length === 0) && locale !== 'en') {
      const resEn = await supabase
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
        .eq('saints_translations.language_code', 'en')
        .order('feast_date', { ascending: true })
      if (!resEn.error && resEn.data && resEn.data.length > 0) {
        data = resEn.data
      }
    }

    if ((!data || data.length === 0) && locale !== 'es') {
      const resEs = await supabase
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
        .eq('saints_translations.language_code', 'es')
        .order('feast_date', { ascending: true })
      if (!resEs.error && resEs.data && resEs.data.length > 0) {
        data = resEs.data
      }
    }

    if (!data || data.length === 0) {
      return getLocalizedFallback(locale)
    }

    const rows = data as unknown as RawCatalogRow[]
    const records: SaintRecord[] = rows.map((item) => {
      const translation = resolveSaintTranslation(item.saints_translations, locale)
      const formattedTitle = formatSaintTitle(translation?.title || item.canonical_name, locale)
      const prayer = formatSaintPrayer(item.id, formattedTitle, translation?.prayer, locale)
      const biography = formatSaintBiography(item.id, formattedTitle, translation?.biography, locale)
      const patronage = formatSaintPatronage(item.id, formattedTitle, translation?.patronage, locale)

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

export const getSaintsCatalog = unstable_cache(
  async (locale: string = 'es'): Promise<SaintRecord[]> => {
    return fetchSaintsCatalogFromDb(locale)
  },
  ['saints_catalog_cache'],
  { revalidate: 86400, tags: ['saints', 'saints_catalog'] }
)

/**
 * Retorna el catálogo del santoral obtenido de Supabase y ordenado dinámicamente
 * a partir de la fecha de hoy ('MM-DD') en la zona horaria del usuario.
 */
export async function getChronologicalSaintsCatalog(locale: string = 'es', todayMMDD?: string): Promise<SaintRecord[]> {
  const catalog = await getSaintsCatalog(locale)
  return sortSaintsChronologically(catalog, todayMMDD)
}

/**
 * Consulta en la tabla saints_catalog de Supabase los santos cuya feast_date coincide con targetMMDD ('MM-DD').
 * Si hay múltiples coincidencias, prioriza la categoría mariana ('mariana') o selecciona uno al azar.
 */
export async function getFeastOfDayFromDb(
  dateMMDD: string,
  locale: string = 'es'
): Promise<{ saint: SaintRecord | null; count: number }> {
  try {
    const cleanMMDD = (dateMMDD || getTodayMMDD()).trim();
    const { data, error } = await supabase
      .from('saints_catalog')
      .select(`
        id,
        canonical_name,
        feast_date,
        category,
        image_url,
        saints_translations (
          language_code,
          title,
          biography,
          patronage,
          prayer
        )
      `)
      .eq('feast_date', cleanMMDD);

    if (error || !data || data.length === 0) {
      return { saint: null, count: 0 };
    }

    const rows = data as unknown as RawCatalogRow[];
    // Priorizar categoría mariana ('mariana') si existen múltiples festividades el mismo día
    const marian = rows.find(r => r.category === 'mariana');
    const selected = marian || rows[Math.floor(Math.random() * rows.length)];

    const translation = resolveSaintTranslation(selected.saints_translations, locale);
    const formattedTitle = formatSaintTitle(translation?.title || selected.canonical_name, locale);
    const prayer = formatSaintPrayer(selected.id, formattedTitle, translation?.prayer, locale);
    const biography = formatSaintBiography(selected.id, formattedTitle, translation?.biography, locale);
    const patronage = formatSaintPatronage(selected.id, formattedTitle, translation?.patronage, locale);

    const record: SaintRecord = {
      id: selected.id,
      canonical_name: selected.canonical_name,
      feast_date: selected.feast_date,
      category: selected.category,
      image_url: selected.image_url,
      saints_translations: (selected.saints_translations as unknown as SaintTranslationRecord[]) || [],
      title: formattedTitle,
      biography,
      patronage,
      prayer,
      language_code: translation?.language_code || locale,
      formattedDate: formatFeastDate(selected.feast_date, locale),
    };

    return { saint: record, count: rows.length };
  } catch (err) {
    console.warn('[LumenPax] Error consultando festividad del día en BD:', err);
    return { saint: null, count: 0 };
  }
}

/**
 * Selecciona el santo destacado para la Festividad del Día de forma sincrónica / reactiva:
 * 1. Busca en allSaints los que coinciden con targetMMDD ('MM-DD').
 * 2. Si hay múltiples, prioriza categoría 'mariana'; si no, elige uno al azar de los candidatos.
 * 3. Si no hay coincidencia (edge case sin santo para hoy):
 *    - Primero busca el Santo Patrono / Devoción Mariana del Altar del usuario.
 *    - Si no existe, recurre por defecto a la Virgen de Guadalupe.
 *    - Si todo falla, toma el primer santo del catálogo base.
 */
export interface HybridFeastResult {
  saint: SaintRecord;
  isExternal: boolean;
  source: 'database' | 'external_calapi' | 'liturgy_engine';
  celebrationRank?: string;
  seasonName?: string;
}

/**
 * MOTOR LITÚRGICO HÍBRIDO (365 DÍAS DE COBERTURA GARANTIZADA):
 * PASO A (Búsqueda Local):
 *   Busca primero en la tabla saints_catalog de Supabase (o en rawSaints) un santo
 *   cuya feast_date coincida con la fecha actual ('MM-DD').
 *   Si encuentra coincidencias, prioriza category === 'mariana' o muestra uno al azar.
 * PASO B (Salvavidas API Externa):
 *   Si la búsqueda local NO devuelve resultados para hoy (día vacío en la base de datos),
 *   hace un fetch rápido a una API litúrgica pública como Calapi (probando http://calapi.inmaculee.org/api/v0/day/YYYY-MM-DD
 *   con fallback a http://calapi.inadiutorium.cz y a la liturgia del día).
 *   Extrae el nombre de la celebración principal de la API y lo formatea de forma digna.
 *   (Nota: Para los datos de la API externa, no habrá biografía ni oración propia, solo la mención solemne de la festividad).
 */
export async function getHybridFeastOfDay(
  locale: string = 'es',
  targetDate?: Date,
  rawSaints?: SaintRecord[]
): Promise<HybridFeastResult> {
  const dateObj = targetDate || new Date();
  const year = dateObj.getFullYear();
  const monthStr = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dayStr = String(dateObj.getDate()).padStart(2, '0');
  const mmdd = `${monthStr}-${dayStr}`;
  const dateIso = `${year}-${monthStr}-${dayStr}`;

  // -------------------------------------------------------------
  // PASO A: Búsqueda Local en saints_catalog / rawSaints
  // -------------------------------------------------------------
  let localMatches: SaintRecord[] = [];
  if (Array.isArray(rawSaints) && rawSaints.length > 0) {
    localMatches = rawSaints.filter(s => s.feast_date === mmdd);
  }

  if (localMatches.length === 0) {
    try {
      const dbRes = await getFeastOfDayFromDb(mmdd, locale);
      if (dbRes.saint) {
        return {
          saint: dbRes.saint,
          isExternal: false,
          source: 'database'
        };
      }
    } catch (err) {
      console.warn('[saints/hybrid] Error consultando Supabase:', err);
    }
  } else {
    const marian = localMatches.find(s => s.category === 'mariana');
    const picked = marian || localMatches[Math.floor(Math.random() * localMatches.length)];
    return {
      saint: picked,
      isExternal: false,
      source: 'database'
    };
  }

  // -------------------------------------------------------------
  // PASO B: Salvavidas API Externa (Calapi & Liturgia Oficial)
  // -------------------------------------------------------------
  try {
    let externalTitle = '';
    let celebrationRank = '';
    let seasonName = '';

    // Intento 1: Calapi inmaculee (con timeout rápido de 1.5s)
    try {
      const controller1 = new AbortController();
      const tId1 = setTimeout(() => controller1.abort(), 1500);
      const resInmaculee = await fetch(`http://calapi.inmaculee.org/api/v0/day/${dateIso}`, {
        signal: controller1.signal,
        next: { revalidate: 86400 }
      });
      clearTimeout(tId1);
      if (resInmaculee.ok) {
        const json1 = await resInmaculee.json();
        const celeb = json1.celebrations?.[0];
        if (celeb?.title) {
          externalTitle = translateCelebrationTitle(celeb.title, locale);
          celebrationRank = translateRank(celeb.rank, locale);
          seasonName = json1.season || '';
        }
      }
    } catch {}

    // Intento 2: Calapi inadiutorium (con timeout de 2.5s)
    if (!externalTitle) {
      try {
        const controller2 = new AbortController();
        const tId2 = setTimeout(() => controller2.abort(), 2500);
        const resInadiutorium = await fetch(
          `http://calapi.inadiutorium.cz/api/v0/en/calendars/default/${year}/${parseInt(monthStr, 10)}/${parseInt(dayStr, 10)}`,
          {
            signal: controller2.signal,
            next: { revalidate: 86400 }
          }
        );
        clearTimeout(tId2);
        if (resInadiutorium.ok) {
          const json2 = await resInadiutorium.json();
          const celeb = json2.celebrations?.[0];
          if (celeb?.title) {
            externalTitle = translateCelebrationTitle(celeb.title, locale);
            celebrationRank = translateRank(celeb.rank, locale);
            seasonName = json2.season || '';
          }
        }
      } catch {}
    }

    // Intento 3: Liturgia diaria oficial ya traducida (Garantía de disponibilidad)
    if (!externalTitle) {
      const dailyLiturgy = await getDailyLiturgy(locale, dateObj);
      externalTitle = dailyLiturgy.celebrationTitle;
      celebrationRank = dailyLiturgy.celebrationRank || '';
      seasonName = dailyLiturgy.seasonName;
    }

    const formattedDate = formatFeastDate(mmdd, locale);

    const externalRecord: SaintRecord = {
      id: `calapi-${dateIso}`,
      canonical_name: externalTitle,
      feast_date: mmdd,
      category: 'liturgia',
      image_url: null,
      saints_translations: [],
      title: externalTitle,
      biography: '', // Sin biografía propia (API externa)
      patronage: celebrationRank || seasonName || 'Calendario Litúrgico Oficial',
      prayer: '',    // Sin oración propia (API externa)
      language_code: locale,
      formattedDate
    };

    return {
      saint: externalRecord,
      isExternal: true,
      source: 'external_calapi',
      celebrationRank,
      seasonName
    };
  } catch (err) {
    console.error('[saints/hybrid] Excepción en salvavidas litúrgico:', err);
    const fallback = rawSaints?.[0] || BASE_SAINTS_FALLBACK[0];
    return {
      saint: fallback,
      isExternal: false,
      source: 'database'
    };
  }
}

/**
 * Selecciona el santo destacado para la Festividad del Día de forma sincrónica / reactiva:
 * 1. Busca en allSaints los que coinciden con targetMMDD ('MM-DD').
 * 2. Si hay múltiples, prioriza categoría 'mariana'; si no, elige uno al azar de los candidatos.
 * 3. Si no hay coincidencia local:
 *    - Si se provee externalCelebrationTitle (de la API Calapi), genera la celebración externa digna.
 *    - Si no, busca el Santo Patrono del Altar o la Virgen de Guadalupe.
 */
export function selectFeastOfDaySaint(
  allSaints: SaintRecord[],
  targetMMDD: string,
  options?: {
    userPatronId?: string | null;
    userPatronTitle?: string | null;
    externalCelebrationTitle?: string | null;
    celebrationRank?: string | null;
  }
): { todaySaint: SaintRecord; isExactToday: boolean; isPatronFallback: boolean; isExternal: boolean } {
  const cleanMMDD = (targetMMDD || getTodayMMDD()).trim();
  const candidates = allSaints.filter(s => s.feast_date === cleanMMDD);

  // 1. Coincidencia en la base de datos local
  if (candidates.length > 0) {
    const marian = candidates.find(s => s.category === 'mariana');
    const picked = marian || candidates[Math.floor(Math.random() * candidates.length)] || candidates[0];
    return { todaySaint: picked, isExactToday: true, isPatronFallback: false, isExternal: false };
  }

  // 2. Celebración litúrgica externa obtenida de Calapi
  if (options?.externalCelebrationTitle) {
    const extRecord: SaintRecord = {
      id: `calapi-${cleanMMDD}`,
      canonical_name: options.externalCelebrationTitle,
      feast_date: cleanMMDD,
      category: 'liturgia',
      image_url: null,
      saints_translations: [],
      title: options.externalCelebrationTitle,
      biography: '',
      patronage: options.celebrationRank || 'Calendario Litúrgico Oficial',
      prayer: '',
      language_code: 'es',
    };
    return { todaySaint: extRecord, isExactToday: true, isPatronFallback: false, isExternal: true };
  }

  // 3. Fallback al patrono del altar
  if (options?.userPatronId || options?.userPatronTitle) {
    const patronId = options.userPatronId?.trim();
    const patronTitle = options.userPatronTitle?.trim().toLowerCase();

    const patronMatch = allSaints.find(s => {
      if (patronId && s.id === patronId) return true;
      if (patronTitle) {
        const sTitle = s.title.toLowerCase();
        const sCanon = s.canonical_name.toLowerCase();
        return sTitle === patronTitle || sCanon === patronTitle || sTitle.includes(patronTitle) || patronTitle.includes(sTitle);
      }
      return false;
    });

    if (patronMatch) {
      return { todaySaint: patronMatch, isExactToday: false, isPatronFallback: true, isExternal: false };
    }
  }

  // 4. Fallback a Virgen de Guadalupe
  const guadalupe = allSaints.find(s => 
    s.id === 's-guadalupe' || 
    s.canonical_name.toLowerCase().includes('guadalupe') || 
    s.title.toLowerCase().includes('guadalupe')
  );
  if (guadalupe) {
    return { todaySaint: guadalupe, isExactToday: false, isPatronFallback: false, isExternal: false };
  }

  // 5. Fallback de resguardo
  return { todaySaint: allSaints[0] || BASE_SAINTS_FALLBACK[0], isExactToday: false, isPatronFallback: false, isExternal: false };
}


function getLocalizedFallback(locale: string): SaintRecord[] {
  return BASE_SAINTS_FALLBACK.map(s => {
    const title = formatSaintTitle(s.title, locale)
    const biography = formatSaintBiography(s.id, title, s.biography, locale)
    const patronage = formatSaintPatronage(s.id, title, s.patronage, locale)
    const prayer = formatSaintPrayer(s.id, title, s.prayer, locale)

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
async function fetchSaintByIdFromDb(id: string, locale: string = 'es'): Promise<SaintRecord | null> {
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

    let { data } = await query.maybeSingle()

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

    const row = data as unknown as RawCatalogRow
    const translation = resolveSaintTranslation(row.saints_translations, locale)
    const formattedTitle = formatSaintTitle(translation?.title || row.canonical_name, locale)
    const prayer = formatSaintPrayer(row.id, formattedTitle, translation?.prayer, locale)
    const biography = formatSaintBiography(row.id, formattedTitle, translation?.biography, locale)
    const patronage = formatSaintPatronage(row.id, formattedTitle, translation?.patronage, locale)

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

export const getSaintById = unstable_cache(
  async (id: string, locale: string = 'es'): Promise<SaintRecord | null> => {
    return fetchSaintByIdFromDb(id, locale)
  },
  ['saint_by_id_cache'],
  { revalidate: 86400, tags: ['saints', 'saint_detail'] }
)
