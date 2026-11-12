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
  Bookmark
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
  getLocalizedFallback,
  deduplicateSaintsStrict
} from '@/lib/saints'
import { schedulePatronFeastReminders } from '@/lib/PrayerReminders'
import { CATECHISM_PRAYERS, YOUTH_PASTORAL_PRAYERS, getCatechismPrayerData, type CatechismPrayer } from '@/lib/catechismPrayers'
import { REFUGE_PSALMS, type RefugePsalm } from '@/lib/prayers'
import { getDevocionarioConfig, saveDevocionarioConfig, type DevocionarioConfig } from '@/lib/devocionario'
import { getActiveAltarDevotions, ALTAR_DEVOTIONS_CHANGED_EVENT, ALTAR_RESTORED_EVENT } from '@/lib/altarSync'
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation'
import { useLiturgicalAudioPlayer } from '@/hooks/useLiturgicalAudioPlayer'
import { useScrollLock } from '@/lib/scrollLock'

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
  icon: string;
}> = [
  { id: 'all', dictKey: 'filter_all', fallback: 'Todos', icon: '✦' },
  { id: 'health', dictKey: 'filter_health', fallback: 'Salud y Enfermos', icon: '🩺' },
  { id: 'family', dictKey: 'filter_family', fallback: 'Familia y Hogar', icon: '🏡' },
  { id: 'work', dictKey: 'filter_work', fallback: 'Trabajo y Sustento', icon: '⚒️' },
  { id: 'studies', dictKey: 'filter_studies', fallback: 'Estudios y Ansiedad', icon: '📖' },
  { id: 'causes', dictKey: 'filter_causes', fallback: 'Causas Imposibles', icon: '🕊️' },
];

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
  es: { morning: '☀️ Mañana', evening: '🌙 Noche', anytime: '☩ Tradicional' },
  en: { morning: '☀️ Morning', evening: '🌙 Evening', anytime: '☩ Traditional' },
  pt: { morning: '☀️ Manhã', evening: '🌙 Noite', anytime: '☩ Tradicional' },
  it: { morning: '☀️ Mattina', evening: '🌙 Sera', anytime: '☩ Tradizionale' },
  fr: { morning: '☀️ Matin', evening: '🌙 Soir', anytime: '☩ Traditionnelle' },
  pl: { morning: '☀️ Rano', evening: '🌙 Wieczór', anytime: '☩ Tradycyjna' },
  de: { morning: '☀️ Morgen', evening: '🌙 Abend', anytime: '☩ Traditionell' },
  tl: { morning: '☀️ Umaga', evening: '🌙 Gabi', anytime: '☩ Tradisyonal' },
  ko: { morning: '☀️ 아침', evening: '🌙 저녁', anytime: '☩ 전통 기도' },
  vi: { morning: '☀️ Sáng', evening: '🌙 Tối', anytime: '☩ Truyền thống' },
  ml: { morning: '☀️ പ്രഭാതം', evening: '🌙 സന്ധ്യ', anytime: '☩ പരമ്പരാഗതം' },
  id: { morning: '☀️ Pagi', evening: '🌙 Malam', anytime: '☩ Tradisional' },
  sw: { morning: '☀️ Asubuhi', evening: '🌙 Jioni', anytime: '☩ Jadi' },
  hr: { morning: '☀️ Jutro', evening: '🌙 Večer', anytime: '☩ Tradicionalna' },
  ht: { morning: '☀️ Maten', evening: '🌙 Aswè', anytime: '☩ Tradisyonèl' },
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
};

