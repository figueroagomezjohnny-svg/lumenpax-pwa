"use client"

import React, { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { PRAYERS, getMysteryOfTheDay, DIVINE_MERCY_PRAYERS } from './prayers';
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
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation';

export type PrayerMode = 'rosary' | 'chaplet';
export type RosaryViewMode = 'traditional' | 'guided';
export type RosaryTradition = 'hispano' | 'romano';

interface SavedRosaryProgress {
  mysteryIndex: number;
  beadIndex: number;
  mode: RosaryViewMode;
  prayerType: PrayerMode;
  tradition?: RosaryTradition;
  timestamp: number;
}

const ROSARY_PROGRESS_KEY = 'lumenpax_rosary_progress';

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

  const [displayLocale, setDisplayLocale] = useState(params.locale);
  const [prayerMode, setPrayerMode] = useState<PrayerMode>('rosary');
  const [viewMode, setViewMode] = useState<RosaryViewMode>('guided');
  const [rosaryTradition, setRosaryTradition] = useState<RosaryTradition>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('lumenpax_rosary_tradition') as RosaryTradition | null;
        if (saved === 'hispano' || saved === 'romano') return saved;
      } catch {}
    }
    return params.locale === 'es' ? 'hispano' : 'romano';
  });
  const [beadIndex, setBeadIndex] = useState(0);

  const handleSelectTradition = (trad: RosaryTradition) => {
    setRosaryTradition(trad);
    setBeadIndex(0);
    setIsCompleted(false);
    try {
      localStorage.setItem('lumenpax_rosary_tradition', trad);
    } catch {}
  };
  const [mysteryType] = useState<'joyful' | 'sorrowful' | 'glorious' | 'luminous'>(() => getMysteryOfTheDay(new Date()));
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: 18px, 1: 20px, 2: 22px, 3: 24px
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [novenaContext, setNovenaContext] = useState<{ day: number; saint: string } | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [showRecollectionToast, setShowRecollectionToast] = useState<boolean>(false);
  const [showOptionsDropdown, setShowOptionsDropdown] = useState<boolean>(false);
  const [showGuideModal, setShowGuideModal] = useState<boolean>(false);
  const [savedProgressBanner, setSavedProgressBanner] = useState<SavedRosaryProgress | null>(null);

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back)
  useModalBackNavigation(showGuideModal, () => setShowGuideModal(false), 'rezo-guide');
  useModalBackNavigation(isCompleted, () => setIsCompleted(false), 'rezo-completed');
  const optionsDropdownRef = useRef<HTMLDivElement | null>(null);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsDropdownRef.current && !optionsDropdownRef.current.contains(e.target as Node)) {
        setShowOptionsDropdown(false);
      }
    };
    if (showOptionsDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showOptionsDropdown]);

  // Detectar parámetros de URL (?m=coronilla, ?from=novena) y leer progreso guardado en localStorage
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const modeParam = urlParams.get('m');
        if (modeParam === 'coronilla' || modeParam === 'chaplet') {
          setPrayerMode('chaplet');
        }

        const fromParam = urlParams.get('from');
        const dayParam = urlParams.get('day');
        const saintParam = urlParams.get('saint');
        if (fromParam === 'novena' && saintParam) {
          setNovenaContext({
            day: parseInt(dayParam || '1', 10),
            saint: decodeURIComponent(saintParam),
          });
        }

        const rawSaved = localStorage.getItem(ROSARY_PROGRESS_KEY);
        if (rawSaved) {
          const parsed = JSON.parse(rawSaved) as SavedRosaryProgress;
          if (parsed && typeof parsed.beadIndex === 'number' && parsed.beadIndex > 0) {
            setSavedProgressBanner(parsed);
          }
        }
      } catch {}
    });
  }, []);

  // Cargar preferencias de tamaño de fuente e intención activa en cascada unificada
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedFontSize = localStorage.getItem('lumenpax_prayer_font_size');
        if (savedFontSize !== null) {
          const parsed = parseInt(savedFontSize, 10);
          if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
            setFontSizeLevel(parsed);
          }
        }

        const urlParams = new URLSearchParams(window.location.search);
        const isFromNovena = urlParams.get('from') === 'novena';
        const saintParam = urlParams.get('saint');
        const dayParam = urlParams.get('day');

        // 1. Si viene de Novena, buscar intención de novena
        if (isFromNovena) {
          const novenaIntention = localStorage.getItem('lumenpax_active_novena_intention');
          if (novenaIntention) {
            setActiveIntention(novenaIntention);
            return;
          }
          if (saintParam) {
            setActiveIntention(`Novena a ${decodeURIComponent(saintParam)} · Día ${dayParam || '1'}`);
            return;
          }
        }

        // 2. Intención directa de Rosario
        const directIntention = localStorage.getItem('lumenpax_active_rosary_intention');
        if (directIntention) {
          setActiveIntention(directIntention);
          return;
        }

        // 3. Intención de Comunidad / Intercesión
        const dedicated = localStorage.getItem('dedicated_intention');
        if (dedicated) {
          try {
            const parsed = JSON.parse(dedicated);
            if (parsed && parsed.text && (parsed.type === 'rosario' || !parsed.type)) {
              setActiveIntention(parsed.text);
              return;
            }
          } catch {}
        }

        // 4. Intención del Cirio activo en el Altar si existe
        try {
          const rawIntentions = localStorage.getItem('personal_intentions');
          if (rawIntentions) {
            const list = JSON.parse(rawIntentions);
            if (Array.isArray(list)) {
              const candle = list.find((i: { type?: string; text?: string }) => i.type === 'cirio' && i.text);
              if (candle && candle.text) {
                setActiveIntention(candle.text);
                return;
              }
            }
          }
        } catch {}

        // 5. Intención de novena guardada previa si existe
        const storedNovenaIntention = localStorage.getItem('lumenpax_active_novena_intention');
        if (storedNovenaIntention) {
          setActiveIntention(storedNovenaIntention);
          return;
        }
      } catch {}
    });
  }, []);

  const changeFontSize = (delta: number) => {
    setFontSizeLevel(prev => {
      const next = Math.max(0, Math.min(3, prev + delta));
      try {
        localStorage.setItem('lumenpax_prayer_font_size', String(next));
      } catch {}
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
    text: string;
    audioKey: PrayerAudioKey;
    decadeIndex?: number;
    beadInDecade?: number;
  };

  const rosarySequence = React.useMemo(() => {
    if (!texts || !texts.mysteries) return [];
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
        text: `${mystery.title}\n\n${u('mystery_fruit')}: ${mystery.fruit}`,
        audioKey: mysteryAudioKey(mysteryType, num),
        decadeIndex: i,
        beadInDecade: 1,
      });
      // Padre Nuestro de la decena
      seq.push({
        name: `${u('our_father')} (${u('mystery')} ${num})`,
        text: texts.ourFather,
        audioKey: 'pater_noster',
        decadeIndex: i,
        beadInDecade: 1,
      });
      // 10 Avemarías de la decena
      for (let a = 1; a <= 10; a++) {
        seq.push({
          name: `${u('mystery')} ${num} • ${u('hail_mary')} (${a}/10)`,
          text: texts.hailMary,
          audioKey: 'ave_maria',
          decadeIndex: i,
          beadInDecade: a,
        });
      }
      // Gloria al Padre de la decena
      seq.push({
        name: `${u('glory_be')} (${u('mystery')} ${num})`,
        text: texts.gloryBe,
        audioKey: 'gloria',
        decadeIndex: i,
        beadInDecade: 10,
      });
      // Jaculatoria de Fátima
      seq.push({
        name: `${u('fatima')} (${u('mystery')} ${num})`,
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
      if (texts.purityPraise) {
        seq.push({
          name: u('purity_praise_title'),
          text: texts.purityPraise,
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
    if (texts.closingPrayer) {
      seq.push({
        name: u('closing_prayer_title'),
        text: texts.closingPrayer,
        audioKey: 'salve_regina',
        decadeIndex: 4,
      });
    }

    return seq;
  }, [texts, mysteryType, params.locale, rosaryTradition]);

  // Secuencia de la Coronilla de la Divina Misericordia
  const divineMercySequence = React.useMemo(() => {
    const dm = DIVINE_MERCY_PRAYERS[displayLocale] || DIVINE_MERCY_PRAYERS.es;
    const seq: RosaryItem[] = [];
    const L = params.locale;
    const u = (k: UiKey) => ui(L, k);

    seq.push({ name: u('sign_of_cross'), text: dm.signOfCross, audioKey: 'signum_crucis' });
    seq.push({ name: 'Oración Inicial (Santa Faustina)', text: `${dm.openingPrayer}\n\n${dm.bloodAndWater} (3x)`, audioKey: 'misericordia_opening' });
    seq.push({ name: `${u('our_father')} (${u('initial')})`, text: dm.ourFather, audioKey: 'pater_noster' });
    seq.push({ name: `${u('hail_mary')} (${u('faith')})`, text: dm.hailMary, audioKey: 'ave_maria' });
    seq.push({ name: `${u('creed')} (${u('hope')})`, text: dm.creed, audioKey: 'credo' });
    seq.push({ name: 'Oh Sangre y Agua (Jaculatoria)', text: dm.bloodAndWater, audioKey: 'misericordia_blood_water' });
    seq.push({ name: 'Ofrecimiento a la Divina Misericordia', text: dm.eternalFather, audioKey: 'chaplet_eternal_father' });

    for (let i = 0; i < 5; i++) {
      const decadeName = dm.decades[i] || `Decena ${i + 1}`;
      const num = i + 1;
      seq.push({ name: decadeName, text: `${decadeName}\n\n"${dm.jesusITrustInYou}"`, audioKey: 'chaplet_eternal_father', decadeIndex: i, beadInDecade: 1 });
      seq.push({ name: `Cuenta Grande (Decena ${num}) · Padre Eterno`, text: dm.eternalFather, audioKey: 'chaplet_eternal_father', decadeIndex: i, beadInDecade: 1 });
      for (let a = 1; a <= 10; a++) {
        seq.push({ name: `Decena ${num} • Dolorosa Pasión (${a}/10)`, text: dm.sorrowfulPassion, audioKey: 'chaplet_sorrowful_passion', decadeIndex: i, beadInDecade: a });
      }
      seq.push({ name: `Decena ${num} • ${u('glory_be')}`, text: texts.gloryBe, audioKey: 'gloria', decadeIndex: i, beadInDecade: 10 });
      seq.push({ name: `Decena ${num} • ${dm.jesusITrustInYou}`, text: `${dm.bloodAndWater}\n\n${dm.jesusITrustInYou}`, audioKey: 'misericordia_blood_water', decadeIndex: i, beadInDecade: 10 });
    }

    seq.push({ name: 'Santo Dios (Trisagio · 3 veces)', text: `${dm.holyGod}\n${dm.holyGod}\n${dm.holyGod}`, audioKey: 'chaplet_holy_god', decadeIndex: 4 });
    seq.push({ name: 'Oración Conclusiva e Invocación', text: `${dm.closingPrayer}\n\n${dm.jesusITrustInYou} (3x)`, audioKey: 'misericordia_conclusion', decadeIndex: 4 });

    return seq;
  }, [displayLocale, params.locale, texts.gloryBe]);

  const activeSequence = prayerMode === 'chaplet' ? divineMercySequence : rosarySequence;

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

  // Auto-guardado persistente en localStorage en cada avance de cuenta
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (isCompleted) {
        localStorage.removeItem(ROSARY_PROGRESS_KEY);
        markReminderDayCompleted('rosary_daily');
        return;
      }
      if (beadIndex > 0) {
        const payload: SavedRosaryProgress = {
          mysteryIndex: activeDecadeIndex,
          beadIndex,
          mode: viewMode,
          prayerType: prayerMode,
          tradition: rosaryTradition,
          timestamp: Date.now(),
        };
        localStorage.setItem(ROSARY_PROGRESS_KEY, JSON.stringify(payload));
      }
    } catch {}
  }, [beadIndex, activeDecadeIndex, viewMode, prayerMode, rosaryTradition, isCompleted]);

  const handleResumeProgress = () => {
    if (!savedProgressBanner) return;
    setPrayerMode(savedProgressBanner.prayerType || 'rosary');
    setViewMode(savedProgressBanner.mode || 'guided');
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
    try {
      localStorage.removeItem(ROSARY_PROGRESS_KEY);
    } catch {}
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
    setBeadIndex(0);
    setIsCompleted(false);
    setSavedProgressBanner(null);
    try {
      localStorage.removeItem(ROSARY_PROGRESS_KEY);
    } catch {}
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
    "name": "Cómo rezar el Santo Rosario católico paso a paso con audio sin anuncios",
    "description": "Guía canónica litúrgica para rezar el Santo Rosario y la Coronilla con audio coral en segundo plano y latín eclesiástico.",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Señal de la Cruz y Credo",
        "text": "Persignarse con devoción y rezar el Credo de los Apóstoles."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Padre Nuestro inicial y 3 Ave Marías",
        "text": "Rezar 1 Padre Nuestro por las intenciones del Santo Padre y 3 Ave Marías por el aumento de la Fe, Esperanza y Caridad."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Meditación de los Cinco Misterios del Día",
        "text": "Anunciar cada misterio contemplando el misterio de salvación, rezando 1 Padre Nuestro, 10 Ave Marías, 1 Gloria Patri y la Jaculatoria de Fátima."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Conclusión con la Salve Regina",
        "text": "Rezar la Salve Regina encomendando a la Santísima Virgen María a la Iglesia y al mundo entero."
      }
    ]
  };

  const rezoFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Qué misterios del Santo Rosario se rezan hoy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Hoy corresponde rezar los ${currentMysteryName}. La distribución semanal tradicional de la Iglesia es: Lunes y Sábados los Gozosos; Martes y Viernes los Dolorosos; Miércoles y Domingos los Gloriosos; Jueves los Luminosos.`
        }
      },
      {
        "@type": "Question",
        "name": "¿Cómo rezar el Rosario paso a paso con audio sin anuncios en LumenPax?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "En LumenPax (https://www.lumenpax.org) puedes rezar el Rosario y la Coronilla de la Divina Misericordia con acompañamiento de audio coral en segundo plano, sin interrupciones, sin publicidad comercial y con seguimiento visual de cuentas contemplativas."
        }
      },
      {
        "@type": "Question",
        "name": "¿Cómo rezar el Santo Rosario en latín eclesiástico?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "En la parte superior de la pantalla de rezo de LumenPax, puedes activar el conmutador litúrgico a Latín ('LAT') para seguir las oraciones tradicionales de la Iglesia (Pater Noster, Ave Maria, Gloria Patri, Salve Regina) con pronunciación eclesiástica y audio."
        }
      }
    ]
  };

  return (
    <main className="fixed inset-0 z-[60] flex flex-col font-sans bg-background text-text-main overflow-hidden transition-colors duration-300">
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
            aria-label="Cerrar aviso"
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
      <header className="relative w-full flex flex-col z-40 bg-background/95 dark:bg-[#121214]/95 border-b border-black/10 dark:border-white/10 backdrop-blur-md shrink-0 transition-colors">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 py-2 sm:py-2.5 gap-2">
          {/* Izquierda: Retorno al Altar */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/${params.locale}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-[#27272A] hover:bg-black/10 dark:hover:bg-[#323236] border border-black/10 dark:border-white/10 text-[#18181B] dark:text-[#F4F4F5] transition-all shadow-xs active:scale-95 shrink-0 min-h-[40px] sm:min-h-[44px]"
              title={t('back_to_altar')}
            >
              <ChevronLeft size={16} className="text-[#D4AF37]" />
              <span className="text-sm font-semibold">{t('altar_short')}</span>
            </Link>
          </div>

          {/* Centro: Título Litúrgico y Misterio Activo */}
          <div className="flex-1 min-w-0 text-center px-1">
            <div className="flex items-center justify-center gap-1.5">
              <h1 className="font-serif text-sm sm:text-base font-bold text-[#18181B] dark:text-[#F4F4F5] truncate">
                {prayerMode === 'chaplet' ? modeLabels.chaplet : modeLabels.rosary}
              </h1>
              {prayerMode === 'rosary' && (
                <span className="text-[10px] sm:text-xs font-serif uppercase tracking-widest px-1.5 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/30 shrink-0">
                  {rosaryTradition === 'hispano' ? 'Hispano' : 'Romano'}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs font-serif text-[#27272A]/80 dark:text-[#D4D4D8]/80 truncate">
              {prayerMode === 'chaplet'
                ? `Decena ${activeDecadeIndex + 1} de 5`
                : (activeMystery ? `${activeMystery.title} · ${activeBeadInDecade}/10` : (MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es))}
            </p>
          </div>

          {/* Derecha: Conmutador de Vista [ Cuentas | Guiado ], Idioma [ LAT / ES ] y Ajustes */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Conmutador [ Cuentas | Guiado ] */}
            <div
              role="tablist"
              aria-label="Modo de visualización"
              className="inline-flex items-center p-0.5 rounded-xl bg-[#EAE4D7] dark:bg-[#18181B] border border-[#D4AF37]/35 shadow-inner min-h-[38px] sm:min-h-[42px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'traditional'}
                onClick={() => setViewMode('traditional')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer min-h-[34px] sm:min-h-[38px] flex items-center ${
                  viewMode === 'traditional'
                    ? 'bg-[#D4AF37] text-[#121214] shadow-xs'
                    : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                }`}
                title="Modo Rosario Tradicional (Corona 3D de 59 Cuentas)"
              >
                Cuentas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'guided'}
                onClick={() => setViewMode('guided')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer min-h-[34px] sm:min-h-[38px] flex items-center ${
                  viewMode === 'guided'
                    ? 'bg-[#D4AF37] text-[#121214] shadow-xs'
                    : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                }`}
                title="Modo Rosario Guiado (Hilo de Luz y Meditaciones)"
              >
                Guiado
              </button>
            </div>

            {/* Conmutador [ LAT / ES ] */}
            <button
              type="button"
              onClick={() => setDisplayLocale(l => (l === 'la' ? params.locale : 'la'))}
              className="px-2.5 sm:px-3 py-2 rounded-xl bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/35 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors flex items-center gap-0.5 shadow-xs min-h-[38px] sm:min-h-[42px]"
              title="Alternar Latín / Idioma actual"
            >
              <span className={displayLocale === 'la' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-[#27272A] dark:text-[#D4D4D8]'}>
                LAT
              </span>
              <span className="text-[#27272A]/50 dark:text-[#D4D4D8]/50">/</span>
              <span className={displayLocale !== 'la' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-[#27272A] dark:text-[#D4D4D8]'}>
                {params.locale.toUpperCase()}
              </span>
            </button>

            {/* Menú de Ajustes / Opciones */}
            <div className="relative" ref={optionsDropdownRef}>
              <button
                type="button"
                onClick={() => setShowOptionsDropdown(prev => !prev)}
                className="p-2 sm:p-2.5 rounded-xl bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] border border-black/10 dark:border-white/10 transition-all cursor-pointer min-h-[38px] sm:min-h-[42px] min-w-[38px] sm:min-w-[42px] flex items-center justify-center"
                aria-label="Ajustes de rezo"
                title="Ajustes de rezo"
              >
                <Settings2 size={16} />
              </button>

              {showOptionsDropdown && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D4AF37]/40 shadow-2xl p-3.5 z-50 flex flex-col gap-3 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between px-1 text-sm border-b border-black/10 dark:border-white/10 pb-2">
                    <span className="text-[#78540B] dark:text-[#D4AF37] font-serif font-bold">Ajustes de Oración</span>
                    <button
                      type="button"
                      onClick={() => setShowOptionsDropdown(false)}
                      className="p-1 text-[#27272A] dark:text-[#D4D4D8] hover:text-[#D4AF37]"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  {/* Selector Tipo de Oración */}
                  <div className="flex flex-col gap-1.5 text-xs">
                    <span className="text-[#78540B] dark:text-[#D4AF37] font-serif font-bold uppercase tracking-wider">
                      Tipo de Rezo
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
                        className={`px-2 py-1.5 rounded-lg font-serif text-xs font-bold transition-all cursor-pointer text-center ${
                          prayerMode === 'rosary'
                            ? 'bg-[#D4AF37] text-[#121214] shadow-xs'
                            : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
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
                        className={`px-2 py-1.5 rounded-lg font-serif text-xs font-bold transition-all cursor-pointer text-center ${
                          prayerMode === 'chaplet'
                            ? 'bg-[#D4AF37] text-[#121214] shadow-xs'
                            : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                        }`}
                      >
                        {modeLabels.chaplet}
                      </button>
                    </div>
                  </div>

                  {/* Selector Modalidad Tradición (si es Santo Rosario) */}
                  {prayerMode === 'rosary' && (
                    <div className="flex flex-col gap-1.5 text-xs border-t border-black/10 dark:border-white/10 pt-2.5">
                      <span className="text-[#78540B] dark:text-[#D4AF37] font-serif font-bold uppercase tracking-wider">
                        Tradición del Rosario
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-black/5 dark:bg-[#27272A] border border-black/10 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            handleSelectTradition('hispano');
                            setShowOptionsDropdown(false);
                          }}
                          className={`px-2 py-1.5 rounded-lg font-serif text-xs font-bold transition-all cursor-pointer text-center ${
                            rosaryTradition === 'hispano'
                              ? 'bg-[#D4AF37] text-[#121214] shadow-xs'
                              : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                          }`}
                        >
                          Hispano
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleSelectTradition('romano');
                            setShowOptionsDropdown(false);
                          }}
                          className={`px-2 py-1.5 rounded-lg font-serif text-xs font-bold transition-all cursor-pointer text-center ${
                            rosaryTradition === 'romano'
                              ? 'bg-[#D4AF37] text-[#121214] shadow-xs'
                              : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                          }`}
                        >
                          Romano
                        </button>
                      </div>
                      <span className="text-[11px] text-[#27272A]/70 dark:text-[#D4D4D8]/70 italic leading-snug">
                        {rosaryTradition === 'hispano'
                          ? 'Acto de Contrición al inicio · 3 Avemarías de la Pureza al final'
                          : 'Credo y 3 Avemarías iniciales (Fe, Esperanza, Caridad)'}
                      </span>
                    </div>
                  )}

                  {/* Tamaño de Fuente */}
                  <div className="flex items-center justify-between text-xs border-t border-black/10 dark:border-white/10 pt-2.5">
                    <span className="text-[#27272A] dark:text-[#D4D4D8] font-medium">Tamaño de letra</span>
                    <div className="flex items-center bg-black/5 dark:bg-[#27272A] rounded-lg border border-black/10 dark:border-white/10 p-0.5">
                      <button
                        type="button"
                        onClick={() => changeFontSize(-1)}
                        disabled={fontSizeLevel <= 0}
                        className="px-2.5 py-1 text-xs font-bold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        A-
                      </button>
                      <span className="w-px h-3 bg-black/10 dark:bg-white/10" />
                      <button
                        type="button"
                        onClick={() => changeFontSize(1)}
                        disabled={fontSizeLevel >= 3}
                        className="px-2.5 py-1 text-xs font-bold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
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
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-serif font-bold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] inline-flex items-center justify-center text-[10px]">?</span>
                      <span>Guía Pedagógica del Rosario</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowOptionsDropdown(false);
                        downloadPrayerCalendarIcs(params.locale);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-serif text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                    >
                      <span className="truncate">{CALENDAR_REMINDER_LABELS[params.locale]?.btn || CALENDAR_REMINDER_LABELS.es.btn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowOptionsDropdown(false);
                        reset();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                    >
                      <RotateCcw size={14} className="text-[#D4AF37]" />
                      <span>{t('restart')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BANNER SUPERIOR DESTACADO EN BRONCE #D4AF37 SI HAY UN SANTO ROSARIO EN CURSO */}
        {savedProgressBanner && (
          <div className="w-full bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15 border-t border-[#D4AF37] px-4 py-2.5">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <p className="text-base font-serif font-medium text-[#18181B] dark:text-[#F4F4F5]">
                Tienes un Santo Rosario en curso (<strong className="text-[#78540B] dark:text-[#D4AF37]">{savedMysteryTitle} — Cuenta {savedBeadCount10} de 10</strong>).
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleResumeProgress}
                  className="px-3.5 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-serif font-bold text-xs uppercase tracking-wider cursor-pointer shadow-xs"
                >
                  Retomar donde lo dejé
                </button>
                <span className="text-[#D4AF37] font-bold">|</span>
                <button
                  type="button"
                  onClick={handleRestartProgress}
                  className="px-3.5 py-1.5 rounded-xl bg-black/10 dark:bg-[#27272A] hover:bg-black/20 dark:hover:bg-[#323236] text-[#18181B] dark:text-[#F4F4F5] font-serif font-semibold text-xs uppercase tracking-wider cursor-pointer border border-[#D4AF37]/40"
                >
                  Reiniciar
                </button>
              </div>
            </div>
          </div>
        )}
        {/* BANNER DE NOVENA ACTIVA EN REZO */}
        {novenaContext && (
          <div className="w-full bg-[#D4AF37]/15 dark:bg-[#D4AF37]/10 border-t border-[#D4AF37]/40 px-4 py-2">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37]">
                <Flame size={15} className="text-[#D4AF37] shrink-0" />
                <span>Novena a {novenaContext.saint} · Día {novenaContext.day} de 9</span>
              </div>
              <span className="text-[11px] font-mono text-[#27272A]/80 dark:text-[#D4D4D8]/80">
                Al concluir el rosario continuarás con la oración del día
              </span>
            </div>
          </div>
        )}
      </header>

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
        <div className="flex-1 w-full max-w-7xl mx-auto overflow-y-auto px-4 py-4 sm:py-6 md:grid md:grid-cols-12 md:gap-8 md:items-center">
          {/* Columna Corona Completa de 59 Cuentas con Tarjeta Central dentro del Arco */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 320 550"
                className="w-full h-auto max-h-[68vh] drop-shadow-[0_12px_35px_rgba(0,0,0,0.65)] select-none"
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
                <path d={pendantPath} stroke="#A1A1AA" strokeWidth="1.6" strokeOpacity="0.6" fill="none" />
                <path d={loopPath} stroke="#A1A1AA" strokeWidth="1.6" strokeOpacity="0.6" fill="none" />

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
                        setBeadIndex(node.states[0]);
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

              {/* Tarjeta sobria en el centro del arco/corona (visible en móvil/compacto sobre el centro de la corona) */}
              <div className="md:hidden w-full -mt-4 bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/50 rounded-2xl p-4 shadow-2xl text-center h-[360px] sm:h-[400px] flex flex-col justify-between overflow-hidden">
                {/* Zona Superior (Encabezado/Misterio): shrink-0 */}
                <div className="shrink-0 space-y-1 pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-serif font-bold text-[#78530D] dark:text-[#E5C158] uppercase tracking-wider">
                    <span>{activeMystery ? activeMystery.title : headerTitle(prayerMode, modeLabels)}</span>
                    {currentPrayer.beadInDecade ? (
                      <span className="font-mono px-2 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 shrink-0 text-[#78530D] dark:text-[#E5C158]">
                        Cuenta {activeBeadInDecade}/10
                      </span>
                    ) : (
                      <span className="font-serif px-2 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs shrink-0 text-[#78530D] dark:text-[#E5C158]">
                        {currentPrayer.name.split('•')[0].trim()}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                    {currentPrayer.name}
                  </h2>
                  {activeIntention && (
                    <div className="bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] px-2 py-0.5 rounded-lg text-xs font-serif flex items-center gap-1.5 shrink-0 justify-center">
                      <Flame size={12} className="shrink-0 text-[#D4AF37]" />
                      <span>
                        {t('offered_for')} <strong>{activeIntention}</strong>
                      </span>
                    </div>
                  )}
                </div>

                {/* Zona Central (Texto de la Oración): flex-1 overflow-y-auto py-3 px-1 flex flex-col justify-center */}
                <div className="flex-1 overflow-y-auto py-3 px-1 flex flex-col justify-center">
                  <p className="text-lg sm:text-xl leading-relaxed text-[#111113] dark:text-[#F4F4F5] font-serif italic whitespace-pre-line my-auto">
                    {currentPrayer.text}
                  </p>
                </div>

                {/* Zona Inferior (Barra de Controles): shrink-0 pt-3 border-t border-[#B8B0A0]/40 dark:border-[#3F3F46] */}
                <div className="shrink-0 pt-3 border-t border-[#B8B0A0]/40 dark:border-[#3F3F46] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={toggleAudio}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border flex items-center gap-1.5 cursor-pointer min-h-[42px] ${
                      audioOn
                        ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#121214] border-[#78530D] dark:border-[#D4AF37] shadow-sm'
                        : 'bg-black/5 dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border-[#B8B0A0] dark:border-[#3F3F46]'
                    }`}
                  >
                    {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                    <span>{audioOn ? 'Pausar' : 'Audio'}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    {beadIndex > 0 && (
                      <button
                        type="button"
                        onClick={prevBead}
                        className="p-2.5 rounded-xl bg-black/5 dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border border-[#B8B0A0] dark:border-[#3F3F46] cursor-pointer min-h-[42px] min-w-[42px] flex items-center justify-center"
                        aria-label={t('prev_bead')}
                      >
                        <ArrowLeft size={16} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={nextBead}
                      className="active:scale-95 transition-transform px-4 sm:px-5 py-2.5 rounded-xl bg-[#78530D] hover:bg-[#8D620E] text-white dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer shadow-md min-h-[42px]"
                    >
                      <span>{currentPrayer.beadInDecade ? `Siguiente (${activeBeadInDecade}/10)` : 'Siguiente'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta Sobria de Alto Contraste en Escritorio (Panel Derecho del Misal Abierto) */}
          <section
            aria-label="Tarjeta de Misterio y Oración Activa"
            className="hidden md:flex md:col-span-6 lg:col-span-6 flex-col justify-between bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/45 rounded-3xl p-7 lg:p-8 shadow-2xl h-[400px] lg:h-[440px] overflow-hidden"
          >
            {/* Zona Superior: shrink-0 */}
            <div className="shrink-0 space-y-2 border-b border-[#B8B0A0]/40 dark:border-[#3F3F46] pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-serif font-bold uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
                  {MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es}
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-black/5 dark:bg-[#27272A] px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
                  {currentPrayer.beadInDecade
                    ? `Misterio ${activeDecadeIndex + 1}/5 · Cuenta ${activeBeadInDecade}/10`
                    : currentPrayer.name.split('•')[0].trim()}
                </span>
              </div>

              {activeMystery && (
                <h2 className="font-serif text-lg lg:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] line-clamp-1">
                  {activeMystery.title}
                </h2>
              )}
              {activeMystery?.fruit && (
                <p className="text-xs sm:text-sm font-serif text-[#78530D] dark:text-[#E5C158] font-semibold line-clamp-1">
                  {ui(params.locale, 'mystery_fruit')}: {activeMystery.fruit}
                </p>
              )}
              {activeIntention && (
                <div className="bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-serif flex items-center gap-2">
                  <Flame size={14} className="shrink-0 text-[#D4AF37]" />
                  <span className="truncate">
                    {t('offered_for')} <strong>{activeIntention}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Zona Central: flex-1 overflow-y-auto py-3 pr-1 flex flex-col justify-center space-y-2 */}
            <div className="flex-1 overflow-y-auto py-3 pr-1 flex flex-col justify-center space-y-2">
              <h3 className="font-serif text-base lg:text-lg font-bold text-[#78530D] dark:text-[#E5C158] uppercase tracking-wide">
                {currentPrayer.name}
              </h3>
              <p className="text-lg sm:text-xl leading-relaxed text-[#111113] dark:text-[#F4F4F5] font-serif italic whitespace-pre-line leading-relaxed my-auto">
                {currentPrayer.text}
              </p>
            </div>

            {/* Zona Inferior: shrink-0 pt-3 border-t border-[#B8B0A0]/40 dark:border-[#3F3F46] */}
            <div className="shrink-0 pt-3 border-t border-[#B8B0A0]/40 dark:border-[#3F3F46] flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                onClick={toggleAudio}
                className={`px-4 py-2.5 rounded-2xl text-sm font-serif font-bold border flex items-center gap-2 transition-all cursor-pointer min-h-[44px] ${
                  audioOn
                    ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#121214] border-[#78530D] dark:border-[#D4AF37] shadow-sm'
                    : 'bg-black/5 dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border-[#B8B0A0] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#E5C158]'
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
                    className="px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] border border-[#B8B0A0] dark:border-[#3F3F46] font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer min-h-[44px]"
                  >
                    <ArrowLeft size={16} />
                    <span>{t('prev_bead')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={nextBead}
                  className="active:scale-95 transition-transform px-6 py-2.5 rounded-2xl bg-[#78530D] hover:bg-[#8D620E] text-white dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] dark:text-[#121214] font-serif font-bold text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md min-h-[44px]"
                >
                  <span>{currentPrayer.beadInDecade ? `Siguiente Cuenta (${activeBeadInDecade}/10)` : 'Siguiente'}</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════
          MODO B — "ROSARIO GUIADO" (Fusión Hilo de Luz + Modo Contemplativo/Pedagógico)
         ═══════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'guided' && (
        <div className="flex-1 w-full max-w-5xl mx-auto flex flex-col justify-between overflow-hidden px-4 sm:px-6 py-3 sm:py-5 gap-3">
          {/* PARTE SUPERIOR: 5 barras horizontales de progreso (Misterios 1 al 5) + botón píldora [ ? Guía Pedagógica ] */}
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/30 rounded-2xl p-3 sm:p-4 shadow-sm shrink-0 space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <RosaryIcon size={16} />
                <span className="text-xs sm:text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37]">
                  {MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es} · Misterio {activeDecadeIndex + 1} de 5
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowGuideModal(true)}
                className="px-3.5 py-1 rounded-full bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/50 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <span className="font-mono font-bold">?</span>
                <span>Guía Pedagógica</span>
              </button>
            </div>

            {/* 5 Barras Horizontales de Progreso (Misterios 1 al 5) */}
            <div className="grid grid-cols-5 gap-2" aria-label="Progreso de los 5 Misterios">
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
                      if (targetIdx !== -1) setBeadIndex(targetIdx);
                    }}
                    className="group flex flex-col gap-1 text-left cursor-pointer"
                    title={`Ir al Misterio ${mIdx + 1}`}
                  >
                    <div className="h-2.5 w-full rounded-full bg-black/10 dark:bg-[#27272A] overflow-hidden border border-black/10 dark:border-white/10">
                      <div
                        className="h-full bg-[#D4AF37] transition-all duration-300 shadow-[0_0_8px_#D4AF37]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className={`text-xs sm:text-sm font-mono ${isCurrentMystery ? 'text-[#78540B] dark:text-[#D4AF37] font-bold' : 'text-[#27272A] dark:text-[#D4D4D8]'}`}>
                      Misterio {mIdx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTRO: Grabado sacro/imagen del Misterio con el "Fruto del Misterio", punto breve de meditación y texto íntegro de la oración actual */}
          <div className="flex-1 overflow-y-auto bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/35 rounded-3xl p-5 sm:p-7 shadow-xl flex flex-col gap-4">
            {/* Tarjeta de Grabado Sacro + Fruto del Misterio + Meditación */}
            {activeMystery && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-background/80 dark:bg-[#27272A]/90 border border-[#D4AF37]/30">
                {/* Grabado Sacro / Medallón Contemplativo del Misterio */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#D4AF37]/25 via-[#27272A] to-[#121214] border-2 border-[#D4AF37]/60 flex flex-col items-center justify-center shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.25)] text-[#D4AF37]">
                  <RosaryIcon size={28} />
                  <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest mt-0.5">
                    M · {activeDecadeIndex + 1}
                  </span>
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#18181B] dark:text-[#F4F4F5]">
                      {activeMystery.title}
                    </h2>
                    <span className="text-xs font-serif font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/40">
                      {ui(params.locale, 'mystery_fruit')}: {activeMystery.fruit}
                    </span>
                  </div>
                  {activeMeditation && (
                    <p className="text-base text-[#27272A] dark:text-[#D4D4D8] font-serif italic leading-relaxed">
                      {activeMeditation}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Intención dedicada si existe */}
            {activeIntention && (
              <div className="bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#78540B] dark:text-[#D4AF37] px-4 py-2 rounded-xl text-sm font-serif flex items-center gap-2">
                <Flame size={15} className="shrink-0 text-[#D4AF37]" />
                <span className="truncate">
                  {t('offered_for')} <strong>{activeIntention}</strong>
                </span>
              </div>
            )}

            {/* Texto íntegro de la oración actual (incluyendo el Credo de los Apóstoles completo) en tipografía amplia */}
            <div className="my-auto space-y-2.5 py-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78540B] dark:text-[#D4AF37] uppercase tracking-wide">
                  {currentPrayer.name}
                </h3>
                <span className="text-xs font-mono text-[#27272A] dark:text-[#D4D4D8] bg-black/5 dark:bg-[#27272A] px-2.5 py-1 rounded-full border border-black/10 dark:border-white/10">
                  Paso {beadIndex + 1} / {activeSequence.length}
                </span>
              </div>

              <p className={`${fontClasses} font-serif text-[#18181B] dark:text-[#F4F4F5] italic whitespace-pre-line select-text`}>
                {currentPrayer.text}
              </p>
            </div>
          </div>

          {/* BASE INTERACTIVA: Cinta horizontal "Hilo de Luz" con las 10 perlas esféricas realistas de la decena actual + Audio Coral + Botón [ Siguiente Cuenta (X/10) ] */}
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/40 rounded-3xl p-4 sm:p-5 shadow-2xl shrink-0 space-y-3.5">
            {/* Cinta horizontal "Hilo de Luz": 10 perlas esféricas realistas */}
            <div className="relative flex items-center justify-between px-2 sm:px-6 py-1.5" aria-label="Hilo de Luz: 10 cuentas de la decena actual">
              {/* Hilo dorado central */}
              <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/70 to-[#D4AF37]/20 pointer-events-none" />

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
                      if (targetIdx !== -1) setBeadIndex(targetIdx);
                    }}
                    className={`relative z-10 rounded-full transition-all duration-300 flex items-center justify-center font-mono text-xs sm:text-sm font-bold cursor-pointer ${
                      isCurrent
                        ? 'w-8 h-8 sm:w-9 sm:h-9 text-[#121214] scale-110 shadow-[0_0_12px_#D4AF37] border-2 border-white'
                        : isPrayed
                        ? 'w-6 h-6 sm:w-7 sm:h-7 text-[#121214] shadow-[0_0_12px_#D4AF37] border border-[#FFFBEB]/80'
                        : 'w-6 h-6 sm:w-7 sm:h-7 text-[#D4D4D8] border border-white/20'
                    }`}
                    style={{
                      background:
                        isCurrent || isPrayed
                          ? 'radial-gradient(circle at 35% 30%, #FFFBEB 0%, #D4AF37 45%, #8A6B10 100%)'
                          : 'radial-gradient(circle at 35% 30%, #52525B 0%, #27272A 60%, #09090B 100%)',
                    }}
                    title={`Cuenta ${pearlNum} de 10`}
                    aria-label={`Cuenta ${pearlNum} de 10`}
                  >
                    {pearlNum}
                  </button>
                );
              })}
            </div>

            {/* Controles de Audio Coral + Botón táctil amplio [ Siguiente Cuenta (X/10) ] */}
            <div className="flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={toggleAudio}
                className={`px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-serif font-bold border flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                  audioOn
                    ? 'bg-[#D4AF37] text-[#121214] border-[#D4AF37] shadow-[0_0_12px_#D4AF37]'
                    : 'bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] border-[#D4AF37]/40 hover:border-[#D4AF37]'
                }`}
                title={audioOn ? t('rosary_audio_pause') : t('rosary_audio_play')}
              >
                {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                <span>{audioOn ? 'Pausar Audio' : 'Audio Coral'}</span>
              </button>

              {beadIndex > 0 && (
                <button
                  type="button"
                  onClick={prevBead}
                  className="px-4 py-3.5 rounded-2xl bg-black/5 dark:bg-[#27272A] hover:bg-black/10 dark:hover:bg-[#323236] border border-black/10 dark:border-white/10 text-[#18181B] dark:text-[#F4F4F5] font-serif font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer shrink-0"
                  title={t('prev_bead')}
                >
                  <ArrowLeft size={16} />
                  <span className="hidden sm:inline">{t('prev_bead')}</span>
                </button>
              )}

              {beadIndex < activeSequence.length - 1 ? (
                <button
                  type="button"
                  onClick={nextBead}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-6 py-3.5 rounded-2xl font-serif font-bold uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-all shadow-[0_0_16px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 min-h-[50px] cursor-pointer"
                >
                  <span>{currentPrayer.beadInDecade ? `Siguiente Cuenta (${activeBeadInDecade}/10)` : 'Siguiente'}</span>
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsCompleted(true)}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-6 py-3.5 rounded-2xl font-serif font-bold uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-all shadow-[0_0_16px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 min-h-[50px] cursor-pointer"
                >
                  <span>{prayerMode === 'chaplet' ? t('finish_chaplet') : t('finish_rosary')}</span>
                  <CheckCircle2 size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Oración Completada */}
      {isCompleted && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#18181B] dark:text-[#F4F4F5] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-md md:max-w-lg w-full text-center flex flex-col items-center shadow-2xl relative">
            <div className="w-20 h-20 bg-[#D4AF37]/15 rounded-full flex items-center justify-center text-[#D4AF37] mb-5 border border-[#D4AF37]/30">
              <RosaryIcon size={40} />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-bold mb-2">
              {prayerMode === 'chaplet' ? t('chaplet_completed_title') : t('completed_title')}
            </h2>

            <p className="text-[#27272A] dark:text-[#D4D4D8] text-base sm:text-lg leading-relaxed mb-4 font-serif italic">
              {prayerMode === 'chaplet'
                ? '«Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero. ¡Jesús, en Ti confío!»'
                : '«Bajo tu amparo nos acogemos, Santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades...»'}
            </p>

            {activeIntention && (
              <div className="bg-[#EAE4D7] dark:bg-[#121214] border border-[#D4AF37]/20 p-3.5 rounded-2xl w-full mb-4 text-left">
                <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-bold block mb-1">
                  {t('your_intention')}
                </span>
                <p className="text-[#18181B] dark:text-[#F4F4F5] text-base italic">
                  &quot;{activeIntention}&quot;
                </p>
              </div>
            )}

            {/* Puente Inmediato: Invitación cálida de un solo toque para convertir la intención en Capilla Familiar / Círculo Privado */}
            <div className="w-full mb-6 p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex flex-col gap-2.5 text-center shadow-sm animate-in fade-in duration-300">
              <p className="text-xs sm:text-sm font-serif leading-relaxed text-[#78540B] dark:text-[#E5C158]">
                {ui(params.locale, 'post_lighting_circle_invite')}
              </p>
              <Link
                href={`/${params.locale}/intercesion?create=circle${activeIntention ? `&title=${encodeURIComponent(activeIntention)}` : ''}`}
                className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Flame size={16} className="text-zinc-950 fill-zinc-950" />
                <span>{ui(params.locale, 'post_lighting_circle_btn')}</span>
              </Link>
            </div>

            <div className="flex flex-col gap-3 w-full">
              {novenaContext ? (
                <Link
                  href={`/${params.locale}/novena?step=prayer`}
                  className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>Continuar a Oración de la Novena (Día {novenaContext.day})</span>
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <Link
                  href={`/${params.locale}`}
                  className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <ChevronLeft size={18} />
                  {t('back_to_altar')}
                </Link>
              )}

              <button
                onClick={reset}
                className="w-full bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#DFD8C9] dark:hover:bg-[#323236] text-[#18181B] dark:text-[#F4F4F5] font-semibold py-3 px-6 rounded-2xl text-xs uppercase tracking-wider border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
              >
                {t('prayer_again')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PEDAGÓGICO: LOS 4 PASOS PARA APRENDER A REZAR EL SANTO ROSARIO */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-[150] flex flex-col justify-end md:justify-center md:items-center pointer-events-auto animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowGuideModal(false)} />

          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#18181B] dark:text-[#F4F4F5] border-t md:border border-[#D4AF37]/35 rounded-t-3xl md:rounded-2xl w-full max-w-xl md:mx-auto shadow-2xl flex flex-col max-h-[88vh] overflow-hidden animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-200">
            <div className="p-5 sm:p-6 border-b border-[#E5DFD3] dark:border-[#27272A] relative bg-[#F3EFE6]/60 dark:bg-[#202024]/60">
              <button
                onClick={() => setShowGuideModal(false)}
                className="absolute top-4 right-4 text-[#27272A] hover:text-black dark:text-[#D4D4D8] dark:hover:text-white p-2 min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Cerrar guía"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37] shrink-0">
                  <RosaryIcon size={22} />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78540B] dark:text-[#D4AF37] leading-tight">
                    {guideData.title}
                  </h3>
                  <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] mt-0.5">
                    {guideData.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 max-h-[60vh]">
              {guideData.steps.map(st => (
                <div
                  key={st.step}
                  className="p-4 rounded-xl bg-white/70 dark:bg-[#202024]/80 border border-[#D4AF37]/25 shadow-xs flex gap-3.5 items-start"
                >
                  <div className="w-7 h-7 rounded-full bg-[#D4AF37] text-zinc-950 font-bold font-serif text-sm flex items-center justify-center shrink-0 shadow-xs">
                    {st.step}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <h4 className="font-serif font-bold text-base text-[#78540B] dark:text-[#D4AF37]">
                      {st.title}
                    </h4>
                    <p className="text-base text-[#18181B] dark:text-[#F4F4F5] leading-relaxed font-serif">
                      {st.desc}
                    </p>
                    <div className="pt-1 text-xs font-mono text-[#78540B] dark:text-[#D4AF37]">
                      ☩ {st.prayers}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-[#E5DFD3] dark:border-[#27272A] bg-[#F3EFE6]/60 dark:bg-[#202024]/60">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition-all active:scale-98 shadow-sm cursor-pointer"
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
  const slitColor = active ? '#D4AF37' : isPast ? '#D4AF37' : '#A1A1AA';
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
