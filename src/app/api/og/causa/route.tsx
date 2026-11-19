import { ImageResponse } from 'next/og';
import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-dynamic';

import { SUPPORTED_LOCALES, type SupportedLocale } from '@/i18n';

const ALL_CAUSA_LOCALES = [...SUPPORTED_LOCALES, 'la'] as const;
type CausaLocale = SupportedLocale | 'la';

const FONT_DIR = join(process.cwd(), 'assets', 'fonts');
const fontsPromise = Promise.all([
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-ext-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-500-italic.woff')),
]).catch(() => null);

const DEFAULT_CAUSE_TITLES: Record<CausaLocale, string> = {
  es: 'Por la paz y el consuelo de los afligidos',
  en: 'For peace and the consolation of the afflicted',
  pt: 'Pela paz e pelo consolo dos aflitos',
  it: 'Per la pace e la consolazione degli afflitti',
  fr: 'Pour la paix et la consolation des affligés',
  pl: 'O pokój i pocieszenie dla strapionych',
  de: 'Für Frieden und Trost der Betrübten',
  tl: 'Para sa kapayapaan at kaaliwan ng mga nagdurusa',
  ml: 'ദുരിതമനുഭവിക്കുന്നവരുടെ സമാധാനത്തിനും ആശ്വാസത്തിനുമായി',
  id: 'Demi perdamaian dan penghiburan bagi yang berduka',
  vi: 'Cầu cho hòa bình và sự an ủi những người đau khổ',
  ko: '고통받는 이들의 평화와 위로를 위하여',
  sw: 'Kwa ajili ya amani na faraja ya wanaoteseka',
  hr: 'Za mir i utjehu ožalošćenih',
  ht: 'Pou lapè ak konsolasyon moun k ap soufri yo',
  la: 'Pro pace et consolatione afflictorum',
};

const GRACE_BADGE_TEXTS: Record<CausaLocale, string> = {
  es: '🕊️ Acción de Gracias — Oración Escuchada',
  en: '🕊️ Thanksgiving — Prayer Answered',
  pt: '🕊️ Ação de Graças — Oração Ouvida',
  it: '🕊️ Ringraziamento — Preghiera Ascoltata',
  fr: '🕊️ Action de Grâce — Prière Exaucée',
  pl: '🕊️ Dziękczynienie — Modlitwa Wysłuchana',
  de: '🕊️ Danksagung — Erhörtes Gebet',
  tl: '🕊️ Pasasalamat — Dinirig na Panalangin',
  ml: '🕊️ കൃതജ്ഞത — പ്രാർത്ഥന കേൾക്കപ്പെട്ടു',
  id: '🕊️ Ucapan Syukur — Doa Terkabul',
  vi: '🕊️ Tạ Ơn — Lời Cầu Đã Được Nhậm',
  ko: '🕊️ 감사 기도 — 응답받은 기도',
  sw: '🕊️ Shukrani — Sala Iliyosikilizwa',
  hr: '🕊️ Zahvalnica — Uslišana Molitva',
  ht: '🕊️ Aksyon de Gras — Lapriyè Egzose',
  la: '🕊️ Gratiarum Actio — Oratio Exaudita',
};

const GRACE_SUBTITLE_TEXTS: Record<CausaLocale, string> = {
  es: 'Testimonio de Fe en LumenPax',
  en: 'Testimony of Faith on LumenPax',
  pt: 'Testemunho de Fé no LumenPax',
  it: 'Testimonianza di Fede su LumenPax',
  fr: 'Témoignage de Foi sur LumenPax',
  pl: 'Świadectwo Wiary w LumenPax',
  de: 'Glaubenszeugnis auf LumenPax',
  tl: 'Patotoo ng Pananampalataya sa LumenPax',
  ml: 'ലുമെൻപാക്സിലെ വിശ്വാസ സാക്ഷ്യം',
  id: 'Kesaksian Iman di LumenPax',
  vi: 'Lời Chứng Đức Tin trên LumenPax',
  ko: '루멘팍스(LumenPax) 신앙 증언',
  sw: 'Ushuhuda wa Imani ndani ya LumenPax',
  hr: 'Svjedočanstvo Vjere na LumenPaxu',
  ht: 'Temwayaj Lafwa sou LumenPax',
  la: 'Testimonium Fidei in LumenPax',
};