const MODULE_TITLES: Record<string, { mod1: string; mod2: string; mod3: string }> = {
  es: {
    mod1: "Oraciones del Catecismo",
    mod2: "Pastoral Juvenil y Vida Estudiantil",
    mod3: "Salmos de Refugio y Fortaleza",
  },
  en: {
    mod1: "Catechism Prayers",
    mod2: "Youth & Student Ministry",
    mod3: "Psalms of Refuge & Strength",
  },
  pt: {
    mod1: "Orações do Catecismo",
    mod2: "Pastoral Juvenil e Vida Estudantil",
    mod3: "Salmos de Refúgio e Fortaleza",
  },
  it: {
    mod1: "Preghiere del Catechismo",
    mod2: "Pastorale Giovanile e Vita Studentesca",
    mod3: "Salmi di Rifugio e Fortezza",
  },
  fr: {
    mod1: "Prières du Catéchisme",
    mod2: "Pastorale des Jeunes et Vie Étudiante",
    mod3: "Psaumes de Refuge et de Force",
  },
  pl: {
    mod1: "Modlitwy Katechizmowe",
    mod2: "Duszpasterstwo Młodzieży i Życie Studenckie",
    mod3: "Psalmy Schronienia i Mocy",
  },
  de: {
    mod1: "Gebete des Katechismus",
    mod2: "Jugendpastoral & Studentenleben",
    mod3: "Psalmen der Zuflucht & Stärke",
  },
  tl: {
    mod1: "Mga Panalangin ng Katesismo",
    mod2: "Pastoral ng Kabataan at Buhay Estudyante",
    mod3: "Mga Salmo ng Kanlungan at Lakas",
  },
  ko: {
    mod1: "가톨릭 교리서 기도문",
    mod2: "청년 사목 및 학업 성화 기도",
    mod3: "피난처와 힘의 시편",
  },
  vi: {
    mod1: "Kinh Nguyện Giáo Lý",
    mod2: "Mục Vụ Giới Trẻ và Đời Sống Sinh Viên",
    mod3: "Thánh Vịnh Nương Náu và Sức Mạnh",
  },
  ml: {
    mod1: "മതബോധന പ്രാർത്ഥനകൾ",
    mod2: "യുവജന പ്രേഷിതത്വവും വിദ്യാർത്ഥി ജീവിതവും",
    mod3: "അഭയത്തിന്റെയും ശക്തിയുടെയും സങ്കീർത്തനങ്ങൾ",
  },
  id: {
    mod1: "Doa-Doa Katekismus",
    mod2: "Pastoral Orang Muda & Kehidupan Pelajar",
    mod3: "Mazmur Perlindungan & Kekuatan",
  },
  sw: {
    mod1: "Sala za Katekisimu",
    mod2: "Utume wa Vijana na Maisha ya Wanafunzi",
    mod3: "Zaburi za Kimbilio na Nguvu",
  },
  hr: {
    mod1: "Molitve Katekizma",
    mod2: "Pastoral Mladih i Studentski Život",
    mod3: "Psalmi Utočišta i Snage",
  },
  ht: {
    mod1: "Priyè Katechis yo",
    mod2: "Pastoral Jèn yo ak Lavi Etidyan",
    mod3: "Sòm Refij ak Fòs",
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
  const [activeTab, setActiveTab] = useState<'santoral' | 'catecismo'>('santoral');
  const { handleClose: handleCloseCatecismoTab } = useModalBackNavigation(
    activeTab === 'catecismo',
    () => setActiveTab('santoral'),
    'santoral-tab-catecismo'
  );
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();
  const [category, setCategory] = useState("Todos");
  const [spiritualFilter, setSpiritualFilter] = useState<SpiritualNeedFilter>('all');
  const [lastViewedSaint, setLastViewedSaint] = useState<{ id: string; title: string; date?: string } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('lumenpax_last_viewed_saint');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.id && parsed?.title) {
          setLastViewedSaint(parsed);
        }
      }
    } catch {}
  }, []);

  const recordLastViewedSaint = useCallback((id: string, title: string, date?: string) => {
    try {
      const payload = { id, title, date };
      localStorage.setItem('lumenpax_last_viewed_saint', JSON.stringify(payload));
      setLastViewedSaint(payload);
    } catch {}
  }, []);
  const [prayerSearchInput, setPrayerSearchInput] = useState("");
  const [prayerSearch, setPrayerSearch] = useState("");
  const [isPrayerPending, startPrayerTransition] = useTransition();
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedCatechismPrayer, setSelectedCatechismPrayer] = useState<CatechismPrayer | null>(null);
  const [selectedPsalm, setSelectedPsalm] = useState<RefugePsalm | null>(null);

  const handleCloseCatechismPrayer = useCallback(() => {
    setSelectedCatechismPrayer(null);
  }, []);

  const handleClosePsalm = useCallback(() => {
    setSelectedPsalm(null);
  }, []);

  const [liturgyModalOpen, setLiturgyModalOpen] = useState(false);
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
    fetch(`/api/liturgy?locale=${encodeURIComponent(locale)}&date=${localIso}&tz=${encodeURIComponent(tz)}`)
      .then(res => (res.ok ? res.json() : null))
      .then((data: DailyLiturgy | null) => {
        if (data) {
          setLiveLiturgy(data);
        }
      })
      .catch(() => { });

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
    window.addEventListener('storage', readPatron);
    return () => {
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, readPatron);
      window.removeEventListener(ALTAR_RESTORED_EVENT, readPatron);
      window.removeEventListener('storage', readPatron);
    };
  }, [initialSaints, locale]);

  // Sincronizar configuración del devocionario personal
  useEffect(() => {
    queueMicrotask(() => setDevConfig(getDevocionarioConfig()));
    const handleStorage = () => {
      setDevConfig(getDevocionarioConfig());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Parámetros de consulta en URL (ej. ?q=San+Benito o ?tab=catecismo)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    const tabParam = params.get('tab');
    queueMicrotask(() => {
      if (qParam) {
        setSearchInput(qParam);
        setSearch(qParam);
        setActiveTab('santoral');
      }
      if (tabParam === 'catecismo') {
        setActiveTab('catecismo');
      }
    });
  }, []);

  // Reset del cursor de paginación al cambiar búsqueda o categoría
  useEffect(() => {
    queueMicrotask(() => setVisibleCount(24));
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
  };

  // Devociones del país del usuario (importadas directamente desde el módulo central)
  const localDevotions = useMemo(() => countryDevotionMap(country), [country]);

  // Offline-First: Catálogo local reactivo respaldado en localStorage para zonas sin conexión
  const [offlineSaints, setOfflineSaints] = useState<SaintRecord[]>(() => {
    if (typeof window !== 'undefined' && (!initialSaints || initialSaints.length === 0)) {
      try {
        const cached = localStorage.getItem(`lumenpax_offline_saints_v1_${locale}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {}
    }
    return [];
  });

  // Guardar en localStorage cuando initialSaints esté disponible
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (initialSaints && initialSaints.length > 0) {
        localStorage.setItem(`lumenpax_offline_saints_v1_${locale}`, JSON.stringify(initialSaints));
      } else if (offlineSaints.length === 0) {
        const cached = localStorage.getItem(`lumenpax_offline_saints_v1_${locale}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) setOfflineSaints(parsed);
        }
      }
    } catch {}
  }, [initialSaints, locale, offlineSaints.length]);

  // Lista unificada: datos de Supabase + respaldo canónico offline de 366 fechas desde hoy
  // con deduplicación canónica estricta para garantizar que jamás se rendericen dos tarjetas
  // del mismo santo o advocación mariana ni festividades repetidas para la misma fecha.
  const allSaints = useMemo(() => {
    const baseList = (initialSaints && initialSaints.length > 0)
      ? initialSaints
      : (offlineSaints.length > 0 ? offlineSaints : getLocalizedFallback(locale));

    const fallback366 = getLocalizedFallback(locale);
    const consolidated = deduplicateSaintsStrict([...baseList, ...fallback366]).filter(
      (s) => s.is_published !== false && s.curation_status !== 'pending_review' && s.curation_status !== 'needs_correction'
    );

    return sortSaintsChronologically(consolidated, deviceTodayMMDD || todayMMDD || getTodayMMDD());
  }, [initialSaints, offlineSaints, locale, deviceTodayMMDD, todayMMDD]);

  // Filtrado de Santos con soporte para categoría oficial y píldoras de necesidad espiritual
  const filteredSaints = useMemo(() => {
    const categorySaints = category === "Todos"
      ? allSaints
      : allSaints.filter(s => s.category === category);

    let base = categorySaints;
    if (spiritualFilter !== 'all') {
      base = base.filter(s => matchesSpiritualNeed(s, spiritualFilter));
    }

    const q = search.trim();

    // 1. Cuando el buscador está vacío: orden estrictamente cronológico circular desde hoy
    if (!q) {
      if (category === 'mariana') {
        return applyPinnedSaintsOrder(base, category);
      }
      return base;
    }

    // 2. Búsqueda limitada estrictamente al nombre de los santos de la lista
    return searchSaintsByName(base, q, locale);
  }, [allSaints, search, category, spiritualFilter, locale]);

  // Festividad de Hoy con Motor Litúrgico Híbrido (365 días):
  // PASO A: Búsqueda Local en allSaints por deviceTodayMMDD (prioriza 'mariana' o azar)
  // PASO B: Salvavidas API Externa si no hay santo local para deviceTodayMMDD
  const { todaySaint, isExactToday, isPatronFallback, isExternal } = useMemo(() => {
    // 1. Buscar en catálogo local por la fecha del dispositivo
    const localMatches = allSaints.filter(s => s.feast_date === deviceTodayMMDD);
    if (localMatches.length > 0) {
      const marian = localMatches.find(s => s.category === 'mariana');
      const picked = marian || localMatches[0];
      return { todaySaint: picked, isExactToday: true, isPatronFallback: false, isExternal: false };
    }

    // 2. Si la fecha coincide con la del servidor y vino el santo híbrido (API externa)
    if (initialTodaySaint && (deviceTodayMMDD === todayMMDD || isInitialExternal)) {
      return {
        todaySaint: initialTodaySaint,
        isExactToday: true,
        isPatronFallback: false,
        isExternal: Boolean(isInitialExternal || initialTodaySaint.category === 'liturgia')
      };
    }

    // 3. Si la liturgia del día tiene celebración oficial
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

    // 4. Fallback al patrono del altar o resguardo
    const fallbackRes = selectFeastOfDaySaint(allSaints, deviceTodayMMDD, {
      userPatronId: userPatron?.id,
      userPatronTitle: userPatron?.title,
      externalCelebrationTitle: currentLit?.celebrationTitle,
      celebrationRank: currentLit?.celebrationRank
    });
    return {
      todaySaint: fallbackRes.todaySaint,
      isExactToday: fallbackRes.isExactToday,
      isPatronFallback: fallbackRes.isPatronFallback,
      isExternal: fallbackRes.isExternal
    };
  }, [allSaints, deviceTodayMMDD, todayMMDD, initialTodaySaint, isInitialExternal, liveLiturgy, liturgy, locale, userPatron]);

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

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    startTransition(() => {
      setSearch(val);
    });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    startTransition(() => {
      setSearch("");
    });
  };

  const handlePrayerSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPrayerSearchInput(val);
    startPrayerTransition(() => {
      setPrayerSearch(val);
    });
  };

  const handleClearPrayerSearch = () => {
    setPrayerSearchInput("");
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
    const q = prayerSearch.trim().toLowerCase();
    if (!q) return YOUTH_PASTORAL_PRAYERS;
    return YOUTH_PASTORAL_PRAYERS.filter((p) => {
      const trans = getCatechismPrayerData(p.id, locale);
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

      {/* Pestañas de Navegación Independiente con Blindaje de Historial PWA */}
      <nav aria-label="Secciones de devoción" className="grid grid-cols-2 p-1 bg-[#EAE4D7] dark:bg-[#1c1c1f] rounded-2xl mb-4 border border-black/5 dark:border-white/5">
        <button
          type="button"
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
          <span>☩</span>
          <span>{sDict.saints_tab || SAINTS_TAB_LABELS[locale] || SAINTS_TAB_LABELS.es}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('catecismo');
            if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`py-2.5 px-3 rounded-xl text-base font-serif font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activeTab === 'catecismo'
            ? 'bg-background dark:bg-[#27272a] text-[#78540B] dark:text-[#D4AF37] shadow-sm'
            : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <span>✝</span>
          <span>{sDict.prayers_and_psalms || PRAYERS_TAB_LABELS[locale] || PRAYERS_TAB_LABELS.es}</span>
        </button>
      </nav>

      {/* FLUJO 1: SANTORAL CON BÚSQUEDA EXCLUSIVA POR NOMBRE */}
      {activeTab === 'santoral' && (
        <div className="flex flex-col gap-4 animate-in fade-in duration-300">
          {/* Barra de búsqueda exclusiva para nombres de santos y advocaciones */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#27272A] dark:text-[#D4D4D8] pointer-events-none" size={18} />
              <input
                type="text"
                placeholder={sDict.search_by_name || sDict.search_placeholder || "Buscar santo, santa o advocación..."}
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
                  title="Limpiar búsqueda"
                >
                  <X size={16} />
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
                    onClick={() => setSpiritualFilter(f.id)}
                    className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 min-h-[36px] ${
                      isActive
                        ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#111113] shadow-xs scale-[1.02]'
                        : 'bg-[#F3EFE6] text-[#111113] border border-[#B8B0A0] dark:bg-[#1E1E22] dark:text-[#F4F4F5] dark:border-zinc-700 hover:border-[#78530D] dark:hover:border-[#D4AF37]'
                    }`}
                  >
                    <span className="text-sm">{f.icon}</span>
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
                    onClick={() => setCategory(cat)}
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
                handleClearSearch();
                setCategory('Todos');
                setSpiritualFilter('all');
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
                  onClick={() => recordLastViewedSaint(lastViewedSaint.id, lastViewedSaint.title, lastViewedSaint.date)}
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
                    onClick={() => setLiturgyModalOpen(true)}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-sm hover:shadow-md group relative overflow-hidden"
                    style={{
                      backgroundColor: `${activeLit.hex}14`,
                      borderColor: `${activeLit.hex}40`,
                      boxShadow: `0 4px 18px ${activeLit.hex}15`
                    }}
                    title="Toca para ver el Calendario Litúrgico oficial de hoy en la Iglesia Católica"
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
                        <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-medium hidden sm:inline">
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
                          <span className="opacity-90">
                            {(LITURGICAL_CYCLE_LABELS[locale || 'es'] || LITURGICAL_CYCLE_LABELS.es).replace('{cycle}', activeLit.cycle)}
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
                        onClick={() => setLiturgyModalOpen(true)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setLiturgyModalOpen(true); }}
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
                          <span className="shrink-0 text-sm font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap">
                            {todayFeastDate}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#78530D]/20 dark:border-[#D4AF37]/20 text-sm">
                          <span className="text-[#27272A] dark:text-[#E4E4E7] font-serif italic flex items-center gap-1.5 text-base">
                            <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                            <span>{todayPatronage || activeLit?.seasonName || 'Tiempo Litúrgico'}</span>
                          </span>
                          <span className="text-sm font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                            <span>{sDict.view_liturgy_readings || 'Ver Liturgia y Lecturas'}</span>
                            <ChevronRight size={15} />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={`/${locale}/santoral/${todaySaint.id}`}
                        onClick={() => recordLastViewedSaint(todaySaint.id, todayTitle, todaySaint.feast_date)}
                        className="group relative p-5 sm:p-6 rounded-2xl bg-[#F3EFE6] dark:bg-[#1a1a1c] cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all overflow-hidden border border-[#D6CFC2] dark:border-[#3F3F46] block"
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
                          <span className="shrink-0 text-sm font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap">
                            {todayFeastDate}
                          </span>
                        </div>

                        {todayPatronage && (
                          <p className="text-base text-[#78530D] dark:text-[#E5C158] font-medium mb-2 flex items-center gap-1.5">
                            <Church size={14} />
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
                              {todayPrayer}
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
                              window.location.href = `mailto:buzon@lumenpax.org?subject=${encodeURIComponent(`Corrección o Patrono: ${todayTitle}`)}`;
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
                  href={`/${locale}/santoral/${s.id}`}
                  onClick={() => recordLastViewedSaint(s.id, title, s.feast_date)}
                  style={{ animationDelay: `${Math.min(index * 25, 250)}ms` }}
                  className={`search-result-item group flex items-start justify-between p-4 rounded-xl cursor-pointer hover:bg-black/5 dark:hover:bg-[#1c1c1e] transition-all active:scale-[0.99] ${isLocal
                    ? 'bg-gradient-to-r from-[#EAE4D7] dark:from-[#1c1c1e] to-background dark:to-[#121214] border-l-2 border-l-[#D4AF37] border-y border-r border-black/5 dark:border-white/5 shadow-md'
                    : 'bg-[#F3EFE6] dark:bg-[#171719] border border-black/5 dark:border-white/[0.02]'
                    }`}
                >
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0 pr-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-serif text-base transition-colors leading-snug break-words ${isLocal ? 'text-[#78530D] dark:text-[#E5C158] font-bold' : 'text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158]'}`}>
                        <SearchHighlight text={title} query={search} />
                      </h3>
                      <span className="text-xs sm:text-sm font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] shrink-0 bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/25 mt-0.5 inline-flex items-center justify-center text-center leading-snug">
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
                          {prayer}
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
                            window.location.href = `mailto:buzon@lumenpax.org?subject=${encodeURIComponent(`Corrección o Patrono: ${title}`)}`;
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
                    {sDict.clear_search || "Limpiar búsqueda"}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Enlace sutil para invitar a explorar las oraciones del catecismo */}
          <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('catecismo');
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left p-4 rounded-2xl bg-[#EAE4D7]/70 dark:bg-[#1c1c1f]/80 hover:bg-[#EAE4D7] dark:hover:bg-[#222226] border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 transition-all flex items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center font-serif text-lg font-bold shrink-0">
                  ✝
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-bold text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
                    Oraciones del catecismo
                  </h3>
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed">
                    Rezar las 12 oraciones tradicionales de la Iglesia Católica
                  </p>
                </div>
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#78540B] dark:text-[#D4AF37] shrink-0">
                Ver oraciones →
              </span>
            </button>
          </div>
        </div>
      )}

      {/* FLUJO 2: ÁREA DE ORACIONES EN 3 MÓDULOS INDEPENDIENTES Y DIFERENCIADOS */}
      {activeTab === 'catecismo' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Barra de búsqueda exclusiva para oraciones y salmos */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#27272A] dark:text-[#D4D4D8] pointer-events-none" size={18} />
              <input
                type="text"
                placeholder={sDict.search_prayers_placeholder || "Buscar oración del catecismo o salmo de refugio..."}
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
                  title="Limpiar búsqueda"
                >
                  <X size={16} />
                </button>
              ) : null}
            </div>

            <SearchFeedbackBar
              totalResults={filteredCatechismPrayers.length + filteredYouthPrayers.length + filteredRefugePsalms.length}
              query={prayerSearch}
              isPending={isPrayerPending}
              onClear={handleClearPrayerSearch}
              labelSingular="oración o salmo"
              labelPlural="oraciones y salmos"
            />
          </div>

          {/* EMPTY STATE PARA BÚSQUEDA DE ORACIONES Y SALMOS */}
          {prayerSearch && (filteredCatechismPrayers.length + filteredYouthPrayers.length + filteredRefugePsalms.length === 0) && (
            <div className="py-12 px-4 text-center flex flex-col items-center max-w-sm mx-auto search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-3 text-[#78540B] dark:text-[#D4AF37]">
                <Search size={22} className="opacity-80" />
              </div>
              <h3 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">
                No se encontraron oraciones o salmos
              </h3>
              <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed">
                No encontramos coincidencias para &ldquo;{prayerSearch}&rdquo;. Intenta con otro término (ej. Padre Nuestro, Credo, Salmo 23, Ángel de Dios).
              </p>
              <button
                type="button"
                onClick={handleClearPrayerSearch}
                className="mt-4 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#111113] dark:text-[#F4F4F5] border border-black/15 dark:border-white/15 transition-colors cursor-pointer"
              >
                Limpiar búsqueda
              </button>
            </div>
          )}

          {/* MÓDULO 1 — ORACIONES FUNDAMENTALES DEL CATECISMO */}
          {filteredCatechismPrayers.length > 0 && (
          <section aria-labelledby="catecismo-heading" className="flex flex-col gap-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border border-[#D6CFC2] dark:border-[#3F3F46] shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-[#78530D] dark:text-[#E5C158] font-serif text-xl font-bold">✝</span>
                  <h2 id="catecismo-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {`Módulo 1 — ${MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0">
                  {MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1}
                </span>
              </div>
              <p className="text-base font-medium text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed">
                {sDict.catechism_prayers_desc || "Las 12 oraciones fundamentales de la Iglesia Católica con texto íntegro, audio coral y conmutador Latín."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6 mt-1">
              {filteredCatechismPrayers.map((prayer, index) => {
                const trans = getCatechismPrayerData(prayer.id, locale);
                const title = trans?.title || prayer.canonical_name;
                const content = trans?.content || '';
                const excerpt = content.replace(/\n+/g, ' ').slice(0, 130) + '...';
                const momentBadge = MOMENT_BADGES[locale]?.[prayer.suggestedMoment] || prayer.suggestedMoment;
                const inMorning = Boolean(devConfig?.morning?.[prayer.id]);
                const inNight = Boolean(devConfig?.night?.[prayer.id]);

                return (
                  <div
                    key={prayer.id}
                    onClick={() => setSelectedCatechismPrayer(prayer)}
                    style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                    className="search-result-item group p-5 rounded-2xl cursor-pointer bg-[#F3EFE6] dark:bg-[#171719] border border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 transition-all shadow-sm active:scale-[0.99] flex flex-col justify-between gap-3 text-left"
                  >
                    {/* Cabecera Vertical de Ancho Completo (Sin Aplastamiento) */}
                    <div className="flex flex-col items-start gap-2 w-full">
                      {/* Línea 1: Píldora de Categoría/Momento */}
                      <span className="w-fit text-sm font-semibold px-3 py-1 rounded-full bg-[#78530D]/12 text-[#78530D] dark:bg-[#D4AF37]/15 dark:text-[#E5C158] border border-[#78530D]/20 dark:border-[#D4AF37]/30">
                        {momentBadge}
                      </span>

                      {/* Línea 2: Título Completo de la Oración */}
                      <h3 className="w-full text-xl font-serif font-semibold leading-snug text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
                        <SearchHighlight text={title} query={prayerSearch} />
                      </h3>

                      {/* Línea 3: Insignia Latina e Invocación */}
                      <div className="w-full flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold tracking-wider text-[#111113] dark:text-[#F4F4F5] bg-[#E2DAC6] dark:bg-[#27272A] px-2.5 py-1 rounded">
                          {prayer.latin_name}
                        </span>
                        {trans?.subtitle && (
                          <span className="text-[15px] font-medium text-[#3F3F46] dark:text-[#D4D4D8] font-serif">
                            • {trans.subtitle}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Línea 4: Extracto de la Oración */}
                    <p className="w-full text-lg font-serif italic leading-relaxed text-[#111113] dark:text-[#F4F4F5] line-clamp-3">
                      &quot;{excerpt}&quot;
                    </p>

                    {/* Pie de Tarjeta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/10 dark:border-white/10 w-full">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCatechismPrayer(prayer);
                        }}
                        className="text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] font-serif font-semibold flex items-center gap-1.5 cursor-pointer hover:underline"
                      >
                        <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                        <span>{sDict.read_prayer || "Rezar oración"}</span>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={(e) => toggleDevocionarioRoutine(prayer.id, 'morning', e)}
                          className={`text-sm font-semibold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 cursor-pointer min-h-[38px] ${inMorning
                            ? 'bg-[#78530D] text-white border-[#78530D] dark:bg-[#D4AF37] dark:text-[#121214] dark:border-[#D4AF37]'
                            : 'bg-white/80 dark:bg-[#27272A] text-[#78530D] border-[#78530D]/45 dark:text-[#E5C158] dark:border-[#D4AF37]/40 hover:bg-[#78530D]/10'
                            }`}
                          title="Añadir a Oración de la Mañana"
                        >
                          {inMorning ? <Check size={13} /> : <Plus size={13} />}
                          <span>{inMorning ? (sDict.in_morning || '✓ En Mañana') : (sDict.add_to_morning || '+ Mañana')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => toggleDevocionarioRoutine(prayer.id, 'night', e)}
                          className={`text-sm font-semibold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 cursor-pointer min-h-[38px] ${inNight
                            ? 'bg-[#78530D] text-white border-[#78530D] dark:bg-[#D4AF37] dark:text-[#121214] dark:border-[#D4AF37]'
                            : 'bg-white/80 dark:bg-[#27272A] text-[#78530D] border-[#78530D]/45 dark:text-[#E5C158] dark:border-[#D4AF37]/40 hover:bg-[#78530D]/10'
                            }`}
                          title="Añadir a Oración de la Noche"
                        >
                          {inNight ? <Check size={13} /> : <Plus size={13} />}
                          <span>{inNight ? (sDict.in_night || '✓ En Noche') : (sDict.add_to_night || '+ Noche')}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          )}

          {/* Umbral Espacial Arquitectónico (Tadao Ando & Rafael Moneo): Separación Módulo 1 y 2 */}
          {!prayerSearch && (
            <div className="mt-14 mb-8 pt-8 relative flex items-center justify-center w-full" aria-hidden="true">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[#78530D]/30 dark:via-[#D4AF37]/35 to-transparent" />
              </div>
              <div className="relative px-5 bg-background flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#78530D] dark:text-[#E5C158]">
                  <rect x="7" y="1" width="2" height="14" rx="0.5" fill="currentColor" />
                  <rect x="2" y="5" width="12" height="2" rx="0.5" fill="currentColor" />
                </svg>
              </div>
            </div>
          )}

          {/* MÓDULO 2 — JÓVENES Y VIDA ESTUDIANTIL (PASTORAL EDUCATIVA) */}
          {filteredYouthPrayers.length > 0 && (
          <section aria-labelledby="youth-pastoral-heading" className="flex flex-col gap-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border border-[#D6CFC2] dark:border-[#3F3F46] shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-[#78530D] dark:text-[#E5C158] font-serif text-xl font-bold">🎓</span>
                  <h2 id="youth-pastoral-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {`Módulo 2 — ${MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0">
                  {MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2}
                </span>
              </div>
              <p className="text-base text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed">
                {YOUTH_PASTORAL_DESCRIPTIONS[locale] || YOUTH_PASTORAL_DESCRIPTIONS.es}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-6 mt-1">
              {filteredYouthPrayers.map((prayer, index) => {
                const trans = getCatechismPrayerData(prayer.id, locale);
                const title = trans?.title || prayer.canonical_name;
                const content = trans?.content || '';
                const excerpt = content.replace(/\n+/g, ' ').slice(0, 145) + '...';

                return (
                  <div
                    key={prayer.id}
                    onClick={() => setSelectedCatechismPrayer(prayer)}
                    style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                    role="button"
                    tabIndex={0}
                    className="search-result-item group p-5 rounded-2xl cursor-pointer bg-[#F3EFE6] dark:bg-[#171719] border border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 transition-all shadow-sm active:scale-[0.99] flex flex-col justify-between gap-3 text-left"
                  >
                    {/* Cabecera Vertical de Ancho Completo (Sin Aplastamiento) */}
                    <div className="flex flex-col items-start gap-2 w-full">
                      {/* Línea 1: Píldora de Categoría */}
                      <span className="w-fit text-sm font-semibold px-3 py-1 rounded-full bg-[#78530D]/12 text-[#78530D] dark:bg-[#D4AF37]/15 dark:text-[#E5C158] border border-[#78530D]/20 dark:border-[#D4AF37]/30">
                        {MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2}
                      </span>

                      {/* Línea 2: Título Completo de la Oración */}
                      <h3 className="w-full text-xl font-serif font-semibold leading-snug text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
                        <SearchHighlight text={title} query={prayerSearch} />
                      </h3>

                      {/* Línea 3: Autor y Tema */}
                      {trans?.subtitle && (
                        <p className="w-full text-[15px] font-medium text-[#78530D] dark:text-[#E5C158] font-serif">
                          {trans.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Línea 4: Extracto de la Oración */}
                    <p className="w-full text-lg font-serif italic leading-relaxed text-[#111113] dark:text-[#F4F4F5] line-clamp-3">
                      &quot;{excerpt}&quot;
                    </p>

                    {/* Pie de Tarjeta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/10 dark:border-white/10 w-full">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCatechismPrayer(prayer);
                        }}
                        className="text-sm sm:text-base font-serif font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 cursor-pointer hover:underline"
                      >
                        <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                        <span>Abrir oración completa →</span>
                      </button>
                      <span className="text-sm font-bold tracking-wider text-[#111113] dark:text-[#F4F4F5] bg-[#E2DAC6] dark:bg-[#27272A] px-2.5 py-1 rounded">
                        {prayer.latin_name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          )}

          {/* Umbral Espacial Arquitectónico (Tadao Ando & Rafael Moneo): Separación Módulo 2 y 3 */}
          {!prayerSearch && (
            <div className="mt-14 mb-8 pt-8 relative flex items-center justify-center w-full" aria-hidden="true">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[#78530D]/30 dark:via-[#D4AF37]/35 to-transparent" />
              </div>
              <div className="relative px-5 bg-background flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#78530D] dark:text-[#E5C158]">
                  <rect x="7" y="1" width="2" height="14" rx="0.5" fill="currentColor" />
                  <rect x="2" y="5" width="12" height="2" rx="0.5" fill="currentColor" />
                </svg>
              </div>
            </div>
          )}

          {/* MÓDULO 3 — SALMOS DE REFUGIO Y FORTALEZA */}
          {filteredRefugePsalms.length > 0 && (
          <section aria-labelledby="refuge-psalms-heading" className="flex flex-col gap-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border border-[#D6CFC2] dark:border-[#3F3F46] shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <Shield size={20} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  <h2 id="refuge-psalms-heading" className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {`Módulo 3 — ${MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3}`}
                  </h2>
                </div>
                <span className="text-sm font-semibold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0">
                  {MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3}
                </span>
              </div>
              <p className="text-base text-[#27272A] dark:text-[#E4E4E7] font-serif leading-relaxed">
                Los 5 Salmos bíblicos de consuelo, amparo, misericordia y fortaleza espiritual en la Iglesia Católica, con antífona litúrgica y texto vernáculo/latín.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6 mt-1">
              {filteredRefugePsalms.map((psalm, index) => (
                <div
                  key={psalm.id}
                  onClick={() => setSelectedPsalm(psalm)}
                  style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                  role="button"
                  tabIndex={0}
                  className="search-result-item group p-5 rounded-2xl cursor-pointer bg-[#F3EFE6] dark:bg-[#171719] border border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 transition-all shadow-sm active:scale-[0.99] flex flex-col justify-between gap-3 text-left"
                >
                  {/* Cabecera Vertical de Ancho Completo */}
                  <div className="flex flex-col items-start gap-2 w-full">
                    {/* Línea 1: Píldora de Categoría */}
                    <span className="w-fit text-sm font-semibold px-3 py-1 rounded-full bg-[#78530D]/12 text-[#78530D] dark:bg-[#D4AF37]/15 dark:text-[#E5C158] border border-[#78530D]/20 dark:border-[#D4AF37]/30">
                      {MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3}
                    </span>

                    {/* Línea 2: Título Completo */}
                    <h3 className="w-full text-xl font-serif font-semibold leading-snug text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] transition-colors">
                      <SearchHighlight text={psalm.title} query={prayerSearch} />
                    </h3>

                    {/* Línea 3: Título Latino y Subtítulo */}
                    <p className="w-full text-[15px] font-medium text-[#78530D] dark:text-[#E5C158] font-serif italic">
                      «{psalm.latinTitle}» · {psalm.subtitle}
                    </p>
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
                        setSelectedPsalm(psalm);
                      }}
                      className="text-sm sm:text-base font-serif font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 cursor-pointer hover:underline"
                    >
                      <BookOpen size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                      <span>Rezar Salmo íntegro →</span>
                    </button>
                    <span className="text-sm font-mono text-[#27272A] dark:text-[#D4D4D8]">
                      {psalm.verses.length} versículos
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
          )}
        </div>
      )}

      {/* Modal / Lector Inmersivo de Oración del Catecismo con Blindaje de Historial, Audio Coral y Wake Lock */}
      {selectedCatechismPrayer && (
        <CatechismPrayerDetail
          prayer={selectedCatechismPrayer}
          onClose={handleCloseCatechismPrayer}
          locale={locale}
          dict={dict}
          devConfig={devConfig}
          onToggleRoutine={toggleDevocionarioRoutine}
        />
      )}

      {/* Modal de Lectura Íntegra de Salmo de Refugio con Blindaje de Historial y Audio */}
      {selectedPsalm && (
        <PsalmDetailModal
          psalm={selectedPsalm}
          onClose={handleClosePsalm}
          locale={locale}
          dict={dict}
        />
      )}

      {/* Modal del Calendario Litúrgico Oficial */}
      {(liveLiturgy || liturgy) && (
        <LiturgyModal
          isOpen={liturgyModalOpen}
          onClose={() => setLiturgyModalOpen(false)}
          liturgy={(liveLiturgy || liturgy)!}
          locale={locale || 'es'}
        />
      )}
    </main>
  );
}

function PsalmDetailModal({
  psalm,
  onClose,
  locale = 'es',
  dict
}: {
  psalm: RefugePsalm;
  onClose: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
}) {
  const [psalmInLatin, setPsalmInLatin] = useState(false);
  const sDict = dict?.Saints || {};
  const devDict = dict?.Devocionario || {};
  const { handleClose } = useModalBackNavigation(true, onClose, `psalm-${psalm.id}`);
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [handleClose]);

  const activePsalmData = (psalmInLatin ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === psalm.id) || psalm;
  const moduleTitle = MODULE_TITLES[locale]?.mod3 || MODULE_TITLES.es.mod3;

  const psalmText = `${activePsalmData.antiphon ? activePsalmData.antiphon + '. ' : ''}${activePsalmData.verses.map(v => v.text).join(' ')}`;

  const { isPlaying: isPlayingAudio, toggleAudio } = useLiturgicalAudioPlayer({
    id: activePsalmData.id,
    title: activePsalmData.title,
    album: moduleTitle,
    textToSpeak: psalmText,
    locale,
    useLatin: psalmInLatin
  });

  return (
    <div className="fixed inset-0 z-[100] bg-background text-text-main flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
      <header className="flex items-center justify-between p-4 border-b border-[#E5DFD3] dark:border-white/5 bg-background/95 dark:bg-[#121214] z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleClose}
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
            title={isPlayingAudio ? "Pausar audio litúrgico" : "Reproducir audio litúrgico"}
            aria-label={isPlayingAudio ? "Pausar audio litúrgico" : "Reproducir audio litúrgico"}
          >
            {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            <span className="hidden sm:inline">{isPlayingAudio ? "Pausar" : "Audio"}</span>
          </button>

          {/* Conmutador Latín */}
          <button
            type="button"
            onClick={() => setPsalmInLatin(prev => !prev)}
            className={`px-3 py-1.5 rounded-xl text-sm font-mono font-bold tracking-wider transition-all border cursor-pointer ${psalmInLatin
              ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37]'
              : 'bg-black/5 dark:bg-white/5 text-[#111113] dark:text-[#F4F4F5] border-black/10 dark:border-white/15'
              }`}
            title="Ver en Latín"
          >
            LAT {psalmInLatin ? '✓' : ''}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 pb-28">
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="text-center space-y-1.5">
            <span className="text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
              {moduleTitle}
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#111113] dark:text-[#F4F4F5]">
              {activePsalmData.title}
            </h1>
            <p className="text-base font-serif italic text-[#78530D] dark:text-[#E5C158]">
              «{activePsalmData.latinTitle}» · {activePsalmData.subtitle}
            </p>
          </div>

          {activePsalmData.antiphon && (
            <div className="p-4 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35">
              <span className="text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block mb-1">
                {psalmInLatin ? 'Antiphona' : 'Antífona Litúrgica'}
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
                  ? "Pausar Salmo en Audio"
                  : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
              </span>
            </button>
          </div>

          <div className="bg-[#F3EFE6] dark:bg-[#17171a] rounded-2xl p-6 sm:p-8 border-2 border-[#78530D]/35 dark:border-[#D4AF37]/40 shadow-md space-y-4">
            {activePsalmData.verses.map((v) => (
              <div key={v.num} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] font-mono text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 mt-1">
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
  locale = 'es',
  dict,
  devConfig,
  onToggleRoutine
}: {
  prayer: CatechismPrayer;
  onClose: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
  devConfig: DevocionarioConfig | null;
  onToggleRoutine: (id: string, routine: 'morning' | 'night') => void;
}) {
  const [useLatin, setUseLatin] = useState(false);
  const sDict = dict?.Saints || {};
  const devDict = dict?.Devocionario || {};

  const { handleClose } = useModalBackNavigation(true, onClose, `prayer-${prayer.id}`);
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [handleClose]);

  const trans = getCatechismPrayerData(prayer.id, locale, useLatin);
  const activeTitle = trans?.title || (useLatin ? prayer.latin_name : prayer.canonical_name);
  const activeContent = trans?.content || '';

  const isYouth = YOUTH_PASTORAL_PRAYERS.some(p => p.id === prayer.id);
  const moduleTitle = isYouth
    ? (MODULE_TITLES[locale]?.mod2 || MODULE_TITLES.es.mod2)
    : (MODULE_TITLES[locale]?.mod1 || MODULE_TITLES.es.mod1);

  const inMorning = Boolean(devConfig?.morning?.[prayer.id]);
  const inNight = Boolean(devConfig?.night?.[prayer.id]);

  const btnMorning = sDict.add_to_morning || '+ Mañana';
  const btnNight = sDict.add_to_night || '+ Noche';
  const btnInMorning = sDict.in_morning || '✓ En Mañana';
  const btnInNight = sDict.in_night || '✓ En Noche';

  const { isPlaying: isPlayingAudio, toggleAudio } = useLiturgicalAudioPlayer({
    id: prayer.id,
    title: activeTitle,
    album: moduleTitle,
    textToSpeak: activeContent,
    locale,
    useLatin
  });

  return (
    <div className="fixed inset-0 z-[100] bg-background text-text-main flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
      <header className="flex items-center justify-between p-4 border-b border-[#E5DFD3] dark:border-white/5 bg-background/95 dark:bg-[#121214] z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleClose}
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
            title={isPlayingAudio ? "Pausar audio litúrgico" : "Reproducir audio litúrgico"}
            aria-label={isPlayingAudio ? "Pausar audio litúrgico" : "Reproducir audio litúrgico"}
          >
            {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            <span className="hidden sm:inline">{isPlayingAudio ? "Pausar" : "Audio"}</span>
          </button>

          {/* Conmutador Latín */}
          <button
            type="button"
            onClick={() => setUseLatin(prev => !prev)}
            className={`px-3 py-1.5 rounded-xl text-sm font-mono font-bold tracking-wider transition-all border cursor-pointer ${useLatin
              ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)]'
              : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/10 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]/50'
              }`}
            title="Ver en Latín"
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
                  ? "Pausar Oración en Audio"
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

            <div className="text-zinc-900 dark:text-[#F4F4F5] text-base sm:text-xl leading-relaxed sm:leading-loose font-serif whitespace-pre-line italic">
              {activeContent}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
