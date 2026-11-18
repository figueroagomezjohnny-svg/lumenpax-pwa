"use client"
import React, { useState, useEffect, useRef, useMemo, useTransition, useCallback } from 'react'
import Link from 'next/link'
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Church,
  Info,
  BookOpen,
  Plus,
  Check,
  X,
  Headphones,
  Pause,
  Volume2,
  Loader2,
  Shield,
  Bookmark,
  GraduationCap,
  Sun,
  Moon,
  Sparkles,
  HeartPulse,
  Home,
  Hammer,
  Feather,
  Users,
  Cross
} from 'lucide-react'
import type { DailyLiturgy } from '@/lib/liturgy'
import LiturgyModal from '@/components/LiturgyModal'
import SearchFeedbackBar from '@/components/SearchFeedbackBar'
import SearchHighlight from '@/components/SearchHighlight'
import {
  type SaintRecord,
  CATEGORY_LABELS,
  getTodayMMDD,
  formatFeastDate,
  formatSaintTitle,
  sortSaintsChronologically,
  applyPinnedSaintsOrder,
  searchSaintsByName,
  countryDevotionMap,
  selectFeastOfDaySaint,
  deduplicateSaintsStrict
} from '@/lib/saints'
import { schedulePatronFeastReminders } from '@/lib/PrayerReminders'
import { CatholicScriptureBanner } from '@/components/CatholicScriptureBanner'
import { CATECHISM_PRAYERS, YOUTH_PASTORAL_PRAYERS, getCatechismPrayerData, type CatechismPrayer } from '@/lib/catechismPrayers'
import { REFUGE_PSALMS, type RefugePsalm } from '@/lib/prayers'
import {
  getDevocionarioConfig,
  saveDevocionarioConfig,
  DEVOCIONARIO_TEXTS,
  EXTRA_YOUTH_PRAYERS,
  CHILDREN_FAMILY_PRAYERS,
  CHILDREN_FAMILY_MODULE_LABELS,
  getExtraPastoralPrayerData,
  type DevocionarioConfig,
  type PastoralPrayerItem
} from '@/lib/devocionario'
import { getActiveAltarDevotions, ALTAR_DEVOTIONS_CHANGED_EVENT, ALTAR_RESTORED_EVENT } from '@/lib/altarSync'
import { DEVOTIONAL_STATE_EVENT } from '@/lib/devotionalState'
import { safeGetItem, safeSetItem, safeRemoveByPrefix } from '@/lib/safeStorage'
import { useLiturgicalAudioPlayer } from '@/hooks/useLiturgicalAudioPlayer'
import { useScrollLock } from '@/lib/scrollLock'
import { useScrollPreservation } from '@/hooks/useScrollPreservation'
import {
  formatDevotionalExcerpt,
  formatQuotedDevotionalText,
  resolveDictionaryText
} from '@/lib/devotionalTextResolver'

// Categorías del Catálogo Oficial de Santos
const CATEGORY_KEYS = [
  'Todos',
  'mariana',
  'apostol',
  'martir',
  'doctor',
  'contemporaneo'
]

export type SpiritualNeedFilter = 'all' | 'health' | 'family' | 'work' | 'studies' | 'causes';

export const SPIRITUAL_FILTERS: Array<{
  id: SpiritualNeedFilter;
  dictKey: 'filter_all' | 'filter_health' | 'filter_family' | 'filter_work' | 'filter_studies' | 'filter_causes';
  fallback: string;
}> = [
  { id: 'all', dictKey: 'filter_all', fallback: 'Todos' },
  { id: 'health', dictKey: 'filter_health', fallback: 'Salud y Enfermos' },
  { id: 'family', dictKey: 'filter_family', fallback: 'Familia y Hogar' },
  { id: 'work', dictKey: 'filter_work', fallback: 'Trabajo y Sustento' },
  { id: 'studies', dictKey: 'filter_studies', fallback: 'Estudios y Ansiedad' },
  { id: 'causes', dictKey: 'filter_causes', fallback: 'Causas Imposibles' },
];

function renderSpiritualFilterIcon(id: SpiritualNeedFilter): React.ReactNode {
  switch (id) {
    case 'all':
      return <Sparkles size={14} className="shrink-0" />;
    case 'health':
      return <HeartPulse size={14} className="shrink-0" />;
    case 'family':
      return <Home size={14} className="shrink-0" />;
    case 'work':
      return <Hammer size={14} className="shrink-0" />;
    case 'studies':
      return <BookOpen size={14} className="shrink-0" />;
    case 'causes':
      return <Feather size={14} className="shrink-0" />;
  }
}

function renderMomentBadgeIcon(moment: 'morning' | 'evening' | 'anytime'): React.ReactNode {
  switch (moment) {
    case 'morning':
      return <Sun size={13} className="shrink-0" />;
    case 'evening':
      return <Moon size={13} className="shrink-0" />;
    case 'anytime':
      return <Cross size={12} className="shrink-0" />;
  }
}

function stripRoutinePrefix(label: string): string {
  return label.replace(/^[+✓✔]\s*/, '').trim();
}

