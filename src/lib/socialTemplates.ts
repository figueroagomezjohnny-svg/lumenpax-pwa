import {
  SUPPORTED_LOCALES,
  LOCALE_NAMES,
  LOCALE_FLAGS,
  type SupportedLocale,
} from '@/i18n';

export { SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, type SupportedLocale };

export const CANONICAL_ORIGIN = 'https://www.lumenpax.org';
export const CANONICAL_DOMAIN = 'www.lumenpax.org';

/**
 * Biografía Oficial de LumenPax en los 15 idiomas vivos de la plataforma.
 * Base española:
 * "Santuario Digital y Red Global de Oración Católica 🕯️ Enciende tu cirio de 7 días y reza el Rosario gratis, sin registro ni anuncios. 🔗 www.lumenpax.org"
 */
export const OFFICIAL_BIO_15: Record<SupportedLocale, string> = {
  es: 'Santuario Digital y Red Global de Oración Católica 🕯️ Enciende tu cirio de 7 días y reza el Rosario gratis, sin registro ni anuncios. 🔗 www.lumenpax.org',
  en: 'Digital Sanctuary & Global Catholic Prayer Network 🕯️ Light a 7-day candle and pray the Rosary free, with no sign-up and no ads. 🔗 www.lumenpax.org',
  pt: 'Santuário Digital e Rede Global de Oração Católica 🕯️ Acenda sua vela de 7 dias e reze o Terço grátis, sem cadastro nem anúncios. 🔗 www.lumenpax.org',
  it: 'Santuario Digitale e Rete Globale di Preghiera Cattolica 🕯️ Accendi il cero di 7 giorni e prega il Rosario gratis, senza registro né pubblicità. 🔗 www.lumenpax.org',
  fr: 'Sanctuaire Numérique et Réseau Mondial de Prière Catholique 🕯️ Allumez un cierge de 7 jours et priez le Rosaire gratuitement, sans pub. 🔗 www.lumenpax.org',
  de: 'Digitales Heiligtum & Weltweites Katholisches Gebetsnetz 🕯️ Entzünde eine 7-Tage-Kerze & bete den Rosenkranz kostenlos, ohne Anmeldung. 🔗 www.lumenpax.org',
  pl: 'Cyfrowe Sanktuarium i Globalna Sieć Modlitwy Katolickiej 🕯️ Zapal 7-dniową świecę i módl się na Różańcu za darmo, bez rejestracji i reklam. 🔗 www.lumenpax.org',
  hr: 'Digitalno Svetište i Globalna Katolička Molitvena Mreža 🕯️ Upali 7-dnevnu svijeću i moli Krunicu besplatno, bez prijave i oglasa. 🔗 www.lumenpax.org',
  tl: 'Digital na Santuwaryo at Pandaigdigang Pananalanging Katoliko 🕯️ Magsindi ng 7-araw na kandila at magdasal ng Rosaryo nang libre, walang ads. 🔗 www.lumenpax.org',
  id: 'Santuari Digital & Jaringan Doa Katolik Global 🕯️ Nyalakan lilin 7 hari dan berdoa Rosario gratis, tanpa daftar dan tanpa iklan. 🔗 www.lumenpax.org',
  vi: 'Đền Thánh Số & Mạng Lưới Cầu Nguyện Công Giáo Toàn Cầu 🕯️ Thắp nến 7 ngày và lần chuỗi Mân Côi miễn phí, không đăng ký, không quảng cáo. 🔗 www.lumenpax.org',
  ko: '디지털 성당 & 세계 가톨릭 기도 네트워크 🕯️ 가입·광고 없이 7일 초를 밝히고 무료로 묵주기도를 바치세요. 🔗 www.lumenpax.org',
  ml: 'ഡിജിറ്റൽ സങ്കേതവും ആഗോള കത്തോലിക്കാ പ്രാർത്ഥനാ ശൃംഖലയും 🕯️ 7 ദിവസത്തെ തിരി തെളിക്കൂ, പരസ്യങ്ങളില്ലാതെ സൗജന്യമായി ജപമാല ചൊല്ലൂ. 🔗 www.lumenpax.org',
  sw: 'Patakatifu pa Kidijitali na Mtandao wa Sala Katoliki Duniani 🕯️ Washa mshumaa wa siku 7 na usali Rozari bure, bila usajili wala matangazo. 🔗 www.lumenpax.org',
  ht: 'Sanktwa Dijital ak Rezo Lapriyè Katolik Mondyal 🕯️ Limen yon bouji 7 jou epi resite Chaplè gratis, san enskripsyon ni reklam. 🔗 www.lumenpax.org',
};

export type SolarWaveId =
  | 'ola_1_asia_pacifico'
  | 'ola_2_europa_africa'
  | 'ola_3_americas';

export interface SolarWaveInfo {
  waveId: SolarWaveId;
  waveNumber: 1 | 2 | 3;
  waveLabel: string;
  regionLabel: string;
  localTargetTime: string;
  utcMinus4Time: string;
  isDualWave?: boolean;
  dualWaveNote?: string;
}

/**
 * Programación algorítmica de las 3 Olas Solares (objetivo 7:30 AM hora local)
 * con su equivalente exacto en UTC-4.
 */
export const SOLAR_WAVE_BY_LOCALE: Record<SupportedLocale, SolarWaveInfo> = {
  ko: {
    waveId: 'ola_1_asia_pacifico',
    waveNumber: 1,
    waveLabel: 'Ola 1 • Asia-Pacífico',
    regionLabel: 'Corea del Sur (KST)',
    localTargetTime: '7:30 AM KST (UTC+9)',
    utcMinus4Time: '18:30 (6:30 PM) UTC-4 (día anterior)',
  },
  tl: {
    waveId: 'ola_1_asia_pacifico',
    waveNumber: 1,
    waveLabel: 'Ola 1 • Asia-Pacífico',
    regionLabel: 'Filipinas (PHT)',
    localTargetTime: '7:30 AM PHT (UTC+8)',
    utcMinus4Time: '19:30 (7:30 PM) UTC-4 (día anterior)',
  },
  vi: {
    waveId: 'ola_1_asia_pacifico',
    waveNumber: 1,
    waveLabel: 'Ola 1 • Asia-Pacífico',
    regionLabel: 'Vietnam (ICT)',
    localTargetTime: '7:30 AM ICT (UTC+7)',
    utcMinus4Time: '20:30 (8:30 PM) UTC-4 (día anterior)',
  },
  id: {
    waveId: 'ola_1_asia_pacifico',
    waveNumber: 1,
    waveLabel: 'Ola 1 • Asia-Pacífico',
    regionLabel: 'Indonesia Occidental (WIB)',
    localTargetTime: '7:30 AM WIB (UTC+7)',
    utcMinus4Time: '20:30 (8:30 PM) UTC-4 (día anterior)',
  },
  ml: {
    waveId: 'ola_1_asia_pacifico',
    waveNumber: 1,
    waveLabel: 'Ola 1 • Asia-Pacífico',
    regionLabel: 'Kerala / India (IST)',
    localTargetTime: '7:30 AM IST (UTC+5:30)',
    utcMinus4Time: '22:00 (10:00 PM) UTC-4 (día anterior)',
  },
  sw: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 • Europa y África',
    regionLabel: 'África Oriental (EAT)',
    localTargetTime: '7:30 AM EAT (UTC+3)',
    utcMinus4Time: '00:30 AM UTC-4',
  },
  it: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 • Europa y África',
    regionLabel: 'Italia / Europa Central (CET/CEST)',
    localTargetTime: '7:30 AM CET/CEST (UTC+1/+2)',
    utcMinus4Time: '02:30 AM UTC-4 (01:30 AM en verano)',
  },
  fr: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 • Europa y África',
    regionLabel: 'Francia / Francofonía Europea (CET/CEST)',
    localTargetTime: '7:30 AM CET/CEST (UTC+1/+2)',
    utcMinus4Time: '02:30 AM UTC-4 (01:30 AM en verano)',
  },
  pl: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 • Europa y África',
    regionLabel: 'Polonia (CET/CEST)',
    localTargetTime: '7:30 AM CET/CEST (UTC+1/+2)',
    utcMinus4Time: '02:30 AM UTC-4 (01:30 AM en verano)',
  },
  de: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 • Europa y África',
    regionLabel: 'Alemania / Austria / Suiza (CET/CEST)',
    localTargetTime: '7:30 AM CET/CEST (UTC+1/+2)',
    utcMinus4Time: '02:30 AM UTC-4 (01:30 AM en verano)',
  },
  hr: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 • Europa y África',
    regionLabel: 'Croacia (CET/CEST)',
    localTargetTime: '7:30 AM CET/CEST (UTC+1/+2)',
    utcMinus4Time: '02:30 AM UTC-4 (01:30 AM en verano)',
  },
  es: {
    waveId: 'ola_2_europa_africa',
    waveNumber: 2,
    waveLabel: 'Ola 2 (Europa) + Ola 3 (Américas)',
    regionLabel: 'España e Hispanoamérica (Doble Ola)',
    localTargetTime: '7:30 AM CET (España) • 7:30 AM local (Américas)',
    utcMinus4Time: '02:30 AM UTC-4 (España) • 06:30–09:30 AM UTC-4 (Américas)',
    isDualWave: true,
    dualWaveNote:
      'Idioma puente en doble ola: Ola 2 Europa/España (7:30 AM CET = 02:30 AM UTC-4) y Ola 3 Américas (7:30 AM local = 06:30–09:30 AM UTC-4).',
  },
  pt: {
    waveId: 'ola_3_americas',
    waveNumber: 3,
    waveLabel: 'Ola 3 • Américas',
    regionLabel: 'Brasil (BRT)',
    localTargetTime: '7:30 AM BRT (UTC-3)',
    utcMinus4Time: '06:30 AM UTC-4',
  },
  ht: {
    waveId: 'ola_3_americas',
    waveNumber: 3,
    waveLabel: 'Ola 3 • Américas',
    regionLabel: 'Haití y Diáspora (HT)',
    localTargetTime: '7:30 AM HT (UTC-5/-4)',
    utcMinus4Time: '07:30–08:30 AM UTC-4',
  },
  en: {
    waveId: 'ola_3_americas',
    waveNumber: 3,
    waveLabel: 'Ola 3 • Américas (y Reino Unido)',
    regionLabel: 'Américas (EST/PST) y Reino Unido (GMT)',
    localTargetTime: '7:30 AM Américas (EST UTC-5 / PST UTC-8)',
    utcMinus4Time: '08:30–11:30 AM UTC-4 (y Reino Unido GMT = 03:30 AM UTC-4)',
  },
};

export type CampaignAngleId =
  | 'santuario_abierto'
  | 'kit_vigilia'
  | 'custodio_familiar';

export interface CampaignAngleMeta {
  id: CampaignAngleId;
  title: string;
  shortTitle: string;
  priceBadge: string;
  description: string;
  routeHint: string;
}

export const CAMPAIGN_ANGLES: Record<CampaignAngleId, CampaignAngleMeta> = {
  santuario_abierto: {
    id: 'santuario_abierto',
    title: 'Santuario Abierto (Alcance y Comunión Gratuita)',
    shortTitle: 'Santuario Abierto',
    priceBadge: '100% Gratuito • Sin registro',
    description:
      'Invita a encender un cirio de 7 días o rezar el Rosario en paz, gratis, sin registro ni anuncios.',
    routeHint: '/[locale]/intercesion o /[locale]/rezo',
  },
  kit_vigilia: {
    id: 'kit_vigilia',
    title: 'Kit de Vigilia y Recordatorio Imprimible 300 DPI',
    shortTitle: 'Kit de Vigilia',
    priceBadge: '$4,99 pago único',
    description:
      'Para familias en duelo, enfermedad o sacramentos que desean rezar juntas en una Sala Privada sin registro e imprimir su Recordatorio Litúrgico 300 DPI con código QR vivo.',
    routeHint: '/[locale]/comunidad',
  },
  custodio_familiar: {
    id: 'custodio_familiar',
    title: 'Custodio Familiar — Sostenimiento del Santuario',
    shortTitle: 'Custodio Familiar',
    priceBadge: '$7,99/mes o $69/año • 10 Llaves',
    description:
      'Explica con sobriedad cómo sostener el santuario sin anuncios habilita Audio Coral Offline ilimitado, Lámpara Continua, Arte Sacro 300 DPI y 10 Llaves Fraternas sin registro para la familia.',
    routeHint: '/[locale]/ajustes',
  },
};

export const CAMPAIGN_ANGLE_ORDER: readonly CampaignAngleId[] = [
  'santuario_abierto',
  'kit_vigilia',
  'custodio_familiar',
] as const;

export interface GenerateSocialCopyInput {
  angle: CampaignAngleId;
  locale: SupportedLocale;
  causeTitle?: string;
  causeId?: string;
}