const GRACE_FOOTER_TEXTS: Record<CausaLocale, string> = {
  es: '🕊️ Damos gracias a Dios en LumenPax • Únete a nuestra alabanza',
  en: '🕊️ We give thanks to God on LumenPax • Join our praise',
  pt: '🕊️ Damos graças a Deus no LumenPax • Junte-se ao nosso louvor',
  it: '🕊️ Rendiamo grazie a Dio su LumenPax • Unisciti alla nostra lode',
  fr: '🕊️ Nous rendons grâce à Dieu sur LumenPax • Rejoignez notre louange',
  pl: '🕊️ Dziękujemy Bogu w LumenPax • Dołącz do dziękczynienia',
  de: '🕊️ Wir danken Gott auf LumenPax • Schließe dich unserem Lobpreis an',
  tl: '🕊️ Nagpapasalamat kami sa Diyos sa LumenPax • Makiisa sa aming papuri',
  ml: '🕊️ ലുമെൻപാക്സിൽ ഞങ്ങൾ ദൈവത്തിന് നന്ദി പറയുന്നു • ഞങ്ങളുടെ സ്തുതിയിൽ പങ്കുചേരൂ',
  id: '🕊️ Kami bersyukur kepada Allah di LumenPax • Bergabunglah dalam pujian kami',
  vi: '🕊️ Tạ ơn Chúa cùng LumenPax • Hiệp ý ngợi khen',
  ko: '🕊️ 루멘팍스에서 주님께 감사드립니다 • 함께 찬미합시다',
  sw: '🕊️ Tunamshukuru Mungu katika LumenPax • Ungana nasi kumsifu',
  hr: '🕊️ Zahvaljujemo Bogu na LumenPaxu • Pridružite se slavljenju',
  ht: '🕊️ Nou di Bondye mèsi sou LumenPax • Vin mete vwa w nan louwanj lan',
  la: '🕊️ Deo gratias agimus in LumenPax • Adiunge te laudi nostrae',
};

const FOOTER_TEXTS: Record<CausaLocale, string> = {
  es: '🕯️ Cirio de Oración Activo en LumenPax • Únete en oración',
  en: '🕯️ Prayer Candle Burning on LumenPax • Join in prayer',
  pt: '🕯️ Círio de Oração Ativo no LumenPax • Junte-se em oração',
  it: '🕯️ Candela di Preghiera Accesa su LumenPax • Unisciti in preghiera',
  fr: '🕯️ Cierge de Prière Allumé sur LumenPax • Rejoignez la prière',
  pl: '🕯️ Świeca Modlitewna Płonie w LumenPax • Dołącz do modlitwy',
  de: '🕯️ Gebetskerze brennt auf LumenPax • Schließe dich im Gebet an',
  tl: '🕯️ Kandila ng Panalangin sa LumenPax • Makiisa sa pananalangin',
  ml: '🕯️ ലുമെൻപാക്സിൽ പ്രാർത്ഥനാ തിരി കത്തുന്നു • പ്രാർത്ഥനയിൽ പങ്കുചേരൂ',
  id: '🕯️ Lilin Doa Menyala di LumenPax • Bersatu dalam doa',
  vi: '🕯️ Nến Cầu Nguyện đang sáng tại LumenPax • Hiệp ý cầu nguyện',
  ko: '🕯️ 루멘팍스에 밝혀진 기도 초 • 기도 안에 함께해요',
  sw: '🕯️ Mshumaa wa Sala Unawaka LumenPax • Ungana katika sala',
  hr: '🕯️ Molitvena Svijeća Gori na LumenPaxu • Ujedinite se u molitvi',
  ht: '🕯️ Balenn Lapriyè Limen sou LumenPax • Fè yon sèl nan lapriyè',
  la: '🕯️ Cereus Orationis Ardet in LumenPax • Uniamur in oratione',
};

const SUBTITLE_TEXTS: Record<CausaLocale, string> = {
  es: 'Intención del Santo Padre',
  en: "Holy Father's Intention",
  pt: 'Intenção do Santo Padre',
  it: 'Intenzione del Santo Padre',
  fr: 'Intention du Saint-Père',
  pl: 'Intencje Ojca Świętego',
  de: 'Gebetsanliegen des Heiligen Vaters',
  tl: 'Intensiyon ng Santo Papa',
  ml: 'പരിശുദ്ധ പിതാവിൻ്റെ നിയോഗം',
  id: 'Intensi Bapa Suci',
  vi: 'Ý Cầu Nguyện của Đức Thánh Cha',
  ko: '교황님의 기도 지향',
  sw: 'Nia ya Baba Mtakatifu',
  hr: 'Nakana Svetoga Oca',
  ht: 'Entansyon Sen Papa a',
  la: 'Intentio Sancti Patris',
};