function renderLiturgicalText(text: string): React.ReactNode {
  if (!text) return null;
  const parts = text.split(/(℣\.|℟\.)/g);
  return parts.map((part, idx) =>
    part === '℣.' || part === '℟.' ? (
      <span
        key={idx}
        className="font-sans font-bold text-[#78530D] dark:text-[#D4AF37] not-italic"
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

type UnifiedPrayer = CatechismPrayer | PastoralPrayerItem;
type PrayerSectionKey = 'catecismo' | 'juvenil' | 'salmos' | 'familia';

const SANTORAL_SYNC_SESSION_ID = Math.random().toString(36).slice(2);

const SECTION_HEADING_IDS: Record<PrayerSectionKey, string> = {
  catecismo: 'catecismo-heading',
  juvenil: 'youth-pastoral-heading',
  salmos: 'refuge-psalms-heading',
  familia: 'children-family-heading',
};

const ALL_UNIFIED_PRAYERS: UnifiedPrayer[] = [
  ...CATECHISM_PRAYERS,
  ...YOUTH_PASTORAL_PRAYERS,
  ...EXTRA_YOUTH_PRAYERS,
  ...CHILDREN_FAMILY_PRAYERS,
];

function slugifySaintValue(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildUrlWithSearchPatch(patch: Record<string, string | null>): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(patch)) {
    if (v === null || v === '') {
      params.delete(k);
    } else {
      params.set(k, v);
    }
  }
  const qs = params.toString();
  return `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
}

function isPastoralPrayerItem(prayer: UnifiedPrayer): prayer is PastoralPrayerItem {
  return 'module' in prayer && (prayer.module === 'youth' || prayer.module === 'children_family');
}

function resolvePrayerData(prayer: UnifiedPrayer, locale: string, forceLatin: boolean = false) {
  if (isPastoralPrayerItem(prayer)) {
    return getExtraPastoralPrayerData(prayer.id, locale, forceLatin) || getCatechismPrayerData(prayer.id, locale, forceLatin) || null;
  }
  return getCatechismPrayerData(prayer.id, locale, forceLatin) || getExtraPastoralPrayerData(prayer.id, locale, forceLatin) || null;
}

function matchesSpiritualNeed(saint: SaintRecord, filter: SpiritualNeedFilter): boolean {
  if (filter === 'all') return true;

  const textToScan = [
    saint.canonical_name,
    saint.title,
    saint.patronage,
    saint.biography,
    saint.saints_translations?.[0]?.title,
    saint.saints_translations?.[0]?.patronage,
    saint.saints_translations?.[0]?.biography
  ].filter(Boolean).join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  switch (filter) {
    case 'health':
      return /salud|enferm|medic|hospital|sanacion|cirujan|cancer|peste|lepra|cura|dolor|health|sick|illness|doctor|healing|hospital|doent|doenca|saude|malad|sante|krank|zdrow|chor|afya|wagonjwa|sakit|kalusugan|benh|camilo|gregorio hernandez|peregrino|lucas|blas|pantaleon|rafael|dinfna|roque|cosme|damian|agueda/i.test(textToScan);
    case 'family':
      return /familia|hogar|matrimon|espos|madre|padre|hijo|embaraz|parto|nino|casam|family|home|marriage|mother|father|child|pregnant|foyer|mariage|famiglia|casa|rodzina|dom|lar|pamilya|tahanan|gia dinh|kutumba|sagrada familia|jose|joaquin|ana|monica|rita|isabel|gerardo mayela/i.test(textToScan);
    case 'work':
      return /trabaj|sustent|obrer|empleo|pan|agricult|pescad|comerc|artesan|work|labor|job|employ|livelihood|bread|farmer|trabalh|travail|lavor|prac|arbeit|kazi|hanapbuhay|cong viec|cayetano|cajetan|jose obrero|isidro|crispin|homobono|lorenzo/i.test(textToScan);
    case 'studies':
      return /estudi|escuela|universi|examen|profesor|sabidur|ansiedad|paz mental|tranquil|studi|student|school|exam|teacher|wisdom|anxiety|peace of mind|mental|etud|nauka|studen|masomo|wanafunzi|pag-aaral|estudyante|hoc tap|sinh vien|tomas de aquino|thomas aquinas|cupertino|catalina de alejandria|juan bosco|john bosco|dinfna|dymphna|alberto magno/i.test(textToScan);
    case 'causes':
      return /imposibl|desesperad|casos dificil|causa perdid|urgente|impossibl|desperate|hopeless|lost cause|disperat|niemozliw|sprawy beznadziejn|mambo yasiyowezekan|bat kha thi|judas tadeo|jude thaddaeus|rita de casia|filomena|expedito|antonio de padua|charbel/i.test(textToScan);
    default:
      return true;
  }
}

const MOMENT_BADGES: Record<string, { morning: string; evening: string; anytime: string }> = {
  es: { morning: 'Mañana', evening: 'Noche', anytime: 'Tradicional' },
  en: { morning: 'Morning', evening: 'Evening', anytime: 'Traditional' },
  pt: { morning: 'Manhã', evening: 'Noite', anytime: 'Tradicional' },
  it: { morning: 'Mattina', evening: 'Sera', anytime: 'Tradizionale' },
  fr: { morning: 'Matin', evening: 'Soir', anytime: 'Traditionnelle' },
  pl: { morning: 'Rano', evening: 'Wieczór', anytime: 'Tradycyjna' },
  de: { morning: 'Morgen', evening: 'Abend', anytime: 'Traditionell' },
  tl: { morning: 'Umaga', evening: 'Gabi', anytime: 'Tradisyonal' },
  ko: { morning: '아침', evening: '저녁', anytime: '전통 기도' },
  vi: { morning: 'Sáng', evening: 'Tối', anytime: 'Truyền thống' },
  ml: { morning: 'പ്രഭാതം', evening: 'സന്ധ്യ', anytime: 'പരമ്പരാഗതം' },
  id: { morning: 'Pagi', evening: 'Malam', anytime: 'Tradisional' },
  sw: { morning: 'Asubuhi', evening: 'Jioni', anytime: 'Jadi' },
  hr: { morning: 'Jutro', evening: 'Večer', anytime: 'Tradicionalna' },
  ht: { morning: 'Maten', evening: 'Aswè', anytime: 'Tradisyonèl' },
  la: { morning: 'Mane', evening: 'Vespere', anytime: 'Tradita' },
};

const SAINT_SEARCH_PLACEHOLDERS: Record<string, string> = {
  es: 'Buscar santo o advocación...',
  en: 'Search saint or devotion...',
  pt: 'Buscar santo ou devoção...',
  it: 'Cerca santo o devozione...',
  fr: 'Rechercher un saint...',
  pl: 'Szukaj świętego...',
  de: 'Heiligen suchen...',
  tl: 'Maghanap ng santo...',
  ko: '성인 또는 신심 검색...',
  vi: 'Tìm thánh hoặc sùng kính...',
  ml: 'വിശുദ്ധനെ തിരയുക...',
  id: 'Cari santo atau devosi...',
  sw: 'Tafuta mtakatifu...',
  hr: 'Traži sveca...',
  ht: 'Chèche sen oswa devosyon...',
  la: 'Quaere sanctum...',
};

const PRAYER_SEARCH_PLACEHOLDERS: Record<string, string> = {
  es: 'Buscar oración o salmo...',
  en: 'Search prayer or psalm...',
  pt: 'Buscar oração ou salmo...',
  it: 'Cerca preghiera o salmo...',
  fr: 'Rechercher prière ou psaume...',
  pl: 'Szukaj modlitwy lub psalmu...',
  de: 'Gebet oder Psalm suchen...',
  tl: 'Maghanap ng panalangin...',
  ko: '기도문 또는 시편 검색...',
  vi: 'Tìm kinh hoặc thánh vịnh...',
  ml: 'പ്രാർത്ഥനയോ സങ്കീർത്തനമോ...',
  id: 'Cari doa atau mazmur...',
  sw: 'Tafuta sala au zaburi...',
  hr: 'Traži molitvu ili psalam...',
  ht: 'Chèche priyè oswa sòm...',
  la: 'Quaere orationem vel psalmum...',
};

const SAINTS_TAB_LABELS: Record<string, string> = {
  es: 'Santoral',
  en: 'Saints',
  pt: 'Santoral',
  it: 'Santorale',
  fr: 'Saints',
  pl: 'Święci',
  de: 'Heilige',
  tl: 'Mga Banal',
  ko: '성인 축일표',
  vi: 'Các Thánh',
  ml: 'വിശുദ്ധർ',
  id: 'Para Kudus',
  sw: 'Watakatifu',
  hr: 'Sveci',
  ht: 'Sen yo',
  la: 'Sancti',
};

const PRAYERS_TAB_LABELS: Record<string, string> = {
  es: 'Oraciones y Salmos',
  en: 'Prayers & Psalms',
  pt: 'Orações e Salmos',
  it: 'Preghiere e Salmi',
  fr: 'Prières et Psaumes',
  pl: 'Modlitwy i Psalmy',
  de: 'Gebete & Psalmen',
  tl: 'Panalangin at Salmo',
  ko: '기도문과 시편',
  vi: 'Kinh Nguyện & Thánh Vịnh',
  ml: 'പ്രാർത്ഥനകളും സങ്കീർത്തനങ്ങളും',
  id: 'Doa & Mazmur',
  sw: 'Sala na Zaburi',
  hr: 'Molitve i Psalmi',
  ht: 'Priyè ak Sòm',
  la: 'Orationes et Psalmi',
};

const TODAY_IN_CHURCH_LABELS: Record<string, string> = {
  es: "Hoy en la Iglesia Católica",
  en: "Today in the Catholic Church",
  pt: "Hoje na Igreja Católica",
  it: "Oggi nella Chiesa Cattolica",
  fr: "Aujourd'hui dans l'Église Catholique",
  pl: "Dzisiaj w Kościele Katolickim",
  de: "Heute in der Katholischen Kirche",
  tl: "Ngayon sa Simbahang Katolika",
  ko: "오늘의 가톨릭 교회 전례",
  vi: "Hôm nay trong Giáo hội Công giáo",
  ml: "ഇന്ന് കത്തോലിക്കാ സഭയിൽ",
  id: "Hari ini dalam Gereja Katolik",
  sw: "Leo katika Kanisa Katoliki",
  hr: "Danas u Katoličkoj Crkvi",
  ht: "Jodi a nan Legliz Katolik la",
  la: "Hodie in Ecclesia Catholica",
};

const LITURGICAL_COLOR_LABELS: Record<string, string> = {
  es: "Color litúrgico:",
  en: "Liturgical color:",
  pt: "Cor litúrgica:",
  it: "Colore liturgico:",
  fr: "Couleur liturgique :",
  pl: "Kolor liturgiczny:",
  de: "Liturgische Farbe:",
  tl: "Kulay na liturhikal:",
  ko: "전례 색상:",
  vi: "Màu phụng vụ:",
  ml: "ആരാധനാക്രമ നിറം:",
  id: "Warna liturgi:",
  sw: "Rangi ya liturujia:",
  hr: "Liturgijska boja:",
  ht: "Koulè litijik:",
  la: "Color liturgicus:",
};

const LITURGICAL_CYCLE_LABELS: Record<string, string> = {
  es: "• Ciclo {cycle}",
  en: "• Cycle {cycle}",
  pt: "• Ciclo {cycle}",
  it: "• Ciclo {cycle}",
  fr: "• Année {cycle}",
  pl: "• Cykl {cycle}",
  de: "• Lesejahr {cycle}",
  tl: "• Taon {cycle}",
  ko: "• {cycle}해",
  vi: "• Chu kỳ {cycle}",
  ml: "• ചക്രം {cycle}",
  id: "• Tahun {cycle}",
  sw: "• Mzunguko {cycle}",
  hr: "• Godina {cycle}",
  ht: "• Ane {cycle}",
  la: "• Cyclus {cycle}",
};

const MODULE_WORD_LABELS: Record<string, string> = {
  es: 'Módulo',
  en: 'Module',
  pt: 'Módulo',
  it: 'Modulo',
  fr: 'Module',
  pl: 'Moduł',
  de: 'Modul',
  tl: 'Modyul',
  ko: '모듈',
  vi: 'Phần',
  ml: 'മൊഡ്യൂൾ',
  id: 'Modul',
  sw: 'Sehemu',
  hr: 'Modul',
  ht: 'Modil',
  la: 'Pars',
};

const MODULE_TITLES: Record<string, { mod1: string; mod2: string; mod3: string; mod4: string }> = {
  es: {
    mod1: "Oraciones del Catecismo",
    mod2: "Pastoral Juvenil y Vida Estudiantil",
    mod3: "Salmos de Refugio y Fortaleza",
    mod4: "Oraciones de Niños y Familia",
  },
  en: {
    mod1: "Catechism Prayers",
    mod2: "Youth & Student Ministry",
    mod3: "Psalms of Refuge & Strength",
    mod4: "Children & Family Prayers",
  },
  pt: {
    mod1: "Orações do Catecismo",
    mod2: "Pastoral Juvenil e Vida Estudantil",
    mod3: "Salmos de Refúgio e Fortaleza",
    mod4: "Orações de Crianças e Família",
  },
  it: {
    mod1: "Preghiere del Catechismo",
    mod2: "Pastorale Giovanile e Vita Studentesca",
    mod3: "Salmi di Rifugio e Fortezza",
    mod4: "Preghiere per Bambini e Famiglia",
  },
  fr: {
    mod1: "Prières du Catéchisme",
    mod2: "Pastorale des Jeunes et Vie Étudiante",
    mod3: "Psaumes de Refuge et de Force",
    mod4: "Prières des Enfants et de la Famille",
  },
  pl: {
    mod1: "Modlitwy Katechizmowe",
    mod2: "Duszpasterstwo Młodzieży i Życie Studenckie",
    mod3: "Psalmy Schronienia i Mocy",
    mod4: "Modlitwy Dzieci i Rodziny",
  },
  de: {
    mod1: "Gebete des Katechismus",
    mod2: "Jugendpastoral & Studentenleben",
    mod3: "Psalmen der Zuflucht & Stärke",
    mod4: "Kinder- und Familiengebete",
  },
  tl: {
    mod1: "Mga Panalangin ng Katesismo",
    mod2: "Pastoral ng Kabataan at Buhay Estudyante",
    mod3: "Mga Salmo ng Kanlungan at Lakas",
    mod4: "Mga Panalangin ng mga Bata at Pamilya",
  },
  ko: {
    mod1: "가톨릭 교리서 기도문",
    mod2: "청년 사목 및 학업 성화 기도",
    mod3: "피난처와 힘의 시편",
    mod4: "어린이와 가정을 위한 기도",
  },
  vi: {
    mod1: "Kinh Nguyện Giáo Lý",
    mod2: "Mục Vụ Giới Trẻ và Đời Sống Sinh Viên",
    mod3: "Thánh Vịnh Nương Náu và Sức Mạnh",
    mod4: "Kinh Nguyện Thiếu Nhi và Gia Đình",
  },
  ml: {
    mod1: "മതബോധന പ്രാർത്ഥനകൾ",
    mod2: "യുവജന പ്രേഷിതത്വവും വിദ്യാർത്ഥി ജീവിതവും",
    mod3: "അഭയത്തിന്റെയും ശക്തിയുടെയും സങ്കീർത്തനങ്ങൾ",
    mod4: "കുട്ടികളുടെയും കുടുംബത്തിന്റെയും പ്രാർത്ഥനകൾ",
  },
  id: {
    mod1: "Doa-Doa Katekismus",
    mod2: "Pastoral Orang Muda & Kehidupan Pelajar",
    mod3: "Mazmur Perlindungan & Kekuatan",
    mod4: "Doa Anak dan Keluarga",
  },
  sw: {
    mod1: "Sala za Katekisimu",
    mod2: "Utume wa Vijana na Maisha ya Wanafunzi",
    mod3: "Zaburi za Kimbilio na Nguvu",
    mod4: "Sala za Watoto na Familia",
  },
  hr: {
    mod1: "Molitve Katekizma",
    mod2: "Pastoral Mladih i Studentski Život",
    mod3: "Psalmi Utočišta i Snage",
    mod4: "Molitve za Djecu i Obitelj",
  },
  ht: {
    mod1: "Priyè Katechis yo",
    mod2: "Pastoral Jèn yo ak Lavi Etidyan",
    mod3: "Sòm Refij ak Fòs",
    mod4: "Lapriyè pou Timoun ak Fanmi yo",
  },
  la: {
    mod1: "Orationes Catechismi",
    mod2: "Pastorale Iuvenum et Vita Studiorum",
    mod3: "Psalmi Refugii et Fortitudinis",
    mod4: "Orationes Puerorum et Familiae",
  },
};

const YOUTH_PASTORAL_DESCRIPTIONS: Record<string, string> = {
  es: "Abierto para todos los jóvenes, estudiantes y familias. Un espacio de oración para los desafíos diarios (exámenes, ansiedad, vocación y confesión), ideal también para acompañar la pastoral de colegios, universidades y grupos juveniles.",
  en: "Open to all youth, students, and families. A prayer space for daily challenges (exams, anxiety, vocation, and confession), also ideal for supporting the campus ministry of Catholic schools, universities, and youth groups.",
  pt: "Aberto para todos os jovens, estudantes e famílias. Um espaço de oração para os desafios diários (exames, ansiedade, vocação e confissão), ideal também para acompanhar a pastoral de colégios, universidades e grupos de jovens.",
  it: "Aperto a tutti i giovani, studenti e famiglie. Uno spazio di preghiera per le sfide quotidiane (esami, ansia, vocazione e confessione), ideale anche per accompagnare la pastorale di scuole, università e gruppi giovanili.",
  fr: "Ouvert à tous les jeunes, étudiants et familles. Un espace de prière pour les défis quotidiens (examens, anxiété, vocation et confession), idéal aussi pour accompagner la pastorale des collèges, universités et groupes de jeunes.",
  pl: "Otwarte dla wszystkich młodych, studentów i rodzin. Przestrzeń modlitwy w codziennych wyzwaniach (egzaminy, lęki, powołanie i spowiedź), idealna także do wspierania duszpasterstwa szkół, uniwersytetów i grup młodzieżowych.",
  de: "Offen für alle Jugendlichen, Studierenden und Familien. Ein Gebetsraum für alltägliche Herausforderungen (Prüfungen, Ängste, Berufung und Beichte), ideal auch zur Begleitung der Schulseelsorge, Universitäten und Jugendgruppen.",
  tl: "Bukas para sa lahat ng kabataan, mag-aaral, at mga pamilya. Isang puwang ng panalangin para sa pang-araw-araw na hamon (pagsusulit, pagkabalisa, bokasyon at kumpisal), angkop din upang suportahan ang pastoral ng mga paaralan, unibersidad at grupong pangkabataan.",
  ko: "모든 청년, 학생, 가정을 위해 열려 있습니다. 시험, 불안, 성소 식별, 고해성사 등 일상의 도전을 위한 기도 공간이며, 가톨릭 학교와 대학교 및 청년 사목 공동체와 함께하기에 이상적입니다.",
  vi: "Mở rộng cho mọi bạn trẻ, sinh viên và các gia đình. Một không gian cầu nguyện cho những thử thách hằng ngày (thi cử, lo âu, ơn gọi và xưng tội), rất lý tưởng để đồng hành cùng mục vụ học đường và các nhóm giới trẻ.",
  ml: "എല്ലാ യുവജനങ്ങൾക്കും വിദ്യാർത്ഥികൾക്കും കുടുംബങ്ങൾക്കുമായി തുറന്നിരിക്കുന്നു. ദൈനംദിന വെല്ലുവിളികൾക്ക് (പരീക്ഷകൾ, ഉത്കണ്ഠ, ദൈവവിളി, കുമ്പസാരം) ഒരു പ്രാർത്ഥനാ ഇടം; സ്കൂളുകൾ, സർവ്വകലാശാലകൾ, യുവജന ഗ്രൂപ്പുകൾ എന്നിവയ്ക്കും അനുയോജ്യം.",
  id: "Terbuka bagi semua kaum muda, pelajar, dan keluarga. Ruang doa untuk menghadapi tantangan harian (ujian, kecemasan, panggilan hidup, dan pengakuan dosa), sangat tepat untuk mendampingi pastoral sekolah, universitas, dan kelompok OMK.",
  sw: "Wazi kwa vijana wote, wanafunzi na familia. Nafasi ya sala kwa changamoto za kila siku (mitihani, wasiwasi, wito na kitubio), pia inafaa kusaidia utume wa shule, vyuo vikuu na vikundi vya vijana.",
  hr: "Otvoreno za sve mlade, studente i obitelji. Prostor molitve za svakodnevne izazove (ispiti, tjeskoba, poziv i ispovijed), idealan i za praćenje pastorala škola, sveučilišta i zajednica mladih.",
  ht: "Louvri pou tout jèn, etidyan ak fanmi yo. Yon espas lapriyè pou defi chak jou yo (egzamen, enkyetid, vokasyon ak konfesyon), ideyal tou pou akonpaye pastoral lekòl, inivèsite ak gwoup jèn yo.",
  la: "Patet omnibus iuvenibus, studiosis et familiis. Spatium orationis pro cotidianis certaminibus (examinibus, anxietate, vocatione et confessione), aptissimum etiam ad pastorale scholarum, universitatum et coetuum iuvenilium comitandum.",
};

const PSALMS_MODULE_DESCRIPTIONS: Record<string, string> = {
  es: "Los 5 Salmos bíblicos de consuelo, amparo, misericordia y fortaleza espiritual en la Iglesia Católica, con antífona litúrgica y texto vernáculo/latín.",
  en: "The 5 biblical Psalms of comfort, refuge, mercy, and spiritual strength in the Catholic Church, with liturgical antiphon and vernacular/Latin text.",
  pt: "Os 5 Salmos bíblicos de consolo, amparo, misericórdia e fortaleza espiritual na Igreja Católica, com antífona litúrgica e texto vernáculo/latim.",
  it: "I 5 Salmi biblici di conforto, rifugio, misericordia e fortezza spirituale nella Chiesa Cattolica, con antifona liturgica e testo vernacolo/latino.",
  fr: "Les 5 Psaumes bibliques de réconfort, de refuge, de miséricorde et de force spirituelle dans l'Église Catholique, avec antienne liturgique et texte vernaculaire/latin.",
  pl: "5 biblijnych Psalmów pocieszenia, ucieczki, miłosierdzia i duchowej mocy w Kościele Katolickim, z antyfoną liturgiczną i tekstem w języku narodowym/łacinie.",
  de: "Die 5 biblischen Psalmen des Trostes, der Zuflucht, der Barmherzigkeit und der geistlichen Stärke in der katholischen Kirche, mit liturgischer Antiphon.",
  tl: "Ang 5 Salmo ng kaaliwan, kanlungan, awa at espirituwal na lakas sa Simbahang Katolika, na may liturhikal na antipona.",
  ko: "전례 후렴구와 함께 가톨릭 교회에서 위로와 피난처, 자비와 영적 힘을 청하는 5편의 성경 시편입니다.",
  vi: "5 Thánh Vịnh Kinh Thánh về niềm an ủi, nương náu, lòng thương xót và sức mạnh thiêng liêng trong Giáo hội Công giáo.",
  ml: "കത്തോലിക്കാ സഭയിലെ ആശ്വാസവും അഭയവും കാരുണ്യവും ആത്മീയ ശക്തിയും നൽകുന്ന 5 ബൈബിൾ സങ്കീർത്തനങ്ങൾ.",
  id: "5 Mazmur Alkitab tentang penghiburan, perlindungan, belas kasih, dan kekuatan rohani dalam Gereja Katolik.",
  sw: "Zaburi 5 za Biblia za faraja, kimbilio, huruma na nguvu za kiroho katika Kanisa Katoliki.",
  hr: "5 biblijskih Psalama utjehe, utočišta, milosrđa i duhovne snage u Katoličkoj Crkvi, s liturgijskom antifonom.",
  ht: "5 Sòm biblik pou konsolasyon, refij, mizèrikòd ak fòs espirityèl nan Legliz Katolik la.",
  la: "Quinque Psalmi biblici consolationis, refugii, misericordiae et fortitudinis spiritualis, cum antiphona liturgica.",
};

const CHILDREN_FAMILY_DESCRIPTIONS: Record<string, string> = {
  es: "Oraciones sencillas y entrañables para rezar en familia al despertar, antes de los alimentos, antes de dormir y en la preparación para la Primera Comunión.",
  en: "Simple, heartfelt prayers for families and children upon waking, before meals, at bedtime, and in preparation for First Holy Communion.",
  pt: "Orações simples e acolhedoras para rezar em família ao acordar, antes das refeições, antes de dormir e na preparação para a Primeira Comunhão.",
  it: "Preghiere semplici e affettuose per pregare in famiglia al risveglio, prima dei pasti, prima di dormire e in preparazione alla Prima Comunione.",
  fr: "Prières simples et touchantes pour prier en famille au réveil, avant les repas, avant de dormir et en préparation à la Première Communion.",
  pl: "Proste i serdeczne modlitwy dla dzieci i rodzin na przebudzenie, przed posiłkiem, przed snem oraz w przygotowaniu do Pierwszej Komunii Świętej.",
  de: "Einfache, herzliche Gebete für Kinder und Familien beim Aufwachen, vor dem Essen, vor dem Schlafengehen und zur Vorbereitung auf die Erstkommunion.",
  tl: "Mga simple at taos-pusong panalangin para sa mga bata at pamilya sa paggising, bago kumain, bago matulog at sa paghahanda sa Unang Komunyon.",
  ko: "기상 후, 식사 전, 잠들기 전, 그리고 첫영성체를 준비하며 온 가족이 함께 바치는 따뜻하고 소박한 기도입니다.",
  vi: "Những lời kinh đơn sơ và ấm áp để gia đình và thiếu nhi cùng cầu nguyện khi thức dậy, trước bữa ăn, trước khi ngủ và chuẩn bị Rước Lễ Lần Đầu.",
  ml: "ഉണരുമ്പോഴും ഭക്ഷണത്തിന് മുമ്പും ഉറങ്ങുന്നതിന് മുമ്പും പ്രഥമ ദിവ്യകാരുണ്യ സ്വീകരണ ഒരുക്കത്തിലും കുടുംബത്തോടൊപ്പം ചൊല്ലാവുന്ന ലളിതമായ പ്രാർത്ഥനകൾ.",
  id: "Doa-doa sederhana dan hangat bagi anak dan keluarga saat bangun tidur, sebelum makan, sebelum tidur, dan persiapan Komuni Pertama.",
  sw: "Sala rahisi na za dhati kwa watoto na familia wanapoamka, kabla ya chakula, kabla ya kulala na katika maandalizi ya Komunyo ya Kwanza.",
  hr: "Jednostavne i tople molitve za djecu i obitelji pri buđenju, prije jela, prije spavanja i u pripremi za Prvu Pričest.",
  ht: "Lapriyè senp epi plen lanmou pou fanmi ak timoun yo lè yo leve, anvan yo manje, anvan yo dòmi ak nan preparasyon pou Premye Kominyon.",
  la: "Simplices et tenerae orationes pro pueris et familiis mane, ante mensam, ante somnum et in praeparatione ad Primam Communionem.",
};

export default function SantoralClient({
  country,
  liturgy,
  initialSaints = [],
  initialTodaySaint,
  isInitialExternal = false,
  locale = 'es',
  todayMMDD,
  dict = {}
}: {
  country: string,
  liturgy?: DailyLiturgy,
  initialSaints?: SaintRecord[],
  initialTodaySaint?: SaintRecord,
  isInitialExternal?: boolean,
  locale?: string,
  todayMMDD?: string,
  userTimezone?: string,
  dict?: Record<string, Record<string, string>>;
}) {
  const sDict = dict?.Saints || {};
  const clearSearchLabel = resolveDictionaryText(
    sDict,
    'clear_search',
    {
      es: 'Limpiar búsqueda',
      en: 'Clear search',
      pt: 'Limpar pesquisa',
      it: 'Cancella ricerca',
      fr: 'Effacer la recherche',
      pl: 'Wyczyść wyszukiwanie',
      de: 'Suche löschen',
      tl: 'I-clear ang paghahanap',
      ko: '검색 지우기',
      vi: 'Xóa tìm kiếm',
      ml: 'തിരയൽ മായ്ക്കുക',
      id: 'Hapus pencarian',
      sw: 'Futa utafutaji',
      hr: 'Očisti pretragu',
      ht: 'Efase rechèch la',
      la: 'Purgare quaestionem',
    },
    locale
  );
  const liturgicalSeasonFallback = resolveDictionaryText(
    sDict,
    'liturgical_season_fallback',
    {
      es: 'Tiempo Litúrgico',
      en: 'Liturgical Season',
      pt: 'Tempo Litúrgico',
      it: 'Tempo Liturgico',
      fr: 'Temps Liturgique',
      pl: 'Okres Liturgiczny',
      de: 'Liturgische Zeit',
      la: 'Tempus Liturgicum',
    },
    locale
  );
  const reportMailtoSubject = resolveDictionaryText(
    sDict,
    'report_mailto_subject',
    'LumenPax · Corrección en Santoral',
    locale
  );
  const prayFullPsalmLabel = resolveDictionaryText(
    sDict,
    'pray_full_psalm',
    {
      es: 'Rezar Salmo íntegro →',
      en: 'Pray full Psalm →',
      pt: 'Rezar Salmo completo →',
      it: 'Prega il Salmo intero →',
      fr: 'Prier le Psaume complet →',
      pl: 'Módl się całym Psalmem →',
      de: 'Ganzen Psalm beten →',
      la: 'Ora Psalmum integrum →',
    },
    locale
  );
  const noPrayerMatchesLabel = resolveDictionaryText(
    sDict,
    'no_prayer_matches',
    {
      es: 'No se encontraron oraciones o salmos con ese criterio.',
      en: 'No prayers or psalms matched that search.',
      pt: 'Nenhuma oração ou salmo encontrado com esse critério.',
      it: 'Nessuna preghiera o salmo trovato con questo criterio.',
      fr: 'Aucune prière ni psaume trouvé pour ce critère.',
      pl: 'Nie znaleziono modlitw ani psalmów spełniających kryteria.',
      de: 'Keine Gebete oder Psalmen zu dieser Suche gefunden.',
      la: 'Nullae orationes vel psalmi inventi sunt.',
    },
    locale
  );
  const [activeTab, setActiveTab] = useState<'santoral' | 'catecismo'>('santoral');
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();
  const [category, setCategory] = useState("Todos");
  const [spiritualFilter, setSpiritualFilter] = useState<SpiritualNeedFilter>('all');
  const [lastViewedSaint, setLastViewedSaint] = useState<{ id: string; title: string; date?: string } | null>(null);
  const [highlightedSection, setHighlightedSection] = useState<PrayerSectionKey | null>(null);
  const [requestedSaintParam, setRequestedSaintParam] = useState<string>('');
  const [highlightedSaintId, setHighlightedSaintId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = safeGetItem('lumenpax_last_viewed_saint');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.id && parsed?.title) {
          queueMicrotask(() => setLastViewedSaint(parsed));
        }
      }
    } catch {}
  }, []);

  const recordLastViewedSaint = useCallback((id: string, title: string, date?: string) => {
    const payload = { id, title, date };
    safeSetItem('lumenpax_last_viewed_saint', JSON.stringify(payload));
    setLastViewedSaint(payload);
  }, []);
  const [prayerSearchInput, setPrayerSearchInput] = useState("");
  const [prayerSearch, setPrayerSearch] = useState("");
  const [isPrayerPending, startPrayerTransition] = useTransition();
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedCatechismPrayer, setSelectedCatechismPrayer] = useState<UnifiedPrayer | null>(null);
  const [selectedPsalm, setSelectedPsalm] = useState<RefugePsalm | null>(null);
  const [detailInLatin, setDetailInLatin] = useState(false);

  const [liturgyModalOpen, setLiturgyModalOpen] = useState(false);

  const {
    captureScroll,
    restoreScroll,
    saveRouteScroll,
    consumeRouteScroll,
    savedScrollRef,
  } = useScrollPreservation({
    isOverlayOpen: Boolean(selectedCatechismPrayer || selectedPsalm || liturgyModalOpen),
  });
  const hasCompletedInitialSyncRef = useRef(false);
  const pendingRestoredScrollRef = useRef<number | null>(null);
  const prevFilterKeyRef = useRef<string>("");

  const pushUrlSync = useCallback((key: string, patch: Record<string, string | null>) => {
    if (typeof window === 'undefined') return;
    const nextUrl = buildUrlWithSearchPatch(patch);
    window.history.pushState(
      { lumenpaxUrlSync: key, lumenpaxSession: SANTORAL_SYNC_SESSION_ID },
      '',
      nextUrl
    );
  }, []);

  const replaceUrlSync = useCallback((patch: Record<string, string | null>, preserveState: boolean = true) => {
    if (typeof window === 'undefined') return;
    const nextUrl = buildUrlWithSearchPatch(patch);
    const nextState = preserveState ? window.history.state : null;
    window.history.replaceState(nextState, '', nextUrl);
  }, []);

  const closeUrlSync = useCallback((key: string, cleanPatch: Record<string, string | null>, applyLocalClose: () => void) => {
    if (
      typeof window !== 'undefined' &&
      window.history.state?.lumenpaxUrlSync === key &&
      window.history.state?.lumenpaxSession === SANTORAL_SYNC_SESSION_ID
    ) {
      applyLocalClose();
      window.history.back();
      return;
    }
    if (typeof window !== 'undefined') {
      const nextUrl = buildUrlWithSearchPatch(cleanPatch);
      const nextState = window.history.state?.lumenpaxUrlSync ? window.history.state : null;
      window.history.replaceState(nextState, '', nextUrl);
    }
    applyLocalClose();
  }, []);

  const handleOpenCatechismTab = useCallback((section: PrayerSectionKey = 'catecismo') => {
    if (activeTab !== 'catecismo') {
      captureScroll();
      setActiveTab('catecismo');
      pushUrlSync('catecismo', {
        section,
        tab: null,
        q: null,
        cat: null,
        need: null,
        saint: null,
      });
    } else {
      replaceUrlSync({ section, tab: null });
    }
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, captureScroll, pushUrlSync, replaceUrlSync]);

  const handleCloseCatecismoTab = useCallback(() => {
    savedScrollRef.current = null;
    closeUrlSync(
      'catecismo',
      { tab: null, section: null, prayer: null, psalm: null, pq: null, lat: null },
      () => {
        setActiveTab('santoral');
        setSelectedCatechismPrayer(null);
        setSelectedPsalm(null);
        setDetailInLatin(false);
        setHighlightedSection(null);
      }
    );
  }, [closeUrlSync, savedScrollRef]);

  const handleOpenCatechismPrayer = useCallback((prayer: UnifiedPrayer) => {
    captureScroll();
    const currentSection =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('section') : null;
    setSelectedPsalm(null);
    setSelectedCatechismPrayer(prayer);
    setDetailInLatin(false);
    pushUrlSync('prayer', {
      section: currentSection || 'catecismo',
      tab: null,
      prayer: prayer.id,
      psalm: null,
      lat: null,
    });
  }, [captureScroll, pushUrlSync]);

  const handleCloseCatechismPrayer = useCallback(() => {
    closeUrlSync(
      'prayer',
      { prayer: null, lat: null },
      () => {
        setSelectedCatechismPrayer(null);
        setDetailInLatin(false);
        restoreScroll();
      }
    );
  }, [closeUrlSync, restoreScroll]);

  const handleOpenPsalm = useCallback((psalm: RefugePsalm) => {
    captureScroll();
    const currentSection =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('section') : null;
    setSelectedCatechismPrayer(null);
    setSelectedPsalm(psalm);
    setDetailInLatin(false);
    pushUrlSync('psalm', {
      section: currentSection || 'catecismo',
      tab: null,
      psalm: psalm.id,
      prayer: null,
      lat: null,
    });
  }, [captureScroll, pushUrlSync]);

  const handleClosePsalm = useCallback(() => {
    closeUrlSync(
      'psalm',
      { psalm: null, lat: null },
      () => {
        setSelectedPsalm(null);
        setDetailInLatin(false);
        restoreScroll();
      }
    );
  }, [closeUrlSync, restoreScroll]);

  const handleToggleDetailLatin = useCallback(() => {
    setDetailInLatin((prev) => {
      const next = !prev;
      replaceUrlSync({ lat: next ? '1' : null });
      return next;
    });
  }, [replaceUrlSync]);

  const handleOpenLiturgyModal = useCallback(() => {
    captureScroll();
    setLiturgyModalOpen(true);
    pushUrlSync('liturgy', { liturgy: '1' });
  }, [captureScroll, pushUrlSync]);

  const handleCloseLiturgyModal = useCallback(() => {
    closeUrlSync('liturgy', { liturgy: null }, () => {
      setLiturgyModalOpen(false);
      restoreScroll();
    });
  }, [closeUrlSync, restoreScroll]);
  const [devConfig, setDevConfig] = useState<DevocionarioConfig | null>(null);
  const [deviceTodayMMDD, setDeviceTodayMMDD] = useState<string>(todayMMDD || getTodayMMDD());
  const [liveLiturgy, setLiveLiturgy] = useState<DailyLiturgy | undefined>(liturgy);
  const [userPatron, setUserPatron] = useState<{ id?: string; title?: string } | null>(null);

  // Sincronizar fecha exacta del dispositivo del usuario, API litúrgica en vivo y santo patrono del Altar
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Obtener fecha actual exacta del dispositivo (ej. '10-26') en zona horaria local real
    const now = new Date();
    const y = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const localMmdd = `${mm}-${dd}`;
    const localIso = `${y}-${mm}-${dd}`;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz) {
      document.cookie = `lumenpax_tz=${encodeURIComponent(tz)}; path=/; max-age=31536000; SameSite=Lax`;
    }
    queueMicrotask(() => setDeviceTodayMMDD(localMmdd));

    // Conectar en vivo con la API del Calendario Litúrgico Católico (Calapi) + fallback local
    const cacheKey = `lumenpax_liturgy_v1_${locale}_${localIso}_${tz}`;
    const controller = new AbortController();
    let cachedHit = false;
    try {
      const cachedRaw = window.sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as DailyLiturgy;
        if (parsed && parsed.seasonName) {
          cachedHit = true;
          queueMicrotask(() => setLiveLiturgy(parsed));
        }
      }
    } catch {}

    if (!cachedHit) {
      fetch(`/api/liturgy?locale=${encodeURIComponent(locale)}&date=${localIso}&tz=${encodeURIComponent(tz)}`, {
        signal: controller.signal,
      })
        .then(res => (res.ok ? res.json() : null))
        .then((data: DailyLiturgy | null) => {
          if (data && !controller.signal.aborted) {
            try {
              window.sessionStorage.setItem(cacheKey, JSON.stringify(data));
            } catch {}
            setLiveLiturgy(data);
          }
        })
        .catch(() => { });
    }

    // Leer el Santo Patrono o la Advocación Mariana seleccionada en el Altar de forma reactiva
    const readPatron = () => {
      const devotions = getActiveAltarDevotions(initialSaints, locale);
      if (devotions.patronId || devotions.patronTitle) {
        setUserPatron({ id: devotions.patronId || undefined, title: devotions.patronTitle });
        return;
      }
      if (devotions.marianId || devotions.marianTitle) {
        setUserPatron({ id: devotions.marianId || undefined, title: devotions.marianTitle });
        return;
      }
      setUserPatron(null);
    };
    queueMicrotask(readPatron);

    // Programar automáticamente los recordatorios push para los patronos del usuario
    schedulePatronFeastReminders(initialSaints, locale);

    window.addEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, readPatron);
    window.addEventListener(ALTAR_RESTORED_EVENT, readPatron);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, readPatron);
    window.addEventListener('storage', readPatron);
    return () => {
      controller.abort();
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, readPatron);
      window.removeEventListener(ALTAR_RESTORED_EVENT, readPatron);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, readPatron);
      window.removeEventListener('storage', readPatron);
    };
  }, [initialSaints, locale]);

  // Sincronizar configuración del devocionario personal
  useEffect(() => {
    queueMicrotask(() => setDevConfig(getDevocionarioConfig()));
    const handleStorage = () => {
      setDevConfig(getDevocionarioConfig());
    };
    window.addEventListener(DEVOTIONAL_STATE_EVENT, handleStorage);
    window.addEventListener(ALTAR_RESTORED_EVENT, handleStorage);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, handleStorage);
      window.removeEventListener(ALTAR_RESTORED_EVENT, handleStorage);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Sincronización bidireccional con URL searchParams y evento popstate
  const syncFromWindowLocation = useCallback(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q') || '';
    const pqParam = params.get('pq') || '';
    const catParam = params.get('cat') || 'Todos';
    const needParam = params.get('need') || 'all';
    const tabParam = params.get('tab');
    const sectionParam = params.get('section');
    const prayerParam = params.get('prayer');
    const psalmParam = params.get('psalm');
    const latParam = params.get('lat') === '1';
    const liturgyParam = params.get('liturgy') === '1';
    const saintParam = params.get('saint') || '';

    const validSection: PrayerSectionKey | null =
      sectionParam === 'catecismo' ||
      sectionParam === 'juvenil' ||
      sectionParam === 'salmos' ||
      sectionParam === 'familia'
        ? sectionParam
        : null;

    const matchedPrayer = prayerParam
      ? ALL_UNIFIED_PRAYERS.find((p) => p.id === prayerParam) || null
      : null;

    const psalmsList = REFUGE_PSALMS[locale] || REFUGE_PSALMS.es;
    const matchedPsalm = psalmParam
      ? psalmsList.find((p) => p.id === psalmParam) || null
      : null;

    const shouldOpenCatecismo =
      tabParam === 'catecismo' ||
      validSection !== null ||
      matchedPrayer !== null ||
      matchedPsalm !== null ||
      Boolean(pqParam);

    const validNeed: SpiritualNeedFilter =
      needParam === 'health' ||
      needParam === 'family' ||
      needParam === 'work' ||
      needParam === 'studies' ||
      needParam === 'causes'
        ? needParam
        : 'all';

    setSearchInput(qParam);
    setSearch(qParam);
    setPrayerSearchInput(pqParam);
    setPrayerSearch(pqParam);
    setCategory(CATEGORY_KEYS.includes(catParam) ? catParam : 'Todos');
    setSpiritualFilter(validNeed);
    setActiveTab(shouldOpenCatecismo ? 'catecismo' : 'santoral');
    setSelectedCatechismPrayer(matchedPrayer);
    setSelectedPsalm(matchedPsalm);
    setDetailInLatin(latParam);
    setLiturgyModalOpen(liturgyParam);
    setRequestedSaintParam(saintParam);

    if (shouldOpenCatecismo && validSection && !matchedPrayer && !matchedPsalm) {
      setHighlightedSection(validSection);
      if (!hasCompletedInitialSyncRef.current) {
        const headingId = SECTION_HEADING_IDS[validSection];
        setTimeout(() => {
          const el = document.getElementById(headingId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 90);
      }
    } else {
      setHighlightedSection(null);
    }
    hasCompletedInitialSyncRef.current = true;
  }, [locale]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    queueMicrotask(() => {
      const params = new URLSearchParams(window.location.search);
      const hasDeepTarget = Boolean(
        params.get('saint') ||
        params.get('prayer') ||
        params.get('psalm') ||
        params.get('liturgy')
      );
      const restored = !hasDeepTarget
        ? consumeRouteScroll<{ visibleCount?: number }>()
        : null;

      syncFromWindowLocation();

      if (restored) {
        if (typeof restored.extra?.visibleCount === 'number' && restored.extra.visibleCount > 24) {
          setVisibleCount(restored.extra.visibleCount);
        }
        pendingRestoredScrollRef.current = restored.scrollY;
        restoreScroll(restored.scrollY);
      }
    });
    const onPopState = () => {
      syncFromWindowLocation();
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [syncFromWindowLocation, consumeRouteScroll, restoreScroll]);

  // Reforzar restauración tras re-renderizar visibleCount al volver de ficha de Santo
  useEffect(() => {
    if (pendingRestoredScrollRef.current === null) return;
    const targetY = pendingRestoredScrollRef.current;
    pendingRestoredScrollRef.current = null;
    restoreScroll(targetY);
  }, [visibleCount, restoreScroll]);

  // Reset del cursor de paginación solo cuando el usuario cambia búsqueda o categoría
  useEffect(() => {
    const nextKey = `${search}|${category}`;
    if (!prevFilterKeyRef.current) {
      prevFilterKeyRef.current = nextKey;
      return;
    }
    if (prevFilterKeyRef.current !== nextKey) {
      prevFilterKeyRef.current = nextKey;
      queueMicrotask(() => setVisibleCount(24));
    }
  }, [search, category]);

  const toggleDevocionarioRoutine = (prayerId: string, routine: 'morning' | 'night', e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    const current = devConfig || getDevocionarioConfig();
    const currentVal = Boolean(current[routine]?.[prayerId]);
    const updated: DevocionarioConfig = {
      ...current,
      [routine]: {
        ...current[routine],
        [prayerId]: !currentVal
      }
    };
    saveDevocionarioConfig(updated);
    setDevConfig(updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_EVENT));
    }
  };

  // Devociones del país del usuario (importadas directamente desde el módulo central)
  const localDevotions = useMemo(() => countryDevotionMap(country), [country]);

  // Offline-First: Catálogo limpio proveniente exclusivamente de Supabase respaldado en localStorage
  const [offlineSaints, setOfflineSaints] = useState<SaintRecord[]>(() => {
    if (typeof window !== 'undefined' && (!initialSaints || initialSaints.length === 0)) {
      try {
        const cached = safeGetItem(`lumenpax_santoral_supabase_single_v1_${locale}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {}
    }
    return [];
  });

  // Guardar en localStorage bajo la clave única limpia e invalidar cualquier caché anterior mixta
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      safeRemoveByPrefix('lumenpax_offline_saints_v1_');
      if (initialSaints && initialSaints.length > 0) {
        safeSetItem(`lumenpax_santoral_supabase_single_v1_${locale}`, JSON.stringify(initialSaints));
      } else if (offlineSaints.length === 0) {
        const cached = safeGetItem(`lumenpax_santoral_supabase_single_v1_${locale}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) queueMicrotask(() => setOfflineSaints(parsed));
        }
      }
    } catch {}
  }, [initialSaints, locale, offlineSaints.length]);

  // Fuente Única de Verdad: Exclusivamente los registros publicados provenientes de Supabase
  const allSaints = useMemo(() => {
    const baseList = (initialSaints && initialSaints.length > 0)
      ? initialSaints
      : offlineSaints;

    const consolidated = deduplicateSaintsStrict(baseList).filter(
      (s) => s.is_published !== false && s.curation_status !== 'pending_review' && s.curation_status !== 'needs_correction'
    );

    return sortSaintsChronologically(consolidated, deviceTodayMMDD || todayMMDD || getTodayMMDD());
  }, [initialSaints, offlineSaints, deviceTodayMMDD, todayMMDD]);

  // Festividad de Hoy (proveniente exclusivamente de Supabase o liturgia externa si el día estuviera vacío)
  const { todaySaint, isExactToday, isPatronFallback, isExternal } = useMemo(() => {
    const localMatches = allSaints.filter(s => s.feast_date === deviceTodayMMDD);
    if (localMatches.length > 0) {
      const marian = localMatches.find(s => s.category === 'mariana');
      const picked = marian || localMatches[0];
      return { todaySaint: picked, isExactToday: true, isPatronFallback: false, isExternal: false };
    }

    if (initialTodaySaint && (deviceTodayMMDD === todayMMDD || isInitialExternal)) {
      return {
        todaySaint: initialTodaySaint,
        isExactToday: true,
        isPatronFallback: false,
        isExternal: Boolean(isInitialExternal || initialTodaySaint.category === 'liturgia')
      };
    }

    const currentLit = liveLiturgy || liturgy;
    if (currentLit?.celebrationTitle) {
      const extRecord: SaintRecord = {
        id: `liturgy-${deviceTodayMMDD}`,
        canonical_name: currentLit.celebrationTitle,
        feast_date: deviceTodayMMDD,
        category: 'liturgia',
        image_url: null,
        saints_translations: [],
        title: currentLit.celebrationTitle,
        biography: '',
        patronage: currentLit.celebrationRank || currentLit.seasonName || 'Calendario Litúrgico de la Iglesia Católica',
        prayer: '',
        language_code: locale,
        formattedDate: formatFeastDate(deviceTodayMMDD, locale)
      };
      return {
        todaySaint: extRecord,
        isExactToday: true,
        isPatronFallback: false,
        isExternal: true
      };
    }

    const fallbackRes = selectFeastOfDaySaint(allSaints, deviceTodayMMDD, {
      userPatronId: userPatron?.id,
      userPatronTitle: userPatron?.title,
      externalCelebrationTitle: currentLit?.celebrationTitle,
      celebrationRank: currentLit?.celebrationRank,
      locale
    });
    return {
      todaySaint: fallbackRes.todaySaint,
      isExactToday: fallbackRes.isExactToday,
      isPatronFallback: fallbackRes.isPatronFallback,
      isExternal: fallbackRes.isExternal
    };
  }, [allSaints, deviceTodayMMDD, todayMMDD, initialTodaySaint, isInitialExternal, liveLiturgy, liturgy, locale, userPatron]);

  // Filtrado de Santos con exclusión por ID del Santo destacado arriba ("Festividad de Hoy") para cero doble renderizado
  const todaySaintId = todaySaint?.id;
  const filteredSaints = useMemo(() => {
    const categorySaints = category === "Todos"
      ? allSaints
      : allSaints.filter(s => s.category === category);

    let base = categorySaints;
    if (spiritualFilter !== 'all') {
      base = base.filter(s => matchesSpiritualNeed(s, spiritualFilter));
    }

    const q = search.trim();

    if (!q) {
      // Excluir el santo que ya se muestra arriba destacado como "Festividad de Hoy"
      if (category === 'Todos' && todaySaintId && !isExternal) {
        base = base.filter(s => s.id !== todaySaintId);
      }
      if (category === 'mariana') {
        return applyPinnedSaintsOrder(base, category);
      }
      return base;
    }

    return searchSaintsByName(base, q, locale);
  }, [allSaints, search, category, spiritualFilter, locale, todaySaintId, isExternal]);

  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const target = entries[0];
      if (target.isIntersecting) {
        setVisibleCount(prev => Math.min(prev + 24, filteredSaints.length));
      }
    }, { threshold: 0.1, rootMargin: "100px" });

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [filteredSaints.length]);

  // Si viene ?saint=<id-o-slug>, encontrarlo, asegurarlo visible, resaltarlo y hacer scroll suave
  useEffect(() => {
    if (!requestedSaintParam || allSaints.length === 0) return;
    const targetSlug = slugifySaintValue(requestedSaintParam);
    const matched = allSaints.find((s) => {
      if (s.id === requestedSaintParam || s.id.toLowerCase() === requestedSaintParam.toLowerCase()) return true;
      const transTitle = s.saints_translations?.[0]?.title || '';
      return (
        slugifySaintValue(s.canonical_name) === targetSlug ||
        slugifySaintValue(s.title) === targetSlug ||
        (transTitle && slugifySaintValue(transTitle) === targetSlug)
      );
    });
    if (!matched) {
      queueMicrotask(() => setHighlightedSaintId(null));
      return;
    }

    queueMicrotask(() => {
      setHighlightedSaintId(matched.id);
      const idx = filteredSaints.findIndex((s) => s.id === matched.id);
      if (idx >= 0 && idx >= visibleCount) {
        setVisibleCount(idx + 6);
      }
      setTimeout(() => {
        const cardEl =
          document.getElementById(`saint-card-${matched.id}`) ||
          (matched.id === todaySaintId ? document.getElementById('today-saint-card') : null);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
    });
  }, [requestedSaintParam, allSaints, filteredSaints, visibleCount, todaySaintId]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    replaceUrlSync({ q: val.trim() ? val : null, saint: null });
    startTransition(() => {
      setSearch(val);
    });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    replaceUrlSync({ q: null, saint: null });
    startTransition(() => {
      setSearch("");
    });
  };

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    replaceUrlSync({ cat: cat === 'Todos' ? null : cat });
  };

  const handleSpiritualFilterChange = (need: SpiritualNeedFilter) => {
    setSpiritualFilter(need);
    replaceUrlSync({ need: need === 'all' ? null : need });
  };

  const handlePrayerSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPrayerSearchInput(val);
    replaceUrlSync({ pq: val.trim() ? val : null });
    startPrayerTransition(() => {
      setPrayerSearch(val);
    });
  };

  const handleClearPrayerSearch = () => {
    setPrayerSearchInput("");
    replaceUrlSync({ pq: null });
    startPrayerTransition(() => {
      setPrayerSearch("");
    });
  };

  const filteredCatechismPrayers = useMemo(() => {
    const q = prayerSearch.trim().toLowerCase();
    if (!q) return CATECHISM_PRAYERS;
    return CATECHISM_PRAYERS.filter((p) => {
      const trans = getCatechismPrayerData(p.id, locale);
      const title = (trans?.title || p.canonical_name).toLowerCase();
      const latin = (p.latin_name || '').toLowerCase();
      const content = (trans?.content || '').toLowerCase();
      return title.includes(q) || latin.includes(q) || content.includes(q);
    });
  }, [prayerSearch, locale]);

  const filteredYouthPrayers = useMemo(() => {
    const allYouth: UnifiedPrayer[] = [...YOUTH_PASTORAL_PRAYERS, ...EXTRA_YOUTH_PRAYERS];
    const q = prayerSearch.trim().toLowerCase();
    if (!q) return allYouth;
    return allYouth.filter((p) => {
      const trans = resolvePrayerData(p, locale);
      const title = (trans?.title || p.canonical_name).toLowerCase();
      const latin = (p.latin_name || '').toLowerCase();
      const content = (trans?.content || '').toLowerCase();
      return title.includes(q) || latin.includes(q) || content.includes(q);
    });
  }, [prayerSearch, locale]);

  const filteredChildrenFamilyPrayers = useMemo(() => {
    const q = prayerSearch.trim().toLowerCase();
    if (!q) return CHILDREN_FAMILY_PRAYERS;
    return CHILDREN_FAMILY_PRAYERS.filter((p) => {
      const trans = getExtraPastoralPrayerData(p.id, locale);
      const title = (trans?.title || p.canonical_name).toLowerCase();
      const latin = (p.latin_name || '').toLowerCase();
      const content = (trans?.content || '').toLowerCase();
      return title.includes(q) || latin.includes(q) || content.includes(q);
    });
  }, [prayerSearch, locale]);

  const filteredRefugePsalms = useMemo(() => {
    const q = prayerSearch.trim().toLowerCase();
    const list = REFUGE_PSALMS[locale] || REFUGE_PSALMS.es;
    if (!q) return list;
    return list.filter((p) => {
      const title = p.title.toLowerCase();
      const latin = p.latinTitle.toLowerCase();
      const sub = p.subtitle.toLowerCase();
      const ant = (p.antiphon || '').toLowerCase();
      return title.includes(q) || latin.includes(q) || sub.includes(q) || ant.includes(q);
    });
  }, [prayerSearch, locale]);

  return (
    <main className="flex-1 flex flex-col font-sans bg-background text-text-main p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full transition-colors duration-300 pb-28">
      {/* Header */}
      <header className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h1 className="font-serif text-[#1C1917] dark:text-[#D4AF37] text-2xl font-bold">
            {sDict.title || "Santoral"}
          </h1>
        </div>
        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] font-serif">
          {sDict.subtitle || "Intercesores, doctores y modelos de santidad de la Iglesia Católica."}
        </p>
      </header>

      <CatholicScriptureBanner verseId="heb12_1" locale={locale} className="mb-4" />

      {/* Pestañas de Navegación Independiente con Blindaje de Historial PWA */}
      <div role="tablist" aria-label="Secciones de devoción" className="grid grid-cols-2 p-1 bg-[#EAE4D7] dark:bg-[#1c1c1f] rounded-2xl mb-4 border border-black/5 dark:border-white/5">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'santoral'}
          onClick={() => {
            if (activeTab === 'catecismo') {
              handleCloseCatecismoTab();
            } else {
              setActiveTab('santoral');
            }
            if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`py-2.5 px-3 rounded-xl text-base font-serif font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activeTab === 'santoral'
            ? 'bg-background dark:bg-[#27272a] text-[#78540B] dark:text-[#D4AF37] shadow-sm'
            : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <span aria-hidden="true">☩</span>
          <span>{sDict.saints_tab || SAINTS_TAB_LABELS[locale] || SAINTS_TAB_LABELS.es}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'catecismo'}
          onClick={() => handleOpenCatechismTab('catecismo')}
          className={`py-2.5 px-3 rounded-xl text-base font-serif font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activeTab === 'catecismo'
            ? 'bg-background dark:bg-[#27272a] text-[#78540B] dark:text-[#D4AF37] shadow-sm'
            : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <span aria-hidden="true">✝</span>
          <span>{sDict.prayers_and_psalms || PRAYERS_TAB_LABELS[locale] || PRAYERS_TAB_LABELS.es}</span>
        </button>
      </div>

      {/* FLUJO 1: SANTORAL CON BÚSQUEDA EXCLUSIVA POR NOMBRE */}
      {activeTab === 'santoral' && (
        <div className="flex flex-col gap-4 animate-in fade-in duration-300">
          {/* Barra de búsqueda exclusiva para nombres de santos y advocaciones */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#27272A] dark:text-[#D4D4D8] pointer-events-none" size={18} />
              <input
                type="text"
                placeholder={SAINT_SEARCH_PLACEHOLDERS[locale] || sDict.search_by_name || sDict.search_placeholder || "Buscar santo o advocación..."}
                value={searchInput}
                onChange={handleSearchChange}
                className="w-full bg-[#EAE4D7] dark:bg-[#27272A] text-text-main text-base border border-black/10 dark:border-transparent rounded-2xl pl-11 pr-11 py-3 outline-none placeholder:text-[#27272A]/70 dark:placeholder:text-[#D4D4D8]/70 focus:border-[#D4AF37]/50 transition-colors"
              />
              {isPending ? (
                <Loader2 size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37] animate-spin pointer-events-none" />
              ) : searchInput ? (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5] p-1 cursor-pointer transition-colors"
                  title={clearSearchLabel}
                  aria-label={clearSearchLabel}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Píldoras de Filtro Rápido por Necesidad Espiritual */}
            <div className="flex items-center overflow-x-auto whitespace-nowrap gap-2 pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {SPIRITUAL_FILTERS.map((f) => {
                const label = (sDict[f.dictKey] as string) || f.fallback;
                const isActive = spiritualFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSpiritualFilterChange(f.id)}
                    className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 min-h-[36px] ${
                      isActive
                        ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#111113] shadow-xs scale-[1.02]'
                        : 'bg-[#F3EFE6] text-[#111113] border border-[#B8B0A0] dark:bg-[#1E1E22] dark:text-[#F4F4F5] dark:border-zinc-700 hover:border-[#78530D] dark:hover:border-[#D4AF37]'
                    }`}
                  >
                    {renderSpiritualFilterIcon(f.id)}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Categorías Oficiales de Santos */}
            <div className="flex items-center overflow-x-auto whitespace-nowrap gap-2 pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {CATEGORY_KEYS.map(cat => {
                const label = cat === 'Todos' ? (sDict.all_categories || 'Todos') : (CATEGORY_LABELS[cat]?.[locale] || cat);
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase transition-colors min-h-[42px] cursor-pointer ${isActive
                      ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#121214] shadow-xs'
                      : 'bg-[#F3EFE6] text-[#111113] border border-[#B8B0A0] dark:bg-[#1E1E22] dark:text-[#F4F4F5] dark:border-zinc-700 hover:border-[#78530D] dark:hover:border-[#D4AF37]'
                      }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Barra de Retroalimentación Visual de Búsqueda y Filtros */}
            <SearchFeedbackBar
              totalResults={filteredSaints.length}
              query={search}
              category={category}
              isPending={isPending}
              onClear={() => {
                setSearchInput("");
                setCategory('Todos');
                setSpiritualFilter('all');
                replaceUrlSync({ q: null, cat: null, need: null, saint: null });
                startTransition(() => {
                  setSearch("");
                });
              }}
              labelSingular={sDict.saint_singular || "santo o advocación"}
              labelPlural={sDict.saint_plural || "santos y devociones"}
            />

            {/* Acceso Rápido: Continuar donde lo dejé (Memoria Local) */}
            {lastViewedSaint && !search && (
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37]/15 via-[#F3EFE6] to-[#D4AF37]/10 dark:from-[#D4AF37]/15 dark:via-[#1a1a1c] dark:to-[#121214] border border-[#78530D]/35 dark:border-[#D4AF37]/35 shadow-xs gap-2">
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shrink-0">
                    <Bookmark size={15} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] font-bold">
                      {sDict.continue_reading || "Continuar donde lo dejé"}
                    </span>
                    <span className="font-serif text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] break-words">
                      {lastViewedSaint.title}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/${locale}/santoral/${lastViewedSaint.id}`}
                  onClick={() => {
                    saveRouteScroll({ visibleCount });
                    recordLastViewedSaint(lastViewedSaint.id, lastViewedSaint.title, lastViewedSaint.date);
                  }}
                  className="shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#111113] hover:opacity-90 transition-opacity inline-flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span>{sDict.read_prayer || "Rezar"}</span>
                  <ChevronLeft size={14} className="rotate-180" />
                </Link>
              </div>
            )}
          </div>

          {/* Tarjeta Principal "Hoy en la Iglesia Católica": Conexión en vivo API Calapi + saints_catalog */}
          {!search && (() => {
            const activeLit = liveLiturgy || liturgy;
            const todayTrans = todaySaint?.saints_translations?.[0];
            const todayTitle = todaySaint ? formatSaintTitle(todayTrans?.title || todaySaint.title, locale) : (activeLit?.celebrationTitle || '');
            const todayPatronage = todayTrans?.patronage || todaySaint?.patronage;
            const todayBiography = todayTrans?.biography || todaySaint?.biography;
            const todayPrayer = todayTrans?.prayer || todaySaint?.prayer;
            const todayFeastDate = todaySaint?.formattedDate || (todaySaint ? formatFeastDate(todaySaint.feast_date, locale) : activeLit?.formattedDate);

            return (
              <div className="px-1 space-y-3">
                {activeLit && (
                  <button
                    type="button"
                    onClick={handleOpenLiturgyModal}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-sm hover:shadow-md group relative overflow-hidden"
                    style={{
                      backgroundColor: `${activeLit.hex}14`,
                      borderColor: `${activeLit.hex}40`,
                      boxShadow: `0 4px 18px ${activeLit.hex}15`
                    }}
                    title={sDict.official_calendar || "Calendario Litúrgico Oficial"}
                  >
                    <div
                      className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-xl pointer-events-none opacity-40 transition-opacity"
                      style={{ backgroundColor: activeLit.hex }}
                    />

                    <div className="flex items-center justify-between gap-2 mb-2 relative z-10 flex-wrap">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_8px_currentColor] animate-pulse"
                          style={{ backgroundColor: activeLit.hex, color: activeLit.hex }}
                        />
                        <span className="text-sm font-bold uppercase tracking-wider text-[#111113] dark:text-[#F4F4F5] font-serif">
                          {sDict.today_in_church || TODAY_IN_CHURCH_LABELS[locale || 'es'] || TODAY_IN_CHURCH_LABELS.es}
                        </span>
                        <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-medium hidden sm:inline lining-nums tabular-nums">
                          • {activeLit.formattedDate}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className="text-xs sm:text-sm font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border"
                          style={{
                            backgroundColor: `${activeLit.hex}22`,
                            borderColor: `${activeLit.hex}50`,
                            color: activeLit.color === 'white' ? '#78530D' : activeLit.hex
                          }}
                        >
                          {activeLit.seasonName}
                        </span>
                        {activeLit.celebrationRank && (
                          <span className="text-sm font-serif italic text-[#3F3F46] dark:text-[#E4E4E7] hidden sm:inline">
                            • {activeLit.celebrationRank}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 w-full relative z-10">
                      <h3 className="w-full text-xl font-serif font-semibold leading-snug text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
                        {activeLit.celebrationTitle}
                        {todaySaint && !isExternal && !activeLit.celebrationTitle.toLowerCase().includes(todayTitle.toLowerCase())
                          ? ` · ${todayTitle}`
                          : ''}
                      </h3>
                      <p className="w-full text-[15px] font-medium text-[#27272A] dark:text-[#E4E4E7] mt-2 flex items-center gap-2 flex-wrap">
                        <span className="font-serif">
                          {sDict.liturgical_color || LITURGICAL_COLOR_LABELS[locale || 'es'] || LITURGICAL_COLOR_LABELS.es} {activeLit.colorName[locale || 'es'] || activeLit.colorName.es}
                        </span>
                        {activeLit.cycle && (
                          <span className="opacity-90 lining-nums tabular-nums">
                            {/^[ABC]$/i.test(activeLit.cycle.trim())
                              ? (LITURGICAL_CYCLE_LABELS[locale || 'es'] || LITURGICAL_CYCLE_LABELS.es).replace('{cycle}', activeLit.cycle.trim())
                              : `• ${activeLit.cycle}`}
                          </span>
                        )}
                      </p>
                      <div className="pt-2">
                        <div className="inline-flex items-center gap-1.5 mt-3 min-h-[40px] px-4 py-2 rounded-xl bg-black/5 dark:bg-white/10 text-sm font-semibold text-[#78530D] dark:text-[#E5C158] border border-[#78530D]/30 dark:border-white/10 group-hover:border-[#78530D] dark:group-hover:border-[#D4AF37]/50 transition-colors">
                          <span>{sDict.view_season || "Ver tiempo"}</span>
                          <Info size={15} />
                        </div>
                      </div>
                    </div>
                  </button>
                )}

                {category === "Todos" && todaySaint && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-sm uppercase tracking-wider text-[#27272A] dark:text-[#E4E4E7] font-bold flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full animate-pulse shadow-sm"
                          style={{ backgroundColor: activeLit?.hex || '#1D5A3A' }}
                        />
                        {isExactToday
                          ? (sDict.today_feast || 'Santo o Festividad del Día en la Iglesia Católica')
                          : (isPatronFallback
                            ? (sDict.patron_altar || 'Patrono de tu Altar · Oración del Día')
                            : (sDict.today_feast || 'Festividad del Día'))}
                      </h2>
                    </div>

                    {isExternal ? (
                      <div
                        id="today-saint-card"
                        onClick={handleOpenLiturgyModal}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleOpenLiturgyModal(); }}
                        className="group relative p-5 rounded-2xl bg-[#F3EFE6] dark:bg-[#1a1a1c] cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all overflow-hidden border block text-left"
                        style={{
                          borderColor: `${activeLit?.hex || '#D4AF37'}40`,
                          boxShadow: `0 0 25px ${activeLit?.haloRgba || 'rgba(212,175,55,0.1)'}, 0 4px 15px rgba(0,0,0,0.03)`
                        }}
                      >
                        <div
                          className="absolute top-0 left-0 w-full h-[2px] opacity-90 transition-all"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${activeLit?.hex || '#D4AF37'}, transparent)`
                          }}
                        />

                        <div className="flex justify-between items-start gap-3 mb-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-1 text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158]">
                              <BookOpen size={14} className="text-[#78530D] dark:text-[#E5C158]" />
                              <span>{sDict.liturgical_celebration || 'Celebración Litúrgica de la Iglesia Católica'}</span>
                            </div>
                            <h3 className="font-serif text-xl sm:text-2xl text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors font-semibold leading-snug">
                              {todayTitle}
                            </h3>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap lining-nums tabular-nums">
                            {todayFeastDate}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#78530D]/20 dark:border-[#D4AF37]/20 text-sm">
                          <span className="text-[#27272A] dark:text-[#E4E4E7] font-serif italic flex items-start gap-1.5 text-base">
                            <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158] mt-0.5 shrink-0" />
                            <span>{todayPatronage || activeLit?.seasonName || liturgicalSeasonFallback}</span>
                          </span>
                          <span className="text-sm font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                            <span>{sDict.view_liturgy_readings || 'Ver Liturgia y Lecturas'}</span>
                            <ChevronRight size={15} />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <Link
                        id="today-saint-card"
                        href={`/${locale}/santoral/${todaySaint.id}`}
                        onClick={() => {
                          saveRouteScroll({ visibleCount });
                          recordLastViewedSaint(todaySaint.id, todayTitle, todaySaint.feast_date);
                        }}
                        className={`group relative p-5 sm:p-6 rounded-2xl bg-[#F3EFE6] dark:bg-[#1a1a1c] cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all overflow-hidden border block ${
                          highlightedSaintId === todaySaint.id
                            ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/60'
                            : 'border-[#D6CFC2] dark:border-[#3F3F46]'
                        }`}
                        style={{
                          boxShadow: `0 0 25px ${activeLit?.haloRgba || 'rgba(212,175,55,0.1)'}, 0 4px 15px rgba(0,0,0,0.03)`
                        }}
                      >
                        <div
                          className="absolute top-0 left-0 w-full h-[2px] opacity-90 transition-all"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${activeLit?.hex || '#D4AF37'}, transparent)`
                          }}
                        />

                        <div className="flex justify-between items-start gap-3 mb-2">
                          <h3 className="font-serif text-xl sm:text-2xl text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors font-semibold leading-snug">
                            {todayTitle}
                          </h3>
                          <span className="shrink-0 text-sm font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap lining-nums tabular-nums">
                            {todayFeastDate}
                          </span>
                        </div>

                        {todayPatronage && (
                          <p className="text-base text-[#78530D] dark:text-[#E5C158] font-medium mb-2 flex items-start gap-1.5">
                            <Church size={14} className="mt-0.5 shrink-0" />
                            <span>{todayPatronage}</span>
                          </p>
                        )}

                        {todayBiography && (
                          <p className="text-base leading-relaxed text-[#27272A] dark:text-[#E4E4E7] italic">
                            &quot;{todayBiography}&quot;
                          </p>
                        )}

                        {todayPrayer && (
                          <div className="mt-3 pt-2.5 border-t border-[#78530D]/20 dark:border-[#D4AF37]/30">
                            <div className="flex items-center gap-1.5 text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] mb-1.5">
                              <span>{sDict.full_intercession_prayer || "Oración de Intercesión Completa"}</span>
                            </div>
                            <div className="text-lg text-[#111113] dark:text-[#F4F4F5] font-serif italic leading-relaxed whitespace-pre-line bg-[#EAE4D7]/60 dark:bg-[#121214]/60 p-3.5 rounded-xl border border-[#78530D]/20 dark:border-[#D4AF37]/25">
                              {renderLiturgicalText(todayPrayer)}
                            </div>
                          </div>
                        )}

                        {/* Enlace sutil de reporte pastoral / corrección / patrono */}
                        <div className="mt-4 pt-2.5 border-t border-black/10 dark:border-white/10 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158]">
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.location.href = `mailto:buzon@lumenpax.org?subject=${encodeURIComponent(`${reportMailtoSubject}: ${todayTitle}`)}`;
                            }}
                            className="underline decoration-dotted transition-colors hover:underline cursor-pointer"
                          >
                            {sDict.report_saint_fix || "¿Notas algún detalle por corregir o falta el patrono de tu comunidad? Avísanos aquí"}
                          </span>
                        </div>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Lista de Resultados de Santos */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6 animate-in fade-in duration-300 transition-opacity ${isPending ? 'opacity-50' : 'opacity-100'
              }`}
          >
            {filteredSaints.slice(0, visibleCount).map((s, index) => {
              const trans = s.saints_translations?.[0];
              const title = formatSaintTitle(trans?.title || s.title, locale);
              const patronage = trans?.patronage || s.patronage;
              const biography = trans?.biography || s.biography;
              const prayer = trans?.prayer || s.prayer;
              const feastDate = formatFeastDate(s.feast_date, locale);
              const isLocal = s.canonical_name === localDevotions.s || s.canonical_name === localDevotions.m;
              const catLabel = CATEGORY_LABELS[s.category]?.[locale] || s.category;

              return (
                <Link
                  key={s.id}
                  id={`saint-card-${s.id}`}
                  href={`/${locale}/santoral/${s.id}`}
                  onClick={() => {
                    saveRouteScroll({ visibleCount });
                    recordLastViewedSaint(s.id, title, s.feast_date);
                  }}
                  style={{ animationDelay: `${Math.min(index * 25, 250)}ms` }}
                  className={`search-result-item group flex items-start justify-between p-4 rounded-xl cursor-pointer hover:bg-black/5 dark:hover:bg-[#1c1c1e] transition-all active:scale-[0.99] ${isLocal
                    ? 'bg-gradient-to-r from-[#EAE4D7] dark:from-[#1c1c1e] to-background dark:to-[#121214] border-l-2 border-l-[#D4AF37] border-y border-r border-black/5 dark:border-white/5 shadow-md'
                    : 'bg-[#F3EFE6] dark:bg-[#171719] border border-black/5 dark:border-white/[0.02]'
                    } ${highlightedSaintId === s.id ? 'ring-2 ring-[#D4AF37] border-[#D4AF37]' : ''}`}
                >
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0 pr-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-serif text-base transition-colors leading-snug break-words ${isLocal ? 'text-[#78530D] dark:text-[#E5C158] font-bold' : 'text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158]'}`}>
                        <SearchHighlight text={title} query={search} />
                      </h3>
                      <span className="text-xs sm:text-sm font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] shrink-0 bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/25 mt-0.5 inline-flex items-center justify-center text-center leading-snug lining-nums tabular-nums">
                        {feastDate}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] tracking-wide flex-wrap">
                      <span className="capitalize">{catLabel}</span>
                      {patronage && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-zinc-400"></span>
                          <span className="italic text-[#111113] dark:text-[#E4E4E7]">
                            <SearchHighlight text={patronage} query={search} />
                          </span>
                        </>
                      )}
                      {isLocal && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-zinc-400"></span>
                          <span className="text-[#78530D] dark:text-[#E5C158] font-semibold">
                            {sDict.regional_patron || "Patrono Regional"}
                          </span>
                        </>
                      )}
                    </div>

                    {biography && (
                      <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed italic mt-0.5">
                        &quot;{biography}&quot;
                      </p>
                    )}

                    {prayer && (
                      <div className="mt-2.5 pt-2 border-t border-[#78530D]/25 dark:border-[#D4AF37]/25">
                        <div className="flex items-center gap-1 text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] mb-1">
                          <span>• {sDict.intercession_prayer || "Oración de Intercesión"}</span>
                        </div>
                        <div className="text-base sm:text-lg text-[#111113] dark:text-[#F4F4F5] font-serif italic leading-relaxed whitespace-pre-line bg-[#EAE4D7]/50 dark:bg-[#121214]/50 p-2.5 rounded-lg border border-[#78530D]/20 dark:border-[#D4AF37]/20">
                          {renderLiturgicalText(prayer)}
                        </div>
                      </div>
                    )}

                    {/* Enlace de corrección o patrono al pie de la ficha */}
                    <div className="mt-2 pt-1.5 border-t border-black/10 dark:border-white/10">
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (typeof window !== 'undefined') {
                            window.location.href = `mailto:buzon@lumenpax.org?subject=${encodeURIComponent(`${reportMailtoSubject}: ${title}`)}`;
                          }
                        }}
                        className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] underline decoration-dotted transition-colors inline-block cursor-pointer"
                      >
                        {sDict.report_saint_fix || "¿Notas algún detalle por corregir o falta el patrono de tu comunidad? Avísanos aquí"}
                      </span>
                    </div>
                  </div>
                  <ChevronLeft size={16} className={`rotate-180 transition-colors shrink-0 mt-1 ${isLocal ? 'text-[#78530D] dark:text-[#D4AF37]' : 'text-[#3F3F46] dark:text-[#E4E4E7] group-hover:text-[#78530D] dark:group-hover:text-[#D4AF37]'}`} />
                </Link>
              );
            })}

            {visibleCount < filteredSaints.length && (
              <div ref={loaderRef} className="py-8 flex justify-center">
                <div className="w-5 h-5 rounded-full border-2 border-zinc-400 dark:border-zinc-700 border-t-[#D4AF37] animate-spin"></div>
              </div>
            )}

            {/* EMPTY STATE CON MENSAJE EMPÁTICO Y DE TACTO */}
            {filteredSaints.length === 0 && (
              <div className="py-12 px-4 text-center flex flex-col items-center max-w-sm mx-auto animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center mb-3 text-[#78530D] dark:text-[#E5C158]">
                  <Search size={22} className="opacity-85" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#111113] dark:text-[#F4F4F5] mb-1.5">
                  {sDict.saint_not_found || "Santo, santa o advocación no encontrada"}
                </h3>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed break-words">
                  {sDict.empty_state_desc || "Aún no tenemos a este santo, santa o advocación mariana en nuestra lista, pero seguimos trabajando para incluir más. Por favor, verifica que el nombre esté bien escrito o intenta con otro criterio de búsqueda."}
                </p>
                {search && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="mt-4 px-4 py-2 rounded-xl text-sm font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#3F3F46] dark:text-[#E4E4E7] border border-black/10 dark:border-white/15 transition-colors cursor-pointer"
                  >
                    {clearSearchLabel}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Enlace sutil para invitar a explorar las oraciones del catecismo */}
          <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5">
            <button
              type="button"
              onClick={() => handleOpenCatechismTab('catecismo')}
              className="w-full text-left p-4 rounded-2xl bg-[#EAE4D7]/70 dark:bg-[#1c1c1f]/80 hover:bg-[#EAE4D7] dark:hover:bg-[#222226] border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 transition-all flex items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center font-serif text-lg font-bold shrink-0">
                  ✝
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-bold text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
                    {MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1}
                  </h3>
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed lining-nums tabular-nums">
                    {DEVOCIONARIO_TEXTS[locale]?.catechismSubtitle || DEVOCIONARIO_TEXTS.es.catechismSubtitle}
                  </p>
                </div>
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#78540B] dark:text-[#D4AF37] shrink-0">
                {sDict.read_prayer || 'Ver oraciones'} →
              </span>
            </button>
          </div>
        </div>
      )}

      {/* FLUJO 2: ÁREA DE ORACIONES EN 4 MÓDULOS INDEPENDIENTES Y DIFERENCIADOS */}
      {activeTab === 'catecismo' && (() => {
        const devLocaleTexts = DEVOCIONARIO_TEXTS[locale] || DEVOCIONARIO_TEXTS.es;
        const cleanBtnMorning = stripRoutinePrefix(sDict.add_to_morning || devLocaleTexts.addMorningBtn);
        const cleanBtnInMorning = stripRoutinePrefix(sDict.in_morning || devLocaleTexts.removeMorningBtn);
        const cleanBtnNight = stripRoutinePrefix(sDict.add_to_night || devLocaleTexts.addNightBtn);
        const cleanBtnInNight = stripRoutinePrefix(sDict.in_night || devLocaleTexts.removeNightBtn);
        const moduleWord = MODULE_WORD_LABELS[locale] || MODULE_WORD_LABELS.es;
        const readPrayerLabel = sDict.read_prayer || 'Rezar oración';
        const totalPrayerResults =
          filteredCatechismPrayers.length +
          filteredYouthPrayers.length +
          filteredRefugePsalms.length +
          filteredChildrenFamilyPrayers.length;

        return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Barra de búsqueda exclusiva para oraciones y salmos */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#27272A] dark:text-[#D4D4D8] pointer-events-none" size={18} />
              <input
                type="text"
                placeholder={PRAYER_SEARCH_PLACEHOLDERS[locale] || sDict.search_prayers_placeholder || "Buscar oración o salmo..."}
                value={prayerSearchInput}
                onChange={handlePrayerSearchChange}
                className="w-full bg-[#EAE4D7] dark:bg-[#27272A] text-text-main text-base border border-black/10 dark:border-transparent rounded-2xl pl-11 pr-11 py-3 outline-none placeholder:text-[#27272A]/70 dark:placeholder:text-[#D4D4D8]/70 focus:border-[#D4AF37]/50 transition-colors"
              />
              {isPrayerPending ? (
                <Loader2 size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37] animate-spin pointer-events-none" />
              ) : prayerSearchInput ? (
                <button
                  type="button"
                  onClick={handleClearPrayerSearch}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5] p-1 cursor-pointer transition-colors"
                  title={clearSearchLabel}
                  aria-label={clearSearchLabel}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <SearchFeedbackBar
              totalResults={totalPrayerResults}
              query={prayerSearch}
              isPending={isPrayerPending}
              onClear={handleClearPrayerSearch}
              labelSingular={sDict.prayers_and_psalms || "oración o salmo"}
              labelPlural={sDict.prayers_and_psalms || "oraciones y salmos"}
            />
          </div>

          {/* EMPTY STATE PARA BÚSQUEDA DE ORACIONES Y SALMOS */}
          {prayerSearch && totalPrayerResults === 0 && (
            <div className="py-12 px-4 text-center flex flex-col items-center max-w-sm mx-auto search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-3 text-[#78540B] dark:text-[#D4AF37]">
                <Search size={22} className="opacity-80" />
              </div>
              <h3 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">
                {noPrayerMatchesLabel}
              </h3>
              <button
                type="button"
                onClick={handleClearPrayerSearch}
                className="mt-4 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#111113] dark:text-[#F4F4F5] border border-black/15 dark:border-white/15 transition-colors cursor-pointer"
              >
                {clearSearchLabel}
              </button>
            </div>
          )}

          {/* MÓDULO 1 — ORACIONES FUNDAMENTALES DEL CATECISMO */}
          {filteredCatechismPrayers.length > 0 && (
          <section aria-labelledby="catecismo-heading" className="flex flex-col gap-3">
            <div className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border shadow-sm transition-all ${highlightedSection === 'catecismo' ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40' : 'border-[#D6CFC2] dark:border-[#3F3F46]'}`}>
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <Cross size={20} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  <h2 id="catecismo-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                    {`${moduleWord} 1 — ${MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 max-w-full whitespace-normal break-words text-center leading-snug">
                  {MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1}
                </span>
              </div>
              <p className="text-base font-medium text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed lining-nums tabular-nums">
                {sDict.catechism_prayers_desc || "Las 12 oraciones fundamentales de la Iglesia Católica con texto íntegro, audio coral y conmutador Latín."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6 mt-1">
              {filteredCatechismPrayers.map((prayer, index) => (
                <PastoralPrayerCard
                  key={prayer.id}
                  prayer={prayer}
                  index={index}
                  locale={locale}
                  prayerSearch={prayerSearch}
                  badgeLabel={MOMENT_BADGES[locale]?.[prayer.suggestedMoment] || MOMENT_BADGES.es[prayer.suggestedMoment]}
                  badgeIcon={renderMomentBadgeIcon(prayer.suggestedMoment)}
                  inMorning={Boolean(devConfig?.morning?.[prayer.id])}
                  inNight={Boolean(devConfig?.night?.[prayer.id])}
                  btnMorningLabel={cleanBtnMorning}
                  btnInMorningLabel={cleanBtnInMorning}
                  btnNightLabel={cleanBtnNight}
                  btnInNightLabel={cleanBtnInNight}
                  readPrayerLabel={readPrayerLabel}
                  onOpen={() => handleOpenCatechismPrayer(prayer)}
                  onToggleRoutine={toggleDevocionarioRoutine}
                />
              ))}
            </div>
          </section>
          )}

          {filteredCatechismPrayers.length > 0 && filteredYouthPrayers.length > 0 && (
            <div className="my-6 border-t border-[#D6CFC2] dark:border-[#27272A]" aria-hidden="true" />
          )}

          {/* MÓDULO 2 — JÓVENES Y VIDA ESTUDIANTIL (PASTORAL EDUCATIVA) */}
          {filteredYouthPrayers.length > 0 && (
          <section aria-labelledby="youth-pastoral-heading" className="flex flex-col gap-3">
            <div className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border shadow-sm transition-all ${highlightedSection === 'juvenil' ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40' : 'border-[#D6CFC2] dark:border-[#3F3F46]'}`}>
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <GraduationCap size={20} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  <h2 id="youth-pastoral-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                    {`${moduleWord} 2 — ${MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 max-w-full whitespace-normal break-words text-center leading-snug">
                  {MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2}
                </span>
              </div>
              <p className="text-base text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed">
                {YOUTH_PASTORAL_DESCRIPTIONS[locale] || YOUTH_PASTORAL_DESCRIPTIONS.es}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-6 mt-1">
              {filteredYouthPrayers.map((prayer, index) => (
                <PastoralPrayerCard
                  key={prayer.id}
                  prayer={prayer}
                  index={index}
                  locale={locale}
                  prayerSearch={prayerSearch}
                  badgeLabel={MOMENT_BADGES[locale]?.[prayer.suggestedMoment] || MOMENT_BADGES.es[prayer.suggestedMoment]}
                  badgeIcon={renderMomentBadgeIcon(prayer.suggestedMoment)}
                  inMorning={Boolean(devConfig?.morning?.[prayer.id])}
                  inNight={Boolean(devConfig?.night?.[prayer.id])}
                  btnMorningLabel={cleanBtnMorning}
                  btnInMorningLabel={cleanBtnInMorning}
                  btnNightLabel={cleanBtnNight}
                  btnInNightLabel={cleanBtnInNight}
                  readPrayerLabel={readPrayerLabel}
                  onOpen={() => handleOpenCatechismPrayer(prayer)}
                  onToggleRoutine={toggleDevocionarioRoutine}
                />
              ))}
            </div>
          </section>
          )}

          {(filteredYouthPrayers.length > 0 || filteredCatechismPrayers.length > 0) && filteredRefugePsalms.length > 0 && (
            <div className="my-6 border-t border-[#D6CFC2] dark:border-[#27272A]" aria-hidden="true" />
          )}

          {/* MÓDULO 3 — SALMOS DE REFUGIO Y FORTALEZA */}
          {filteredRefugePsalms.length > 0 && (
          <section aria-labelledby="refuge-psalms-heading" className="flex flex-col gap-3">
            <div className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border shadow-sm transition-all ${highlightedSection === 'salmos' ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40' : 'border-[#D6CFC2] dark:border-[#3F3F46]'}`}>
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <Shield size={20} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  <h2 id="refuge-psalms-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                    {`${moduleWord} 3 — ${MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 max-w-full whitespace-normal break-words text-center leading-snug">
                  {MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3}
                </span>
              </div>
              <p className="text-base text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed lining-nums tabular-nums">
                {PSALMS_MODULE_DESCRIPTIONS[locale] || PSALMS_MODULE_DESCRIPTIONS.es}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6 mt-1">
              {filteredRefugePsalms.map((psalm, index) => {
                const quotedLatinTitle = formatQuotedDevotionalText(psalm.latinTitle);
                return (
                <div
                  key={psalm.id}
                  onClick={() => handleOpenPsalm(psalm)}
                  style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleOpenPsalm(psalm); }}
                  className="search-result-item group p-5 rounded-2xl cursor-pointer bg-[#F3EFE6] dark:bg-[#171719] border border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 transition-all shadow-sm active:scale-[0.99] flex flex-col justify-between gap-3 text-left"
                >
                  {/* Cabecera Vertical de Ancho Completo */}
                  <div className="flex flex-col items-start gap-2 w-full">
                    {/* Línea 1: Píldora de Categoría */}
                    <span className="w-fit text-sm font-semibold px-3 py-1 rounded-full bg-[#78530D]/12 text-[#78530D] dark:bg-[#D4AF37]/15 dark:text-[#E5C158] border border-[#78530D]/20 dark:border-[#D4AF37]/30">
                      {MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3}
                    </span>

                    {/* Línea 2: Título Completo */}
                    <h3 className="w-full text-xl font-serif font-semibold leading-snug text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors lining-nums tabular-nums">
                      <SearchHighlight text={psalm.title} query={prayerSearch} />
                    </h3>

                    {/* Línea 3: Título Latino y Subtítulo */}
                    {(quotedLatinTitle || psalm.subtitle) && (
                      <p className="w-full text-[15px] font-medium text-[#78530D] dark:text-[#E5C158] font-serif italic lining-nums tabular-nums">
                        {quotedLatinTitle}
                        {quotedLatinTitle && psalm.subtitle ? ' · ' : ''}
                        {psalm.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Línea 4: Antífona */}
                  {psalm.antiphon && (
                    <p className="w-full text-lg font-serif italic leading-relaxed text-[#111113] dark:text-[#F4F4F5] line-clamp-3">
                      &quot;{psalm.antiphon}&quot;
                    </p>
                  )}

                  {/* Pie de Tarjeta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/10 dark:border-white/10 w-full">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenPsalm(psalm);
                      }}
                      className="text-sm sm:text-base font-serif font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 cursor-pointer hover:underline"
                    >
                      <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                      <span>{prayFullPsalmLabel}</span>
                    </button>
                    <span className="text-sm font-mono text-[#27272A] dark:text-[#D4D4D8] lining-nums tabular-nums">
                      {psalm.verses.length}
                    </span>
                  </div>
                </div>
                );
              })}
            </div>
          </section>
          )}

          {filteredChildrenFamilyPrayers.length > 0 &&
            (filteredRefugePsalms.length > 0 || filteredYouthPrayers.length > 0 || filteredCatechismPrayers.length > 0) && (
              <div className="my-6 border-t border-[#D6CFC2] dark:border-[#27272A]" aria-hidden="true" />
            )}

          {/* MÓDULO 4 — ORACIONES DE NIÑOS Y FAMILIA */}
          {filteredChildrenFamilyPrayers.length > 0 && (
          <section aria-labelledby="children-family-heading" className="flex flex-col gap-3">
            <div className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border shadow-sm transition-all ${highlightedSection === 'familia' ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40' : 'border-[#D6CFC2] dark:border-[#3F3F46]'}`}>
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <Users size={20} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  <h2 id="children-family-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                    {`${moduleWord} 4 — ${CHILDREN_FAMILY_MODULE_LABELS[locale]?.title || MODULE_TITLES[locale]?.mod4 || MODULE_TITLES.es.mod4}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 max-w-full whitespace-normal break-words text-center leading-snug">
                  {CHILDREN_FAMILY_MODULE_LABELS[locale]?.title || MODULE_TITLES[locale]?.mod4 || MODULE_TITLES.es.mod4}
                </span>
              </div>
              <p className="text-base text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed">
                {CHILDREN_FAMILY_MODULE_LABELS[locale]?.subtitle || CHILDREN_FAMILY_DESCRIPTIONS[locale] || CHILDREN_FAMILY_DESCRIPTIONS.es}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-6 mt-1">
              {filteredChildrenFamilyPrayers.map((prayer, index) => (
                <PastoralPrayerCard
                  key={prayer.id}
                  prayer={prayer}
                  index={index}
                  locale={locale}
                  prayerSearch={prayerSearch}
                  badgeLabel={MOMENT_BADGES[locale]?.[prayer.suggestedMoment] || MOMENT_BADGES.es[prayer.suggestedMoment]}
                  badgeIcon={renderMomentBadgeIcon(prayer.suggestedMoment)}
                  inMorning={Boolean(devConfig?.morning?.[prayer.id])}
                  inNight={Boolean(devConfig?.night?.[prayer.id])}
                  btnMorningLabel={cleanBtnMorning}
                  btnInMorningLabel={cleanBtnInMorning}
                  btnNightLabel={cleanBtnNight}
                  btnInNightLabel={cleanBtnInNight}
                  readPrayerLabel={readPrayerLabel}
                  onOpen={() => handleOpenCatechismPrayer(prayer)}
                  onToggleRoutine={toggleDevocionarioRoutine}
                />
              ))}
            </div>
          </section>
          )}
        </div>
        );
      })()}

      {/* Modal / Lector Inmersivo de Oración del Catecismo con Sincronización URL + popstate, Audio Coral y Wake Lock */}
      {selectedCatechismPrayer && (
        <CatechismPrayerDetail
          prayer={selectedCatechismPrayer}
          onClose={handleCloseCatechismPrayer}
          useLatin={detailInLatin}
          onToggleLatin={handleToggleDetailLatin}
          locale={locale}
          dict={dict}
          devConfig={devConfig}
          onToggleRoutine={toggleDevocionarioRoutine}
        />
      )}

      {/* Modal de Lectura Íntegra de Salmo de Refugio con Sincronización URL + popstate y Audio */}
      {selectedPsalm && (
        <PsalmDetailModal
          psalm={selectedPsalm}
          onClose={handleClosePsalm}
          useLatin={detailInLatin}
          onToggleLatin={handleToggleDetailLatin}
          locale={locale}
          dict={dict}
        />
      )}

      {/* Modal del Calendario Litúrgico Oficial */}
      {(liveLiturgy || liturgy) && (
        <LiturgyModal
          isOpen={liturgyModalOpen}
          onClose={handleCloseLiturgyModal}
          liturgy={(liveLiturgy || liturgy)!}
          locale={locale || 'es'}
        />
      )}
    </main>
  );
}

function PastoralPrayerCard({
  prayer,
  index,
  locale,
  prayerSearch,
  badgeLabel,
  badgeIcon,
  inMorning,
  inNight,
  btnMorningLabel,
  btnInMorningLabel,
  btnNightLabel,
  btnInNightLabel,
  readPrayerLabel,
  onOpen,
  onToggleRoutine,
}: {
  prayer: UnifiedPrayer;
  index: number;
  locale: string;
  prayerSearch: string;
  badgeLabel: string;
  badgeIcon: React.ReactNode;
  inMorning: boolean;
  inNight: boolean;
  btnMorningLabel: string;
  btnInMorningLabel: string;
  btnNightLabel: string;
  btnInNightLabel: string;
  readPrayerLabel: string;
  onOpen: () => void;
  onToggleRoutine: (id: string, routine: 'morning' | 'night', e?: React.MouseEvent) => void;
}) {
  const trans = resolvePrayerData(prayer, locale);
  const title = trans?.title || prayer.canonical_name;
  const excerpt = formatDevotionalExcerpt(trans?.content, 140);
  const quotedExcerpt = formatQuotedDevotionalText(excerpt, '“', '”');

  return (
    <div
      onClick={onOpen}
      style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(); }}
      className="search-result-item group p-5 rounded-2xl cursor-pointer bg-[#F3EFE6] dark:bg-[#171719] border border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 transition-all shadow-sm active:scale-[0.99] flex flex-col justify-between gap-3 text-left"
    >
      <div className="flex flex-col items-start gap-2 w-full">
        <span className="w-fit inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full bg-[#78530D]/12 text-[#78530D] dark:bg-[#D4AF37]/15 dark:text-[#E5C158] border border-[#78530D]/20 dark:border-[#D4AF37]/30">
          {badgeIcon}
          <span>{badgeLabel}</span>
        </span>

        <h3 className="w-full text-xl font-serif font-semibold leading-snug text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
          <SearchHighlight text={title} query={prayerSearch} />
        </h3>

        <div className="w-full flex items-center gap-2 flex-wrap">
          {prayer.latin_name && (
            <span className="text-sm font-bold tracking-wider text-[#111113] dark:text-[#F4F4F5] bg-[#E2DAC6] dark:bg-[#27272A] px-2.5 py-1 rounded">
              {prayer.latin_name}
            </span>
          )}
          {trans?.subtitle && (
            <span className="text-[15px] font-medium text-[#3F3F46] dark:text-[#D4D4D8] font-serif">
              • {trans.subtitle}
            </span>
          )}
        </div>
      </div>

      {quotedExcerpt && (
        <p className="w-full text-lg font-serif italic leading-relaxed text-[#111113] dark:text-[#F4F4F5] line-clamp-3">
          {renderLiturgicalText(quotedExcerpt)}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/10 dark:border-white/10 w-full">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          className="text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] font-serif font-semibold flex items-center gap-1.5 cursor-pointer hover:underline"
        >
          <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158]" />
          <span>{readPrayerLabel}</span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5 max-w-full min-w-0" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={(e) => onToggleRoutine(prayer.id, 'morning', e)}
            className={`text-sm font-semibold px-3 py-1.5 rounded-xl border transition-all inline-flex items-center gap-1 cursor-pointer min-h-[38px] max-w-full whitespace-normal text-left leading-snug break-words ${inMorning
              ? 'bg-[#78530D] text-white border-[#78530D] dark:bg-[#D4AF37] dark:text-[#121214] dark:border-[#D4AF37]'
              : 'bg-white/80 dark:bg-[#27272A] text-[#78530D] border-[#78530D]/45 dark:text-[#E5C158] dark:border-[#D4AF37]/40 hover:bg-[#78530D]/10'
              }`}
            title={btnMorningLabel}
          >
            {inMorning ? <Check size={13} className="shrink-0" /> : <Plus size={13} className="shrink-0" />}
            <span>{inMorning ? btnInMorningLabel : btnMorningLabel}</span>
          </button>

          <button
            type="button"
            onClick={(e) => onToggleRoutine(prayer.id, 'night', e)}
            className={`text-sm font-semibold px-3 py-1.5 rounded-xl border transition-all inline-flex items-center gap-1 cursor-pointer min-h-[38px] max-w-full whitespace-normal text-left leading-snug break-words ${inNight
              ? 'bg-[#78530D] text-white border-[#78530D] dark:bg-[#D4AF37] dark:text-[#121214] dark:border-[#D4AF37]'
              : 'bg-white/80 dark:bg-[#27272A] text-[#78530D] border-[#78530D]/45 dark:text-[#E5C158] dark:border-[#D4AF37]/40 hover:bg-[#78530D]/10'
              }`}
            title={btnNightLabel}
          >
            {inNight ? <Check size={13} className="shrink-0" /> : <Plus size={13} className="shrink-0" />}
            <span>{inNight ? btnInNightLabel : btnNightLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function PsalmDetailModal({
  psalm,
  onClose,
  useLatin,
  onToggleLatin,
  locale = 'es',
  dict
}: {
  psalm: RefugePsalm;
  onClose: () => void;
  useLatin: boolean;
  onToggleLatin: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
}) {
  const sDict = dict?.Saints || {};
  const devDict = dict?.Devocionario || {};
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const activePsalmData = (useLatin ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === psalm.id) || psalm;
  const moduleTitle = MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3;
  const quotedLatinTitle = formatQuotedDevotionalText(activePsalmData.latinTitle);
  const liturgicalAntiphonLabel = resolveDictionaryText(sDict, 'liturgical_antiphon', 'Antífona Litúrgica', locale);
  const pausePsalmAudioLabel = resolveDictionaryText(sDict, 'pause_psalm_audio', 'Pausar audio del salmo', locale);

  const psalmText = `${activePsalmData.antiphon ? activePsalmData.antiphon + '. ' : ''}${activePsalmData.verses.map(v => v.text).join(' ')}`;

  const { isPlaying: isPlayingAudio, toggleAudio, stopAudio } = useLiturgicalAudioPlayer({
    id: activePsalmData.id,
    title: activePsalmData.title,
    album: moduleTitle,
    textToSpeak: psalmText,
    locale,
    useLatin
  });

  const handleCloseWithAudioStop = () => {
    stopAudio();
    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={activePsalmData.title} className="fixed inset-0 z-[100] bg-background text-text-main flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
      <header className="flex items-center justify-between p-4 border-b border-[#E5DFD3] dark:border-white/5 bg-background/95 dark:bg-[#121214] z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleCloseWithAudioStop}
            className="px-3 py-2 -ml-1 text-[#111113] dark:text-[#F4F4F5] transition-colors flex items-center gap-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/15 min-h-[44px] cursor-pointer active:scale-95"
          >
            <ChevronLeft size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
            <span className="text-sm font-semibold uppercase tracking-wider">{sDict.back || "Volver"}</span>
          </button>
          <span className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] hidden xs:inline">
            {moduleTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Botón de Audio Litúrgico */}
          <button
            type="button"
            onClick={toggleAudio}
            className={`px-3 py-1.5 rounded-xl text-sm font-semibold tracking-wider transition-all border cursor-pointer flex items-center gap-1.5 ${isPlayingAudio
              ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)] animate-pulse'
              : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/10 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]/50'
              }`}
            title={isPlayingAudio ? pausePsalmAudioLabel : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
            aria-label={isPlayingAudio ? pausePsalmAudioLabel : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
          >
            {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            <span className="hidden sm:inline">{isPlayingAudio ? pausePsalmAudioLabel : "Audio"}</span>
          </button>

          {/* Conmutador Latín */}
          <button
            type="button"
            onClick={onToggleLatin}
            className={`px-3 py-1.5 rounded-xl text-sm font-mono font-bold tracking-wider transition-all border cursor-pointer ${useLatin
              ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37]'
              : 'bg-black/5 dark:bg-white/5 text-[#111113] dark:text-[#F4F4F5] border-black/10 dark:border-white/15'
              }`}
            title="LAT"
          >
            LAT {useLatin ? '✓' : ''}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 pb-28">
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="text-center space-y-1.5">
            <span className="text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
              {moduleTitle}
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
              {activePsalmData.title}
            </h1>
            {(quotedLatinTitle || activePsalmData.subtitle) && (
              <p className="text-base font-serif italic text-[#78530D] dark:text-[#E5C158] lining-nums tabular-nums">
                {quotedLatinTitle}
                {quotedLatinTitle && activePsalmData.subtitle ? ' · ' : ''}
                {activePsalmData.subtitle}
              </p>
            )}
          </div>

          {activePsalmData.antiphon && (
            <div className="p-4 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35">
              <span className="text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block mb-1">
                {useLatin ? 'Antiphona' : liturgicalAntiphonLabel}
              </span>
              <p className="text-lg font-serif italic text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                «{activePsalmData.antiphon}»
              </p>
            </div>
          )}

          {/* Botón destacado de Audio */}
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={toggleAudio}
              className={`px-4 py-2 rounded-full border text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-98 ${isPlayingAudio
                ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.4)]'
                : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/10 dark:border-white/15 text-[#3F3F46] dark:text-[#E4E4E7] hover:border-[#78530D] dark:hover:border-[#D4AF37]/60'
                }`}
            >
              {isPlayingAudio ? <Pause size={14} /> : <Volume2 size={14} className="text-[#78530D] dark:text-[#D4AF37]" />}
              <span>
                {isPlayingAudio
                  ? pausePsalmAudioLabel
                  : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
              </span>
            </button>
          </div>

          <div className="bg-[#F3EFE6] dark:bg-[#17171a] rounded-2xl p-6 sm:p-8 border-2 border-[#78530D]/35 dark:border-[#D4AF37]/40 shadow-md space-y-4">
            {activePsalmData.verses.map((v) => (
              <div key={v.num} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] font-mono text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 mt-1 lining-nums tabular-nums">
                  {v.num}
                </span>
                <p className="text-lg sm:text-xl font-serif text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function CatechismPrayerDetail({
  prayer,
  onClose,
  useLatin,
  onToggleLatin,
  locale = 'es',
  dict,
  devConfig,
  onToggleRoutine
}: {
  prayer: UnifiedPrayer;
  onClose: () => void;
  useLatin: boolean;
  onToggleLatin: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
  devConfig: DevocionarioConfig | null;
  onToggleRoutine: (id: string, routine: 'morning' | 'night') => void;
}) {
  const sDict = dict?.Saints || {};
  const devDict = dict?.Devocionario || {};
  const devLocaleTexts = DEVOCIONARIO_TEXTS[locale] || DEVOCIONARIO_TEXTS.es;
  const pauseAudioLabel = resolveDictionaryText(sDict, 'pause_psalm_audio', 'Pausar audio', locale);

  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const trans = resolvePrayerData(prayer, locale, useLatin);
  const activeTitle = trans?.title || (useLatin ? prayer.latin_name : prayer.canonical_name);
  const activeContent = trans?.content || '';

  const isYouth =
    YOUTH_PASTORAL_PRAYERS.some(p => p.id === prayer.id) ||
    EXTRA_YOUTH_PRAYERS.some(p => p.id === prayer.id);
  const isChildrenFamily = CHILDREN_FAMILY_PRAYERS.some(p => p.id === prayer.id);
  const moduleTitle = isYouth
    ? (MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2)
    : isChildrenFamily
      ? (MODULE_TITLES[locale]?.mod4 || MODULE_TITLES.es.mod4)
      : (MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1);

  const inMorning = Boolean(devConfig?.morning?.[prayer.id]);
  const inNight = Boolean(devConfig?.night?.[prayer.id]);

  const btnMorning = stripRoutinePrefix(sDict.add_to_morning || devLocaleTexts.addMorningBtn);
  const btnNight = stripRoutinePrefix(sDict.add_to_night || devLocaleTexts.addNightBtn);
  const btnInMorning = stripRoutinePrefix(sDict.in_morning || devLocaleTexts.removeMorningBtn);
  const btnInNight = stripRoutinePrefix(sDict.in_night || devLocaleTexts.removeNightBtn);

  const { isPlaying: isPlayingAudio, toggleAudio, stopAudio } = useLiturgicalAudioPlayer({
    id: prayer.id,
    title: activeTitle,
    album: moduleTitle,
    textToSpeak: activeContent,
    locale,
    useLatin
  });

  const handleCloseWithAudioStop = () => {
    stopAudio();
    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={activeTitle} className="fixed inset-0 z-[100] bg-background text-text-main flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
      <header className="flex items-center justify-between p-4 border-b border-[#E5DFD3] dark:border-white/5 bg-background/95 dark:bg-[#121214] z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleCloseWithAudioStop}
            className="px-3 py-2 -ml-1 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white transition-colors flex items-center gap-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/15 min-h-[44px] active:scale-95 cursor-pointer"
          >
            <ChevronLeft size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
            <span className="text-sm font-semibold uppercase tracking-wider">{sDict.back || "Volver"}</span>
          </button>
          <span className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] hidden xs:inline">
            {moduleTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Botón de Audio Litúrgico */}
          <button
            type="button"
            onClick={toggleAudio}
            className={`px-3 py-1.5 rounded-xl text-sm font-semibold tracking-wider transition-all border cursor-pointer flex items-center gap-1.5 ${isPlayingAudio
              ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)] animate-pulse'
              : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/10 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]/50'
              }`}
            title={isPlayingAudio ? pauseAudioLabel : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
            aria-label={isPlayingAudio ? pauseAudioLabel : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
          >
            {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            <span className="hidden sm:inline">{isPlayingAudio ? pauseAudioLabel : "Audio"}</span>
          </button>

          {/* Conmutador Latín */}
          <button
            type="button"
            onClick={onToggleLatin}
            className={`px-3 py-1.5 rounded-xl text-sm font-mono font-bold tracking-wider transition-all border cursor-pointer ${useLatin
              ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)]'
              : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/10 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]/50'
              }`}
            title="LAT"
          >
            LAT {useLatin ? '✓' : ''}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 pb-28 scrollbar-hide">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1e] to-surface dark:to-[#0a0a0a] border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center mb-4 shadow-[0_0_35px_rgba(212,175,55,0.15)] relative">
            <span className="font-serif text-2xl text-[#78530D] dark:text-[#E5C158] font-bold">
              ✝
            </span>
          </div>

          <span className="text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/25 mb-2 inline-flex items-center justify-center text-center leading-none">
            {moduleTitle}
          </span>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#111113] dark:text-[#F4F4F5] mb-1">
            {activeTitle}
          </h1>

          <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-mono tracking-wider mb-4">
            {useLatin ? prayer.canonical_name : prayer.latin_name}
          </p>

          {/* Botones de Integración al Devocionario */}
          <div className="flex items-center justify-center gap-2.5 mb-5 w-full max-w-sm">
            <button
              type="button"
              onClick={() => onToggleRoutine(prayer.id, 'morning')}
              className={`flex-1 py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-center ${inMorning
                ? 'bg-[#D4AF37]/20 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] shadow-sm'
                : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/15 dark:border-white/15 text-[#111113] dark:text-[#E4E4E7] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50'
                }`}
            >
              {inMorning ? <Check size={14} className="text-[#78530D] dark:text-[#D4AF37]" /> : <Plus size={14} />}
              <span>{inMorning ? btnInMorning : btnMorning}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleRoutine(prayer.id, 'night')}
              className={`flex-1 py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-center ${inNight
                ? 'bg-[#D4AF37]/20 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] shadow-sm'
                : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/15 dark:border-white/15 text-[#111113] dark:text-[#E4E4E7] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50'
                }`}
            >
              {inNight ? <Check size={14} className="text-[#78530D] dark:text-[#D4AF37]" /> : <Plus size={14} />}
              <span>{inNight ? btnInNight : btnNight}</span>
            </button>
          </div>

          {/* Botón destacado de Reproducción Litúrgica */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <button
              type="button"
              onClick={toggleAudio}
              className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-98 ${isPlayingAudio
                ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.4)]'
                : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/15 dark:border-white/15 text-[#111113] dark:text-[#E4E4E7] hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60'
                }`}
            >
              {isPlayingAudio ? <Pause size={14} /> : <Volume2 size={14} className="text-[#78530D] dark:text-[#D4AF37]" />}
              <span>
                {isPlayingAudio
                  ? pauseAudioLabel
                  : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
              </span>
            </button>
          </div>

          {/* Cuerpo íntegro de la oración */}
          <div className="w-full text-left bg-[#F3EFE6] dark:bg-[#17171a] rounded-2xl p-6 sm:p-8 border-2 border-[#78530D]/40 dark:border-[#D4AF37]/40 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#78530D] dark:from-[#D4AF37] via-[#D4AF37]/60 to-transparent"></div>

            <div className="flex items-center justify-between mb-4 border-b border-[#78530D]/20 dark:border-[#D4AF37]/20 pb-2">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold">
                {useLatin ? 'Textus Canonicus' : moduleTitle}
              </span>
              <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                {useLatin ? 'Latina' : locale.toUpperCase()}
              </span>
            </div>

            <div className="text-zinc-900 dark:text-[#F4F4F5] text-lg sm:text-xl leading-relaxed sm:leading-loose font-serif whitespace-pre-line italic">
              {renderLiturgicalText(activeContent)}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