export interface SocialCopyResult {
  angle: CampaignAngleId;
  locale: SupportedLocale;
  targetUrl: string;
  xTweet1: string;
  xTweet2: string;
  fbPost: string;
  fbFirstComment: string;
  pinterestTitle: string;
  pinterestDescription: string;
  instagramCaption: string;
}

interface AngleCopyTemplate {
  xTweet1: (causeLabel: string) => string;
  xTweet2: (url: string) => string;
  fbPost: (causeLabel: string) => string;
  fbFirstComment: (url: string) => string;
  pinterestTitle: string;
  pinterestDescription: (url: string, causeLabel: string) => string;
  instagramCaption: (causeLabel: string) => string;
}

interface LocaleSocialTemplates {
  defaultCauseLabel: string;
  santuario_abierto: AngleCopyTemplate;
  kit_vigilia: AngleCopyTemplate;
  custodio_familiar: AngleCopyTemplate;
}

function sanitizeCauseTitleForNoLink(raw?: string): string {
  if (!raw) return '';
  return raw
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/www\.\S+/gi, '')
    .replace(/#/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const TEMPLATES_BY_LOCALE: Record<SupportedLocale, LocaleSocialTemplates> = {
  es: {
    defaultCauseLabel: 'quienes hoy necesitan consuelo, fortaleza y oración',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Hoy unimos nuestro Rosario y encendemos un cirio de 7 días por ${cause}. En silencio, sin prisas, sin registro ni anuncios, toda la Iglesia ora junta. ¿Por quién quieres que oremos hoy contigo?`,
      xTweet2: (url) =>
        `Enciende gratis tu cirio de 7 días o reza el Santo Rosario en comunión aquí: ${url}`,
      fbPost: (cause) =>
        `🕯️ Oración en Comunión Universal\n\nHoy elevamos nuestra súplica por ${cause}. Si buscas un rincón de silencio y fe para rezar el Santo Rosario o encender un cirio de 7 días sin distracciones, anuncios ni registros, el santuario digital católico LumenPax permanece abierto las 24 horas para ti y tu parroquia.\n\nDeja tu intención en los comentarios para unirnos en oración.`,
      fbFirstComment: (url) =>
        `🕯️ Accede gratis al Santuario y deja tu intención o reza el Rosario aquí: ${url}`,
      pinterestTitle: 'Cirio Católico de 7 Días y Rosario Gratis Online — LumenPax',
      pinterestDescription: (url, cause) =>
        `Enciende gratis un cirio católico de 7 días y reza el Santo Rosario en silencio por ${cause}. Sin registro ni anuncios. Entra en ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Hoy encendemos un cirio de 7 días y rezamos en silencio por ${cause}.\n\nEn LumenPax puedes rezar el Santo Rosario o acompañar intenciones de todo el mundo totalmente gratis, sin registro y sin anuncios.\n\nDescubre el santuario en www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Cuando una familia atraviesa un duelo, una enfermedad o prepara un sacramento, poder rezar unida desde distintos hogares da mucha paz. ¿Sabías que puedes abrir una Sala Privada de Vigilia sin que nadie tenga que registrarse?',
      xTweet2: (url) =>
        `Conoce el Kit de Vigilia y Recordatorio Imprimible 300 DPI ($4,99 pago único): ${url}`,
      fbPost: () =>
        '🕊️ Kit de Vigilia Familiar y Recordatorio Litúrgico 300 DPI\n\nEn momentos de duelo, enfermedad o celebración de un sacramento, muchas familias viven lejos unas de otras. Con el Kit de Vigilia ($4,99 pago único) puedes abrir una Sala Privada sin registro para rezar el Rosario en vivo juntos, e imprimir un Recordatorio Litúrgico en alta resolución (300 DPI) con código QR vivo para la misa o velatorio.\n\nUn recurso sobrio y práctico para acompañar a los tuyos con dignidad.',
      fbFirstComment: (url) =>
        `🕊️ Prepara tu Sala Privada y Recordatorio Litúrgico 300 DPI aquí: ${url}`,
      pinterestTitle: 'Kit de Vigilia Familiar y Recordatorio Litúrgico 300 DPI con QR',
      pinterestDescription: (url) =>
        `Sala Privada de oración familiar sin registro y Recordatorio Litúrgico imprimible 300 DPI con código QR vivo ($4,99 pago único) para duelos, enfermedad o sacramentos. Detalles en ${url}`,
      instagramCaption: () =>
        '🕊️ Para acompañar a tu familia en un duelo, enfermedad o sacramento, incluso a la distancia.\n\nEl Kit de Vigilia ($4,99 pago único) ofrece una Sala Privada sin registro para rezar juntos y un Recordatorio Litúrgico imprimible a 300 DPI con código QR vivo.\n\nMás información en www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Mantener un santuario católico digital 100% libre de anuncios y rastreadores requiere cuidado constante. Quienes lo sostienen comparten 10 Llaves Fraternas sin registro con su familia. ¿Cómo prefieres acompañar tu oración diaria?',
      xTweet2: (url) =>
        `Conoce Custodio Familiar ($7,99/mes o $69/año • 10 Llaves) y sostén el santuario: ${url}`,
      fbPost: () =>
        '🛡️ Custodio Familiar: Sostén un Santuario Libre de Anuncios\n\nLumenPax nació para que la oración básica y el cirio de 7 días permanezcan siempre gratuitos y sin publicidad. Con Custodio Familiar ($7,99/mes o $69/año) ayudas a sostener la plataforma y habilitas herramientas prácticas para tu hogar: Audio Coral Offline ilimitado, Lámpara Continua, Arte Sacro a 300 DPI y 10 Llaves Fraternas para compartir con tus seres queridos sin necesidad de registro.',
      fbFirstComment: (url) =>
        `🛡️ Información sobre Custodio Familiar y sus 10 Llaves Fraternas: ${url}`,
      pinterestTitle: 'Custodio Familiar LumenPax — Audio Coral Offline y Arte Sacro 300 DPI',
      pinterestDescription: (url) =>
        `Sostén un santuario católico sin anuncios ($7,99/mes o $69/año) y habilita Audio Coral Offline, Lámpara Continua, Arte Sacro 300 DPI y 10 Llaves Fraternas sin registro: ${url}`,
      instagramCaption: () =>
        '🛡️ Sostener un espacio de oración sin anuncios ni algoritmos es una obra compartida.\n\nCustodio Familiar ($7,99/mes o $69/año) habilita Audio Coral Offline ilimitado, Lámpara Continua, Arte Sacro 300 DPI y 10 Llaves Fraternas sin registro para tu familia.\n\nConócelo en www.lumenpax.org',
    },
  },
  en: {
    defaultCauseLabel: 'all who need peace, strength, and prayer today',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Today we unite in the Holy Rosary and light a 7-day candle for ${cause}. Quietly, free of charge, with no sign-up and no ads, the Church prays together. Who are you holding in prayer today?`,
      xTweet2: (url) =>
        `Light your free 7-day candle or pray the Holy Rosary in communion here: ${url}`,
      fbPost: (cause) =>
        `🕯️ Prayer in Universal Communion\n\nToday we lift up in prayer ${cause}. If you are looking for a quiet space to pray the Holy Rosary or light a 7-day candle without ads, pop-ups, or registration, LumenPax remains open 24/7 for you and your parish.\n\nShare your prayer intention in the comments so we can pray together.`,
      fbFirstComment: (url) =>
        `🕯️ Enter the Sanctuary free and light a 7-day candle or pray the Rosary here: ${url}`,
      pinterestTitle: 'Free 7-Day Catholic Candle & Online Holy Rosary — LumenPax',
      pinterestDescription: (url, cause) =>
        `Light a free 7-day Catholic vigil candle and pray the Holy Rosary in peace for ${cause}. No sign-up, no ads. Visit ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Today we light a 7-day candle and pray quietly for ${cause}.\n\nOn LumenPax you can pray the Holy Rosary and join worldwide intentions completely free, with no sign-up and zero ads.\n\nVisit www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'When a family walks through bereavement, illness, or prepares for a sacrament, praying together across distances brings real comfort. Have you ever gathered loved ones in a Private Prayer Room with no sign-up required?',
      xTweet2: (url) =>
        `Explore the Vigil Kit & Printable 300 DPI Liturgical Keepsake ($4.99 one-time): ${url}`,
      fbPost: () =>
        '🕊️ Family Vigil Kit & Printable 300 DPI Liturgical Keepsake\n\nDuring bereavement, illness, or family sacraments, loved ones are often far apart. With the Vigil Kit ($4.99 one-time), you can open a Private Room with no registration so everyone can pray together, and print a 300 DPI Liturgical Keepsake featuring a live QR code for the service or memorial.\n\nA calm, dignified tool built for Catholic families.',
      fbFirstComment: (url) =>
        `🕊️ Set up your Private Vigil Room and 300 DPI Keepsake here: ${url}`,
      pinterestTitle: 'Catholic Family Vigil Kit & 300 DPI Printable Keepsake with Live QR',
      pinterestDescription: (url) =>
        `Private family prayer room with no sign-up and a printable 300 DPI Liturgical Keepsake with live QR code ($4.99 one-time) for bereavement, illness, or sacraments: ${url}`,
      instagramCaption: () =>
        '🕊️ Pray together as a family during bereavement, illness, or sacraments—even from afar.\n\nThe Vigil Kit ($4.99 one-time) includes a no-sign-up Private Prayer Room and a 300 DPI printable Liturgical Keepsake with a live QR code.\n\nLearn more at www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Keeping a digital Catholic sanctuary 100% free of ads and trackers takes steady care. Supporters receive 10 Fraternal Keys requiring no sign-up for their family. How do you guard silence during your daily prayer?',
      xTweet2: (url) =>
        `Learn about Family Custodian ($7.99/mo or $69/yr • 10 Keys) and support the sanctuary: ${url}`,
      fbPost: () =>
        '🛡️ Family Custodian: Sustain an Ad-Free Catholic Sanctuary\n\nLumenPax keeps basic prayer and 7-day candles permanently free and ad-free. With Family Custodian ($7.99/month or $69/year), you help sustain the sanctuary and unlock practical tools for home prayer: unlimited Offline Choral Audio, Continuous Lamp, 300 DPI Sacred Art downloads, and 10 Fraternal Keys with no registration needed for your family members.',
      fbFirstComment: (url) =>
        `🛡️ Details on Family Custodian and the 10 Fraternal Keys: ${url}`,
      pinterestTitle: 'LumenPax Family Custodian — Offline Choral Audio & 300 DPI Sacred Art',
      pinterestDescription: (url) =>
        `Support an ad-free Catholic sanctuary ($7.99/mo or $69/yr) and unlock Offline Choral Audio, Continuous Lamp, 300 DPI Sacred Art, and 10 no-signup Fraternal Keys: ${url}`,
      instagramCaption: () =>
        '🛡️ Sustaining a prayer space free of ads and algorithms is a shared commitment.\n\nFamily Custodian ($7.99/mo or $69/yr) unlocks unlimited Offline Choral Audio, Continuous Lamp, 300 DPI Sacred Art, and 10 no-sign-up Fraternal Keys for your household.\n\nExplore at www.lumenpax.org',
    },
  },
  pt: {
    defaultCauseLabel: 'todos os que hoje precisam de consolo, paz e oração',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Hoje rezamos o Terço em comunhão e acendemos uma vela de 7 dias por ${cause}. Em silêncio, grátis, sem cadastro e sem anúncios. Por quem você gostaria de rezar hoje conosco?`,
      xTweet2: (url) =>
        `Acenda gratuitamente sua vela de 7 dias ou reze o Terço em comunhão aqui: ${url}`,
      fbPost: (cause) =>
        `🕯️ Oração em Comunhão Universal\n\nHoje colocamos em oração ${cause}. Se você procura um espaço sereno para rezar o Santo Terço ou acender uma vela de 7 dias sem anúncios nem cadastro, o santuário católico LumenPax está aberto 24 horas para você e sua paróquia.\n\nDeixe sua intenção nos comentários para rezarmos juntos.`,
      fbFirstComment: (url) =>
        `🕯️ Entre gratuitamente no Santuário e acenda sua vela ou reze o Terço: ${url}`,
      pinterestTitle: 'Vela Católica de 7 Dias e Terço Online Grátis — LumenPax',
      pinterestDescription: (url, cause) =>
        `Acenda gratuitamente uma vela católica de 7 dias e reze o Terço em silêncio por ${cause}. Sem cadastro e sem anúncios. Acesse ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Hoje acendemos uma vela de 7 dias e rezamos em silêncio por ${cause}.\n\nNo LumenPax você pode rezar o Santo Terço e acompanhar intenções do mundo todo de graça, sem cadastro e sem anúncios.\n\nConheça em www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Quando uma família enfrenta o luto, uma doença ou prepara um sacramento, rezar junta mesmo à distância traz grande serenidade. Você já reuniu seus familiares em uma Sala Privada de Vigília sem precisar de cadastro?',
      xTweet2: (url) =>
        `Conheça o Kit de Vigília e Lembrança Imprimível 300 DPI ($4,99 pagamento único): ${url}`,
      fbPost: () =>
        '🕊️ Kit de Vigília Familiar e Lembrança Litúrgica 300 DPI\n\nEm momentos de luto, enfermidade ou celebração de sacramentos, muitas famílias estão em cidades diferentes. Com o Kit de Vigília ($4,99 pagamento único), você cria uma Sala Privada sem cadastro para rezarem juntos e imprime uma Lembrança Litúrgica em 300 DPI com QR Code ativo.\n\nUm recurso sóbrio e acolhedor para acompanhar sua família.',
      fbFirstComment: (url) =>
        `🕊️ Crie sua Sala Privada e prepare a Lembrança Litúrgica 300 DPI aqui: ${url}`,
      pinterestTitle: 'Kit de Vigília Familiar e Lembrança Litúrgica 300 DPI com QR',
      pinterestDescription: (url) =>
        `Sala Privada de oração familiar sem cadastro e Lembrança Litúrgica imprimível 300 DPI com QR Code vivo ($4,99 pagamento único) para luto, doença ou sacramentos: ${url}`,
      instagramCaption: () =>
        '🕊️ Reúna sua família em oração no luto, na doença ou nos sacramentos, mesmo à distância.\n\nO Kit de Vigília ($4,99 pagamento único) oferece Sala Privada sem cadastro e Lembrança Litúrgica em 300 DPI com QR Code vivo.\n\nSaiba mais em www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Manter um santuário católico digital 100% sem anúncios nem rastreadores exige dedicação contínua. Quem o sustenta recebe 10 Chaves Fraternas sem cadastro para a família. Como você cuida do silêncio na sua oração diária?',
      xTweet2: (url) =>
        `Conheça o Custódio Familiar ($7,99/mês ou $69/ano • 10 Chaves) e apoie o santuário: ${url}`,
      fbPost: () =>
        '🛡️ Custódio Familiar: Sustente um Santuário Sem Anúncios\n\nO LumenPax mantém a oração essencial e as velas de 7 dias sempre gratuitas e sem publicidade. Como Custódio Familiar ($7,99/mês ou $69/ano), você ajuda a manter a plataforma no ar e libera recursos práticos: Áudio Coral Offline ilimitado, Lâmpada Contínua, Arte Sacra em 300 DPI e 10 Chaves Fraternas sem cadastro para seus familiares.',
      fbFirstComment: (url) =>
        `🛡️ Detalhes sobre o Custódio Familiar e as 10 Chaves Fraternas: ${url}`,
      pinterestTitle: 'Custódio Familiar LumenPax — Áudio Coral Offline e Arte Sacra 300 DPI',
      pinterestDescription: (url) =>
        `Sustente um santuário católico sem anúncios ($7,99/mês ou $69/ano) e desbloqueie Áudio Coral Offline, Lâmpada Contínua, Arte Sacra 300 DPI e 10 Chaves Fraternas: ${url}`,
      instagramCaption: () =>
        '🛡️ Manter um espaço de oração sem anúncios nem algoritmos é uma obra compartilhada.\n\nO plano Custódio Familiar ($7,99/mês ou $69/ano) libera Áudio Coral Offline, Lâmpada Contínua, Arte Sacra 300 DPI e 10 Chaves Fraternas sem cadastro.\n\nVeja em www.lumenpax.org',
    },
  },
  it: {
    defaultCauseLabel: 'quanti oggi cercano conforto, forza e preghiera',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Oggi uniamo il nostro Rosario e accendiamo un cero di 7 giorni per ${cause}. In silenzio, gratis, senza registrazione né pubblicità. Per chi desideri che preghiamo insieme oggi?`,
      xTweet2: (url) =>
        `Accendi gratis il tuo cero di 7 giorni o prega il Santo Rosario in comunione qui: ${url}`,
      fbPost: (cause) =>
        `🕯️ Preghiera in Comunione Universale\n\nOggi affidiamo alla preghiera ${cause}. Se cerchi un luogo raccolto per pregare il Santo Rosario o accendere un cero di 7 giorni senza pubblicità né iscrizioni, il santuario digitale cattolico LumenPax è aperto 24 ore su 24 per te e la tua parrocchia.\n\nScrivi la tua intenzione nei commenti per unirci nella preghiera.`,
      fbFirstComment: (url) =>
        `🕯️ Entra gratuitamente nel Santuario e accendi un cero o prega il Rosario qui: ${url}`,
      pinterestTitle: 'Cero Cattolico di 7 Giorni e Rosario Online Gratis — LumenPax',
      pinterestDescription: (url, cause) =>
        `Accendi gratuitamente un cero cattolico di 7 giorni e prega il Santo Rosario in silenzio per ${cause}. Senza registrazione né pubblicità: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Oggi accendiamo un cero di 7 giorni e preghiamo in silenzio per ${cause}.\n\nSu LumenPax puoi pregare il Santo Rosario e condividere intenzioni da tutto il mondo gratuitamente, senza registrazione e senza pubblicità.\n\nScopri di più su www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Quando una famiglia vive un lutto, una malattia o si prepara a un sacramento, pregare insieme anche a distanza dona pace. Sapevi che puoi aprire una Sala Privata di Veglia senza alcuna registrazione?',
      xTweet2: (url) =>
        `Scopri il Kit di Veglia e Ricordino Stampabile 300 DPI ($4,99 pagamento unico): ${url}`,
      fbPost: () =>
        '🕊️ Kit di Veglia Familiare e Ricordino Liturgico 300 DPI\n\nNel lutto, nella malattia o in occasione di un sacramento, i familiari vivono spesso lontani. Con il Kit di Veglia ($4,99 pagamento unico) puoi aprire una Sala Privata senza registrazione per pregare il Rosario insieme e stampare un Ricordino Liturgico a 300 DPI con codice QR attivo.\n\nUno strumento sobrio e dignitoso per le famiglie.',
      fbFirstComment: (url) =>
        `🕊️ Prepara la tua Sala Privata e il Ricordino Liturgico 300 DPI qui: ${url}`,
      pinterestTitle: 'Kit di Veglia Familiare e Ricordino Liturgico 300 DPI con QR',
      pinterestDescription: (url) =>
        `Sala Privata di preghiera familiare senza iscrizione e Ricordino Liturgico stampabile 300 DPI con codice QR attivo ($4,99 pagamento unico): ${url}`,
      instagramCaption: () =>
        '🕊️ Accompagna la tua famiglia nel lutto, nella malattia o nei sacramenti, anche da lontano.\n\nIl Kit di Veglia ($4,99 pagamento unico) offre una Sala Privata senza registrazione e un Ricordino Liturgico stampabile a 300 DPI con QR attivo.\n\nMaggiori info su www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Mantenere un santuario cattolico digitale al 100% senza pubblicità né tracciamento richiede cura costante. Chi lo sostiene riceve 10 Chiavi Fraterne senza registrazione per i propri cari. Come custodisci il silenzio nella tua preghiera?',
      xTweet2: (url) =>
        `Scopri Custode Familiare ($7,99/mese o $69/anno • 10 Chiavi) e sostieni il santuario: ${url}`,
      fbPost: () =>
        '🛡️ Custode Familiare: Sostieni un Santuario Senza Pubblicità\n\nLumenPax mantiene gratuiti per sempre la preghiera di base e i ceri di 7 giorni. Con Custode Familiare ($7,99/mese o $69/anno) contribuisci al mantenimento del santuario e attivi strumenti pratici: Audio Corale Offline illimitato, Lampada Continua, Arte Sacra a 300 DPI e 10 Chiavi Fraterne senza registrazione per la famiglia.',
      fbFirstComment: (url) =>
        `🛡️ Informazioni su Custode Familiare e le 10 Chiavi Fraterne: ${url}`,
      pinterestTitle: 'Custode Familiare LumenPax — Audio Corale Offline e Arte Sacra 300 DPI',
      pinterestDescription: (url) =>
        `Sostieni un santuario cattolico senza pubblicità ($7,99/mese o $69/anno) con Audio Corale Offline, Lampada Continua, Arte Sacra 300 DPI e 10 Chiavi Fraterne: ${url}`,
      instagramCaption: () =>
        '🛡️ Custodire uno spazio di preghiera libero da pubblicità e algoritmi è un impegno condiviso.\n\nCustode Familiare ($7,99/mese o $69/anno) attiva Audio Corale Offline, Lampada Continua, Arte Sacra 300 DPI e 10 Chiavi Fraterne senza registrazione.\n\nScoprilo su www.lumenpax.org',
    },
  },
  fr: {
    defaultCauseLabel: 'tous ceux qui ont besoin de paix, de force et de prière aujourd’hui',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Aujourd’hui nous unissons notre Rosaire et allumons un cierge de 7 jours pour ${cause}. En silence, gratuitement, sans inscription et sans publicité. Pour qui souhaitez-vous que nous priions avec vous aujourd’hui ?`,
      xTweet2: (url) =>
        `Allumez gratuitement votre cierge de 7 jours ou priez le Chapelet en communion ici : ${url}`,
      fbPost: (cause) =>
        `🕯️ Prière en Communion Universelle\n\nAujourd’hui nous portons dans la prière ${cause}. Si vous cherchez un espace paisible pour prier le Chapelet ou allumer un cierge de 7 jours sans publicité ni inscription, le sanctuaire numérique catholique LumenPax reste ouvert 24h/24 pour vous et votre paroisse.\n\nConfiez votre intention en commentaire pour prier ensemble.`,
      fbFirstComment: (url) =>
        `🕯️ Entrez gratuitement dans le Sanctuaire et allumez un cierge ou priez le Rosaire : ${url}`,
      pinterestTitle: 'Cierge Catholique de 7 Jours & Rosaire Gratuit en Ligne — LumenPax',
      pinterestDescription: (url, cause) =>
        `Allumez gratuitement un cierge catholique de 7 jours et priez le Rosaire en silence pour ${cause}. Sans inscription ni publicité : ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Aujourd’hui nous allumons un cierge de 7 jours et prions en silence pour ${cause}.\n\nSur LumenPax, vous pouvez prier le Rosaire et rejoindre des intentions du monde entier gratuitement, sans inscription ni publicité.\n\nRendez-vous sur www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Lorsqu’une famille traverse un deuil, une maladie ou prépare un sacrement, prier ensemble malgré la distance apaise le cœur. Saviez-vous qu’il est possible d’ouvrir une Salle Privée de Veillée sans aucune inscription ?',
      xTweet2: (url) =>
        `Découvrez le Kit de Veillée & Souvenir Liturgique 300 DPI (4,99 $ paiement unique) : ${url}`,
      fbPost: () =>
        '🕊️ Kit de Veillée Familiale & Souvenir Liturgique 300 DPI\n\nDans l’épreuve du deuil, de la maladie ou lors d’un sacrement, les familles sont parfois dispersées. Avec le Kit de Veillée (4,99 $ paiement unique), vous ouvrez une Salle Privée sans inscription pour prier ensemble et imprimez un Souvenir Liturgique en 300 DPI avec QR code actif.\n\nUn outil sobre et digne au service des familles.',
      fbFirstComment: (url) =>
        `🕊️ Préparez votre Salle Privée et votre Souvenir Liturgique 300 DPI ici : ${url}`,
      pinterestTitle: 'Kit de Veillée Familiale & Souvenir Liturgique 300 DPI avec QR',
      pinterestDescription: (url) =>
        `Salle Privée de prière familiale sans inscription et Souvenir Liturgique imprimable 300 DPI avec QR code actif (4,99 $ paiement unique) : ${url}`,
      instagramCaption: () =>
        '🕊️ Priez en famille dans le deuil, la maladie ou les sacrements, même à distance.\n\nLe Kit de Veillée (4,99 $ paiement unique) offre une Salle Privée sans inscription et un Souvenir Liturgique imprimable en 300 DPI avec QR code actif.\n\nPlus de détails sur www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Maintenir un sanctuaire catholique numérique 100 % sans publicité ni traceurs demande un soin constant. Ceux qui le soutiennent partagent 10 Clés Fraternelles sans inscription avec leur famille. Comment préservez-vous le silence de votre prière ?',
      xTweet2: (url) =>
        `Découvrez Gardien Familial (7,99 $/mois ou 69 $/an • 10 Clés) et soutenez le sanctuaire : ${url}`,
      fbPost: () =>
        '🛡️ Gardien Familial : Soutenez un Sanctuaire Sans Publicité\n\nLumenPax garde la prière de base et les cierges de 7 jours gratuits à jamais. Avec Gardien Familial (7,99 $/mois ou 69 $/an), vous soutenez l’infrastructure sans pub et débloquez des outils pratiques : Audio Choral Hors Ligne illimité, Lampe Continue, Art Sacré 300 DPI et 10 Clés Fraternelles sans inscription pour vos proches.',
      fbFirstComment: (url) =>
        `🛡️ Détails sur Gardien Familial et ses 10 Clés Fraternelles : ${url}`,
      pinterestTitle: 'Gardien Familial LumenPax — Audio Choral Hors Ligne & Art Sacré 300 DPI',
      pinterestDescription: (url) =>
        `Soutenez un sanctuaire catholique sans publicité (7,99 $/mois ou 69 $/an) et accédez à l’Audio Choral Hors Ligne, la Lampe Continue, l’Art Sacré 300 DPI et 10 Clés Fraternelles : ${url}`,
      instagramCaption: () =>
        '🛡️ Préserver un lieu de prière sans publicité ni algorithmes est une œuvre partagée.\n\nGardien Familial (7,99 $/mois ou 69 $/an) ouvre l’Audio Choral Hors Ligne, la Lampe Continue, l’Art Sacré 300 DPI et 10 Clés Fraternelles sans inscription.\n\nDécouvrez-le sur www.lumenpax.org',
    },
  },
  de: {
    defaultCauseLabel: 'alle, die heute Trost, Kraft und Gebet brauchen',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Heute beten wir gemeinsam den Rosenkranz und entzünden eine 7-Tage-Kerze für ${cause}. Still, kostenlos, ohne Anmeldung und ohne Werbung. Für wen dürfen wir heute mit dir beten?`,
      xTweet2: (url) =>
        `Entzünde kostenlos deine 7-Tage-Kerze oder bete den Rosenkranz in Gemeinschaft hier: ${url}`,
      fbPost: (cause) =>
        `🕯️ Gebet in weltweiter Gemeinschaft\n\nHeute schließen wir ${cause} in unser Gebet ein. Wer einen ruhigen Ort sucht, um ohne Werbung oder Registrierung den Rosenkranz zu beten oder eine 7-Tage-Kerze zu entzünden, findet im digitalen katholischen Heiligtum LumenPax rund um die Uhr offenen Zugang.\n\nSchreibe dein Anliegen gerne in die Kommentare.`,
      fbFirstComment: (url) =>
        `🕯️ Betritt kostenlos das Heiligtum und entzünde eine Kerze oder bete den Rosenkranz: ${url}`,
      pinterestTitle: 'Kostenlose 7-Tage-Kerze & Online-Rosenkranz — LumenPax',
      pinterestDescription: (url, cause) =>
        `Entzünde kostenlos eine katholische 7-Tage-Kerze und bete den Rosenkranz in Stille für ${cause}. Ohne Anmeldung und ohne Werbung: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Heute entzünden wir eine 7-Tage-Kerze und beten still für ${cause}.\n\nAuf LumenPax kannst du den Rosenkranz beten und weltweite Anliegen kostenlos begleiten — ohne Anmeldung und ohne Werbung.\n\nMehr auf www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Wenn eine Familie Trauer, Krankheit oder ein Sakrament erlebt, schenkt gemeinsames Gebet über Entfernungen hinweg tiefen Frieden. Wusstest du, dass ihr einen privaten Gebetsraum ganz ohne Anmeldung öffnen könnt?',
      xTweet2: (url) =>
        `Entdecke das Vigil-Kit & druckbare 300-DPI-Gebetsbild ($4,99 einmalig): ${url}`,
      fbPost: () =>
        '🕊️ Familien-Vigil-Kit & druckbares 300-DPI-Erinnerungsbild\n\nBei Trauer, Krankheit oder Sakramenten leben Angehörige oft weit verstreut. Mit dem Vigil-Kit ($4,99 einmalig) öffnest du einen privaten Gebetsraum ohne Registrierung und erhältst ein liturgisches Erinnerungsbild in 300 DPI mit aktivem QR-Code zum Ausdrucken.\n\nEine würdige, schlichte Hilfe für katholische Familien.',
      fbFirstComment: (url) =>
        `🕊️ Erstelle deinen privaten Gebetsraum und das 300-DPI-Erinnerungsbild hier: ${url}`,
      pinterestTitle: 'Familien-Vigil-Kit & 300-DPI-Gebetsbild mit Live-QR drucken',
      pinterestDescription: (url) =>
        `Privater Familien-Gebetsraum ohne Anmeldung und druckbares 300-DPI-Erinnerungsbild mit QR-Code ($4,99 einmalig) für Trauer, Krankheit oder Sakramente: ${url}`,
      instagramCaption: () =>
        '🕊️ Gemeinsam als Familie beten bei Trauer, Krankheit oder Sakramenten — auch über große Distanz.\n\nDas Vigil-Kit ($4,99 einmalig) bietet einen privaten Gebetsraum ohne Anmeldung und ein 300-DPI-Erinnerungsbild mit Live-QR.\n\nInfos unter www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Ein digitales katholisches Heiligtum dauerhaft ohne Werbung und Tracker zu betreiben braucht verlässliche Pflege. Förderer teilen 10 Familienschlüssel ohne Anmeldung mit ihren Liebsten. Wie bewahrst du Stille im täglichen Gebet?',
      xTweet2: (url) =>
        `Entdecke Familienhüter ($7,99/Monat oder $69/Jahr • 10 Schlüssel) und unterstütze das Heiligtum: ${url}`,
      fbPost: () =>
        '🛡️ Familienhüter: Ein werbefreies Heiligtum mittragen\n\nLumenPax hält das Grundgebet und 7-Tage-Kerzen dauerhaft kostenlos und werbefrei. Mit Familienhüter ($7,99/Monat oder $69/Jahr) trägst du den Betrieb mit und erhältst praktische Werkzeuge: unbegrenztes Offline-Choraudio, Ewiges Licht, sakrale Kunst in 300 DPI und 10 Familienschlüssel ohne Anmeldung.',
      fbFirstComment: (url) =>
        `🛡️ Informationen zu Familienhüter und den 10 Familienschlüsseln: ${url}`,
      pinterestTitle: 'LumenPax Familienhüter — Offline-Choraudio & Sakrale Kunst 300 DPI',
      pinterestDescription: (url) =>
        `Unterstütze ein werbefreies katholisches Heiligtum ($7,99/Monat oder $69/Jahr) und nutze Offline-Choraudio, Ewiges Licht, 300-DPI-Kunst und 10 Familienschlüssel: ${url}`,
      instagramCaption: () =>
        '🛡️ Einen Gebetsraum ohne Werbung und Algorithmen zu bewahren ist eine gemeinsame Aufgabe.\n\nFamilienhüter ($7,99/Monat oder $69/Jahr) schaltet Offline-Choraudio, Ewiges Licht, 300-DPI-Kunst und 10 Schlüssel ohne Anmeldung frei.\n\nMehr auf www.lumenpax.org',
    },
  },
  pl: {
    defaultCauseLabel: 'wszystkich, którzy dziś potrzebują pokoju, siły i modlitwy',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Dziś łączymy się na Różańcu i zapalamy 7-dniową świecę w intencji: ${cause}. W ciszy, za darmo, bez rejestracji i reklam. Za kogo chcesz, abyśmy dziś modlili się razem z Tobą?`,
      xTweet2: (url) =>
        `Zapal bezpłatnie 7-dniową świecę lub odmów Różaniec we wspólnocie tutaj: ${url}`,
      fbPost: (cause) =>
        `🕯️ Modlitwa we Wspólnocie Powszechnej\n\nDziś otaczamy modlitwą: ${cause}. Jeśli szukasz spokojnego miejsca, aby odmówić Różaniec lub zapalić 7-dniową świecę bez reklam i rejestracji, cyfrowe sanktuarium katolickie LumenPax jest otwarte całą dobę dla Ciebie i Twojej parafii.\n\nZostaw swoją intencję w komentarzu, abyśmy modlili się razem.`,
      fbFirstComment: (url) =>
        `🕯️ Wejdź bezpłatnie do Sanktuarium i zapal świecę lub odmów Różaniec tutaj: ${url}`,
      pinterestTitle: 'Darmowa 7-dniowa Świeca Katolicka i Różaniec Online — LumenPax',
      pinterestDescription: (url, cause) =>
        `Zapal bezpłatnie 7-dniową świecę katolicką i odmów Różaniec w ciszy w intencji: ${cause}. Bez rejestracji i bez reklam: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Dziś zapalamy 7-dniową świecę i modlimy się w ciszy za ${cause}.\n\nW LumenPax możesz odmawiać Różaniec i wspierać intencje z całego świata zupełnie za darmo, bez rejestracji i reklam.\n\nOdwiedź www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Gdy rodzina przeżywa żałobę, chorobę lub przygotowuje się do sakramentu, wspólna modlitwa mimo odległości przynosi pokój. Czy wiesz, że można otworzyć Prywatny Pokój Czuwania bez zakładania konta?',
      xTweet2: (url) =>
        `Poznaj Zestaw Czuwania i Pamiątkę Liturgiczną 300 DPI ($4,99 jednorazowo): ${url}`,
      fbPost: () =>
        '🕊️ Rodzinny Zestaw Czuwania i Pamiątka Liturgiczna 300 DPI\n\nW czasie żałoby, choroby czy rodzinnych sakramentów bliscy często mieszkają daleko od siebie. Zestaw Czuwania ($4,99 jednorazowo) pozwala otworzyć Prywatny Pokój bez rejestracji do wspólnej modlitwy oraz wydrukować Pamiątkę Liturgiczną w 300 DPI z aktywnym kodem QR.\n\nProste i godne wsparcie dla rodzin.',
      fbFirstComment: (url) =>
        `🕊️ Przygotuj Prywatny Pokój Modlitwy i Pamiątkę 300 DPI tutaj: ${url}`,
      pinterestTitle: 'Rodzinny Zestaw Czuwania i Pamiątka Liturgiczna 300 DPI z QR',
      pinterestDescription: (url) =>
        `Prywatny pokój modlitwy rodzinnej bez rejestracji oraz pamiątka liturgiczna 300 DPI do druku z aktywnym kodem QR ($4,99 jednorazowo): ${url}`,
      instagramCaption: () =>
        '🕊️ Módlcie się razem jako rodzina w czasie żałoby, choroby lub sakramentów, nawet na odległość.\n\nZestaw Czuwania ($4,99 jednorazowo) to Prywatny Pokój bez rejestracji oraz pamiątka 300 DPI z aktywnym kodem QR.\n\nSzczegóły na www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Utrzymanie cyfrowego sanktuarium katolickiego w 100% bez reklam i śledzenia wymaga stałej troski. Wspierający otrzymują 10 Kluczy Braterskich bez rejestracji dla swojej rodziny. Jak dbasz o ciszę w codziennej modlitwie?',
      xTweet2: (url) =>
        `Poznaj Opiekuna Rodzinnego ($7,99/mies. lub $69/rok • 10 Kluczy) i wesprzyj sanktuarium: ${url}`,
      fbPost: () =>
        '🛡️ Opiekun Rodzinny: Wspieraj Sanktuarium Bez Reklam\n\nLumenPax zachowuje podstawową modlitwę i 7-dniowe świece zawsze za darmo i bez reklam. Dzięki Opiekunowi Rodzinnemu ($7,99/mies. lub $69/rok) pomagasz utrzymać sanktuarium i zyskujesz praktyczne narzędzia: nielimitowane Chorałowe Audio Offline, Wieczną Lampkę, Sztukę Sakralną 300 DPI oraz 10 Kluczy Braterskich bez rejestracji dla bliskich.',
      fbFirstComment: (url) =>
        `🛡️ Szczegóły o Opiekunie Rodzinnym i 10 Kluczach Braterskich: ${url}`,
      pinterestTitle: 'Opiekun Rodzinny LumenPax — Audio Offline i Sztuka Sakralna 300 DPI',
      pinterestDescription: (url) =>
        `Wesprzyj sanktuarium katolickie bez reklam ($7,99/mies. lub $69/rok) i odblokuj Chorałowe Audio Offline, Wieczną Lampkę, Sztukę 300 DPI oraz 10 Kluczy Braterskich: ${url}`,
      instagramCaption: () =>
        '🛡️ Utrzymanie przestrzeni modlitwy bez reklam i algorytmów jest wspólnym dziełem.\n\nOpiekun Rodzinny ($7,99/mies. lub $69/rok) daje Chorałowe Audio Offline, Wieczną Lampkę, Sztukę 300 DPI i 10 Kluczy bez rejestracji.\n\nWięcej na www.lumenpax.org',
    },
  },
  hr: {
    defaultCauseLabel: 'sve kojima su danas potrebni mir, snaga i molitva',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Danas sjedinjujemo svoju Krunicu i palimo 7-dnevnu svijeću za ${cause}. U tišini, besplatno, bez prijave i oglasa. Za koga želiš da danas molimo zajedno s tobom?`,
      xTweet2: (url) =>
        `Upali besplatno svoju 7-dnevnu svijeću ili moli Svetu Krunicu u zajedništvu ovdje: ${url}`,
      fbPost: (cause) =>
        `🕯️ Molitva u Sveopćem Zajedništvu\n\nDanas u molitvu stavljamo: ${cause}. Ako tražiš mirno mjesto za molitvu Krunice ili paljenje 7-dnevne svijeće bez oglasa i registracije, katoličko digitalno svetište LumenPax otvoreno je 24 sata dnevno za tebe i tvoju župu.\n\nNapiši svoju nakanu u komentarima kako bismo molili zajedno.`,
      fbFirstComment: (url) =>
        `🕯️ Uđi besplatno u Svetište i upali svijeću ili moli Krunicu ovdje: ${url}`,
      pinterestTitle: 'Besplatna 7-dnevna Katolička Svijeća i Krunica Online — LumenPax',
      pinterestDescription: (url, cause) =>
        `Besplatno upali 7-dnevnu katoličku svijeću i moli Krunicu u miru za ${cause}. Bez prijave i bez oglasa: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Danas palimo 7-dnevnu svijeću i molimo u tišini za ${cause}.\n\nNa LumenPaxu možeš moliti Krunicu i pratiti nakane iz cijelog svijeta potpuno besplatno, bez prijave i oglasa.\n\nPosjeti www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Kada obitelj prolazi kroz žalovanje, bolest ili priprema sakrament, zajednička molitva na daljinu donosi mir. Jesi li znao da možeš otvoriti Privatnu Sobu za Bdijenje bez ikakve registracije?',
      xTweet2: (url) =>
        `Upoznaj Komplet za Bdijenje i Liturgijsku Uspomenu 300 DPI ($4,99 jednokratno): ${url}`,
      fbPost: () =>
        '🕊️ Obiteljski Komplet za Bdijenje i Liturgijska Uspomena 300 DPI\n\nU trenucima žalovanja, bolesti ili sakramenata obitelji su često udaljene. S Kompletom za Bdijenje ($4,99 jednokratno) možeš otvoriti Privatnu Sobu bez registracije za zajedničku molitvu te ispisati Liturgijsku Uspomenu u 300 DPI s aktivnim QR kodom.\n\nTrijezan i dostojanstven alat za katoličke obitelji.',
      fbFirstComment: (url) =>
        `🕊️ Pripremi svoju Privatnu Sobu i Liturgijsku Uspomenu 300 DPI ovdje: ${url}`,
      pinterestTitle: 'Obiteljski Komplet za Bdijenje i Liturgijska Uspomena 300 DPI s QR-om',
      pinterestDescription: (url) =>
        `Privatna obiteljska soba za molitvu bez registracije i ispisiva Liturgijska Uspomena 300 DPI s aktivnim QR kodom ($4,99 jednokratno): ${url}`,
      instagramCaption: () =>
        '🕊️ Molite zajedno kao obitelj u žalovanju, bolesti ili sakramentima, čak i na daljinu.\n\nKomplet za Bdijenje ($4,99 jednokratno) donosi Privatnu Sobu bez prijave i Liturgijsku Uspomenu 300 DPI s aktivnim QR kodom.\n\nSaznaj više na www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Održavanje katoličkog digitalnog svetišta 100% bez oglasa i praćenja zahtijeva stalnu brigu. Podupiratelji dijele 10 Bratskih Ključeva bez prijave sa svojom obitelji. Kako čuvaš tišinu u svakodnevnoj molitvi?',
      xTweet2: (url) =>
        `Upoznaj Obiteljskog Čuvara ($7,99/mj ili $69/god • 10 Ključeva) i podrži svetište: ${url}`,
      fbPost: () =>
        '🛡️ Obiteljski Čuvar: Podrži Svetište Bez Oglasa\n\nLumenPax zauvijek čuva osnovnu molitvu i 7-dnevne svijeće besplatnima i bez reklama. S paketom Obiteljski Čuvar ($7,99/mj ili $69/god) pomažeš održavanju svetišta i dobivaš praktične alate: neograničeni Offline Koralni Zvuk, Vječno Svjetlo, Sakralnu Umjetnost 300 DPI i 10 Bratskih Ključeva bez prijave za obitelj.',
      fbFirstComment: (url) =>
        `🛡️ Detalji o Obiteljskom Čuvaru i 10 Bratskih Ključeva: ${url}`,
      pinterestTitle: 'Obiteljski Čuvar LumenPax — Offline Koralni Zvuk i Sakralna Umjetnost 300 DPI',
      pinterestDescription: (url) =>
        `Podrži katoličko svetište bez oglasa ($7,99/mj ili $69/god) i otključaj Offline Koralni Zvuk, Vječno Svjetlo, Umjetnost 300 DPI i 10 Bratskih Ključeva: ${url}`,
      instagramCaption: () =>
        '🛡️ Čuvanje molitvenog prostora bez oglasa i algoritama zajedničko je djelo.\n\nObiteljski Čuvar ($7,99/mj ili $69/god) omogućuje Offline Koralni Zvuk, Vječno Svjetlo, Umjetnost 300 DPI i 10 Ključeva bez registracije.\n\nPogledaj na www.lumenpax.org',
    },
  },
  tl: {
    defaultCauseLabel: 'lahat ng nangangailangan ng kapayapaan, lakas, at panalangin ngayon',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Ngayon ay nagkakaisa tayo sa Santo Rosaryo at nagsisindi ng 7-araw na kandila para sa ${cause}. Tahimik, libre, walang pagpaparehistro at walang ads. Sino ang nais mong ipagdasal natin ngayon?`,
      xTweet2: (url) =>
        `Magsindi ng libreng 7-araw na kandila o magdasal ng Santo Rosaryo nang may kaisahan dito: ${url}`,
      fbPost: (cause) =>
        `🕯️ Panalangin sa Pandaigdigang Kaisahan\n\nNgayon ay itinataas natin sa panalangin ang ${cause}. Kung naghahanap ka ng tahimik na lugar upang magdasal ng Santo Rosaryo o magsindi ng 7-araw na kandila nang walang ads o pagpaparehistro, bukas ang santuwaryong Katoliko na LumenPax 24/7 para sa iyo at sa iyong parokya.\n\nIbahagi ang iyong intensyon sa komento upang magkaisa tayo sa panalangin.`,
      fbFirstComment: (url) =>
        `🕯️ Pumasok nang libre sa Santuwaryo at magsindi ng kandila o magdasal ng Rosaryo dito: ${url}`,
      pinterestTitle: 'Libreng 7-Araw na Kandilang Katoliko at Online Rosaryo — LumenPax',
      pinterestDescription: (url, cause) =>
        `Magsindi ng libreng 7-araw na kandilang Katoliko at magdasal ng Santo Rosaryo para sa ${cause}. Walang sign-up at walang ads: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Ngayon ay nagsisindi tayo ng 7-araw na kandila at tahimik na nagdarasal para sa ${cause}.\n\nSa LumenPax, maaari kang magdasal ng Santo Rosaryo nang libre, walang sign-up at walang ads.\n\nBisitahin ang www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Kapag dumaraan ang pamilya sa pagdadalamhati, karamdaman, o paghahanda sa sakramento, malaking aliw ang sama-samang pagdarasal kahit magkalayo. Alam mo bang puwede kang magbukas ng Pribadong Silid ng Pagpupuyat nang walang sign-up?',
      xTweet2: (url) =>
        `Tuklasin ang Vigil Kit at Napi-print na 300 DPI Liturgical Keepsake ($4.99 isang bayad): ${url}`,
      fbPost: () =>
        '🕊️ Pampamilyang Vigil Kit at Napi-print na 300 DPI Liturgical Keepsake\n\nSa panahon ng pagdadalamhati, karamdaman, o mga sakramento, madalas na magkakalayo ang pamilya. Gamit ang Vigil Kit ($4.99 isang bayad), makapagbubukas ka ng Pribadong Silid nang walang pagpaparehistro upang magdasal nang sabay-sabay, at makapagpi-print ng 300 DPI Liturgical Keepsake na may live QR code.\n\nIsang payapa at marangal na kasangkapan para sa mga pamilyang Katoliko.',
      fbFirstComment: (url) =>
        `🕊️ Ihanda ang iyong Pribadong Silid at 300 DPI Keepsake dito: ${url}`,
      pinterestTitle: 'Pampamilyang Vigil Kit at 300 DPI Liturgical Keepsake na may Live QR',
      pinterestDescription: (url) =>
        `Pribadong silid-dasalan ng pamilya nang walang sign-up at napi-print na 300 DPI Liturgical Keepsake na may live QR code ($4.99 isang bayad): ${url}`,
      instagramCaption: () =>
        '🕊️ Magdasal bilang isang pamilya sa oras ng pagdadalamhati, karamdaman, o sakramento kahit nasa malayo.\n\nMay Pribadong Silid na walang sign-up at 300 DPI Liturgical Keepsake na may live QR ang Vigil Kit ($4.99 isang bayad).\n\nTingnan sa www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Ang pagpapanatili ng digital na santuwaryong Katoliko na 100% walang ads at trackers ay nangangailangan ng tapat na pag-aalaga. Ang mga tagasuporta ay nagbabahagi ng 10 Susi ng Pamilya nang walang sign-up. Paano mo pinananatili ang katahimikan sa iyong panalangin?',
      xTweet2: (url) =>
        `Alamin ang Family Custodian ($7.99/buwan o $69/taon • 10 Susi) at suportahan ang santuwaryo: ${url}`,
      fbPost: () =>
        '🛡️ Family Custodian: Suportahan ang Santuwaryong Walang Ads\n\nPinananatili ng LumenPax na libre at walang patalastas ang pangunahing panalangin at 7-araw na kandila. Sa Family Custodian ($7.99/buwan o $69/taon), nakatutulong ka sa pagpapatuloy ng santuwaryo at nabubuksan ang mga praktikal na gamit: walang limitasyong Offline Choral Audio, Tuloy-tuloy na Lampara, 300 DPI Sacred Art, at 10 Susi ng Pamilya nang walang sign-up.',
      fbFirstComment: (url) =>
        `🛡️ Mga detalye tungkol sa Family Custodian at 10 Susi ng Pamilya: ${url}`,
      pinterestTitle: 'LumenPax Family Custodian — Offline Choral Audio at 300 DPI Sacred Art',
      pinterestDescription: (url) =>
        `Suportahan ang santuwaryong Katoliko na walang ads ($7.99/buwan o $69/taon) at i-unlock ang Offline Choral Audio, Tuloy-tuloy na Lampara, 300 DPI Sacred Art, at 10 Susi: ${url}`,
      instagramCaption: () =>
        '🛡️ Ang pagpapanatili ng espasyo sa panalangin na walang ads at algorithm ay sama-samang gawain.\n\nAng Family Custodian ($7.99/buwan o $69/taon) ay nagbibigay ng Offline Choral Audio, Tuloy-tuloy na Lampara, 300 DPI Sacred Art, at 10 Susi nang walang sign-up.\n\nBisitahin ang www.lumenpax.org',
    },
  },
  id: {
    defaultCauseLabel: 'semua yang hari ini membutuhkan kedamaian, kekuatan, dan doa',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Hari ini kita bersatu dalam doa Rosario dan menyalakan lilin 7 hari untuk ${cause}. Dalam keheningan, gratis, tanpa daftar dan tanpa iklan. Untuk siapa kita berdoa bersama hari ini?`,
      xTweet2: (url) =>
        `Nyalakan lilin 7 hari gratis atau berdoa Rosario dalam persekutuan di sini: ${url}`,
      fbPost: (cause) =>
        `🕯️ Doa dalam Persekutuan Universal\n\nHari ini kita mendoakan ${cause}. Jika Anda mencari ruang tenang untuk berdoa Rosario atau menyalakan lilin 7 hari tanpa iklan maupun pendaftaran, santuari digital Katolik LumenPax terbuka 24 jam bagi Anda dan paroki.\n\nTuliskan intensi doa Anda di kolom komentar agar kita berdoa bersama.`,
      fbFirstComment: (url) =>
        `🕯️ Masuk gratis ke Santuari dan nyalakan lilin atau berdoa Rosario di sini: ${url}`,
      pinterestTitle: 'Lilin Katolik 7 Hari Gratis & Doa Rosario Online — LumenPax',
      pinterestDescription: (url, cause) =>
        `Nyalakan lilin Katolik 7 hari gratis dan berdoa Rosario dalam tenang untuk ${cause}. Tanpa daftar dan tanpa iklan: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Hari ini kita menyalakan lilin 7 hari dan berdoa dalam hening untuk ${cause}.\n\nDi LumenPax Anda dapat berdoa Rosario dan menyertai intensi seluruh dunia secara gratis, tanpa daftar dan tanpa iklan.\n\nKunjungi www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Saat keluarga menghadapi duka, sakit, atau persiapan sakramen, berdoa bersama meski berjauhan memberi ketenangan. Tahukah Anda bahwa Ruang Doa Pribadi bisa dibuka tanpa perlu mendaftar?',
      xTweet2: (url) =>
        `Kenali Kit Vigili & Kenang-kenangan Liturgi Cetak 300 DPI ($4,99 sekali bayar): ${url}`,
      fbPost: () =>
        '🕊️ Kit Vigili Keluarga & Kenang-kenangan Liturgi 300 DPI\n\nDalam masa duka, sakit, atau perayaan sakramen, anggota keluarga sering berada di tempat yang jauh. Dengan Kit Vigili ($4,99 sekali bayar), Anda dapat membuka Ruang Pribadi tanpa registrasi untuk berdoa bersama dan mencetak Kenang-kenangan Liturgi 300 DPI dengan kode QR aktif.\n\nSarana sederhana dan bermartabat bagi keluarga Katolik.',
      fbFirstComment: (url) =>
        `🕊️ Siapkan Ruang Doa Pribadi dan Kenang-kenangan 300 DPI di sini: ${url}`,
      pinterestTitle: 'Kit Vigili Keluarga & Kenang-kenangan Liturgi 300 DPI dengan QR',
      pinterestDescription: (url) =>
        `Ruang doa keluarga pribadi tanpa daftar dan Kenang-kenangan Liturgi siap cetak 300 DPI dengan kode QR aktif ($4,99 sekali bayar): ${url}`,
      instagramCaption: () =>
        '🕊️ Berdoa bersama keluarga dalam masa duka, sakit, atau sakramen meski berjauhan.\n\nKit Vigili ($4,99 sekali bayar) menyediakan Ruang Pribadi tanpa daftar dan Kenang-kenangan Liturgi 300 DPI dengan QR aktif.\n\nInfo lengkap di www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Menjaga santuari Katolik digital 100% bebas iklan dan pelacak membutuhkan perawatan rutin. Para pendukung berbagi 10 Kunci Persaudaraan tanpa daftar untuk keluarga mereka. Bagaimana Anda menjaga keheningan doa harian?',
      xTweet2: (url) =>
        `Pelajari Penjaga Keluarga ($7,99/bulan atau $69/tahun • 10 Kunci) dan dukung santuari: ${url}`,
      fbPost: () =>
        '🛡️ Penjaga Keluarga: Dukung Santuari Bebas Iklan\n\nLumenPax menjaga doa dasar dan lilin 7 hari tetap gratis serta bebas iklan. Dengan Penjaga Keluarga ($7,99/bulan atau $69/tahun), Anda ikut menopang santuari dan membuka alat praktis: Audio Paduan Suara Offline tanpa batas, Lampu Abadi, Seni Sakral 300 DPI, serta 10 Kunci Persaudaraan tanpa daftar bagi keluarga.',
      fbFirstComment: (url) =>
        `🛡️ Informasi Penjaga Keluarga dan 10 Kunci Persaudaraan: ${url}`,
      pinterestTitle: 'Penjaga Keluarga LumenPax — Audio Offline & Seni Sakral 300 DPI',
      pinterestDescription: (url) =>
        `Dukung santuari Katolik bebas iklan ($7,99/bln atau $69/thn) dan akses Audio Paduan Suara Offline, Lampu Abadi, Seni Sakral 300 DPI, serta 10 Kunci Persaudaraan: ${url}`,
      instagramCaption: () =>
        '🛡️ Menjaga ruang doa bebas iklan dan algoritma adalah karya bersama.\n\nPenjaga Keluarga ($7,99/bln atau $69/thn) membuka Audio Paduan Suara Offline, Lampu Abadi, Seni Sakral 300 DPI, dan 10 Kunci tanpa daftar.\n\nLihat di www.lumenpax.org',
    },
  },
  vi: {
    defaultCauseLabel: 'tất cả những ai hôm nay cần bình an, sức mạnh và lời cầu nguyện',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Hôm nay chúng ta hiệp ý lần chuỗi Mân Côi và thắp nến 7 ngày cầu cho ${cause}. Trong thinh lặng, miễn phí, không cần đăng ký hay quảng cáo. Hôm nay bạn muốn chúng ta cùng cầu nguyện cho ai?`,
      xTweet2: (url) =>
        `Thắp nến 7 ngày miễn phí hoặc lần chuỗi Mân Côi hiệp thông tại đây: ${url}`,
      fbPost: (cause) =>
        `🕯️ Cầu Nguyện Trong Hiệp Thông Phổ Quát\n\nHôm nay chúng ta hiệp ý cầu nguyện cho ${cause}. Nếu bạn tìm một góc tĩnh lặng để lần chuỗi Mân Côi hoặc thắp nến 7 ngày không quảng cáo, không cần đăng ký, Đền Thánh Số Công Giáo LumenPax luôn mở cửa 24/7 cho bạn và giáo xứ.\n\nHãy chia sẻ ý chỉ cầu nguyện ở phần bình luận để chúng ta cùng hiệp thông.`,
      fbFirstComment: (url) =>
        `🕯️ Vào Đền Thánh miễn phí để thắp nến hoặc lần chuỗi Mân Côi tại đây: ${url}`,
      pinterestTitle: 'Thắp Nến Công Giáo 7 Ngày & Lần Chuỗi Mân Côi Miễn Phí — LumenPax',
      pinterestDescription: (url, cause) =>
        `Thắp nến Công Giáo 7 ngày miễn phí và lần chuỗi Mân Côi trong thinh lặng cầu cho ${cause}. Không đăng ký, không quảng cáo: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Hôm nay chúng ta thắp nến 7 ngày và thinh lặng cầu nguyện cho ${cause}.\n\nTại LumenPax, bạn có thể lần chuỗi Mân Côi và hiệp ý toàn cầu hoàn toàn miễn phí, không đăng ký, không quảng cáo.\n\nTruy cập www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Khi gia đình trải qua tang chế, bệnh tật hay chuẩn bị bí tích, việc cùng cầu nguyện dù ở xa mang lại bình an sâu lắng. Bạn có biết mình có thể mở Phòng Cầu Nguyện Riêng mà không cần ai phải đăng ký không?',
      xTweet2: (url) =>
        `Khám phá Bộ Canh Thức & Tờ Tưởng Niệm In Ấn 300 DPI ($4,99 một lần): ${url}`,
      fbPost: () =>
        '🕊️ Bộ Canh Thức Gia Đình & Tờ Tưởng Niệm Phụng Vụ 300 DPI\n\nTrong lúc tang chế, đau ốm hay dịp lãnh nhận bí tích, người thân thường ở cách xa nhau. Với Bộ Canh Thức ($4,99 thanh toán một lần), bạn có thể mở Phòng Riêng không cần đăng ký để cùng cầu nguyện và in Tờ Tưởng Niệm độ phân giải 300 DPI kèm mã QR trực tiếp.\n\nMột phương tiện trang nghiêm và thiết thực cho gia đình Công Giáo.',
      fbFirstComment: (url) =>
        `🕊️ Chuẩn bị Phòng Riêng và Tờ Tưởng Niệm 300 DPI tại đây: ${url}`,
      pinterestTitle: 'Bộ Canh Thức Gia Đình & Tờ Tưởng Niệm 300 DPI Có Mã QR',
      pinterestDescription: (url) =>
        `Phòng cầu nguyện gia đình riêng tư không cần đăng ký và Tờ Tưởng Niệm Phụng Vụ in 300 DPI có mã QR trực tiếp ($4,99 một lần): ${url}`,
      instagramCaption: () =>
        '🕊️ Cùng gia đình cầu nguyện trong tang chế, bệnh tật hoặc dịp bí tích dù ở xa nhau.\n\nBộ Canh Thức ($4,99 một lần) gồm Phòng Riêng không đăng ký và Tờ Tưởng Niệm 300 DPI có mã QR.\n\nXem thêm tại www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Duy trì một Đền Thánh Số Công Giáo 100% không quảng cáo và không theo dõi đòi hỏi sự chăm chút bền bỉ. Người đồng hành chia sẻ 10 Chìa Khóa Gia Đình không cần đăng ký cho người thân. Bạn giữ sự tĩnh lặng khi cầu nguyện mỗi ngày thế nào?',
      xTweet2: (url) =>
        `Tìm hiểu Gói Bảo Trợ Gia Đình ($7,99/tháng hoặc $69/năm • 10 Chìa Khóa): ${url}`,
      fbPost: () =>
        '🛡️ Bảo Trợ Gia Đình: Gìn Giữ Đền Thánh Không Quảng Cáo\n\nLumenPax giữ việc cầu nguyện căn bản và nến 7 ngày luôn miễn phí, không quảng cáo. Với Gói Bảo Trợ Gia Đình ($7,99/tháng hoặc $69/năm), bạn góp phần duy trì đền thánh và mở khóa các công cụ hữu ích: Âm Thanh Ca Đoàn Offline không giới hạn, Đèn Chầu Liên Tục, Thánh Họa 300 DPI và 10 Chìa Khóa không cần đăng ký cho người thân.',
      fbFirstComment: (url) =>
        `🛡️ Thông tin Gói Bảo Trợ Gia Đình và 10 Chìa Khóa: ${url}`,
      pinterestTitle: 'Bảo Trợ Gia Đình LumenPax — Âm Thanh Offline & Thánh Họa 300 DPI',
      pinterestDescription: (url) =>
        `Đồng hành giữ Đền Thánh Công Giáo không quảng cáo ($7,99/tháng hoặc $69/năm) với Âm Thanh Ca Đoàn Offline, Đèn Chầu Liên Tục, Thánh Họa 300 DPI và 10 Chìa Khóa: ${url}`,
      instagramCaption: () =>
        '🛡️ Gìn giữ không gian cầu nguyện không quảng cáo và không thuật toán là công việc chung.\n\nGói Bảo Trợ Gia Đình ($7,99/tháng hoặc $69/năm) mở Âm Thanh Ca Đoàn Offline, Đèn Chầu Liên Tục, Thánh Họa 300 DPI và 10 Chìa Khóa không đăng ký.\n\nKhám phá tại www.lumenpax.org',
    },
  },
  ko: {
    defaultCauseLabel: '오늘 평화와 힘, 기도가 필요한 모든 분들',
    santuario_abierto: {
      xTweet1: (cause) =>
        `오늘 우리는 ${cause}을(를) 위해 함께 묵주기도를 바치고 7일 초를 밝힙니다. 회원가입도 광고도 없이 고요히 드리는 기도, 오늘 누구를 위해 함께 기도하기를 원하시나요?`,
      xTweet2: (url) =>
        `여기에서 무료로 7일 초를 밝히거나 묵주기도에 동참하세요: ${url}`,
      fbPost: (cause) =>
        `🕯️ 보편 교회와 함께하는 통공의 기도\n\n오늘 우리는 ${cause}을(를) 기억하며 기도합니다. 광고나 회원가입 없이 고요히 묵주기도를 바치거나 7일 초를 밝힐 수 있는 디지털 가톨릭 성당 LumenPax는 여러분과 본당을 위해 24시간 열려 있습니다.\n\n함께 기억할 기도 지향을 댓글로 나누어 주세요.`,
      fbFirstComment: (url) =>
        `🕯️ 무료로 성당에 입장하여 7일 초를 밝히고 묵주기도를 바치세요: ${url}`,
      pinterestTitle: '무료 7일 가톨릭 기도초 & 온라인 묵주기도 — LumenPax',
      pinterestDescription: (url, cause) =>
        `${cause}을(를) 위해 광고와 가입 없이 무료로 7일 기도초를 밝히고 묵주기도를 바치세요: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ 오늘 ${cause}을(를) 위해 7일 초를 밝히고 고요히 기도합니다.\n\nLumenPax에서는 회원가입이나 광고 없이 전 세계 신자들과 무료로 묵주기도를 바칠 수 있습니다.\n\n방문하기: www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        '가족이 장례, 병고, 또는 성사를 준비할 때 멀리 떨어져 있어도 함께 기도하면 큰 위로가 됩니다. 별도 가입 없이 가족 전용 비공개 기도방을 열 수 있다는 사실, 알고 계셨나요?',
      xTweet2: (url) =>
        `전례 밤샘 키트 & 300 DPI 인쇄용 기념 카드($4.99 일시불) 살펴보기: ${url}`,
      fbPost: () =>
        '🕊️ 가족 밤샘 기도 키트 & 300 DPI 인쇄용 전례 기념 카드\n\n장례나 투병, 가족 성사 때 멀리 떨어진 가족들이 한자리에 모이기 어려울 수 있습니다. 밤샘 키트($4.99 일시불)를 통해 가입 절차 없는 비공개 기도방에서 함께 기도하고, 실시간 QR 코드가 담긴 300 DPI 고해상도 전례 기념 카드를 인쇄할 수 있습니다.\n\n가톨릭 가정을 위한 단정하고 실용적인 도구입니다.',
      fbFirstComment: (url) =>
        `🕊️ 비공개 기도방 및 300 DPI 전례 기념 카드 준비하기: ${url}`,
      pinterestTitle: '가톨릭 가족 밤샘 기도 키트 & 300 DPI QR 전례 기념 카드',
      pinterestDescription: (url) =>
        `가입 없는 비공개 가족 기도방과 실시간 QR 코드가 포함된 300 DPI 인쇄용 전례 기념 카드($4.99 일시불): ${url}`,
      instagramCaption: () =>
        '🕊️ 장례, 병고, 성사의 순간에 멀리 떨어져 있어도 가족이 함께 기도할 수 있습니다.\n\n밤샘 키트($4.99 일시불)는 가입 없는 비공개 기도방과 실시간 QR이 담긴 300 DPI 전례 기념 카드를 제공합니다.\n\n자세히 보기: www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        '광고와 추적기 없는 100% 청정한 디지털 가톨릭 성당을 유지하려면 꾸준한 돌봄이 필요합니다. 후원자는 가족에게 가입 없는 10개의 형제 열쇠를 나눌 수 있습니다. 매일의 기도에서 침묵을 어떻게 지키시나요?',
      xTweet2: (url) =>
        `패밀리 커스토디언($7.99/월 또는 $69/년 • 열쇠 10개) 알아보기: ${url}`,
      fbPost: () =>
        '🛡️ 패밀리 커스토디언: 광고 없는 성당을 함께 지킵니다\n\nLumenPax는 기본 기도와 7일 초를 영원히 무료·무광고로 유지합니다. 패밀리 커스토디언($7.99/월 또는 $69/년)으로 성당 운영을 지원하시면 무제한 오프라인 성가 오디오, 상시 전례등, 300 DPI 성화, 그리고 가족을 위한 무가입 열쇠 10개를 사용하실 수 있습니다.',
      fbFirstComment: (url) =>
        `🛡️ 패밀리 커스토디언 및 10개 가족 열쇠 안내: ${url}`,
      pinterestTitle: 'LumenPax 패밀리 커스토디언 — 오프라인 성가 & 300 DPI 성화',
      pinterestDescription: (url) =>
        `광고 없는 가톨릭 성당($7.99/월 또는 $69/년)을 지원하고 오프라인 성가 오디오, 상시 전례등, 300 DPI 성화, 무가입 열쇠 10개를 이용하세요: ${url}`,
      instagramCaption: () =>
        '🛡️ 광고와 알고리즘 없는 기도 공간을 지키는 일은 함께 이루는 선한 돌봄입니다.\n\n패밀리 커스토디언($7.99/월 또는 $69/년)은 오프라인 성가 오디오, 상시 전례등, 300 DPI 성화, 무가입 열쇠 10개를 제공합니다.\n\n자세히 보기: www.lumenpax.org',
    },
  },
  ml: {
    defaultCauseLabel: 'ഇന്ന് സമാധാനവും ശക്തിയും പ്രാർത്ഥനയും ആവശ്യമുള്ള എല്ലാവരും',
    santuario_abierto: {
      xTweet1: (cause) =>
        `ഇന്ന് ${cause} എന്നിവർക്കായി നാം ജപമാല ചൊല്ലി 7 ദിവസത്തെ തിരി തെളിക്കുന്നു. പരസ്യങ്ങളില്ലാതെ, രജിസ്ട്രേഷനില്ലാതെ, സൗജന്യമായി സഭ ഒന്നിച്ചു പ്രാർത്ഥിക്കുന്നു. ഇന്ന് നിങ്ങൾ ആർക്കുവേണ്ടി പ്രാർത്ഥിക്കാൻ ആഗ്രഹിക്കുന്നു?`,
      xTweet2: (url) =>
        `സൗജന്യമായി 7 ദിവസത്തെ തിരി തെളിക്കാനും ജപമാല ചൊല്ലാനും ഇവിടെ പ്രവേശിക്കൂ: ${url}`,
      fbPost: (cause) =>
        `🕯️ ആഗോള പ്രാർത്ഥനാ കൂട്ടായ്മ\n\nഇന്ന് നാം ${cause} എന്നിവരെ പ്രാർത്ഥനയിൽ സമർപ്പിക്കുന്നു. പരസ്യങ്ങളോ രജിസ്ട്രേഷനോ ഇല്ലാതെ ശാന്തമായി ജപമാല ചൊല്ലാനും 7 ദിവസത്തെ തിരി തെളിക്കാനും ലുമെൻപാക്സ് (LumenPax) കത്തോലിക്കാ ഡിജിറ്റൽ സങ്കേതം 24 മണിക്കൂറും തുറന്നിരിക്കുന്നു.\n\nകൂട്ടായ്മയിൽ പ്രാർത്ഥിക്കാൻ നിങ്ങളുടെ നിയോഗം കമന്റിൽ പങ്കുവെക്കൂ.`,
      fbFirstComment: (url) =>
        `🕯️ സങ്കേതത്തിൽ സൗജന്യമായി പ്രവേശിച്ച് തിരി തെളിക്കാനും ജപമാല ചൊല്ലാനും: ${url}`,
      pinterestTitle: 'സൗജന്യ 7 ദിവസത്തെ കത്തോലിക്കാ തിരി & ഓൺലൈൻ ജപമാല — LumenPax',
      pinterestDescription: (url, cause) =>
        `${cause} എന്നിവർക്കായി പരസ്യങ്ങളില്ലാതെ സൗജന്യമായി 7 ദിവസത്തെ തിരി തെളിച്ച് ജപമാല ചൊല്ലൂ: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ ഇന്ന് ${cause} എന്നിവർക്കായി 7 ദിവസത്തെ തിരി തെളിച്ച് നാം നിശ്ശബ്ദമായി പ്രാർത്ഥിക്കുന്നു.\n\nLumenPax-ൽ രജിസ്ട്രേഷനോ പരസ്യങ്ങളോ ഇല്ലാതെ തികച്ചും സൗജന്യമായി ജപമാല ചൊല്ലാം.\n\nസന്ദർശിക്കൂ: www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'ദുഃഖത്തിലും രോഗാവസ്ഥയിലും കൂദാശാ വേളകളിലും ദൂരെയാണെങ്കിലും കുടുംബം ഒന്നിച്ചു പ്രാർത്ഥിക്കുന്നത് വലിയ ആശ്വാസമാണ്. രജിസ്ട്രേഷൻ ഇല്ലാതെ ഒരു സ്വകാര്യ പ്രാർത്ഥനാ മുറി തുറക്കാമെന്ന് നിങ്ങൾക്കറിയാമോ?',
      xTweet2: (url) =>
        `വിജിൽ കിറ്റും 300 DPI പ്രിന്റ് ചെയ്യാവുന്ന ഓർമ്മക്കുറിപ്പും ($4.99 ഒറ്റത്തവണ): ${url}`,
      fbPost: () =>
        '🕊️ കുടുംബ വിജിൽ കിറ്റും 300 DPI ആരാധനാക്രമ ഓർമ്മക്കുറിപ്പും\n\nദുഃഖവേളകളിലും രോഗത്തിലും കൂദാശാ ആഘോഷങ്ങളിലും കുടുംബാംഗങ്ങൾ പലയിടങ്ങളിലായിരിക്കും. വിജിൽ കിറ്റിലൂടെ ($4.99 ഒറ്റത്തവണ) രജിസ്ട്രേഷൻ ഇല്ലാതെ സ്വകാര്യ പ്രാർത്ഥനാ മുറിയിൽ ഒന്നിച്ചു പ്രാർത്ഥിക്കാനും ലൈവ് QR കോഡുള്ള 300 DPI ഓർമ്മക്കുറിപ്പ് പ്രിന്റ് ചെയ്യാനും സാധിക്കും.\n\nകത്തോലിക്കാ കുടുംബങ്ങൾക്കായുള്ള ലളിതവും മാന്യവുമായ സഹായി.',
      fbFirstComment: (url) =>
        `🕊️ സ്വകാര്യ പ്രാർത്ഥനാ മുറിയും 300 DPI ഓർമ്മക്കുറിപ്പും ഇവിടെ തയ്യാറാക്കൂ: ${url}`,
      pinterestTitle: 'കുടുംബ വിജിൽ കിറ്റ് & ലൈവ് QR ഉള്ള 300 DPI പ്രാർത്ഥനാ ഓർമ്മക്കുറിപ്പ്',
      pinterestDescription: (url) =>
        `രജിസ്ട്രേഷൻ ഇല്ലാത്ത സ്വകാര്യ കുടുംബ പ്രാർത്ഥനാ മുറിയും ലൈവ് QR കോഡുള്ള 300 DPI പ്രിന്റ് ചെയ്യാവുന്ന ഓർമ്മക്കുറിപ്പും ($4.99 ഒറ്റത്തവണ): ${url}`,
      instagramCaption: () =>
        '🕊️ ദുഃഖത്തിലും രോഗത്തിലും കൂദാശകളിലും ദൂരെയാണെങ്കിലും കുടുംബമായി ഒന്നിച്ചു പ്രാർത്ഥിക്കൂ.\n\nവിജിൽ കിറ്റിൽ ($4.99 ഒറ്റത്തവണ) രജിസ്ട്രേഷനില്ലാത്ത സ്വകാര്യ മുറിയും QR കോഡുള്ള 300 DPI ഓർമ്മക്കുറിപ്പും ലഭ്യമാണ്.\n\nവിവരങ്ങൾക്ക്: www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'പരസ്യങ്ങളില്ലാത്ത ഒരു ഡിജിറ്റൽ കത്തോലിക്കാ സങ്കേതം നിലനിർത്താൻ തുടർച്ചയായ പരിചരണം ആവശ്യമാണ്. പിന്തുണയ്ക്കുന്നവർക്ക് കുടുംബാംഗങ്ങൾക്കായി രജിസ്ട്രേഷനില്ലാത്ത 10 സഹോദര താക്കോലുകൾ ലഭിക്കും. നിങ്ങളുടെ പ്രാർത്ഥനയിലെ നിശ്ശബ്ദത എങ്ങനെ കാത്തുസൂക്ഷിക്കുന്നു?',
      xTweet2: (url) =>
        `ഫാമിലി കസ്റ്റോഡിയൻ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം • 10 താക്കോലുകൾ) അറിയൂ: ${url}`,
      fbPost: () =>
        '🛡️ ഫാമിലി കസ്റ്റോഡിയൻ: പരസ്യരഹിത സങ്കേതത്തെ പിന്തുണയ്ക്കൂ\n\nLumenPax-ൽ അടിസ്ഥാന പ്രാർത്ഥനയും 7 ദിവസത്തെ തിരിയും എന്നും സൗജന്യവും പരസ്യരഹിതവുമായിരിക്കും. ഫാമിലി കസ്റ്റോഡിയനിലൂടെ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം) സങ്കേതത്തെ പിന്തുണയ്ക്കുകയും പരിധിയില്ലാത്ത ഓഫ്‌ലൈൻ ഗായകസംഘ ഓഡിയോ, തുടർച്ചയായ വിളക്ക്, 300 DPI തിരുച്ചിത്രങ്ങൾ, കുടുംബത്തിനായി 10 താക്കോലുകൾ എന്നിവ ലഭിക്കുകയും ചെയ്യുന്നു.',
      fbFirstComment: (url) =>
        `🛡️ ഫാമിലി കസ്റ്റോഡിയനും 10 താക്കോലുകളും സംബന്ധിച്ച വിവരങ്ങൾ: ${url}`,
      pinterestTitle: 'LumenPax ഫാമിലി കസ്റ്റോഡിയൻ — ഓഫ്‌ലൈൻ ഓഡിയോ & 300 DPI തിരുച്ചിത്രങ്ങൾ',
      pinterestDescription: (url) =>
        `പരസ്യരഹിത കത്തോലിക്കാ സങ്കേതത്തെ പിന്തുണയ്ക്കൂ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം): ഓഫ്‌ലൈൻ ഓഡിയോ, തുടർച്ചയായ വിളക്ക്, 300 DPI കല, 10 താക്കോലുകൾ: ${url}`,
      instagramCaption: () =>
        '🛡️ പരസ്യങ്ങളില്ലാത്ത പ്രാർത്ഥനാ ഇടം കാത്തുസൂക്ഷിക്കുന്നത് ഒരു കൂട്ടായ ഉത്തരവാദിത്തമാണ്.\n\nഫാമിലി കസ്റ്റോഡിയൻ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം) ഓഫ്‌ലൈൻ ഓഡിയോ, തുടർച്ചയായ വിളക്ക്, 300 DPI കല, 10 താക്കോലുകൾ എന്നിവ നൽകുന്നു.\n\nവിവരങ്ങൾ: www.lumenpax.org',
    },
  },
  sw: {
    defaultCauseLabel: 'wote wanaohitaji amani, nguvu na sala leo',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Leo tunaungana kusali Rozari na kuwasha mshumaa wa siku 7 kwa ajili ya ${cause}. Kwa ukimya, bure, bila usajili wala matangazo. Je, ungependa tumwombee nani pamoja nawe leo?`,
      xTweet2: (url) =>
        `Washa mshumaa wako wa siku 7 bure au usali Rozari Takatifu katika umoja hapa: ${url}`,
      fbPost: (cause) =>
        `🕯️ Sala katika Umoja wa Kanisa\n\nLeo tunawaombea ${cause}. Ikiwa unatafuta mahali pa utulivu kusali Rozari au kuwasha mshumaa wa siku 7 bila matangazo wala usajili, patakatifu pa kidijitali LumenPax pako wazi saa 24 kwa ajili yako na parokia yako.\n\nAndika nia yako kwenye maoni ili tuombe pamoja.`,
      fbFirstComment: (url) =>
        `🕯️ Ingia Patakatifu bure na uwashe mshumaa au usali Rozari hapa: ${url}`,
      pinterestTitle: 'Mshumaa wa Kikatoliki wa Siku 7 na Rozari Bure — LumenPax',
      pinterestDescription: (url, cause) =>
        `Washa bure mshumaa wa Kikatoliki wa siku 7 na usali Rozari kwa utulivu kwa ajili ya ${cause}. Bila usajili wala matangazo: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Leo tunawasha mshumaa wa siku 7 na kusali kwa ukimya kwa ajili ya ${cause}.\n\nKwenye LumenPax unaweza kusali Rozari Takatifu bure kabisa, bila usajili na bila matangazo.\n\nTembelea www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Familia inapopitia msiba, ugonjwa, au maandalizi ya sakramenti, kusali pamoja hata kwa mbali huleta faraja kubwa. Je, ulijua unaweza kufungua Chumba cha Faragha cha Mkesha bila usajili wowote?',
      xTweet2: (url) =>
        `Fahamu Kifurushi cha Mkesha na Kumbukumbu ya Kuchapisha 300 DPI ($4.99 malipo ya mara moja): ${url}`,
      fbPost: () =>
        '🕊️ Kifurushi cha Mkesha wa Familia na Kumbukumbu ya Liturujia 300 DPI\n\nKatika msiba, ugonjwa, au sakramenti za familia, ndugu mara nyingi huishi mbali. Kwa Kifurushi cha Mkesha ($4.99 mara moja), unafungua Chumba cha Faragha bila usajili ili kusali pamoja na kuchapisha Kumbukumbu ya 300 DPI yenye msimbo wa QR unaofanya kazi.\n\nChombo tulivu na chenye heshima kwa familia za Kikatoliki.',
      fbFirstComment: (url) =>
        `🕊️ Andaa Chumba chako cha Faragha na Kumbukumbu ya 300 DPI hapa: ${url}`,
      pinterestTitle: 'Kifurushi cha Mkesha wa Familia na Kumbukumbu 300 DPI yenye QR',
      pinterestDescription: (url) =>
        `Chumba cha faragha cha sala ya familia bila usajili na Kumbukumbu ya Liturujia ya kuchapisha 300 DPI yenye QR ($4.99 mara moja): ${url}`,
      instagramCaption: () =>
        '🕊️ Sali pamoja kama familia wakati wa msiba, ugonjwa, au sakramenti hata mkiwa mbali.\n\nKifurushi cha Mkesha ($4.99 mara moja) kina Chumba cha Faragha bila usajili na Kumbukumbu ya 300 DPI yenye QR.\n\nSoma zaidi kwenye www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Kudumisha patakatifu pa kidijitali bila matangazo wala ufuatiliaji kunahitaji uangalizi wa kudumu. Wanaochangia hupata Funguo 10 za Kindugu zisizohitaji usajili kwa familia zao. Je, unatunza vipi ukimya wa sala yako ya kila siku?',
      xTweet2: (url) =>
        `Fahamu Mlezi wa Familia ($7.99/mwezi au $69/mwaka • Funguo 10) na usaidie patakatifu: ${url}`,
      fbPost: () =>
        '🛡️ Mlezi wa Familia: Saidia Patakatifu Bila Matangazo\n\nLumenPax huweka sala ya msingi na mishumaa ya siku 7 bure milele bila matangazo. Kupitia Mlezi wa Familia ($7.99/mwezi au $69/mwaka), unasaidia kuendesha patakatifu na kufungua nyenzo muhimu: Sauti ya Kwaya Nje ya Mtandao, Taa Endelevu, Sanaa Takatifu 300 DPI, na Funguo 10 za Kindugu bila usajili kwa familia.',
      fbFirstComment: (url) =>
        `🛡️ Maelezo kuhusu Mlezi wa Familia na Funguo 10 za Kindugu: ${url}`,
      pinterestTitle: 'Mlezi wa Familia LumenPax — Sauti Nje ya Mtandao na Sanaa 300 DPI',
      pinterestDescription: (url) =>
        `Saidia patakatifu pa Kikatoliki bila matangazo ($7.99/mwezi au $69/mwaka) na ufungue Sauti ya Kwaya Nje ya Mtandao, Taa Endelevu, Sanaa 300 DPI na Funguo 10: ${url}`,
      instagramCaption: () =>
        '🛡️ Kutunza nafasi ya sala isiyo na matangazo ni jukumu la pamoja.\n\nMlezi wa Familia ($7.99/mwezi au $69/mwaka) hufungua Sauti ya Kwaya Nje ya Mtandao, Taa Endelevu, Sanaa 300 DPI na Funguo 10 bila usajili.\n\nTazama kwenye www.lumenpax.org',
    },
  },
  ht: {
    defaultCauseLabel: 'tout moun ki bezwen lapè, fòs ak lapriyè jodi a',
    santuario_abierto: {
      xTweet1: (cause) =>
        `Jodi a nou ini nan Chaplè a epi nou limen yon bouji 7 jou pou ${cause}. Nan silans, gratis, san enskripsyon ni reklam. Pou ki moun ou vle nou priye avèk ou jodi a?`,
      xTweet2: (url) =>
        `Limen bouji 7 jou gratis ou oswa resite Chaplè a nan kominyon isit la: ${url}`,
      fbPost: (cause) =>
        `🕯️ Lapriyè nan Kominyon Inivèsèl\n\nJodi a nou pote nan lapriyè ${cause}. Si w ap chèche yon kote ki trankil pou w resite Chaplè oswa limen yon bouji 7 jou san reklam ni enskripsyon, sanktwa dijital katolik LumenPax rete ouvè 24 sou 24 pou ou ak pawas ou.\n\nKite entansyon w nan kòmantè yo pou nou priye ansanm.`,
      fbFirstComment: (url) =>
        `🕯️ Antre gratis nan Sanktwa a epi limen bouji oswa resite Chaplè isit la: ${url}`,
      pinterestTitle: 'Bouji Katolik 7 Jou Gratis ak Chaplè Sou Entènèt — LumenPax',
      pinterestDescription: (url, cause) =>
        `Limen gratis yon bouji katolik 7 jou epi resite Chaplè a nan lapè pou ${cause}. San enskripsyon ni reklam: ${url}`,
      instagramCaption: (cause) =>
        `🕯️ Jodi a nou limen yon bouji 7 jou epi nou priye an silans pou ${cause}.\n\nSou LumenPax ou ka resite Chaplè a gratis nèt, san enskripsyon epi san reklam.\n\nVizite www.lumenpax.org`,
    },
    kit_vigilia: {
      xTweet1: () =>
        'Lè yon fanmi ap pase nan dèy, maladi, oswa ap prepare yon sakreman, priye ansanm menm lè nou lwen pote anpil lapè. Èske w te konnen ou ka ouvè yon Sal Prive pou Vèy san pèsonn pa bezwen enskri?',
      xTweet2: (url) =>
        `Dekouvri Twous Vèy ak Souvni Litijik Enprimab 300 DPI ($4,99 yon sèl fwa): ${url}`,
      fbPost: () =>
        '🕊️ Twous Vèy Fanmi ak Souvni Litijik 300 DPI\n\nNan moman dèy, maladi, oswa sakreman, fanmi yo souvan lwen youn ak lòt. Avèk Twous Vèy la ($4,99 yon sèl peman), ou ka ouvè yon Sal Prive san enskripsyon pou priye ansanm, epi enprime yon Souvni Litijik 300 DPI ki gen kòd QR aktif.\n\nYon zouti senp ak diy pou fanmi katolik yo.',
      fbFirstComment: (url) =>
        `🕊️ Prepare Sal Prive ou ak Souvni Litijik 300 DPI isit la: ${url}`,
      pinterestTitle: 'Twous Vèy Fanmi ak Souvni Litijik 300 DPI ak Kòd QR',
      pinterestDescription: (url) =>
        `Sal prive lapriyè fanmi san enskripsyon ak Souvni Litijik enprimab 300 DPI ki gen kòd QR aktif ($4,99 yon sèl fwa): ${url}`,
      instagramCaption: () =>
        '🕊️ Priye ansanm kòm fanmi nan moman dèy, maladi oswa sakreman, menm a distans.\n\nTwous Vèy ($4,99 yon sèl fwa) ofri yon Sal Prive san enskripsyon ak Souvni Litijik 300 DPI ak kòd QR.\n\nPlis enfòmasyon sou www.lumenpax.org',
    },
    custodio_familiar: {
      xTweet1: () =>
        'Kenbe yon sanktwa katolik dijital 100% san reklam ni pis mande swen chak jou. Moun ki sipòte l yo pataje 10 Kle Fratènèl san enskripsyon ak fanmi yo. Kijan ou pwoteje silans nan lapriyè chak jou w?',
      xTweet2: (url) =>
        `Dekouvri Gadyen Fanmi ($7,99/mwa oswa $69/ane • 10 Kle) epi sipòte sanktwa a: ${url}`,
      fbPost: () =>
        '🛡️ Gadyen Fanmi: Soutni yon Sanktwa San Reklam\n\nLumenPax kenbe lapriyè de baz ak bouji 7 jou yo gratis tout tan san reklam. Avèk Gadyen Fanmi ($7,99/mwa oswa $69/ane), ou ede kenbe sanktwa a epi ou debloke zouti pratik: Odyo Koral Offline san limit, Lanp Kontini, Atizay Sakre 300 DPI ak 10 Kle Fratènèl san enskripsyon pou fanmi w.',
      fbFirstComment: (url) =>
        `🛡️ Enfòmasyon sou Gadyen Fanmi ak 10 Kle Fratènèl yo: ${url}`,
      pinterestTitle: 'Gadyen Fanmi LumenPax — Odyo Offline ak Atizay Sakre 300 DPI',
      pinterestDescription: (url) =>
        `Soutni yon sanktwa katolik san reklam ($7,99/mwa oswa $69/ane) epi jwenn Odyo Koral Offline, Lanp Kontini, Atizay 300 DPI ak 10 Kle Fratènèl: ${url}`,
      instagramCaption: () =>
        '🛡️ Pwoteje yon espas lapriyè san reklam ni algoritm se yon travay ansanm.\n\nGadyen Fanmi ($7,99/mwa oswa $69/ane) bay Odyo Koral Offline, Lanp Kontini, Atizay 300 DPI ak 10 Kle san enskripsyon.\n\nDekouvri sou www.lumenpax.org',
    },
  },
};

