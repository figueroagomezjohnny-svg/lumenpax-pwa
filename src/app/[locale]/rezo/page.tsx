"use client"

import React, { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { PRAYERS, DIVINE_MERCY_PRAYERS } from './prayers';
import {
  RotateCcw,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Headphones,
  Pause,
  BellOff,
  X,
  Settings2,
  HelpCircle,
  Calendar,
  Cross,
} from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import { ui, type UiKey } from '@/lib/ui';
import { mysteryAudioKey, type PrayerAudioKey } from '@/lib/audioMap';
import { useRosaryAudio } from '@/hooks/useRosaryAudio';
import { useWakeLock } from '@/hooks/useWakeLock';
import { getRosaryGuide, getMysteryMeditation } from '@/lib/rosaryGuide';
import { markReminderDayCompleted } from '@/lib/PrayerReminders';
import { isSupportedLocale, type SupportedLocale } from '@/i18n';
import { triggerTactileFeedback } from '@/lib/haptics';
import { downloadPrayerCalendarIcs, CALENDAR_REMINDER_LABELS } from '@/lib/calendarReminder';
import { useModalBackNavigation, setNavigatingState } from '@/hooks/useModalBackNavigation';
import { useLocaleDict } from '@/components/DictionaryProvider';
import { CatholicScriptureBanner } from '@/components/CatholicScriptureBanner';
import { getRezoTexts } from '@/lib/rezoI18n';
import { useDevotionalState } from '@/hooks/useDevotionalState';
import {
  sanitizeIntentionTitle,
  getMysterySetForDate,
  getMysteryNumberFromStep,
} from '@/lib/devotionalState';
import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';
import { todayLocalISO } from '@/lib/candleRitual';

export type PrayerMode = 'rosary' | 'chaplet';
export type RosaryViewMode = 'traditional' | 'guided';
export type RosaryTradition = 'hispano' | 'romano';
export type MysterySetKey = 'joyful' | 'sorrowful' | 'glorious' | 'luminous';

interface SavedRosaryProgress {
  mysteryIndex: number;
  beadIndex: number;
  mode: RosaryViewMode;
  prayerType: PrayerMode;
  tradition?: RosaryTradition;
  timestamp: number;
}

const PREFERRED_VIEW_KEY = 'lumenpax_preferred_rosary_view';
const CHAPLET_PROGRESS_KEY = 'lumenpax_chaplet_progress_v1';

function getExpectedSequenceMaxIndex(mode: PrayerMode, tradition: RosaryTradition): number {
  if (mode === 'chaplet') return 78;
  return tradition === 'romano' ? 83 : 81;
}

function buildRezoUrl(patch: Record<string, string | null>): string {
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

const PRAYER_MODE_LABELS: Record<SupportedLocale, { rosary: string; chaplet: string }> = {
  es: { rosary: 'Santo Rosario', chaplet: 'Divina Misericordia' },
  en: { rosary: 'Holy Rosary', chaplet: 'Divine Mercy' },
  pt: { rosary: 'Santo Rosário', chaplet: 'Divina Misericórdia' },
  it: { rosary: 'Santo Rosario', chaplet: 'Divina Misericordia' },
  fr: { rosary: 'Saint Rosaire', chaplet: 'Divine Miséricorde' },
  pl: { rosary: 'Różaniec Święty', chaplet: 'Miłosierdzie Boże' },
  de: { rosary: 'Rosenkranz', chaplet: 'Barmherzigkeit' },
  tl: { rosary: 'Santo Rosaryo', chaplet: 'Banal na Awa' },
  ml: { rosary: 'പരിശുദ്ധ ജപമാല', chaplet: 'ദൈവകരുണയുടെ കൊന്ത' },
  id: { rosary: 'Rosario Suci', chaplet: 'Kerahiman Ilahi' },
  vi: { rosary: 'Kinh Mân Côi', chaplet: 'Lòng Thương Xót Chúa' },
  ko: { rosary: '묵주기도', chaplet: '하느님 자비의 기도' },
  sw: { rosary: 'Rozari Takatifu', chaplet: 'Huruma ya Mungu' },
  hr: { rosary: 'Sveta Krunica', chaplet: 'Božje Milosrđe' },
  ht: { rosary: 'Chaplè Sen', chaplet: 'Mizerikòd Divin' },
};

const MYSTERY_NAMES: Record<string, Record<string, string>> = {
  joyful: {
    es: "Misterios Gozosos (Lunes y Sábado)",
    en: "Joyful Mysteries (Monday & Saturday)",
    pt: "Mistérios Gozosos (Segunda e Sábado)",
    it: "Misteri Gaudiosi (Lunedì e Sabato)",
    fr: "Mystères Joyeux (Lundi et Samedi)",
    pl: "Tajemnice Radosne (Poniedziałek i Sobota)",
    de: "Freudenreiche Geheimnisse (Montag & Samstag)",
    tl: "Mahiwagang Tuwa (Lunes at Sabado)",
    ml: "സന്തോഷകരമായ രഹസ്യങ്ങൾ (തിങ്കൾ, ശനി)",
    id: "Peristiwa Gembira (Senin & Sabtu)",
    vi: "Mầu Nhiệm Vui (Thứ Hai & Thứ Bảy)",
    ko: "환희의 신비 (월요일 & 토요일)",
    sw: "Matukio ya Furaha (Jumatatu & Jumamosi)",
    hr: "Radosna Otajstva (Ponedjeljak i Subota)",
    ht: "Mistè Jwaye (Lendi ak Samdi)",
  },
  sorrowful: {
    es: "Misterios Dolorosos (Martes y Viernes)",
    en: "Sorrowful Mysteries (Tuesday & Friday)",
    pt: "Mistérios Dolorosos (Terça e Sexta)",
    it: "Misteri Dolorosi (Martedì e Venerdì)",
    fr: "Mystères Douloureux (Mardi et Vendredi)",
    pl: "Tajemnice Bolesne (Wtorek i Piątek)",
    de: "Schmerzhafte Geheimnisse (Dienstag & Freitag)",
    tl: "Mahiwagang Hapis (Martes at Biyernes)",
    ml: "ദുഃഖകരമായ രഹസ്യങ്ങൾ (ചൊവ്വ, വെള്ളി)",
    id: "Peristiwa Sedih (Selasa & Jumat)",
    vi: "Mầu Nhiệm Thương (Thứ Ba & Thứ Sáu)",
    ko: "고통의 신비 (화요일 & 금요일)",
    sw: "Matukio ya Uchungu (Jumanne & Ijumaa)",
    hr: "Žalosna Otajstva (Utorak i Petak)",
    ht: "Mistè Douloure (Madi ak Vandredi)",
  },
  glorious: {
    es: "Misterios Gloriosos (Miércoles y Domingo)",
    en: "Glorious Mysteries (Wednesday & Sunday)",
    pt: "Mistérios Gloriosos (Quarta e Domingo)",
    it: "Misteri Gloriosi (Mercoledì e Domenica)",
    fr: "Mystères Glorieux (Mercredi et Dimanche)",
    pl: "Tajemnice Chwalebne (Środa i Niedziela)",
    de: "Glorreiche Geheimnisse (Mittwoch & Sonntag)",
    tl: "Mahiwagang Luwalhati (Miyerkules at Linggo)",
    ml: "മഹിമയുടെ രഹസ്യങ്ങൾ (ബുധൻ, ഞായർ)",
    id: "Peristiwa Mulia (Rabu & Minggu)",
    vi: "Mầu Nhiệm Mừng (Thứ Tư & Chủ Nhật)",
    ko: "영광의 신비 (수요일 & 주일)",
    sw: "Matukio ya Utukufu (Jumatano & Jumapili)",
    hr: "Slavna Otajstva (Srijeda i Nedjelja)",
    ht: "Mistè Glorye (Mèkredi ak Dimanch)",
  },
  luminous: {
    es: "Misterios Luminosos (Jueves)",
    en: "Luminous Mysteries (Thursday)",
    pt: "Mistérios Luminosos (Quinta-feira)",
    it: "Misteri Luminosi (Giovedì)",
    fr: "Mystères Lumineux (Jeudi)",
    pl: "Tajemnice Światła (Czwartek)",
    de: "Lichtreiche Geheimnisse (Donnerstag)",
    tl: "Mahiwagang Liwanag (Huwebes)",
    ml: "പ്രകാശത്തിന്റെ രഹസ്യങ്ങൾ (വ്യാഴം)",
    id: "Peristiwa Terang (Kamis)",
    vi: "Mầu Nhiệm Sáng (Thứ Năm)",
    ko: "빛의 신비 (목요일)",
    sw: "Matukio ya Nuru (Alhamisi)",
    hr: "Otajstva Svjetla (Četvrtak)",
    ht: "Mistè Limyè (Jedi)",
  },
};

const RECOLLECTION_ALERT: Record<SupportedLocale, string> = {
  es: "Consejo: Activa el modo 'No Molestar' de tu dispositivo para que las notificaciones no interrumpan tu momento de oración.",
  en: "Tip: Turn on 'Do Not Disturb' mode on your device so notifications do not interrupt your prayer time.",
  pt: "Conselho: Ative o modo 'Não Perturbe' do seu dispositivo para que as notificações não interrompam seu momento de oração.",
  it: "Consiglio: Attiva la modalità 'Non Disturbare' del tuo dispositivo affinché le notifiche non interrompano la tua preghiera.",
  fr: "Conseil : Activez le mode « Ne pas déranger » sur votre appareil afin que les notifications n'interrompent pas votre prière.",
  pl: "Wskazówka: Włącz tryb „Nie przeszkadzać” w urządzeniu, aby powiadomienia nie przerywały modlitwy.",
  de: "Tipp: Aktivieren Sie den 'Nicht stören'-Modus auf Ihrem Gerät, damit Benachrichtigungen Ihr Gebet nicht unterbrechen.",
  tl: "Payo: I-on ang 'Do Not Disturb' mode sa iyong device upang hindi maabala ang iyong panalangin ng mga abiso.",
  ml: "ഉപദേശം: അറിയിപ്പുകൾ നിങ്ങളുടെ പ്രാർത്ഥനാ സമയത്തെ തടസ്സപ്പെടുത്താതിരിക്കാൻ നിങ്ങളുടെ ഉപകരണത്തിൽ 'ഡു നോട്ട് ഡിസ്റ്റർബ്' മോഡ് ഓൺ ചെയ്യുക.",
  id: "Saran: Aktifkan mode 'Jangan Ganggu' pada perangkat Anda agar notifikasi tidak mengganggu waktu doa Anda.",
  vi: "Lời khuyên: Bật chế độ 'Không làm phiền' trên thiết bị của bạn để thông báo không làm gián đoạn giờ cầu nguyện.",
  ko: "팁: 기도 시간에 알림으로 방해받지 않도록 기기의 '방해 금지' 모드를 켜두세요.",
  sw: "Ushauri: Washa hali ya 'Usisumbue' kwenye kifaa chako ili arifa zisitatanishe wakati wako wa sala.",
  hr: "Savjet: Uključite način rada 'Ne uznemiravaj' na svom uređaju kako obavijesti ne bi ometale vaše vrijeme molitve.",
  ht: "Konsèy: Limen mòd 'Pa Deranje' sou aparèy ou an pou notifikasyon yo pa koupe moman lapriyè ou.",
};

const BG_ACCOMPANIMENT_LABELS: Record<SupportedLocale, string> = {
  es: "Audio Coral Continuo",
  en: "Continuous Choral Audio",
  pt: "Áudio Coral Contínuo",
  it: "Audio Corale Continuo",
  fr: "Audio Choral Continu",
  pl: "Ciągłe Audio Chóralne",
  de: "Kontinuierliches Choraudio",
  tl: "Tuloy-tuloy na Koral na Audio",
  ml: "തുടർച്ചയായ ക്വയർ ഓഡിയോ",
  id: "Audio Paduan Suara Berkelanjutan",
  vi: "Âm thanh Hợp xướng Liên tục",
  ko: "연속 성가 합창 오디오",
  sw: "Sauti ya Kwaya Inayoendelea",
  hr: "Kontinuirani zborski audio",
  ht: "Odyo Koral Kontinyèl",
};

export default function RezoPage(props: { params: Promise<{ locale: string }> }) {
  const params = use(props.params);
  const activeLocale: SupportedLocale = isSupportedLocale(params.locale) ? (params.locale as SupportedLocale) : 'es';
  const t = (k: UiKey) => ui(params.locale, k);
  const { dict } = useLocaleDict();
  const rDict = dict.Rosary || {};
  const aDict = dict.Accessibility || {};
  const rezoTxt = getRezoTexts(activeLocale);

  const { activeCandle, activeRosary, activeNovena, startRosary, updateRosaryStep, clearRosary } = useDevotionalState();

  const [displayLocale, setDisplayLocale] = useState(params.locale);
  const [prayerMode, setPrayerMode] = useState<PrayerMode>('rosary');
  const [viewMode, setViewMode] = useState<RosaryViewMode>('guided');
  const [rosaryTradition, setRosaryTradition] = useState<RosaryTradition>(() => {
    const saved = safeGetItem('lumenpax_rosary_tradition') as RosaryTradition | null;
    if (saved === 'hispano' || saved === 'romano') return saved;
    return params.locale === 'es' ? 'hispano' : 'romano';
  });
  const [beadIndex, setBeadIndex] = useState(0);

  const handleSelectViewMode = (nextMode: RosaryViewMode) => {
    setViewMode(nextMode);
    safeSetItem(
      PREFERRED_VIEW_KEY,
      nextMode === 'traditional' ? 'accounts' : 'guided'
    );
  };

  const handleSelectTradition = (trad: RosaryTradition) => {
    setRosaryTradition(trad);
    setBeadIndex(0);
    setIsCompleted(false);
    setSavedProgressBanner(null);
    safeSetItem('lumenpax_rosary_tradition', trad);
  };
  const [mysteryType, setMysteryType] = useState<MysterySetKey>(() => getMysterySetForDate(new Date()));
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: 18px, 1: 20px, 2: 22px, 3: 24px
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [novenaContext, setNovenaContext] = useState<{ day: number; saint: string } | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [showRecollectionToast, setShowRecollectionToast] = useState<boolean>(false);
  const [showOptionsDropdown, setShowOptionsDropdown] = useState<boolean>(false);
  const [showGuideModal, setShowGuideModal] = useState<boolean>(false);
  const [savedProgressBanner, setSavedProgressBanner] = useState<SavedRosaryProgress | null>(null);

  const activeRosaryRef = useRef(activeRosary);
  useEffect(() => {
    activeRosaryRef.current = activeRosary;
  }, [activeRosary]);

  const activeIntentionRef = useRef(activeIntention);
  useEffect(() => {
    activeIntentionRef.current = activeIntention;
  }, [activeIntention]);

  const hasInitializedMountRef = useRef(false);
  const hasHydratedUrlRef = useRef(false);
  const skipNextUrlSyncRef = useRef(false);
  const isResettingRef = useRef(false);

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back para modales)
  useModalBackNavigation(showGuideModal, () => setShowGuideModal(false), 'rezo-guide');
  useModalBackNavigation(isCompleted, () => setIsCompleted(false), 'rezo-completed');
  const optionsDropdownRef = useRef<HTMLDivElement | null>(null);

  // Cerrar dropdown al hacer clic fuera o pulsar Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsDropdownRef.current && !optionsDropdownRef.current.contains(e.target as Node)) {
        setShowOptionsDropdown(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowOptionsDropdown(false);
    };
    if (showOptionsDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [showOptionsDropdown]);

  const changeFontSize = (delta: number) => {
    setFontSizeLevel(prev => {
      const next = Math.max(0, Math.min(3, prev + delta));
      safeSetItem('lumenpax_prayer_font_size', String(next));
      return next;
    });
  };

  const texts = PRAYERS[displayLocale] || PRAYERS.es;
  const dmTexts = DIVINE_MERCY_PRAYERS[displayLocale] || DIVINE_MERCY_PRAYERS.es;
  const modeLabels = isSupportedLocale(params.locale) ? PRAYER_MODE_LABELS[params.locale] : PRAYER_MODE_LABELS.es;
  const activeLang = displayLocale === 'la' ? params.locale : displayLocale;
  const guideData = React.useMemo(() => getRosaryGuide(params.locale), [params.locale]);

  // Secuencia canónica del Santo Rosario (Tradición Hispana / Popular vs Tradición Romana / Universal)
  type RosaryItem = {
    name: string;
    shortName?: string;
    isMysteryAnnouncement?: boolean;
    text: string;
    audioKey: PrayerAudioKey;
    decadeIndex?: number;
    beadInDecade?: number;
  };

  const rosarySequence = React.useMemo(() => {
    if (!texts || !texts.mysteries) return [];
    const baseTexts = PRAYERS[params.locale] || PRAYERS.es;
    const seq: RosaryItem[] = [];
    const L = params.locale;
    const u = (k: UiKey) => ui(L, k);

    if (rosaryTradition === 'romano') {
      // ── TRADICIÓN ROMANA / UNIVERSAL ──
      // 0: Señal de la Cruz
      seq.push({ name: u('sign_of_cross'), text: texts.signOfCross, audioKey: 'signum_crucis' });
      // 1: Acto de Contrición
      seq.push({ name: u('act_of_contrition'), text: texts.actOfContrition, audioKey: 'act_of_contrition' });
      // 2: Credo de los Apóstoles
      seq.push({ name: u('creed'), text: texts.creed, audioKey: 'credo' });
      // 3: Padre Nuestro inicial
      seq.push({ name: `${u('our_father')} (${u('initial')})`, text: texts.ourFather, audioKey: 'pater_noster' });
      // 4, 5, 6: 3 Avemarías iniciales (Fe, Esperanza, Caridad)
      seq.push({ name: `${u('hail_mary')} (1/3 · ${u('faith')})`, text: texts.hailMary, audioKey: 'ave_maria' });
      seq.push({ name: `${u('hail_mary')} (2/3 · ${u('hope')})`, text: texts.hailMary, audioKey: 'ave_maria' });
      seq.push({ name: `${u('hail_mary')} (3/3 · ${u('charity')})`, text: texts.hailMary, audioKey: 'ave_maria' });
      // 7: Gloria al Padre inicial
      seq.push({ name: u('glory_be'), text: texts.gloryBe, audioKey: 'gloria' });
    } else {
      // ── TRADICIÓN HISPANA / POPULAR ──
      // 0: Señal de la Cruz
      seq.push({ name: u('sign_of_cross'), text: texts.signOfCross, audioKey: 'signum_crucis' });
      // 1: Acto de Contrición
      seq.push({ name: u('act_of_contrition'), text: texts.actOfContrition, audioKey: 'act_of_contrition' });
    }

    // 5 Misterios del Santo Rosario (Comunes a ambas tradiciones)
    const mysteries = texts.mysteries[mysteryType];
    for (let i = 0; i < 5; i++) {
      const mystery = mysteries[i];
      const num = i + 1;
      // Anuncio del Misterio
      seq.push({
        name: `${u('mystery')} ${num}: ${mystery.title}`,
        shortName: `${u('mystery')} ${num}: ${mystery.title}`,
        isMysteryAnnouncement: true,
        text: `${mystery.title}\n\n${u('mystery_fruit')}: ${mystery.fruit}`,
        audioKey: mysteryAudioKey(mysteryType, num),
        decadeIndex: i,
        beadInDecade: 1,
      });
      // Padre Nuestro de la decena
      seq.push({
        name: `${u('our_father')} (${u('mystery')} ${num})`,
        shortName: u('our_father'),
        text: texts.ourFather,
        audioKey: 'pater_noster',
        decadeIndex: i,
        beadInDecade: 1,
      });
      // 10 Avemarías de la decena
      for (let a = 1; a <= 10; a++) {
        seq.push({
          name: `${u('mystery')} ${num} • ${u('hail_mary')} (${a}/10)`,
          shortName: u('hail_mary'),
          text: texts.hailMary,
          audioKey: 'ave_maria',
          decadeIndex: i,
          beadInDecade: a,
        });
      }
      // Gloria al Padre de la decena
      seq.push({
        name: `${u('glory_be')} (${u('mystery')} ${num})`,
        shortName: u('glory_be'),
        text: texts.gloryBe,
        audioKey: 'gloria',
        decadeIndex: i,
        beadInDecade: 10,
      });
      // Jaculatoria de Fátima
      seq.push({
        name: `${u('fatima')} (${u('mystery')} ${num})`,
        shortName: u('fatima'),
        text: texts.fatima,
        audioKey: 'fatima_jaculatory',
        decadeIndex: i,
        beadInDecade: 10,
      });
    }

    if (rosaryTradition === 'hispano') {
      // 3 Avemarías de la Pureza y Dignidad Mariana (Tradición Hispana al finalizar las 5 decenas)
      seq.push({
        name: `${u('hail_mary')} (1/3 · ${u('purity_1')})`,
        text: texts.purityHailMary1 || texts.hailMary,
        audioKey: 'ave_maria',
        decadeIndex: 4,
      });
      seq.push({
        name: `${u('hail_mary')} (2/3 · ${u('purity_2')})`,
        text: texts.purityHailMary2 || texts.hailMary,
        audioKey: 'ave_maria',
        decadeIndex: 4,
      });
      seq.push({
        name: `${u('hail_mary')} (3/3 · ${u('purity_3')})`,
        text: texts.purityHailMary3 || texts.hailMary,
        audioKey: 'ave_maria',
        decadeIndex: 4,
      });
      const purityPraiseText = texts.purityPraise || baseTexts.purityPraise || PRAYERS.es.purityPraise;
      if (purityPraiseText) {
        seq.push({
          name: u('purity_praise_title'),
          text: purityPraiseText,
          audioKey: 'salve_regina',
          decadeIndex: 4,
        });
      }
    }

    // Salve Regina y Letanías Lauretanas
    seq.push({ name: u('salve'), text: texts.salveRegina, audioKey: 'salve_regina', decadeIndex: 4 });
    seq.push({ name: u('litany'), text: texts.litanySummary, audioKey: 'litany', decadeIndex: 4 });

    // Preces por el Romano Pontífice e Indulgencia Plenaria
    const popeDesc = texts.popeIntentionsDesc ? `${texts.popeIntentionsDesc}\n\n` : '';
    seq.push({
      name: `${u('pope_intentions_title')} · ${u('our_father')}`,
      text: `${popeDesc}${texts.ourFather}`,
      audioKey: 'pater_noster',
      decadeIndex: 4,
    });
    seq.push({
      name: `${u('pope_intentions_title')} · ${u('hail_mary')}`,
      text: texts.hailMary,
      audioKey: 'ave_maria',
      decadeIndex: 4,
    });
    seq.push({
      name: `${u('pope_intentions_title')} · ${u('glory_be')}`,
      text: texts.gloryBe,
      audioKey: 'gloria',
      decadeIndex: 4,
    });

    // Oración Conclusiva Litúrgica (Oremus)
    const closingPrayerText = texts.closingPrayer || baseTexts.closingPrayer || PRAYERS.es.closingPrayer;
    if (closingPrayerText) {
      seq.push({
        name: u('closing_prayer_title'),
        text: closingPrayerText,
        audioKey: 'salve_regina',
        decadeIndex: 4,
      });
    }

    return seq;
  }, [texts, mysteryType, params.locale, rosaryTradition]);

  // Secuencia de la Coronilla de la Divina Misericordia
  const divineMercySequence = React.useMemo(() => {
    const dm = DIVINE_MERCY_PRAYERS[displayLocale] || DIVINE_MERCY_PRAYERS.es;
    const dmTxt = getRezoTexts(displayLocale);
    const seq: RosaryItem[] = [];
    const L = params.locale;
    const u = (k: UiKey) => ui(L, k);

    seq.push({ name: u('sign_of_cross'), text: dm.signOfCross, audioKey: 'signum_crucis' });
    seq.push({ name: dmTxt.chapletOpeningPrayer, text: `${dm.openingPrayer}\n\n${dm.bloodAndWater} (3x)`, audioKey: 'misericordia_opening' });
    seq.push({ name: `${u('our_father')} (${u('initial')})`, text: dm.ourFather, audioKey: 'pater_noster' });
    seq.push({ name: `${u('hail_mary')} (${u('faith')})`, text: dm.hailMary, audioKey: 'ave_maria' });
    seq.push({ name: `${u('creed')} (${u('hope')})`, text: dm.creed, audioKey: 'credo' });
    seq.push({ name: dmTxt.chapletOhBloodWater, text: dm.bloodAndWater, audioKey: 'misericordia_blood_water' });
    seq.push({ name: dmTxt.chapletOffering, text: dm.eternalFather, audioKey: 'chaplet_eternal_father' });

    for (let i = 0; i < 5; i++) {
      const num = i + 1;
      const decadeStr = `${dmTxt.chapletDecadeWord} ${num}`;
      const decadeName = dm.decades[i] || decadeStr;
      seq.push({ name: decadeName, shortName: decadeName, isMysteryAnnouncement: true, text: `${decadeName}\n\n"${dm.jesusITrustInYou}"`, audioKey: 'chaplet_eternal_father', decadeIndex: i, beadInDecade: 1 });
      seq.push({ name: dmTxt.chapletLargeBeadFormat.replace('{decade}', decadeStr), shortName: dmTxt.chapletEternalFatherShort, text: dm.eternalFather, audioKey: 'chaplet_eternal_father', decadeIndex: i, beadInDecade: 1 });
      for (let a = 1; a <= 10; a++) {
        seq.push({ name: `${decadeStr} • ${dmTxt.chapletSorrowfulPassionShort} (${a}/10)`, shortName: dmTxt.chapletSorrowfulPassionShort, text: dm.sorrowfulPassion, audioKey: 'chaplet_sorrowful_passion', decadeIndex: i, beadInDecade: a });
      }
      seq.push({ name: `${decadeStr} • ${u('glory_be')}`, shortName: u('glory_be'), text: texts.gloryBe, audioKey: 'gloria', decadeIndex: i, beadInDecade: 10 });
      seq.push({ name: `${decadeStr} • ${dm.jesusITrustInYou}`, shortName: dm.jesusITrustInYou, text: `${dm.bloodAndWater}\n\n${dm.jesusITrustInYou}`, audioKey: 'misericordia_blood_water', decadeIndex: i, beadInDecade: 10 });
    }

    seq.push({ name: dmTxt.chapletTrisagion, text: `${dm.holyGod}\n${dm.holyGod}\n${dm.holyGod}`, audioKey: 'chaplet_holy_god', decadeIndex: 4 });
    seq.push({ name: dmTxt.chapletClosing, text: `${dm.closingPrayer}\n\n${dm.jesusITrustInYou} (3x)`, audioKey: 'misericordia_conclusion', decadeIndex: 4 });

    return seq;
  }, [displayLocale, params.locale, texts.gloryBe]);

  const activeSequence = prayerMode === 'chaplet' ? divineMercySequence : rosarySequence;

  // Hidratación inicial y listener popstate para sincronización bidireccional con URL
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyUrlParamsToState = (isInitialMount: boolean) => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const modeParam = (urlParams.get('mode') || urlParams.get('m') || '').toLowerCase();
        const fromParam = urlParams.get('from');
        const dayParam = urlParams.get('day');
        const saintParam = urlParams.get('saint');
        const mysteryParam = urlParams.get('mystery');
        const viewParam = urlParams.get('view');
        const traditionParam = urlParams.get('tradition');
        const latParam = urlParams.get('lat');
        const stepParam = urlParams.get('step');
        const isResume = urlParams.get('resume') === '1';

        const isChapletMode = modeParam === 'coronilla' || modeParam === 'chaplet';
        const isNovenaMode = modeParam === 'novena' || fromParam === 'novena';
        const resolvedMode: PrayerMode = isChapletMode ? 'chaplet' : 'rosary';
        setPrayerMode(resolvedMode);

        if (
          mysteryParam === 'joyful' ||
          mysteryParam === 'sorrowful' ||
          mysteryParam === 'glorious' ||
          mysteryParam === 'luminous'
        ) {
          setMysteryType(mysteryParam);
        } else if (isInitialMount) {
          setMysteryType(getMysterySetForDate(new Date()));
        }

        let resolvedTradition: RosaryTradition = rosaryTradition;
        if (traditionParam === 'hispano' || traditionParam === 'romano') {
          resolvedTradition = traditionParam;
          setRosaryTradition(traditionParam);
          safeSetItem('lumenpax_rosary_tradition', traditionParam);
        }

        if (viewParam === 'traditional' || viewParam === 'guided') {
          setViewMode(viewParam);
        } else if (isInitialMount) {
          const savedPreferredView = safeGetItem(PREFERRED_VIEW_KEY);
          if (savedPreferredView === 'accounts') {
            setViewMode('traditional');
          } else if (savedPreferredView === 'guided') {
            setViewMode('guided');
          }
        }

        if (latParam === '1') {
          setDisplayLocale('la');
        } else if (!isInitialMount || urlParams.has('lat')) {
          setDisplayLocale(params.locale);
        }

        let decodedSaint = '';
        if (saintParam) {
          try {
            decodedSaint = decodeURIComponent(saintParam);
          } catch {
            decodedSaint = saintParam;
          }
        }

        if (isNovenaMode) {
          const resolvedDay = parseInt(dayParam || String(activeNovena?.currentDay || 1), 10) || 1;
          const resolvedSaint = decodedSaint || activeNovena?.saintName || '';
          if (resolvedSaint) {
            setNovenaContext({
              day: resolvedDay,
              saint: resolvedSaint,
            });
          }
        } else if (
          isInitialMount &&
          isResume &&
          activeNovena &&
          activeNovena.mode === 'rosary_plus_novena' &&
          activeNovena.lastPrayedDate !== todayLocalISO()
        ) {
          setNovenaContext({
            day: activeNovena.currentDay,
            saint: activeNovena.saintName,
          });
        } else if (!isInitialMount) {
          setNovenaContext(null);
        }

        const parsedStep =
          stepParam !== null && stepParam !== '' && !isNaN(Number(stepParam))
            ? parseInt(stepParam, 10)
            : null;
        const maxIndex = getExpectedSequenceMaxIndex(resolvedMode, resolvedTradition);

        if (parsedStep !== null) {
          setBeadIndex(Math.max(0, Math.min(parsedStep, maxIndex)));
          setSavedProgressBanner(null);
        } else if (isChapletMode) {
          let restoredChaplet = false;
          try {
            const rawChaplet = safeGetItem(CHAPLET_PROGRESS_KEY);
            if (rawChaplet) {
              const parsedChaplet = JSON.parse(rawChaplet) as { beadIndex?: number; mode?: RosaryViewMode };
              if (typeof parsedChaplet?.beadIndex === 'number' && parsedChaplet.beadIndex > 0) {
                setBeadIndex(Math.max(0, Math.min(parsedChaplet.beadIndex, 78)));
                if (parsedChaplet.mode === 'traditional' || parsedChaplet.mode === 'guided') {
                  setViewMode(parsedChaplet.mode);
                }
                setSavedProgressBanner(null);
                restoredChaplet = true;
              }
            }
          } catch {}
          if (!restoredChaplet && !isInitialMount) {
            setBeadIndex(0);
          }
        } else if (isInitialMount) {
          if (isResume && activeRosary && activeRosary.currentStepIndex > 0) {
            let resumeMax = maxIndex;
            if (!traditionParam) {
              if (activeRosary.totalSteps === 84) {
                setRosaryTradition('romano');
                resumeMax = 83;
              } else if (activeRosary.totalSteps === 82) {
                setRosaryTradition('hispano');
                resumeMax = 81;
              }
            }
            setBeadIndex(Math.min(activeRosary.currentStepIndex, resumeMax));
            if (!viewParam) {
              setViewMode(activeRosary.mode === 'traditional' ? 'traditional' : 'guided');
            }
            setSavedProgressBanner(null);
          } else if (!isNovenaMode && activeRosary && activeRosary.currentStepIndex > 0) {
            const inferredTradition: RosaryTradition =
              activeRosary.totalSteps === 84 ? 'romano' : 'hispano';
            setSavedProgressBanner({
              mysteryIndex: Math.max(
                0,
                Math.min(4, getMysteryNumberFromStep(activeRosary.currentStepIndex, activeRosary.totalSteps) - 1)
              ),
              beadIndex: activeRosary.currentStepIndex,
              mode: activeRosary.mode,
              prayerType: 'rosary',
              tradition: inferredTradition,
              timestamp: Date.parse(activeRosary.updatedAt) || Date.now(),
            });
          }
        } else {
          setBeadIndex(0);
        }

        if (!isInitialMount) return;

        const savedFontSize = safeGetItem('lumenpax_prayer_font_size');
        if (savedFontSize !== null) {
          const parsed = parseInt(savedFontSize, 10);
          if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
            setFontSizeLevel(parsed);
          }
        }

        // Cascada unificada de intención activa (priorizando useDevotionalState)
        if (isNovenaMode) {
          const cleanActiveNovena = activeNovena?.intentionTitle
            ? sanitizeIntentionTitle(activeNovena.intentionTitle)
            : '';
          if (cleanActiveNovena) {
            setActiveIntention(cleanActiveNovena);
            return;
          }
          const novenaIntention = safeGetItem('lumenpax_active_novena_intention');
          const cleanNovena = novenaIntention ? sanitizeIntentionTitle(novenaIntention) : '';
          if (cleanNovena) {
            setActiveIntention(cleanNovena);
            return;
          }
          const fallbackSaint = decodedSaint || activeNovena?.saintName;
          if (fallbackSaint) {
            const tpl = rDict.novena_day_of_9 || 'Novena to {name} · Day {day}';
            setActiveIntention(
              tpl.replace('{name}', fallbackSaint).replace('{day}', dayParam || String(activeNovena?.currentDay || 1))
            );
            return;
          }
        }

        if (activeRosary?.intentionTitle) {
          const cleanActiveRosary = sanitizeIntentionTitle(activeRosary.intentionTitle);
          if (cleanActiveRosary) {
            setActiveIntention(cleanActiveRosary);
            return;
          }
        }

        const directIntention = safeGetItem('lumenpax_active_rosary_intention');
        const cleanDirect = directIntention ? sanitizeIntentionTitle(directIntention) : '';
        if (cleanDirect) {
          setActiveIntention(cleanDirect);
          return;
        }

        const dedicated = safeGetItem('dedicated_intention');
        if (dedicated) {
          try {
            const parsed = JSON.parse(dedicated);
            if (parsed && parsed.text && (parsed.type === 'rosario' || !parsed.type)) {
              const cleanDedicated = sanitizeIntentionTitle(parsed.text);
              if (cleanDedicated) {
                setActiveIntention(cleanDedicated);
                return;
              }
            }
          } catch {}
        }

        if (activeCandle?.intentionTitle) {
          const cleanCandle = sanitizeIntentionTitle(activeCandle.intentionTitle);
          if (cleanCandle) {
            setActiveIntention(cleanCandle);
            return;
          }
        }

        if (activeNovena?.intentionTitle) {
          const cleanNovenaState = sanitizeIntentionTitle(activeNovena.intentionTitle);
          if (cleanNovenaState) {
            setActiveIntention(cleanNovenaState);
            return;
          }
        }

        const storedNovenaIntention = safeGetItem('lumenpax_active_novena_intention');
        const cleanStoredNovena = storedNovenaIntention ? sanitizeIntentionTitle(storedNovenaIntention) : '';
        if (cleanStoredNovena) {
          setActiveIntention(cleanStoredNovena);
          return;
        }
      } catch {}
    };

    if (!hasInitializedMountRef.current) {
      hasInitializedMountRef.current = true;
      queueMicrotask(() => {
        applyUrlParamsToState(true);
        hasHydratedUrlRef.current = true;
      });
    }

    const handlePopState = () => {
      if (isResettingRef.current) {
        isResettingRef.current = false;
        const modeVal = prayerMode === 'chaplet' ? 'coronilla' : novenaContext ? 'novena' : 'rosario';
        const resetUrl = buildRezoUrl({
          mode: modeVal,
          m: null,
          mystery: mysteryType,
          view: viewMode,
          tradition: rosaryTradition,
          lat: displayLocale === 'la' ? '1' : null,
          step: '0',
        });
        window.history.replaceState(window.history.state, '', resetUrl);
        return;
      }
      if (window.history.state?.modalId) {
        return;
      }
      skipNextUrlSyncRef.current = true;
      applyUrlParamsToState(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [
    activeCandle,
    activeNovena,
    activeRosary,
    displayLocale,
    mysteryType,
    novenaContext,
    params.locale,
    prayerMode,
    rDict.novena_day_of_9,
    rosaryTradition,
    viewMode,
  ]);

  // Sincronización suave en URL (replaceState) para conservar cuenta, modo, misterio, vista, tradición y latín en F5
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!hasHydratedUrlRef.current) return;
    if (skipNextUrlSyncRef.current) {
      skipNextUrlSyncRef.current = false;
      return;
    }
    if (showGuideModal || isCompleted || isResettingRef.current || window.history.state?.modalId) {
      return;
    }
    const modeVal = prayerMode === 'chaplet' ? 'coronilla' : novenaContext ? 'novena' : 'rosario';
    const nextUrl = buildRezoUrl({
      mode: modeVal,
      m: null,
      mystery: mysteryType,
      view: viewMode,
      tradition: rosaryTradition,
      lat: displayLocale === 'la' ? '1' : null,
      step: String(beadIndex),
    });
    window.history.replaceState(window.history.state, '', nextUrl);
  }, [
    prayerMode,
    mysteryType,
    viewMode,
    rosaryTradition,
    displayLocale,
    beadIndex,
    novenaContext,
    showGuideModal,
    isCompleted,
  ]);

  // Cálculo dinámico del índice de Misterio activo (0 a 4) según la cuenta real
  const activeDecadeIndex = React.useMemo(() => {
    const item = activeSequence[beadIndex];
    if (item && typeof item.decadeIndex === 'number') {
      return item.decadeIndex;
    }
    return 0;
  }, [activeSequence, beadIndex]);

  // Cuenta dentro de la decena (1 a 10)
  const activeBeadInDecade = React.useMemo(() => {
    const item = activeSequence[beadIndex];
    if (item && typeof item.beadInDecade === 'number') {
      return item.beadInDecade;
    }
    return 1;
  }, [activeSequence, beadIndex]);

  const activeMystery = React.useMemo(() => {
    if (!texts?.mysteries?.[mysteryType]) return null;
    return texts.mysteries[mysteryType][activeDecadeIndex] || texts.mysteries[mysteryType][0] || null;
  }, [activeDecadeIndex, texts, mysteryType]);

  const activeMeditation = React.useMemo(() => {
    return getMysteryMeditation(mysteryType, activeDecadeIndex, activeLang);
  }, [activeDecadeIndex, mysteryType, activeLang]);

  // Auto-guardado en estado devocional unificado (Rosario) y localStorage (Coronilla) en cada avance de cuenta
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (prayerMode === 'chaplet') {
      if (isCompleted) {
        safeRemoveItem(CHAPLET_PROGRESS_KEY);
        return;
      }
      if (beadIndex > 0) {
        const nextMode: 'guided' | 'traditional' = viewMode === 'traditional' ? 'traditional' : 'guided';
        safeSetItem(
          CHAPLET_PROGRESS_KEY,
          JSON.stringify({ beadIndex, mode: nextMode, timestamp: Date.now() })
        );
      }
      return;
    }
    if (isCompleted) {
      markReminderDayCompleted('rosary_daily');
      clearRosary();
      return;
    }
    if (beadIndex > 0) {
      const nextMode: 'guided' | 'traditional' = viewMode === 'traditional' ? 'traditional' : 'guided';
      const currentActive = activeRosaryRef.current;
      const cleanIntention = activeIntentionRef.current ? sanitizeIntentionTitle(activeIntentionRef.current) : '';
      if (
        !currentActive ||
        currentActive.currentStepIndex !== beadIndex ||
        currentActive.totalSteps !== activeSequence.length ||
        currentActive.mysterySet !== mysteryType ||
        currentActive.mode !== nextMode
      ) {
        if (!currentActive || (cleanIntention && currentActive.intentionTitle !== cleanIntention)) {
          startRosary({
            intentionTitle: cleanIntention,
            mysterySet: mysteryType,
            currentStepIndex: beadIndex,
            totalSteps: activeSequence.length,
            mode: nextMode,
          });
        } else {
          updateRosaryStep(beadIndex, activeSequence.length, mysteryType, nextMode);
        }
      }
    }
  }, [
    prayerMode,
    beadIndex,
    viewMode,
    isCompleted,
    activeSequence.length,
    mysteryType,
    startRosary,
    updateRosaryStep,
    clearRosary,
  ]);

  const handleResumeProgress = () => {
    if (!savedProgressBanner) return;
    setPrayerMode(savedProgressBanner.prayerType || 'rosary');
    handleSelectViewMode(savedProgressBanner.mode || 'guided');
    if (savedProgressBanner.tradition) {
      setRosaryTradition(savedProgressBanner.tradition);
    }
    setBeadIndex(savedProgressBanner.beadIndex);
    setSavedProgressBanner(null);
  };

  const handleRestartProgress = () => {
    setSavedProgressBanner(null);
    setBeadIndex(0);
    setIsCompleted(false);
    clearRosary();
    safeRemoveItem(CHAPLET_PROGRESS_KEY);
  };

  // Corona completa de 59 cuentas esféricas tridimensionales + Enlaces de transición + Medalla + Crucifijo
  const visualNodes = React.useMemo(() => {
    const nodes: {
      id: number;
      type: 'cross' | 'medal' | 'large' | 'small' | 'link';
      states: number[];
      cx: number;
      cy: number;
      r: number;
    }[] = [];
    let id = 0;
    const pushN = (
      type: 'cross' | 'medal' | 'large' | 'small' | 'link',
      states: number[],
      cx: number,
      cy: number,
      r: number
    ) => nodes.push({ id: id++, type, states, cx, cy, r });

    if (prayerMode === 'chaplet') {
      pushN('cross', [0], 160, 495, 0);
      pushN('large', [1, 2], 160, 430, 7);
      pushN('small', [3], 160, 404, 4.8);
      pushN('small', [4], 160, 384, 4.8);
      pushN('small', [5], 160, 364, 4.8);
      pushN('large', [6], 160, 336, 7);
      pushN('medal', [7, 8], 160, 286, 0);

      const startAngle = (102 * Math.PI) / 180;
      const endAngle = (438 * Math.PI) / 180;
      const step = (endAngle - startAngle) / 53;
      let loopIndex = 0;
      for (let i = 0; i < 5; i++) {
        const base = 7 + i * 14;
        for (let a = 0; a < 10; a++) {
          const angle = startAngle + loopIndex * step;
          pushN('small', [base + 2 + a], 160 + 122 * Math.cos(angle), 148 + 122 * Math.sin(angle), 4.8);
          loopIndex++;
        }
        if (i < 4) {
          const nextBase = base + 14;
          const angle = startAngle + loopIndex * step;
          pushN('large', [base + 12, base + 13, nextBase, nextBase + 1], 160 + 122 * Math.cos(angle), 148 + 122 * Math.sin(angle), 7.2);
          loopIndex++;
        } else {
          const medalNode = nodes.find(n => n.type === 'medal');
          if (medalNode) medalNode.states.push(base + 12, base + 13, 77, 78);
        }
      }
      return nodes;
    }

    if (rosaryTradition === 'hispano') {
      // ── MODO HISPANO / TRADICIONAL ──
      // 0: Señal de la Cruz, 1: Acto de Contrición -> cross
      pushN('cross', [0, 1], 160, 495, 0);
      const pendantLarge1 = { id: id++, type: 'large' as const, states: [] as number[], cx: 160, cy: 430, r: 7 };
      const pendantSmall1 = { id: id++, type: 'small' as const, states: [] as number[], cx: 160, cy: 404, r: 4.8 };
      const pendantSmall2 = { id: id++, type: 'small' as const, states: [] as number[], cx: 160, cy: 384, r: 4.8 };
      const pendantSmall3 = { id: id++, type: 'small' as const, states: [] as number[], cx: 160, cy: 364, r: 4.8 };
      const pendantLarge2 = { id: id++, type: 'large' as const, states: [] as number[], cx: 160, cy: 336, r: 7 };
      const medalNode = { id: id++, type: 'medal' as const, states: [2, 3], cx: 160, cy: 286, r: 0 }; // 2: Anuncio Misterio 1, 3: Padre Nuestro Misterio 1

      nodes.push(pendantLarge1, pendantSmall1, pendantSmall2, pendantSmall3, pendantLarge2, medalNode);

      const startAngle = (102 * Math.PI) / 180;
      const endAngle = (438 * Math.PI) / 180;
      const totalPoints = 64;
      const step = (endAngle - startAngle) / (totalPoints - 1);
      let loopIndex = 0;

      for (let i = 0; i < 5; i++) {
        const base = 2 + i * 14;
        for (let a = 0; a < 10; a++) {
          const angle = startAngle + loopIndex * step;
          pushN('small', [base + 2 + a], 160 + 122 * Math.cos(angle), 148 + 122 * Math.sin(angle), 4.8);
          loopIndex++;
        }
        // Conector Gloria (base + 12)
        const angleG = startAngle + loopIndex * step;
        pushN('link', [base + 12], 160 + 122 * Math.cos(angleG), 148 + 122 * Math.sin(angleG), 2.8);
        loopIndex++;

        // Conector Fátima (base + 13)
        const angleF = startAngle + loopIndex * step;
        pushN('link', [base + 13], 160 + 122 * Math.cos(angleF), 148 + 122 * Math.sin(angleF), 2.8);
        loopIndex++;

        if (i < 4) {
          const nextBase = base + 14;
          const angleLarge = startAngle + loopIndex * step;
          // Cuenta Grande Separadora: Anuncio Misterio (nextBase) + Padre Nuestro (nextBase + 1)
          pushN('large', [nextBase, nextBase + 1], 160 + 122 * Math.cos(angleLarge), 148 + 122 * Math.sin(angleLarge), 7.2);
          loopIndex++;
        }
      }

      // Cierre Devocional Hispano:
      // Paso 72: Avemaría 1/3 Pureza (Hija de Dios Padre) -> pendantSmall1
      // Paso 73: Avemaría 2/3 Pureza (Madre de Dios Hijo) -> pendantSmall2
      // Paso 74: Avemaría 3/3 Pureza (Esposa Espíritu Santo) -> pendantSmall3
      // Paso 75: Elogio Trinidad -> pendantLarge1
      // Paso 76: Salve Regina -> medalNode
      // Paso 77: Letanías -> medalNode
      // Paso 78: Padre Nuestro por el Papa -> pendantLarge2
      // Paso 79: Ave María por el Papa -> pendantSmall2
      // Paso 80: Gloria por el Papa -> pendantLarge1
      // Paso 81: Oración Conclusiva (Oremus) -> cross
      pendantSmall1.states.push(72);
      pendantSmall2.states.push(73, 79);
      pendantSmall3.states.push(74);
      pendantLarge1.states.push(75, 80);
      medalNode.states.push(76, 77);
      pendantLarge2.states.push(78);
      const crossNode = nodes.find(n => n.type === 'cross');
      if (crossNode) crossNode.states.push(81);

      return nodes;
    } else {
      // ── MODO ROMANO / UNIVERSAL ──
      // 0: Cruz, 1: Contrición, 2: Credo
      pushN('cross', [0, 1, 2], 160, 495, 0);
      // 3: Padre Nuestro inicial -> pendantLarge1
      const pendantLarge1 = { id: id++, type: 'large' as const, states: [3], cx: 160, cy: 430, r: 7 };
      // 4, 5, 6: 3 Avemarías iniciales (Fe, Esperanza, Caridad)
      const pendantSmall1 = { id: id++, type: 'small' as const, states: [4], cx: 160, cy: 404, r: 4.8 };
      const pendantSmall2 = { id: id++, type: 'small' as const, states: [5], cx: 160, cy: 384, r: 4.8 };
      const pendantSmall3 = { id: id++, type: 'small' as const, states: [6], cx: 160, cy: 364, r: 4.8 };
      // 7: Gloria Be inicial -> pendantLarge2
      const pendantLarge2 = { id: id++, type: 'large' as const, states: [7], cx: 160, cy: 336, r: 7 };
      // 8, 9: Medalla (8: Anuncio Misterio 1, 9: Padre Nuestro Misterio 1)
      const medalNode = { id: id++, type: 'medal' as const, states: [8, 9], cx: 160, cy: 286, r: 0 };

      nodes.push(pendantLarge1, pendantSmall1, pendantSmall2, pendantSmall3, pendantLarge2, medalNode);

      const startAngle = (102 * Math.PI) / 180;
      const endAngle = (438 * Math.PI) / 180;
      const totalPoints = 64;
      const step = (endAngle - startAngle) / (totalPoints - 1);
      let loopIndex = 0;

      for (let i = 0; i < 5; i++) {
        const base = 8 + i * 14;
        for (let a = 0; a < 10; a++) {
          const angle = startAngle + loopIndex * step;
          pushN('small', [base + 2 + a], 160 + 122 * Math.cos(angle), 148 + 122 * Math.sin(angle), 4.8);
          loopIndex++;
        }
        // Conector Gloria (base + 12)
        const angleG = startAngle + loopIndex * step;
        pushN('link', [base + 12], 160 + 122 * Math.cos(angleG), 148 + 122 * Math.sin(angleG), 2.8);
        loopIndex++;

        // Conector Fátima (base + 13)
        const angleF = startAngle + loopIndex * step;
        pushN('link', [base + 13], 160 + 122 * Math.cos(angleF), 148 + 122 * Math.sin(angleF), 2.8);
        loopIndex++;

        if (i < 4) {
          const nextBase = base + 14;
          const angleLarge = startAngle + loopIndex * step;
          pushN('large', [nextBase, nextBase + 1], 160 + 122 * Math.cos(angleLarge), 148 + 122 * Math.sin(angleLarge), 7.2);
          loopIndex++;
        }
      }

      // Cierre Romano:
      // Paso 78: Salve Regina -> medalNode
      // Paso 79: Letanías -> medalNode
      // Paso 80: Padre Nuestro por el Papa -> pendantLarge2
      // Paso 81: Ave María por el Papa -> pendantSmall2
      // Paso 82: Gloria por el Papa -> pendantLarge1
      // Paso 83: Oración Conclusiva (Oremus) -> cross
      medalNode.states.push(78, 79);
      pendantLarge2.states.push(80);
      pendantSmall2.states.push(81);
      pendantLarge1.states.push(82);
      const crossNode = nodes.find(n => n.type === 'cross');
      if (crossNode) crossNode.states.push(83);

      return nodes;
    }
  }, [prayerMode, rosaryTradition]);

  const pendantPath = 'M 160 286 L 160 495';
  const loopNodes = visualNodes.slice(7);
  const loopPath = `M 160 286 ` + loopNodes.map(n => `L ${n.cx} ${n.cy}`).join(' ') + ` L 160 286`;

  const currentPrayer = activeSequence[beadIndex] || { name: '', text: '', audioKey: '' as PrayerAudioKey };

  // Reproductor de Audio Coral continuo asistido con Screen Wake Lock API
  const activeAudioKey = currentPrayer.audioKey;
  const activePrayerName = currentPrayer.name;
  const activeAlbumTitle =
    prayerMode === 'chaplet'
      ? dmTexts.title || 'Coronilla de la Divina Misericordia'
      : texts.title || 'Santo Rosario';

  const { audioOn, audioError, toggleAudio } = useRosaryAudio({
    locale: displayLocale,
    audioKey: activeAudioKey,
    prayerName: activePrayerName,
    prayerText: currentPrayer.text,
    albumTitle: activeAlbumTitle,
    beadIndex,
    totalBeads: activeSequence.length,
    onAdvance: () => {
      setSavedProgressBanner(null);
      setBeadIndex(b => Math.min(b + 1, activeSequence.length - 1));
    },
    onPrevious: () => {
      setBeadIndex(b => Math.max(b - 1, 0));
    },
    onComplete: () => {
      setIsCompleted(true);
    },
  });

  // Soporte oficial de primer plano con Screen Wake Lock API (v1.0)
  useWakeLock(audioOn);

  const nextBead = () => {
    setSavedProgressBanner(null);
    if (beadIndex < activeSequence.length - 1) {
      triggerTactileFeedback(25);
      setBeadIndex(b => b + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const prevBead = () => {
    if (beadIndex > 0) {
      triggerTactileFeedback(10);
      setBeadIndex(b => b - 1);
    }
  };

  const reset = () => {
    if (isCompleted) {
      isResettingRef.current = true;
    }
    setBeadIndex(0);
    setIsCompleted(false);
    setSavedProgressBanner(null);
    clearRosary();
    safeRemoveItem(CHAPLET_PROGRESS_KEY);
  };

  // Escala tipográfica balanceada (18px a 20px+ con leading-relaxed 1.6)
  const fontClasses = [
    'text-lg leading-relaxed',
    'text-xl leading-relaxed',
    'text-2xl leading-relaxed',
    'text-2xl sm:text-3xl leading-relaxed',
  ][fontSizeLevel];

  // Nombre del Misterio guardado para el banner de auto-guardado
  const savedMysteryTitle = React.useMemo(() => {
    if (!savedProgressBanner) return '';
    const idx = Math.min(4, Math.max(0, savedProgressBanner.mysteryIndex || 0));
    const m = texts?.mysteries?.[mysteryType]?.[idx];
    return m?.title || `${ui(params.locale, 'mystery')} ${idx + 1}`;
  }, [savedProgressBanner, texts, mysteryType, params.locale]);

  const savedBeadCount10 = React.useMemo(() => {
    if (!savedProgressBanner) return 1;
    const b = savedProgressBanner.beadIndex;
    const item = activeSequence[b];
    if (item && typeof item.beadInDecade === 'number') {
      return item.beadInDecade;
    }
    return 1;
  }, [savedProgressBanner, activeSequence]);

  const currentMysteryName = MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es || "Santo Rosario";

  const rezoHowToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": rezoTxt.howToName,
    "description": rezoTxt.howToDesc,
    "step": rezoTxt.howToSteps.map((st, idx) => ({
      "@type": "HowToStep",
      "position": idx + 1,
      "name": st.name,
      "text": st.text
    }))
  };

  const rezoFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": rezoTxt.faqQ1,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": rezoTxt.faqA1Template.replace('{mystery}', currentMysteryName)
        }
      },
      {
        "@type": "Question",
        "name": rezoTxt.faqQ2,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": rezoTxt.faqA2
        }
      },
      {
        "@type": "Question",
        "name": rezoTxt.faqQ3,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": rezoTxt.faqA3
        }
      }
    ]
  };

  return (
    <main className="fixed inset-0 z-[60] flex flex-col font-sans bg-[#FDFBF7] dark:bg-[#121214] text-[#111113] dark:text-[#F4F4F5] overflow-hidden transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rezoHowToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rezoFaqJsonLd) }}
      />
      {/* Aviso de Recogimiento opcional */}
      {showRecollectionToast && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-[150] w-[94%] max-w-lg bg-[#18181B] text-[#D4AF37] border border-[#D4AF37]/50 rounded-2xl p-3.5 shadow-2xl flex items-start justify-between gap-3 animate-in fade-in duration-300"
        >
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            <BellOff size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-base font-sans font-medium leading-snug text-[#F4F4F5]">
              {RECOLLECTION_ALERT[activeLocale] || RECOLLECTION_ALERT.es}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRecollectionToast(false)}
            className="text-[#D4D4D8] hover:text-[#D4AF37] p-1 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label={aDict.close_dialog || "Close"}
          >
            <X size={16} />
          </button>
        </aside>
      )}

      {/* Indicador transparente de Wake Lock cuando el audio está activo */}
      {audioOn && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 z-[140] w-[92%] max-w-lg bg-[#18181B]/95 text-[#E4E4E7] border border-[#D4AF37]/50 rounded-2xl p-3 shadow-2xl backdrop-blur-md flex items-center justify-center text-center animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-none"
        >
          <p className="text-xs sm:text-sm font-sans font-medium leading-snug">
            {ui(activeLocale, 'rosary_lockscreen_caption')}
          </p>
        </aside>
      )}

      {/* HEADER SUPERIOR SERENO Y MONÁSTICO */}
      <header className="relative w-full flex flex-col z-40 bg-[#FDFBF7]/95 dark:bg-[#121214]/95 border-b border-[#78530D]/15 dark:border-white/10 backdrop-blur-md shrink-0 transition-colors">
        {/* Barra Superior Móvil/Escritorio sin Colisiones */}
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 py-2 gap-1.5 sm:gap-2">
          {/* Izquierda: Retorno al Altar */}
          <Link
            href={`/${params.locale}`}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323236] border border-[#78530D]/25 dark:border-white/10 text-[#111113] dark:text-[#F4F4F5] transition-all shadow-xs active:scale-95 whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[42px]"
            title={t('back_to_altar')}
          >
            <ChevronLeft size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">{t('altar_short')}</span>
          </Link>

          {/* Derecha: Conmutador de Vista [ Cuentas | Guiado ], Idioma [ LAT / ES ] y Ajustes */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Conmutador [ Cuentas | Guiado ] */}
            <div
              role="tablist"
              aria-label={rezoTxt.displayModeAria}
              className="inline-flex items-center p-0.5 rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/35 shadow-inner min-h-[38px] sm:min-h-[42px] shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'traditional'}
                onClick={() => handleSelectViewMode('traditional')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-bold transition-all cursor-pointer min-h-[34px] sm:min-h-[38px] flex items-center whitespace-nowrap ${
                  viewMode === 'traditional'
                    ? 'bg-[#78530D] text-[#FDFBF7] dark:bg-[#D4AF37] dark:text-[#121214] shadow-xs'
                    : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                }`}
                title={rezoTxt.traditionalTitle}
              >
                {rDict.beads_mode || 'Beads'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'guided'}
                onClick={() => handleSelectViewMode('guided')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-bold transition-all cursor-pointer min-h-[34px] sm:min-h-[38px] flex items-center whitespace-nowrap ${
                  viewMode === 'guided'
                    ? 'bg-[#78530D] text-[#FDFBF7] dark:bg-[#D4AF37] dark:text-[#121214] shadow-xs'
                    : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                }`}
                title={rezoTxt.guidedTitle}
              >
                {rDict.guided_mode || 'Guided'}
              </button>
            </div>

            {/* Conmutador [ LAT / ES ] */}
            <button
              type="button"
              onClick={() => setDisplayLocale(l => (l === 'la' ? params.locale : 'la'))}
              className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-xs font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors flex items-center gap-0.5 shadow-xs min-h-[38px] sm:min-h-[42px] whitespace-nowrap shrink-0"
              title={rezoTxt.toggleLatinTitle}
            >
              <span className={displayLocale === 'la' ? 'text-[#78530D] dark:text-[#D4AF37]' : 'text-[#3F3F46] dark:text-[#E4E4E7]'}>
                LAT
              </span>
              <span className="text-[#3F3F46]/60 dark:text-[#E4E4E7]/60">/</span>
              <span className={displayLocale !== 'la' ? 'text-[#78530D] dark:text-[#D4AF37]' : 'text-[#3F3F46] dark:text-[#E4E4E7]'}>
                {params.locale.toUpperCase()}
              </span>
            </button>

            {/* Menú de Ajustes / Opciones */}
            <div className="relative shrink-0" ref={optionsDropdownRef}>
              <button
                type="button"
                onClick={() => setShowOptionsDropdown(prev => !prev)}
                className="p-2 sm:p-2.5 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37] border border-[#78530D]/25 dark:border-white/10 transition-all cursor-pointer min-h-[38px] sm:min-h-[42px] min-w-[38px] sm:min-w-[42px] flex items-center justify-center"
                aria-label={rDict.prayer_settings || "Prayer Settings"}
                title={rDict.prayer_settings || "Prayer Settings"}
              >
                <Settings2 size={16} />
              </button>

              {showOptionsDropdown && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#78530D]/40 dark:border-[#D4AF37]/40 shadow-2xl p-3.5 z-50 flex flex-col gap-3 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between gap-3 w-full px-1 text-sm border-b border-[#D6CFC2] dark:border-zinc-800 pb-2">
                    <span className="text-[#78530D] dark:text-[#E5C158] font-serif font-bold">{rDict.prayer_settings || "Prayer Settings"}</span>
                    <button
                      type="button"
                      onClick={() => setShowOptionsDropdown(false)}
                      aria-label={aDict.close_dialog || "Close"}
                      className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* Selector Tipo de Oración */}
                  <div className="flex flex-col gap-1.5 text-sm">
                    <span className="text-[#78530D] dark:text-[#E5C158] text-xs font-serif font-bold uppercase tracking-wider">
                      {rDict.prayer_type || "Prayer Type"}
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-black/5 dark:bg-[#27272A] border border-black/10 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setPrayerMode('rosary');
                          setBeadIndex(0);
                          setIsCompleted(false);
                          setShowOptionsDropdown(false);
                        }}
                        className={`px-2 py-1.5 rounded-lg font-serif text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                          prayerMode === 'rosary'
                            ? 'bg-[#D4AF37] text-[#111113] shadow-xs'
                            : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                        }`}
                      >
                        {modeLabels.rosary}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPrayerMode('chaplet');
                          setBeadIndex(0);
                          setIsCompleted(false);
                          setShowOptionsDropdown(false);
                        }}
                        className={`px-2 py-1.5 rounded-lg font-serif text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                          prayerMode === 'chaplet'
                            ? 'bg-[#D4AF37] text-[#111113] shadow-xs'
                            : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                        }`}
                      >
                        {modeLabels.chaplet}
                      </button>
                    </div>
                  </div>

                  {/* Selector Modalidad Tradición (si es Santo Rosario) */}
                  {prayerMode === 'rosary' && (
                    <div className="flex flex-col gap-1.5 text-sm border-t border-black/10 dark:border-white/10 pt-2.5">
                      <span className="text-[#78530D] dark:text-[#E5C158] text-xs font-serif font-bold uppercase tracking-wider">
                        {rDict.rosary_tradition || "Rosary Tradition"}
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-black/5 dark:bg-[#27272A] border border-black/10 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            handleSelectTradition('hispano');
                            setShowOptionsDropdown(false);
                          }}
                          className={`px-2 py-1.5 rounded-lg font-serif text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                            rosaryTradition === 'hispano'
                              ? 'bg-[#D4AF37] text-[#111113] shadow-xs'
                              : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                          }`}
                        >
                          {rDict.hispano || "Hispanic"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleSelectTradition('romano');
                            setShowOptionsDropdown(false);
                          }}
                          className={`px-2 py-1.5 rounded-lg font-serif text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                            rosaryTradition === 'romano'
                              ? 'bg-[#D4AF37] text-[#111113] shadow-xs'
                              : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                          }`}
                        >
                          {rDict.romano || "Roman"}
                        </button>
                      </div>
                      <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7] italic leading-snug">
                        {rosaryTradition === 'hispano'
                          ? rezoTxt.hispanoDesc
                          : rezoTxt.romanoDesc}
                      </span>
                    </div>
                  )}

                  {/* Tamaño de Fuente */}
                  <div className="flex items-center justify-between text-sm border-t border-black/10 dark:border-white/10 pt-2.5">
                    <span className="text-[#111113] dark:text-[#F4F4F5] font-medium">{rDict.font_size || "Font Size"}</span>
                    <div className="flex items-center bg-black/5 dark:bg-[#27272A] rounded-lg border border-black/10 dark:border-white/10 p-0.5">
                      <button
                        type="button"
                        onClick={() => changeFontSize(-1)}
                        disabled={fontSizeLevel <= 0}
                        className="px-2.5 py-1 text-sm font-bold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        A-
                      </button>
                      <span className="w-px h-3 bg-black/10 dark:bg-white/10" />
                      <button
                        type="button"
                        onClick={() => changeFontSize(1)}
                        disabled={fontSizeLevel >= 3}
                        className="px-2.5 py-1 text-sm font-bold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* Acciones Adicionales */}
                  <div className="flex flex-col gap-1 border-t border-black/10 dark:border-white/10 pt-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShowOptionsDropdown(false);
                        setShowGuideModal(true);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-sm font-serif font-bold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                    >
                      <HelpCircle size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span>{rezoTxt.pedagogicalGuideFull}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowOptionsDropdown(false);
                        downloadPrayerCalendarIcs(params.locale);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-sm font-serif text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                    >
                      <Calendar size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span className="break-words leading-snug">{CALENDAR_REMINDER_LABELS[params.locale]?.btn || CALENDAR_REMINDER_LABELS.es.btn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowOptionsDropdown(false);
                        reset();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                    >
                      <RotateCcw size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span>{t('restart')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BLOQUE DE TÍTULO DEDICADO DEBAJO DE LA BARRA SUPERIOR */}
        <div className="w-full border-t border-[#78530D]/10 dark:border-white/5 bg-[#F3EFE6]/70 dark:bg-[#18181B]/70 px-3 sm:px-6 py-1.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="font-serif text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug truncate">
                {prayerMode === 'chaplet' ? modeLabels.chaplet : modeLabels.rosary}
              </h1>
              {prayerMode === 'rosary' && (
                <span className="text-[11px] sm:text-xs font-serif font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap shrink-0">
                  {rosaryTradition === 'hispano' ? (rDict.hispano || 'Hispano') : (rDict.romano || 'Romano')}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm font-serif text-[#3F3F46] dark:text-[#E4E4E7] leading-snug truncate lining-nums tabular-nums shrink-0">
              {prayerMode === 'chaplet'
                ? (rDict.decade_of_5 || 'Decade {current} of 5').replace('{current}', String(activeDecadeIndex + 1))
                : currentPrayer.beadInDecade
                  ? `${rezoTxt.mysteryWord} ${activeDecadeIndex + 1}/5 · ${activeBeadInDecade} / 10`
                  : (MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es)}
            </p>
          </div>
        </div>

        {/* BANNER COMPACTO Y NO DESTRUCTIVO SI HAY UN SANTO ROSARIO EN CURSO */}
        {savedProgressBanner && (
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border-t border-[#78530D]/30 dark:border-[#D4AF37]/35 px-3 sm:px-6 py-1.5">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
              <p className="text-xs font-serif text-[#111113] dark:text-[#F4F4F5] truncate min-w-0 lining-nums tabular-nums">
                <span className="font-medium">{rDict.resume_prompt || "You have a Holy Rosary in progress."}</span>{' '}
                <strong className="text-[#78530D] dark:text-[#D4AF37]">
                  ({savedMysteryTitle} · {savedBeadCount10} / 10)
                </strong>
              </p>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleResumeProgress}
                  className="px-2.5 py-1 rounded-lg bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-[11px] uppercase tracking-wider cursor-pointer whitespace-nowrap shadow-xs"
                >
                  {rDict.resume_btn || "Resume"}
                </button>
                <button
                  type="button"
                  onClick={handleRestartProgress}
                  className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-[#27272A] hover:bg-black/10 dark:hover:bg-[#323236] text-[#111113] dark:text-[#F4F4F5] font-serif font-semibold text-[11px] uppercase tracking-wider cursor-pointer border border-[#78530D]/30 dark:border-[#D4AF37]/35 whitespace-nowrap"
                >
                  {rDict.restart_btn || "Restart"}
                </button>
              </div>
            </div>
          </div>
        )}
        {/* BANNER DE NOVENA ACTIVA EN ORACIÓN */}
        {novenaContext && (
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border-t border-[#78530D]/30 dark:border-[#D4AF37]/35 px-3 sm:px-6 py-1.5">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-serif font-bold text-[#78530D] dark:text-[#D4AF37] lining-nums tabular-nums">
                <Flame size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>{(rDict.novena_day_of_9 || 'Novena to {name} · Day {day} of 9').replace('{name}', novenaContext.saint).replace('{day}', String(novenaContext.day))}</span>
              </div>
              <span className="text-xs font-mono text-[#3F3F46] dark:text-[#E4E4E7]">
                {rezoTxt.novenaBannerNote}
              </span>
            </div>
          </div>
        )}
      </header>

      <div className="w-full max-w-3xl mx-auto px-4 pt-2 shrink-0">
        <CatholicScriptureBanner
          verseId={prayerMode === 'chaplet' ? 'mt5_7' : 'lc1_28'}
          locale={activeLocale}
        />
      </div>

      {/* Alerta si el audio no está disponible */}
      {audioError && (
        <div className="w-full bg-red-950/80 border-b border-red-500/30 px-3 py-1.5 text-center text-sm text-red-200">
          {t('audio_unavailable')}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════
          MODO A — "ROSARIO TRADICIONAL"
          Corona completa de 59 cuentas esféricas 3D + Medalla + Crucifijo + Tarjeta Central Sobria
         ═══════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'traditional' && (
        <div className="flex-1 min-h-0 w-full max-w-7xl mx-auto overflow-y-auto px-4 py-4 sm:py-6 md:grid md:grid-cols-12 md:gap-8 md:items-center">
          {/* Columna Corona Completa de 59 Cuentas aislada sobre la Tarjeta Móvil */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center justify-center">
              <div className="w-full max-h-[250px] md:max-h-none overflow-hidden md:overflow-visible mb-3 md:mb-0 py-1 md:py-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 320 550"
                  className="h-full w-auto max-h-[240px] md:w-full md:h-auto md:max-w-[360px] md:max-h-[65vh] drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] dark:drop-shadow-[0_12px_35px_rgba(0,0,0,0.65)] select-none"
                  aria-label="Corona completa de 59 cuentas del Santo Rosario"
                >
                <defs>
                  <filter id="gold-glow" x="-60%" y="-60%" width="220%" height="220%">
                    <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#D4AF37" floodOpacity="0.85" />
                  </filter>
                  {/* Perlas de oro luminoso #D4AF37 tridimensionales para cuentas rezadas y activa */}
                  <radialGradient id="pearl-gold-3d" cx="35%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="40%" stopColor="#D4AF37" />
                    <stop offset="85%" stopColor="#9A7B1C" />
                    <stop offset="100%" stopColor="#5C480B" />
                  </radialGradient>
                  {/* Perlas de ónix/grafito #27272A tridimensionales para cuentas pendientes */}
                  <radialGradient id="pearl-onyx-3d" cx="35%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#71717A" />
                    <stop offset="45%" stopColor="#27272A" />
                    <stop offset="100%" stopColor="#09090B" />
                  </radialGradient>
                </defs>

                {/* Cadena de engarce */}
                <path d={pendantPath} stroke="#71717A" strokeWidth="1.6" strokeOpacity="0.6" fill="none" />
                <path d={loopPath} stroke="#71717A" strokeWidth="1.6" strokeOpacity="0.6" fill="none" />

                {/* 59 Cuentas esféricas + Medalla de la Virgen + Crucifijo */}
                {visualNodes.map(node => {
                  const isActive = node.states.includes(beadIndex);
                  const isPrayed = Math.max(...node.states) < beadIndex;

                  if (node.type === 'cross') {
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.cx - 35}, ${node.cy - 50})`}
                        className="cursor-pointer transition-transform duration-300"
                        onClick={() => {
                          triggerTactileFeedback(15);
                          setSavedProgressBanner(null);
                          if (node.states.length > 0) setBeadIndex(node.states[0]);
                        }}
                      >
                        <CrucifixG active={isActive} isPast={isPrayed} />
                      </g>
                    );
                  }

                  if (node.type === 'medal') {
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.cx - 30}, ${node.cy - 35})`}
                        className="cursor-pointer transition-transform duration-300"
                        onClick={() => {
                          triggerTactileFeedback(15);
                          setSavedProgressBanner(null);
                          if (node.states.length > 0) setBeadIndex(node.states[0]);
                        }}
                      >
                        <MedalG active={isActive} isPast={isPrayed} />
                      </g>
                    );
                  }

                  if (node.type === 'link') {
                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer transition-all duration-300"
                        onClick={() => {
                          triggerTactileFeedback(15);
                          setSavedProgressBanner(null);
                          if (node.states.length > 0) setBeadIndex(node.states[0]);
                        }}
                      >
                        {isActive && (
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r={6.5}
                            fill="none"
                            stroke="#D4AF37"
                            strokeWidth={1.5}
                            filter="url(#gold-glow)"
                          />
                        )}
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isActive ? 4.2 : 2.6}
                          fill={isActive || isPrayed ? '#D4AF37' : '#71717A'}
                          stroke="#D4AF37"
                          strokeWidth={isActive ? 1.2 : 0.6}
                          filter={isActive || isPrayed ? 'url(#gold-glow)' : undefined}
                        />
                      </g>
                    );
                  }

                  const isLarge = node.type === 'large';
                  const fillUrl = isActive || isPrayed ? 'url(#pearl-gold-3d)' : 'url(#pearl-onyx-3d)';
                  const strokeCol = isActive ? '#FFFBEB' : isPrayed ? '#D4AF37' : isLarge ? '#D4AF37' : '#52525B';

                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => {
                        triggerTactileFeedback(15);
                        setSavedProgressBanner(null);
                        if (node.states.length > 0) setBeadIndex(node.states[0]);
                      }}
                    >
                      {(isActive || isPrayed) && (
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isActive ? node.r * 1.9 : node.r * 1.25}
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth={isActive ? 1.8 : 0.9}
                          strokeOpacity={isActive ? 0.9 : 0.45}
                          filter="url(#gold-glow)"
                        />
                      )}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isActive ? node.r * 1.45 : node.r}
                        fill={fillUrl}
                        stroke={strokeCol}
                        strokeWidth={isActive ? 1.6 : isLarge ? 1.3 : 0.8}
                        filter={isActive || isPrayed ? 'url(#gold-glow)' : undefined}
                      />
                    </g>
                  );
                })}
                </svg>
              </div>

              {/* Tarjeta sobria debajo del rosario en móvil (sin solapamiento ni recorte de texto) */}
              <div className="md:hidden w-full bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/35 dark:border-[#D4AF37]/50 rounded-2xl min-h-[230px] p-5 shadow-xl text-center flex flex-col justify-between gap-4">
                {/* Zona Superior (Encabezado/Misterio): shrink-0 */}
                <div className="shrink-0 space-y-1.5 pb-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-serif font-bold text-[#78530D] dark:text-[#D4AF37] uppercase tracking-wider">
                    <span className="truncate">
                      {prayerMode === 'rosary' && currentPrayer.decadeIndex !== undefined
                        ? (MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es)
                        : headerTitle(prayerMode, modeLabels)}
                    </span>
                    <span className="font-mono px-2 py-0.5 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/25 dark:border-[#D4AF37]/30 shrink-0 text-[#78530D] dark:text-[#D4AF37] lining-nums tabular-nums whitespace-nowrap">
                      {currentPrayer.beadInDecade
                        ? `${activeBeadInDecade} / 10`
                        : `${beadIndex + 1} / ${activeSequence.length}`}
                    </span>
                  </div>

                  {currentPrayer.isMysteryAnnouncement && activeMystery && prayerMode === 'rosary' ? (
                    <h2 className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug lining-nums tabular-nums">
                      {rezoTxt.mysteryWord} {activeDecadeIndex + 1}: {activeMystery.title}
                    </h2>
                  ) : (
                    <>
                      {activeMystery && currentPrayer.decadeIndex !== undefined && prayerMode === 'rosary' && (
                        <p className="text-xs font-serif font-semibold text-[#78530D] dark:text-[#D4AF37] leading-snug">
                          {activeMystery.title}
                        </p>
                      )}
                      <h2 className="font-serif text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug lining-nums tabular-nums">
                        {currentPrayer.shortName || currentPrayer.name}
                      </h2>
                    </>
                  )}

                  {activeIntention && (
                    <div className="bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#D4AF37] px-2.5 py-1 rounded-lg text-xs font-serif flex items-center gap-1.5 shrink-0 justify-center">
                      <Flame size={12} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
                      <span>
                        {t('offered_for')} <strong>{activeIntention}</strong>
                      </span>
                    </div>
                  )}
                </div>

                {/* Zona Central (Texto de la Oración): flujo natural sin recorte */}
                <div className="py-1 flex flex-col justify-center">
                  <p className={`${fontClasses} text-[#111113] dark:text-[#F4F4F5] font-serif italic whitespace-pre-line`}>
                    {currentPrayer.isMysteryAnnouncement && activeMystery && prayerMode === 'rosary'
                      ? `${ui(params.locale, 'mystery_fruit')}: ${activeMystery.fruit}`
                      : currentPrayer.text}
                  </p>
                </div>

                {/* Zona Inferior (Barra de Controles): shrink-0 pt-3 border-t */}
                <div className="shrink-0 pt-3 border-t border-[#78530D]/20 dark:border-[#3F3F46] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={toggleAudio}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border flex items-center gap-1.5 cursor-pointer min-h-[42px] shrink-0 whitespace-nowrap ${
                      audioOn
                        ? 'bg-[#78530D] text-[#FDFBF7] dark:bg-[#D4AF37] dark:text-[#121214] border-[#78530D] dark:border-[#D4AF37] shadow-sm'
                        : 'bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border-[#78530D]/30 dark:border-[#3F3F46]'
                    }`}
                  >
                    {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                    <span>{audioOn ? (rDict.pause_btn || 'Pause') : (rDict.audio_btn || 'Audio')}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    {beadIndex > 0 && (
                      <button
                        type="button"
                        onClick={prevBead}
                        className="p-2.5 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border border-[#78530D]/30 dark:border-[#3F3F46] cursor-pointer min-h-[42px] min-w-[42px] flex items-center justify-center shrink-0"
                        aria-label={t('prev_bead')}
                      >
                        <ArrowLeft size={16} />
                      </button>
                    )}
                    {beadIndex < activeSequence.length - 1 ? (
                      <button
                        type="button"
                        onClick={nextBead}
                        className="active:scale-95 transition-transform px-4 sm:px-5 py-2.5 rounded-xl bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer shadow-md min-h-[42px] whitespace-nowrap"
                      >
                        <span>{rezoTxt.nextShort}</span>
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsCompleted(true)}
                        className="active:scale-95 transition-transform px-4 sm:px-5 py-2.5 rounded-xl bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer shadow-md min-h-[42px] whitespace-nowrap"
                      >
                        <span>{prayerMode === 'chaplet' ? t('finish_chaplet') : t('finish_rosary')}</span>
                        <CheckCircle2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta Sobria de Alto Contraste en Escritorio (Panel Derecho del Misal Abierto) */}
          <section
            aria-label={rezoTxt.mysteryCardAria}
            className="hidden md:flex md:col-span-6 lg:col-span-6 flex-col justify-between bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/35 dark:border-[#D4AF37]/45 rounded-3xl p-7 lg:p-8 shadow-2xl min-h-[380px] max-h-[72vh]"
          >
            {/* Zona Superior: shrink-0 */}
            <div className="shrink-0 space-y-2 border-b border-[#78530D]/20 dark:border-[#3F3F46] pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-serif font-bold uppercase tracking-widest text-[#78530D] dark:text-[#D4AF37] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
                  {MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es}
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#D4AF37] bg-[#FDFBF7] dark:bg-[#27272A] px-3 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center lining-nums tabular-nums whitespace-nowrap">
                  {currentPrayer.beadInDecade
                    ? `${rezoTxt.mysteryWord} ${activeDecadeIndex + 1}/5 · ${activeBeadInDecade} / 10`
                    : `${beadIndex + 1} / ${activeSequence.length}`}
                </span>
              </div>

              {activeMystery && (
                <h2 className="font-serif text-lg lg:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] line-clamp-1 lining-nums tabular-nums">
                  {currentPrayer.isMysteryAnnouncement && prayerMode === 'rosary'
                    ? `${rezoTxt.mysteryWord} ${activeDecadeIndex + 1}: ${activeMystery.title}`
                    : activeMystery.title}
                </h2>
              )}
              {activeMystery?.fruit && (
                <p className="text-xs sm:text-sm font-serif text-[#78530D] dark:text-[#D4AF37] font-semibold line-clamp-1">
                  {ui(params.locale, 'mystery_fruit')}: {activeMystery.fruit}
                </p>
              )}
              {activeIntention && (
                <div className="bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#D4AF37] px-3 py-1.5 rounded-xl text-sm font-serif flex items-center gap-2">
                  <Flame size={14} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
                  <span className="break-words">
                    {t('offered_for')} <strong>{activeIntention}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Zona Central: flujo limpio sin recorte superior */}
            <div className="flex-1 min-h-0 overflow-y-auto py-3 pr-1 flex flex-col justify-start space-y-2">
              {!(currentPrayer.isMysteryAnnouncement && prayerMode === 'rosary') && (
                <h3 className="font-serif text-base lg:text-lg font-bold text-[#78530D] dark:text-[#D4AF37] uppercase tracking-wide lining-nums tabular-nums">
                  {currentPrayer.shortName || currentPrayer.name}
                </h3>
              )}
              <p className={`${fontClasses} text-[#111113] dark:text-[#F4F4F5] font-serif italic whitespace-pre-line`}>
                {currentPrayer.isMysteryAnnouncement && prayerMode === 'rosary'
                  ? (activeMeditation || `${ui(params.locale, 'mystery_fruit')}: ${activeMystery?.fruit || ''}`)
                  : currentPrayer.text}
              </p>
            </div>

            {/* Zona Inferior: shrink-0 pt-3 border-t */}
            <div className="shrink-0 pt-3 border-t border-[#78530D]/20 dark:border-[#3F3F46] flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                onClick={toggleAudio}
                className={`px-4 py-2.5 rounded-2xl text-sm font-serif font-bold border flex items-center gap-2 transition-all cursor-pointer min-h-[44px] ${
                  audioOn
                    ? 'bg-[#78530D] text-[#FDFBF7] dark:bg-[#D4AF37] dark:text-[#121214] border-[#78530D] dark:border-[#D4AF37] shadow-sm'
                    : 'bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border-[#78530D]/30 dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37]'
                }`}
              >
                {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                <span>{audioOn ? t('rosary_audio_pause') : (BG_ACCOMPANIMENT_LABELS[activeLocale] || BG_ACCOMPANIMENT_LABELS.es)}</span>
              </button>

              <div className="flex items-center gap-2.5">
                {beadIndex > 0 && (
                  <button
                    type="button"
                    onClick={prevBead}
                    className="px-4 py-2.5 rounded-2xl bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border border-[#78530D]/30 dark:border-[#3F3F46] font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer min-h-[44px]"
                  >
                    <ArrowLeft size={16} />
                    <span>{t('prev_bead')}</span>
                  </button>
                )}

                {beadIndex < activeSequence.length - 1 ? (
                  <button
                    type="button"
                    onClick={nextBead}
                    className="active:scale-95 transition-transform px-6 py-2.5 rounded-2xl bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md min-h-[44px] whitespace-nowrap"
                  >
                    <span>{rezoTxt.nextShort}</span>
                    <ArrowRight size={17} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsCompleted(true)}
                    className="active:scale-95 transition-transform px-6 py-2.5 rounded-2xl bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md min-h-[44px] whitespace-nowrap"
                  >
                    <span>{prayerMode === 'chaplet' ? t('finish_chaplet') : t('finish_rosary')}</span>
                    <CheckCircle2 size={17} />
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════
          MODO B — "ROSARIO GUIADO" (Fusión Hilo de Luz + Modo Contemplativo/Pedagógico)
         ═══════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'guided' && (
        <div className="flex-1 min-h-0 w-full max-w-5xl mx-auto flex flex-col justify-between px-4 sm:px-6 py-2.5 sm:py-4 gap-2.5 sm:gap-3">
          {/* ZONA DESPLAZABLE SIN RECORTE: Progreso de 5 Misterios + Tarjeta de Oración Limpia */}
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3">
            {/* PARTE SUPERIOR: 5 barras horizontales de progreso (Misterios 1 al 5) + botón píldora [ Guía Pedagógica ] */}
            <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/25 dark:border-[#D4AF37]/30 rounded-2xl p-3 sm:p-4 shadow-sm shrink-0 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <RosaryIcon size={16} />
                  <span className="text-xs sm:text-sm font-serif font-bold text-[#78530D] dark:text-[#D4AF37] lining-nums tabular-nums">
                    {MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es} · {(rDict.mystery_of_5 || 'Mystery {current} of 5').replace('{current}', String(activeDecadeIndex + 1))}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGuideModal(true)}
                  className="px-3 py-1 rounded-full bg-[#78530D]/10 hover:bg-[#78530D]/20 dark:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/25 border border-[#78530D]/35 dark:border-[#D4AF37]/50 text-[#78530D] dark:text-[#D4AF37] text-xs font-serif font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <HelpCircle size={14} className="shrink-0" />
                  <span>{rezoTxt.pedagogicalGuide}</span>
                </button>
              </div>

              {/* 5 Barras Horizontales de Progreso (Misterios 1 al 5) */}
              <div className="grid grid-cols-5 gap-2" aria-label={rezoTxt.fiveMysteriesProgressAria}>
                {[0, 1, 2, 3, 4].map(mIdx => {
                  const isCompletedMystery = mIdx < activeDecadeIndex || isCompleted;
                  const isCurrentMystery = mIdx === activeDecadeIndex && !isCompleted;
                  const pct = isCompletedMystery ? 100 : isCurrentMystery ? Math.round((activeBeadInDecade / 10) * 100) : 0;
                  return (
                    <button
                      key={mIdx}
                      type="button"
                      onClick={() => {
                        const targetIdx = activeSequence.findIndex(s => s.decadeIndex === mIdx);
                        if (targetIdx !== -1) {
                          setSavedProgressBanner(null);
                          setBeadIndex(targetIdx);
                        }
                      }}
                      className="group flex flex-col gap-1 text-left cursor-pointer"
                      title={rezoTxt.goToMystery.replace('{n}', String(mIdx + 1))}
                    >
                      <div
                        role="progressbar"
                        aria-valuenow={Math.round(pct)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${rezoTxt.mysteryWord} ${mIdx + 1}`}
                        className="h-2.5 w-full rounded-full bg-black/10 dark:bg-[#27272A] overflow-hidden border border-[#78530D]/20 dark:border-white/10"
                      >
                        <div
                          className="h-full bg-[#78530D] dark:bg-[#D4AF37] transition-all duration-300 dark:shadow-[0_0_8px_#D4AF37]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className={`text-xs sm:text-sm font-mono lining-nums tabular-nums ${isCurrentMystery ? 'text-[#78530D] dark:text-[#D4AF37] font-bold' : 'text-[#3F3F46] dark:text-[#D4D4D8]'}`}>
                        {rezoTxt.mysteryWord} {mIdx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CENTRO: Tarjeta de Oración Limpia (sin recorte interno ni overflow-hidden) */}
            <div className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/30 dark:border-[#D4AF37]/35 rounded-3xl min-h-[230px] p-5 sm:p-7 shadow-xl flex flex-col justify-between gap-4">
              {/* Tarjeta de Grabado Sacro + Fruto del Misterio + Meditación */}
              {activeMystery && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-[#FDFBF7] dark:bg-[#27272A]/90 border border-[#78530D]/20 dark:border-[#D4AF37]/30">
                  {/* Grabado Sacro / Medallón Contemplativo del Misterio */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F3EFE6] dark:bg-gradient-to-br dark:from-[#D4AF37]/25 dark:via-[#27272A] dark:to-[#121214] border-2 border-[#78530D]/45 dark:border-[#D4AF37]/60 flex flex-col items-center justify-center shrink-0 dark:shadow-[0_0_20px_rgba(212,175,55,0.25)] text-[#78530D] dark:text-[#D4AF37]">
                    <RosaryIcon size={28} />
                    <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest mt-0.5 lining-nums tabular-nums">
                      M · {activeDecadeIndex + 1}
                    </span>
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                        {activeMystery.title}
                      </h2>
                      <span className="text-xs font-serif font-bold px-2.5 py-0.5 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/20 text-[#78530D] dark:text-[#D4AF37] border border-[#78530D]/30 dark:border-[#D4AF37]/40">
                        {ui(params.locale, 'mystery_fruit')}: {activeMystery.fruit}
                      </span>
                    </div>
                    {activeMeditation && (
                      <p className="text-base text-[#3F3F46] dark:text-[#D4D4D8] font-serif italic leading-relaxed">
                        {activeMeditation}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Intención dedicada si existe */}
              {activeIntention && (
                <div className="bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#D4AF37] px-4 py-2 rounded-xl text-sm font-serif flex items-center gap-2">
                  <Flame size={15} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
                  <span className="break-words">
                    {t('offered_for')} <strong>{activeIntention}</strong>
                  </span>
                </div>
              )}

              {/* Texto íntegro de la oración actual con flujo natural sin recorte */}
              <div className="space-y-2.5 py-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#D4AF37] uppercase tracking-wide break-words lining-nums tabular-nums">
                    {currentPrayer.isMysteryAnnouncement && prayerMode === 'rosary'
                      ? `${rezoTxt.mysteryWord} ${activeDecadeIndex + 1} / 5`
                      : (currentPrayer.shortName || currentPrayer.name)}
                  </h3>
                  <span className="text-xs sm:text-sm font-mono text-[#111113] dark:text-[#F4F4F5] bg-[#FDFBF7] dark:bg-[#27272A] px-2.5 py-1 rounded-full border border-[#78530D]/20 dark:border-white/15 shrink-0 lining-nums tabular-nums">
                    {(rDict.step_x_of_y || 'Step {current} / {total}').replace('{current}', String(beadIndex + 1)).replace('{total}', String(activeSequence.length))}
                  </span>
                </div>

                {!(currentPrayer.isMysteryAnnouncement && prayerMode === 'rosary') && (
                  <p className={`${fontClasses} font-serif text-[#111113] dark:text-[#F4F4F5] italic whitespace-pre-line select-text`}>
                    {currentPrayer.text}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* BASE INTERACTIVA FIJA: Cinta horizontal "Hilo de Luz" + Contador 1/10 + Audio Coral + Botón fijo [ Siguiente → ] */}
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/35 dark:border-[#D4AF37]/40 rounded-3xl p-3.5 sm:p-5 shadow-2xl shrink-0 space-y-3">
            {/* Encabezado del Hilo de Luz con contador 1 / 10 siempre visible */}
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-serif font-bold uppercase tracking-wider text-[#78530D] dark:text-[#D4AF37] truncate">
                {activeMystery ? activeMystery.title : headerTitle(prayerMode, modeLabels)}
              </span>
              <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#D4AF37] bg-[#FDFBF7] dark:bg-[#27272A] px-2.5 py-0.5 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30 lining-nums tabular-nums whitespace-nowrap shrink-0">
                {currentPrayer.beadInDecade
                  ? `${activeBeadInDecade} / 10`
                  : `${beadIndex + 1} / ${activeSequence.length}`}
              </span>
            </div>

            {/* Cinta horizontal "Hilo de Luz": 10 perlas esféricas realistas */}
            <div className="relative flex items-center justify-between px-1 sm:px-6 py-1" aria-label={rezoTxt.hiloDeLuzAria}>
              {/* Hilo dorado central */}
              <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#78530D]/20 via-[#78530D]/60 to-[#78530D]/20 dark:from-[#D4AF37]/20 dark:via-[#D4AF37]/70 dark:to-[#D4AF37]/20 pointer-events-none" />

              {Array.from({ length: 10 }, (_, idx) => {
                const pearlNum = idx + 1;
                const isPrayed = pearlNum < activeBeadInDecade;
                const isCurrent = pearlNum === activeBeadInDecade;
                const targetIdx = activeSequence.findIndex(s => s.decadeIndex === activeDecadeIndex && s.beadInDecade === pearlNum);

                return (
                  <button
                    key={pearlNum}
                    type="button"
                    onClick={() => {
                      triggerTactileFeedback(15);
                      if (targetIdx !== -1) {
                        setSavedProgressBanner(null);
                        setBeadIndex(targetIdx);
                      }
                    }}
                    className={`relative z-10 rounded-full transition-all duration-300 flex items-center justify-center font-mono text-xs sm:text-sm font-bold cursor-pointer lining-nums tabular-nums ${
                      isCurrent
                        ? 'w-7 h-7 sm:w-9 sm:h-9 text-[#121214] scale-110 shadow-[0_0_12px_#D4AF37] border-2 border-[#FDFBF7]'
                        : isPrayed
                        ? 'w-6 h-6 sm:w-7 sm:h-7 text-[#121214] shadow-[0_0_10px_#D4AF37] border border-[#FFFBEB]/80'
                        : 'w-6 h-6 sm:w-7 sm:h-7 text-[#D4D4D8] border border-white/20'
                    }`}
                    style={{
                      background:
                        isCurrent || isPrayed
                          ? 'radial-gradient(circle at 35% 30%, #FFFBEB 0%, #D4AF37 45%, #8A6B10 100%)'
                          : 'radial-gradient(circle at 35% 30%, #52525B 0%, #27272A 60%, #09090B 100%)',
                    }}
                    title={rezoTxt.beadOfTen.replace('{n}', String(pearlNum))}
                    aria-label={rezoTxt.beadOfTen.replace('{n}', String(pearlNum))}
                  >
                    {pearlNum}
                  </button>
                );
              })}
            </div>

            {/* Controles fijos: Audio Coral + Retroceder + Botón compacto [ Siguiente → ] */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={toggleAudio}
                className={`px-3 sm:px-4 py-3 rounded-2xl text-xs sm:text-sm font-serif font-bold border flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer shrink-0 whitespace-nowrap min-h-[46px] ${
                  audioOn
                    ? 'bg-[#78530D] text-[#FDFBF7] dark:bg-[#D4AF37] dark:text-[#121214] border-[#78530D] dark:border-[#D4AF37] shadow-sm'
                    : 'bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border-[#78530D]/35 dark:border-[#D4AF37]/40 hover:border-[#78530D] dark:hover:border-[#D4AF37]'
                }`}
                title={audioOn ? t('rosary_audio_pause') : t('rosary_audio_play')}
              >
                {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                <span>{audioOn ? rezoTxt.pauseAudio : rezoTxt.audioCoral}</span>
              </button>

              {beadIndex > 0 && (
                <button
                  type="button"
                  onClick={prevBead}
                  className="px-3 sm:px-4 py-3 rounded-2xl bg-[#FDFBF7] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323236] border border-[#78530D]/25 dark:border-white/10 text-[#111113] dark:text-[#F4F4F5] font-serif font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer shrink-0 min-h-[46px]"
                  title={t('prev_bead')}
                  aria-label={t('prev_bead')}
                >
                  <ArrowLeft size={16} />
                  <span className="hidden sm:inline">{t('prev_bead')}</span>
                </button>
              )}

              {beadIndex < activeSequence.length - 1 ? (
                <button
                  type="button"
                  onClick={nextBead}
                  className="flex-1 min-w-0 bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] px-4 sm:px-6 py-3 rounded-2xl font-serif font-bold uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-all shadow-md dark:shadow-[0_0_16px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 min-h-[46px] cursor-pointer whitespace-nowrap"
                >
                  <span>{rezoTxt.nextShort}</span>
                  <ArrowRight size={18} strokeWidth={2.5} className="shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsCompleted(true)}
                  className="flex-1 min-w-0 bg-[#78530D] hover:bg-[#8D620E] text-[#FDFBF7] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] px-4 sm:px-6 py-3 rounded-2xl font-serif font-bold uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-all shadow-md dark:shadow-[0_0_16px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 min-h-[46px] cursor-pointer whitespace-nowrap"
                >
                  <span className="truncate">{prayerMode === 'chaplet' ? t('finish_chaplet') : t('finish_rosary')}</span>
                  <CheckCircle2 size={18} className="shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Oración Completada */}
      {isCompleted && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 max-w-md md:max-w-lg w-full text-center flex flex-col items-center shadow-2xl relative">
            <div className="w-20 h-20 bg-[#78530D]/10 dark:bg-[#D4AF37]/15 rounded-full flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] mb-5 border border-[#78530D]/30 dark:border-[#D4AF37]/30">
              <RosaryIcon size={40} />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#78530D] dark:text-[#E5C158] font-bold mb-2">
              {prayerMode === 'chaplet' ? t('chaplet_completed_title') : t('completed_title')}
            </h2>

            <p className="text-[#4A463F] dark:text-[#D4D4D8] text-base sm:text-lg leading-relaxed mb-4 font-serif italic">
              {prayerMode === 'chaplet'
                ? rezoTxt.chapletQuote
                : rezoTxt.rosaryQuote}
            </p>

            {activeIntention && (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 p-3.5 rounded-2xl w-full mb-4 text-left">
                <span className="text-xs text-[#78530D] dark:text-[#E5C158] uppercase tracking-wider font-bold block mb-1">
                  {t('your_intention')}
                </span>
                <p className="text-[#111113] dark:text-[#F4F4F5] text-base italic">
                  &quot;{activeIntention}&quot;
                </p>
              </div>
            )}

            {/* Puente Inmediato: Invitación cálida de un solo toque para convertir la intención en Capilla Íntima / Círculo Privado */}
            <div className="w-full mb-6 p-4 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 flex flex-col gap-2.5 text-center shadow-sm animate-in fade-in duration-300">
              <p className="text-sm font-serif leading-relaxed text-[#78530D] dark:text-[#E5C158]">
                {ui(params.locale, 'post_lighting_circle_invite')}
              </p>
              <Link
                href={`/${params.locale}/intercesion?create=circle${activeIntention ? `&title=${encodeURIComponent(activeIntention)}` : ''}`}
                onClick={() => setNavigatingState(true)}
                className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-sm uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Flame size={16} className="text-[#111113] fill-[#111113]" />
                <span>{ui(params.locale, 'post_lighting_circle_btn')}</span>
              </Link>
            </div>

            <div className="flex flex-col gap-3 w-full">
              {novenaContext ? (
                <Link
                  href={`/${params.locale}/novena?step=prayer&from=rosary`}
                  onClick={() => setNavigatingState(true)}
                  className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <span className="lining-nums tabular-nums">{rDict.continue_novena_btn || "Continue to Novena Prayer"} ({novenaContext.day}/9)</span>
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <Link
                  href={`/${params.locale}`}
                  onClick={() => setNavigatingState(true)}
                  className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <ChevronLeft size={18} />
                  {t('back_to_altar')}
                </Link>
              )}

              <button
                onClick={reset}
                className="w-full bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold py-3 px-6 rounded-2xl text-sm uppercase tracking-wider transition-colors cursor-pointer"
              >
                {t('prayer_again')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PEDAGÓGICO: LOS 4 PASOS PARA APRENDER A ORAR EL SANTO ROSARIO */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-[150] flex flex-col justify-end md:justify-center md:items-center pointer-events-auto animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowGuideModal(false)} />

          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border-t md:border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-t-3xl md:rounded-2xl w-full max-w-xl md:mx-auto shadow-2xl flex flex-col max-h-[88vh] overflow-hidden animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-200">
            <div className="p-5 sm:p-6 border-b border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/60 dark:bg-[#18181B] flex items-start justify-between gap-3 w-full">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shrink-0">
                  <RosaryIcon size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#E5C158] leading-tight">
                    {guideData.title}
                  </h3>
                  <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] mt-0.5">
                    {guideData.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={rDict.close_guide || aDict.close_dialog || "Close"}
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 max-h-[60vh]">
              {guideData.steps.map(st => (
                <div
                  key={st.step}
                  className="p-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 shadow-xs flex gap-3.5 items-start"
                >
                  <div className="w-7 h-7 rounded-full bg-[#78530D] dark:bg-[#D4AF37] text-[#FDFBF7] dark:text-[#111113] font-bold font-serif text-sm flex items-center justify-center shrink-0 shadow-xs lining-nums tabular-nums">
                    {st.step}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <h4 className="font-serif font-bold text-base text-[#78530D] dark:text-[#E5C158]">
                      {st.title}
                    </h4>
                    <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-serif">
                      {st.desc}
                    </p>
                    <div className="pt-1 text-xs font-mono text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                      <Cross size={12} className="shrink-0" />
                      <span>{st.prayers}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/60 dark:bg-[#18181B]">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold font-serif py-3 px-4 rounded-xl text-sm uppercase tracking-wider text-center transition-all active:scale-98 shadow-sm cursor-pointer"
              >
                {guideData.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function headerTitle(mode: PrayerMode, labels: { rosary: string; chaplet: string }) {
  return mode === 'chaplet' ? labels.chaplet : labels.rosary;
}

function CrucifixG({ active, isPast }: { active: boolean; isPast: boolean }) {
  const crossColor = active ? '#1E1E22' : isPast ? '#1E1E22' : '#27272A';
  const strokeColor = active ? '#D4AF37' : isPast ? '#D4AF37' : '#71717A';
  const slitColor = active ? '#D4AF37' : isPast ? '#D4AF37' : '#71717A';
  return (
    <>
      {/* Madero vertical recto (Tadao Ando) */}
      <rect x="32" y="0" width="6" height="100" rx="1.5" fill={crossColor} stroke={strokeColor} strokeWidth="1.2" />
      {/* Madero horizontal recto */}
      <rect x="12" y="22" width="46" height="6" rx="1.5" fill={crossColor} stroke={strokeColor} strokeWidth="1.2" />
      {/* Hendidura de luz de Cristo */}
      <line x1="35" y1="4" x2="35" y2="96" stroke={slitColor} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="16" y1="25" x2="54" y2="25" stroke={slitColor} strokeWidth="1.2" strokeLinecap="round" />
      {active && (
        <circle cx="35" cy="25" r="16" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeOpacity="0.85" filter="url(#gold-glow)" />
      )}
    </>
  );
}

function MedalG({ active, isPast }: { active: boolean; isPast: boolean }) {
  const color = active ? '#D4AF37' : isPast ? '#D4AF37' : '#F4F4F5';
  const strokeColor = active ? '#D4AF37' : isPast ? '#D4AF37' : '#71717A';
  return (
    <>
      <circle cx="30" cy="5" r="3.5" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <circle cx="30" cy="65" r="3.5" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <ellipse cx="30" cy="35" rx="21" ry="25" fill="#27272A" stroke={strokeColor} strokeWidth="1.6" />
      <ellipse cx="30" cy="35" rx="19" ry="23" fill="#1C1C1E" stroke={color} strokeWidth="1.4" strokeDasharray={active ? 'none' : '2 2'} />
      {active && <circle cx="30" cy="28" r="10" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.85" filter="url(#gold-glow)" />}
      <path d="M24 45 C 24 35, 26 28, 30 28 C 34 28, 36 35, 36 45 Z" fill={color} fillOpacity="0.9" />
      <circle cx="30" cy="26" r="4" fill={color} fillOpacity="0.95" />
      <path d="M34 43 C 34 38, 35 34, 37 34 C 39 34, 40 38, 40 43 Z" fill={color} fillOpacity="0.85" />
      <circle cx="37" cy="32" r="2.5" fill={color} fillOpacity="0.95" />
    </>
  );
}