const FAMILY_PEACE_NAMES: Record<CausaLocale, string> = {
  es: 'Paz en la Familia',
  en: 'Family Peace',
  pt: 'Paz na Família',
  it: 'Pace in Famiglia',
  fr: 'Paix Familiale',
  pl: 'Pokój w Rodzinie',
  de: 'Familienfrieden',
  tl: 'Kapayapaan sa Pamilya',
  ml: 'കുടുംബ സമാധാനം',
  id: 'Damai dalam Keluarga',
  vi: 'Bình An Gia Đình',
  ko: '가정의 평화',
  sw: 'Amani ya Familia',
  hr: 'Mir u Obitelji',
  ht: 'Lapè nan Fanmi',
  la: 'Pax in Familia',
};

const CATEGORY_NAMES: Record<string, Record<CausaLocale, string>> = {
  health: {
    es: 'Salud y Sanación',
    en: 'Health & Healing',
    pt: 'Saúde e Cura',
    it: 'Salute e Guarigione',
    fr: 'Santé et Guérison',
    pl: 'Zdrowie i Uzdrowienie',
    de: 'Gesundheit und Heilung',
    tl: 'Kalusugan at Pagpapagaling',
    ml: 'ആരോഗ്യവും രോഗശാന്തിയും',
    id: 'Kesehatan dan Kesembuhan',
    vi: 'Sức Khỏe và Chữa Lành',
    ko: '건강과 치유',
    sw: 'Afya na Uponyaji',
    hr: 'Zdravlje i Ozdravljenje',
    ht: 'Sante ak Gerizon',
    la: 'Salus et Sanatio',
  },
  world_peace_wisdom: {
    es: 'Paz en el Mundo',
    en: 'World Peace',
    pt: 'Paz no Mundo',
    it: 'Pace nel Mondo',
    fr: 'Paix dans le Monde',
    pl: 'Pokój na Świecie',
    de: 'Weltfrieden',
    tl: 'Kapayapaan sa Daigdig',
    ml: 'ലോകസമാധാനം',
    id: 'Perdamaian Dunia',
    vi: 'Hòa Bình Thế Giới',
    ko: '세계 평화',
    sw: 'Amani Ulimwenguni',
    hr: 'Mir u Svijetu',
    ht: 'Lapè nan Mond lan',
    la: 'Pax Mundi',
  },
  church_mission: {
    es: 'Misión de la Iglesia',
    en: 'Mission of the Church',
    pt: 'Missão da Igreja',
    it: 'Missione della Chiesa',
    fr: 'Mission de l\'Église',
    pl: 'Misja Kościoła',
    de: 'Sendung der Kirche',
    tl: 'Misyon ng Simbahan',
    ml: 'സഭയുടെ ദൗത്യം',
    id: 'Misi Gereja',
    vi: 'Sứ Vụ Giáo Hội',
    ko: '교회의 사명',
    sw: 'Utume wa Kanisa',
    hr: 'Poslanje Crkve',
    ht: 'Misyon Legliz la',
    la: 'Missio Ecclesiae',
  },
  family_peace: FAMILY_PEACE_NAMES,
  peace_family: FAMILY_PEACE_NAMES,
  work_needs: {
    es: 'Trabajo y Necesidades',
    en: 'Work & Needs',
    pt: 'Trabalho e Necessidades',
    it: 'Lavoro e Bisogni',
    fr: 'Travail et Besoins',
    pl: 'Praca i Potrzeby',
    de: 'Arbeit und Nöte',
    tl: 'Hanapbuhay at Pangangailangan',
    ml: 'തൊഴിലും ആവശ്യങ്ങളും',
    id: 'Pekerjaan dan Kebutuhan',
    vi: 'Công Ăn Việc Làm và Nhu Cầu',
    ko: '생업과 지향',
    sw: 'Kazi na Mahitaji',
    hr: 'Rad i Potrebe',
    ht: 'Travay ak Bezwen',
    la: 'Labor et Necessitates',
  },
  departed: {
    es: 'Eterno Descanso',
    en: 'Eternal Rest',
    pt: 'Descanso Eterno',
    it: 'Eterno Riposo',
    fr: 'Repos Éternel',
    pl: 'Wieczny Odpoczynek',
    de: 'Ewige Ruhe',
    tl: 'Walang-hanggang Kapahingahan',
    ml: 'നിത്യവിശ്രാന്തി',
    id: 'Istirahat Kekal',
    vi: 'Cầu Cho Các Linh Hồn',
    ko: '영원한 안식',
    sw: 'Pumziko la Milele',
    hr: 'Vječni Pokoj',
    ht: 'Repo Etnèl',
    la: 'Requies Aeterna',
  },
  thanksgiving: {
    es: 'Acción de Gracias',
    en: 'Thanksgiving',
    pt: 'Ação de Graças',
    it: 'Ringraziamento',
    fr: 'Action de Grâce',
    pl: 'Dziękczynienie',
    de: 'Danksagung',
    tl: 'Pasasalamat',
    ml: 'കൃതജ്ഞതാ സ്തോത്രം',
    id: 'Ucapan Syukur',
    vi: 'Tạ Ơn Thiên Chúa',
    ko: '감사 기도',
    sw: 'Shukrani',
    hr: 'Zahvaljivanje',
    ht: 'Aksyon de Gras',
    la: 'Gratiarum Actio',
  },
  vocations: {
    es: 'Vocaciones y Misión',
    en: 'Vocations & Mission',
    pt: 'Vocações e Missão',
    it: 'Vocazioni e Missione',
    fr: 'Vocations et Mission',
    pl: 'Powołania i Misja',
    de: 'Berufungen und Sendung',
    tl: 'Bokasyon at Misyon',
    ml: 'ദൈവവിളികളും ദൗത്യവും',
    id: 'Panggilan dan Misi',
    vi: 'Ơn Gọi và Sứ Vụ',
    ko: '성소와 선교',
    sw: 'Wito na Utume',
    hr: 'Zvanja i Poslanje',
    ht: 'Vokasyon ak Misyon',
    la: 'Vocationes et Missio',
  },
  special: {
    es: 'Causa y Emergencia Humanitaria',
    en: 'Humanitarian Emergency',
    pt: 'Causa e Emergência Humanitária',
    it: 'Causa ed Emergenza Umanitaria',
    fr: 'Cause et Urgence Humanitaire',
    pl: 'Pilna Sprawa Humanitarna',
    de: 'Humanitäre Notsituation',
    tl: 'Kagipitang Pantao',
    ml: 'മാനുഷിക അടിയന്തരാവസ്ഥ',
    id: 'Kebutuhan Mendesak & Kemanusiaan',
    vi: 'Khẩn Cấp Nhân Đạo',
    ko: '인도주의적 긴급 지향',
    sw: 'Dharura ya Kibinadamu',
    hr: 'Humanitarna Potreba',
    ht: 'Ijans Imanitè',
    la: 'Causa et Necessitas Humanitaria',
  },
};

