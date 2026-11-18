"use client"
import { safeGetItem, safeSetItem, safeRemoveByPrefix } from '@/lib/safeStorage';
import { triggerTactileFeedback } from '@/lib/haptics';
import { LONG_PRESS_DURATION, bindCandleToIntention, getEmberState, isNovenaBoundIntention } from '@/lib/candleRitual';
import { getCandleRitualTexts } from '@/lib/candleRitualTexts';
import React, { useState, useEffect, useCallback, useTransition, useRef, useMemo } from 'react';
import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';
import ThemeToggle from '@/components/ThemeToggle';
import { useRouter } from 'next/navigation';
import { X, Flame, CalendarClock, ListTodo, Plus, Check, Shield, Crown, Info, User, Search, Pencil, MapPin, Sun, Moon, Bell, Loader2, ChevronDown, Copy, Settings, BookOpen, HelpCircle, Church, ArrowRight, Smartphone, Sparkles, Feather, Sprout } from 'lucide-react';
import { sanitizeText } from '@/lib/moderation';
import RosaryIcon from '@/components/RosaryIcon';
import { ui, type UiKey } from '@/lib/ui';
import { type DailyLiturgy } from '@/lib/liturgy';
import { getDailyGospel } from '@/lib/dailyGospels';
import ConfessionModal from '@/components/ConfessionModal';
import SanctuaryGuideModal from '@/components/SanctuaryGuideModal';
import { useModalBackNavigation, setNavigatingState } from '@/hooks/useModalBackNavigation';
import { useScrollLock } from '@/lib/scrollLock';
import { useScrollPreservation } from '@/hooks/useScrollPreservation';
import { countryDevotionMap, type SaintRecord, formatSaintTitle, applyPinnedSaintsOrder, fuzzySearchSaints, fuzzySearchStrings } from '@/lib/saints';
import { lightCandleAction } from '@/app/actions';
import { supabase } from '@/lib/supabase/client';
import { saveAltarCookie, type CachedAltar } from '@/lib/altarCookie';
import LiturgyModal from '@/components/LiturgyModal';
import LiturgicalImage from '@/components/LiturgicalImage';
import { CatholicScriptureBanner } from '@/components/CatholicScriptureBanner';
import SearchFeedbackBar from '@/components/SearchFeedbackBar';
import SearchHighlight from '@/components/SearchHighlight';
import { getCustodyTexts } from '@/lib/custody-i18n';
import { resolveDictionaryText, formatQuotedDevotionalText } from '@/lib/devotionalTextResolver';
import Onboarding from '@/components/Onboarding';
import DelayedInstallToast from '@/components/DelayedInstallToast';
import ToolsGuideModal from '@/components/ToolsGuideModal';
import DailyStatusModal from '@/components/DailyStatusModal';
import ReminderConsentModal from '@/components/ReminderConsentModal';
import RemindersManagerModal from '@/components/RemindersManagerModal';
import CapillaFamiliarModal from '@/components/CapillaFamiliarModal';
import { 
  getReminders, 
  calculateReminderProgress, 
  markReminderDayCompleted, 
  startPrayerRemindersTicker, 
  schedulePatronFeastReminders,
  REMINDERS_CHANGED_EVENT, 
  type PrayerReminder 
} from '@/lib/PrayerReminders';
import { 
  triggerSilentPreferencesBackup, 
  ALTAR_RESTORED_EVENT,
  ALTAR_DEVOTIONS_CHANGED_EVENT,
  saveActiveAltarDevotions 
} from '@/lib/altarSync';
import { useDevotionalState } from '@/hooks/useDevotionalState';
import {
  CANONICAL_NOVENA_SAINTS,
  DEVOTIONAL_STATE_EVENT,
  getLocalizedNovenaSaintName,
  sanitizeIntentionTitle,
  sanitizeNovenaTitle,
  getMysteryNumberFromStep,
  getMysterySetForDate,
  getDailyPrayerTurn,
  getNovenaDailyProgress,
  getPersonalIntentions,
  addPersonalIntention,
  readDevotionalState,
  type ActiveCandleState,
  type PersonalIntention,
} from '@/lib/devotionalState';
import {
  ActiveCandleVigilModal,
  ActiveNovenaConflictModal,
  ActiveRosaryResumeModal,
} from '@/components/AltarPillarModals';

const CONFESSION_BTN_LABELS: Record<string, string> = {
  es: "Preparación para la Confesión (Examen de Conciencia)",
  en: "Preparation for Confession (Examination of Conscience)",
  pt: "Preparação para a Confissão (Exame de Consciência)",
  it: "Preparazione alla Confessione (Esame di Coscienza)",
  fr: "Préparation à la Confession (Examen de Conscience)",
  pl: "Przygotowanie do Spowiedzi (Rachunek Sumienia)",
  de: "Beichtvorbereitung (Gewissenserforschung)",
  tl: "Paghahanda para sa Kumpisal (Pagsusuri ng Budhi)",
  ko: "고해성사 준비 (양심 성찰)",
  vi: "Chuẩn bị Xưng Tội (Xét Mình)",
  ml: "കുമ്പസാരത്തിനുള്ള ഒരുക്കം (മനസ്സാക്ഷി പരിശോധന)",
  id: "Persiapan Pengakuan Dosa (Pemeriksaan Batin)",
  sw: "Maandalizi ya Kitubio (Uchunguzi wa Dhamiri)",
  hr: "Priprava za Ispovijed (Ispit Savjesti)",
  ht: "Preparasyon pou Konfesyon (Egzamen Konsyans)",
};

const SANCTUARY_GUIDE_MENU_LABELS: Record<string, string> = {
  es: "Guía del Santuario",
  en: "Sanctuary Guide",
  pt: "Guia do Santuário",
  it: "Guida del Santuario",
  fr: "Guide du Sanctuaire",
  pl: "Przewodnik po Sanktuarium",
  de: "Heiligtum-Leitfaden",
  tl: "Gabay sa Santuwaryo",
  ko: "성소 안내",
  vi: "Hướng Dẫn Đền Thánh",
  ml: "സങ്കേത സഹായി",
  id: "Panduan Tempat Suci",
  sw: "Mwongozo wa Patakatifu",
  hr: "Vodič kroz Svetište",
  ht: "Gid Sanktyè a",
};

const SETTINGS_MODAL_TITLES: Record<string, string> = {
  es: "Ajustes del Altar",
  en: "Altar Settings",
  pt: "Ajustes do Altar",
  it: "Impostazioni dell'Altare",
  fr: "Paramètres de l'Autel",
  pl: "Ustawienia Ołtarza",
  de: "Altar-Einstellungen",
  tl: "Mga Setting ng Altar",
  ko: "제단 설정",
  vi: "Cài Đặt Bàn Thờ",
  ml: "അൾത്താര ക്രമീകരണങ്ങൾ",
  id: "Pengaturan Altar",
  sw: "Mipangilio ya Altare",
  hr: "Postavke Oltara",
  ht: "Paramèt Lotèl la",
};

const DEVOTIONAL_PANEL_TITLES: Record<string, string> = {
  es: "Devocionario & Vida Sacramental",
  en: "Devotional & Sacramental Life",
  pt: "Devocionário & Vida Sacramental",
  it: "Devozionario & Vita Sacramentale",
  fr: "Dévotionnaire & Vie Sacramentelle",
  pl: "Modlitewnik & Życie Sakramentalne",
  de: "Andachtsbuch & Sakramentales Leben",
  tl: "Aklat-Debosyon at Buhay Sakramental",
  ko: "기도서 및 성사 생활",
  vi: "Kinh Nguyện & Đời Sống Bí Tích",
  ml: "പ്രാർത്ഥനാഗ്രന്ഥവും കൂദാശാ ജീവിതവും",
  id: "Buku Devosi & Hidup Sakramental",
  sw: "Kitabu cha Sala na Maisha ya Sakramenti",
  hr: "Molitvenik i Sakramentalni Život",
  ht: "Devosyonè ak Lavi Sakramantèl",
};

const DAILY_PRAYER_BADGE_LABELS: Record<string, string> = {
  es: "Oración Diaria",
  en: "Daily Prayer",
  pt: "Oração Diária",
  it: "Preghiera Quotidiana",
  fr: "Prière Quotidienne",
  pl: "Codzienna Modlitwa",
  de: "Tägliches Gebet",
  tl: "Pang-araw-araw na Panalangin",
  ko: "매일 기도",
  vi: "Cầu Nguyện Hằng Ngày",
  ml: "ദൈനംദിന പ്രാർത്ഥന",
  id: "Doa Harian",
  sw: "Sala ya Kila Siku",
  hr: "Dnevna Molitva",
  ht: "Priyè Chak Jou",
};

const SACRED_HOUR_LABELS: Record<string, { angelus: string; mercy: string; mercyAction: string }> = {
  es: {
    angelus: "Hora del Ángelus — Pausa un instante para saludar a Nuestra Señora",
    mercy: "3:00 PM: Hora de la Divina Misericordia — Únete en oración",
    mercyAction: "Rezar Coronilla",
  },
  en: {
    angelus: "Angelus Hour — Pause for a moment to greet Our Lady",
    mercy: "3:00 PM: Divine Mercy Hour — Join in prayer",
    mercyAction: "Pray Chaplet",
  },
  pt: {
    angelus: "Hora do Ângelus — Pause um instante para saudar Nossa Senhora",
    mercy: "15h00: Hora da Divina Misericórdia — Una-se em oração",
    mercyAction: "Rezar Terço",
  },
  it: {
    angelus: "Ora dell'Angelus — Fermati un istante per salutare la Madonna",
    mercy: "Ore 15:00: Ora della Divina Misericordia — Unisciti in preghiera",
    mercyAction: "Recita Coroncina",
  },
  fr: {
    angelus: "Heure de l'Angélus — Marquez une pause pour saluer Notre-Dame",
    mercy: "15h00 : Heure de la Divine Miséricorde — Unissez-vous en prière",
    mercyAction: "Prier le Chapelet",
  },
  pl: {
    angelus: "Godzina Anioł Pański — Zatrzymaj się na chwilę, by pozdrowić Matkę Bożą",
    mercy: "15:00: Godzina Miłosierdzia Bożego — Dołącz do modlitwy",
    mercyAction: "Odmów Koronkę",
  },
  de: {
    angelus: "Angelus-Stunde — Innehalten, um die Muttergottes zu grüßen",
    mercy: "15:00 Uhr: Stunde der Barmherzigkeit — Schließen Sie sich im Gebet an",
    mercyAction: "Barmherzigkeitsrosenkranz",
  },
  tl: {
    angelus: "Oras ng Angelus — Huminto sandali upang batiin ang Mahal na Birhen",
    mercy: "3:00 PM: Oras ng Banal na Awa — Sumama sa panalangin",
    mercyAction: "Magdasal ng Koronilya",
  },
  ko: {
    angelus: "삼종기도 시간 — 잠시 멈추어 성모님께 인사드리세요",
    mercy: "오후 3:00: 하느님 자비의 시간 — 기도에 함께하세요",
    mercyAction: "자비의 묵주기도",
  },
  vi: {
    angelus: "Giờ Kinh Truyền Tin — Dừng lại đôi phút để kính chào Đức Mẹ",
    mercy: "15:00: Giờ Lòng Chúa Thương Xót — Hãy hiệp lời cầu nguyện",
    mercyAction: "Lần Chuỗi Thương Xót",
  },
  ml: {
    angelus: "കർത്താവിന്റെ മാലാഖയുടെ സമയം — പരിശുദ്ധ അമ്മയെ വന്ദിക്കാൻ ഒരു നിമിഷം",
    mercy: "3:00 PM: കരുണയുടെ സമയം — പ്രാർത്ഥനയിൽ പങ്കുചേരുക",
    mercyAction: "കരുണയുടെ ജപമാല",
  },
  id: {
    angelus: "Jam Malaikat Tuhan (Angelus) — Berhenti sejenak menyapa Bunda Maria",
    mercy: "15:00: Jam Kerahiman Ilahi — Mari bersatu dalam doa",
    mercyAction: "Doa Koronka",
  },
  sw: {
    angelus: "Saa ya Malaika wa Bwana — Tulia kidogo kumsalimu Mama Bikira Maria",
    mercy: "Saa 9:00 Alasiri: Saa ya Huruma ya Mungu — Ungana nasi katika sala",
    mercyAction: "Sali Taji ya Huruma",
  },
  hr: {
    angelus: "Sat Anđeo Gospodnji — Zastanite na trenutak i pozdravite Gospu",
    mercy: "15:00: Sat Božjeg Milosrđa — Pridružite se u molitvi",
    mercyAction: "Moli Krunicu Milosrđa",
  },
  ht: {
    angelus: "Lè Anjelis la — Kanpe yon ti moman pou salye Manman Mari",
    mercy: "3:00 PM: Lè Mizèrikòd Divin — Rantre nan lapriyè",
    mercyAction: "Priye Chaplè a",
  },
};

const POPULAR_PATRONS = [
  "San José",
  "San Padre Pío de Pietrelcina",
  "San José Gregorio Hernández",
  "Beato Carlo Acutis",
  "San Judas Tadeo",
  "San Miguel Arcángel",
  "San Benito Abad",
  "San Francisco de Asís",
  "San Antonio de Padua",
  "San Martín de Porres",
  "Santa Rosa de Lima",
  "San Chárbel Makhlouf",
  "San Juan Pablo II",
  "San Óscar Romero",
  "San Juan Bosco",
  "Santa Teresa de Lisieux",
  "Santa Faustina Kowalska",
  "Santa Teresa de Calcuta",
  "San Expedito"
];

const POPULAR_MARIAN = [
  "Nuestra Señora del Socorro",
  "Virgen de Guadalupe",
  "Divina Pastora",
  "Nuestra Señora de Coromoto",
  "Virgen de Chiquinquirá",
  "Virgen de la Caridad del Cobre",
  "Nuestra Señora de Aparecida",
  "Nuestra Señora de Fátima",
  "Nuestra Señora de Lourdes",
  "Nuestra Señora de Czestochowa",
  "Virgen del Carmen",
  "Virgen Desatanudos",
  "Virgen de Luján",
  "Virgen de la Medalla Milagrosa",
  "María Auxiliadora"
];

const EMBED_PARISH_LABELS: Record<string, { title: string; desc: string; copyBtn: string; copiedToast: string }> = {
  es: {
    title: 'Para Parroquias y Sitios Web: Integra el Altar del Día',
    desc: 'Incrusta en tu boletín, blog parroquial o sitio diocesano el Altar y Santoral del día en tiempo real (320x180 px):',
    copyBtn: 'Copiar código iframe',
    copiedToast: '✓ Código copiado al portapapeles',
  },
  en: {
    title: 'For Parishes and Websites: Embed Daily Altar',
    desc: 'Embed the real-time daily Altar and Feast on your parish bulletin, blog, or diocesan site (320x180 px):',
    copyBtn: 'Copy iframe code',
    copiedToast: '✓ Code copied to clipboard',
  },
  pt: {
    title: 'Para Paróquias e Sites: Integrar o Altar do Dia',
    desc: 'Incorpore no boletim, blog paroquial ou site diocesano o Altar e Santoral do dia em tempo real (320x180 px):',
    copyBtn: 'Copiar código iframe',
    copiedToast: '✓ Código copiado para a área de transferência',
  },
  it: {
    title: 'Per Parrocchie e Siti Web: Incorpora l\'Altare del Giorno',
    desc: 'Incorpora nel bollettino, blog parrocchiale o sito diocesano l\'Altare e Santo del giorno in tempo reale (320x180 px):',
    copyBtn: 'Copia codice iframe',
    copiedToast: '✓ Codice copiato negli appunti',
  },
  fr: {
    title: 'Pour Paroisses et Sites Web : Intégrer l\'Autel du Jour',
    desc: 'Intégrez dans votre bulletin, blog paroissial ou site diocésain l\'Autel et le Saint du jour en temps réel (320x180 px) :',
    copyBtn: 'Copier le code iframe',
    copiedToast: '✓ Code copié dans le presse-papiers',
  },
  pl: {
    title: 'Dla Parafii i Stron WWW: Osadź Ołtarz Dnia',
    desc: 'Umieść w biuletynie, na blogu parafialnym lub stronie diecezjalnej Ołtarz Dnia w czasie rzeczywistym (320x180 px):',
    copyBtn: 'Skopiuj kod iframe',
    copiedToast: '✓ Kod skopiowany do schowka',
  },
  de: {
    title: 'Für Pfarreien und Websites: Tagesaltar einbinden',
    desc: 'Binden Sie den Altar und die Tagesheiligen in Echtzeit in Ihren Pfarrbrief, Blog oder Ihre Website ein (320x180 px):',
    copyBtn: 'Iframe-Code kopieren',
    copiedToast: '✓ Code in die Zwischenablage kopiert',
  },
  tl: {
    title: 'Para sa mga Parokya at Website: Isama ang Altar ng Araw',
    desc: 'I-embed sa iyong bulletin, blog ng parokya o website ng diyosesis ang Altar at Kapistahan ng araw sa real-time (320x180 px):',
    copyBtn: 'Kopyahin ang iframe code',
    copiedToast: '✓ Naikopya ang code sa clipboard',
  },
  ko: {
    title: '본당 및 웹사이트용: 오늘의 제단 위젯 삽입',
    desc: '본당 주보, 블로그 또는 교구 웹사이트에 실시간 오늘의 제단과 축일표를 삽입하세요 (320x180 px):',
    copyBtn: 'iframe 코드 복사',
    copiedToast: '✓ 클립보드에 코드가 복사되었습니다',
  },
  vi: {
    title: 'Dành cho Giáo xứ & Trang web: Nhúng Bàn Thờ Trong Ngày',
    desc: 'Nhúng Bàn Thờ và Lịch Công Giáo theo thời gian thực vào bản tin giáo xứ, blog hoặc trang web giáo phận (320x180 px):',
    copyBtn: 'Sao chép mã iframe',
    copiedToast: '✓ Đã sao chép mã vào bộ nhớ tạm',
  },
  ml: {
    title: 'ഇടവകകൾക്കും വെബ്‌സൈറ്റുകൾക്കും: ഇന്നത്തെ അൾത്താര ഉൾപ്പെടുത്തുക',
    desc: 'നിങ്ങളുടെ ഇടവക ബുള്ളറ്റിനിലോ ബ്ലോഗിലോ രൂപതാ വെബ്സൈറ്റിലോ തത്സമയ ദൈനംദിന അൾത്താര ഉൾപ്പെടുത്തുക (320x180 px):',
    copyBtn: 'iframe കോഡ് പകർത്തുക',
    copiedToast: '✓ കോഡ് ക്ലിപ്പ്ബോർഡിലേക്ക് പകർത്തി',
  },
  id: {
    title: 'Untuk Paroki dan Situs Web: Sematkan Altar Harian',
    desc: 'Sematkan Altar dan Kalender Liturgi harian secara real-time di buletin paroki, blog, atau situs keuskupan Anda (320x180 px):',
    copyBtn: 'Salin kode iframe',
    copiedToast: '✓ Kode disalin ke papan klip',
  },
  sw: {
    title: 'Kwa Parokia na Tovuti: Pachika Altare ya Siku',
    desc: 'Pachika Altare na Sikukuu ya siku moja kwa moja kwenye jarida la parokia, blogu au tovuti ya jimbo (320x180 px):',
    copyBtn: 'Nakili msimbo wa iframe',
    copiedToast: '✓ Msimbo umenakiliwa',
  },
  hr: {
    title: 'Za Župe i Web-stranice: Ugradite Oltar Dana',
    desc: 'Ugradite dnevni Oltar i Kalendar svetaca u stvarnom vremenu u župni listić, blog ili biskupijsku stranicu (320x180 px):',
    copyBtn: 'Kopiraj iframe kod',
    copiedToast: '✓ Kod kopiran u međuspremnik',
  },
  ht: {
    title: 'Pou Pawas ak Sit Entènèt: Entegre Lotèl Jounen an',
    desc: 'Entegre Lotèl ak Sen jounen an an tan reyèl nan bilten pawas ou, blòg oswa sit dyosèz la (320x180 px):',
    copyBtn: 'Kopye kòd iframe lan',
    copiedToast: '✓ Kòd la kopye',
  },
};

function stripLeadingEmoji(text?: string): string {
  if (!text) return "";
  return text
    .replace(/^[\s\uFE0F\u200D\u2600-\u27BF\u{1F000}-\u{1FAFF}]+/gu, '')
    .trim();
}

function createTimestampId(): string {
  return Date.now().toString();
}

function getOrCreateUserToken(): string {
  let token = safeGetItem('lumenpax_user_token');
  if (!token) {
    token =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
    safeSetItem('lumenpax_user_token', token);
  }
  return token;
}

const PENDING_COMMITMENT_LABELS: Record<string, string> = {
  es: "Compromiso de oración pendiente para hoy",
  en: "Prayer commitment pending for today",
  pt: "Compromisso de oração pendente para hoje",
  it: "Impegno di preghiera in sospeso per oggi",
  fr: "Engagement de prière en attente pour aujourd'hui",
  pl: "Zobowiązanie modlitewne oczekujące na dziś",
  de: "Ausstehende Gebetsverpflichtung für heute",
  tl: "Nakabinbing pangako sa panalangin para sa araw na ito",
  ko: "오늘 완료해야 할 기도 지향",
  vi: "Cam kết cầu nguyện đang chờ hôm nay",
  ml: "ഇന്നത്തേക്ക് ബാക്കിയുള്ള പ്രാർത്ഥനാ പ്രതിബദ്ധത",
  id: "Komitmen doa tertunda untuk hari ini",
  sw: "Ahadi ya sala inayosubiri leo",
  hr: "Obveza molitve na čekanju za danas",
  ht: "Angajman lapriyè ki an atant pou jodi a",
};

const NOVENA_COMPLETED_TODAY_LABELS: Record<string, (nextDay: number) => string> = {
  es: (nextDay) => `✓ Oración de hoy completada • Vuelve mañana para el Día ${nextDay} de 9`,
  en: (nextDay) => `✓ Today's prayer completed • Come back tomorrow for Day ${nextDay} of 9`,
  pt: (nextDay) => `✓ Oração de hoje concluída • Volte amanhã para o Dia ${nextDay} de 9`,
  it: (nextDay) => `✓ Preghiera di oggi completata • Torna domani per il Giorno ${nextDay} di 9`,
  fr: (nextDay) => `✓ Prière d'aujourd'hui accomplie • Revenez demain pour le Jour ${nextDay} sur 9`,
  pl: (nextDay) => `✓ Dzisiejsza modlitwa ukończona • Wróć jutro na Dzień ${nextDay} z 9`,
  de: (nextDay) => `✓ Heutiges Gebet abgeschlossen • Komm morgen zurück für Tag ${nextDay} von 9`,
  tl: (nextDay) => `✓ Natapos na ang panalangin ngayon • Bumalik bukas para sa Araw ${nextDay} ng 9`,
  ko: (nextDay) => `✓ 오늘의 기도를 마쳤습니다 • 내일 9일 중 ${nextDay}일차를 이어가세요`,
  vi: (nextDay) => `✓ Đã hoàn thành lời cầu hôm nay • Quay lại vào ngày mai cho Ngày ${nextDay}/9`,
  ml: (nextDay) => `✓ ഇന്നത്തെ പ്രാർത്ഥന പൂർത്തിയായി • 9-ൽ ദിവസം ${nextDay}-നായി നാളെ മടങ്ങിവരൂ`,
  id: (nextDay) => `✓ Doa hari ini selesai • Kembali besok untuk Hari ${nextDay} dari 9`,
  sw: (nextDay) => `✓ Sala ya leo imekamilika • Rudi kesho kwa Siku ya ${nextDay} kati ya 9`,
  hr: (nextDay) => `✓ Današnja molitva dovršena • Vrati se sutra za Dan ${nextDay} od 9`,
  ht: (nextDay) => `✓ Lapriyè jodi a fini • Tounen demen pou Jou ${nextDay} sou 9`,
  la: (nextDay) => `✓ Oratio hodierna completa • Redi cras pro Die ${nextDay} ex 9`,
};

const LEARN_MORE_LABELS: Record<string, string> = {
  es: "Conocer ⓘ",
  en: "Learn ⓘ",
  pt: "Conhecer ⓘ",
  it: "Scopri ⓘ",
  fr: "Découvrir ⓘ",
  pl: "Dowiedz się ⓘ",
  de: "Erfahren ⓘ",
  tl: "Alamin ⓘ",
  ko: "알아보기 ⓘ",
  vi: "Tìm hiểu ⓘ",
  ml: "അറിയുക ⓘ",
  id: "Pelajari ⓘ",
  sw: "Fahamu ⓘ",
  hr: "Saznajte ⓘ",
  ht: "Aprann ⓘ",
};

const GOSPEL_OF_DAY_LABELS: Record<string, string> = {
  es: "Evangelio del Día",
  en: "Gospel of the Day",
  pt: "Evangelho do Dia",
  it: "Vangelo del Giorno",
  fr: "Évangile du Jour",
  pl: "Ewangelia Dnia",
  de: "Evangelium des Tages",
  tl: "Ebanghelyo ng Araw",
  ko: "오늘의 복음",
  vi: "Phúc Âm Hôm Nay",
  ml: "ഇന്നത്തെ സുവിശേഷം",
  id: "Injil Hari Ini",
  sw: "Injili ya Leo",
  hr: "Evanđelje Dana",
  ht: "Levanjil Jounen an",
};