/**
 * Construye la URL canónica sobre https://www.lumenpax.org/[locale]/...
 */
export function buildCampaignTargetUrl(
  angle: CampaignAngleId,
  locale: SupportedLocale,
  causeId?: string
): string {
  const cleanId = causeId?.trim();
  if (angle === 'santuario_abierto') {
    if (cleanId) {
      return `${CANONICAL_ORIGIN}/${locale}/intercesion?id=${encodeURIComponent(cleanId)}`;
    }
    return `${CANONICAL_ORIGIN}/${locale}/rezo`;
  }
  if (angle === 'kit_vigilia') {
    return `${CANONICAL_ORIGIN}/${locale}/comunidad`;
  }
  return `${CANONICAL_ORIGIN}/${locale}/ajustes`;
}

/**
 * Genera los 7 copys localizados para un ángulo de campaña y un idioma activo.
 * Cumple reglas algorítmicas estrictas por red social y tono católico sobrio.
 */
export function generateSocialCopy({
  angle,
  locale,
  causeTitle,
  causeId,
}: GenerateSocialCopyInput): SocialCopyResult {
  const dict = TEMPLATES_BY_LOCALE[locale];
  const tpl = dict[angle];
  const cleanCause = sanitizeCauseTitleForNoLink(causeTitle);
  const effectiveCause = cleanCause || dict.defaultCauseLabel;
  const targetUrl = buildCampaignTargetUrl(angle, locale, causeId);

  return {
    angle,
    locale,
    targetUrl,
    xTweet1: tpl.xTweet1(effectiveCause),
    xTweet2: tpl.xTweet2(targetUrl),
    fbPost: tpl.fbPost(effectiveCause),
    fbFirstComment: tpl.fbFirstComment(targetUrl),
    pinterestTitle: tpl.pinterestTitle,
    pinterestDescription: tpl.pinterestDescription(targetUrl, effectiveCause),
    instagramCaption: tpl.instagramCaption(effectiveCause),
  };
}