const PRAYERS_LABEL: Record<CausaLocale, string> = {
  es: 'fieles unidos en oración',
  en: 'faithful united in prayer',
  pt: 'fiéis unidos em oração',
  it: 'fedeli uniti in preghiera',
  fr: 'fidèles unis dans la prière',
  pl: 'wiernych zjednoczonych na modlitwie',
  de: 'Gläubige im Gebet vereint',
  tl: 'mga mananampalatayang nagkakaisa sa panalangin',
  ml: 'പ്രാർത്ഥനയിൽ ഒന്നുചേർന്ന വിശ്വാസികൾ',
  id: 'umat beriman bersatu dalam doa',
  vi: 'tín hữu hiệp ý cầu nguyện',
  ko: '기도로 일치된 신자들',
  sw: 'waamini walioungana katika sala',
  hr: 'vjernika ujedinjenih u molitvi',
  ht: 'fidèl ki ini nan lapriyè',
  la: 'fideles in oratione uniti',
};

/**
 * Cruz Litúrgica en SVG puro para ImageResponse
 */
function AltarCross({ width = 56, height = 88 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 70 110"
      fill="none"
      style={{ display: 'flex' }}
    >
      <circle cx="35" cy="27" r="24" fill="rgba(212,175,55,0.18)" />
      <rect x="33" y="0" width="4" height="110" rx="1" fill="#3D3734" stroke="#D4AF37" strokeWidth="0.6" />
      <rect x="15" y="25" width="40" height="4" rx="1" fill="#3D3734" stroke="#D4AF37" strokeWidth="0.6" />
      <circle cx="35" cy="27" r="14" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.85" />
      <circle cx="35" cy="19" r="2.5" fill="#D4AF37" fillOpacity="0.95" />
      <path
        d="M35 24 C 25 24, 18 26, 18 26 L 18 27 C 22 26, 30 25, 35 25 C 40 25, 48 26, 52 27 L 52 26 C 52 26, 45 24, 35 24 Z"
        fill="#D4AF37"
        fillOpacity="0.95"
      />
      <path d="M34 24 H 36 L 35.5 45 H 34.5 Z" fill="#D4AF37" fillOpacity="0.95" />
      <path
        d="M34.5 45 H 35.5 L 35 60 H 35 Z"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeOpacity="0.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Llama Litúrgica en SVG puro
 */
function LiturgicalFlame({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ display: 'flex' }}
    >
      <path
        d="M12 2C10.5 4.5 8 7 8 11C8 13.5 9.5 15.5 11 16.5C10.5 15 11 13.5 12 12.5C13 14 14.5 15 14.5 16.5C15.5 15.5 16 13.5 16 11C16 7 13.5 4.5 12 2Z"
        fill="#D4AF37"
      />
      <path
        d="M12 8C11.2 9.5 10 11 10 13C10 14.5 11 15.5 12 16C13 15.5 14 14.5 14 13C14 11 12.8 9.5 12 8Z"
        fill="#FFD700"
      />
    </svg>
  );
}