const GLOBAL_CAUSES_I18N: Record<string, Array<{ id: string; cat: string; title: string }>> = {
  es: [
    { id: 'church', cat: 'church_mission', title: 'Por la Iglesia, los sacerdotes y obispos' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Por la paz en las naciones en guerra y el consuelo de las víctimas' },
    { id: 'human', cat: 'special', title: 'Por los damnificados de catástrofes naturales y emergencias humanitarias' },
  ],
  en: [
    { id: 'church', cat: 'church_mission', title: 'For the Church, priests, and bishops' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'For peace in nations at war and comfort for victims' },
    { id: 'human', cat: 'special', title: 'For victims of natural disasters and humanitarian crises' },
  ],
  pt: [
    { id: 'church', cat: 'church_mission', title: 'Pela Igreja, pelos sacerdotes e bispos' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Pela paz nas nações em guerra e conforto às vítimas' },
    { id: 'human', cat: 'special', title: 'Pelos atingidos por catástrofes naturais e emergências humanitárias' },
  ],
  it: [
    { id: 'church', cat: 'church_mission', title: 'Per la Chiesa, i sacerdoti e i vescovi' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Per la pace nelle nazioni in guerra e il conforto delle vittime' },
    { id: 'human', cat: 'special', title: 'Per le vittime di calamità naturali ed emergenze umanitarie' },
  ],
  fr: [
    { id: 'church', cat: 'church_mission', title: 'Pour l’Église, les prêtres et les évêques' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Pour la paix dans les nations en guerre et le réconfort des victimes' },
    { id: 'human', cat: 'special', title: 'Pour les sinistrés des catastrophes naturelles et urgences humanitaires' },
  ],
  pl: [
    { id: 'church', cat: 'church_mission', title: 'Za Kościół, kapłanów i biskupów' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'O pokój w narodach ogarniętych wojną i pocieszenie dla ofiar' },
    { id: 'human', cat: 'special', title: 'Za poszkodowanych w katastrofach naturalnych i kryzysach humanitarnych' },
  ],
  de: [
    { id: 'church', cat: 'church_mission', title: 'Für die Kirche, die Priester und Bischöfe' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Für den Frieden in kriegsführenden Nationen und den Trost der Opfer' },
    { id: 'human', cat: 'special', title: 'Für die Opfer von Naturkatastrophen und humanitären Notlagen' },
  ],
  tl: [
    { id: 'church', cat: 'church_mission', title: 'Para sa Simbahan, mga pari, at mga obispo' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Para sa kapayapaan sa mga bansang may digmaan at kaaliwan ng mga biktima' },
    { id: 'human', cat: 'special', title: 'Para sa mga nasalanta ng mga sakuna at kagipitang makatao' },
  ],
  ko: [
    { id: 'church', cat: 'church_mission', title: '교회와 사제, 주교들을 위하여' },
    { id: 'peace', cat: 'world_peace_wisdom', title: '전쟁 중인 나라들의 평화와 희생자들의 위로를 위하여' },
    { id: 'human', cat: 'special', title: '자연재해와 인도주의적 위기 피해자들을 위하여' },
  ],
  vi: [
    { id: 'church', cat: 'church_mission', title: 'Cầu cho Giáo Hội, các linh mục và giám mục' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Cầu cho hòa bình tại các quốc gia có chiến tranh và an ủi các nạn nhân' },
    { id: 'human', cat: 'special', title: 'Cầu cho các nạn nhân thiên tai và các tình huống khẩn cấp nhân đạo' },
  ],
  ml: [
    { id: 'church', cat: 'church_mission', title: 'സഭയ്ക്കും വൈദികർക്കും മെത്രാന്മാർക്കും വേണ്ടി' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'യുദ്ധക്കെടുതി അനുഭവിക്കുന്ന ജനതകളുടെ സമാധാനത്തിനും ഇരകളുടെ ആശ്വാസത്തിനും വേണ്ടി' },
    { id: 'human', cat: 'special', title: 'പ്രകൃതിദുരന്തങ്ങളിൽപ്പെട്ടവർക്കും മാനുഷിക അടിയന്തരാവസ്ഥകളിൽ അകപ്പെട്ടവർക്കും വേണ്ടി' },
  ],
  id: [
    { id: 'church', cat: 'church_mission', title: 'Bagi Gereja, para imam, dan uskup' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Bagi perdamaian di bangsa-bangsa yang berperang dan penghiburan bagi para korban' },
    { id: 'human', cat: 'special', title: 'Bagi korban bencana alam dan darurat kemanusiaan' },
  ],
  sw: [
    { id: 'church', cat: 'church_mission', title: 'Kwa ajili ya Kanisa, makasisi na maaskofu' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Kwa ajili ya amani katika mataifa yenye vita na faraja kwa waathirika' },
    { id: 'human', cat: 'special', title: 'Kwa ajili ya waathirika wa maafa ya asili na dharura za kibinadamu' },
  ],
  hr: [
    { id: 'church', cat: 'church_mission', title: 'Za Crkvu, svećenike i biskupe' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Za mir u zaraćenim narodima i utjehu žrtvama' },
    { id: 'human', cat: 'special', title: 'Za stradale u prirodnim katastrofama i humanitarnim krizama' },
  ],
  ht: [
    { id: 'church', cat: 'church_mission', title: 'Pou Legliz la, pè yo ak evèk yo' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Pou lapè nan nasyon ki nan lagè yo ak konsolasyon pou viktim yo' },
    { id: 'human', cat: 'special', title: 'Pou moun ki viktim katastwòf natirèl ak ijans imanitè' },
  ],
  la: [
    { id: 'church', cat: 'church_mission', title: 'Pro Ecclesia, sacerdotibus ac episcopis' },
    { id: 'peace', cat: 'world_peace_wisdom', title: 'Pro pace in nationibus bello afflictis et solacio victimarum' },
    { id: 'human', cat: 'special', title: 'Pro calamitatum naturalium et necessitatum humanitariarum victimis' },
  ],
};

const CONTINUE_WITH_INTENTION_LABELS: Record<string, string> = {
  es: "Continuar con esta intención →",
  en: "Continue with this intention →",
  pt: "Continuar com esta intenção →",
  it: "Continua con questa intenzione →",
  fr: "Continuer avec cette intention →",
  pl: "Kontynuuj z tą intencją →",
  de: "Mit diesem Anliegen fortfahren →",
  tl: "Magpatuloy sa kahilingang ito →",
  ko: "이 지향으로 계속하기 →",
  vi: "Tiếp tục với ý nguyện này →",
  ml: "ഈ നിയോഗവുമായി തുടരുക →",
  id: "Lanjutkan dengan intensi ini →",
  sw: "Endelea na nia hii →",
  hr: "Nastavi s ovom nakanom →",
  ht: "Kontinye ak entansyon sa a →",
  la: "Perge cum hac intentione →",
};

export default function AltarClient({ 
  dict, 
  locale, 
  country,
  liturgy,
  initialSaints = [],
  cachedAltar
}: { 
  dict: Record<string, Record<string, string>>, 
  locale: string, 
  country: string,
  liturgy?: DailyLiturgy,
  initialSaints?: SaintRecord[],
  cachedAltar?: CachedAltar | null
}) {
  const router = useRouter();
  const custodyTexts = getCustodyTexts(locale);
  const {
    activeCandle,
    activeRosary,
    activeNovena,
    startCandle,
    startRosary,
    startNovena,
    abandonNovena,
    clearRosary,
    refresh: refreshDevotionalState,
  } = useDevotionalState();
  const [dailyPrayerTurn, setDailyPrayerTurn] = useState<'manana' | 'noche'>('manana');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    queueMicrotask(() => setDailyPrayerTurn(getDailyPrayerTurn()));
    const interval = setInterval(() => {
      setDailyPrayerTurn(getDailyPrayerTurn());
    }, 60000);
    return () => clearInterval(interval);
  }, []);
  const [userName, setUserName] = useState(cachedAltar?.userName || "");
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(cachedAltar?.userName || "");
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [patronTitle, setPatronTitle] = useState(cachedAltar?.patronTitle || "San Padre Pío de Pietrelcina");
  const [patronImageUrl, setPatronImageUrl] = useState<string | null>(cachedAltar?.patronImageUrl || null);
  const [patronId, setPatronId] = useState<string | null>(cachedAltar?.patronId || null);

  const [marianTitle, setMarianTitle] = useState(cachedAltar?.marianTitle || "Nuestra Señora del Socorro");
  const [marianImageUrl, setMarianImageUrl] = useState<string | null>(cachedAltar?.marianImageUrl || null);
  const [marianId, setMarianId] = useState<string | null>(cachedAltar?.marianId || null);

  const safeSaints: SaintRecord[] = useMemo(() => {
    return (initialSaints || []).filter(
      (s: SaintRecord) => s.is_published !== false && s.curation_status !== 'pending_review' && s.curation_status !== 'needs_correction'
    );
  }, [initialSaints]);

  const matchSaint = useCallback((target: string, idHint?: string | null) => {
    if (!safeSaints || safeSaints.length === 0) return null;
    if (idHint) {
      const byId = safeSaints.find(s => s.id === idHint);
      if (byId) return byId;
    }
    const tNorm = (target || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    if (!tNorm) return null;

    // 1. Coincidencia exacta estricta normalizada por canonical_name o title
    const exact = safeSaints.find(s => {
      const titleNorm = s.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const canonNorm = s.canonical_name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      return titleNorm === tNorm || canonNorm === tNorm;
    });
    if (exact) return exact;

    // 2. Coincidencia sin prefijos litúrgicos ("San", "Santa", "Santo", "Beato", "Beata", "Nuestra Señora de", "Virgen de")
    const stripPrefix = (str: string) =>
      str
        .replace(/^(san|santa|santo|beato|beata)\s+/i, '')
        .replace(/^(nuestra señora de la|nuestra señora del|nuestra señora de|virgen de la|virgen del|virgen de)\s+/i, '')
        .trim();
    const tStripped = stripPrefix(tNorm);
    if (tStripped.length >= 4) {
      const prefixMatch = safeSaints.find(s => {
        const sCanon = stripPrefix(s.canonical_name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
        const sTitle = stripPrefix(s.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
        return sCanon === tStripped || sTitle === tStripped;
      });
      if (prefixMatch) return prefixMatch;
    }

    return null;
  }, [safeSaints]);

  const handleGoToFicha = (type: 'patron' | 'marian') => {
    const id = type === 'patron' ? patronId : marianId;
    const title = type === 'patron' ? patronTitle : marianTitle;

    if (id) {
      router.push(`/${locale}/santoral/${id}`);
      return;
    }

    const matched = matchSaint(title);
    if (matched?.id) {
      router.push(`/${locale}/santoral/${matched.id}`);
      return;
    }

    router.push(`/${locale}/santoral?q=${encodeURIComponent(title)}`);
  };

  const [saintPickerType, setSaintPickerType] = useState<'patron' | 'marian' | null>(null);
  const [customSaintText, setCustomSaintText] = useState("");
  const [saintSearchQuery, setSaintSearchQuery] = useState("");
  const [isSaintSearchPending, startSaintSearchTransition] = useTransition();

  const resetScrollToAltar = useCallback(() => {
    // Preservar la posición de scroll del usuario de forma natural, sin saltos forzados a la cabecera
  }, []);

  const handleCloseSaintPicker = useCallback(() => {
    setSaintPickerType(null);
    setCustomSaintText("");
    setSaintSearchQuery("");
    resetScrollToAltar();
  }, [resetScrollToAltar]);

  const t = (k: UiKey) => ui(locale, k);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [isCandleLit, setIsCandleLit] = useState(Boolean(cachedAltar?.isCandleLit));
  const [, setActiveCandlesCount] = useState<number>(0);
  const [personalIntentions, setPersonalIntentions] = useState<PersonalIntention[]>([]);
  const [showMissionaryNotice, setShowMissionaryNotice] = useState(false);

  // Bienvenida pastoral y comunión eclesial comunitaria
  const [parishWelcome, setParishWelcome] = useState<{ parish: string; priest?: string } | null>(null);
  const [linkedParish, setLinkedParish] = useState<string | null>(null);
  const [linkedPriest, setLinkedPriest] = useState<string | null>(null);

  // Ritual táctil de encendido del cirio (3.5s) y confesión
  const [candleHoldProgress, setCandleHoldProgress] = useState(0);
  const [isHoldingCandle, setIsHoldingCandle] = useState(false);
  const [confessionModalOpen, setConfessionModalOpen] = useState(false);
  const holdStartRef = useRef<number>(0);
  const holdAnimRef = useRef<number | null>(null);
  // Intención vinculada al Cirio (paso 1 del ritual) y estado de Brasa latente (Novena sin rezo hoy)
  const [candleLinked, setCandleLinked] = useState<{ id: string; text: string; category: string } | null>(null);
  const [candleEmber, setCandleEmber] = useState<{ day: number; saint: string } | null>(null);
  const rt = getCandleRitualTexts(locale);

  // Brasa latente: se recalcula al abrir, al volver a la app y al cambiar el día
  useEffect(() => {
    const refresh = () => setCandleEmber(getEmberState());
    const initialId = setTimeout(refresh, 0);
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('popstate', refresh);
    window.addEventListener('storage', refresh);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, refresh);
    const interval = setInterval(refresh, 60000);
    return () => {
      clearTimeout(initialId);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('popstate', refresh);
      window.removeEventListener('storage', refresh);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, refresh);
    };
  }, [activeNovena, activeCandle]);

  useEffect(() => {
    queueMicrotask(() => setIsCandleLit(Boolean(activeCandle)));
  }, [activeCandle]);

  
  // Modales
  const [intentionsSheetOpen, setIntentionsSheetOpen] = useState(false);
  const [altarSheetTab, setAltarSheetTab] = useState<'existing' | 'new'>('existing');
  const [altarGroupTab, setAltarGroupTab] = useState<'global' | 'personal' | 'circles'>('global');
  const [altarCircles, setAltarCircles] = useState<Array<{ id: string; title: string; category_key: string }>>([]);
  const [pendingAction, setPendingAction] = useState<string>('cirio');
  const [selectedNovenaSaint, setSelectedNovenaSaint] = useState<string>(CANONICAL_NOVENA_SAINTS[0].id);
  const [selectedNovenaMode, setSelectedNovenaMode] = useState<'prayer_only' | 'rosary_plus_novena'>('prayer_only');
  const [newCat, setNewCat] = useState('health');
  const [newText, setNewText] = useState("");
  const [selectedIntentionId, setSelectedIntentionId] = useState<string | null>(null);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);

  const [personalIntentionsSheetOpen, setPersonalIntentionsSheetOpen] = useState(false);
  const [missionOpen, setMissionOpen] = useState(false);
  const [embedAccordionOpen, setEmbedAccordionOpen] = useState(false);
  const [embedCopied, setEmbedCopied] = useState(false);
  const [liturgyModalOpen, setLiturgyModalOpen] = useState(false);
  const [dailyStatusModalOpen, setDailyStatusModalOpen] = useState(false);
  const [toolsGuideModalOpen, setToolsGuideModalOpen] = useState(false);
  const [calendarConfirmation, setCalendarConfirmation] = useState<{
    isOpen: boolean;
    type: 'cirio' | 'novena';
    title: string;
    description: string;
  } | null>(null);
  // Estados de Recordatorios y Notificaciones de Oración
  const [remindersModalOpen, setRemindersModalOpen] = useState(false);
  const [settingsMenuOpen, setSettingsMenuOpen] = useState(false);
  const [sanctuaryGuideOpen, setSanctuaryGuideOpen] = useState(false);
  const [capillaModalOpen, setCapillaModalOpen] = useState(false);
  const [vigilModalOpen, setVigilModalOpen] = useState(false);
  const [fallbackCandleForModal, setFallbackCandleForModal] = useState<ActiveCandleState | null>(null);
  const [novenaConflictModalOpen, setNovenaConflictModalOpen] = useState(false);
  const [rosaryResumeModalOpen, setRosaryResumeModalOpen] = useState(false);
  const [pendingCapillaCreation, setPendingCapillaCreation] = useState(false);
  const [sacredHour, setSacredHour] = useState<'angelus' | 'mercy' | null>(null);
  const [sacredHourDismissed, setSacredHourDismissed] = useState<string | null>(null);

  // Blindaje de Historial PWA para modales efímeros sin parámetro URL
  // (Los 11 modales principales y ?picker=patron|marian se sincronizan directamente vía searchParams + popstate sin doble pushState)
  useModalBackNavigation(novenaConflictModalOpen, () => {
    setNovenaConflictModalOpen(false);
  }, 'altar-novena-conflict-modal');
  useModalBackNavigation(rosaryResumeModalOpen, () => {
    setRosaryResumeModalOpen(false);
  }, 'altar-rosary-resume-modal');
  useModalBackNavigation(Boolean(calendarConfirmation?.isOpen), () => {
    setCalendarConfirmation(null);
  }, 'altar-calendar-confirmation');
  useModalBackNavigation(settingsMenuOpen, () => {
    setSettingsMenuOpen(false);
  }, 'altar-settings-menu');

  const isAnyAltarOverlayOpen = Boolean(
    confessionModalOpen ||
      liturgyModalOpen ||
      remindersModalOpen ||
      capillaModalOpen ||
      dailyStatusModalOpen ||
      toolsGuideModalOpen ||
      sanctuaryGuideOpen ||
      intentionsSheetOpen ||
      personalIntentionsSheetOpen ||
      missionOpen ||
      vigilModalOpen ||
      saintPickerType ||
      novenaConflictModalOpen ||
      rosaryResumeModalOpen ||
      calendarConfirmation?.isOpen ||
      settingsMenuOpen ||
      showMissionaryNotice
  );
  useScrollLock(isAnyAltarOverlayOpen);
  const { restoreScroll } = useScrollPreservation({
    isOverlayOpen: isAnyAltarOverlayOpen,
  });

  // Limpieza defensiva en Safari iOS (edge swipe back / bfcache pageshow) para evitar bloqueo de scroll residual
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const handleBfcacheOrSwipeResume = (e?: PageTransitionEvent | PopStateEvent) => {
      const params = new URLSearchParams(window.location.search);
      const hasUrlOverlay = Boolean(params.get('modal') || params.get('picker'));
      const isPersistedRestore = Boolean(e && 'persisted' in e && e.persisted);
      if (isPersistedRestore || (!hasUrlOverlay && !isAnyAltarOverlayOpen)) {
        if (document.body.style.overflow === 'hidden' || document.body.style.position === 'fixed') {
          const topVal = parseInt(document.body.style.top || '0', 10);
          document.body.style.overflow = '';
          document.body.style.position = '';
          document.body.style.top = '';
          document.body.style.left = '';
          document.body.style.right = '';
          document.body.style.width = '';
          if (!Number.isNaN(topVal) && topVal < 0) {
            window.scrollTo({ top: Math.abs(topVal), behavior: 'instant' as ScrollBehavior });
          }
        }
      }
    };
    window.addEventListener('pageshow', handleBfcacheOrSwipeResume);
    window.addEventListener('popstate', handleBfcacheOrSwipeResume);
    return () => {
      window.removeEventListener('pageshow', handleBfcacheOrSwipeResume);
      window.removeEventListener('popstate', handleBfcacheOrSwipeResume);
    };
  }, [isAnyAltarOverlayOpen]);

  const hasHydratedAltarUrlRef = useRef(false);
  const isApplyingAltarPopstateRef = useRef(false);
  const pushedAltarModalRef = useRef<string | null>(null);
  const pendingAltarUrlSyncRef = useRef<{
    modal: string | null;
    picker: 'patron' | 'marian' | null;
  } | null>(null);
  const prevAltarUrlStateRef = useRef<{
    modal: string | null;
    picker: 'patron' | 'marian' | null;
    sheetTab: 'existing' | 'new';
    group: 'global' | 'personal' | 'circles';
  }>({
    modal: null,
    picker: null,
    sheetTab: 'existing',
    group: 'global',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);

    // Redirección continua desde ?devocionario=morning|evening|manana|noche a /[locale]/devocionario?turno=...
    const devParam = params.get('devocionario')?.toLowerCase().trim();
    if (devParam === 'morning' || devParam === 'evening' || devParam === 'manana' || devParam === 'noche') {
      const targetTurno = devParam === 'evening' ? 'noche' : devParam;
      setNavigatingState(true);
      router.replace(`/${locale}/devocionario?turno=${encodeURIComponent(targetTurno)}`, { scroll: false });
      return;
    }

    const VALID_MODALS = new Set([
      'confesion',
      'liturgia',
      'recordatorios',
      'capilla',
      'estado',
      'herramientas',
      'guia',
      'intenciones',
      'peticiones',
      'mision',
      'vigilia',
    ]);

    const applyAltarUrlParams = (urlParams: URLSearchParams) => {
      const rawModal = urlParams.get('modal');
      const modal = rawModal && VALID_MODALS.has(rawModal) ? rawModal : null;
      const picker = urlParams.get('picker');
      const sheetTab = urlParams.get('sheetTab');
      const group = urlParams.get('group');

      const resolvedPicker = picker === 'patron' || picker === 'marian' ? picker : null;
      const resolvedSheetTab = sheetTab === 'new' ? 'new' : 'existing';
      const resolvedGroup = group === 'personal' || group === 'circles' ? group : 'global';

      pendingAltarUrlSyncRef.current = {
        modal,
        picker: resolvedPicker,
      };

      setConfessionModalOpen(modal === 'confesion');
      setLiturgyModalOpen(modal === 'liturgia');
      setRemindersModalOpen(modal === 'recordatorios');
      setCapillaModalOpen(modal === 'capilla');
      setDailyStatusModalOpen(modal === 'estado');
      setToolsGuideModalOpen(modal === 'herramientas');
      setSanctuaryGuideOpen(modal === 'guia');
      setIntentionsSheetOpen(modal === 'intenciones');
      setPersonalIntentionsSheetOpen(modal === 'peticiones');
      setMissionOpen(modal === 'mision');
      setVigilModalOpen(modal === 'vigilia');
      setSaintPickerType(resolvedPicker);

      if (modal === 'intenciones') {
        if (sheetTab === 'existing' || sheetTab === 'new') {
          setAltarSheetTab(resolvedSheetTab);
        }
        if (group === 'global' || group === 'personal' || group === 'circles') {
          setAltarGroupTab(resolvedGroup);
        }
      }

      prevAltarUrlStateRef.current = {
        modal,
        picker: resolvedPicker,
        sheetTab: resolvedSheetTab,
        group: resolvedGroup,
      };
    };

    queueMicrotask(() => {
      applyAltarUrlParams(new URLSearchParams(window.location.search));
      hasHydratedAltarUrlRef.current = true;
    });

    const handlePopState = () => {
      isApplyingAltarPopstateRef.current = true;
      const nextParams = new URLSearchParams(window.location.search);
      if (!nextParams.get('modal') && !nextParams.get('picker')) {
        pushedAltarModalRef.current = null;
      }
      applyAltarUrlParams(nextParams);
      queueMicrotask(() => {
        isApplyingAltarPopstateRef.current = false;
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [locale, router]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!hasHydratedAltarUrlRef.current || isApplyingAltarPopstateRef.current || window.__lumenpax_navigating) {
      return;
    }

    const activeModal: string | null = confessionModalOpen
      ? 'confesion'
      : liturgyModalOpen
      ? 'liturgia'
      : remindersModalOpen
      ? 'recordatorios'
      : capillaModalOpen
      ? 'capilla'
      : dailyStatusModalOpen
      ? 'estado'
      : toolsGuideModalOpen
      ? 'herramientas'
      : sanctuaryGuideOpen
      ? 'guia'
      : intentionsSheetOpen
      ? 'intenciones'
      : personalIntentionsSheetOpen
      ? 'peticiones'
      : missionOpen
      ? 'mision'
      : vigilModalOpen
      ? 'vigilia'
      : null;

    const activePicker: 'patron' | 'marian' | null = saintPickerType;

    if (pendingAltarUrlSyncRef.current !== null) {
      if (
        activeModal === pendingAltarUrlSyncRef.current.modal &&
        activePicker === pendingAltarUrlSyncRef.current.picker
      ) {
        pendingAltarUrlSyncRef.current = null;
        prevAltarUrlStateRef.current = {
          modal: activeModal,
          picker: activePicker,
          sheetTab: altarSheetTab,
          group: altarGroupTab,
        };
      }
      return;
    }

    const prev = prevAltarUrlStateRef.current;

    const modalChanged = activeModal !== prev.modal || activePicker !== prev.picker;
    const subTabChanged =
      activeModal === 'intenciones' &&
      (altarSheetTab !== prev.sheetTab || altarGroupTab !== prev.group);

    if (!modalChanged && !subTabChanged) return;

    const url = new URL(window.location.href);
    if (activeModal) url.searchParams.set('modal', activeModal);
    else url.searchParams.delete('modal');

    if (activePicker) url.searchParams.set('picker', activePicker);
    else url.searchParams.delete('picker');

    if (activeModal === 'intenciones') {
      url.searchParams.set('sheetTab', altarSheetTab);
      url.searchParams.set('group', altarGroupTab);
    } else {
      url.searchParams.delete('sheetTab');
      url.searchParams.delete('group');
    }

    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const wasOpen = prev.modal !== null || prev.picker !== null;
    const isNowOpen = activeModal !== null || activePicker !== null;
    const currentKey = activeModal || activePicker;

    prevAltarUrlStateRef.current = {
      modal: activeModal,
      picker: activePicker,
      sheetTab: altarSheetTab,
      group: altarGroupTab,
    };

    if (modalChanged && isNowOpen && (!wasOpen || activeModal !== prev.modal || activePicker !== prev.picker)) {
      pushedAltarModalRef.current = currentKey;
      window.history.pushState(
        { ...(window.history.state || {}), lumenpaxAltarModal: currentKey },
        '',
        nextUrl
      );
    } else if (modalChanged && !isNowOpen && wasOpen) {
      const prevKey = prev.modal || prev.picker;
      if (
        pushedAltarModalRef.current &&
        pushedAltarModalRef.current === prevKey &&
        window.history.state?.lumenpaxAltarModal === prevKey &&
        !window.__lumenpax_navigating
      ) {
        pushedAltarModalRef.current = null;
        window.history.back();
        restoreScroll();
      } else {
        pushedAltarModalRef.current = null;
        window.history.replaceState(window.history.state, '', nextUrl);
        restoreScroll();
      }
    } else {
      window.history.replaceState(window.history.state, '', nextUrl);
    }
  }, [
    confessionModalOpen,
    liturgyModalOpen,
    remindersModalOpen,
    capillaModalOpen,
    dailyStatusModalOpen,
    toolsGuideModalOpen,
    sanctuaryGuideOpen,
    intentionsSheetOpen,
    personalIntentionsSheetOpen,
    missionOpen,
    vigilModalOpen,
    saintPickerType,
    altarSheetTab,
    altarGroupTab,
    restoreScroll,
  ]);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();

      // 12:00-12:15 o 18:00-18:15 (Ángelus)
      if ((h === 12 || h === 18) && m <= 15) {
        const key = `angelus-${h}-${now.toDateString()}`;
        if (sacredHourDismissed !== key) {
          setSacredHour('angelus');
          return;
        }
      }

      // 15:00-15:15 (Divina Misericordia)
      if (h === 15 && m <= 15) {
        const key = `mercy-${now.toDateString()}`;
        if (sacredHourDismissed !== key) {
          setSacredHour('mercy');
          return;
        }
      }

      setSacredHour(null);
    };

    checkTime();
    const interval = setInterval(checkTime, 30000);
    return () => clearInterval(interval);
  }, [sacredHourDismissed]);
  const [reminderConsentTarget, setReminderConsentTarget] = useState<{
    isOpen: boolean;
    type: 'novena' | 'candle' | 'rosary';
    title: string;
    intention?: string;
  } | null>(null);
  const [activeReminders, setActiveReminders] = useState<PrayerReminder[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    queueMicrotask(() => setActiveReminders(getReminders()));
    const handleSync = () => setActiveReminders(getReminders());
    const handleVisible = () => {
      if (document.visibilityState === 'visible') {
        handleSync();
      }
    };
    window.addEventListener(REMINDERS_CHANGED_EVENT, handleSync);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    window.addEventListener('focus', handleSync);
    window.addEventListener('pageshow', handleSync);
    window.addEventListener('popstate', handleSync);
    document.addEventListener('visibilitychange', handleVisible);
    const stopTicker = startPrayerRemindersTicker(locale);
    return () => {
      window.removeEventListener(REMINDERS_CHANGED_EVENT, handleSync);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('focus', handleSync);
      window.removeEventListener('pageshow', handleSync);
      window.removeEventListener('popstate', handleSync);
      document.removeEventListener('visibilitychange', handleVisible);
      stopTicker();
    };
  }, [locale]);

  // Estado del Devocionario Personal (Mañana y Noche)
  const [showFreeAccessNotice, setShowFreeAccessNotice] = useState(false);
  const [liveLiturgy, setLiveLiturgy] = useState<DailyLiturgy | undefined>(liturgy);
  const [localIsoDate, setLocalIsoDate] = useState<string>('');

  // Sincronización en vivo de fecha y liturgia con la zona horaria real del dispositivo
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const localIso = `${y}-${m}-${d}`;
    const localMmdd = `${m}-${d}`;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    queueMicrotask(() => setLocalIsoDate(localIso));
    if (tz) {
      document.cookie = `lumenpax_tz=${encodeURIComponent(tz)}; path=/; max-age=31536000; SameSite=Lax`;
    }

    const applyLiturgyData = (data: DailyLiturgy) => {
      const matches = safeSaints.filter(s => s.feast_date === localMmdd);
      if (matches.length > 0) {
        const marian = matches.find(s => s.category === 'mariana');
        const primaryMatch = marian || matches[0];
        const secondaryMatch = matches.find(s => s.id !== primaryMatch.id);

        setLiveLiturgy({
          ...data,
          // Independencia canónica absoluta: el santo titular proviene de nuestro catálogo sagrado de 366 días
          celebrationTitle: formatSaintTitle(primaryMatch.title, locale),
          optionalCelebrationTitle: secondaryMatch
            ? formatSaintTitle(secondaryMatch.title, locale)
            : (data.celebrationTitle !== data.seasonName ? data.celebrationTitle : undefined)
        });
      } else {
        setLiveLiturgy(data);
      }
    };

    const cacheKey = `lumenpax_liturgy_v1_${locale}_${localIso}_${tz}`;
    try {
      const cachedRaw = window.sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as DailyLiturgy;
        if (parsed && parsed.seasonName) {
          queueMicrotask(() => applyLiturgyData(parsed));
          return;
        }
      }
    } catch {}

    const controller = new AbortController();
    fetch(`/api/liturgy?locale=${encodeURIComponent(locale)}&date=${localIso}&tz=${encodeURIComponent(tz)}`, {
      signal: controller.signal,
    })
      .then(res => (res.ok ? res.json() : null))
      .then((data: DailyLiturgy | null) => {
        if (data && !controller.signal.aborted) {
          try {
            window.sessionStorage.setItem(cacheKey, JSON.stringify(data));
          } catch {}
          applyLiturgyData(data);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, [locale, initialSaints]);

  // Offline-First: Respaldo limpio del santoral proveniente de Supabase e invalidación de cachés anteriores
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      safeRemoveByPrefix('lumenpax_offline_saints_v1_');
      if (initialSaints && initialSaints.length > 0) {
        safeSetItem(`lumenpax_santoral_supabase_single_v1_${locale}`, JSON.stringify(initialSaints));
      }
    } catch {}
  }, [locale, initialSaints]);

  // Aviso semanal sereno de "Edición Fundacional de Acceso Libre" (máximo 1 vez cada 7 días)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
      const lastTsRaw = safeGetItem('lastFreeAccessNoticeTimestamp');
      const now = Date.now();
      if (!lastTsRaw || isNaN(Number(lastTsRaw)) || now - Number(lastTsRaw) >= SEVEN_DAYS_MS) {
        queueMicrotask(() => setShowFreeAccessNotice(true));
        safeSetItem('lastFreeAccessNoticeTimestamp', String(now));
      }
    } catch {}
  }, []);

  const handleDismissFreeAccessNotice = () => {
    setShowFreeAccessNotice(false);
    safeSetItem('lastFreeAccessNoticeTimestamp', String(Date.now()));
  };

  // Geolocalización Real Activa para Iglesias Católicas Cercanas
  const handleLocateNearbyChurch = useCallback(() => {
    const fallbackUrl = 'https://www.google.com/maps/search/?api=1&query=Iglesia+Catolica';
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const exactUrl = `https://www.google.com/maps/search/Iglesia+Catolica/@${lat},${lng},15z`;
        window.open(exactUrl, '_blank', 'noopener,noreferrer');
      },
      () => {
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
    );
  }, []);

  const dailyGospel = getDailyGospel(liveLiturgy?.date || localIsoDate || liturgy?.date || new Date(), locale);

  const categories = [
    { id: 'health', label: dict?.Categories?.health || 'Salud y Sanación' },
    { id: 'thanksgiving', label: dict?.Categories?.thanksgiving || 'Acción de Gracias' },
    { id: 'peace_family', label: dict?.Categories?.peace_family || 'Familia y Reconciliación' },
    { id: 'work_needs', label: dict?.Categories?.work_needs || 'Trabajo y Necesidades' },
    { id: 'departed', label: dict?.Categories?.departed || 'Eterno Descanso' },
    { id: 'special', label: dict?.Categories?.special || 'Intención Especial' },
    { id: 'church_mission', label: dict?.Categories?.church_mission || 'Por la Iglesia, los sacerdotes y obispos' },
    { id: 'world_peace_wisdom', label: dict?.Categories?.world_peace_wisdom || 'Paz Mundial y Sabiduría' }
  ];

  // Sincronización silenciosa y restauración de preferencias del Altar
  useEffect(() => {
    triggerSilentPreferencesBackup(2500);

    const onAltarRestored = () => {
      try {
        const rawP = safeGetItem('patron_saint');
        let pTitle: string | undefined;
        let pImg: string | null | undefined;
        let pId: string | null | undefined;
        if (rawP) {
          try {
            const p = JSON.parse(rawP);
            if (p && typeof p === 'object') {
              if (p.title) { setPatronTitle(p.title); pTitle = p.title; }
              if (p.image_url !== undefined) { setPatronImageUrl(p.image_url); pImg = p.image_url; }
              if (p.id !== undefined) { setPatronId(p.id); pId = p.id; }
            } else if (typeof p === 'string' && p.trim()) {
              setPatronTitle(p.trim());
              pTitle = p.trim();
            }
          } catch {
            if (rawP.trim()) {
              setPatronTitle(rawP.trim());
              pTitle = rawP.trim();
            }
          }
        }
        const rawM = safeGetItem('marian_devotion');
        let mTitle: string | undefined;
        let mImg: string | null | undefined;
        let mId: string | null | undefined;
        if (rawM) {
          try {
            const m = JSON.parse(rawM);
            if (m && typeof m === 'object') {
              if (m.title) { setMarianTitle(m.title); mTitle = m.title; }
              if (m.image_url !== undefined) { setMarianImageUrl(m.image_url); mImg = m.image_url; }
              if (m.id !== undefined) { setMarianId(m.id); mId = m.id; }
            } else if (typeof m === 'string' && m.trim()) {
              setMarianTitle(m.trim());
              mTitle = m.trim();
            }
          } catch {
            if (rawM.trim()) {
              setMarianTitle(rawM.trim());
              mTitle = rawM.trim();
            }
          }
        }
        const rawName = safeGetItem('lumenpax_user_name') || safeGetItem('user_name');
        if (rawName) {
          setUserName(rawName);
          setNameInput(rawName);
        }

        // Sincronizar estado vivo de los 3 Pilares, recordatorios e intenciones al volver (Back / bfcache / pestaña)
        refreshDevotionalState();
        const latestSnapshot = readDevotionalState();
        setIsCandleLit(Boolean(latestSnapshot.activeCandle));
        setPersonalIntentions(getPersonalIntentions());
        setActiveReminders(getReminders());
        setCandleEmber(getEmberState());

        saveAltarCookie({
          ...(rawName ? { userName: rawName } : {}),
          ...(pTitle ? { patronTitle: pTitle, patronImageUrl: pImg, patronId: pId } : {}),
          ...(mTitle ? { marianTitle: mTitle, marianImageUrl: mImg, marianId: mId } : {}),
          isCandleLit: Boolean(latestSnapshot.activeCandle),
        });
      } catch (err) {
        console.error(err);
      }
    };

    const handleVisibleSync = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        onAltarRestored();
      }
    };

    const handleDevotionsChanged = (e: Event) => {
      try {
        const custom = e as CustomEvent<{ type: 'patron' | 'marian'; devotion: { id?: string | null; title: string; image_url?: string | null } }>;
        if (custom.detail) {
          const { type, devotion } = custom.detail;
          if (type === 'patron') {
            setPatronTitle(devotion.title);
            setPatronImageUrl(devotion.image_url || null);
            setPatronId(devotion.id || null);
          } else if (type === 'marian') {
            setMarianTitle(devotion.title);
            setMarianImageUrl(devotion.image_url || null);
            setMarianId(devotion.id || null);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };

    window.addEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleDevotionsChanged);
    window.addEventListener(ALTAR_RESTORED_EVENT, onAltarRestored);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, onAltarRestored);
    window.addEventListener(REMINDERS_CHANGED_EVENT, onAltarRestored);
    window.addEventListener('storage', onAltarRestored);
    window.addEventListener('focus', onAltarRestored);
    window.addEventListener('pageshow', onAltarRestored);
    window.addEventListener('popstate', onAltarRestored);
    document.addEventListener('visibilitychange', handleVisibleSync);
    return () => {
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleDevotionsChanged);
      window.removeEventListener(ALTAR_RESTORED_EVENT, onAltarRestored);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, onAltarRestored);
      window.removeEventListener(REMINDERS_CHANGED_EVENT, onAltarRestored);
      window.removeEventListener('storage', onAltarRestored);
      window.removeEventListener('focus', onAltarRestored);
      window.removeEventListener('pageshow', onAltarRestored);
      window.removeEventListener('popstate', onAltarRestored);
      document.removeEventListener('visibilitychange', handleVisibleSync);
    };
  }, [refreshDevotionalState]);

  useEffect(() => {
    // Sincronización instantánea mediante escaneo QR desde desktop a móvil
    if (typeof window !== 'undefined') {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const qName = urlParams.get('altarName');
        const qPatron = urlParams.get('patron');
        const qMarian = urlParams.get('marian');
        const qKey = urlParams.get('key');
        const qMagic = urlParams.get('magic');
        let shouldCleanUrl = false;

        // CANJE DE ENLACE EFÍMERO (MAGIC LINK - 15 MIN / UN SOLO USO)
        if (qMagic && qMagic.trim()) {
          shouldCleanUrl = true;
          fetch('/api/keys/restore', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ temp_code: qMagic.trim() }),
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.ok && data.key) {
                safeSetItem('lumenpax_restoration_key', data.key);
                if (data.user_token) safeSetItem('lumenpax_user_token', data.user_token);
                if (data.role && data.role !== 'free') {
                  safeSetItem('lumenpax_custodio_key', data.key);
                  safeSetItem('lumenpax_is_custodio', 'true');
                  safeSetItem('lumenpax_custody_role', data.role);
                }
                if (data.altar_name) {
                  safeSetItem('lumenpax_user_name', data.altar_name);
                  setUserName(data.altar_name);
                  setNameInput(data.altar_name);
                  saveAltarCookie({ userName: data.altar_name });
                }
                window.dispatchEvent(new CustomEvent(ALTAR_RESTORED_EVENT, { detail: data }));
              }
            })
            .catch((err) => console.error('[MagicLink] Error canjeando código efímero:', err));
        }

        if (qName && qName.trim()) {
          safeSetItem('lumenpax_user_name', qName.trim());
          shouldCleanUrl = true;
        }
        if (qPatron && qPatron.trim()) {
          const match = matchSaint(qPatron.trim(), qPatron.trim());
          if (match) {
            safeSetItem('patron_saint', JSON.stringify({
              id: match.id,
              title: match.title,
              image_url: match.image_url || null,
            }));
            shouldCleanUrl = true;
          }
        }
        if (qMarian && qMarian.trim()) {
          const match = matchSaint(qMarian.trim(), qMarian.trim());
          if (match) {
            safeSetItem('marian_devotion', JSON.stringify({
              id: match.id,
              title: match.title,
              image_url: match.image_url || null,
            }));
            shouldCleanUrl = true;
          }
        }
        if (qKey && qKey.trim()) {
          safeSetItem('lumenpax_custodio_key', qKey.trim());
          safeSetItem('lumenpax_is_custodio', 'true');
          shouldCleanUrl = true;
        }

        // BIENVENIDA PASTORAL PARROQUIAL
        const qOrigen = urlParams.get('origen');
        const qParroquia = urlParams.get('parroquia');
        const qSacerdote = urlParams.get('sacerdote');
        if (qOrigen === 'parroquia' || qParroquia) {
          const safeParish = sanitizeText(qParroquia);
          const safePriest = sanitizeText(qSacerdote);
          if (safeParish) {
            safeSetItem('lumenpax_linked_parish', safeParish);
            if (safePriest) {
              safeSetItem('lumenpax_linked_priest', safePriest);
            }
            queueMicrotask(() => {
              setParishWelcome({ parish: safeParish, priest: safePriest });
              setLinkedParish(safeParish);
              setLinkedPriest(safePriest);
            });
            shouldCleanUrl = true;
          }
        }

        if (shouldCleanUrl) {
          triggerSilentPreferencesBackup();
          const cleanedUrl = new URL(window.location.href);
          ['altarName', 'patron', 'marian', 'key', 'magic', 'origen', 'parroquia', 'sacerdote'].forEach((paramKey) => {
            cleanedUrl.searchParams.delete(paramKey);
          });
          window.history.replaceState(window.history.state, '', `${cleanedUrl.pathname}${cleanedUrl.search}${cleanedUrl.hash}`);
        }
      } catch {}
    }

    let storedName: string | null = null;
    try {
      const onboardingDone = safeGetItem('lumenpax_onboarding_completed') === 'true';
      if (!onboardingDone) {
        queueMicrotask(() => setShowOnboarding(true));
      }

      storedName = safeGetItem('lumenpax_user_name') || safeGetItem('user_name');
      if (storedName) {
        const nameToSet = storedName;
        queueMicrotask(() => {
          setUserName(nameToSet);
          setNameInput(nameToSet);
        });
        saveAltarCookie({ userName: storedName });
      }

      const savedParish = safeGetItem('lumenpax_linked_parish');
      const savedPriest = safeGetItem('lumenpax_linked_priest');
      if (savedParish) {
        queueMicrotask(() => {
          setLinkedParish(savedParish);
          if (savedPriest) setLinkedPriest(savedPriest);
        });
      }

      // Ping silencioso en cada apertura del Altar para registrar actividad pastoral y reciclaje fraterno
      const activeKey = safeGetItem('lumenpax_custodio_key') || safeGetItem('lumenpax_restoration_key');
      const userToken = safeGetItem('lumenpax_user_token');
      if (activeKey) {
        fetch('/api/keys/status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: activeKey, user_token: userToken }),
        }).catch(() => {});
      }
    } catch {
      // Ignorar fallos de acceso a localStorage en modo incógnito
    }

    const devotions = countryDevotionMap(country);
    const defaultPatronName = devotions.s;
    const defaultMarianName = devotions.m;

    // Consultar el contador real de cirios activos en Supabase (con caché de sesión para evitar abortos de red al navegar)
    let hasCachedCandlesCount = false;
    try {
      const cachedCount = window.sessionStorage.getItem('lumenpax_active_candles_count');
      if (cachedCount !== null) {
        const parsedCount = Number(cachedCount);
        if (Number.isFinite(parsedCount) && parsedCount >= 0) {
          hasCachedCandlesCount = true;
          queueMicrotask(() => setActiveCandlesCount(parsedCount));
        }
      }
    } catch {}

    if (!hasCachedCandlesCount) {
      Promise.resolve(
        supabase
          .from('candles')
          .select('id', { count: 'exact', head: true })
          .eq('is_active', true)
          .limit(1)
      )
        .then((res: { count: number | null; error: unknown }) => {
          if (!res.error && typeof res.count === 'number') {
            try {
              window.sessionStorage.setItem('lumenpax_active_candles_count', String(res.count));
            } catch {}
            setActiveCandlesCount(res.count);
          }
        })
        .catch(() => {});
    }

    // 1. Santo Patrono (desde Supabase, estado local o cookie de servidor)
    const savedPatronRaw = safeGetItem('patron_saint');
    let targetPatronName = cachedAltar?.patronTitle || defaultPatronName;
    let savedPatronImg: string | null = cachedAltar?.patronImageUrl || null;
    let savedPatronId: string | null = cachedAltar?.patronId || null;

    if (savedPatronRaw) {
      try {
        const parsed = JSON.parse(savedPatronRaw);
        if (parsed && typeof parsed === 'object') {
          targetPatronName = parsed.title || targetPatronName;
          savedPatronImg = parsed.image_url !== undefined ? parsed.image_url : savedPatronImg;
          savedPatronId = parsed.id !== undefined ? parsed.id : savedPatronId;
        } else if (typeof parsed === 'string' && parsed.trim()) {
          targetPatronName = parsed.trim();
        }
      } catch {
        if (typeof savedPatronRaw === 'string' && savedPatronRaw.trim()) {
          targetPatronName = savedPatronRaw.trim();
        }
      }
    }

    const foundPatron = matchSaint(targetPatronName, savedPatronId);
    const finalPatronTitle = foundPatron
      ? formatSaintTitle(foundPatron.saints_translations?.[0]?.title || foundPatron.title, locale)
      : targetPatronName;
    const finalPatronImg = foundPatron ? (foundPatron.image_url || savedPatronImg || null) : (savedPatronImg || null);
    const finalPatronId = foundPatron ? foundPatron.id : (savedPatronId || null);

    // 2. Advocación Mariana (desde Supabase, estado local o cookie de servidor)
    const savedMarianRaw = safeGetItem('marian_devotion');
    let targetMarianName = cachedAltar?.marianTitle || defaultMarianName;
    let savedMarianImg: string | null = cachedAltar?.marianImageUrl || null;
    let savedMarianId: string | null = cachedAltar?.marianId || null;

    if (savedMarianRaw) {
      try {
        const parsed = JSON.parse(savedMarianRaw);
        if (parsed && typeof parsed === 'object') {
          targetMarianName = parsed.title || targetMarianName;
          savedMarianImg = parsed.image_url !== undefined ? parsed.image_url : savedMarianImg;
          savedMarianId = parsed.id !== undefined ? parsed.id : savedMarianId;
        } else if (typeof parsed === 'string' && parsed.trim()) {
          targetMarianName = parsed.trim();
        }
      } catch {
        if (typeof savedMarianRaw === 'string' && savedMarianRaw.trim()) {
          targetMarianName = savedMarianRaw.trim();
        }
      }
    }

    const foundMarian = matchSaint(targetMarianName, savedMarianId);
    const finalMarianTitle = foundMarian
      ? formatSaintTitle(foundMarian.saints_translations?.[0]?.title || foundMarian.title, locale)
      : targetMarianName;
    const finalMarianImg = foundMarian ? (foundMarian.image_url || savedMarianImg || null) : (savedMarianImg || null);
    const finalMarianId = foundMarian ? foundMarian.id : (savedMarianId || null);

    const sanitizedIntentions = getPersonalIntentions();
    const resolvedCandleLit = Boolean(readDevotionalState().activeCandle);
    queueMicrotask(() => setPersonalIntentions(sanitizedIntentions));

    queueMicrotask(() => {
      setPatronTitle(finalPatronTitle);
      setPatronImageUrl(finalPatronImg);
      setPatronId(finalPatronId);

      setMarianTitle(finalMarianTitle);
      setMarianImageUrl(finalMarianImg);
      setMarianId(finalMarianId);

      setIsCandleLit(resolvedCandleLit);
    });

    saveAltarCookie({
      patronTitle: finalPatronTitle,
      patronImageUrl: finalPatronImg,
      patronId: finalPatronId,
      marianTitle: finalMarianTitle,
      marianImageUrl: finalMarianImg,
      marianId: finalMarianId,
      isCandleLit: resolvedCandleLit,
      ...(storedName ? { userName: storedName } : {})
    });
  }, [country, matchSaint, locale]);

  // Mecenazgo Misionero / Fondo Fraterno para comunidades en crisis
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const isCustodio = safeGetItem('lumenpax_is_custodio') === 'true';
      const modalAlreadyShown = safeGetItem('lumenpax_missionary_modal_shown') === 'true';
      const savedKey = safeGetItem('lumenpax_custodio_key') || '';

      let token = safeGetItem('lumenpax_user_token');
      if (!token) {
        token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
        safeSetItem('lumenpax_user_token', token);
      }

      if (isCustodio && savedKey.startsWith('LP-MIS-') && !modalAlreadyShown) {
        queueMicrotask(() => setShowMissionaryNotice(true));
        return;
      }

      if (!isCustodio && country) {
        const sessionChecked = window.sessionStorage.getItem('lumenpax_missionary_claim_checked') === 'true';
        if (sessionChecked) return;
        window.sessionStorage.setItem('lumenpax_missionary_claim_checked', 'true');

        const controller = new AbortController();
        fetch('/api/custodians/claim-missionary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ country, user_token: token }),
          signal: controller.signal,
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data && data.ok && data.granted && data.key) {
              safeSetItem('lumenpax_is_custodio', 'true');
              safeSetItem('lumenpax_custodio_key', data.key);
              safeSetItem('lumenpax_custody_role', 'custodian');
              safeSetItem('lumenpax_max_keys', '0');
              setShowMissionaryNotice(true);
            }
          })
          .catch(() => {});
        return () => controller.abort();
      }
    } catch {
      // Modo incógnito sin acceso a localStorage
    }
  }, [country]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      safeSetItem('user_name', nameInput.trim());
      safeSetItem('lumenpax_user_name', nameInput.trim());
      setUserName(nameInput.trim());
      saveAltarCookie({ userName: nameInput.trim() });
    }
    setIsEditingName(false);
  };

  const handleOnboardingComplete = (data: {
    userName: string;
    patronTitle: string;
    patronImageUrl?: string | null;
    patronId?: string | null;
    marianTitle: string;
    marianImageUrl?: string | null;
    marianId?: string | null;
  }) => {
    if (data.userName) {
      setUserName(data.userName);
      setNameInput(data.userName);
    }
    if (data.patronTitle) {
      const matchedPatron = matchSaint(data.patronTitle, data.patronId);
      const patronPrayer = matchedPatron?.prayer || matchedPatron?.saints_translations?.[0]?.prayer || null;
      setPatronTitle(data.patronTitle);
      setPatronImageUrl(data.patronImageUrl || null);
      setPatronId(data.patronId || null);
      saveActiveAltarDevotions('patron', {
        id: data.patronId,
        title: data.patronTitle,
        image_url: data.patronImageUrl,
        prayer: patronPrayer,
      });
    }
    if (data.marianTitle) {
      const matchedMarian = matchSaint(data.marianTitle, data.marianId);
      const marianPrayer = matchedMarian?.prayer || matchedMarian?.saints_translations?.[0]?.prayer || null;
      setMarianTitle(data.marianTitle);
      setMarianImageUrl(data.marianImageUrl || null);
      setMarianId(data.marianId || null);
      saveActiveAltarDevotions('marian', {
        id: data.marianId,
        title: data.marianTitle,
        image_url: data.marianImageUrl,
        prayer: marianPrayer,
      });
    }
    saveAltarCookie({
      userName: data.userName,
      patronTitle: data.patronTitle,
      patronImageUrl: data.patronImageUrl || null,
      patronId: data.patronId || null,
      marianTitle: data.marianTitle,
      marianImageUrl: data.marianImageUrl || null,
      marianId: data.marianId || null,
    });
    setShowOnboarding(false);
  };

  const handleCancelName = () => {
    setNameInput(userName);
    setIsEditingName(false);
  };

  const selectSaint = (item: string | SaintRecord) => {
    let chosenTitle: string;
    let chosenImg: string | null = null;
    let chosenId: string | null = null;
    let chosenPrayer: string | null = null;

    if (typeof item === 'object') {
      // Selección directa desde el catálogo: fidelidad canónica absoluta (sin reemplazos)
      chosenTitle = formatSaintTitle(item.saints_translations?.[0]?.title || item.title, locale);
      chosenImg = item.image_url || null;
      chosenId = item.id;
      chosenPrayer = item.prayer || item.saints_translations?.[0]?.prayer || null;
    } else {
      // Texto personalizado ingresado por el usuario
      chosenTitle = item.trim();
      const matched = matchSaint(chosenTitle);
      if (matched) {
        chosenTitle = formatSaintTitle(matched.saints_translations?.[0]?.title || matched.title, locale);
        chosenImg = matched.image_url || null;
        chosenId = matched.id;
        chosenPrayer = matched.prayer || matched.saints_translations?.[0]?.prayer || null;
      }
    }

    safeSetItem('lumenpax_onboarding_completed', 'true');

    if (saintPickerType === 'patron') {
      setPatronTitle(chosenTitle);
      setPatronImageUrl(chosenImg);
      setPatronId(chosenId);
      saveActiveAltarDevotions('patron', { id: chosenId, title: chosenTitle, image_url: chosenImg, prayer: chosenPrayer });
      saveAltarCookie({ patronTitle: chosenTitle, patronImageUrl: chosenImg, patronId: chosenId });
      triggerSilentPreferencesBackup();
    } else if (saintPickerType === 'marian') {
      setMarianTitle(chosenTitle);
      setMarianImageUrl(chosenImg);
      setMarianId(chosenId);
      saveActiveAltarDevotions('marian', { id: chosenId, title: chosenTitle, image_url: chosenImg, prayer: chosenPrayer });
      saveAltarCookie({ marianTitle: chosenTitle, marianImageUrl: chosenImg, marianId: chosenId });
      triggerSilentPreferencesBackup();
    }
    try {
      schedulePatronFeastReminders(initialSaints, locale);
    } catch {}
    handleCloseSaintPicker();
  };

  const openIntentions = (action: string) => {
    setPendingAction(action);
    setSaveError(null);
    setIsAutoAdvancing(false);
    setSelectedIntentionId(null);
    if (action === 'novena') {
      setSelectedNovenaSaint(CANONICAL_NOVENA_SAINTS[0].id);
      setSelectedNovenaMode('prayer_only');
    }
    try {
      const rawCircles = safeGetItem('lumenpax_joined_circles');
      if (rawCircles) {
        const ids = JSON.parse(rawCircles);
        if (Array.isArray(ids) && ids.length > 0) {
          setAltarCircles(ids.map((id: string, i: number) => ({
            id,
            title: `Círculo de Oración #${i + 1}`,
            category_key: 'family_peace',
          })));
        }
      }
    } catch {
      // ignore
    }
    setIntentionsSheetOpen(true);
  };

  const executeAction = (overrideText?: unknown, overrideCat?: string) => {
    // Intercesión: para cirio y novena se requiere intención; para el Rosario se permite intención de cirio o general
    const activeCat = overrideCat || newCat;
    const customText = typeof overrideText === 'string' ? overrideText : undefined;
    const rawInput = (customText !== undefined ? customText : newText).trim();
    let text = sanitizeIntentionTitle(rawInput);
    if (!text && pendingAction === 'rosario') {
      text = sanitizeIntentionTitle(
        activeCandle?.intentionTitle ||
          candleLinked?.text ||
          (isCandleLit ? [...personalIntentions].reverse().find(i => i.type === 'cirio')?.text || '' : '') ||
          "Por las intenciones de la Santa Iglesia y la paz del mundo"
      );
    }

    if (!text || isSaving) {
      if (!text) setSaveError(ui(locale, 'sheet_required'));
      return;
    }

    // Ritual del Cirio: Encendido directo solemne, persistencia de intención y confirmación
    if (pendingAction === 'cirio') {
      const intentionId = createTimestampId();
      triggerTactileFeedback(60);
      setIsCandleLit(true);
      saveAltarCookie({ isCandleLit: true });

      startCandle({ intentionId, intentionTitle: text });
      setPersonalIntentions(getPersonalIntentions());

      const token = getOrCreateUserToken();

      lightCandleAction({ user_token: token, customCountry: country })
        .then((res) => {
          if (res && res.success) {
            setActiveCandlesCount(prev => prev + 1);
          }
        })
        .catch(() => {});

      bindCandleToIntention(text);
      setCandleLinked({ id: intentionId, text, category: activeCat });
      setIntentionsSheetOpen(false);
      setNewText("");
      setSelectedIntentionId(null);
      setIsAutoAdvancing(false);
      setSaveError(null);

      setCalendarConfirmation({
        isOpen: true,
        type: 'cirio',
        title: stripLeadingEmoji(dict?.Altar?.candle_lit_title) || "Cirio Encendido en tu Altar",
        description: text,
      });

      if (pendingCapillaCreation) {
        setPendingCapillaCreation(false);
        setCapillaModalOpen(true);
      }
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    try {
      const updatedIntentions = addPersonalIntention({
        id: createTimestampId(),
        type: pendingAction,
        category: activeCat,
        text,
        date: new Date().toISOString(),
        expiresAt: null,
      });
      setPersonalIntentions(updatedIntentions);
    } catch (e) {
      console.error(e);
      setSaveError(ui(locale, 'sheet_error'));
      setIsSaving(false);
      setIsAutoAdvancing(false);
      return;
    }

    setIsSaving(false);
    setIntentionsSheetOpen(false);
    setNewText("");
    setSelectedIntentionId(null);
    setIsAutoAdvancing(false);

    if (pendingAction === 'novena') {
      const saintName = getLocalizedNovenaSaintName(selectedNovenaSaint, locale);
      startNovena({
        saintId: selectedNovenaSaint,
        saintName,
        intentionTitle: text,
        mode: selectedNovenaMode,
      });
      setNavigatingState(true);
      const targetUrl =
        selectedNovenaMode === 'rosary_plus_novena'
          ? `/${locale}/rezo?from=novena&day=1&saint=${encodeURIComponent(saintName)}`
          : `/${locale}/novena?step=prayer`;
      router.push(targetUrl);
    } else if (pendingAction === 'rosario') {
      startRosary({
        intentionTitle: text,
        mysterySet: getMysterySetForDate(),
        currentStepIndex: 0,
        totalSteps: 82,
        mode: 'guided',
      });
      setNavigatingState(true);
      router.push(`/${locale}/rezo`);
    }
  };

  const handleSelectIntention = (cat: string, text: string, id: string) => {
    const cleanText = sanitizeIntentionTitle(text);
    setNewCat(cat);
    setNewText(cleanText);
    setSelectedIntentionId(id);
    if (saveError) setSaveError(null);
    triggerTactileFeedback(40);

    if (pendingAction === 'novena') {
      return;
    }

    setIsAutoAdvancing(true);
    setTimeout(() => {
      executeAction(cleanText, cat);
    }, 320);
  };

  const handleDirectCandleLight = useCallback(() => {
    // Sin intención vinculada no se enciende el Cirio
    if (!candleLinked) return;
    const cleanText = sanitizeIntentionTitle(candleLinked.text);
    if (!cleanText) return;
    triggerTactileFeedback(60);
    setIsCandleLit(true);
    saveAltarCookie({ isCandleLit: true });

    startCandle({
      intentionId: candleLinked.id,
      intentionTitle: cleanText,
    });
    setPersonalIntentions(getPersonalIntentions());

    const token = getOrCreateUserToken();

    lightCandleAction({ user_token: token, customCountry: country })
      .then((res) => {
        if (res && res.success) {
          setActiveCandlesCount(prev => prev + 1);
        }
      })
      .catch(() => {});

    bindCandleToIntention(cleanText);
    setCandleEmber(null);
    setCandleLinked(null);
    resetScrollToAltar();
  }, [country, candleLinked, resetScrollToAltar, startCandle]);

  const hasActiveCandle = Boolean(activeCandle) || isCandleLit;

  const startCandleHold = useCallback(() => {
    if (hasActiveCandle || candleEmber || !candleLinked) return;
    setIsHoldingCandle(true);
    holdStartRef.current = Date.now();
    setCandleHoldProgress(0);

    const duration = LONG_PRESS_DURATION;

    const step = () => {
      const elapsed = Date.now() - holdStartRef.current;
      const progress = Math.min(elapsed / duration, 1);
      setCandleHoldProgress(progress);

      if (progress >= 1) {
        setIsHoldingCandle(false);
        setCandleHoldProgress(0);
        handleDirectCandleLight();
      } else {
        holdAnimRef.current = requestAnimationFrame(step);
      }
    };

    holdAnimRef.current = requestAnimationFrame(step);
  }, [hasActiveCandle, candleEmber, candleLinked, handleDirectCandleLight]);

  const cancelCandleHold = useCallback(() => {
    if (!isHoldingCandle) return;
    if (holdAnimRef.current) {
      cancelAnimationFrame(holdAnimRef.current);
      holdAnimRef.current = null;
    }
    setIsHoldingCandle(false);
    setCandleHoldProgress(0);
  }, [isHoldingCandle]);

  useEffect(() => {
    return () => {
      if (holdAnimRef.current) cancelAnimationFrame(holdAnimRef.current);
    };
  }, []);

  const candleLitVisual = hasActiveCandle && !candleEmber;
  const latestCirioIntention =
    [...personalIntentions].reverse().find(i => i.type === 'cirio')?.text || '';
  const activeCandleText = sanitizeIntentionTitle(
    activeCandle?.intentionTitle ||
      candleLinked?.text ||
      (isCandleLit ? latestCirioIntention : '')
  );

  const handleOpenVigilModal = () => {
    if (!activeCandle && candleLitVisual) {
      const now = Date.now();
      setFallbackCandleForModal({
        id: 'candle_local',
        intentionId: candleLinked?.id || 'candle_local_int',
        intentionTitle: activeCandleText,
        startedAt: new Date(now).toISOString(),
        expiresAt: new Date(now + 9 * 24 * 60 * 60 * 1000).toISOString(),
        durationDays: 9,
      });
    } else {
      setFallbackCandleForModal(null);
    }
    setVigilModalOpen(true);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col w-full font-sans bg-background text-text-main relative transition-colors duration-300">
      {/* Header / Barra Superior */}
      <header className={`flex justify-between items-center px-4 py-2.5 sm:py-3.5 border-b border-[#E5DFD3] dark:border-white/5 relative shrink-0 transition-colors duration-300 ${settingsMenuOpen ? 'z-50 bg-[#FAF7F0] dark:bg-[#121214]' : 'z-30 backdrop-blur-md bg-background/95 dark:bg-[#121214]/95'}`}>
        <div className="flex flex-col min-w-0 flex-1 mr-2 sm:mr-4">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
             {isEditingName ? (
               <form onSubmit={handleSaveName} className="flex gap-1.5 sm:gap-2 items-center flex-wrap min-w-0">
                  <span className="text-sm text-[#111113] dark:text-[#F4F4F5] font-serif font-semibold shrink-0">{dict.Altar?.unnamed_altar || "Altar de"}</span>
                  <input 
                    autoFocus 
                    type="text" 
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={dict.Altar?.name_placeholder || "¿Cómo deseas ser llamado aquí?"} 
                    className="bg-[#E5DFD3] dark:bg-black/60 border border-[#78530D] dark:border-[#D4AF37] rounded-lg px-2.5 py-1 text-sm text-[#111113] dark:text-[#E5C158] font-semibold w-28 sm:w-40 outline-none focus:ring-2 focus:ring-[#78530D] dark:focus:ring-[#D4AF37]" 
                  />
                  <button 
                    type="submit" 
                    className="bg-[#D4AF37] text-[#111113] p-1.5 rounded-lg hover:bg-[#ebd074] transition-colors cursor-pointer shrink-0"
                    title={resolveDictionaryText(dict.Altar, 'save_name', 'Guardar', locale)}
                    aria-label={resolveDictionaryText(dict.Altar, 'save_name', 'Guardar', locale)}
                  >
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <button 
                    type="button" 
                    onClick={handleCancelName}
                    className="bg-surface dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-zinc-700 transition-colors cursor-pointer shrink-0"
                    title={resolveDictionaryText(dict.Altar, 'cancel', 'Cancelar', locale)}
                    aria-label={resolveDictionaryText(dict.Altar, 'cancel', 'Cancelar', locale)}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
               </form>
             ) : (
               <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                 <h1 className="text-[clamp(1rem,3.6vw,1.25rem)] font-serif tracking-wider text-[#1C1917] dark:text-[#D4AF37] font-bold leading-snug break-words">
                   {dict.Altar?.unnamed_altar || "Altar de"} {userName || "Mi Hogar"}
                 </h1>
                 <button
                   type="button"
                   onClick={() => { setNameInput(userName || ""); setIsEditingName(true); }}
                   className="p-2 sm:p-2.5 rounded-xl text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0 min-h-[40px] sm:min-h-[44px] min-w-[40px] sm:min-w-[44px] inline-flex items-center justify-center active:scale-95"
                   title="Toca para cambiar nombre"
                   aria-label="Editar nombre del altar"
                 >
                   <Pencil size={16} />
                 </button>
               </div>
             )}
          </div>
        </div>

        {/* Agrupación a la extrema derecha: Selector de 15 Idiomas + Icono de Engranaje (⚙️ Ajustes) */}
        <div className="relative shrink-0 flex items-center gap-1.5 sm:gap-2">
          <LanguageSelector currentLocale={locale} />
          <button
            type="button"
            onClick={() => setSettingsMenuOpen((prev) => !prev)}
            className="relative p-2 sm:p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-all cursor-pointer active:scale-95 min-h-[40px] sm:min-h-[44px] min-w-[40px] sm:min-w-[44px] inline-flex items-center justify-center"
            title={dict.Nav?.settings || "Ajustes y Preferencias"}
            aria-label={dict.Nav?.settings || "Ajustes"}
            aria-expanded={settingsMenuOpen}
          >
            <Settings size={18} className={settingsMenuOpen ? "text-[#D4AF37] rotate-45 transition-transform duration-200" : "transition-transform duration-200"} />
          </button>
        </div>
      </header>

      {/* Contenido principal con flujo natural y separación litúrgica */}
      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col gap-6 pb-28 md:pb-12 items-center relative">
        {/* Halo resplandeciente central del altar */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] lg:w-[600px] h-[340px] sm:h-[500px] lg:h-[600px] bg-[#D4AF37]/15 dark:bg-[#D4AF37]/5 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none transition-opacity duration-500"></div>

        {/* Banner de Bienvenida Eclesial Comunitaria al Fiel Invitado */}
        {parishWelcome && (
          <div className="w-full max-w-2xl mx-auto p-4 sm:p-5 rounded-2xl border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#FDFBF7] dark:bg-[#18181B] shadow-md flex items-start justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300 transition-colors z-20">
            <div className="flex items-start gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                <Church size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] block">
                  Invitación Pastoral Parroquial
                </span>
                <p className="font-serif text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5] leading-snug">
                  Has recibido esta invitación pastoral de parte de <strong className="text-[#78530D] dark:text-[#E5C158]">{parishWelcome.priest ? `${parishWelcome.priest} — ${parishWelcome.parish}` : parishWelcome.parish}</strong>. Bienvenido a tu santuario de oración diaria.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setParishWelcome(null)}
              className="p-1.5 rounded-lg text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
              aria-label={resolveDictionaryText(dict.Altar, 'close_welcome', 'Cerrar bienvenida', locale)}
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* SANTUARIO PANORÁMICO DE 2 PANELES EN TABLET Y ESCRITORIO */}
        <div className="w-full flex flex-col items-center gap-6 md:grid md:grid-cols-12 md:gap-6 lg:gap-8 md:items-start md:max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto">
          {/* ══════════════════════════════════════════════════════════════════
              COLUMNA CENTRAL-IZQUIERDA (MD:COL-SPAN-7)
              Tríptico Sacro + 3 Botones Principales de Oración
             ══════════════════════════════════════════════════════════════════ */}
          <div className="w-full md:col-span-7 flex flex-col items-center gap-5 sm:gap-6">
            {/* Cápsula sutil de la Hora del Ángelus (12:00/18:00) o Divina Misericordia (15:00) */}
            {sacredHour && (
              <div className="relative z-20 w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto px-1 shrink-0 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/10 border border-[#78530D]/35 dark:border-[#D4AF37]/40 shadow-xs text-sm text-[#78530D] dark:text-[#E5C158]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="shrink-0 inline-flex items-center justify-center">
                      {sacredHour === 'angelus' ? <Bell size={16} /> : <Sparkles size={16} />}
                    </span>
                    <span className="font-serif font-semibold text-sm leading-snug">
                      {sacredHour === 'angelus'
                        ? (SACRED_HOUR_LABELS[locale]?.angelus || SACRED_HOUR_LABELS.es.angelus)
                        : (SACRED_HOUR_LABELS[locale]?.mercy || SACRED_HOUR_LABELS.es.mercy)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {sacredHour === 'mercy' && (
                      <Link
                        href={`/${locale}/rezo?m=coronilla`}
                        className="px-3 py-1.5 rounded-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-serif font-bold text-xs sm:text-sm uppercase tracking-wider transition-all inline-flex items-center justify-center text-center whitespace-nowrap leading-none shadow-2xs"
                      >
                        {SACRED_HOUR_LABELS[locale]?.mercyAction || SACRED_HOUR_LABELS.es.mercyAction}
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const now = new Date();
                        const h = now.getHours();
                        const key = sacredHour === 'angelus' ? `angelus-${h}-${now.toDateString()}` : `mercy-${now.toDateString()}`;
                        setSacredHourDismissed(key);
                        setSacredHour(null);
                      }}
                      className="p-1 rounded-lg text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] transition-colors"
                      aria-label={resolveDictionaryText(dict.Altar, 'close_notice', 'Cerrar aviso', locale)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Aviso Semanal Sereno: Versión 1.0 · Edición Fundacional de Acceso Libre (máx 1 vez cada 7 días) */}
            {showFreeAccessNotice && (
              <div className="relative z-20 w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto px-1 shrink-0 animate-in fade-in duration-300">
                <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-[#D4AF37]/40 shadow-md relative space-y-1.5">
                  <div className="flex items-start justify-between gap-3 w-full">
                    <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base min-w-0">
                      <Flame size={16} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                      <span>
                      {locale === 'en'
                        ? 'Version 1.0 · Foundational Open Access Edition'
                        : locale === 'pt'
                        ? 'Versão 1.0 · Edição Fundacional de Acesso Livre'
                        : locale === 'it'
                        ? 'Versione 1.0 · Edizione Fondazionale ad Accesso Libero'
                        : locale === 'fr'
                        ? 'Version 1.0 · Édition Fondatrice en Accès Libre'
                        : locale === 'pl'
                        ? 'Wersja 1.0 · Edycja Założycielska z Wolnym Dostępem'
                        : locale === 'de'
                        ? 'Version 1.0 · Gründungsausgabe mit Freiem Zugang'
                        : locale === 'tl'
                        ? 'Bersyon 1.0 · Edisyong Pundasyonal na may Malayang Access'
                        : locale === 'ko'
                        ? '버전 1.0 · 창립 무료 개방 에디션'
                        : locale === 'vi'
                        ? 'Phiên Bản 1.0 · Ấn Bản Nền Tảng Truy Cập Tự Do'
                        : locale === 'ml'
                        ? 'പതിപ്പ് 1.0 · സൗജന്യ പ്രവേശനമുള്ള ഫൗണ്ടേഷണൽ പതിപ്പ്'
                        : locale === 'id'
                        ? 'Versi 1.0 · Edisi Pendirian Akses Terbuka'
                        : locale === 'sw'
                        ? 'Toleo la 1.0 · Toleo la Msingi la Ufikiaji Huru'
                        : locale === 'hr'
                        ? 'Verzija 1.0 · Osnivačko Izdanje Slobodnog Pristupa'
                        : locale === 'ht'
                        ? 'Vèsyon 1.0 · Edisyon Fondatris Aksè Lib'
                        : locale === 'la'
                        ? 'Editio 1.0 · Editio Fundationalis Aditus Liberi'
                        : 'Versión 1.0 · Edición Fundacional de Acceso Libre'}
                    </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleDismissFreeAccessNotice}
                      className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                      aria-label={resolveDictionaryText(dict.Altar, 'close_notice', 'Cerrar aviso', locale)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-base text-[#18181B] dark:text-[#F4F4F5] font-serif leading-relaxed">
                    {locale === 'en'
                      ? 'To accompany your prayer life in this time of grace, all contemplative tools of LumenPax (continuous active-screen Choral Audio, Perpetual Candle, and Sacred Downloads) are 100% open and free for you until December 31, 2026. Starting January 1, 2027, voluntary Custody contributions will be enabled to sustain this work.'
                      : locale === 'pt'
                      ? 'Para acompanhar sua vida de oração neste tempo de graça, todas as ferramentas contemplativas do LumenPax (Áudio Coral contínuo com tela ativa, Círio Perpétuo e Downloads Sacros) estão 100% abertas e gratuitas para você até 31 de dezembro de 2026. A partir de 1º de janeiro de 2027, serão habilitadas as contribuições voluntárias de Custódia para sustentar esta obra.'
                      : locale === 'it'
                      ? 'Per accompagnare la tua vita di preghiera in questo tempo di grazia, tutti gli strumenti contemplativi di LumenPax (Audio Corale continuo a schermo attivo, Cero Perpetuo e Download Sacri) sono al 100% aperti e gratuiti per te fino al 31 dicembre 2026. Dal 1° gennaio 2027 saranno abilitati i contributi volontari di Custodia per sostenere quest’opera.'
                      : locale === 'fr'
                      ? 'Pour accompagner votre vie de prière en ce temps de grâce, tous les outils contemplatifs de LumenPax (Audio Choral continu avec écran actif, Cierge Perpétuel et Téléchargements Sacrés) vous sont 100% ouverts et gratuits jusqu’au 31 décembre 2026. À partir du 1er janvier 2027, les contributions volontaires de Custodie seront activées pour soutenir cette œuvre.'
                      : locale === 'pl'
                      ? 'Aby towarzyszyć Twojemu życiu modlitewnemu w tym czasie łaski, wszystkie narzędzia kontemplacyjne LumenPax (ciągłe Chóralne Audio przy aktywnym ekranie, Wieczna Świeca i Święte Materiały do pobrania) są dla Ciebie w 100% otwarte i bezpłatne do 31 grudnia 2026 roku. Od 1 stycznia 2027 roku zostaną uruchomione dobrowolne ofiary Kustodii na wsparcie tego dzieła.'
                      : locale === 'de'
                      ? 'Um dein Gebetsleben in dieser Zeit der Gnade zu begleiten, stehen dir alle kontemplativen Werkzeuge von LumenPax (durchgehendes Chor-Audio bei aktivem Bildschirm, Ewiges Licht und Sakrale Downloads) bis zum 31. Dezember 2026 zu 100 % offen und kostenfrei zur Verfügung. Ab dem 1. Januar 2027 werden freiwillige Hüter-Beiträge zur Unterstützung dieses Werkes freigeschaltet.'
                      : locale === 'tl'
                      ? 'Upang samahan ang iyong buhay-panalangin sa panahong ito ng biyaya, ang lahat ng kagamitang pagninilay ng LumenPax (tuluy-tuloy na Choral Audio habang bukas ang screen, Walang-patid na Kandila, at Banal na Downloads) ay 100% bukas at libre para sa iyo hanggang Disyembre 31, 2026. Simula Enero 1, 2027, bubuksan ang kusang-loob na ambag ng Tagapangalaga upang itaguyod ang gawaing ito.'
                      : locale === 'ko'
                      ? '이 은총의 시기에 여러분의 기도 생활과 함께하기 위해, LumenPax의 모든 관상 도구(화면 켜짐 상태의 연속 성가 오디오, 영원한 등불, 성화 다운로드)가 2026년 12월 31일까지 100% 무료로 개방됩니다. 2027년 1월 1일부터는 이 사도직을 이어가기 위한 자발적 수호자 후원이 시작됩니다.'
                      : locale === 'vi'
                      ? 'Để đồng hành cùng đời sống cầu nguyện của bạn trong mùa hồng ân này, toàn bộ công cụ chiêm niệm của LumenPax (Âm thanh Thánh ca liên tục, Nến Chầu Vĩnh Cửu và Tải xuống Ảnh Thánh) hoàn toàn miễn phí 100% cho đến hết ngày 31 tháng 12 năm 2026. Từ ngày 1 tháng 1 năm 2027, các đóng góp tự nguyện của Người Canh Giữ sẽ được mở để nâng đỡ sứ vụ này.'
                      : locale === 'ml'
                      ? 'കൃപയുടെ ഈ കാലത്ത് നിങ്ങളുടെ പ്രാർത്ഥനാ ജീവിതത്തിന് കൂട്ടായിരിക്കാൻ, LumenPax-ലെ എല്ലാ ധ്യാന ഉപകരണങ്ങളും (തുടർച്ചയായ കോറൽ ഓഡിയോ, കെടാവിളക്ക്, വിശുദ്ധ ഡൗൺലോഡുകൾ) 2026 ഡിസംബർ 31 വരെ 100% സൗജന്യമായി തുറന്നിരിക്കുന്നു. 2027 ജനുവരി 1 മുതൽ ഈ ശുശ്രൂഷയെ താങ്ങുന്നതിനായി കാവൽക്കാരുടെ സ്വമേധയാ ഉള്ള സംഭാവനകൾ ആരംഭിക്കും.'
                      : locale === 'id'
                      ? 'Untuk menemani hidup doa Anda di masa penuh rahmat ini, seluruh sarana kontemplatif LumenPax (Audio Paduan Suara berkelanjutan dengan layar aktif, Lilin Abadi, dan Unduhan Suci) terbuka 100% secara gratis hingga 31 Desember 2026. Mulai 1 Januari 2027, kontribusi sukarela Penjaga akan dibuka untuk menopang karya ini.'
                      : locale === 'sw'
                      ? 'Ili kusindikiza maisha yako ya sala katika wakati huu wa neema, zana zote za tafakuri za LumenPax (Sauti ya Kwaya endelevu, Mshumaa wa Kudumu, na Vipakuliwa Vitakatifu) ziko wazi na 100% bure kwako hadi tarehe 31 Desemba 2026. Kuanzia tarehe 1 Januari 2027, michango ya hiari ya Walinzi itafunguliwa ili kutegemeza kazi hii.'
                      : locale === 'hr'
                      ? 'Kako bismo pratili vaš molitveni život u ovom vremenu milosti, svi kontemplativni alati LumenPaxa (neprekidni zborski zvuk uz aktivan zaslon, Vječna svijeća i Sveta preuzimanja) 100% su vam otvoreni i besplatni do 31. prosinca 2026. Od 1. siječnja 2027. omogućit će se dobrovoljni prilozi Čuvara za podršku ovom djelu.'
                      : locale === 'ht'
                      ? 'Pou akonpaye lavi lapriyè w nan tan gras sa a, tout zouti kontanplatif LumenPax yo (Odyo Koral kontinyèl ak ekran aktif, Balèn Pèpetyèl ak Telechajman Sakre) louvri 100% gratis pou ou jiska 31 desanm 2026. Apati 1ye janvye 2027, kontribisyon volontè Koustòd yo ap louvri pou soutni zèv sa a.'
                      : locale === 'la'
                      ? 'Ut vitam tuam orationis hoc tempore gratiae comitemur, omnia instrumenta contemplativa LumenPax (Audio Chorale continuum, Cereus Perpetuus et Imagines Sacrae) tibi 100% aperta ac gratuita sunt usque ad diem 31 Decembris 2026. A die 1 Ianuarii 2027 spontanea Custodiae subsidia ad hoc opus sustinendum aperientur.'
                      : 'Para acompañar tu vida de oración en este tiempo de gracia, todas las herramientas contemplativas de LumenPax (Audio Coral continuo con pantalla activa, Cirio Perpetuo y Descargables Sacros) están 100% abiertas y gratuitas para ti hasta el 31 de diciembre de 2026. A partir del 1 de enero de 2027 se habilitarán los aportes voluntarios de Custodia para sostener esta obra.'}
                  </p>
                </div>
              </div>
            )}

            {/* SANTUARIO PRINCIPAL DEL ALTAR (Eje Monumental Tadao Ando & Rafael Moneo) */}
            <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center pt-2">
              {/* Cruz Monumental de Dos Tablas con Luz Cenital, Sombra Proyectada y Resplandor Áureo */}
              <div className="relative flex justify-center items-center w-full z-10 -mb-10 sm:-mb-12">
                <svg 
                  viewBox="0 0 280 380" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="w-[195px] h-[265px] sm:w-[220px] sm:h-[298px] max-w-none select-none pointer-events-none origin-bottom"
                  aria-label="Cruz Monumental de dos tablas puras con luz cenital, sombra proyectada arquitectónica y hendidura de luz dorada viva inspirada en Tadao Ando y Rafael Moneo"
                >
                  <defs>
                    {/* FILTRO DE SOMBRA PROYECTADA CENITAL ARQUITECTÓNICA (Modo Claro) */}
                    <filter id="altar-cast-shadow-cenital-light" x="-30%" y="-20%" width="160%" height="160%">
                      <feDropShadow dx="4" dy="8" stdDeviation="6" floodColor="#261A0E" floodOpacity="0.22" />
                      <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#261A0E" floodOpacity="0.15" />
                    </filter>

                    {/* FILTRO DE SOMBRA PROYECTADA CENITAL ARQUITECTÓNICA (Modo Oscuro) */}
                    <filter id="altar-cast-shadow-cenital-dark" x="-30%" y="-20%" width="160%" height="160%">
                      <feDropShadow dx="5" dy="9" stdDeviation="8" floodColor="#000000" floodOpacity="0.75" />
                      <feDropShadow dx="2" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.45" />
                    </filter>

                    {/* FILTRO DE RESPLANDOR ÓPTICO ÁUREO DE LA INCISIÓN (Halo de Luz Dorada) */}
                    <filter id="lumen-slit-gold-glow" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur1" />
                      <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur2" />
                      <feMerge>
                        <feMergeNode in="blur2" />
                        <feMergeNode in="blur1" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>

                    {/* FILTRO DE DIFUSIÓN DEL HALO DE LUZ SACRA TRASERO */}
                    <filter id="sacred-backlight-blur" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="22" />
                    </filter>

                    {/* APERTURA DE LUZ VIVA EN EL CRUCERO CENTRAL */}
                    <radialGradient id="crucero-lumen-aperture" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                      <stop offset="35%" stopColor="#FFFDF5" stopOpacity="0.95" />
                      <stop offset="65%" stopColor="#E5C158" stopOpacity="0.75" />
                      <stop offset="85%" stopColor="#D4AF37" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </radialGradient>

                    {/* AURA SUAVE DE LUZ DORADA DE FONDO (Permite siluetear la cruz cenital en fondos oscuros) */}
                    <radialGradient id="sacred-backlight-aura" cx="140" cy="116" r="160" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E5C158" stopOpacity="0.55" />
                      <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.30" />
                      <stop offset="70%" stopColor="#B45309" stopOpacity="0.10" />
                      <stop offset="100%" stopColor="#B45309" stopOpacity="0" />
                    </radialGradient>

                    {/* GRADIENTES CENITALES MODO CLARO (Nogal Sagrado - Iluminación desde Arriba-Izquierda) */}
                    <linearGradient id="board-v-light" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#543116" />
                      <stop offset="60%" stopColor="#3E2210" />
                      <stop offset="100%" stopColor="#281408" />
                    </linearGradient>
                    <linearGradient id="board-h-light" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#543116" />
                      <stop offset="60%" stopColor="#3E2210" />
                      <stop offset="100%" stopColor="#281408" />
                    </linearGradient>

                    {/* GRADIENTES CENITALES MODO OSCURO (Basalto Tectónico - Iluminación desde Arriba-Izquierda) */}
                    <linearGradient id="board-v-dark" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2D2D33" />
                      <stop offset="60%" stopColor="#202024" />
                      <stop offset="100%" stopColor="#141416" />
                    </linearGradient>
                    <linearGradient id="board-h-dark" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#2D2D33" />
                      <stop offset="60%" stopColor="#202024" />
                      <stop offset="100%" stopColor="#141416" />
                    </linearGradient>
                  </defs>

                  {/* ════════════════════════════════════════════════════════
                      0. HALO SACRO TRASERO (Luz Dorada Difusa para Siluetear)
                     ════════════════════════════════════════════════════════ */}
                  <g className="pointer-events-none select-none">
                    <circle cx="140" cy="116" r="140" fill="url(#sacred-backlight-aura)" filter="url(#sacred-backlight-blur)" opacity="0.80" />
                  </g>

                  {/* ════════════════════════════════════════════════════════
                      MODO CLARO (PERGAMINO) - LUZ CENITAL + SOMBRA PROYECTADA
                     ════════════════════════════════════════════════════════ */}
                  <g className="dark:hidden">
                    {/* 1. Maderos con Sombra Proyectada Cenital */}
                    <g filter="url(#altar-cast-shadow-cenital-light)">
                      <rect x="18" y="96" width="244" height="40" rx="3" fill="url(#board-h-light)" stroke="#200F05" strokeWidth="1" />
                      <rect x="120" y="10" width="40" height="340" rx="3" fill="url(#board-v-light)" stroke="#200F05" strokeWidth="1" />
                    </g>

                    {/* Biseles Cenitales: Aristas Iluminadas (Superior e Izquierda) */}
                    <line x1="19" y1="96.5" x2="261" y2="96.5" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />
                    <line x1="18.5" y1="97" x2="18.5" y2="135" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />
                    <line x1="120.5" y1="11" x2="120.5" y2="349" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />
                    <line x1="121" y1="10.5" x2="159" y2="10.5" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />

                    {/* Biseles en Penumbra Escultórica (Inferior y Derecha) */}
                    <line x1="19" y1="135.5" x2="261" y2="135.5" stroke="#1A0D04" strokeWidth="1" opacity="0.60" />
                    <line x1="261.5" y1="97" x2="261.5" y2="135" stroke="#1A0D04" strokeWidth="1" opacity="0.60" />
                    <line x1="159.5" y1="11" x2="159.5" y2="349" stroke="#1A0D04" strokeWidth="1" opacity="0.60" />
                    <line x1="121" y1="349.5" x2="159" y2="349.5" stroke="#1A0D04" strokeWidth="1" opacity="0.60" />

                    {/* 2. Hendidura de Luz Viva estilo Tadao Ando */}
                    <path 
                      d="M 135.5,16 L 144.5,16 L 144.5,111.5 L 256,111.5 L 256,120.5 L 144.5,120.5 L 144.5,344 L 135.5,344 L 135.5,120.5 L 24,120.5 L 24,111.5 L 135.5,111.5 Z" 
                      fill="#D4AF37" 
                      filter="url(#lumen-slit-gold-glow)" 
                      opacity="0.95"
                    />
                    <path 
                      d="M 135.5,16 L 144.5,16 L 144.5,111.5 L 256,111.5 L 256,120.5 L 144.5,120.5 L 144.5,344 L 135.5,344 L 135.5,120.5 L 24,120.5 L 24,111.5 L 135.5,111.5 Z" 
                      fill="#FFFFFF" 
                    />

                    {/* 3. Foco de Luz en el Crucero (Mayor apertura de luz viva) */}
                    <circle cx="140" cy="116" r="24" fill="url(#crucero-lumen-aperture)" filter="url(#lumen-slit-gold-glow)" />
                    <circle cx="140" cy="116" r="17" fill="#E5C158" opacity="0.85" filter="url(#lumen-slit-gold-glow)" />
                    <circle cx="140" cy="116" r="14" fill="#FFFFFF" opacity="0.95" />
                    <circle cx="140" cy="116" r="7" fill="#FFFFFF" />
                    <polygon points="140,76 143.5,116 140,156 136.5,116" fill="#FFFFFF" opacity="0.95" />
                    <polygon points="100,116 140,119.5 180,116 140,112.5" fill="#FFFFFF" opacity="0.95" />
                  </g>

                  {/* ════════════════════════════════════════════════════════
                      MODO OSCURO - LUZ CENITAL + SOMBRA PROYECTADA
                     ════════════════════════════════════════════════════════ */}
                  <g className="hidden dark:inline">
                    {/* 1. Maderos con Sombra Proyectada Cenital */}
                    <g filter="url(#altar-cast-shadow-cenital-dark)">
                      <rect x="18" y="96" width="244" height="40" rx="3" fill="url(#board-h-dark)" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1" />
                      <rect x="120" y="10" width="40" height="340" rx="3" fill="url(#board-v-dark)" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1" />
                    </g>

                    {/* Biseles Cenitales: Aristas Iluminadas (Superior e Izquierda) */}
                    <line x1="19" y1="96.5" x2="261" y2="96.5" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />
                    <line x1="18.5" y1="97" x2="18.5" y2="135" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />
                    <line x1="120.5" y1="11" x2="120.5" y2="349" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />
                    <line x1="121" y1="10.5" x2="159" y2="10.5" stroke="#E5C158" strokeWidth="1.2" opacity="0.85" />

                    {/* Biseles en Penumbra Escultórica (Inferior y Derecha) */}
                    <line x1="19" y1="135.5" x2="261" y2="135.5" stroke="#45454C" strokeWidth="1" opacity="0.60" />
                    <line x1="261.5" y1="97" x2="261.5" y2="135" stroke="#45454C" strokeWidth="1" opacity="0.60" />
                    <line x1="159.5" y1="11" x2="159.5" y2="349" stroke="#45454C" strokeWidth="1" opacity="0.60" />
                    <line x1="121" y1="349.5" x2="159" y2="349.5" stroke="#45454C" strokeWidth="1" opacity="0.60" />

                    {/* 2. Hendidura de Luz Viva estilo Tadao Ando */}
                    <path 
                      d="M 135.5,16 L 144.5,16 L 144.5,111.5 L 256,111.5 L 256,120.5 L 144.5,120.5 L 144.5,344 L 135.5,344 L 135.5,120.5 L 24,120.5 L 24,111.5 L 135.5,111.5 Z" 
                      fill="#E5C158" 
                      filter="url(#lumen-slit-gold-glow)" 
                      opacity="0.95"
                    />
                    <path 
                      d="M 135.5,16 L 144.5,16 L 144.5,111.5 L 256,111.5 L 256,120.5 L 144.5,120.5 L 144.5,344 L 135.5,344 L 135.5,120.5 L 24,120.5 L 24,111.5 L 135.5,111.5 Z" 
                      fill="#FFFFFF" 
                    />

                    {/* 3. Foco de Luz en el Crucero (Mayor apertura de luz viva) */}
                    <circle cx="140" cy="116" r="24" fill="url(#crucero-lumen-aperture)" filter="url(#lumen-slit-gold-glow)" />
                    <circle cx="140" cy="116" r="17" fill="#E5C158" opacity="0.85" filter="url(#lumen-slit-gold-glow)" />
                    <circle cx="140" cy="116" r="14" fill="#FFFFFF" opacity="0.95" />
                    <circle cx="140" cy="116" r="7" fill="#FFFFFF" />
                    <polygon points="140,76 143.5,116 140,156 136.5,116" fill="#FFFFFF" opacity="0.95" />
                    <polygon points="100,116 140,119.5 180,116 140,112.5" fill="#FFFFFF" opacity="0.95" />
                  </g>
                </svg>
              </div>

              {/* TRÍPTICO DEVOCIONAL - Santo Patrono, Cirio Pascual y Advocación Mariana */}
              <div className="relative z-20 grid grid-cols-3 items-end gap-3 w-full py-2">
                {/* Lado Izquierdo: Santo Patrono */}
                <div className="flex flex-col items-center justify-end h-full">
                  {/* Hornacina / Arco interactivo simétrico */}
                  <div 
                    className="w-[115px] sm:w-[138px] aspect-[3/4] bg-[#27272A] border border-[#78530D]/40 dark:border-[#D4AF37]/30 rounded-t-full flex items-center justify-center hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all shadow-xl relative overflow-hidden cursor-pointer active:scale-95 transition-transform group"
                    onClick={() => setSaintPickerType('patron')}
                    role="button"
                    tabIndex={0}
                    title={`Toca para cambiar Santo Patrono (${formatSaintTitle(patronTitle, locale)})`}
                  >
                    <LiturgicalImage 
                      src={patronImageUrl || '/images/saint_default.jpg'} 
                      alt={formatSaintTitle(patronTitle, locale)} 
                      className="object-cover w-full h-full"
                      containerClassName="rounded-t-full w-full h-full"
                    />
                    {/* Micro-icono minimalista en dorado */}
                    <div 
                      className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-black/70 border border-[#D4AF37]/60 text-[#D4AF37] flex items-center justify-center shadow-md backdrop-blur-xs pointer-events-none group-hover:scale-110 transition-transform"
                      title={resolveDictionaryText(dict.Altar, 'change_devotion', 'Cambiar devoción', locale)}
                    >
                      <Pencil size={11} className="text-[#D4AF37]" />
                    </div>
                  </div>
                   
                  {/* Título debajo del arco sin truncar con altura uniforme */}
                  <button
                    type="button"
                    onClick={() => handleGoToFicha('patron')}
                    className="text-center text-sm sm:text-[15px] font-serif font-medium leading-snug text-[#111113] dark:text-[#F4F4F5] min-h-[2.75rem] flex items-center justify-center mt-2 w-full max-w-[115px] sm:max-w-[138px] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors cursor-pointer"
                    title={`Ver ficha devocional de ${formatSaintTitle(patronTitle, locale)}`}
                  >
                    {formatSaintTitle(patronTitle, locale)}
                  </button>
                </div>

                {/* Centro: Cirio Pascual (Eje Sagrado del Altar bajo la Cruz) */}
                <div className="flex flex-col items-center justify-end h-full">
                  {/* Cirio Pascual: Conexión sagrada con el eje del altar */}
                  <div 
                    onClick={() => {
                      if (activeCandle || candleLitVisual) {
                        handleOpenVigilModal();
                      } else if (candleLinked) {
                        handleDirectCandleLight();
                      } else {
                        openIntentions('cirio');
                      }
                    }}
                    onContextMenu={(e) => e.preventDefault()}
                    style={{ WebkitTouchCallout: 'none' }}
                    role="button"
                    tabIndex={0}
                    className="flex flex-col items-center relative z-10 select-none touch-none touch-callout-none [-webkit-touch-callout:none] cursor-pointer active:scale-95 transition-transform"
                    title={
                      activeCandle || candleLitVisual
                        ? (dict.Altar?.vigil_sheet_title || "Ficha de Vigilia Activa")
                        : candleLinked
                        ? "Toca para encender tu Cirio"
                        : undefined
                    }
                  >
                    {/* Faro dorado suave que invita a tocar el Cirio cuando la ofrenda está lista */}
                    {candleLinked && !candleLitVisual && !candleEmber && (
                      <div 
                        aria-hidden="true" 
                        className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#D4AF37]/35 blur-xs animate-ping pointer-events-none" 
                      />
                    )}

                    {/* Resplandor cálido gradual durante la pulsación de reverencia */}
                    {candleHoldProgress > 0 && !candleLitVisual && (
                      <div 
                        aria-hidden="true"
                        className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full pointer-events-none transition-all duration-75"
                        style={{
                          background: `radial-gradient(circle, rgba(212,175,55,${0.25 + candleHoldProgress * 0.75}) 0%, rgba(245,158,11,${candleHoldProgress * 0.6}) 40%, transparent 75%)`,
                          filter: `blur(${4 + candleHoldProgress * 6}px)`,
                          transform: `translateX(-50%) scale(${0.8 + candleHoldProgress * 0.5})`
                        }}
                      />
                    )}

                    {candleLitVisual && (
                      <div className="relative w-6 h-8 sm:w-8 sm:h-12 mb-1 flex items-center justify-center">
                        <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-md opacity-60 dark:opacity-40 animate-pulse shadow-[0_0_20px_rgba(212,175,55,0.7)] dark:shadow-[0_0_25px_rgba(212,175,55,0.4)]"></div>
                        <div className="absolute bottom-0 left-1/2 w-3.5 h-7 sm:w-4 sm:h-8.5 bg-gradient-to-t from-amber-600 via-yellow-500 to-yellow-100 rounded-[50%_50%_20%_20%] origin-bottom animate-flicker shadow-[0_0_12px_rgba(245,158,11,0.85)]"></div>
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.45)_0%,rgba(212,175,55,0)_70%)] pointer-events-none"></div>
                      </div>
                    )}
                    {candleEmber && (
                      <div aria-hidden="true" className="relative w-6 h-7 sm:h-10 mb-1 flex items-end justify-center">
                        <div className="w-2 h-2 rounded-full bg-orange-600 blur-[1px] animate-pulse shadow-[0_0_10px_rgba(234,88,12,0.8)]"></div>
                      </div>
                    )}
                    {!candleLitVisual && !candleEmber && <div className="h-7 sm:h-10"></div>}
                    
                    <div className="w-8 sm:w-10 h-14 sm:h-20 bg-gradient-to-b from-[#FFFDF9] to-[#E5DFD3] dark:bg-[#1C1C20] dark:from-[#1C1C20] dark:to-[#1C1C20] rounded-t-sm shadow-[0_4px_16px_rgba(212,175,55,0.25)] dark:shadow-[0_0_12px_rgba(212,175,55,0.15)] relative flex flex-col items-center justify-center border border-[#D8D0C0] dark:border-[#D4AF37]/40">
                       <span className="text-[#8c1c13] dark:text-[#D4AF37] font-serif text-xs sm:text-sm leading-none mb-0.5 font-bold">Α</span>
                       <svg width="12" height="16" viewBox="0 0 22 34" fill="none" className="text-[#8c1c13] dark:text-[#D4AF37] my-0.5 sm:w-[14px] sm:h-[20px]">
                         <rect x="10" y="0" width="2" height="34" fill="currentColor" />
                         <rect x="2" y="10" width="18" height="2" fill="currentColor" />
                       </svg>
                       <span className="text-[#8c1c13] dark:text-[#D4AF37] font-serif text-xs sm:text-sm leading-none mt-0.5 font-bold">Ω</span>
                    </div>
                  </div>

                  {/* Espacio para igualar la línea base del título de los santos */}
                  <div className="min-h-[2.75rem] mt-2 flex items-center justify-center pointer-events-none" aria-hidden="true" />
                </div>

                {/* Lado Derecho: Advocación Mariana */}
                <div className="flex flex-col items-center justify-end h-full">
                  {/* Hornacina / Arco interactivo simétrico */}
                  <div 
                    className="w-[115px] sm:w-[138px] aspect-[3/4] bg-[#27272A] border border-[#78530D]/40 dark:border-[#D4AF37]/30 rounded-t-full flex items-center justify-center hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all shadow-xl relative overflow-hidden cursor-pointer active:scale-95 transition-transform group"
                    onClick={() => setSaintPickerType('marian')}
                    role="button"
                    tabIndex={0}
                    title={`Toca para cambiar Advocación Mariana (${formatSaintTitle(marianTitle, locale)})`}
                  >
                    <LiturgicalImage 
                      src={marianImageUrl || '/images/marian_default.jpg'} 
                      alt={formatSaintTitle(marianTitle, locale)} 
                      className="object-cover w-full h-full"
                      containerClassName="rounded-t-full w-full h-full"
                    />
                    {/* Micro-icono minimalista en dorado */}
                    <div 
                      className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-black/70 border border-[#D4AF37]/60 text-[#D4AF37] flex items-center justify-center shadow-md backdrop-blur-xs pointer-events-none group-hover:scale-110 transition-transform"
                      title={resolveDictionaryText(dict.Altar, 'change_devotion', 'Cambiar devoción', locale)}
                    >
                      <Pencil size={11} className="text-[#D4AF37]" />
                    </div>
                  </div>
                   
                  {/* Título debajo del arco sin truncar con altura uniforme */}
                  <button
                    type="button"
                    onClick={() => handleGoToFicha('marian')}
                    className="text-center text-sm sm:text-[15px] font-serif font-medium leading-snug text-[#111113] dark:text-[#F4F4F5] min-h-[2.75rem] flex items-center justify-center mt-2 w-full max-w-[115px] sm:max-w-[138px] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors cursor-pointer"
                    title={`Ver ficha devocional de ${formatSaintTitle(marianTitle, locale)}`}
                  >
                    {formatSaintTitle(marianTitle, locale)}
                  </button>
                </div>
              </div>
            </div>

            {/* Bloque de Acciones Principales del Altar */}
            <div className="flex flex-col gap-3 w-full max-w-xs sm:max-w-sm lg:max-w-md z-10 mt-3 sm:mt-4">
              {/* Botón 1: Cirio Pascual / Lámpara Votiva con Ritual Táctil de Reverencia (3.5s) */}
              <div className="flex flex-col gap-1 w-full">
                {candleEmber && (
                  <div role="status" className="w-full rounded-2xl bg-[#18181B] border-2 border-orange-500/60 p-4 flex flex-col gap-3 text-center shadow-md">
                    <p className="font-serif text-lg font-bold leading-snug text-[#F4F4F5]">{rt.emberTitle}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setNavigatingState(true);
                        if (activeNovena?.mode === 'rosary_plus_novena') {
                          const saintName = getLocalizedNovenaSaintName(activeNovena.saintId, locale);
                          router.push(`/${locale}/rezo?from=novena&day=${candleEmber.day}&saint=${encodeURIComponent(saintName)}`);
                        } else {
                          router.push(`/${locale}/novena?step=prayer`);
                        }
                      }}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-base leading-snug cursor-pointer active:scale-95 transition-transform min-h-[52px]"
                    >
                      {rt.emberButton(candleEmber.day)}
                    </button>
                  </div>
                )}
                {!candleEmber && (
                <div className="flex flex-col gap-2 w-full">
                  {/* Banner guía cuando la ofrenda está lista para encenderse */}
                  {candleLinked && !candleLitVisual && !candleEmber && (
                    <div className="w-full text-center py-2 px-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-sm font-serif font-semibold text-[#78530D] dark:text-[#E5C158] animate-in fade-in duration-200 shadow-2xs inline-flex items-center justify-center gap-1.5">
                      <Sparkles size={15} className="shrink-0" />
                      <span>{resolveDictionaryText(dict.Altar, 'intention_ready_candle', 'Intención lista para el Cirio', locale)}</span>
                    </div>
                  )}

                  <button 
                    type="button"
                    onClick={() => {
                      if (activeCandle || candleLitVisual) {
                        handleOpenVigilModal();
                      } else if (candleLinked) {
                        handleDirectCandleLight();
                      } else {
                        openIntentions('cirio');
                      }
                    }}
                    onPointerDown={startCandleHold}
                    onPointerUp={cancelCandleHold}
                    onPointerLeave={cancelCandleHold}
                    onPointerCancel={cancelCandleHold}
                    onContextMenu={(e) => e.preventDefault()}
                    style={{ WebkitTouchCallout: 'none' }}
                    className={`w-full py-3 px-4 rounded-xl sm:rounded-2xl font-bold text-[15px] sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 min-h-[48px] sm:min-h-[52px] shadow-sm select-none touch-none touch-callout-none [-webkit-touch-callout:none] relative overflow-hidden ${
                      candleLitVisual
                        ? "bg-[#78530D]/15 dark:bg-[#D4AF37]/20 border-2 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:bg-[#78530D]/25 dark:hover:bg-[#D4AF37]/30"
                        : candleLinked
                        ? "bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold shadow-[0_0_28px_rgba(212,175,55,0.7)] ring-2 ring-[#78530D] dark:ring-[#D4AF37] animate-pulse"
                        : "bg-[#D4AF37] hover:bg-[#C59F2D] text-[#111113] font-bold shadow-[0_4px_18px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_24px_rgba(212,175,55,0.45)]"
                    }`}
                    aria-label={dict.Altar?.light_candle || rt.light}
                  >
                    {/* Anillo de progreso en bronce para interacción de reverencia */}
                    <div className="relative flex items-center justify-center shrink-0">
                      <svg className="w-8 h-8 -rotate-90 pointer-events-none" viewBox="0 0 36 36">
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          className="text-black/15 dark:text-black/20"
                        />
                        {candleHoldProgress > 0 && !candleLitVisual && (
                          <circle
                            cx="18"
                            cy="18"
                            r="15"
                            fill="none"
                            stroke="#78530D"
                            strokeWidth="3.2"
                            strokeDasharray={2 * Math.PI * 15}
                            strokeDashoffset={2 * Math.PI * 15 * (1 - candleHoldProgress)}
                            strokeLinecap="round"
                            className="dark:stroke-[#D4AF37] drop-shadow-[0_0_6px_rgba(212,175,55,0.8)]"
                          />
                        )}
                      </svg>
                      <Flame 
                        size={18} 
                        className={`absolute ${candleLitVisual ? "text-amber-500 fill-amber-500 animate-pulse" : "text-[#111113] fill-[#111113]/20"}`}
                      />
                    </div>

                    <span>
                      {candleLitVisual 
                        ? rt.lit 
                        : isHoldingCandle
                        ? `${rt.holding} ${Math.round(candleHoldProgress * 100)}%`
                        : candleLinked
                        ? (stripLeadingEmoji(dict.Altar?.tap_to_light) || "Toca para Encender tu Cirio")
                        : (stripLeadingEmoji(dict.Altar?.light_candle) || rt.light)}
                    </span>
                  </button>

                  {/* Puente Inmediato: Invitación cálida de un solo toque tras encender el cirio */}
                  {candleLitVisual && !candleEmber && (
                    <div className="w-full mt-3 p-3.5 sm:p-4 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 flex flex-col gap-2.5 text-center shadow-sm animate-in fade-in duration-300">
                      {activeCandleText && (
                        <div className="flex items-center justify-center gap-1.5 text-sm text-[#78530D] dark:text-[#E5C158] font-serif italic">
                          <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500 shrink-0 animate-pulse" />
                          <span className="line-clamp-2">&quot;{activeCandleText}&quot;</span>
                        </div>
                      )}
                      <p className="text-sm font-serif leading-relaxed text-[#78530D] dark:text-[#E5C158]">
                        {dict.Altar?.post_lighting_circle_invite || "¿Oras por un ser querido o tu comunidad? Convierte esta intención en una Capilla Íntima y compártela para que enciendan su cirio junto al tuyo."}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setCapillaModalOpen(true);
                        }}
                        className="w-full py-2.5 px-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-sm transition-all duration-200 inline-flex items-center justify-center text-center gap-2 cursor-pointer active:scale-95 shadow-sm leading-snug"
                      >
                        <Flame size={15} className="text-[#111113] fill-[#111113] shrink-0" />
                        <span>{stripLeadingEmoji(dict.Altar?.post_lighting_circle_btn) || "Crear Capilla Íntima"}</span>
                      </button>
                    </div>
                  )}

                  {/* Acceso sobrio con el Cirio Apagado para iniciar directamente una Capilla Íntima */}
                  {!candleLitVisual && !candleEmber && (
                    <button
                      type="button"
                      onClick={() => {
                        setCapillaModalOpen(true);
                      }}
                      className="w-full mt-3 py-2.5 px-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/10 hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] font-semibold text-sm inline-flex items-center justify-center text-center gap-2 cursor-pointer active:scale-95 transition-all shadow-2xs leading-snug"
                    >
                      <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500 shrink-0" />
                      <span>{stripLeadingEmoji(dict.Altar?.capilla_unlit_action) || "Crear Capilla Íntima"}</span>
                    </button>
                  )}
                </div>
                )}

                {/* Indicador de intención activa vinculada al Cirio (solo si ya fue seleccionada) */}
                {candleLinked && !candleLitVisual && !candleEmber && (
                  <div className="flex flex-col items-center gap-1.5 text-center px-1 select-none [-webkit-touch-callout:none] mt-1">
                    <p className="text-sm font-serif leading-relaxed text-[#78530D] dark:text-[#E5C158]">
                      {rt.linked(candleLinked.text)}
                    </p>
                    {isNovenaBoundIntention(candleLinked.text) && (
                      <p className="text-sm font-serif leading-relaxed text-[#3F3F46] dark:text-[#E4E4E7]">
                        {rt.novenaNotice}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => openIntentions('cirio')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#78530D] dark:text-[#E5C158] underline underline-offset-2 cursor-pointer active:scale-95 transition-transform"
                    >
                      <Pencil size={13} />
                      <span>{t('sheet_title')}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Botón 2: Santo Rosario - Casado con el motor de intercesión */}
              <button 
                onClick={() => {
                  if (activeRosary && activeRosary.currentStepIndex > 0) {
                    setRosaryResumeModalOpen(true);
                  } else {
                    openIntentions('rosario');
                  }
                }} 
                className="w-full py-3 px-4 rounded-xl sm:rounded-2xl font-semibold text-[15px] sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] shadow-sm min-h-[48px] sm:min-h-[52px]"
              >
                <RosaryIcon size={20} className="text-[#78530D] dark:text-[#E5C158]" />
                {activeRosary && activeRosary.currentStepIndex > 0 ? (
                  <span className="lining-nums tabular-nums">
                    {(dict.Altar?.continue_rosary_mystery || 'Continuar Santo Rosario • Misterio {mystery}').replace(
                      '{mystery}',
                      String(getMysteryNumberFromStep(activeRosary.currentStepIndex, activeRosary.totalSteps))
                    )}
                  </span>
                ) : (
                  <span>{dict.Altar?.pray_rosary || "Santo Rosario"}</span>
                )}
              </button>

              {/* Botón 3: Iniciar Novena - Misma jerarquía que Santo Rosario */}
              <button 
                onClick={() => {
                  if (activeNovena) {
                    setNovenaConflictModalOpen(true);
                  } else {
                    openIntentions('novena');
                  }
                }} 
                className="w-full py-3 px-4 rounded-xl sm:rounded-2xl font-semibold text-[15px] sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] shadow-sm min-h-[48px] sm:min-h-[52px]"
              >
                <CalendarClock size={20} className="text-[#78530D] dark:text-[#E5C158]" />
                {activeNovena ? (
                  <span className="lining-nums tabular-nums">
                    {(dict.Altar?.novena_in_progress || 'Novena en Curso • Día {day} de 9').replace(
                      '{day}',
                      String(getNovenaDailyProgress(activeNovena).displayDay)
                    )}
                  </span>
                ) : (
                  <span>{t('start_novena')}</span>
                )}
              </button>

              {/* BANNER DE "COMPROMISO PENDIENTE DE HOY" EN EL ALTAR */}
              {(() => {
                if (activeNovena) {
                  const { displayDay, nextDay, isCompletedToday } = getNovenaDailyProgress(activeNovena);
                  const localizedSaint = getLocalizedNovenaSaintName(activeNovena.saintId, locale);
                  const novenaDisplayTitle = sanitizeNovenaTitle(localizedSaint, locale);
                  const cleanIntention = sanitizeIntentionTitle(activeNovena.intentionTitle);
                  const novenaTargetUrl =
                    activeNovena.mode === 'rosary_plus_novena'
                      ? `/${locale}/rezo?from=novena&day=${displayDay}&saint=${encodeURIComponent(localizedSaint)}`
                      : `/${locale}/novena?step=prayer`;

                  const completedLabelTemplate = dict?.Reminders?.novena_completed_today;
                  const completedTodayText = completedLabelTemplate
                    ? completedLabelTemplate
                        .replace('{day}', String(displayDay))
                        .replace('{nextDay}', String(nextDay))
                    : displayDay >= 9
                    ? (dict?.Reminders?.day_completed
                        ? dict.Reminders.day_completed.replace('{day}', '9')
                        : '✓ Día 9 de 9 completado en paz')
                    : (NOVENA_COMPLETED_TODAY_LABELS[locale] || NOVENA_COMPLETED_TODAY_LABELS.es)(nextDay);

                  return (
                    <div
                      key={activeNovena.id}
                      className="w-full rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/50 p-3 sm:p-3.5 shadow-md flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 animate-in fade-in transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div className="w-9 h-9 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shrink-0">
                          <CalendarClock size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-sm font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                            <span className="lining-nums tabular-nums">
                              {(dict?.Reminders?.day_progress || "Día {day} de {total}")
                                .replace('{day}', String(displayDay))
                                .replace('{total}', '9')}
                            </span>
                            {': '}
                            {novenaDisplayTitle}
                          </p>
                          {cleanIntention && (
                            <span className="text-xs text-[#3F3F46] dark:text-[#D4D4D8] font-serif block mt-0.5 leading-snug line-clamp-1">
                              {cleanIntention}
                            </span>
                          )}
                          {isCompletedToday ? (
                            <span className="text-sm text-emerald-700 dark:text-emerald-300 font-semibold font-serif block mt-0.5 leading-snug lining-nums tabular-nums">
                              {completedTodayText}
                            </span>
                          ) : (
                            <span className="text-sm text-[#78530D] dark:text-[#E5C158] font-semibold font-serif block mt-0.5 leading-snug">
                              {dict?.Reminders?.pending_commitment ||
                                PENDING_COMMITMENT_LABELS[locale] ||
                                PENDING_COMMITMENT_LABELS.es}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 ml-auto sm:ml-0">
                        {!isCompletedToday ? (
                          <button
                            type="button"
                            onClick={() => {
                              setNavigatingState(true);
                              router.push(novenaTargetUrl);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-xs uppercase tracking-wider transition-transform active:scale-95 cursor-pointer shadow-sm flex items-center gap-1"
                          >
                            <span>{dict?.Reminders?.pray_today || "Orar hoy →"}</span>
                          </button>
                        ) : (
                          <span className="text-emerald-700 dark:text-emerald-300 font-serif text-xs font-bold flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-xl">
                            <Check size={13} />
                            <span className="hidden sm:inline">{resolveDictionaryText(dict.Altar, 'completed_label', 'Completado', locale)}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                }

                const pendingOrActive = activeReminders
                  .filter(r => r.enabled && r.type !== 'novena')
                  .map(r => ({ reminder: r, progress: calculateReminderProgress(r) }))
                  .filter(item => !item.progress.isExpired)
                  .sort((a, b) => (a.progress.isCompletedToday === b.progress.isCompletedToday ? 0 : a.progress.isCompletedToday ? 1 : -1));

                if (pendingOrActive.length === 0) return null;
                const { reminder: r, progress } = pendingOrActive[0];
                const isMultiDay = r.type === 'candle';
                const displayTotalDays =
                  isMultiDay && progress.totalDays <= 1 ? 9 : progress.totalDays;
                const displayTitle = sanitizeIntentionTitle(r.title) || r.title;

                return (
                  <div 
                    key={r.id} 
                    className="w-full rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/50 p-3 sm:p-3.5 shadow-md flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 animate-in fade-in transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <div className="w-9 h-9 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shrink-0">
                        <Bell size={18} className={!progress.isCompletedToday ? "animate-bounce" : ""} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif text-sm font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                          {isMultiDay && displayTotalDays > 0 ? (
                            <>
                              <span className="lining-nums tabular-nums">
                                {(dict?.Reminders?.day_progress || "Día {day} de {total}")
                                  .replace('{day}', String(progress.currentDay))
                                  .replace('{total}', String(displayTotalDays))}
                              </span>
                              {': '}
                              {displayTitle}
                            </>
                          ) : (
                            <>{displayTitle}</>
                          )}
                        </p>
                        <span className="text-sm text-[#78530D] dark:text-[#E5C158] font-semibold font-serif block mt-0.5 leading-snug lining-nums tabular-nums">
                          {progress.isCompletedToday
                            ? (dict?.Reminders?.day_completed ? dict.Reminders.day_completed.replace('{day}', String(progress.currentDay)) : `✓ Día ${progress.currentDay} completado en paz`)
                            : (dict?.Reminders?.pending_commitment || PENDING_COMMITMENT_LABELS[locale] || PENDING_COMMITMENT_LABELS.es)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-auto sm:ml-0">
                      {!progress.isCompletedToday ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (r.type === 'candle') {
                              setPersonalIntentionsSheetOpen(true);
                            } else if (r.type === 'devotional_morning') {
                              router.push(`/${locale}/devocionario?turno=manana`);
                            } else if (r.type === 'devotional_evening') {
                              router.push(`/${locale}/devocionario?turno=noche`);
                            } else if (r.type === 'rosary') {
                              router.push(
                                activeRosary && activeRosary.currentStepIndex > 0
                                  ? `/${locale}/rezo?resume=1`
                                  : `/${locale}/rezo`
                              );
                            }
                            markReminderDayCompleted(r.id);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-xs uppercase tracking-wider transition-transform active:scale-95 cursor-pointer shadow-sm flex items-center gap-1"
                        >
                          <span>{dict?.Reminders?.pray_today || "Orar hoy →"}</span>
                        </button>
                      ) : (
                        <span className="text-emerald-700 dark:text-emerald-300 font-serif text-xs font-bold flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-xl">
                          <Check size={13} />
                          <span className="hidden sm:inline">{resolveDictionaryText(dict.Altar, 'completed_label', 'Completado', locale)}</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
            {/* Sello de Comunión Parroquial Discreto */}
            {linkedParish && (
              <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-serif">
                <Church size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>
                  {resolveDictionaryText(dict.Altar, 'in_communion_with', 'En comunión con', locale)}{' '}
                  <strong className="text-[#111113] dark:text-[#F4F4F5] font-semibold">{linkedParish}</strong>
                  {linkedPriest ? ` (${linkedPriest})` : ''}
                </span>
              </div>
            )}
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              COLUMNA DERECHA (MD:COL-SPAN-5)
              Panel Lateral Elegante: Devocionario, Cita Litúrgica e Invitación Sacramental
             ══════════════════════════════════════════════════════════════════ */}
          <div className="w-full max-w-sm sm:max-w-md md:max-w-none md:col-span-5 flex flex-col gap-4 z-10">
            <div className="bg-[#F3EFE6]/60 dark:bg-[#27272A]/50 border border-[#78530D]/25 dark:border-[#D4AF37]/20 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col gap-4 backdrop-blur-xs">
              {/* Encabezado Solemne del Panel */}
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between border-b border-[#E5DFD3] dark:border-[#27272A] pb-3 gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <BookOpen size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <h3 className="font-serif font-bold text-base text-[#111113] dark:text-[#F4F4F5] leading-snug">
                    {DEVOTIONAL_PANEL_TITLES[locale] || DEVOTIONAL_PANEL_TITLES.es}
                  </h3>
                </div>
                <Link
                  href={`/${locale}/devocionario?turno=${dailyPrayerTurn}`}
                  className="text-xs sm:text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/15 px-3 py-1.5 rounded-xl border border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D]/40 dark:hover:border-[#D4AF37]/40 inline-flex items-center justify-center gap-1.5 text-center leading-snug shrink-0 shadow-xs cursor-pointer active:scale-95 transition-all"
                >
                  {dailyPrayerTurn === 'manana' ? (
                    <Sun size={14} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  ) : (
                    <Moon size={14} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  )}
                  <span>
                    {dailyPrayerTurn === 'manana'
                      ? (dict.Altar?.daily_prayer_morning_btn || DAILY_PRAYER_BADGE_LABELS[locale] || DAILY_PRAYER_BADGE_LABELS.es)
                      : (dict.Altar?.daily_prayer_night_btn || DAILY_PRAYER_BADGE_LABELS[locale] || DAILY_PRAYER_BADGE_LABELS.es)}
                  </span>
                </Link>
              </div>

              {/* DÍPTICO DEL DEVOCIONARIO EN EL ALTAR (Mañana y Noche) — DISEÑO SOBRIO Y SIMÉTRICO */}
              <div className="grid grid-cols-2 gap-3 w-full">
                {/* Izquierda: Oración de la Mañana */}
                <Link
                  href={`/${locale}/devocionario?turno=manana`}
                  className="py-3 px-2 rounded-xl sm:rounded-2xl transition-all duration-200 flex flex-col items-center justify-center text-center cursor-pointer active:scale-95 min-h-[86px] shadow-xs bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] hover:border-[#78530D]/40 w-full"
                  title={dict.Devocionario?.morning_title || "Oración de la Mañana"}
                >
                  <div className="w-7 h-7 rounded-full bg-[#EAE4D7] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center mb-1.5 shrink-0 shadow-xs mx-auto">
                    <Sun size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                  </div>
                  <span className="font-semibold font-serif text-sm sm:text-base leading-tight text-center px-1 text-[#111113] dark:text-[#F4F4F5] w-full block">
                    {dict.Devocionario?.morning_title || "Oración de la Mañana"}
                  </span>
                  <span className="text-sm font-sans mt-1 text-center text-[#3F3F46] dark:text-[#E4E4E7] w-full block">
                    {dict.Devocionario?.morning_subtitle || "Al despertar"}
                  </span>
                </Link>

                {/* Derecha: Oración de la Noche */}
                <Link
                  href={`/${locale}/devocionario?turno=noche`}
                  className="py-3 px-2 rounded-xl sm:rounded-2xl transition-all duration-200 flex flex-col items-center justify-center text-center cursor-pointer active:scale-95 min-h-[86px] shadow-xs bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] hover:border-[#78530D]/40 w-full"
                  title={dict.Devocionario?.night_title || "Oración de la Noche"}
                >
                  <div className="w-7 h-7 rounded-full bg-[#EAE4D7] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center mb-1.5 shrink-0 shadow-xs mx-auto">
                    <Moon size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                  </div>
                  <span className="font-semibold font-serif text-sm sm:text-base leading-tight text-center px-1 text-[#111113] dark:text-[#F4F4F5] w-full block">
                    {dict.Devocionario?.night_title || "Oración de la Noche"}
                  </span>
                  <span className="text-sm font-sans mt-1 text-center text-[#3F3F46] dark:text-[#E4E4E7] w-full block">
                    {dict.Devocionario?.night_subtitle || "Antes de dormir"}
                  </span>
                </Link>
              </div>

              {/* VERSÍCULO DEL EVANGELIO DEL DÍA + INFORMACIÓN LITÚRGICA UNIFICADA */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D6CFC2] dark:border-[#3F3F46] flex flex-col gap-3.5 shadow-sm">
                {/* Cabecera Litúrgica Unificada: Tiempo Litúrgico Completo y Color Oficial */}
                {liveLiturgy && (
                  <div className="w-full flex flex-col gap-2.5 pb-3 border-b border-black/10 dark:border-white/10">
                    <div className="flex items-start gap-2.5 min-w-0 w-full">
                      {/* Orbe litúrgico con sutil aura palpitante (nunca cortado) */}
                      <div className="relative flex items-center justify-center shrink-0 w-4 h-4 mt-1 ml-0.5" aria-hidden="true">
                        <span 
                          className="absolute w-full h-full rounded-full animate-ping opacity-35"
                          style={{ backgroundColor: liveLiturgy.hex }}
                        />
                        <span 
                          className="relative w-2.5 h-2.5 rounded-full shadow-xs ring-2 ring-black/5 dark:ring-white/10"
                          style={{ backgroundColor: liveLiturgy.hex }}
                        />
                      </div>

                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm sm:text-[15px] font-semibold text-[#78530D] dark:text-[#E5C158] font-serif leading-snug">
                          {liveLiturgy.seasonName} {liveLiturgy.celebrationRank ? `• ${liveLiturgy.celebrationRank}` : ""}
                        </span>
                        <span className="text-sm sm:text-[15px] font-serif font-semibold text-[#111113] dark:text-[#F4F4F5] leading-snug mt-0.5">
                          {liveLiturgy.celebrationTitle}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLiturgyModalOpen(true)}
                      className="w-full max-w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl text-left whitespace-normal leading-snug text-sm font-semibold bg-[#78530D]/10 text-[#78530D] border border-[#78530D]/30 dark:bg-[#D4AF37]/15 dark:text-[#E5C158] dark:border-[#D4AF37]/35 cursor-pointer transition-all active:scale-98 shadow-2xs"
                      title="Conocer el significado del tiempo litúrgico y del color en la Iglesia Católica"
                    >
                      <span className="leading-snug">{liveLiturgy.colorName[locale] || liveLiturgy.colorName.es}</span>
                      <span className="shrink-0 font-bold underline underline-offset-2">
                        {LEARN_MORE_LABELS[locale] || LEARN_MORE_LABELS.es}
                      </span>
                    </button>
                  </div>
                )}

                {/* Subcabecera del Evangelio con Cita */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                  <span className="text-sm sm:text-[15px] uppercase tracking-wider font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-[#78530D] dark:text-[#E5C158] shrink-0" />
                    <span className="leading-snug">{dict.Altar?.gospel_of_day || GOSPEL_OF_DAY_LABELS[locale] || GOSPEL_OF_DAY_LABELS.es}</span>
                  </span>
                  <span className="text-sm font-mono font-semibold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-2.5 py-1 rounded-md border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap shrink-0 shadow-2xs lining-nums tabular-nums">
                    {dailyGospel.citation}
                  </span>
                </div>

                {/* Versículo del Evangelio en Tipografía Serif Amplia e Itálica */}
                {formatQuotedDevotionalText(dailyGospel.verse, '"', '"') && (
                  <p className="font-serif italic text-lg sm:text-xl text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                    {formatQuotedDevotionalText(dailyGospel.verse, '"', '"')}
                  </p>
                )}

                {/* Pie con Referencia Bíblica y Botón Estado del Día */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10 flex-wrap">
                  <span className="text-[15px] font-semibold text-[#78530D] dark:text-[#E5C158] lining-nums tabular-nums">
                    {dailyGospel.book} ({dailyGospel.citation})
                  </span>

                  <button
                    type="button"
                    onClick={() => setDailyStatusModalOpen(true)}
                    className="min-h-[44px] flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl border border-[#78530D]/50 dark:border-[#D4AF37]/50 bg-[#78530D]/10 hover:bg-[#78530D]/20 text-[#78530D] dark:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/25 dark:text-[#E5C158] font-serif text-sm sm:text-[15px] font-semibold uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-xs"
                    title={resolveDictionaryText(dict.Altar, 'create_vertical_image_title', 'Crear imagen vertical para compartir', locale)}
                  >
                    <Smartphone size={15} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                    <span className="lining-nums tabular-nums">{stripLeadingEmoji(dict.Altar?.daily_status_btn) || "Estado del Día (9:16)"}</span>
                  </button>
                </div>
                <CatholicScriptureBanner verseId="jn8_12" locale={locale} className="mt-3" />
              </div>

              {/* Botón formativo discreto para conocer el santuario y sus recursos de oración */}
              <div className="flex justify-center w-full my-0.5">
                <button
                  type="button"
                  onClick={() => setToolsGuideModalOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-full bg-[#78530D]/10 hover:bg-[#78530D]/20 border border-[#78530D]/40 dark:bg-[#D4AF37]/10 dark:hover:bg-[#D4AF37]/20 dark:border-[#D4AF37]/35 text-sm font-medium text-[#78530D] dark:text-[#E5C158] transition-all active:scale-95 cursor-pointer shadow-xs"
                  title="Conoce el sentido sagrado y litúrgico del santuario de LumenPax"
                >
                  <Info size={15} className="text-[#78530D] dark:text-[#E5C158]" />
                  <span>{dict.Altar?.discover_tools || "Guía y Sentido del Santuario"}</span>
                </button>
              </div>
              
              {/* Acceso a Mis Peticiones Personales */}
              <div className="w-full">
                <button 
                  type="button"
                  onClick={() => setPersonalIntentionsSheetOpen(true)} 
                  className="w-full py-2.5 px-3 text-sm font-semibold uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors inline-flex items-center justify-center gap-2 rounded-xl bg-white/60 dark:bg-[#18181b] border border-black/15 dark:border-white/15 hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 cursor-pointer min-h-[44px] shadow-xs active:scale-95 text-center leading-snug"
                  title={t('my_petitions')}
                >
                  <ListTodo size={15} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                  <span className="break-words">{t('my_petitions')} ({personalIntentions.length})</span>
                </button>
              </div>

              {/* Invitación Sacramental Solemne */}
              <div className="w-full text-center p-4 sm:p-5 rounded-2xl bg-[#F3EFE6] dark:bg-white/5 border border-[#D6CFC2] dark:border-[#D4AF37]/25 shadow-xs">
                <h4 className="text-lg font-serif font-semibold text-[#78530D] dark:text-[#E5C158] leading-snug">
                  {dict.Altar?.sacramental_call_title || "La gracia sacramental te espera en el templo físico."}
                </h4>
                <p className="text-base font-serif text-[#111113] dark:text-[#F4F4F5] leading-relaxed mt-2 max-w-md mx-auto">
                  {dict.Altar?.sacramental_call_desc || "LumenPax acompaña tu oración cotidiana, pero la plenitud de la vida cristiana vive en la Santa Misa, la Sagrada Comunión y el Sacramento de la Reconciliación (Confesión)."}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={handleLocateNearbyChurch}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] text-[15px] font-semibold text-[#78530D] dark:text-[#E5C158] hover:text-amber-950 dark:hover:text-[#F3EFE6] bg-[#78530D]/10 hover:bg-[#78530D]/20 dark:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/25 border border-[#78530D]/50 dark:border-[#D4AF37]/50 px-4 py-2 rounded-full transition-all active:scale-95 shadow-xs cursor-pointer"
                  >
                    <MapPin size={16} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                    <span>{stripLeadingEmoji(dict.Altar?.find_church_btn) || "Buscar Iglesia Católica Cercana"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfessionModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] text-[15px] font-semibold text-[#78530D] dark:text-[#E5C158] hover:text-amber-950 dark:hover:text-[#F3EFE6] bg-[#78530D]/10 hover:bg-[#78530D]/20 dark:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/25 border border-[#78530D]/50 dark:border-[#D4AF37]/50 px-4 py-2 rounded-full transition-all active:scale-95 shadow-xs cursor-pointer"
                    title="Examen de Conciencia Breve estructurado según los 10 Mandamientos y el Catecismo"
                  >
                    <Feather size={16} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                    <span>{stripLeadingEmoji(CONFESSION_BTN_LABELS[locale] || CONFESSION_BTN_LABELS.es)}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* MODAL 2: SELECTOR VISUAL DE SANTOS Y ADVOCACIONES */}
      {saintPickerType && (
        <div className="fixed inset-0 z-[130] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain pointer-events-auto">
          <div className="absolute inset-0" onClick={handleCloseSaintPicker}></div>
          
          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] w-full max-w-md md:max-w-lg border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] overscroll-contain flex flex-col z-10">
            <div className="flex items-start justify-between gap-3 w-full mb-3">
              <div className="min-w-0">
                <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold mb-1">
                  {saintPickerType === 'patron' ? t('patron_saint') : t('marian_devotion')}
                </h3>
                <p className="text-[#4A463F] dark:text-[#D4D4D8] text-sm">
                  {saintPickerType === 'patron' 
                    ? t('choose_patron') 
                    : t('choose_marian')}
                </p>
              </div>
              <button 
                type="button"
                onClick={handleCloseSaintPicker} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
              >
                <X size={18} />
              </button>
            </div>

            {/* BARRA DE BÚSQUEDA Y ENTRADA PERSONALIZADA ARRIBA */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (customSaintText.trim()) selectSaint(customSaintText.trim());
              }}
              className="mb-3 flex gap-2 shrink-0"
            >
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A463F] dark:text-[#D4D4D8] pointer-events-none" />
                <input
                  type="text"
                  value={customSaintText}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCustomSaintText(val);
                    startSaintSearchTransition(() => {
                      setSaintSearchQuery(val);
                    });
                  }}
                  placeholder={
                    saintPickerType === 'patron'
                      ? resolveDictionaryText(dict.Altar, 'search_saint_placeholder', 'Buscar santo o santa...', locale)
                      : resolveDictionaryText(dict.Altar, 'search_marian_placeholder', 'Buscar advocación mariana...', locale)
                  }
                  className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl pl-9 pr-9 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#5A5449] dark:placeholder:text-zinc-400 focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]"
                  autoFocus
                />
                {isSaintSearchPending ? (
                  <Loader2 size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78530D] dark:text-[#D4AF37] animate-spin pointer-events-none" />
                ) : customSaintText ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomSaintText('');
                      startSaintSearchTransition(() => setSaintSearchQuery(''));
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] p-1 cursor-pointer transition-colors"
                    title="Limpiar búsqueda"
                  >
                    <X size={14} />
                  </button>
                ) : null}
              </div>
              <button
                type="submit"
                disabled={!customSaintText.trim()}
                className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold disabled:opacity-40 cursor-pointer transition-all active:scale-95 shrink-0"
              >
                {t('choose_btn') || "Elegir"}
              </button>
            </form>
            
            <div className="overflow-y-auto overscroll-contain flex-1 pr-1 flex flex-col gap-2 mb-2">
              <div 
                className={`grid grid-cols-1 sm:grid-cols-2 gap-2 transition-opacity ${
                  isSaintSearchPending ? 'opacity-50' : 'opacity-100'
                }`}
              >
                {(() => {
                  const query = saintSearchQuery.trim();
                  const rawDbList = safeSaints.filter(s => 
                    saintPickerType === 'patron' ? s.category !== 'mariana' : s.category === 'mariana'
                  );
                  const popularList = saintPickerType === 'patron' ? POPULAR_PATRONS : POPULAR_MARIAN;

                  if (rawDbList.length > 0) {
                    // Orden de prioridad fijo: San Pío de primero en Santos; Nuestra Señora del Socorro de primera en Marianas
                    const dbList = applyPinnedSaintsOrder(rawDbList, saintPickerType === 'patron' ? 'santos' : 'mariana');
                    const filteredDb = query
                      ? fuzzySearchSaints(dbList, query, locale)
                      : dbList;

                    return (
                      <>
                        {query && (
                          <div className="col-span-1 sm:col-span-2">
                            <SearchFeedbackBar
                              totalResults={filteredDb.length}
                              query={query}
                              isPending={isSaintSearchPending}
                              onClear={() => {
                                setCustomSaintText('');
                                startSaintSearchTransition(() => setSaintSearchQuery(''));
                              }}
                              labelSingular={resolveDictionaryText(dict.Altar, 'devotions_found_singular', 'devoción encontrada', locale)}
                              labelPlural={resolveDictionaryText(dict.Altar, 'devotions_found_plural', 'devociones encontradas', locale)}
                            />
                          </div>
                        )}
                        {filteredDb.length === 0 ? (
                          <div className="col-span-1 sm:col-span-2 text-center py-6 px-3 text-sm text-[#3F3F46] dark:text-[#E4E4E7] bg-black/5 dark:bg-white/5 rounded-2xl border border-dashed border-black/15 dark:border-white/15 search-result-item">
                            <p className="mb-1 font-serif text-base font-bold text-[#111113] dark:text-[#F4F4F5]">
                              {resolveDictionaryText(dict.Altar, 'no_catalog_results', 'No se encontraron resultados en el catálogo.', locale)}
                            </p>
                            <p className="mb-3 leading-relaxed">
                              {resolveDictionaryText(dict.Altar, 'press_choose_custom', 'Presiona para elegir como personalizado', locale)}: &ldquo;{customSaintText.trim()}&rdquo;
                            </p>
                            <button
                              type="button"
                              onClick={() => selectSaint(customSaintText.trim())}
                              className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
                            >
                              {t('choose_btn') || resolveDictionaryText(dict.Altar, 'save_name', 'Elegir', locale)} &ldquo;{customSaintText.trim()}&rdquo;
                            </button>
                          </div>
                        ) : (
                          filteredDb.map((saint, index) => {
                            const trans = saint.saints_translations?.[0];
                            const title = formatSaintTitle(trans?.title || saint.title, locale);

                            return (
                              <button
                                key={saint.id}
                                onClick={() => selectSaint(saint)}
                                style={{ animationDelay: `${Math.min(index * 20, 200)}ms` }}
                                className="search-result-item p-3 text-left rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-[#D6CFC2] dark:border-zinc-700 hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] transition-all active:scale-95 flex items-center gap-2.5 cursor-pointer py-3 h-auto min-h-[48px]"
                              >
                                {saint.image_url ? (
                                  <img src={saint.image_url} alt={title} className="w-6 h-6 rounded-full object-cover shrink-0" />
                                ) : (
                                  <div className="w-6 h-6 rounded-full bg-[#FDFBF7] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                                    {saintPickerType === 'patron' ? (
                                      <User size={13} className="text-[#78530D] dark:text-[#E4E4E7]" />
                                    ) : (
                                      <Crown size={13} className="text-[#78530D] dark:text-[#E4E4E7]" />
                                    )}
                                  </div>
                                )}
                                <span className="line-clamp-2 whitespace-normal text-left leading-snug flex-1">
                                  <SearchHighlight text={title} query={query} />
                                </span>
                              </button>
                            );
                          })
                        )}
                      </>
                    );
                  }

                  const filteredPopular = query
                    ? fuzzySearchStrings(popularList, query, locale)
                    : popularList;

                  if (filteredPopular.length === 0) {
                    return (
                      <div className="col-span-1 sm:col-span-2 text-center py-6 text-sm text-[#3F3F46] dark:text-[#E4E4E7] search-result-item">
                        <p className="mb-1 font-medium text-[#111113] dark:text-[#F4F4F5]">
                          {resolveDictionaryText(dict.Altar, 'no_catalog_results', 'No se encontraron resultados en el catálogo.', locale)}
                        </p>
                        <p>
                          {resolveDictionaryText(dict.Altar, 'press_choose_custom', 'Presiona para elegir como personalizado', locale)}: &ldquo;{customSaintText.trim()}&rdquo;
                        </p>
                      </div>
                    );
                  }

                  return (
                    <>
                      {query && (
                        <div className="col-span-1 sm:col-span-2">
                          <SearchFeedbackBar
                            totalResults={filteredPopular.length}
                            query={query}
                            isPending={isSaintSearchPending}
                            onClear={() => {
                              setCustomSaintText('');
                              startSaintSearchTransition(() => setSaintSearchQuery(''));
                            }}
                            labelSingular={resolveDictionaryText(dict.Altar, 'devotions_found_singular', 'devoción encontrada', locale)}
                            labelPlural={resolveDictionaryText(dict.Altar, 'devotions_found_plural', 'devociones encontradas', locale)}
                          />
                        </div>
                      )}
                      {filteredPopular.map((item, index) => (
                        <button
                          key={item}
                          onClick={() => selectSaint(item)}
                          style={{ animationDelay: `${Math.min(index * 20, 200)}ms` }}
                          className="search-result-item p-3 text-left rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-[#D6CFC2] dark:border-zinc-700 hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] transition-all active:scale-95 flex items-center gap-2 cursor-pointer py-3 h-auto min-h-[48px]"
                        >
                          <div className="w-6 h-6 rounded-full bg-[#FDFBF7] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                            {saintPickerType === 'patron' ? (
                              <User size={13} className="text-[#78530D] dark:text-[#E4E4E7]" />
                            ) : (
                              <Crown size={13} className="text-[#78530D] dark:text-[#E4E4E7]" />
                            )}
                          </div>
                          <span className="line-clamp-2 whitespace-normal text-left leading-snug flex-1">
                            <SearchHighlight text={item} query={query} />
                          </span>
                        </button>
                      ))}
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CREAR PETICIÓN DE ALTAR */}
      {/* MODAL 3: CREAR / SELECCIONAR PETICIÓN DE ALTAR */}
      {intentionsSheetOpen && (
        <div className="fixed inset-0 z-[110] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain pointer-events-auto">
          <div className="absolute inset-0" onClick={() => setIntentionsSheetOpen(false)}></div>
          
          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 w-full max-w-md md:max-w-lg border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] overscroll-contain flex flex-col z-10">
            <div className="flex items-start justify-between gap-3 w-full mb-2">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                  {pendingAction === 'cirio' && <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500 shrink-0" />}
                  {pendingAction === 'rosario' && <RosaryIcon size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />}
                  {pendingAction === 'novena' && <CalendarClock size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />}
                  <span>
                    {pendingAction === 'cirio' 
                      ? (dict.Altar?.light_candle || "Encender Cirio") 
                      : pendingAction === 'rosario'
                      ? (dict.Altar?.pray_rosary || "Santo Rosario")
                      : (t('start_novena') || "Iniciar Novena")}
                  </span>
                </span>
                <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold">
                  {pendingAction === 'cirio' ? rt.question : t('sheet_title')}
                </h3>
              </div>

              <button 
                type="button"
                onClick={() => setIntentionsSheetOpen(false)} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-[#4A463F] dark:text-[#D4D4D8] text-sm mb-3 flex items-center gap-1.5 leading-relaxed">
              <Shield size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>{t('sheet_private')}</span>
            </p>

            {/* Selector de Modo: Elegir Intención Existente o Nueva */}
            {pendingAction === 'rosario' && activeCandleText && (
              <div className="mb-3 p-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/40 text-sm flex flex-col gap-1.5">
                <span className="font-serif font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                  <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500" />
                  <span>{resolveDictionaryText(dict.Altar, 'lit_candle_intention', 'Encendiste un cirio por esta intención', locale)}</span>
                </span>
                <p className="text-[#111113] dark:text-[#F4F4F5] italic text-sm leading-relaxed">
                  {activeCandleText}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setNewText(activeCandleText);
                    setNewCat('cirio');
                    setAltarSheetTab('new');
                  }}
                  className="self-start text-sm font-bold text-[#78530D] dark:text-[#E5C158] underline hover:opacity-80 cursor-pointer"
                >
                  Adoptar para este Rosario →
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 p-1 rounded-xl mb-4 text-sm font-bold">
              <button
                type="button"
                onClick={() => setAltarSheetTab('existing')}
                className={`py-2 px-3 rounded-lg transition-all cursor-pointer inline-flex items-center justify-center text-center leading-snug ${
                  altarSheetTab === 'existing'
                    ? 'bg-[#D4AF37] text-[#111113] shadow-sm'
                    : 'text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {t('sheet_select_existing')}
              </button>
              <button
                type="button"
                onClick={() => setAltarSheetTab('new')}
                className={`py-2 px-3 rounded-lg transition-all cursor-pointer inline-flex items-center justify-center text-center leading-snug ${
                  altarSheetTab === 'new'
                    ? 'bg-[#D4AF37] text-[#111113] shadow-sm'
                    : 'text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {t('sheet_write_new')}
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto overscroll-contain pr-1 pb-24">
              {pendingAction === 'novena' && (
                <div className="mb-4 p-3.5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 flex flex-col gap-3.5">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#D4AF37]">
                      {dict.Altar?.novena_saint_label || "Santo o Advocación"}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {CANONICAL_NOVENA_SAINTS.map((saint) => {
                        const isSelectedSaint = selectedNovenaSaint === saint.id;
                        const label = getLocalizedNovenaSaintName(saint.id, locale);
                        return (
                          <button
                            key={saint.id}
                            type="button"
                            onClick={() => setSelectedNovenaSaint(saint.id)}
                            className={`px-3 py-2 rounded-xl text-left text-sm font-serif font-semibold border transition-all cursor-pointer ${
                              isSelectedSaint
                                ? 'bg-[#D4AF37] text-[#111113] border-[#78530D] dark:border-[#D4AF37] shadow-xs'
                                : 'bg-[#F3EFE6] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border-[#D6CFC2] dark:border-[#27272A] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#D4AF37]">
                      {dict.Altar?.novena_mode_label || "Modalidad de la Novena"}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedNovenaMode('prayer_only')}
                        className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-center leading-snug ${
                          selectedNovenaMode === 'prayer_only'
                            ? 'bg-[#D4AF37] text-[#111113] border-[#78530D] dark:border-[#D4AF37] font-bold shadow-xs'
                            : 'bg-[#F3EFE6] dark:bg-[#18181B] text-[#3F3F46] dark:text-[#E4E4E7] border-[#D6CFC2] dark:border-[#27272A] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {dict.Altar?.novena_mode_prayer_only || "Solo Oración de Novena"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedNovenaMode('rosary_plus_novena')}
                        className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-center leading-snug ${
                          selectedNovenaMode === 'rosary_plus_novena'
                            ? 'bg-[#D4AF37] text-[#111113] border-[#78530D] dark:border-[#D4AF37] font-bold shadow-xs'
                            : 'bg-[#F3EFE6] dark:bg-[#18181B] text-[#3F3F46] dark:text-[#E4E4E7] border-[#D6CFC2] dark:border-[#27272A] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {dict.Altar?.novena_mode_rosary_plus || "Rosario + Novena"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {altarSheetTab === 'existing' ? (
                <div className="space-y-3">
                  {/* Pestañas de grupo */}
                  <div className="grid grid-cols-3 gap-1 border-b border-black/10 dark:border-white/10 text-[clamp(11px,2.8vw,13px)] font-bold">
                    <button
                      type="button"
                      onClick={() => setAltarGroupTab('global')}
                      className={`pb-2 px-1.5 transition-all cursor-pointer border-b-2 text-center break-words leading-snug flex items-center justify-center flex-wrap min-w-0 ${
                        altarGroupTab === 'global'
                          ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                      }`}
                      title={t('sheet_world_causes')}
                    >
                      {t('sheet_world_causes')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAltarGroupTab('personal')}
                      className={`pb-2 px-1.5 transition-all cursor-pointer border-b-2 text-center break-words leading-snug flex items-center justify-center flex-wrap min-w-0 lining-nums tabular-nums ${
                        altarGroupTab === 'personal'
                          ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                      }`}
                      title={`${t('sheet_my_intentions')} (${personalIntentions.length})`}
                    >
                      {t('sheet_my_intentions')} ({personalIntentions.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAltarGroupTab('circles')}
                      className={`pb-2 px-1.5 transition-all cursor-pointer border-b-2 text-center break-words leading-snug flex items-center justify-center flex-wrap min-w-0 lining-nums tabular-nums ${
                        altarGroupTab === 'circles'
                          ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                      }`}
                      title={`${t('sheet_closed_circles')} (${altarCircles.length})`}
                    >
                      {t('sheet_closed_circles')} ({altarCircles.length})
                    </button>
                  </div>

                  {/* Grupo 1: Causas del Mundo */}
                  {altarGroupTab === 'global' && (
                    <div className="space-y-2 pt-1">
                      {(GLOBAL_CAUSES_I18N[locale] || GLOBAL_CAUSES_I18N.es).map((cause) => {
                        const isSelected = selectedIntentionId === cause.id || newText === cause.title;
                        return (
                          <button
                            key={cause.id}
                            type="button"
                            onClick={() => handleSelectIntention(cause.cat, cause.title, cause.id)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? 'bg-[#78530D]/15 dark:bg-[#D4AF37]/25 border-[#78530D] dark:border-[#D4AF37] ring-2 ring-[#78530D] dark:ring-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.35)] scale-[1.01]'
                                : 'bg-[#EAE4D7] dark:bg-black/30 border-black/10 dark:border-white/10 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/10'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-xs uppercase font-bold text-[#78530D] dark:text-[#E5C158] block">
                                {categories.find(c => c.id === cause.cat)?.label || 'Causa Universal'}
                              </span>
                              {isSelected && (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/15 dark:bg-[#D4AF37]/20 px-2 py-0.5 rounded-full border border-[#78530D]/40 dark:border-[#D4AF37]/40">
                                  <Check size={12} strokeWidth={3} />
                                  <span>{isAutoAdvancing ? '...' : 'OK'}</span>
                                </span>
                              )}
                            </div>
                            <span className="text-sm sm:text-base font-serif font-bold text-[#111113] dark:text-[#F4F4F5] line-clamp-2">
                              {cause.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Grupo 2: Mis Intenciones Personales */}
                  {altarGroupTab === 'personal' && (
                    <div className="space-y-2 pt-1">
                      {personalIntentions.length === 0 ? (
                        <p className="text-sm text-center py-4 text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                          {dict.Altar?.no_personal_intentions || 'Aún no has guardado peticiones personales. Puedes escribir una nueva en la otra pestaña.'}
                        </p>
                      ) : (
                        personalIntentions.map((item) => {
                          const cleanItemText = sanitizeIntentionTitle(item.text) || item.text;
                          const isSelected = selectedIntentionId === item.id || newText === cleanItemText;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectIntention(item.category, cleanItemText, item.id)}
                              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#78530D]/15 dark:bg-[#D4AF37]/25 border-[#78530D] dark:border-[#D4AF37] ring-2 ring-[#78530D] dark:ring-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.35)] scale-[1.01]'
                                  : 'bg-[#EAE4D7] dark:bg-black/30 border-black/10 dark:border-white/10 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/10'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-xs uppercase font-bold text-[#78530D] dark:text-[#E5C158] block">
                                  {categories.find(c => c.id === item.category)?.label || 'Personal'}
                                </span>
                                {isSelected && (
                                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/15 dark:bg-[#D4AF37]/20 px-2 py-0.5 rounded-full border border-[#78530D]/40 dark:border-[#D4AF37]/40">
                                    <Check size={12} strokeWidth={3} />
                                    <span>{isAutoAdvancing ? '...' : 'OK'}</span>
                                  </span>
                                )}
                              </div>
                              <span className="text-sm sm:text-base font-serif italic text-[#111113] dark:text-[#F4F4F5] line-clamp-2">
                                {cleanItemText}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}

                  {/* Grupo 3: Círculos Cerrados */}
                  {altarGroupTab === 'circles' && (
                    <div className="space-y-2 pt-1">
                      {altarCircles.length === 0 ? (
                        <div className="text-sm text-center py-4 text-[#3F3F46] dark:text-[#E4E4E7] space-y-1.5 leading-relaxed">
                          <p>{dict.Altar?.no_closed_circles || 'No tienes Círculos Cerrados activos.'}</p>
                          <Link href={`/${locale}/intercesion`} className="text-[#78530D] dark:text-[#E5C158] underline block font-semibold">
                            {dict.Altar?.learn_circles || 'Conocer Círculos de Intercesión →'}
                          </Link>
                        </div>
                      ) : (
                        altarCircles.map((circle) => {
                          const isSelected = selectedIntentionId === circle.id || newText === circle.title;
                          return (
                            <button
                              key={circle.id}
                              type="button"
                              onClick={() => handleSelectIntention(circle.category_key, circle.title, circle.id)}
                              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#78530D]/15 dark:bg-[#D4AF37]/25 border-[#78530D] dark:border-[#D4AF37] ring-2 ring-[#78530D] dark:ring-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.35)] scale-[1.01]'
                                  : 'bg-[#EAE4D7] dark:bg-black/30 border-black/10 dark:border-white/10 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/10'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-xs uppercase font-bold text-[#78530D] dark:text-[#E5C158] block">
                                  {categories.find(c => c.id === circle.category_key)?.label || 'Círculo Cerrado'}
                                </span>
                                {isSelected && (
                                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/15 dark:bg-[#D4AF37]/20 px-2 py-0.5 rounded-full border border-[#78530D]/40 dark:border-[#D4AF37]/40">
                                    <Check size={12} strokeWidth={3} />
                                    <span>{isAutoAdvancing ? '...' : 'OK'}</span>
                                  </span>
                                )}
                              </div>
                              <span className="text-sm sm:text-base font-serif font-bold text-[#111113] dark:text-[#F4F4F5] line-clamp-2">
                                {circle.title}
                              </span>
                            </button>
                          );
                        })
                      )}
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setNavigatingState(true);
                            setIntentionsSheetOpen(false);
                            router.push(`/${locale}/intercesion?create=circle${newText ? `&title=${encodeURIComponent(newText)}` : ''}`);
                          }}
                          className="w-full py-2.5 px-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 hover:bg-[#78530D]/20 dark:hover:bg-[#D4AF37]/25 border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center text-center gap-1.5 cursor-pointer transition-all"
                        >
                          <span>+ {stripLeadingEmoji(dict.Altar?.post_lighting_circle_btn) || 'Crear Capilla Íntima'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Modo: Escribir Nueva Intención Rápida */
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5 relative">
                    <label className="text-sm uppercase tracking-wider text-[#111113] dark:text-[#F4F4F5] font-bold">{t('sheet_reason')}</label>
                    <div className="relative">
                      <select 
                        value={newCat} 
                        onChange={e => setNewCat(e.target.value)}
                        className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl px-4 py-3.5 text-sm text-[#111113] dark:text-[#F4F4F5] focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full appearance-none font-medium"
                      >
                        {categories.map(c => <option key={c.id} value={c.id} className="bg-[#FDFBF7] text-[#111113] dark:bg-[#18181B] dark:text-[#F4F4F5]">{c.label}</option>)}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#78530D] dark:text-[#D4AF37]">
                        <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm uppercase tracking-wider text-[#111113] dark:text-[#F4F4F5] font-bold">{t('sheet_petition')}</label>
                    <textarea 
                      value={newText}
                      onChange={e => { setNewText(e.target.value); if (saveError) setSaveError(null); }}
                      placeholder={t('sheet_placeholder')}
                      aria-required="true"
                      className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl px-4 py-3.5 text-base text-[#111113] dark:text-[#F4F4F5] focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full resize-none h-24 leading-relaxed placeholder:text-[#5A5449] dark:placeholder:text-zinc-400"
                      maxLength={180}
                    />
                  </div>

                  <button 
                    onClick={() => executeAction()} 
                    disabled={!newText.trim() || isSaving}
                    className="mt-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] py-3.5 font-bold uppercase tracking-widest rounded-xl active:scale-95 transition-transform shadow-[0_4px_20px_rgba(212,175,55,0.3)] text-sm flex items-center justify-center gap-2 disabled:opacity-40 min-h-[48px] cursor-pointer"
                  >
                    <Plus size={16} strokeWidth={3} />
                    <span>{isSaving ? t('sheet_saving') : t('sheet_confirm')}</span>
                  </button>
                </div>
              )}

              {pendingAction === 'rosario' ? (
                <div className="pt-2.5 text-center border-t border-black/10 dark:border-white/10 mt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const fallbackTitle = "Por las intenciones de la Santa Iglesia y la paz del mundo";
                      startRosary({
                        intentionTitle: fallbackTitle,
                        mysterySet: getMysterySetForDate(),
                        currentStepIndex: 0,
                        totalSteps: 82,
                        mode: 'guided',
                      });
                      setNavigatingState(true);
                      setIntentionsSheetOpen(false);
                      router.push(`/${locale}/rezo`);
                    }}
                    className="text-sm text-[#78530D] dark:text-[#E5C158] hover:underline font-serif font-semibold cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>{resolveDictionaryText(dict.Altar, 'pray_without_specific_intention', 'Orar sin intención específica', locale)} →</span>
                  </button>
                </div>
              ) : (
                (saveError || (!newText.trim() && altarSheetTab === 'new')) && (
                  <p role="alert" className={`text-sm text-center mt-2 ${saveError ? 'text-red-600 dark:text-red-400' : 'text-[#3F3F46] dark:text-[#E4E4E7]'}`}>
                    {saveError || t('sheet_required')}
                  </p>
                )
              )}
            </div>

            {altarSheetTab === 'existing' && (
              <div className="sticky bottom-0 bg-[#FDFBF7] dark:bg-[#18181B] border-t border-[#D6CFC2] dark:border-[#27272A] pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] px-1 z-20">
                <button
                  type="button"
                  onClick={() => executeAction()}
                  disabled={!newText.trim() || isSaving || isAutoAdvancing}
                  className={`w-full py-3.5 px-4 uppercase tracking-wider rounded-xl active:scale-95 transition-all text-sm flex items-center justify-center gap-2 min-h-[48px] ${
                    newText.trim().length > 0 && !isSaving
                      ? 'opacity-100 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold shadow-[0_4px_20px_rgba(212,175,55,0.3)] cursor-pointer'
                      : 'opacity-100 bg-[#E5DFD3] dark:bg-[#27272A] text-[#3F3F46]/70 dark:text-[#A1A1AA] font-bold cursor-not-allowed'
                  }`}
                >
                  {isSaving || isAutoAdvancing ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-[#111113]" />
                      <span>{t('sheet_saving') || '...'}</span>
                    </>
                  ) : (
                    <>
                      <span>{CONTINUE_WITH_INTENTION_LABELS[locale] || CONTINUE_WITH_INTENTION_LABELS.es}</span>
                      <ArrowRight size={16} strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL: CONFIRMACIÓN Y RECORDATORIO DE CALENDARIO (9 DÍAS) */}
      {calendarConfirmation && calendarConfirmation.isOpen && (
        <div className="fixed inset-0 z-[125] flex flex-col justify-end md:justify-center md:items-center pointer-events-auto animate-in fade-in duration-200 overscroll-contain">
          <div 
            className="absolute inset-0 bg-black/75 backdrop-blur-sm" 
            onClick={() => {
              if (calendarConfirmation.type === 'novena') {
                router.push(`/${locale}/novena?step=prayer`);
              }
              setCalendarConfirmation(null);
            }} 
          />
          
          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-t-3xl md:rounded-2xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:p-7 w-full max-w-md md:max-w-lg border-t md:border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl max-h-[90dvh] overflow-y-auto overscroll-contain animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-300">
            <div className="flex items-start justify-between gap-3 w-full mb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                  {calendarConfirmation.type === 'cirio' ? (
                    <Flame size={20} className="text-amber-600 dark:text-amber-400 fill-amber-500 animate-pulse" />
                  ) : (
                    <CalendarClock size={20} />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-xl font-bold">
                    {calendarConfirmation.type === 'cirio'
                      ? (stripLeadingEmoji(dict?.Altar?.candle_lit_title) || "Cirio Encendido en tu Altar")
                      : (dict?.Altar?.novena_started_title || "Novenario Encomendado")}
                  </h3>
                  <span className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-medium">
                    {calendarConfirmation.type === 'cirio'
                      ? "Tu ofrenda está encendida ante el Señor y los santos · 9 días de lámpara continua"
                      : "9 días de oración constante"}
                  </span>
                </div>
              </div>

              <button 
                type="button"
                onClick={() => {
                  if (calendarConfirmation.type === 'novena') {
                    setNavigatingState(true);
                    router.push(`/${locale}/novena?step=prayer`);
                  }
                  setCalendarConfirmation(null);
                }} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
              >
                <X size={18} />
              </button>
            </div>

            {formatQuotedDevotionalText(calendarConfirmation.description, '"', '"') && (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-4 my-4">
                <span className="text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block mb-1">
                  {resolveDictionaryText(dict.Altar, 'entrusted_intention', 'Intención encomendada', locale)}:
                </span>
                <p className="text-sm italic text-[#111113] dark:text-[#F4F4F5] font-serif leading-relaxed">
                  {formatQuotedDevotionalText(calendarConfirmation.description, '"', '"')}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2.5 mt-4">
              {/* Botón: Activar recordatorio en la app */}
              <button
                type="button"
                onClick={() => {
                  const cleanDesc = (calendarConfirmation.description || '').replace(/^(por|para)\s+/i, '');
                  const targetTitle = calendarConfirmation.type === 'novena'
                    ? (cleanDesc ? `Novena por ${cleanDesc}` : "Novena de Oración")
                    : (cleanDesc ? `Cirio por ${cleanDesc}` : "Cirio de Oración");
                  setReminderConsentTarget({
                    isOpen: true,
                    type: calendarConfirmation.type === 'novena' ? 'novena' : 'candle',
                    title: targetTitle,
                    intention: calendarConfirmation.description
                  });
                  setCalendarConfirmation(null);
                }}
                className="w-full inline-flex items-center justify-center text-center gap-2 py-3.5 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-sm font-semibold transition-all cursor-pointer active:scale-95 shadow-sm leading-snug"
              >
                <Bell size={16} className="shrink-0" />
                <span>{dict?.Reminders?.activate_btn ? stripLeadingEmoji(dict.Reminders.activate_btn.replace(/^\[\s*|\s*\]$/g, '')) : "Activar recordatorio en la app"}</span>
              </button>

              {/* Botón Principal: Permanecer en Oración / Comenzar Novena */}
              <button
                type="button"
                onClick={() => {
                  if (calendarConfirmation.type === 'cirio') {
                    setCalendarConfirmation(null);
                  } else if (calendarConfirmation.type === 'novena') {
                    setNavigatingState(true);
                    router.push(`/${locale}/novena?step=prayer`);
                    setCalendarConfirmation(null);
                  }
                }}
                className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-sm uppercase tracking-wider py-3.5 px-4 rounded-xl transition-transform active:scale-95 shadow-md flex items-center justify-center cursor-pointer gap-2"
              >
                {calendarConfirmation.type === 'cirio' 
                  ? "✓ Permanecer en Oración ante el Altar" 
                  : (dict?.Altar?.go_to_novena || "Comenzar la Oración de la Novena")}
              </button>
            </div>
          </div>
        </div>
      )}


      {/* MODAL 4: MIS PETICIONES PERSONALES */}
      {personalIntentionsSheetOpen && (
        <div className="fixed inset-0 z-[110] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain pointer-events-auto">
          <div className="absolute inset-0" onClick={() => setPersonalIntentionsSheetOpen(false)}></div>
          
          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 w-full max-w-md md:max-w-lg border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] overscroll-contain flex flex-col z-10">
            <div className="flex items-start justify-between gap-3 w-full mb-4">
              <div className="min-w-0">
                <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold mb-1">
                  {resolveDictionaryText(dict.Altar, 'personal_petitions_title', 'Mis Peticiones Personales', locale)}
                </h3>
                <p className="text-[#4A463F] dark:text-[#D4D4D8] text-sm flex items-center gap-1.5 leading-relaxed">
                  <Shield size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{resolveDictionaryText(dict.Altar, 'personal_petitions_subtitle', 'Privadas • Guardadas en tu altar personal', locale)}</span>
                </p>
              </div>
              <button 
                type="button"
                onClick={() => setPersonalIntentionsSheetOpen(false)} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="flex flex-col gap-3 overflow-y-auto overscroll-contain pr-1">
               {personalIntentions.length === 0 ? (
                 <div className="text-center text-[#4A463F] dark:text-[#D4D4D8] text-sm py-10 bg-[#F3EFE6] dark:bg-[#27272A] rounded-2xl border border-[#D6CFC2] dark:border-zinc-700 p-6">
                   <p className="font-medium text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                     {resolveDictionaryText(dict.Altar, 'no_petitions_yet', 'No tienes peticiones registradas aún. Al encender un cirio u orar con intención, se guardarán aquí.', locale)}
                   </p>
                 </div>
               ) : (
                 personalIntentions.slice().reverse().map(intent => {
                   const catLabel = categories.find(c => c.id === intent.category)?.label || 'Especial';
                   
                   let icon = null;
                   let typeLabel = resolveDictionaryText(dict.Altar, 'candle_label', 'Cirio', locale);
                   if(intent.type === 'cirio') { icon = <Flame size={18} className="text-[#78530D] dark:text-[#D4AF37]"/>; typeLabel = resolveDictionaryText(dict.Altar, 'candle_label', 'Cirio', locale); }
                   if(intent.type === 'rosario') { icon = <RosaryIcon size={18} className="text-[#78530D] dark:text-[#D4AF37]"/>; typeLabel = resolveDictionaryText(dict.Altar, 'rosary_label', 'Rosario', locale); }
                   if(intent.type === 'novena') { icon = <CalendarClock size={18} className="text-[#78530D] dark:text-[#D4AF37]"/>; typeLabel = resolveDictionaryText(dict.Altar, 'novena_label', 'Novena', locale); }

                   const isExpired = intent.type === 'cirio' && Boolean(intent.expiresAt && new Date(intent.expiresAt) <= new Date());
                   const extinguishedLabel = resolveDictionaryText(dict.Altar, 'extinguished_label', '(Apagado)', locale);

                   return (
                     <div key={intent.id} className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-4 flex flex-col gap-2 relative shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] font-bold flex items-center gap-1.5">
                            {icon} {typeLabel} {isExpired && intent.type === 'cirio' ? extinguishedLabel : ''}
                          </span>
                          <span className="text-xs text-[#4A463F] dark:text-[#D4D4D8]">
                             {new Date(intent.date).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#4A463F] dark:text-[#D4D4D8]">
                           {catLabel}
                        </span>
                        <p className="text-base leading-relaxed italic text-[#111113] dark:text-[#F4F4F5] font-serif">
                           {sanitizeIntentionTitle(intent.text) || intent.text}
                        </p>
                     </div>
                   )
                 })
               )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: MISIÓN DE LUMENPAX */}
      {missionOpen && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 overscroll-contain">
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 max-w-md md:max-w-lg w-full shadow-2xl relative max-h-[92dvh] overflow-y-auto overscroll-contain">
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <Sprout size={22} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold break-words">
                  {resolveDictionaryText(dict.Altar, 'mission_title', 'Misión LumenPax', locale)}
                </h3>
              </div>
              <button 
                type="button"
                onClick={() => setMissionOpen(false)} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={resolveDictionaryText(dict.Altar, 'mission_close_aria', 'Cerrar modal de misión', locale)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-[#111113] dark:text-[#F4F4F5] leading-relaxed mb-4">
              {resolveDictionaryText(dict.Altar, 'mission_body_1', '«Luz de Cristo para el alma y paz para el hogar.»', locale)}
            </p>

            <div className="text-sm sm:text-base text-[#4A463F] dark:text-[#D4D4D8] space-y-3 leading-relaxed mb-6 font-sans">
              <p>
                {resolveDictionaryText(dict.Altar, 'mission_body_2', 'LumenPax nace como un santuario digital para preservar y avivar la devoción católica en la vida cotidiana.', locale)}
              </p>
              <p>
                {resolveDictionaryText(dict.Altar, 'mission_body_3', 'A través del altar doméstico, el encendido del cirio, la oración guiada del Santo Rosario y la intercesión mutua, buscamos conectar a los fieles en comunión de plegaria permanente.', locale)}
              </p>
            </div>

            <Link
              href={`/${locale}/ajustes`}
              onClick={() => {
                setNavigatingState(true);
                setMissionOpen(false);
              }}
              className="block w-full text-center bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold py-3 px-4 rounded-2xl text-sm uppercase tracking-wider mb-3 transition-colors cursor-pointer"
            >
              • {dict?.Nav?.custodians || custodyTexts.dualModel.custodio.badge || 'Custodios'}
            </Link>

            {/* Acordeón para Parroquias y Sitios Web: Integra el Altar del Día */}
            {(() => {
              const embedLabels = EMBED_PARISH_LABELS[locale] || EMBED_PARISH_LABELS.es;
              return (
                <div className="pt-2 border-t border-[#D6CFC2] dark:border-zinc-800 text-left mb-3">
                  <button
                    type="button"
                    onClick={() => setEmbedAccordionOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between gap-2 py-2 text-sm font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline cursor-pointer group"
                  >
                    <span className="flex items-center gap-1.5 text-left">
                      <Church size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span>{embedLabels.title}</span>
                    </span>
                    <ChevronDown
                      size={15}
                      className={`text-[#78530D] dark:text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                        embedAccordionOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {embedAccordionOpen && (
                    <div className="mt-2 p-3 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 space-y-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
                      <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed font-sans">
                        {embedLabels.desc}
                      </p>

                      <div className="relative">
                        <pre className="p-2.5 rounded-xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-zinc-700 text-xs font-mono text-[#78530D] dark:text-[#E5C158] overflow-x-auto whitespace-pre-wrap break-all select-all leading-tight">
                          {`<iframe src="https://www.lumenpax.org/${locale}/embed/altar" width="320" height="180" frameborder="0" style="border:none;border-radius:16px;overflow:hidden;" title="LumenPax — Altar Litúrgico"></iframe>`}
                        </pre>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const snippet = `<iframe src="https://www.lumenpax.org/${locale}/embed/altar" width="320" height="180" frameborder="0" style="border:none;border-radius:16px;overflow:hidden;" title="LumenPax — Altar Litúrgico"></iframe>`;
                          navigator.clipboard.writeText(snippet);
                          setEmbedCopied(true);
                          setTimeout(() => setEmbedCopied(false), 3000);
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-[#FDFBF7] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#18181B] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-98"
                      >
                        {embedCopied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{embedCopied ? embedLabels.copiedToast : embedLabels.copyBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}

            <button
              onClick={() => setMissionOpen(false)}
              className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-3.5 px-6 rounded-2xl text-sm uppercase tracking-wider transition-transform active:scale-95 shadow-md cursor-pointer"
            >
              {resolveDictionaryText(dict.Accessibility, 'close_dialog', 'Cerrar', locale)}
            </button>
          </div>
        </div>
      )}

      {/* MODAL 6: AVISO SOLEMNE DE MECENAZGO MISIONERO / FONDO FRATERNO */}
      {showMissionaryNotice && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300 overscroll-contain"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 max-w-md md:max-w-lg w-full max-h-[92dvh] overflow-y-auto overscroll-contain shadow-2xl relative text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/50 mb-4 shadow-inner">
              <Flame size={32} className="text-[#78530D] dark:text-[#D4AF37] animate-pulse" />
            </div>

            <span className="block text-xs sm:text-sm uppercase font-bold tracking-[0.25em] text-[#78530D] dark:text-[#E5C158] mb-2">
              {custodyTexts.altarModal.badge}
            </span>

            <h3 className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-4 leading-snug">
              {custodyTexts.altarModal.title}
            </h3>

            {formatQuotedDevotionalText(custodyTexts.altarModal.message.replace(/^«|»$/g, ''), '«', '»') && (
              <p className="font-serif text-base sm:text-lg italic text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed mb-6 px-2">
                {formatQuotedDevotionalText(custodyTexts.altarModal.message.replace(/^«|»$/g, ''), '«', '»')}
              </p>
            )}

            <button
              onClick={() => {
                safeSetItem('lumenpax_missionary_modal_shown', 'true');
                setShowMissionaryNotice(false);
                setIsCandleLit(true);
                saveAltarCookie({ isCandleLit: true });
              }}
              className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-transform active:scale-95 shadow-[0_4px_25px_rgba(212,175,55,0.35)] cursor-pointer"
            >
              {custodyTexts.altarModal.btnAction}
            </button>
          </div>
        </div>
      )}

      {/* Modal del Calendario Litúrgico Oficial */}
      {(liveLiturgy || liturgy) && (
        <LiturgyModal
          isOpen={liturgyModalOpen}
          onClose={() => {
            setLiturgyModalOpen(false);
          }}
          liturgy={(liveLiturgy || liturgy)!}
          locale={locale}
        />
      )}

      {/* Modal de Estados Litúrgicos e Historias 9:16 */}
      <DailyStatusModal
        isOpen={dailyStatusModalOpen}
        onClose={() => {
          setDailyStatusModalOpen(false);
        }}
        locale={locale}
        liturgy={liveLiturgy || liturgy}
        candle={{
          isLit: candleLitVisual,
          intention: activeCandleText,
        }}
        dict={dict}
      />

      {/* FLUJO DE ONBOARDING Y BIENVENIDA SOLEMNE (Solo la primera vez) */}
      {showOnboarding && (
        <Onboarding
          locale={locale}
          country={country}
          initialSaints={initialSaints}
          onComplete={handleOnboardingComplete}
        />
      )}

      {/* RECORDATORIO DE INSTALACIÓN PWA DIFERIDO Y NO INTRUSIVO (>= 3 sesiones) */}
      {!showOnboarding && <DelayedInstallToast locale={locale} />}

      {/* MODAL DE CONSENTIMIENTO DE RECORDATORIOS */}
      {reminderConsentTarget && reminderConsentTarget.isOpen && (
        <ReminderConsentModal
          isOpen={reminderConsentTarget.isOpen}
          onClose={() => {
            setReminderConsentTarget(null);
          }}
          type={reminderConsentTarget.type}
          title={reminderConsentTarget.title}
          intention={reminderConsentTarget.intention}
          locale={locale}
          dict={dict}
        />
      )}

      {/* PANEL DE GESTIÓN DE RECORDATORIOS DEL USUARIO */}
      {remindersModalOpen && (
        <RemindersManagerModal
          isOpen={remindersModalOpen}
          onClose={() => {
            setRemindersModalOpen(false);
          }}
          locale={locale}
          dict={dict}
        />
      )}

      {/* MODAL FORMATIVO: GUÍA Y SENTIDO DEL SANTUARIO */}
      <ToolsGuideModal
        isOpen={toolsGuideModalOpen}
        onClose={() => {
          setToolsGuideModalOpen(false);
        }}
        locale={locale}
      />

      {/* MODAL PASTORAL: PREPARACIÓN PARA LA CONFESIÓN */}
      <ConfessionModal
        isOpen={confessionModalOpen}
        onClose={() => {
          setConfessionModalOpen(false);
        }}
        locale={locale}
      />

      {/* MODAL FORMATIVO: GUÍA DEL SANTUARIO Y BENEFICIOS */}
      <SanctuaryGuideModal
        isOpen={sanctuaryGuideOpen}
        onClose={() => {
          setSanctuaryGuideOpen(false);
        }}
        locale={locale}
      />

      {/* MODAL LITÚRGICO: CAPILLA FAMILIAR Y COMPARTIR ESCRITORIO */}
      <CapillaFamiliarModal
        isOpen={capillaModalOpen}
        onClose={() => setCapillaModalOpen(false)}
        locale={locale}
        intentionText={activeCandleText}
        altarName={userName}
        dict={dict.Altar}
        onOpenCircle={() => {
          setNavigatingState(true);
          setCapillaModalOpen(false);
          router.push(`/${locale}/intercesion?create=circle${activeCandleText ? `&title=${encodeURIComponent(activeCandleText)}` : ''}`);
        }}
      />

      {/* MODALES DE LOS 3 PILARES DEVOCIONALES */}
      <ActiveCandleVigilModal
        isOpen={vigilModalOpen}
        onClose={() => setVigilModalOpen(false)}
        activeCandle={activeCandle || fallbackCandleForModal}
        onShare={() => {
          setVigilModalOpen(false);
          setCapillaModalOpen(true);
        }}
        onReplace={() => {
          setVigilModalOpen(false);
          openIntentions('cirio');
        }}
        dict={dict.Altar}
        accessibilityDict={dict.Accessibility}
      />

      <ActiveNovenaConflictModal
        isOpen={novenaConflictModalOpen}
        onClose={() => setNovenaConflictModalOpen(false)}
        activeNovena={activeNovena}
        locale={locale}
        onContinue={() => {
          if (!activeNovena) return;
          setNovenaConflictModalOpen(false);
          setNavigatingState(true);
          const saintName = getLocalizedNovenaSaintName(activeNovena.saintId, locale);
          const { nextDay } = getNovenaDailyProgress(activeNovena);
          const targetUrl =
            activeNovena.mode === 'rosary_plus_novena'
              ? `/${locale}/rezo?from=novena&day=${nextDay}&saint=${encodeURIComponent(saintName)}`
              : `/${locale}/novena?step=prayer`;
          router.push(targetUrl);
        }}
        onAbandonAndStartNew={() => {
          abandonNovena();
          setNovenaConflictModalOpen(false);
          openIntentions('novena');
        }}
        dict={dict.Altar}
        accessibilityDict={dict.Accessibility}
      />

      <ActiveRosaryResumeModal
        isOpen={rosaryResumeModalOpen}
        onClose={() => setRosaryResumeModalOpen(false)}
        activeRosary={activeRosary}
        onResume={() => {
          setRosaryResumeModalOpen(false);
          setNavigatingState(true);
          router.push(`/${locale}/rezo?resume=1`);
        }}
        onRestart={() => {
          clearRosary();
          setRosaryResumeModalOpen(false);
          openIntentions('rosario');
        }}
        dict={dict.Altar}
        accessibilityDict={dict.Accessibility}
      />

      {/* MENÚ DE AJUSTES Y PREFERENCIAS DEL ALTAR (SUPERFICIE 100% SÓLIDA Y OPACA) */}
      {settingsMenuOpen && (
        <div className="fixed inset-0 z-[140] pointer-events-auto">
          {/* Backdrop para cerrar al hacer clic afuera con oscurecimiento completo de la pantalla */}
          <div
            className="fixed inset-0 bg-black/75 dark:bg-black/85 backdrop-blur-xs transition-opacity duration-200 z-[140]"
            onClick={() => {
              setSettingsMenuOpen(false);
            }}
            aria-hidden="true"
          />

          {/* Menú flotante alineado debajo del icono de Ajustes con superficie 100% sólida y opaca (sin traslucidez) */}
          <div className="fixed top-16 right-3 sm:right-6 z-[150]">
            <div 
              role="dialog"
              aria-modal="true"
              aria-label={SETTINGS_MODAL_TITLES[locale] || "Ajustes del Altar"}
              className="w-76 max-w-[calc(100vw-1.5rem)] rounded-2xl surface-menu-opaque bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl p-4 flex flex-col gap-3.5 text-left animate-in fade-in zoom-in-95 duration-150 isolate"
              style={{
                backgroundColor: 'var(--color-surface-menu)',
                opacity: 1,
              }}
            >
              {/* Encabezado del menú */}
              <div className="flex items-center justify-between gap-3 w-full pb-2 border-b border-[#D6CFC2] dark:border-zinc-800">
                <span className="text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] min-w-0">
                  {SETTINGS_MODAL_TITLES[locale] || dict.Settings?.modal_title || "Ajustes del Altar"}
                </span>
                <button
                  type="button"
                  onClick={() => setSettingsMenuOpen(false)}
                  className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                  aria-label={resolveDictionaryText(dict.Altar, 'close_menu', 'Cerrar menú', locale)}
                >
                  <X size={16} />
                </button>
              </div>

              {/* 1. Selector de Tema (Luna / Sol) */}
              <div className="flex items-center justify-between gap-3 px-2 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                <span className="text-sm font-medium text-[#111113] dark:text-[#F4F4F5]">
                  {dict.Settings?.theme || "Luz & Sombra"}
                </span>
                <ThemeToggle />
              </div>

              {/* 2. Notificaciones / Recordatorios de Oración */}
              <button
                type="button"
                onClick={() => {
                  setSettingsMenuOpen(false);
                  setRemindersModalOpen(true);
                }}
                className="flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-sm text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all cursor-pointer text-left active:scale-98"
              >
                <div className="flex items-center gap-2.5">
                  <Bell size={16} className={activeReminders.some(r => r.enabled) ? "text-[#78530D] dark:text-[#D4AF37]" : "text-[#3F3F46] dark:text-[#E4E4E7]"} />
                  <span className="font-medium">
                    {dict?.Reminders?.reminders_panel_title || "Recordatorios de Oración"}
                  </span>
                </div>
                {activeReminders.some(r => r.enabled && !calculateReminderProgress(r).isCompletedToday) ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#78530D] dark:bg-[#D4AF37] animate-pulse" />
                ) : (
                  <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7] font-medium">
                    {activeReminders.filter(r => r.enabled).length > 0 ? `${activeReminders.filter(r => r.enabled).length} act.` : "Configurar"}
                  </span>
                )}
              </button>

              {/* 3. Guía del Santuario y Beneficios */}
              <button
                type="button"
                onClick={() => {
                  setSettingsMenuOpen(false);
                  setSanctuaryGuideOpen(true);
                }}
                className="flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-sm text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all cursor-pointer text-left active:scale-98"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                  <span className="font-medium">
                    {SANCTUARY_GUIDE_MENU_LABELS[locale] || SANCTUARY_GUIDE_MENU_LABELS.es}
                  </span>
                </div>
                <ArrowRight size={14} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
              </button>

              {/* 4. Selector de Idioma */}
              <div className="flex items-center justify-between gap-3 px-2 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                <span className="text-sm font-medium text-[#111113] dark:text-[#F4F4F5]">
                  {dict.Settings?.language || "Idioma"}
                </span>
                <LanguageSelector currentLocale={locale} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
