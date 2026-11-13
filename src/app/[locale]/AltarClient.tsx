"use client"
import { safeGetItem, safeSetItem } from '@/lib/safeStorage';
import { triggerTactileFeedback } from '@/lib/haptics';
import { LONG_PRESS_DURATION, bindCandleToIntention, getEmberState, isNovenaBoundIntention } from '@/lib/candleRitual';
import { getCandleRitualTexts } from '@/lib/candleRitualTexts';
import React, { useState, useEffect, useCallback, useTransition, useRef, useMemo } from 'react';
import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';
import ThemeToggle from '@/components/ThemeToggle';
import { useRouter } from 'next/navigation';
import { X, Flame, CalendarClock, ListTodo, Plus, Check, Shield, Crown, Info, User, Search, Pencil, MapPin, Sun, Moon, Bell, Loader2, ChevronDown, Copy, Settings, BookOpen, HelpCircle, Church, ArrowRight } from 'lucide-react';
import { sanitizeText } from '@/lib/moderation';
import RosaryIcon from '@/components/RosaryIcon';
import { ui, type UiKey } from '@/lib/ui';
import { type DailyLiturgy } from '@/lib/liturgy';
import { getDailyGospel } from '@/lib/dailyGospels';
import ConfessionModal from '@/components/ConfessionModal';
import SanctuaryGuideModal from '@/components/SanctuaryGuideModal';
import { useModalBackNavigation, setNavigatingState } from '@/hooks/useModalBackNavigation';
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
    angelus: "🔔 Hora del Ángelus — Pausa un instante para saludar a Nuestra Señora",
    mercy: "🕊️ 3:00 PM: Hora de la Divina Misericordia — Únete en oración",
    mercyAction: "Rezar Coronilla",
  },
  en: {
    angelus: "🔔 Angelus Hour — Pause for a moment to greet Our Lady",
    mercy: "🕊️ 3:00 PM: Divine Mercy Hour — Join in prayer",
    mercyAction: "Pray Chaplet",
  },
  pt: {
    angelus: "🔔 Hora do Ângelus — Pause um instante para saudar Nossa Senhora",
    mercy: "🕊️ 15h00: Hora da Divina Misericórdia — Una-se em oração",
    mercyAction: "Rezar Terço",
  },
  it: {
    angelus: "🔔 Ora dell'Angelus — Fermati un istante per salutare la Madonna",
    mercy: "🕊️ Ore 15:00: Ora della Divina Misericordia — Unisciti in preghiera",
    mercyAction: "Recita Coroncina",
  },
  fr: {
    angelus: "🔔 Heure de l'Angélus — Marquez une pause pour saluer Notre-Dame",
    mercy: "🕊️ 15h00 : Heure de la Divine Miséricorde — Unissez-vous en prière",
    mercyAction: "Prier le Chapelet",
  },
  pl: {
    angelus: "🔔 Godzina Anioł Pański — Zatrzymaj się na chwilę, by pozdrowić Matkę Bożą",
    mercy: "🕊️ 15:00: Godzina Miłosierdzia Bożego — Dołącz do modlitwy",
    mercyAction: "Odmów Koronkę",
  },
  de: {
    angelus: "🔔 Angelus-Stunde — Innehalten, um die Muttergottes zu grüßen",
    mercy: "🕊️ 15:00 Uhr: Stunde der Barmherzigkeit — Schließen Sie sich im Gebet an",
    mercyAction: "Barmherzigkeitsrosenkranz",
  },
  tl: {
    angelus: "🔔 Oras ng Angelus — Huminto sandali upang batiin ang Mahal na Birhen",
    mercy: "🕊️ 3:00 PM: Oras ng Banal na Awa — Sumama sa panalangin",
    mercyAction: "Magdasal ng Koronilya",
  },
  ko: {
    angelus: "🔔 삼종기도 시간 — 잠시 멈추어 성모님께 인사드리세요",
    mercy: "🕊️ 오후 3:00: 하느님 자비의 시간 — 기도에 함께하세요",
    mercyAction: "자비의 묵주기도",
  },
  vi: {
    angelus: "🔔 Giờ Kinh Truyền Tin — Dừng lại đôi phút để kính chào Đức Mẹ",
    mercy: "🕊️ 15:00: Giờ Lòng Chúa Thương Xót — Hãy hiệp lời cầu nguyện",
    mercyAction: "Lần Chuỗi Thương Xót",
  },
  ml: {
    angelus: "🔔 കർത്താവിന്റെ മാലാഖയുടെ സമയം — പരിശുദ്ധ അമ്മയെ വന്ദിക്കാൻ ഒരു നിമിഷം",
    mercy: "🕊️ 3:00 PM: കരുണയുടെ സമയം — പ്രാർത്ഥനയിൽ പങ്കുചേരുക",
    mercyAction: "കരുണയുടെ ജപമാല",
  },
  id: {
    angelus: "🔔 Jam Malaikat Tuhan (Angelus) — Berhenti sejenak menyapa Bunda Maria",
    mercy: "🕊️ 15:00: Jam Kerahiman Ilahi — Mari bersatu dalam doa",
    mercyAction: "Doa Koronka",
  },
  sw: {
    angelus: "🔔 Saa ya Malaika wa Bwana — Tulia kidogo kumsalimu Mama Bikira Maria",
    mercy: "🕊️ Saa 9:00 Alasiri: Saa ya Huruma ya Mungu — Ungana nasi katika sala",
    mercyAction: "Sali Taji ya Huruma",
  },
  hr: {
    angelus: "🔔 Sat Anđeo Gospodnji — Zastanite na trenutak i pozdravite Gospu",
    mercy: "🕊️ 15:00: Sat Božjeg Milosrđa — Pridružite se u molitvi",
    mercyAction: "Moli Krunicu Milosrđa",
  },
  ht: {
    angelus: "🔔 Lè Anjelis la — Kanpe yon ti moman pou salye Manman Mari",
    mercy: "🕊️ 3:00 PM: Lè Mizèrikòd Divin — Rantre nan lapriyè",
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

interface PersonalIntention {
  id: string;
  type: string;
  category: string;
  text: string;
  date: string;
  expiresAt?: string | null;
}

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

const NOVENA_PREFIX_LABELS: Record<string, string> = {
  es: "Novena:",
  en: "Novena:",
  pt: "Novena:",
  it: "Novena:",
  fr: "Neuvaine :",
  pl: "Nowenna:",
  de: "Novene:",
  tl: "Nobena:",
  ml: "നൊവേന:",
  id: "Novena:",
  vi: "Tuần cửu nhật:",
  ko: "9일 기도:",
  sw: "Novena:",
  hr: "Devetnica:",
  ht: "Nèvenn:",
};

const KNOWN_NOVENA_DEVOTIONS: Array<{
  regex: RegExp;
  names: Record<string, string>;
}> = [
  {
    regex: /socorro/i,
    names: {
      es: "Nuestra Señora del Perpetuo Socorro",
      en: "Our Lady of Perpetual Help",
      pt: "Nossa Senhora do Perpétuo Socorro",
      it: "Madonna del Perpetuo Soccorso",
      fr: "Notre-Dame du Perpétuel Secours",
      pl: "Matka Boża Nieustającej Pomocy",
      de: "Mutter von der immerwährenden Hilfe",
      tl: "Ina ng Laging Saklolo",
      ml: "നിത്യസഹായ മാതാവ്",
      id: "Bunda Maria Penolong Abadi",
      vi: "Đức Mẹ Hằng Cứu Giúp",
      ko: "영원한 도움의 성모",
      sw: "Bikira Maria wa Msaada wa Daima",
      hr: "Gospa od Neprestane Pomoći",
      ht: "Notre-Dame du Perpétuel Secours",
    },
  },
  {
    regex: /guadalupe/i,
    names: {
      es: "Virgen de Guadalupe",
      en: "Our Lady of Guadalupe",
      pt: "Nossa Senhora de Guadalupe",
      it: "Nostra Signora di Guadalupe",
      fr: "Notre-Dame de Guadalupe",
      pl: "Matka Boża z Guadalupe",
      de: "Unsere Liebe Frau von Guadalupe",
      tl: "Birhen ng Guadalupe",
      ml: "ഗ്വാദലൂപ്പ മാതാവ്",
      id: "Bunda Maria dari Guadalupe",
      vi: "Đức Mẹ Guadalupe",
      ko: "과달루페의 성모",
      sw: "Bikira Maria wa Guadalupe",
      hr: "Gospa od Guadalupe",
      ht: "Notre-Dame de Guadalupe",
    },
  },
  {
    regex: /fatima/i,
    names: {
      es: "Virgen de Fátima",
      en: "Our Lady of Fatima",
      pt: "Nossa Senhora de Fátima",
      it: "Madonna di Fatima",
      fr: "Notre-Dame de Fatima",
      pl: "Matka Boża Fatimska",
      de: "Unsere Liebe Frau von Fatima",
      tl: "Birhen ng Fatima",
      ml: "ഫാത്തിമ മാതാവ്",
      id: "Bunda Maria dari Fatima",
      vi: "Đức Mẹ Fatima",
      ko: "파티마의 성모",
      sw: "Bikira Maria wa Fatima",
      hr: "Gospa Fatimska",
      ht: "Notre-Dame de Fatima",
    },
  },
  {
    regex: /carmen/i,
    names: {
      es: "Virgen del Carmen",
      en: "Our Lady of Mount Carmel",
      pt: "Nossa Senhora do Carmo",
      it: "Beata Vergine del Carmelo",
      fr: "Notre-Dame du Mont-Carmel",
      pl: "Matka Boża z Góry Karmel",
      de: "Unsere Liebe Frau vom Berge Karmel",
      tl: "Birhen ng Carmen",
      ml: "കർമ്മല മാതാവ്",
      id: "Bunda Maria dari Gunung Karmel",
      vi: "Đức Mẹ Núi Cát Minh",
      ko: "가르멜 산의 성모",
      sw: "Bikira Maria wa Mlima Karmeli",
      hr: "Gospa od Karmela",
      ht: "Notre-Dame du Mont-Carmel",
    },
  },
  {
    regex: /(pio|p\u00edo)/i,
    names: {
      es: "Padre Pío de Pietrelcina",
      en: "Saint Pio of Pietrelcina",
      pt: "São Padre Pio de Pietrelcina",
      it: "San Pio da Pietrelcina",
      fr: "Saint Padre Pio de Pietrelcina",
      pl: "Święty Ojciec Pio z Pietrelciny",
      de: "Heiliger Pater Pio von Pietrelcina",
      tl: "San Padre Pio ng Pietrelcina",
      ml: "വിശുദ്ധ പാദ്രെ പിയോ",
      id: "Santo Padre Pio dari Pietrelcina",
      vi: "Thánh Padre Pio thành Pietrelcina",
      ko: "피에트렐치나의 성 비오",
      sw: "Mtakatifu Padre Pio wa Pietrelcina",
      hr: "Sveti Otac Pio iz Pietrelcine",
      ht: "Sen Padre Pio de Pietrelcina",
    },
  },
  {
    regex: /(judas|tadeo)/i,
    names: {
      es: "San Judas Tadeo",
      en: "Saint Jude Thaddeus",
      pt: "São Judas Tadeu",
      it: "San Giuda Taddeo",
      fr: "Saint Jude Thaddée",
      pl: "Święty Juda Tadeusz",
      de: "Heiliger Judas Thaddäus",
      tl: "San Hudas Tadeo",
      ml: "വിശുദ്ധ യൂദാ തദേവൂസ്",
      id: "Santo Yudas Tadeus",
      vi: "Thánh Giu-đa Ta-đê-ô",
      ko: "성 유다 타대오",
      sw: "Mtakatifu Yuda Tadei",
      hr: "Sveti Juda Tadej",
      ht: "Sen Jid Tade",
    },
  },
  {
    regex: /benito/i,
    names: {
      es: "San Benito Abad",
      en: "Saint Benedict of Nursia",
      pt: "São Bento Abade",
      it: "San Benedetto Abate",
      fr: "Saint Benoît de Nursie",
      pl: "Święty Benedykt z Nursji",
      de: "Heiliger Benedikt von Nursia",
      tl: "San Benito Abad",
      ml: "വിശുദ്ധ ബെനഡിക്റ്റ്",
      id: "Santo Benediktus dari Nursia",
      vi: "Thánh Bê-nê-đik-tô",
      ko: "누르시아의 성 베네딕토",
      sw: "Mtakatifu Benedikto wa Nursia",
      hr: "Sveti Benedikt iz Nursije",
      ht: "Sen Benoît",
    },
  },
  {
    regex: /miguel/i,
    names: {
      es: "San Miguel Arcángel",
      en: "Saint Michael the Archangel",
      pt: "São Miguel Arcanjo",
      it: "San Michele Arcangelo",
      fr: "Saint Michel Archange",
      pl: "Święty Michał Archanioł",
      de: "Heiliger Erzengel Michael",
      tl: "San Miguel Arkanghel",
      ml: "വിശുദ്ധ മിഖായേൽ മാലാഖ",
      id: "Santo Mikhael Malaikat Agung",
      vi: "Thánh Micae Tổng Lãnh Thiên Thần",
      ko: "성 미카엘 대천사",
      sw: "Mtakatifu Mikaeli Malaika Mkuu",
      hr: "Sveti Mihael Arkanđeo",
      ht: "Sen Michèl Akanj",
    },
  },
];

function formatNovenaTitle(rawTitle: string, locale: string = 'es'): string {
  if (!rawTitle) return "";
  const prefix = NOVENA_PREFIX_LABELS[locale] || NOVENA_PREFIX_LABELS.es || "Novena:";

  for (const devotion of KNOWN_NOVENA_DEVOTIONS) {
    if (devotion.regex.test(rawTitle)) {
      const devName = devotion.names[locale] || devotion.names.es;
      return `${prefix} ${devName}`;
    }
  }

  return rawTitle
    .replace(/Novena\s+(?:por\s+)+(?:para\s+)?/i, `${prefix} `)
    .replace(/^Novena:\s*/i, `${prefix} `);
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
    const interval = setInterval(refresh, 60000);
    return () => {
      clearTimeout(initialId);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  
  // Modales
  const [intentionsSheetOpen, setIntentionsSheetOpen] = useState(false);
  const [altarSheetTab, setAltarSheetTab] = useState<'existing' | 'new'>('existing');
  const [altarGroupTab, setAltarGroupTab] = useState<'global' | 'personal' | 'circles'>('global');
  const [altarCircles, setAltarCircles] = useState<Array<{ id: string; title: string; category_key: string }>>([]);
  const [pendingAction, setPendingAction] = useState<string>('cirio');
  const [newCat, setNewCat] = useState('health');
  const [newText, setNewText] = useState("");
  const [selectedIntentionId, setSelectedIntentionId] = useState<string | null>(null);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);

  const handleSelectIntention = (cat: string, text: string, id: string) => {
    setNewCat(cat);
    setNewText(text);
    setSelectedIntentionId(id);
    if (saveError) setSaveError(null);
    triggerTactileFeedback(40);

    setIsAutoAdvancing(true);
    setTimeout(() => {
      executeAction(text, cat);
    }, 320);
  };
  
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
  const [pendingCapillaCreation, setPendingCapillaCreation] = useState(false);
  const [sacredHour, setSacredHour] = useState<'angelus' | 'mercy' | null>(null);
  const [sacredHourDismissed, setSacredHourDismissed] = useState<string | null>(null);

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back en Modales del Altar)
  // Preservan estrictamente la posición de scroll del usuario sin saltos forzados a la cabecera
  useModalBackNavigation(capillaModalOpen, () => {
    setCapillaModalOpen(false);
  }, 'altar-capilla-modal');
  useModalBackNavigation(intentionsSheetOpen, () => {
    setIntentionsSheetOpen(false);
  }, 'altar-intentions-sheet');
  useModalBackNavigation(Boolean(calendarConfirmation?.isOpen), () => {
    setCalendarConfirmation(null);
  }, 'altar-calendar-confirmation');
  useModalBackNavigation(personalIntentionsSheetOpen, () => {
    setPersonalIntentionsSheetOpen(false);
  }, 'altar-personal-intentions');
  useModalBackNavigation(Boolean(saintPickerType), () => {
    setSaintPickerType(null);
  }, 'altar-saint-picker');
  useModalBackNavigation(settingsMenuOpen, () => {
    setSettingsMenuOpen(false);
  }, 'altar-settings-menu');
  useModalBackNavigation(remindersModalOpen, () => {
    setRemindersModalOpen(false);
  }, 'altar-reminders');
  useModalBackNavigation(sanctuaryGuideOpen, () => {
    setSanctuaryGuideOpen(false);
  }, 'altar-sanctuary-guide');
  useModalBackNavigation(dailyStatusModalOpen, () => {
    setDailyStatusModalOpen(false);
  }, 'altar-daily-status');
  useModalBackNavigation(liturgyModalOpen, () => {
    setLiturgyModalOpen(false);
  }, 'altar-liturgy');
  useModalBackNavigation(toolsGuideModalOpen, () => {
    setToolsGuideModalOpen(false);
  }, 'altar-tools-guide');
  useModalBackNavigation(confessionModalOpen, () => {
    setConfessionModalOpen(false);
  }, 'altar-confession');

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
    window.addEventListener(REMINDERS_CHANGED_EVENT, handleSync);
    const stopTicker = startPrayerRemindersTicker(locale);
    return () => {
      window.removeEventListener(REMINDERS_CHANGED_EVENT, handleSync);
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

    fetch(`/api/liturgy?locale=${encodeURIComponent(locale)}&date=${localIso}&tz=${encodeURIComponent(tz)}`)
      .then(res => (res.ok ? res.json() : null))
      .then((data: DailyLiturgy | null) => {
        if (data) {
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
        }
      })
      .catch(() => {});
  }, [locale, initialSaints]);

  // Offline-First: Respaldo limpio del santoral proveniente de Supabase e invalidación de cachés anteriores
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k.startsWith('lumenpax_offline_saints_v1_')) {
          localStorage.removeItem(k);
        }
      }
      if (initialSaints && initialSaints.length > 0) {
        localStorage.setItem(`lumenpax_santoral_supabase_single_v1_${locale}`, JSON.stringify(initialSaints));
      }
    } catch {}
  }, [locale, initialSaints]);

  // Aviso semanal sereno de "Edición Fundacional de Acceso Libre" (máximo 1 vez cada 7 días)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
      const lastTsRaw = localStorage.getItem('lastFreeAccessNoticeTimestamp');
      const now = Date.now();
      if (!lastTsRaw || isNaN(Number(lastTsRaw)) || now - Number(lastTsRaw) >= SEVEN_DAYS_MS) {
        queueMicrotask(() => setShowFreeAccessNotice(true));
        localStorage.setItem('lastFreeAccessNoticeTimestamp', String(now));
      }
    } catch {}
  }, []);

  const handleDismissFreeAccessNotice = () => {
    setShowFreeAccessNotice(false);
    try {
      localStorage.setItem('lastFreeAccessNoticeTimestamp', String(Date.now()));
    } catch {}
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
        const rawP = localStorage.getItem('patron_saint');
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
        const rawM = localStorage.getItem('marian_devotion');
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
        const rawName = localStorage.getItem('lumenpax_user_name') || localStorage.getItem('user_name');
        if (rawName) {
          setUserName(rawName);
          setNameInput(rawName);
        }
        saveAltarCookie({
          ...(rawName ? { userName: rawName } : {}),
          ...(pTitle ? { patronTitle: pTitle, patronImageUrl: pImg, patronId: pId } : {}),
          ...(mTitle ? { marianTitle: mTitle, marianImageUrl: mImg, marianId: mId } : {}),
        });
      } catch (err) {
        console.error(err);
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
    window.addEventListener('storage', onAltarRestored);
    return () => {
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleDevotionsChanged);
      window.removeEventListener(ALTAR_RESTORED_EVENT, onAltarRestored);
      window.removeEventListener('storage', onAltarRestored);
    };
  }, []);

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
                localStorage.setItem('lumenpax_restoration_key', data.key);
                if (data.user_token) localStorage.setItem('lumenpax_user_token', data.user_token);
                if (data.role && data.role !== 'free') {
                  localStorage.setItem('lumenpax_custodio_key', data.key);
                  localStorage.setItem('lumenpax_is_custodio', 'true');
                  localStorage.setItem('lumenpax_custody_role', data.role);
                }
                if (data.altar_name) {
                  localStorage.setItem('lumenpax_user_name', data.altar_name);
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
          localStorage.setItem('lumenpax_user_name', qName.trim());
          shouldCleanUrl = true;
        }
        if (qPatron && qPatron.trim()) {
          const match = matchSaint(qPatron.trim(), qPatron.trim());
          if (match) {
            localStorage.setItem('patron_saint', JSON.stringify({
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
            localStorage.setItem('marian_devotion', JSON.stringify({
              id: match.id,
              title: match.title,
              image_url: match.image_url || null,
            }));
            shouldCleanUrl = true;
          }
        }
        if (qKey && qKey.trim()) {
          localStorage.setItem('lumenpax_custodio_key', qKey.trim());
          localStorage.setItem('lumenpax_is_custodio', 'true');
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
            localStorage.setItem('lumenpax_linked_parish', safeParish);
            if (safePriest) {
              localStorage.setItem('lumenpax_linked_priest', safePriest);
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
          window.history.replaceState({}, '', window.location.pathname);
        }
      } catch {}
    }

    let storedName: string | null = null;
    try {
      const onboardingDone = localStorage.getItem('lumenpax_onboarding_completed') === 'true';
      if (!onboardingDone) {
        queueMicrotask(() => setShowOnboarding(true));
      }

      storedName = localStorage.getItem('lumenpax_user_name') || localStorage.getItem('user_name');
      if (storedName) {
        const nameToSet = storedName;
        queueMicrotask(() => {
          setUserName(nameToSet);
          setNameInput(nameToSet);
        });
        saveAltarCookie({ userName: storedName });
      }

      const savedParish = localStorage.getItem('lumenpax_linked_parish');
      const savedPriest = localStorage.getItem('lumenpax_linked_priest');
      if (savedParish) {
        queueMicrotask(() => {
          setLinkedParish(savedParish);
          if (savedPriest) setLinkedPriest(savedPriest);
        });
      }

      // Ping silencioso en cada apertura del Altar para registrar actividad pastoral y reciclaje fraterno
      const activeKey = localStorage.getItem('lumenpax_custodio_key') || localStorage.getItem('lumenpax_restoration_key');
      const userToken = localStorage.getItem('lumenpax_user_token');
      if (activeKey || userToken) {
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

    // Consultar el contador real de cirios activos en Supabase
    supabase
      .from('candles')
      .select('id', { count: 'exact', head: true })
      .eq('is_active', true)
      .limit(1)
      .then((res: { count: number | null; error: unknown }) => {
        if (!res.error && typeof res.count === 'number') {
          setActiveCandlesCount(res.count);
        }
      });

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

    const savedIntentions = safeGetItem('personal_intentions');
    let resolvedCandleLit = false;
    if (savedIntentions) {
      try {
        const parsed: PersonalIntention[] = JSON.parse(savedIntentions);
        queueMicrotask(() => setPersonalIntentions(parsed));
        
        const candleIntention = parsed.find(item => item.type === 'cirio');
        if (candleIntention) {
          if (candleIntention.expiresAt) {
            const expDate = new Date(candleIntention.expiresAt);
            resolvedCandleLit = new Date() < expDate;
          } else if (candleIntention.date) {
            // Edición abierta y universal: 9 días de lámpara continua votiva para todo usuario
            const duration = 9 * 24 * 60 * 60 * 1000;
            const expDate = new Date(new Date(candleIntention.date).getTime() + duration);
            resolvedCandleLit = new Date() < expDate;
          }
        }
      } catch (e) {
        console.error(e);
      }
    }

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
      const isCustodio = localStorage.getItem('lumenpax_is_custodio') === 'true';
      const modalAlreadyShown = localStorage.getItem('lumenpax_missionary_modal_shown') === 'true';
      const savedKey = localStorage.getItem('lumenpax_custodio_key') || '';

      let token = localStorage.getItem('lumenpax_user_token');
      if (!token) {
        token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
        localStorage.setItem('lumenpax_user_token', token);
      }

      if (isCustodio && savedKey.startsWith('LP-MIS-') && !modalAlreadyShown) {
        queueMicrotask(() => setShowMissionaryNotice(true));
        return;
      }

      if (!isCustodio && country) {
        fetch('/api/custodians/claim-missionary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ country, user_token: token }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.ok && data.granted && data.key) {
              try {
                localStorage.setItem('lumenpax_is_custodio', 'true');
                localStorage.setItem('lumenpax_custodio_key', data.key);
                localStorage.setItem('lumenpax_custody_role', 'custodian');
                localStorage.setItem('lumenpax_max_keys', '0');
              } catch {}
              setShowMissionaryNotice(true);
            }
          })
          .catch(() => {});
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
      setPatronTitle(data.patronTitle);
      setPatronImageUrl(data.patronImageUrl || null);
      setPatronId(data.patronId || null);
      saveActiveAltarDevotions('patron', { id: data.patronId, title: data.patronTitle, image_url: data.patronImageUrl });
    }
    if (data.marianTitle) {
      setMarianTitle(data.marianTitle);
      setMarianImageUrl(data.marianImageUrl || null);
      setMarianId(data.marianId || null);
      saveActiveAltarDevotions('marian', { id: data.marianId, title: data.marianTitle, image_url: data.marianImageUrl });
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

    if (typeof item === 'object') {
      // Selección directa desde el catálogo: fidelidad canónica absoluta (sin reemplazos)
      chosenTitle = formatSaintTitle(item.saints_translations?.[0]?.title || item.title, locale);
      chosenImg = item.image_url || null;
      chosenId = item.id;
    } else {
      // Texto personalizado ingresado por el usuario
      chosenTitle = item.trim();
      const matched = matchSaint(chosenTitle);
      if (matched) {
        chosenTitle = formatSaintTitle(matched.saints_translations?.[0]?.title || matched.title, locale);
        chosenImg = matched.image_url || null;
        chosenId = matched.id;
      }
    }

    try {
      localStorage.setItem('lumenpax_onboarding_completed', 'true');
    } catch {}

    if (saintPickerType === 'patron') {
      setPatronTitle(chosenTitle);
      setPatronImageUrl(chosenImg);
      setPatronId(chosenId);
      saveActiveAltarDevotions('patron', { id: chosenId, title: chosenTitle, image_url: chosenImg });
      saveAltarCookie({ patronTitle: chosenTitle, patronImageUrl: chosenImg, patronId: chosenId });
      triggerSilentPreferencesBackup();
    } else if (saintPickerType === 'marian') {
      setMarianTitle(chosenTitle);
      setMarianImageUrl(chosenImg);
      setMarianId(chosenId);
      saveActiveAltarDevotions('marian', { id: chosenId, title: chosenTitle, image_url: chosenImg });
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
    try {
      const rawCircles = localStorage.getItem('lumenpax_joined_circles');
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
    let text = (customText !== undefined ? customText : newText).trim();
    if (!text && pendingAction === 'rosario') {
      text = candleLinked?.text || (isCandleLit ? personalIntentions.find(i => i.type === 'cirio')?.text : '') || "Por las intenciones de la Santa Iglesia y la paz del mundo";
    }

    if (!text || isSaving) {
      if (!text) setSaveError(t('sheet_required'));
      return;
    }

     // Ritual del Cirio: Encendido directo solemne, persistencia de intención y confirmación
     if (pendingAction === 'cirio') {
       const intentionId = Date.now().toString();
       triggerTactileFeedback(60);
       setIsCandleLit(true);
       saveAltarCookie({ isCandleLit: true });

       const candleDurationMs = 9 * 24 * 60 * 60 * 1000;
       const expiresAt = new Date(Date.now() + candleDurationMs).toISOString();

       const newIntention: PersonalIntention = {
         id: intentionId,
         type: 'cirio',
         category: activeCat,
         text,
         date: new Date().toISOString(),
         expiresAt
       };

       try {
         let saved: PersonalIntention[] = [];
         try {
           const raw = JSON.parse(localStorage.getItem('personal_intentions') || '[]');
           if (Array.isArray(raw)) saved = raw;
         } catch {
           saved = [];
         }
         const updated = [...saved.filter(i => i.type !== 'cirio'), newIntention];
         localStorage.setItem('personal_intentions', JSON.stringify(updated));
         localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updated));
         setPersonalIntentions(updated);
         localStorage.setItem('lumenpax_active_cirio_intention', text);
       } catch {}

       let token = safeGetItem('lumenpax_user_token');
       if (!token) {
         token = typeof crypto !== 'undefined' && crypto.randomUUID
           ? crypto.randomUUID()
           : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
         safeSetItem('lumenpax_user_token', token);
       }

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
         title: dict?.Altar?.candle_lit_title || "🔥 Cirio Encendido en tu Altar",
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
        let saved: PersonalIntention[] = [];
        try {
          const raw = JSON.parse(localStorage.getItem('personal_intentions') || '[]');
          if (Array.isArray(raw)) saved = raw;
        } catch {
          saved = []; // almacenamiento corrupto: se reinicia sin romper el altar
        }
        const newIntention: PersonalIntention = {
          id: Date.now().toString(),
          type: pendingAction,
          category: activeCat,
          text,
          date: new Date().toISOString(),
          expiresAt: null
        };
        
        const updatedIntentions = [...saved, newIntention];
        localStorage.setItem('personal_intentions', JSON.stringify(updatedIntentions));
        localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updatedIntentions));
        setPersonalIntentions(updatedIntentions);
        
        if (pendingAction === 'rosario') {
            localStorage.setItem('lumenpax_active_rosary_intention', text);
        } else if (pendingAction === 'novena') {
            localStorage.setItem('lumenpax_active_novena_intention', text);
        }
     } catch (e) {
        console.error(e);
        setSaveError(t('sheet_error'));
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
       setCalendarConfirmation({
         isOpen: true,
         type: 'novena',
         title: dict?.Calendar?.novena_event_title
           ? dict.Calendar.novena_event_title.replace('{title}', text || 'Intención')
           : `LumenPax — Novena: ${text || 'Intención'}`,
         description: text,
       });
     } else if (pendingAction === 'rosario') {
       setNavigatingState(true);
       router.push(`/${locale}/rezo`);
     }
  }

  const handleDirectCandleLight = useCallback(() => {
    // Sin intención vinculada no se enciende el Cirio
    if (!candleLinked) return;
    triggerTactileFeedback(60);
    setIsCandleLit(true);
    saveAltarCookie({ isCandleLit: true });

    // Lámpara continua de 9 días (novenario litúrgico) 100% gratuita y universal
    const candleDurationMs = 9 * 24 * 60 * 60 * 1000;
    const expiresAt = new Date(Date.now() + candleDurationMs).toISOString();

    const newIntention: PersonalIntention = {
      id: candleLinked.id,
      type: 'cirio',
      category: candleLinked.category,
      text: candleLinked.text,
      date: new Date().toISOString(),
      expiresAt
    };

    try {
      let saved: PersonalIntention[] = [];
      try {
        const raw = JSON.parse(localStorage.getItem('personal_intentions') || '[]');
        if (Array.isArray(raw)) saved = raw;
      } catch {
        saved = [];
      }
      const updatedIntentions = [...saved, newIntention];
      localStorage.setItem('personal_intentions', JSON.stringify(updatedIntentions));
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updatedIntentions));
      setPersonalIntentions(updatedIntentions);
    } catch {}

    let token = typeof window !== 'undefined' ? safeGetItem('lumenpax_user_token') : null;
    if (!token) {
      token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
      safeSetItem('lumenpax_user_token', token);
    }

    lightCandleAction({ user_token: token, customCountry: country })
      .then((res) => {
        if (res && res.success) {
          setActiveCandlesCount(prev => prev + 1);
        }
      })
      .catch(() => {});

    bindCandleToIntention(candleLinked.text);
    setCandleEmber(null);
    setCandleLinked(null);
    resetScrollToAltar();
  }, [country, candleLinked, resetScrollToAltar]);

  const startCandleHold = useCallback(() => {
    if (isCandleLit || candleEmber || !candleLinked) return;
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
  }, [isCandleLit, candleEmber, candleLinked, handleDirectCandleLight]);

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

  const candleLitVisual = isCandleLit && !candleEmber;
  const activeCandleText = candleLinked?.text || personalIntentions.find(i => i.type === 'cirio')?.text || safeGetItem('lumenpax_active_cirio_intention') || '';

  return (
    <div className="min-h-screen flex flex-col w-full font-sans bg-background text-text-main relative transition-colors duration-300">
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
                    title="Guardar nombre"
                  >
                    <Check size={16} strokeWidth={2.5} />
                  </button>
                  <button 
                    type="button" 
                    onClick={handleCancelName}
                    className="bg-surface dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-zinc-700 transition-colors cursor-pointer shrink-0"
                    title="Cancelar"
                  >
                    <X size={16} />
                  </button>
               </form>
             ) : (
               <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                 <h1 className="text-base sm:text-xl font-serif tracking-wider text-[#1C1917] dark:text-[#D4AF37] font-bold leading-tight flex-1">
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
              aria-label="Cerrar bienvenida"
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
                    <span className="text-base shrink-0">
                      {sacredHour === 'angelus' ? '🔔' : '🕊️'}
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
                      aria-label="Cerrar aviso"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Aviso Semanal Sereno: Edición Fundacional de Acceso Libre (máx 1 vez cada 7 días) */}
            {showFreeAccessNotice && (
              <div className="relative z-20 w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto px-1 shrink-0 animate-in fade-in duration-300">
                <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-md relative space-y-1.5">
                  <button
                    type="button"
                    onClick={handleDismissFreeAccessNotice}
                    className="absolute top-3 right-3 p-1 rounded-lg text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5] transition-colors cursor-pointer"
                    aria-label="Cerrar aviso"
                  >
                    <X size={16} />
                  </button>
                  <div className="flex items-center gap-2 pr-6 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-base">
                    <Flame size={16} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                    <span>
                      {locale === 'en'
                        ? 'Foundational Open Access Edition'
                        : locale === 'pt'
                        ? 'Edição Fundacional de Acesso Livre'
                        : locale === 'it'
                        ? 'Edizione Fondazionale ad Accesso Libero'
                        : locale === 'fr'
                        ? 'Édition Fondatrice en Accès Libre'
                        : locale === 'pl'
                        ? 'Edycja Założycielska z Wolnym Dostępem'
                        : locale === 'de'
                        ? 'Gründungsausgabe mit Freiem Zugang'
                        : locale === 'tl'
                        ? 'Edisyong Pundasyonal na may Malayang Access'
                        : locale === 'ko'
                        ? '창립 기념 무료 개방 에디션'
                        : locale === 'vi'
                        ? 'Phiên Bản Nền Tảng Truy Cập Tự Do'
                        : locale === 'ml'
                        ? 'സൗജന്യ പ്രവേശനമുള്ള ഫൗണ്ടേഷണൽ പതിപ്പ്'
                        : locale === 'id'
                        ? 'Edisi Pendirian Akses Terbuka'
                        : locale === 'sw'
                        ? 'Toleo la Msingi la Ufikiaji Huru'
                        : locale === 'hr'
                        ? 'Osnivačko Izdanje Slobodnog Pristupa'
                        : locale === 'ht'
                        ? 'Edisyon Fondatris Aksè Lib'
                        : 'Edición Fundacional de Acceso Libre'}
                    </span>
                  </div>
                  <p className="text-base text-[#18181B] dark:text-[#F4F4F5] font-serif leading-relaxed">
                    {locale === 'en'
                      ? 'To accompany your prayer life in this time of grace, all contemplative tools of LumenPax (continuous active-screen Choral Audio, Perpetual Candle, and Sacred Downloads) are completely open and free for you until December 31. Starting in January, you may choose to sustain this work as a Custodian.'
                      : locale === 'pt'
                      ? 'Para acompanhar sua vida de oração neste tempo de graça, todas as ferramentas contemplativas do LumenPax (Áudio Coral contínuo com tela ativa, Círio Perpétuo e Downloads Sacros) estão completamente abertas e gratuitas para você até 31 de dezembro. A partir de janeiro, você poderá optar por sustentar esta obra como Custódio.'
                      : locale === 'it'
                      ? 'Per accompagnare la tua vita di preghiera in questo tempo di grazia, tutti gli strumenti contemplativi di LumenPax (Audio Corale continuo a schermo attivo, Cero Perpetuo e Download Sacri) sono completamente aperti e gratuiti per te fino al 31 dicembre. A partire da gennaio, potrai scegliere di sostenere quest’opera come Custode.'
                      : locale === 'fr'
                      ? 'Pour accompagner votre vie de prière en ce temps de grâce, tous les outils contemplatifs de LumenPax (Audio Choral continu avec écran actif, Cierge Perpétuel et Téléchargements Sacrés) vous sont entièrement ouverts et gratuits jusqu’au 31 décembre. À partir de janvier, vous pourrez choisir de soutenir cette œuvre en tant que Gardien.'
                      : locale === 'pl'
                      ? 'Aby towarzyszyć Twojemu życiu modlitewnemu w tym czasie łaski, wszystkie narzędzia kontemplacyjne LumenPax (ciągłe Chóralne Audio przy aktywnym ekranie, Wieczna Świeca i Święte Materiały do pobrania) są dla Ciebie całkowicie otwarte i bezpłatne do 31 grudnia. Od stycznia będziesz mógł wesprzeć to dzieło jako Kustosz.'
                      : locale === 'de'
                      ? 'Um dein Gebetsleben in dieser Zeit der Gnade zu begleiten, stehen dir alle kontemplativen Werkzeuge von LumenPax (durchgehendes Chor-Audio bei aktivem Bildschirm, Ewiges Licht und Sakrale Downloads) bis zum 31. Dezember völlig offen und kostenfrei zur Verfügung. Ab Januar kannst du dieses Werk als Kustos unterstützen.'
                      : locale === 'tl'
                      ? 'Upang samahan ang iyong buhay-panalangin sa panahong ito ng biyaya, ang lahat ng kagamitang pagninilay ng LumenPax (tuluy-tuloy na Choral Audio habang bukas ang screen, Walang-patid na Kandila, at Banal na Downloads) ay ganap na bukas at libre para sa iyo hanggang Disyembre 31. Simula sa Enero, maaari mong piliing suportahan ang gawaing ito bilang Katiwala.'
                      : locale === 'ko'
                      ? '이 은총의 시기에 여러분의 기도 생활과 함께하기 위해, LumenPax의 모든 관상 도구(화면 켜짐 상태의 연속 성가 오디오, 영원한 등불, 성화 다운로드)가 12월 31일까지 완전히 무료로 개방됩니다. 1월부터는 수호자로서 이 사도직을 후원하실 수 있습니다.'
                      : locale === 'vi'
                      ? 'Để đồng hành cùng đời sống cầu nguyện của bạn trong mùa hồng ân này, toàn bộ công cụ chiêm niệm của LumenPax (Âm thanh Thánh ca liên tục, Nến Chầu Vĩnh Cửu và Tải xuống Ảnh Thánh) được mở hoàn toàn miễn phí cho đến hết ngày 31 tháng 12. Từ tháng Giêng, bạn có thể chọn nâng đỡ sứ vụ này với tư cách Người Bảo Trợ.'
                      : locale === 'ml'
                      ? 'കൃപയുടെ ഈ കാലത്ത് നിങ്ങളുടെ പ്രാർത്ഥനാ ജീവിതത്തിന് കൂട്ടായിരിക്കാൻ, LumenPax-ലെ എല്ലാ ധ്യാന ഉപകരണങ്ങളും (തുടർച്ചയായ കോറൽ ഓഡിയോ, കെടാവിളക്ക്, വിശുദ്ധ ഡൗൺലോഡുകൾ) ഡിസംബർ 31 വരെ പൂർണ്ണമായും സൗജന്യമായി തുറന്നിരിക്കുന്നു. ജനുവരി മുതൽ ഒരു കസ്റ്റോഡിയനായി ഈ ശുശ്രൂഷയെ താങ്ങാൻ നിങ്ങൾക്ക് തിരഞ്ഞെടുക്കാം.'
                      : locale === 'id'
                      ? 'Untuk menemani hidup doa Anda di masa penuh rahmat ini, seluruh sarana kontemplatif LumenPax (Audio Paduan Suara berkelanjutan dengan layar aktif, Lilin Abadi, dan Unduhan Suci) terbuka sepenuhnya secara gratis hingga 31 Desember. Mulai Januari, Anda dapat memilih untuk menopang karya ini sebagai Penjaga.'
                      : locale === 'sw'
                      ? 'Ili kusindikiza maisha yako ya sala katika wakati huu wa neema, zana zote za tafakuri za LumenPax (Sauti ya Kwaya endelevu, Mshumaa wa Kudumu, na Vipakuliwa Vitakatifu) ziko wazi na bila malipo kwako hadi tarehe 31 Desemba. Kuanzia Januari, unaweza kuchagua kutegemeza kazi hii kama Mlinzi.'
                      : locale === 'hr'
                      ? 'Kako bismo pratili vaš molitveni život u ovom vremenu milosti, svi kontemplativni alati LumenPaxa (neprekidni zborski zvuk uz aktivan zaslon, Vječna svijeća i Sveta preuzimanja) potpuno su vam otvoreni i besplatni do 31. prosinca. Od siječnja možete odabrati poduprijeti ovo djelo kao Čuvar.'
                      : locale === 'ht'
                      ? 'Pou akonpaye lavi lapriyè w nan tan gras sa a, tout zouti kontanplatif LumenPax yo (Odyo Koral kontinyèl ak ekran aktif, Balèn Pèpetyèl ak Telechajman Sakre) louvri nèt e gratis pou ou jiska 31 desanm. Apati janvye, ou ka chwazi soutni zèv sa a kòm Gadyen.'
                      : 'Para acompañar tu vida de oración en este tiempo de gracia, todas las herramientas contemplativas de LumenPax (Audio Coral continuo con pantalla activa, Cirio Perpetuo y Descargables Sacros) están completamente abiertas y gratuitas para ti hasta el 31 de diciembre. A partir de enero, podrás optar por sostener esta obra como Custodio.'}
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
                      title="Cambiar devoción"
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
                      if (candleLinked && !candleLitVisual) {
                        handleDirectCandleLight();
                      } else if (!candleLitVisual) {
                        openIntentions('cirio');
                      }
                    }}
                    onContextMenu={(e) => e.preventDefault()}
                    style={{ WebkitTouchCallout: 'none' }}
                    role={!candleLitVisual ? "button" : undefined}
                    tabIndex={!candleLitVisual ? 0 : undefined}
                    className={`flex flex-col items-center relative z-10 select-none touch-none touch-callout-none [-webkit-touch-callout:none] ${!candleLitVisual ? "cursor-pointer active:scale-95 transition-transform" : ""}`}
                    title={candleLinked && !candleLitVisual ? "Toca para encender tu Cirio" : undefined}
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
                    
                    <div className="w-8 sm:w-10 h-14 sm:h-20 bg-gradient-to-b from-[#FFFDF9] to-[#E5DFD3] dark:from-[#fdfbf7] dark:to-[#e3e1db] rounded-t-sm shadow-[0_4px_16px_rgba(212,175,55,0.25)] dark:shadow-[0_0_12px_rgba(212,175,55,0.15)] relative flex flex-col items-center justify-center border border-[#D8D0C0] dark:border-[#c8c6c0]">
                       <span className="text-[#8c1c13] font-serif text-xs sm:text-sm leading-none mb-0.5 font-bold">Α</span>
                       <svg width="12" height="16" viewBox="0 0 22 34" fill="none" className="text-[#8c1c13] my-0.5 sm:w-[14px] sm:h-[20px]">
                         <rect x="10" y="0" width="2" height="34" fill="currentColor" />
                         <rect x="2" y="10" width="18" height="2" fill="currentColor" />
                       </svg>
                       <span className="text-[#8c1c13] font-serif text-xs sm:text-sm leading-none mt-0.5 font-bold">Ω</span>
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
                      title="Cambiar devoción"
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
                      onClick={() => router.push(`/${locale}/novena`)}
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
                    <div className="w-full text-center py-2 px-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-sm font-serif font-semibold text-[#78530D] dark:text-[#E5C158] animate-in fade-in duration-200 shadow-2xs">
                      <span>✨ Tu intención está lista. Toca el botón para encender tu Cirio en el Altar.</span>
                    </div>
                  )}

                  <button 
                    type="button"
                    onClick={() => {
                      if (candleLinked && !candleLitVisual) {
                        handleDirectCandleLight();
                      } else if (candleLitVisual || !candleLinked) {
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
                        ? (dict.Altar?.tap_to_light || "🔥 Toca para Encender tu Cirio")
                        : (dict.Altar?.light_candle || rt.light)}
                    </span>
                  </button>

                  {/* Puente Inmediato: Invitación cálida de un solo toque tras encender el cirio */}
                  {candleLitVisual && !candleEmber && (
                    <div className="w-full mt-2 p-3.5 sm:p-4 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 flex flex-col gap-2.5 text-center shadow-sm animate-in fade-in duration-300">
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
                        <span>{dict.Altar?.post_lighting_circle_btn || "🕯️ Crear Capilla Íntima"}</span>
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
                      className="w-full mt-2 py-2.5 px-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/10 hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] font-semibold text-sm inline-flex items-center justify-center text-center gap-2 cursor-pointer active:scale-95 transition-all shadow-2xs leading-snug"
                    >
                      <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500 shrink-0" />
                      <span>{dict.Altar?.capilla_unlit_action || "⛪ Crear Capilla Íntima"}</span>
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
                onClick={() => openIntentions('rosario')} 
                className="w-full py-3 px-4 rounded-xl sm:rounded-2xl font-semibold text-[15px] sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] shadow-sm min-h-[48px] sm:min-h-[52px]"
              >
                <RosaryIcon size={20} className="text-[#78530D] dark:text-[#E5C158]" />
                <span>{dict.Altar?.pray_rosary || "Santo Rosario"}</span>
              </button>

              {/* Botón 3: Iniciar Novena - Misma jerarquía que Santo Rosario */}
              <button 
                onClick={() => openIntentions('novena')} 
                className="w-full py-3 px-4 rounded-xl sm:rounded-2xl font-semibold text-[15px] sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D6CFC2] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] shadow-sm min-h-[48px] sm:min-h-[52px]"
              >
                <CalendarClock size={20} className="text-[#78530D] dark:text-[#E5C158]" />
                <span>{t('start_novena')}</span>
              </button>

              {/* BANNER DE "COMPROMISO PENDIENTE DE HOY" EN EL ALTAR */}
              {(() => {
                const pendingOrActive = activeReminders
                  .filter(r => r.enabled)
                  .map(r => ({ reminder: r, progress: calculateReminderProgress(r) }))
                  .filter(item => !item.progress.isExpired)
                  .sort((a, b) => (a.progress.isCompletedToday === b.progress.isCompletedToday ? 0 : a.progress.isCompletedToday ? 1 : -1));

                if (pendingOrActive.length === 0) return null;
                const { reminder: r, progress } = pendingOrActive[0];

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
                          {progress.totalDays > 0 ? (
                            <>
                              {(dict?.Reminders?.day_progress || "Día {day} de {total}")
                                .replace('{day}', String(progress.currentDay))
                                .replace('{total}', String(progress.totalDays))}: {formatNovenaTitle(r.title, locale)}
                            </>
                          ) : (
                            <>{formatNovenaTitle(r.title, locale)}</>
                          )}
                        </p>
                        <span className="text-sm text-[#78530D] dark:text-[#E5C158] font-serif block mt-0.5 leading-snug">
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
                            if (r.type === 'novena') {
                              router.push(`/${locale}/novena`);
                            } else if (r.type === 'candle') {
                              setPersonalIntentionsSheetOpen(true);
                            } else if (r.type === 'devotional_morning') {
                              router.push(`/${locale}/devocionario?turno=manana`);
                            } else if (r.type === 'devotional_evening') {
                              router.push(`/${locale}/devocionario?turno=noche`);
                            } else if (r.type === 'rosary') {
                              router.push(`/${locale}/rezo`);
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
                          <span className="hidden sm:inline">Completado</span>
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
                <span>En comunión con la comunidad de <strong className="text-[#111113] dark:text-[#F4F4F5] font-semibold">{linkedParish}</strong>{linkedPriest ? ` (${linkedPriest})` : ''}</span>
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
                <span className="text-xs sm:text-sm uppercase font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-2.5 sm:px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/25 inline-flex items-center justify-center text-center leading-snug shrink-0 shadow-2xs">
                  {DAILY_PRAYER_BADGE_LABELS[locale] || DAILY_PRAYER_BADGE_LABELS.es}
                </span>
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
                  <span className="text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-2.5 py-1 rounded-md border border-[#78530D]/30 dark:border-[#D4AF37]/30 whitespace-nowrap shrink-0 shadow-2xs">
                    {dailyGospel.citation}
                  </span>
                </div>

                {/* Versículo del Evangelio en Tipografía Serif Amplia e Itálica */}
                <p className="font-serif italic text-lg sm:text-xl text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  &quot;{dailyGospel.verse}&quot;
                </p>

                {/* Pie con Referencia Bíblica y Botón Estado del Día */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10 flex-wrap">
                  <span className="text-[15px] font-medium text-[#3F3F46] dark:text-[#E4E4E7]">
                    {dailyGospel.book} ({dailyGospel.citation})
                  </span>

                  <button
                    type="button"
                    onClick={() => setDailyStatusModalOpen(true)}
                    className="min-h-[44px] flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl border border-[#78530D]/50 dark:border-[#D4AF37]/50 bg-[#78530D]/10 hover:bg-[#78530D]/20 text-[#78530D] dark:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/25 dark:text-[#E5C158] font-serif text-sm sm:text-[15px] font-semibold uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-xs"
                    title="Crear y descargar imagen vertical 9:16 (1080x2400) para Estados de WhatsApp e Historias de Redes Sociales"
                  >
                    <span>{dict.Altar?.daily_status_btn || "📱 Estado del Día (9:16)"}</span>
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
                    <span>{dict.Altar?.find_church_btn || "📍 Buscar Iglesia Católica Cercana"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfessionModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] text-[15px] font-semibold text-[#78530D] dark:text-[#E5C158] hover:text-amber-950 dark:hover:text-[#F3EFE6] bg-[#78530D]/10 hover:bg-[#78530D]/20 dark:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/25 border border-[#78530D]/50 dark:border-[#D4AF37]/50 px-4 py-2 rounded-full transition-all active:scale-95 shadow-xs cursor-pointer"
                    title="Examen de Conciencia Breve estructurado según los 10 Mandamientos y el Catecismo"
                  >
                    <span>🕊️</span>
                    <span>{CONFESSION_BTN_LABELS[locale] || CONFESSION_BTN_LABELS.es}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* MODAL 2: SELECTOR VISUAL DE SANTOS Y ADVOCACIONES */}
      {saintPickerType && (
        <div className="fixed inset-0 z-[130] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto pointer-events-auto">
          <div className="absolute inset-0" onClick={handleCloseSaintPicker}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#111113] dark:text-white rounded-3xl p-6 w-full max-w-md md:max-w-lg border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col z-10">
            <button 
              onClick={handleCloseSaintPicker} 
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
            >
              <X size={18} />
            </button>
            
            <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold mb-1">
              {saintPickerType === 'patron' ? t('patron_saint') : t('marian_devotion')}
            </h3>
            <p className="text-[#3F3F46] dark:text-[#E4E4E7] text-sm mb-3">
              {saintPickerType === 'patron' 
                ? t('choose_patron') 
                : t('choose_marian')}
            </p>

            {/* BARRA DE BÚSQUEDA Y ENTRADA PERSONALIZADA ARRIBA */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (customSaintText.trim()) selectSaint(customSaintText.trim());
              }}
              className="mb-3 flex gap-2 shrink-0"
            >
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3F3F46] dark:text-[#E4E4E7] pointer-events-none" />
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
                  placeholder={saintPickerType === 'patron' ? "Buscar o escribir santo..." : "Buscar o escribir advocación..."}
                  className="w-full bg-[#E5DFD3] dark:bg-black/50 border border-black/15 dark:border-white/15 rounded-xl pl-9 pr-9 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]"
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
            
            <div className="overflow-y-auto flex-1 pr-1 flex flex-col gap-2 mb-2">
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
                              labelSingular="devoción encontrada"
                              labelPlural="devociones encontradas"
                            />
                          </div>
                        )}
                        {filteredDb.length === 0 ? (
                          <div className="col-span-1 sm:col-span-2 text-center py-6 px-3 text-sm text-[#3F3F46] dark:text-[#E4E4E7] bg-black/5 dark:bg-white/5 rounded-2xl border border-dashed border-black/15 dark:border-white/15 search-result-item">
                            <p className="mb-1 font-serif text-base font-bold text-[#111113] dark:text-[#F4F4F5]">
                              No se encontraron resultados en el catálogo
                            </p>
                            <p className="mb-3 leading-relaxed">
                              Pulsa &ldquo;Elegir&rdquo; para colocar &ldquo;{customSaintText}&rdquo; como devoción en tu altar.
                            </p>
                            <button
                              type="button"
                              onClick={() => selectSaint(customSaintText.trim())}
                              className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
                            >
                              Elegir &ldquo;{customSaintText.trim()}&rdquo;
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
                                className="search-result-item p-3 text-left rounded-xl bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] transition-all active:scale-95 flex items-center gap-2.5 cursor-pointer py-3 h-auto min-h-[48px]"
                              >
                                {saint.image_url ? (
                                  <img src={saint.image_url} alt={title} className="w-6 h-6 rounded-full object-cover shrink-0" />
                                ) : (
                                  <div className="w-6 h-6 rounded-full bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                                    {saintPickerType === 'patron' ? (
                                      <User size={13} className="text-[#E4E4E7]" />
                                    ) : (
                                      <Crown size={13} className="text-[#E4E4E7]" />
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
                        <p className="mb-1 font-medium text-[#111113] dark:text-[#F4F4F5]">No se encontraron resultados</p>
                        <p>Pulsa &ldquo;Elegir&rdquo; para colocar &ldquo;{customSaintText}&rdquo; como devoción en tu altar.</p>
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
                            labelSingular="devoción encontrada"
                            labelPlural="devociones encontradas"
                          />
                        </div>
                      )}
                      {filteredPopular.map((item, index) => (
                        <button
                          key={item}
                          onClick={() => selectSaint(item)}
                          style={{ animationDelay: `${Math.min(index * 20, 200)}ms` }}
                          className="search-result-item p-3 text-left rounded-xl bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 hover:border-[#78530D]/60 dark:hover:border-[#D4AF37]/60 text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] transition-all active:scale-95 flex items-center gap-2 cursor-pointer py-3 h-auto min-h-[48px]"
                        >
                          <div className="w-6 h-6 rounded-full bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                            {saintPickerType === 'patron' ? (
                              <User size={13} className="text-[#E4E4E7]" />
                            ) : (
                              <Crown size={13} className="text-[#E4E4E7]" />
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
        <div className="fixed inset-0 z-[110] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto pointer-events-auto">
          <div className="absolute inset-0" onClick={() => setIntentionsSheetOpen(false)}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#111113] dark:text-white rounded-3xl p-6 sm:p-7 w-full max-w-md md:max-w-lg border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col z-10">
            <button 
              onClick={() => setIntentionsSheetOpen(false)} 
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
            >
              <X size={18} />
            </button>
            
            <div className="flex flex-col gap-0.5 mb-1">
              <span className="text-sm uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                {pendingAction === 'cirio' && <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500" />}
                {pendingAction === 'rosario' && <RosaryIcon size={14} className="text-[#78530D] dark:text-[#D4AF37]" />}
                {pendingAction === 'novena' && <CalendarClock size={14} className="text-[#78530D] dark:text-[#D4AF37]" />}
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
            <p className="text-[#3F3F46] dark:text-[#E4E4E7] text-sm mb-3 flex items-center gap-1.5 leading-relaxed">
              <Shield size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>{t('sheet_private')}</span>
            </p>

            {/* Selector de Modo: Elegir Intención Existente o Nueva */}
            {pendingAction === 'rosario' && (candleLinked?.text || (isCandleLit && personalIntentions.find(i => i.type === 'cirio')?.text)) && (
              <div className="mb-3 p-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/40 text-sm flex flex-col gap-1.5">
                <span className="font-serif font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                  <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500" />
                  <span>Intención de tu Cirio encendido</span>
                </span>
                <p className="text-[#111113] dark:text-[#F4F4F5] italic text-sm leading-relaxed">
                  &quot;{candleLinked?.text || personalIntentions.find(i => i.type === 'cirio')?.text}&quot;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const cText = candleLinked?.text || personalIntentions.find(i => i.type === 'cirio')?.text || '';
                    setNewText(cText);
                    setNewCat('cirio');
                    setAltarSheetTab('new');
                  }}
                  className="self-start text-sm font-bold text-[#78530D] dark:text-[#E5C158] underline hover:opacity-80 cursor-pointer"
                >
                  Adoptar para este Rosario →
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 bg-[#E5DFD3] dark:bg-black/40 p-1 rounded-xl mb-4 text-sm font-bold">
              <button
                type="button"
                onClick={() => setAltarSheetTab('existing')}
                className={`py-2 px-3 rounded-lg transition-all cursor-pointer inline-flex items-center justify-center text-center leading-snug ${
                  altarSheetTab === 'existing'
                    ? 'bg-[#D4AF37] text-[#111113] shadow-sm'
                    : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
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
                    : 'text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {t('sheet_write_new')}
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-1">
              {altarSheetTab === 'existing' ? (
                <div className="space-y-3">
                  {/* Pestañas de grupo */}
                  <div className="flex flex-wrap border-b border-black/10 dark:border-white/10 text-sm font-bold gap-1">
                    <button
                      type="button"
                      onClick={() => setAltarGroupTab('global')}
                      className={`pb-2 px-2 transition-all cursor-pointer border-b-2 ${
                        altarGroupTab === 'global'
                          ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      {t('sheet_world_causes')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAltarGroupTab('personal')}
                      className={`pb-2 px-2 transition-all cursor-pointer border-b-2 ${
                        altarGroupTab === 'personal'
                          ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      {t('sheet_my_intentions')} ({personalIntentions.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAltarGroupTab('circles')}
                      className={`pb-2 px-2 transition-all cursor-pointer border-b-2 ${
                        altarGroupTab === 'circles'
                          ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
                      }`}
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
                          const isSelected = selectedIntentionId === item.id || newText === item.text;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectIntention(item.category, item.text, item.id)}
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
                                &quot;{item.text}&quot;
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
                            setIntentionsSheetOpen(false);
                            router.push(`/${locale}/intercesion?create=circle${newText ? `&title=${encodeURIComponent(newText)}` : ''}`);
                          }}
                          className="w-full py-2.5 px-3 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 hover:bg-[#78530D]/20 dark:hover:bg-[#D4AF37]/25 border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center text-center gap-1.5 cursor-pointer transition-all"
                        >
                          <span>+ {dict.Altar?.post_lighting_circle_btn || 'Crear Capilla Íntima'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Botón flotante de confirmación y encendido (Alternativa explícita) */}
                  <div className="sticky bottom-0 pt-3 pb-1 bg-gradient-to-t from-[#FDFBF7] dark:from-[#18181B] via-[#FDFBF7]/95 dark:via-[#18181B]/95 to-transparent z-10">
                    <button 
                      type="button"
                      onClick={() => executeAction()} 
                      disabled={!newText.trim() || isSaving || isAutoAdvancing}
                      className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] py-3.5 px-4 font-bold uppercase tracking-wider rounded-xl active:scale-95 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)] text-sm flex items-center justify-center gap-2 disabled:opacity-40 min-h-[48px] cursor-pointer"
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
                        className="bg-[#E5DFD3] dark:bg-black/60 border border-black/15 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm text-[#111113] dark:text-[#F4F4F5] focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full appearance-none font-medium"
                      >
                        {categories.map(c => <option key={c.id} value={c.id} className="bg-[#F3EFE6] text-[#111113] dark:bg-[#1c1c1e] dark:text-white">{c.label}</option>)}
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
                      className="bg-[#E5DFD3] dark:bg-black/60 border border-black/15 dark:border-white/15 rounded-xl px-4 py-3.5 text-base text-[#111113] dark:text-[#F4F4F5] focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full resize-none h-24 leading-relaxed placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8]"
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
                      safeSetItem('lumenpax_active_rosary_intention', "Por las intenciones de la Santa Iglesia y la paz del mundo");
                      setNavigatingState(true);
                      setIntentionsSheetOpen(false);
                      router.push(`/${locale}/rezo`);
                    }}
                    className="text-sm text-[#78530D] dark:text-[#E5C158] hover:underline font-serif font-semibold cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>Rezar sin intención específica (por las intenciones de la Iglesia) →</span>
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
          </div>
        </div>
      )}

      {/* MODAL: CONFIRMACIÓN Y RECORDATORIO DE CALENDARIO (9 DÍAS) */}
      {calendarConfirmation && calendarConfirmation.isOpen && (
        <div className="fixed inset-0 z-[125] flex flex-col justify-end md:justify-center md:items-center pointer-events-auto animate-in fade-in duration-200">
          <div 
            className="absolute inset-0 bg-black/75 backdrop-blur-sm" 
            onClick={() => {
              if (calendarConfirmation.type === 'novena') {
                router.push(`/${locale}/novena`);
              }
              setCalendarConfirmation(null);
            }} 
          />
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#18181B] text-[#111113] dark:text-white rounded-t-3xl md:rounded-2xl p-6 md:p-7 w-full max-w-md md:max-w-lg border-t md:border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-300">
            <button 
              onClick={() => {
                if (calendarConfirmation.type === 'novena') {
                  router.push(`/${locale}/novena`);
                }
                setCalendarConfirmation(null);
              }} 
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                {calendarConfirmation.type === 'cirio' ? (
                  <Flame size={20} className="text-amber-600 dark:text-amber-400 fill-amber-500 animate-pulse" />
                ) : (
                  <CalendarClock size={20} />
                )}
              </div>
              <div>
                <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-xl font-bold">
                  {calendarConfirmation.type === 'cirio'
                    ? "🔥 Cirio Encendido en tu Altar"
                    : (dict?.Altar?.novena_started_title || "Novenario Encomendado")}
                </h3>
                <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-medium">
                  {calendarConfirmation.type === 'cirio'
                    ? "Tu ofrenda está encendida ante el Señor y los santos · 9 días de lámpara continua"
                    : "9 días de oración constante"}
                </span>
              </div>
            </div>

            {calendarConfirmation.description && (
              <div className="bg-[#EAE4D7] dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-4 my-4">
                <span className="text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block mb-1">
                  Intención Encomendada:
                </span>
                <p className="text-sm italic text-[#111113] dark:text-[#F4F4F5] font-serif leading-relaxed">
                  &quot;{calendarConfirmation.description}&quot;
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
                className="w-full inline-flex items-center justify-center text-center gap-2 py-3.5 px-4 rounded-xl border border-[#78530D]/45 dark:border-[#D4AF37]/50 hover:border-[#78530D] dark:hover:border-[#D4AF37] text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] bg-black/5 dark:bg-[#121214] transition-all cursor-pointer active:scale-95 shadow-sm leading-snug"
              >
                <Bell size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>{dict?.Reminders?.activate_btn ? dict.Reminders.activate_btn.replace(/^\[\s*|\s*\]$/g, '') : "🔔 Activar recordatorio en la app"}</span>
              </button>

              {/* Botón Principal: Permanecer en Oración / Comenzar Novena */}
              <button
                type="button"
                onClick={() => {
                  if (calendarConfirmation.type === 'cirio') {
                    setCalendarConfirmation(null);
                  } else if (calendarConfirmation.type === 'novena') {
                    router.push(`/${locale}/novena`);
                    setCalendarConfirmation(null);
                  }
                }}
                className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-sm uppercase tracking-wider py-3.5 px-4 rounded-xl transition-transform active:scale-95 shadow-md flex items-center justify-center cursor-pointer gap-2"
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
        <div className="fixed inset-0 z-[110] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto pointer-events-auto">
          <div className="absolute inset-0" onClick={() => setPersonalIntentionsSheetOpen(false)}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#111113] dark:text-white rounded-3xl p-6 sm:p-7 w-full max-w-md md:max-w-lg border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col z-10">
            <button 
              onClick={() => setPersonalIntentionsSheetOpen(false)} 
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
            >
              <X size={18} />
            </button>
            
            <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold mb-1">Mis Peticiones Personales</h3>
            <p className="text-[#3F3F46] dark:text-[#E4E4E7] text-sm mb-5 flex items-center gap-1.5 leading-relaxed">
              <Shield size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>Privadas • Guardadas en tu altar personal</span>
            </p>
            
            <div className="flex flex-col gap-3 overflow-y-auto pr-1">
               {personalIntentions.length === 0 ? (
                 <div className="text-center text-[#3F3F46] dark:text-[#E4E4E7] text-sm py-10 bg-[#EAE4D7] dark:bg-[#27272a]/50 rounded-2xl border border-black/10 dark:border-white/10 p-6">
                   <p className="font-medium text-[#111113] dark:text-[#F4F4F5] mb-1">No tienes peticiones registradas aún.</p>
                   <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7]">Al encender un cirio u orar con intención, se guardarán aquí.</p>
                 </div>
               ) : (
                 personalIntentions.slice().reverse().map(intent => {
                   const catLabel = categories.find(c => c.id === intent.category)?.label || 'Especial';
                   
                   let icon = null;
                   let typeLabel = "Oración";
                   if(intent.type === 'cirio') { icon = <Flame size={18} className="text-[#78530D] dark:text-[#D4AF37]"/>; typeLabel = "Cirio"; }
                   if(intent.type === 'rosario') { icon = <RosaryIcon size={18} className="text-[#78530D] dark:text-[#D4AF37]"/>; typeLabel = "Rosario"; }
                   if(intent.type === 'novena') { icon = <CalendarClock size={18} className="text-[#78530D] dark:text-[#D4AF37]"/>; typeLabel = "Novena"; }

                   const isExpired = intent.type === 'cirio' && Boolean(intent.expiresAt && new Date(intent.expiresAt) <= new Date());

                   return (
                     <div key={intent.id} className="bg-[#EAE4D7] dark:bg-[#27272a] border border-black/10 dark:border-white/10 rounded-2xl p-4 flex flex-col gap-2 relative shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] font-bold flex items-center gap-1.5">
                            {icon} {typeLabel} {isExpired && intent.type === 'cirio' ? '(Apagado)' : ''}
                          </span>
                          <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7]">
                             {new Date(intent.date).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#3F3F46] dark:text-[#E4E4E7]">
                           {catLabel}
                        </span>
                        <p className="text-base leading-relaxed italic text-[#111113] dark:text-[#F4F4F5] font-serif">
                           &quot;{intent.text}&quot;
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
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#111113] dark:text-white border border-[#78530D]/40 dark:border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-md md:max-w-lg w-full shadow-2xl relative max-h-[92vh] overflow-y-auto">
            <button 
              onClick={() => setMissionOpen(false)} 
              className="absolute top-3 right-3 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] p-3 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Cerrar modal de misión"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-2xl">🌿</span>
              <h3 className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold">Misión LumenPax</h3>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-[#111113] dark:text-[#F4F4F5] leading-relaxed mb-4">
              &quot;Luz de Cristo para el alma y paz para el hogar.&quot;
            </p>

            <div className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] space-y-3 leading-relaxed mb-6 font-sans">
              <p>
                LumenPax nace como un santuario digital para preservar y avivar la devoción católica en la vida cotidiana.
              </p>
              <p>
                A través del altar doméstico, el encendido del cirio, la oración guiada del Santo Rosario y la intercesión mutua, buscamos conectar a los fieles en comunión de plegaria permanente.
              </p>
            </div>

            <Link
              href={`/${locale}/ajustes`}
              onClick={() => setMissionOpen(false)}
              className="block w-full text-center border border-[#78530D]/50 dark:border-[#D4AF37]/50 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] font-semibold py-3 px-4 rounded-2xl text-sm uppercase tracking-wider mb-3 transition-colors cursor-pointer"
            >
              • Sostener el Santuario Digital
            </Link>

            {/* Acordeón para Parroquias y Sitios Web: Integra el Altar del Día */}
            {(() => {
              const embedLabels = EMBED_PARISH_LABELS[locale] || EMBED_PARISH_LABELS.es;
              return (
                <div className="pt-2 border-t border-black/10 dark:border-white/10 text-left mb-3">
                  <button
                    type="button"
                    onClick={() => setEmbedAccordionOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between gap-2 py-2 text-sm font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline cursor-pointer group"
                  >
                    <span className="flex items-center gap-1.5 text-left">
                      <span>⛪</span>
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
                    <div className="mt-2 p-3 rounded-2xl bg-black/5 dark:bg-black/40 border border-[#78530D]/30 dark:border-[#D4AF37]/30 space-y-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
                      <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed font-sans">
                        {embedLabels.desc}
                      </p>

                      <div className="relative">
                        <pre className="p-2.5 rounded-xl bg-[#121214] border border-[#27272A] text-xs font-mono text-[#E5C158] overflow-x-auto whitespace-pre-wrap break-all select-all leading-tight">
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
                        className="w-full py-2 px-3 rounded-xl bg-[#27272A] hover:bg-[#323238] border border-[#D4AF37]/40 text-[#E5C158] text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-98"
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
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3.5 px-6 rounded-2xl text-sm uppercase tracking-wider transition-transform active:scale-95 shadow-md cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL 6: AVISO SOLEMNE DE MECENAZGO MISIONERO / FONDO FRATERNO */}
      {showMissionaryNotice && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#18181B] text-[#F4F4F5] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 max-w-md md:max-w-lg w-full shadow-[0_0_50px_rgba(212,175,55,0.25)] relative text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#27272A] border border-[#D4AF37]/50 mb-4 shadow-inner">
              <Flame size={32} className="text-[#D4AF37] animate-pulse" />
            </div>

            <span className="block text-xs sm:text-sm uppercase font-bold tracking-[0.25em] text-[#D4AF37] mb-2">
              {custodyTexts.altarModal.badge}
            </span>

            <h3 className="font-serif text-2xl font-bold text-white mb-4 leading-snug">
              {custodyTexts.altarModal.title}
            </h3>

            <p className="font-serif text-base sm:text-lg italic text-[#F4F4F5] leading-relaxed mb-6 px-2">
              &laquo;{custodyTexts.altarModal.message.replace(/^«|»$/g, '')}&raquo;
            </p>

            <button
              onClick={() => {
                safeSetItem('lumenpax_missionary_modal_shown', 'true');
                setShowMissionaryNotice(false);
                setIsCandleLit(true);
                saveAltarCookie({ isCandleLit: true });
              }}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-transform active:scale-95 shadow-[0_4px_25px_rgba(212,175,55,0.35)] cursor-pointer"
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
          intention: candleLinked?.text || "",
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
          setCapillaModalOpen(false);
          router.push(`/${locale}/intercesion?create=circle${activeCandleText ? `&title=${encodeURIComponent(activeCandleText)}` : ''}`);
        }}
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
              className="w-76 max-w-[calc(100vw-1.5rem)] rounded-2xl surface-menu-opaque bg-[#FAF7F0] dark:bg-[#18181B] border-2 border-[#78530D] dark:border-[#D4AF37] shadow-[0_25px_60px_rgba(0,0,0,0.95)] p-4 flex flex-col gap-3.5 text-left animate-in fade-in zoom-in-95 duration-150 isolate"
              style={{
                backgroundColor: 'var(--color-surface-menu, #18181B)',
                opacity: 1,
              }}
            >
              {/* Encabezado del menú */}
              <div className="flex items-center justify-between pb-2 border-b border-[#E5DFD3] dark:border-white/10">
                <span className="text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158]">
                  {SETTINGS_MODAL_TITLES[locale] || dict.Settings?.modal_title || "Ajustes del Altar"}
                </span>
                <button
                  type="button"
                  onClick={() => setSettingsMenuOpen(false)}
                  className="text-[#3F3F46] hover:text-[#111113] dark:text-[#E4E4E7] dark:hover:text-[#F4F4F5] p-1.5 rounded-lg cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  aria-label="Cerrar menú"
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
                <span className="text-xs text-[#78530D] dark:text-[#E5C158] font-serif font-bold">
                  ❓
                </span>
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