type ScriptProfile = 'ml' | 'ko' | 'vi' | 'de' | 'latin';

function detectScriptProfile(text: string, locale: CausaLocale): ScriptProfile {
  if (locale === 'ml' || /[\u0D00-\u0D7F]/.test(text)) return 'ml';
  if (locale === 'ko' || /[\uAC00-\uD7AF\u1100-\u11FF]/.test(text)) return 'ko';
  if (locale === 'vi' || /[\u1EA0-\u1EF9]/.test(text)) return 'vi';
  if (locale === 'de') return 'de';
  return 'latin';
}

function getLineHeightForScript(profile: ScriptProfile): number {
  if (profile === 'ml') return 1.48;
  if (profile === 'vi') return 1.44;
  if (profile === 'ko') return 1.42;
  return 1.32;
}

function getTitleTypography(
  title: string,
  locale: CausaLocale,
  isStory: boolean
): { fontSize: number; lineHeight: number } {
  const profile = detectScriptProfile(title, locale);
  const titleLength = title.length;
  const longestWordLength = title
    .trim()
    .split(/\s+/)
    .reduce((max, word) => Math.max(max, word.length), 0);

  let fontSize = isStory ? 74 : 76;
  if (titleLength > 180) {
    fontSize = isStory ? 42 : 44;
  } else if (titleLength > 130) {
    fontSize = isStory ? 48 : 50;
  } else if (titleLength > 90) {
    fontSize = isStory ? 54 : 58;
  } else if (titleLength > 60) {
    fontSize = isStory ? 62 : 66;
  }

  if (profile === 'ml') {
    fontSize = Math.round(fontSize * 0.84);
  } else if (profile === 'ko') {
    fontSize = Math.round(fontSize * 0.9);
  } else if (profile === 'vi') {
    fontSize = Math.round(fontSize * 0.92);
  } else if (profile === 'de') {
    fontSize = Math.round(fontSize * 0.94);
  }

  // Prevent long unspaced tokens (e.g., German compound words) from overflowing horizontally
  if (longestWordLength > 12) {
    const availableWidth = isStory ? 860 : 940;
    const widthFactor = profile === 'ml' || profile === 'ko' ? 0.86 : 0.6;
    const maxFittingFontSize = Math.floor(availableWidth / (longestWordLength * widthFactor));
    fontSize = Math.min(fontSize, maxFittingFontSize);
  }

  return {
    fontSize: Math.max(28, fontSize),
    lineHeight: getLineHeightForScript(profile),
  };
}

function getCategoryTypography(
  categoryText: string,
  locale: CausaLocale
): { fontSize: number; lineHeight: number; letterSpacing: number } {
  const profile = detectScriptProfile(categoryText, locale);
  let fontSize = 18;
  if (categoryText.length > 42) {
    fontSize = 15;
  } else if (categoryText.length > 30) {
    fontSize = 16;
  }

  if (profile === 'ml') {
    fontSize = Math.min(fontSize, 15);
  } else if (profile === 'ko' || profile === 'vi') {
    fontSize = Math.min(fontSize, 16);
  }

  return {
    fontSize,
    lineHeight: getLineHeightForScript(profile),
    letterSpacing: profile === 'ml' || profile === 'ko' ? 0 : profile === 'vi' ? 0.5 : 1.8,
  };
}

function getFooterTypography(
  footerText: string,
  locale: CausaLocale
): { fontSize: number; lineHeight: number; letterSpacing: number } {
  const profile = detectScriptProfile(footerText, locale);
  let fontSize = 18;
  if (footerText.length > 68) {
    fontSize = 14;
  } else if (footerText.length > 52) {
    fontSize = 15;
  } else if (footerText.length > 40) {
    fontSize = 16;
  }

  if (profile === 'ml') {
    fontSize = Math.min(fontSize, 15);
  } else if (profile === 'ko' || profile === 'vi') {
    fontSize = Math.min(fontSize, 16);
  }

  return {
    fontSize,
    lineHeight: getLineHeightForScript(profile),
    letterSpacing: profile === 'ml' || profile === 'ko' ? 0 : profile === 'vi' ? 0.5 : 1.5,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const formatParam = (searchParams.get('format') || 'post').toLowerCase();
  const isStory = ['story', 'wallpaper', 'estado', 'lockscreen', '9:16'].includes(formatParam);
  const isEstampa = ['estampa', 'card', '2:3', '5:7'].includes(formatParam);
  const width = isStory || isEstampa ? 1080 : 1200;
  const height = isStory ? 1920 : isEstampa ? 1620 : 1500;
  const isDownload = searchParams.get('download') === '1' || searchParams.get('download') === 'true';

  try {
    const rawLocaleParam = searchParams.get('locale');
    const localeParam = (rawLocaleParam || 'es').toLowerCase().split('-')[0];
    const locale: CausaLocale = (ALL_CAUSA_LOCALES as readonly string[]).includes(localeParam)
      ? (localeParam as CausaLocale)
      : rawLocaleParam
        ? 'en'
        : 'es';
    const rawTitleParam = (searchParams.get('title') || '').trim();
    const titleParam = rawTitleParam || DEFAULT_CAUSE_TITLES[locale];
    const categoryParam = (searchParams.get('category') || 'world_peace_wisdom').toLowerCase();
    const prayersParam = parseInt(searchParams.get('prayers') || '0', 10);
    const prayersCount = isNaN(prayersParam) || prayersParam < 0 ? 0 : prayersParam;
    const isGrace =
      searchParams.get('grace') === '1' ||
      searchParams.get('grace') === 'true' ||
      searchParams.get('gracia') === '1' ||
      searchParams.get('status') === 'gracia_concedida' ||
      categoryParam === 'thanksgiving';

    const fontData = await fontsPromise;

    const categoryText = isGrace
      ? GRACE_BADGE_TEXTS[locale] || GRACE_BADGE_TEXTS.en
      : CATEGORY_NAMES[categoryParam]?.[locale] ||
        CATEGORY_NAMES[categoryParam]?.en ||
        CATEGORY_NAMES.world_peace_wisdom[locale];

    const footerText = isGrace
      ? GRACE_FOOTER_TEXTS[locale] || GRACE_FOOTER_TEXTS.en
      : FOOTER_TEXTS[locale] || FOOTER_TEXTS.en;

    const prayersLabel = PRAYERS_LABEL[locale] || PRAYERS_LABEL.en;

    const subtitleText = isGrace
      ? GRACE_SUBTITLE_TEXTS[locale] || GRACE_SUBTITLE_TEXTS.en
      : SUBTITLE_TEXTS[locale] || SUBTITLE_TEXTS.en;

    const titleTypography = getTitleTypography(titleParam, locale, isStory);
    const categoryTypography = getCategoryTypography(categoryText, locale);
    const footerTypography = getFooterTypography(footerText, locale);
    const subtitleProfile = detectScriptProfile(subtitleText, locale);
    const subtitleLineHeight = getLineHeightForScript(subtitleProfile);
    const subtitleLetterSpacing =
      subtitleProfile === 'ml' || subtitleProfile === 'ko'
        ? 0.5
        : subtitleProfile === 'vi'
          ? 1
          : 3.5;

    const rootFontFamily = fontData
      ? 'Cormorant Garamond, sans-serif, serif'
      : 'sans-serif, serif';
    const labelFontFamily = 'Cormorant Garamond, sans-serif, serif';

    const outerTop = isStory ? 190 : isEstampa ? 88 : 36;
    const outerSide = isStory ? 64 : isEstampa ? 56 : 36;
    const innerTop = isStory ? 202 : isEstampa ? 100 : 48;
    const innerSide = isStory ? 76 : isEstampa ? 68 : 48;
    const safePadding = isStory
      ? '250px 108px'
      : isEstampa
        ? '140px 96px'
        : '92px 80px 84px 80px';

    const headers: Record<string, string> = {
      'Content-Type': 'image/png',
      'Access-Control-Allow-Origin': '*',
      ...(isDownload
        ? {
            'Content-Disposition': `attachment; filename="oracion-${categoryParam}-${locale}.png"`,
            'Cache-Control': 'no-store, max-age=0',
          }
        : {
            'Cache-Control': 'public, max-age=86400, s-maxage=86400',
          }),
    };

    const response = new ImageResponse(
      (
        <div
          style={{
            width,
            height,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#121214',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: rootFontFamily,
          }}
        >
          {/* Fondo gradiente radial litúrgico */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              backgroundImage: isGrace
                ? 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.16) 0%, rgba(18,18,20,0.95) 75%)'
                : 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.08) 0%, rgba(18,18,20,0.95) 75%)',
            }}
          />

          {/* Marco exterior litúrgico de oro (#D4AF37) dentro de la Safe Zone */}
          <div
            style={{
              position: 'absolute',
              top: outerTop,
              left: outerSide,
              right: outerSide,
              bottom: outerTop,
              display: 'flex',
              border: isGrace ? '2px solid rgba(212,175,55,0.75)' : '2px solid rgba(212,175,55,0.45)',
            }}
          />

          {/* Marco interior fino */}
          <div
            style={{
              position: 'absolute',
              top: innerTop,
              left: innerSide,
              right: innerSide,
              bottom: innerTop,
              display: 'flex',
              border: isGrace ? '1px solid rgba(212,175,55,0.40)' : '1px solid rgba(212,175,55,0.20)',
            }}
          />

          {/* Estrellas litúrgicas en las cuatro esquinas interiores */}
          <div style={{ position: 'absolute', top: innerTop + 6, left: innerSide + 10, display: 'flex', color: '#D4AF37', fontSize: 22 }}>✦</div>
          <div style={{ position: 'absolute', top: innerTop + 6, right: innerSide + 10, display: 'flex', color: '#D4AF37', fontSize: 22 }}>✦</div>
          <div style={{ position: 'absolute', bottom: innerTop + 6, left: innerSide + 10, display: 'flex', color: '#D4AF37', fontSize: 22 }}>✦</div>
          <div style={{ position: 'absolute', bottom: innerTop + 6, right: innerSide + 10, display: 'flex', color: '#D4AF37', fontSize: 22 }}>✦</div>

          {/* Contenido Central con Safe Zone Anti-Parallax */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              height: '100%',
              padding: safePadding,
              zIndex: 10,
            }}
          >
            {/* Cabecera Superior: Sello y Cruz Litúrgica */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                maxWidth: '100%',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div style={{ width: 44, height: 1, display: 'flex', backgroundColor: 'rgba(212,175,55,0.4)' }} />
                <span
                  style={{
                    color: '#D4AF37',
                    fontSize: 20,
                    letterSpacing: 8,
                    textTransform: 'uppercase',
                    fontFamily: 'sans-serif, serif',
                    fontWeight: 700,
                  }}
                >
                  LUMEN PAX
                </span>
                <div style={{ width: 44, height: 1, display: 'flex', backgroundColor: 'rgba(212,175,55,0.4)' }} />
              </div>

              {/* Cruz Canónica */}
              <div style={{ display: 'flex', marginTop: 10 }}>
                <AltarCross width={isStory ? 60 : 60} height={isStory ? 94 : 94} />
              </div>

              {/* Insignia de Categoría o Gracia Concedida */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  backgroundColor: isGrace ? 'rgba(212,175,55,0.18)' : '#18181B',
                  border: isGrace ? '1.5px solid #D4AF37' : '1px solid rgba(212,175,55,0.4)',
                  paddingTop: 10,
                  paddingBottom: 10,
                  paddingLeft: 24,
                  paddingRight: 24,
                  borderRadius: 9999,
                  marginTop: 8,
                  maxWidth: isStory ? 840 : 960,
                }}
              >
                {isGrace ? (
                  <span style={{ fontSize: 20, flexShrink: 0 }}>🕊️</span>
                ) : (
                  <LiturgicalFlame size={20} />
                )}
                <span
                  style={{
                    color: isGrace ? '#D4AF37' : '#E4E4E7',
                    fontSize: categoryTypography.fontSize,
                    lineHeight: categoryTypography.lineHeight,
                    fontFamily: labelFontFamily,
                    fontWeight: 700,
                    letterSpacing: categoryTypography.letterSpacing,
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                  }}
                >
                  {categoryText}
                </span>
              </div>
            </div>

            {/* Título Central de la Vigilia */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                width: '100%',
                maxWidth: isStory ? 860 : 1000,
                paddingLeft: 16,
                paddingRight: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  color: 'rgba(212,175,55,0.75)',
                  fontSize: subtitleProfile === 'ml' ? 20 : 23,
                  lineHeight: subtitleLineHeight,
                  fontFamily: labelFontFamily,
                  letterSpacing: subtitleLetterSpacing,
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  marginBottom: 16,
                  maxWidth: '100%',
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                }}
              >
                {subtitleText}
              </div>
              <h1
                style={{
                  color: '#F4F4F5',
                  fontSize: titleTypography.fontSize,
                  lineHeight: titleTypography.lineHeight,
                  textAlign: 'center',
                  fontWeight: 600,
                  margin: 0,
                  width: '100%',
                  maxWidth: '100%',
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                  textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                }}
              >
                {`«${titleParam}»`}
              </h1>
            </div>

            {/* Bloque Inferior: Contador de Fieles + Pie de Vigilia + Dominio Canónico */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                maxWidth: '100%',
              }}
            >
              {prayersCount > 0 && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    backgroundColor: 'rgba(212,175,55,0.12)',
                    border: '1px solid rgba(212,175,55,0.4)',
                    paddingTop: 10,
                    paddingBottom: 10,
                    paddingLeft: 24,
                    paddingRight: 24,
                    borderRadius: 9999,
                    maxWidth: isStory ? 840 : 960,
                  }}
                >
                  <span style={{ fontSize: 20, flexShrink: 0 }}>🙏</span>
                  <span
                    style={{
                      color: '#F4F4F5',
                      fontSize: 20,
                      lineHeight: getLineHeightForScript(detectScriptProfile(prayersLabel, locale)),
                      fontFamily: labelFontFamily,
                      fontWeight: 600,
                      textAlign: 'center',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                    }}
                  >
                    <strong style={{ color: '#D4AF37', fontVariantNumeric: 'lining-nums tabular-nums' }}>
                      {prayersCount.toLocaleString(locale === 'la' ? 'it' : locale === 'ht' ? 'fr' : locale === 'tl' ? 'fil' : locale)}
                    </strong>{' '}
                    {prayersLabel}
                  </span>
                </div>
              )}

              {/* Pie Localizado */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  maxWidth: isStory ? 840 : 960,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 1,
                    display: 'flex',
                    flexShrink: 0,
                    backgroundColor: 'rgba(212,175,55,0.3)',
                  }}
                />
                <span
                  style={{
                    color: '#A1A1AA',
                    fontSize: footerTypography.fontSize,
                    lineHeight: footerTypography.lineHeight,
                    letterSpacing: footerTypography.letterSpacing,
                    fontFamily: labelFontFamily,
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    flexShrink: 1,
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                  }}
                >
                  {footerText}
                </span>
                <div
                  style={{
                    width: 28,
                    height: 1,
                    display: 'flex',
                    flexShrink: 0,
                    backgroundColor: 'rgba(212,175,55,0.3)',
                  }}
                />
              </div>

              {/* URL Canónica */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                }}
              >
                <div style={{ width: 24, height: 1, display: 'flex', backgroundColor: 'rgba(212,175,55,0.45)' }} />
                <span
                  style={{
                    color: '#D4AF37',
                    fontSize: 18,
                    letterSpacing: 4,
                    fontFamily: 'sans-serif, serif',
                    fontWeight: 600,
                  }}
                >
                  www.lumenpax.org
                </span>
                <div style={{ width: 24, height: 1, display: 'flex', backgroundColor: 'rgba(212,175,55,0.45)' }} />
              </div>
            </div>
          </div>
        </div>
      ),
      {
        width,
        height,
        fonts: fontData
          ? [
              { name: 'Cormorant Garamond', data: fontData[0], weight: 600, style: 'normal' },
              { name: 'Cormorant Garamond', data: fontData[1], weight: 600, style: 'normal' },
              { name: 'Cormorant Garamond', data: fontData[2], weight: 500, style: 'italic' },
            ]
          : undefined,
        headers,
      }
    );

    return response;
  } catch (err) {
    console.error('Error generando tarjeta de causa comunitaria; retornando Fallback Sacro HTTP 200:', err);
    return new ImageResponse(
      (
        <div
          style={{
            width,
            height,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#121214',
            color: '#F4F4F5',
            padding: '140px 96px',
            textAlign: 'center',
          }}
        >
          <AltarCross width={70} height={110} />
          <div style={{ color: '#D4AF37', fontSize: 28, letterSpacing: 6, marginTop: 28 }}>LUMEN PAX</div>
          <div style={{ color: '#F4F4F5', fontSize: 44, marginTop: 20 }}>{DEFAULT_CAUSE_TITLES.es}</div>
          <div style={{ color: '#D4AF37', fontSize: 20, letterSpacing: 4, marginTop: 32 }}>www.lumenpax.org</div>
        </div>
      ),
      {
        width,
        height,
        headers: {
          'Content-Type': 'image/png',
          'Access-Control-Allow-Origin': '*',
          ...(isDownload
            ? {
                'Content-Disposition': 'attachment; filename="oracion-lumenpax.png"',
                'Cache-Control': 'no-store, max-age=0',
              }
            : {
                'Cache-Control': 'public, max-age=3600',
              }),
        },
      }
    );
  }
}
