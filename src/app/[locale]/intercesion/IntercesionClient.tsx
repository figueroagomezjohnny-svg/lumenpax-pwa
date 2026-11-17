"use client";

import { safeGetItem, safeSetItem } from '@/lib/safeStorage';
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Globe,
  Heart,
  Plus,
  Share2,
  Flame,
  KeyRound,
  Shield,
  Lock,
  Users,
  CalendarClock,
  X,
  ChevronRight,
  QrCode,
  Flag,
  Search,
  Sparkles,
  Check,
  Clock,
  RefreshCw,
} from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import LiturgicalQrModal from '@/components/LiturgicalQrModal';
import SearchFeedbackBar from '@/components/SearchFeedbackBar';
import SearchHighlight from '@/components/SearchHighlight';
import { ActiveNovenaConflictModal, ActiveRosaryResumeModal } from '@/components/AltarPillarModals';
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation';
import { useDevotionalState } from '@/hooks/useDevotionalState';
import {
  CANONICAL_NOVENA_SAINTS,
  getLocalizedNovenaSaintName,
  getMysterySetForDate,
  getRemainingCandleTime,
  sanitizeIntentionTitle,
} from '@/lib/devotionalState';
import { useScrollLock } from '@/lib/scrollLock';
import { useScrollPreservation } from '@/hooks/useScrollPreservation';
import { triggerTactileFeedback } from '@/lib/haptics';
import { getClientUserToken } from '@/lib/altarSync';
import { getIntercesionExtra } from '@/lib/intercesionExtraI18n';
import { resolveDictionaryText } from '@/lib/devotionalTextResolver';
import {
  GlobalCauseItem,
  ClosedCircleItem,
  getJoinedCirclesAction,
  getIntentionByIdAction,
  createClosedCircleAction,
  joinPrayerCommitAction,
  declareGraceGrantedAction,
  reportIntentionAction,
} from './actions';

export interface IntercesionClientProps {
  locale: string;
  dict: Record<string, Record<string, string>>;
  initialGlobalCauses: GlobalCauseItem[];
  viralCat?: string;
  viralId?: string;
  initialCreateCircle?: boolean;
  initialCircleTitle?: string;
}

export interface LocalPersonalIntention {
  id: string;
  category: string;
  text: string;
  date: string;
  type?: 'cirio' | 'rosario' | 'novena';
  expiresAt?: string | null;
  is_granted?: boolean;
}

const stripPlusPrefix = (val?: string) => (val ? val.replace(/^\+\s*/, '').trim() : '');
const stripUiSymbolPrefix = (val?: string) =>
  val ? val.replace(/^[\s✓✔✨🕊️🕯️]+/u, '').trim() : '';

export const GRATITUDE_SHARE_MESSAGES: Record<string, string> = {
  es: 'Damos gracias a Dios por los frutos de esta oración en LumenPax. Únete a nuestra alabanza aquí:',
  en: 'We give thanks to God for the fruits of this prayer on LumenPax. Join our praise here:',
  pt: 'Damos graças a Deus pelos frutos desta oração no LumenPax. Junte-se ao nosso louvor aqui:',
  it: 'Rendiamo grazie a Dio per i frutti di questa preghiera su LumenPax. Unisciti alla nostra lode qui:',
  fr: 'Nous rendons grâce à Dieu pour les fruits de cette prière sur LumenPax. Rejoignez notre louange ici :',
  pl: 'Dziękujemy Bogu za owoce tej modlitwy w LumenPax. Dołącz do naszego dziękczynienia tutaj:',
  de: 'Wir danken Gott für die Früchte dieses Gebets auf LumenPax. Schließe dich unserem Lobpreis hier an:',
  tl: 'Nagpapasalamat kami sa Diyos para sa mga bunga ng panalanging ito sa LumenPax. Makiisa sa aming papuri dito:',
  ko: 'LumenPax에서 이 기도의 열매에 대해 하느님께 감사드립니다. 여기서 우리의 찬미에 함께해 주세요:',
  vi: 'Chúng tôi tạ ơn Chúa vì những hoa trái của lời cầu nguyện này trên LumenPax. Hãy cùng hiệp lời tạ ơn tại đây:',
  ml: 'LumenPax-ലെ ഈ പ്രാർത്ഥനയുടെ ഫലങ്ങൾക്കായി ഞങ്ങൾ ദൈവത്തിന് നന്ദി പറയുന്നു. ഞങ്ങളുടെ സ്തുതിപ്പിൽ പങ്കുചേരൂ:',
  id: 'Kami mengucap syukur kepada Tuhan atas buah-buah doa ini di LumenPax. Bergabunglah dalam pujian kami di sini:',
  sw: 'Tunamshukuru Mungu kwa matunda ya sala hii kwenye LumenPax. Ungana nasi katika sifa hapa:',
  hr: 'Zahvaljujemo Bogu za plodove ove molitve na LumenPaxu. Pridružite se našoj zahvali ovdje:',
  ht: 'Nou remèsye Bondye pou fwi lapriyè sa a sou LumenPax. Rantre nan louwanj nou an isit la:',
  la: 'Gratias agimus Deo pro fructibus huius orationis in LumenPax. Coniunge te laudi nostrae hic:',
};

export const GRACE_ANSWERED_BADGE: Record<string, string> = {
  es: 'Acción de Gracias',
  en: 'Thanksgiving',
  pt: 'Ação de Graças',
  it: 'Ringraziamento',
  fr: 'Action de Grâce',
  pl: 'Dziękczynienie',
  de: 'Danksagung',
  tl: 'Pasasalamat',
  ko: '감사 기도',
  vi: 'Tạ Ơn',
  ml: 'കൃതജ്ഞത',
  id: 'Syukur',
  sw: 'Shukrani',
  hr: 'Zahvala',
  ht: 'Aksyon de Gras',
  la: 'Gratiarum Actio',
};

export const GRACE_BTN_TEXT: Record<string, { declare: string; declared: string }> = {
  es: { declare: 'Testimoniar Gracia', declared: 'Gracia Concedida' },
  en: { declare: 'Testify Grace', declared: 'Grace Granted' },
  pt: { declare: 'Testemunhar Graça', declared: 'Graça Concedida' },
  it: { declare: 'Testimoniare Grazia', declared: 'Grazia Concessa' },
  fr: { declare: 'Témoigner d’une Grâce', declared: 'Grâce Accordée' },
  pl: { declare: 'Świadectwo Łaski', declared: 'Łaska Otrzymana' },
  de: { declare: 'Gnade bezeugen', declared: 'Gnade empfangen' },
  tl: { declare: 'Magpatotoo sa Biyaya', declared: 'Ipinagkaloob' },
  ko: { declare: '은총 증언하기', declared: '응답받은 은총' },
  vi: { declare: 'Làm Chứng Hồng Ân', declared: 'Đã Nhận Hồng Ân' },
  ml: { declare: 'കൃപ സാക്ഷ്യപ്പെടുത്തുക', declared: 'കൃപ ലഭിച്ചു' },
  id: { declare: 'Bersaksi atas Rahmat', declared: 'Rahmat Dikabulkan' },
  sw: { declare: 'Shuhudia Neema', declared: 'Neema Imepokelewa' },
  hr: { declare: 'Posvjedoči Milost', declared: 'Milost Uslišana' },
  ht: { declare: 'Temwaye Gras', declared: 'Gras Akòde' },
  la: { declare: 'Gratiam Testari', declared: 'Gratia Concessa' },
};

export const CIRIO_BY_LABELS: Record<string, string> = {
  es: "Cirio encendido por...",
  en: "Candle lit by...",
  pt: "Vela acesa por...",
  it: "Candela accesa da...",
  fr: "Cierge allumé par...",
  pl: "Świeca zapalona przez...",
  de: "Kerze entzündet von...",
  tl: "Kandilang sinindihan ni...",
  ml: "തിരി തെളിച്ചത്...",
  id: "Lilin dinyalakan oleh...",
  vi: "Nến thắp bởi...",
  ko: "촛불을 밝힌 분...",
  sw: "Mshumaa uliowashwa na...",
  hr: "Svijeću zapalio/la...",
  ht: "Balèn limen pa...",
  la: "Cereus accensus a...",
};

export const CAPILLA_ILUMINADA_LABELS: Record<string, string> = {
  es: "Capilla Iluminada",
  en: "Illuminated Chapel",
  pt: "Capela Iluminada",
  it: "Cappella Illuminata",
  fr: "Chapelle Illuminée",
  pl: "Rozświetlona Kaplica",
  de: "Erleuchtete Kapelle",
  tl: "Naliliwanagang Kapilya",
  ml: "പ്രകാശിതമായ ചാപ്പൽ",
  id: "Kapel Bercahaya",
  vi: "Nguyện Đường Thắp Sáng",
  ko: "빛나는 기도처",
  sw: "Chumba cha Sala Kilichoangaziwa",
  hr: "Osvijetljena Kapela",
  ht: "Chapèl Limen",
  la: "Sacellum Illuminatum",
};

const BROTHER_IN_FAITH: Record<string, string> = {
  es: 'Un hermano en la fe',
  en: 'A brother in faith',
  pt: 'Um irmão na fé',
  it: 'Un fratello nella fede',
  fr: 'Un frère dans la foi',
  pl: 'Brat w wierze',
  de: 'Ein Glaubensbruder',
  tl: 'Isang kapatid sa pananampalataya',
  ko: '신앙의 형제자매',
  vi: 'Một người anh chị em trong đức tin',
  ml: 'വിശ്വാസത്തിലുള്ള ഒരു സഹോദരൻ',
  id: 'Seorang saudara seiman',
  sw: 'Ndugu katika imani',
  hr: 'Brat u vjeri',
  ht: 'Yon frè nan lafwa',
  la: 'Frater in fide',
};

const RELAY_BTN_FALLBACKS: Record<string, string> = {
  es: 'Ya encendí mi cirio · Invitar Relevo',
  en: 'Candle lit · Invite next relay',
  pt: 'Já acendi minha vela · Convidar Revezamento',
  it: 'Ho acceso il mio cero · Invita il cambio',
  fr: 'Cierge allumé · Inviter le relais',
  pl: 'Świeca zapalona · Zaproś do sztafety',
  de: 'Kerze entzündet · Ablösung einladen',
  tl: 'Nakapagsindi na · Mag-imbita ng Katuwang',
  ko: '초를 밝혔습니다 · 릴레이 초대하기',
  vi: 'Đã thắp nến · Mời người tiếp nối',
  ml: 'തിരി തെളിയിച്ചു · അടുത്തയാളെ ക്ഷണിക്കുക',
  id: 'Lilin dinyalakan · Ajak Penerus Doa',
  sw: 'Mshumaa umewashwa · Alika Mwenzako',
  hr: 'Svijeća upaljena · Pozovi na nastavak',
  ht: 'Balèn mwen limen · Envite yon lòt moun',
  la: 'Cereus accensus · Invita Successorem',
};

const INTERCESSION_FALLBACKS: Record<string, Record<string, string>> = {
  es: {
    page_title: "Intercesión",
    page_subtitle: "Unidos en la súplica ante el Altar. Participa en las causas universales de la Iglesia o acompaña las intenciones fraternas de tu círculo.",
    new_intention_btn: "Nueva Intención",
    tab_holy_father: "Llamados del Santo Padre & la Santa Sede",
    tab_my_intentions_and_circles: "Mis Intenciones & Círculos",
    faithful_united: "fieles unidos",
    report_btn: "Reportar",
    report_title: "Reportar intención",
    join_prayer_btn: "Me uno en oración",
    share_btn: "Compartir",
    qr_btn: "Código QR",
    closed_circles: "Círculos Cerrados de Oración",
    invite_to_pray_btn: "Invitar a orar",
    testimony_btn: "Testimonio",
    declare_grace_btn: "Testimoniar gracia concedida",
    grace_granted_badge: "Gracia Concedida",
    cirios: "cirios",
    united: "unidos",
    join_circle_btn: "Unirme al Círculo",
    holy_father_desc: "Únete en oración a cada llamado urgente, alocución y causa oficial emitida por el Santo Padre y la Santa Sede a través de sus medios y canales oficiales. La comunión de los fieles arde ante el Altar junto al Sucesor de Pedro.",
    intentions_in_altar: "Intenciones en mi Altar",
    intentions_in_altar_desc: "Privadas. Custodiadas únicamente en este dispositivo.",
    no_personal_intentions: "Aún no tienes intenciones personales registradas.",
    add_personal_intention: "Añadir Intención Personal",
    text_protected_device: "Texto custodiado en tu dispositivo",
    open_circle_btn: "Abrir Círculo",
    no_circles: "Actualmente no perteneces a ningún Círculo Cerrado.",
    create_first_circle: "Crear mi primer Círculo Cerrado",
    invite_fraternal_title: "Invitación Fraterna de Oración",
    candle_lit_for: "Cirio Encendido por"
  },
  en: {
    page_title: "Intercession",
    page_subtitle: "United in supplication before the Altar. Participate in the universal causes of the Church or accompany the fraternal intentions of your circle.",
    new_intention_btn: "New Intention",
    tab_holy_father: "Appeals of the Holy Father & the Holy See",
    tab_my_intentions_and_circles: "My Intentions & Circles",
    faithful_united: "faithful united",
    report_btn: "Report",
    report_title: "Report intention",
    join_prayer_btn: "Join in prayer",
    share_btn: "Share",
    qr_btn: "QR Code",
    closed_circles: "Closed Prayer Circles",
    invite_to_pray_btn: "Invite to pray",
    testimony_btn: "Testimony",
    declare_grace_btn: "Testify granted grace",
    grace_granted_badge: "Grace Granted",
    cirios: "candles",
    united: "united",
    join_circle_btn: "Join Circle",
    holy_father_desc: "Join in prayer with every urgent appeal, address and official cause issued by the Holy Father and the Holy See. The communion of the faithful burns before the Altar alongside the Successor of Peter.",
    intentions_in_altar: "Intentions on my Altar",
    intentions_in_altar_desc: "Private. Kept solely on this device.",
    no_personal_intentions: "You have no personal intentions registered yet.",
    add_personal_intention: "Add Personal Intention",
    text_protected_device: "Text kept on your device",
    open_circle_btn: "Open Circle",
    no_circles: "You do not currently belong to any Closed Circle.",
    create_first_circle: "Create my first Closed Circle",
    invite_fraternal_title: "Fraternal Prayer Invitation",
    candle_lit_for: "Candle Lit for"
  },
  it: {
    page_title: "Intercessione",
    page_subtitle: "Uniti nella supplica davanti all'Altare. Partecipa alle cause universali della Chiesa o accompagna le intenzioni fraterne del tuo cerchio.",
    new_intention_btn: "Nuova Intenzione",
    tab_holy_father: "Appelli del Santo Padre & della Santa Sede",
    tab_my_intentions_and_circles: "Le Mie Intenzioni & Cerchi",
    faithful_united: "fedeli uniti",
    report_btn: "Segnala",
    report_title: "Segnala intenzione",
    join_prayer_btn: "Mi unisco in preghiera",
    share_btn: "Condividi",
    qr_btn: "Codice QR",
    closed_circles: "Cerchi Chiusi di Preghiera",
    invite_to_pray_btn: "Invita a pregare",
    testimony_btn: "Testimonianza",
    declare_grace_btn: "Testimonia grazia concessa",
    grace_granted_badge: "Grazia Concessa",
    cirios: "ceri",
    united: "uniti",
    join_circle_btn: "Unisciti al Cerchio",
    holy_father_desc: "Unisciti in preghiera a ogni appello urgente, discorso e causa ufficiale diffusa dal Santo Padre e dalla Santa Sede. La comunione dei fedeli arde davanti all'Altare con il Successore di Pietro.",
    intentions_in_altar: "Intenzioni sul mio Altare",
    intentions_in_altar_desc: "Private. Custodite unicamente su questo dispositivo.",
    no_personal_intentions: "Non hai ancora intenzioni personali registrate.",
    add_personal_intention: "Aggiungi Intenzione Personale",
    text_protected_device: "Testo custodito sul tuo dispositivo",
    open_circle_btn: "Apri Cerchio",
    no_circles: "Attualmente non appartieni a nessun Cerchio Chiuso.",
    create_first_circle: "Crea il mio primo Cerchio Chiuso",
    invite_fraternal_title: "Invito Fraterno di Preghiera",
    candle_lit_for: "Cero Acceso per"
  },
  pt: {
    page_title: "Intercessão",
    page_subtitle: "Unidos na súplica diante do Altar. Participe das causas universais da Igreja ou acompanhe as intenções fraternas do seu círculo.",
    new_intention_btn: "Nova Intenção",
    tab_holy_father: "Apelos do Santo Padre & da Santa Sé",
    tab_my_intentions_and_circles: "Minhas Intenções & Círculos",
    faithful_united: "fiéis unidos",
    report_btn: "Denunciar",
    report_title: "Denunciar intenção",
    join_prayer_btn: "Uno-me em oração",
    share_btn: "Compartilhar",
    qr_btn: "Código QR",
    closed_circles: "Círculos Fechados de Oração",
    invite_to_pray_btn: "Convidar para orar",
    testimony_btn: "Testemunho",
    declare_grace_btn: "Testemunhar graça concedida",
    grace_granted_badge: "Graça Concedida",
    cirios: "velas",
    united: "unidos",
    join_circle_btn: "Entrar no Círculo",
    holy_father_desc: "Una-se em oração a cada apelo urgente, alocução e causa oficial emitida pelo Santo Padre e pela Santa Sé. A comunhão dos fiéis arde diante do Altar junto ao Sucessor de Pedro.",
    intentions_in_altar: "Intenções no meu Altar",
    intentions_in_altar_desc: "Privadas. Guardadas unicamente neste dispositivo.",
    no_personal_intentions: "Você ainda não possui intenções pessoais registradas.",
    add_personal_intention: "Adicionar Intenção Pessoal",
    text_protected_device: "Texto guardado no seu dispositivo",
    open_circle_btn: "Abrir Círculo",
    no_circles: "Atualmente você não pertence a nenhum Círculo Fechado.",
    create_first_circle: "Criar meu primeiro Círculo Fechado",
    invite_fraternal_title: "Convite Fraterno de Oração",
    candle_lit_for: "Vela Acesa por"
  },
  fr: {
    page_title: "Intercession",
    page_subtitle: "Unis dans la supplication devant l'Autel. Participez aux causes universelles de l'Église ou accompagnez les intentions fraternelles de votre cercle.",
    new_intention_btn: "Nouvelle Intention",
    tab_holy_father: "Appels du Saint-Père & du Saint-Siège",
    tab_my_intentions_and_circles: "Mes Intentions & Cercles",
    faithful_united: "fidèles unis",
    report_btn: "Signaler",
    report_title: "Signaler l'intention",
    join_prayer_btn: "Je m'unis en prière",
    share_btn: "Partager",
    qr_btn: "Code QR",
    closed_circles: "Cercles Fermés de Prière",
    invite_to_pray_btn: "Inviter à prier",
    testimony_btn: "Témoignage",
    declare_grace_btn: "Témoigner d'une grâce accordée",
    grace_granted_badge: "Grâce Accordée",
    cirios: "cierges",
    united: "unis",
    join_circle_btn: "Rejoindre le Cercle",
    holy_father_desc: "Unissez-vous dans la prière à chaque appel urgent, discours et cause officielle émis par le Saint-Père et le Saint-Siège. La communion des fidèles brûle devant l'Autel aux côtés du Successeur de Pierre.",
    intentions_in_altar: "Intentions sur mon Autel",
    intentions_in_altar_desc: "Privées. Conservées uniquement sur cet appareil.",
    no_personal_intentions: "Vous n'avez pas encore d'intentions personnelles enregistrées.",
    add_personal_intention: "Ajouter une Intention Personnelle",
    text_protected_device: "Texte conservé sur votre appareil",
    open_circle_btn: "Ouvrir un Cercle",
    no_circles: "Vous n'appartenez actuellement à aucun Cercle Fermé.",
    create_first_circle: "Créer mon premier Cercle Fermé",
    invite_fraternal_title: "Invitation Fraternelle à la Prière",
    candle_lit_for: "Cierge Allumé pour"
  },
  pl: {
    page_title: "Wstawiennictwo",
    page_subtitle: "Zjednoczeni w błaganiu przed Ołtarzem. Weź udział w powszechnych sprawach Kościoła lub towarzysz braterskim intencjom swojego kręgu.",
    new_intention_btn: "Nowa Intencja",
    tab_holy_father: "Apele Ojca Świętego & Stolicy Apostolskiej",
    tab_my_intentions_and_circles: "Moje Intencje & Kręgi",
    faithful_united: "wiernych zjednoczonych",
    report_btn: "Zgłoś",
    report_title: "Zgłoś intencję",
    join_prayer_btn: "Łączę się w modlitwie",
    share_btn: "Udostępnij",
    qr_btn: "Kod QR",
    closed_circles: "Zamknięte Kręgi Modlitewne",
    invite_to_pray_btn: "Zaproś do modlitwy",
    testimony_btn: "Świadectwo",
    declare_grace_btn: "Świadectwo otrzymanej łaski",
    grace_granted_badge: "Łaska Otrzymana",
    cirios: "świec",
    united: "zjednoczonych",
    join_circle_btn: "Dołącz do Kręgu",
    holy_father_desc: "Zjednocz się w modlitwie z każdym pilnym apelem, orędziem i oficjalną intencją ogłaszaną przez Ojca Świętego i Stolicę Apostolską. Komunia wiernych płonie przed Ołtarzem wraz z Następcą Piotra.",
    intentions_in_altar: "Intencje na moim Ołtarzu",
    intentions_in_altar_desc: "Prywatne. Przechowywane wyłącznie na tym urządzeniu.",
    no_personal_intentions: "Nie masz jeszcze zarejestrowanych osobistych intencji.",
    add_personal_intention: "Dodaj Osobistą Intencję",
    text_protected_device: "Tekst strzeżony na Twoim urządzeniu",
    open_circle_btn: "Otwórz Krąg",
    no_circles: "Obecnie nie należysz do żadnego Zamkniętego Kręgu.",
    create_first_circle: "Stwórz mój pierwszy Zamknięty Krąg",
    invite_fraternal_title: "Braterskie Zaproszenie do Modlitwy",
    candle_lit_for: "Świeca Zapalona za"
  },
  de: {
    page_title: "Fürbitte",
    page_subtitle: "Vereint im Gebet vor dem Altar. Beteilige dich an den weltweiten Anliegen der Kirche oder begleite die geschwisterlichen Anliegen deines Kreises.",
    new_intention_btn: "Neues Anliegen",
    tab_holy_father: "Aufrufe des Heiligen Vaters & des Heiligen Stuhls",
    tab_my_intentions_and_circles: "Meine Anliegen & Kreise",
    faithful_united: "Gläubige vereint",
    report_btn: "Melden",
    report_title: "Anliegen melden",
    join_prayer_btn: "Ich schließe mich im Gebet an",
    share_btn: "Teilen",
    qr_btn: "QR-Code",
    closed_circles: "Geschlossene Gebetskreise",
    invite_to_pray_btn: "Zum Gebet einladen",
    testimony_btn: "Zeugnis",
    declare_grace_btn: "Erhaltene Gnade bezeugen",
    grace_granted_badge: "Gnade empfangen",
    cirios: "Kerzen",
    united: "vereint",
    join_circle_btn: "Dem Kreis beitreten",
    holy_father_desc: "Schließe dich im Gebet jedem dringenden Aufruf, jeder Ansprache und jedem offiziellen Anliegen des Heiligen Vaters und des Heiligen Stuhls an. Die Gemeinschaft der Gläubigen brennt vor dem Altar an der Seite des Nachfolgers Petri.",
    intentions_in_altar: "Anliegen auf meinem Altar",
    intentions_in_altar_desc: "Privat. Ausschließlich auf diesem Gerät verwahrt.",
    no_personal_intentions: "Du hast noch keine persönlichen Anliegen eingetragen.",
    add_personal_intention: "Persönliches Anliegen hinzufügen",
    text_protected_device: "Text auf deinem Gerät verwahrt",
    open_circle_btn: "Kreis eröffnen",
    no_circles: "Du gehörst derzeit keinem geschlossenen Kreis an.",
    create_first_circle: "Meinen ersten geschlossenen Kreis gründen",
    invite_fraternal_title: "Brüderliche Gebetseinladung",
    candle_lit_for: "Kerze entzündet für"
  },
  tl: {
    page_title: "Pamamagitan",
    page_subtitle: "Nagkakaisa sa pagsusumamo sa harap ng Dambana. Makibahagi sa mga pangkalahatang adhikaing pansimbahan o samahan ang mga panalangin ng iyong pangkat.",
    new_intention_btn: "Bagong Kahilingan",
    tab_holy_father: "Mga Panawagan ng Santo Papa at ng Banal na Luklukan",
    tab_my_intentions_and_circles: "Aking mga Kahilingan & Pangkat",
    faithful_united: "mananampalatayang nagkakaisa",
    report_btn: "I-ulat",
    report_title: "I-ulat ang kahilingan",
    join_prayer_btn: "Kaisa sa panalangin",
    share_btn: "Ibahagi",
    qr_btn: "QR Code",
    closed_circles: "Lihim na Pangkat Panalangin",
    invite_to_pray_btn: "Mag-imbita sa panalangin",
    testimony_btn: "Patotoo",
    declare_grace_btn: "Magpatotoo sa biyayang ipinagkaloob",
    grace_granted_badge: "Biyayang Ipinagkaloob",
    cirios: "kandila",
    united: "nagkakaisa",
    join_circle_btn: "Sumali sa Pangkat",
    holy_father_desc: "Makiisa sa panalangin sa bawat agarang panawagan, talumpati, at opisyal na adhikain ng Santo Papa at ng Banal na Luklukan. Ang pakikipagkaisa ng mga mananampalataya ay nagniningas sa harap ng Dambana kasama ang Kahalili ni Pedro.",
    intentions_in_altar: "Mga Kahilingan sa aking Dambana",
    intentions_in_altar_desc: "Pribado. Iningatan lamang sa aparatong ito.",
    no_personal_intentions: "Wala ka pang naitalang pansariling kahilingan.",
    add_personal_intention: "Magdagdag ng Pansariling Kahilingan",
    text_protected_device: "Tekstong iniingatan sa iyong aparato",
    open_circle_btn: "Magbukas ng Pangkat",
    no_circles: "Kasalukuyan kang hindi kabilang sa anumang Lihim na Pangkat.",
    create_first_circle: "Lumikha ng aking unang Lihim na Pangkat",
    invite_fraternal_title: "Kapatirang Paanyaya sa Panalangin",
    candle_lit_for: "Kandilang Nakasindi para sa"
  },
  ko: {
    page_title: "전구 기도",
    page_subtitle: "제단 앞에서 간구로 하나 됩니다. 보편 교회의 기도 지향에 동참하거나 기도 모임의 형제적 지향과 함께하세요.",
    new_intention_btn: "새 기도 지향",
    tab_holy_father: "교황님과 사도좌의 기도 지향",
    tab_my_intentions_and_circles: "내 기도 지향 및 모임",
    faithful_united: "명의 신자가 함께함",
    report_btn: "신고",
    report_title: "기도 지향 신고",
    join_prayer_btn: "기도에 동참합니다",
    share_btn: "공유",
    qr_btn: "QR 코드",
    closed_circles: "비공개 기도 모임",
    invite_to_pray_btn: "기도 초대하기",
    testimony_btn: "은총 증언",
    declare_grace_btn: "응답받은 은총 증언하기",
    grace_granted_badge: "응답받은 은총",
    cirios: "개의 초",
    united: "명 동참",
    join_circle_btn: "모임 참여하기",
    holy_father_desc: "교황님과 교황청이 공식 채널을 통해 발표하는 긴급 호소와 담화 및 공식 기도 지향에 함께해 주세요. 신자들의 통공이 베드로의 후계자와 함께 제단 앞에서 타오릅니다.",
    intentions_in_altar: "내 제단의 기도 지향",
    intentions_in_altar_desc: "비공개. 오직 이 기기에만 안전하게 보관됩니다.",
    no_personal_intentions: "아직 등록된 개인 기도 지향이 없습니다.",
    add_personal_intention: "개인 기도 지향 추가",
    text_protected_device: "기기에 안전하게 보호된 텍스트",
    open_circle_btn: "모임 열기",
    no_circles: "현재 참여 중인 비공개 기도 모임이 없습니다.",
    create_first_circle: "첫 비공개 기도 모임 만들기",
    invite_fraternal_title: "형제적 기도 초대",
    candle_lit_for: "봉헌 초가 켜진 지향:"
  },
  vi: {
    page_title: "Chuyển Cầu",
    page_subtitle: "Hiệp nhất trong lời khẩn nguyện trước Bàn Thờ. Tham gia các ý chỉ hoàn vũ của Giáo Hội hoặc đồng hành cùng các ý nguyện huynh đệ trong vòng cầu nguyện của bạn.",
    new_intention_btn: "Ý Nguyện Mới",
    tab_holy_father: "Lời Kêu Gọi Của Đức Thánh Cha & Tòa Thánh",
    tab_my_intentions_and_circles: "Ý Nguyện & Vòng Cầu Nguyện",
    faithful_united: "tín hữu hiệp thông",
    report_btn: "Báo cáo",
    report_title: "Báo cáo ý nguyện",
    join_prayer_btn: "Hiệp lời cầu nguyện",
    share_btn: "Chia sẻ",
    qr_btn: "Mã QR",
    closed_circles: "Vòng Cầu Nguyện Khép Kín",
    invite_to_pray_btn: "Mời cầu nguyện",
    testimony_btn: "Chứng từ",
    declare_grace_btn: "Làm chứng hồng ân đã nhận",
    grace_granted_badge: "Đã Nhận Hồng Ân",
    cirios: "nến",
    united: "hiệp thông",
    join_circle_btn: "Tham gia Vòng Cầu Nguyện",
    holy_father_desc: "Hãy hiệp lời cầu nguyện với mỗi lời kêu gọi khẩn cấp, huấn từ và ý chỉ chính thức từ Đức Thánh Cha và Tòa Thánh. Sự hiệp thông của các tín hữu luôn cháy sáng trước Bàn Thờ cùng Đấng Kế Vị Thánh Phêrô.",
    intentions_in_altar: "Ý Nguyện Trên Bàn Thờ Của Tôi",
    intentions_in_altar_desc: "Riêng tư. Chỉ được lưu giữ trên thiết bị này.",
    no_personal_intentions: "Bạn chưa có ý nguyện cá nhân nào được lưu.",
    add_personal_intention: "Thêm Ý Nguyện Cá Nhân",
    text_protected_device: "Nội dung được bảo mật trên thiết bị của bạn",
    open_circle_btn: "Mở Vòng Cầu Nguyện",
    no_circles: "Hiện tại bạn chưa tham gia Vòng Cầu Nguyện Khép Kín nào.",
    create_first_circle: "Tạo Vòng Cầu Nguyện Khép Kín đầu tiên",
    invite_fraternal_title: "Lời Mời Cầu Nguyện Huynh Đệ",
    candle_lit_for: "Nến Thắp Cho"
  },
  ml: {
    page_title: "മധ്യസ്ഥ പ്രാർത്ഥന",
    page_subtitle: "അൾത്താരയ്ക്ക് മുന്നിൽ പ്രാർത്ഥനയിൽ ഒന്നാകാം. സഭയുടെ ആഗോള നിയോഗങ്ങളിൽ പങ്കുചേരുക അല്ലെങ്കിൽ നിങ്ങളുടെ കൂട്ടായ്മയുടെ നിയോഗങ്ങൾക്കായി പ്രാർത്ഥിക്കുക.",
    new_intention_btn: "പുതിയ നിയോഗം",
    tab_holy_father: "പരിശുദ്ധ പിതാവിന്റെയും വത്തിക്കാന്റെയും നിയോഗങ്ങൾ",
    tab_my_intentions_and_circles: "എന്റെ നിയോഗങ്ങളും വലയങ്ങളും",
    faithful_united: "വിശ്വാസികൾ ഒന്നുചേർന്നു",
    report_btn: "റിപ്പോർട്ട്",
    report_title: "നിയോഗം റിപ്പോർട്ട് ചെയ്യുക",
    join_prayer_btn: "പ്രാർത്ഥനയിൽ ചേരുന്നു",
    share_btn: "പങ്കിടുക",
    qr_btn: "QR കോഡ്",
    closed_circles: "സ്വകാര്യ പ്രാർത്ഥനാ വലയങ്ങൾ",
    invite_to_pray_btn: "പ്രാർത്ഥിക്കാൻ ക്ഷണിക്കുക",
    testimony_btn: "സാക്ഷ്യം",
    declare_grace_btn: "ലഭിച്ച കൃപയ്ക്ക് സാക്ഷ്യം വഹിക്കുക",
    grace_granted_badge: "കൃപ ലഭിച്ചു",
    cirios: "മെഴുകുതിരികൾ",
    united: "ഒന്നുചേർന്നു",
    join_circle_btn: "വലയത്തിൽ ചേരുക",
    holy_father_desc: "പരിശുദ്ധ പിതാവും വത്തിക്കാനും നൽകുന്ന അടിയന്തര പ്രാർത്ഥനാ ആഹ്വാനങ്ങളോടും ഔദ്യോഗിക നിയോഗങ്ങളോടും ഒന്നുചേർന്ന് പ്രാർത്ഥിക്കുക.",
    intentions_in_altar: "എന്റെ അൾത്താരയിലെ നിയോഗങ്ങൾ",
    intentions_in_altar_desc: "സ്വകാര്യം. ഈ ഉപകരണത്തിൽ മാത്രം സൂക്ഷിച്ചിരിക്കുന്നു.",
    no_personal_intentions: "വ്യക്തിഗത നിയോഗങ്ങൾ ഒന്നും ചേർത്തിട്ടില്ല.",
    add_personal_intention: "വ്യക്തിഗത നിയോഗം ചേർക്കുക",
    text_protected_device: "നിങ്ങളുടെ ഉപകരണത്തിൽ സുരക്ഷിതമായി സൂക്ഷിച്ചിരിക്കുന്നു",
    open_circle_btn: "വലയം തുറക്കുക",
    no_circles: "നിങ്ങൾ ഇപ്പോൾ സ്വകാര്യ പ്രാർത്ഥനാ വലയങ്ങളിൽ അംഗമല്ല.",
    create_first_circle: "ആദ്യത്തെ സ്വകാര്യ വലയം നിർമ്മിക്കുക",
    invite_fraternal_title: "സാഹോദര്യ പ്രാർത്ഥനാ ക്ഷണം",
    candle_lit_for: "മെഴുകുതിരി തെളിയിച്ച നിയോഗം:"
  },
  id: {
    page_title: "Doa Syafaat",
    page_subtitle: "Bersatu dalam permohonan di hadapan Altar. Ambil bagian dalam intensi universal Gereja atau dampingi intensi persaudaraan lingkaran doa Anda.",
    new_intention_btn: "Intensi Baru",
    tab_holy_father: "Seruan Bapa Suci & Takhta Suci",
    tab_my_intentions_and_circles: "Intensi & Lingkaran Doaku",
    faithful_united: "umat bersatu",
    report_btn: "Laporkan",
    report_title: "Laporkan intensi",
    join_prayer_btn: "Bergabung dalam doa",
    share_btn: "Bagikan",
    qr_btn: "Kode QR",
    closed_circles: "Lingkaran Doa Tertutup",
    invite_to_pray_btn: "Undang berdoa",
    testimony_btn: "Kesaksian",
    declare_grace_btn: "Bersaksi atas rahmat yang dikabulkan",
    grace_granted_badge: "Rahmat Dikabulkan",
    cirios: "lilin",
    united: "bersatu",
    join_circle_btn: "Gabung Lingkaran",
    holy_father_desc: "Bersatulah dalam doa untuk setiap seruan darurat, amanat, dan intensi resmi yang disampaikan oleh Bapa Suci dan Takhta Suci. Persekutuan umat beriman menyala di hadapan Altar bersama Penerus Petrus.",
    intentions_in_altar: "Intensi di Altarku",
    intentions_in_altar_desc: "Pribadi. Disimpan sepenuhnya hanya di perangkat ini.",
    no_personal_intentions: "Anda belum memiliki intensi pribadi yang tercatat.",
    add_personal_intention: "Tambah Intensi Pribadi",
    text_protected_device: "Teks terjaga di perangkat Anda",
    open_circle_btn: "Buka Lingkaran",
    no_circles: "Saat ini Anda belum tergabung dalam Lingkaran Tertutup mana pun.",
    create_first_circle: "Buat Lingkaran Tertutup pertamaku",
    invite_fraternal_title: "Undangan Doa Persaudaraan",
    candle_lit_for: "Lilin Dinyalakan untuk"
  },
  sw: {
    page_title: "Maombezi",
    page_subtitle: "Tukiwa wamoja katika dua mbele ya Altare. Shiriki katika nia za ulimwengu mzima za Kanisa au sindikiza nia za kidugu za mduara wako.",
    new_intention_btn: "Nia Mpya",
    tab_holy_father: "Wito wa Baba Mtakatifu & Kiti Kitakatifu",
    tab_my_intentions_and_circles: "Nia Zangu & Miduara",
    faithful_united: "waamini walioungana",
    report_btn: "Ripoti",
    report_title: "Ripoti nia",
    join_prayer_btn: "Ninaungana katika sala",
    share_btn: "Shiriki",
    qr_btn: "Msimbo wa QR",
    closed_circles: "Miduara Iliyofungwa ya Sala",
    invite_to_pray_btn: "Alika kusali",
    testimony_btn: "Ushuhuda",
    declare_grace_btn: "Shuhudia neema iliyopokelewa",
    grace_granted_badge: "Neema Imepokelewa",
    cirios: "mishumaa",
    united: "walioungana",
    join_circle_btn: "Jiunge na Mduara",
    holy_father_desc: "Ungana katika sala kwa kila wito wa dharura, hotuba na nia rasmi inayotolewa na Baba Mtakatifu na Kiti Kitakatifu. Ushirika wa waamini unawaka mbele ya Altare pamoja na Mrithi wa Petro.",
    intentions_in_altar: "Nia kwenye Altare Yangu",
    intentions_in_altar_desc: "Binafsi. Zimehifadhiwa kwenye kifaa hiki pekee.",
    no_personal_intentions: "Bado huna nia binafsi zilizosajiliwa.",
    add_personal_intention: "Ongeza Nia Binafsi",
    text_protected_device: "Maandishi yamelindwa kwenye kifaa chako",
    open_circle_btn: "Fungua Mduara",
    no_circles: "Kwa sasa wewe si mwanachama wa Mduara wowote Uliofungwa.",
    create_first_circle: "Unda Mduara wangu wa kwanza Uliofungwa",
    invite_fraternal_title: "Mwaliko wa Kidugu wa Sala",
    candle_lit_for: "Mshumaa Umewashwa kwa ajili ya"
  },
  hr: {
    page_title: "Zagovor",
    page_subtitle: "Ujedinjeni u prošnji pred Oltarom. Sudjelujte u općim nakanama Crkve ili pratite bratske nakane svojeg kruga.",
    new_intention_btn: "Nova Nakana",
    tab_holy_father: "Apeli Svetog Oca i Svete Stolice",
    tab_my_intentions_and_circles: "Moje Nakane i Krugovi",
    faithful_united: "ujedinjenih vjernika",
    report_btn: "Prijavi",
    report_title: "Prijavi nakanu",
    join_prayer_btn: "Pridružujem se u molitvi",
    share_btn: "Podijeli",
    qr_btn: "QR Kod",
    closed_circles: "Zatvoreni Molitveni Krugovi",
    invite_to_pray_btn: "Pozovi na molitvu",
    testimony_btn: "Svjedočanstvo",
    declare_grace_btn: "Posvjedoči uslišanu milost",
    grace_granted_badge: "Milost Uslišana",
    cirios: "svijeća",
    united: "ujedinjenih",
    join_circle_btn: "Pridruži se Krugu",
    holy_father_desc: "Ujedinite se u molitvi sa svakim hitnim apelom, obraćanjem i službenom nakanom Svetog Oca i Svete Stolice. Zajedništvo vjernika gori pred Oltarom uz Petrova Nasljednika.",
    intentions_in_altar: "Nakane na mojem Oltaru",
    intentions_in_altar_desc: "Privatno. Pohranjeno isključivo na ovom uređaju.",
    no_personal_intentions: "Još nemate zabilježenih osobnih nakana.",
    add_personal_intention: "Dodaj Osobnu Nakanu",
    text_protected_device: "Tekst zaštićen na vašem uređaju",
    open_circle_btn: "Otvori Krug",
    no_circles: "Trenutačno ne pripadate nijednom Zatvorenom Krugu.",
    create_first_circle: "Stvori moj prvi Zatvoreni Krug",
    invite_fraternal_title: "Bratski Poziv na Molitvu",
    candle_lit_for: "Svijeća Upaljena za"
  },
  ht: {
    page_title: "Entèsesyon",
    page_subtitle: "Ini nan siplikasyon devan Lotèl la. Patisipe nan kòz inivèsèl Legliz la oswa akonpaye entansyon fratènèl sèk ou a.",
    new_intention_btn: "Nouvo Entansyon",
    tab_holy_father: "Apèl Pap la & Sen Syèj la",
    tab_my_intentions_and_circles: "Entansyon Mwen & Sèk yo",
    faithful_united: "fidèl ini",
    report_btn: "Rapòte",
    report_title: "Rapòte entansyon",
    join_prayer_btn: "Mwen ini m nan lapriyè",
    share_btn: "Pataje",
    qr_btn: "Kòd QR",
    closed_circles: "Sèk Lapriyè Fèmen",
    invite_to_pray_btn: "Envite priye",
    testimony_btn: "Temwayaj",
    declare_grace_btn: "Temwaye gras ki akòde",
    grace_granted_badge: "Gras Akòde",
    cirios: "balèn",
    united: "ini",
    join_circle_btn: "Rantre nan Sèk la",
    holy_father_desc: "Ini w nan lapriyè ak chak apèl ijan, mesaj ak kòz ofisyèl Sen Papa a ak Sen Syèj la pibliye. Kominyon fidèl yo ap brile devan Lotèl la ansanm ak Siksesè Pyè a.",
    intentions_in_altar: "Entansyon sou Lotèl Mwen",
    intentions_in_altar_desc: "Prive. Konsève sèlman sou aparèy sa a.",
    no_personal_intentions: "Ou poko gen entansyon pèsonèl anrejistre.",
    add_personal_intention: "Ajoute Entansyon Pèsonèl",
    text_protected_device: "Tèks pwoteje sou aparèy ou a",
    open_circle_btn: "Louvri Sèk",
    no_circles: "Kounye a ou pa nan okenn Sèk Fèmen.",
    create_first_circle: "Kreye premye Sèk Fèmen mwen",
    invite_fraternal_title: "Envitasyon Fratènèl pou Priye",
    candle_lit_for: "Balèn Limen pou"
  },
  la: {
    page_title: "Intercessio",
    page_subtitle: "Uniti in supplicatione ante Altare. Participa in causis universalibus Ecclesiae vel intentiones fraternas circuli tui comitare.",
    new_intention_btn: "Nova Intentio",
    tab_holy_father: "Appellationes Sancti Patris et Sanctae Sedis",
    tab_my_intentions_and_circles: "Intentiones & Circuli Mei",
    faithful_united: "fideles uniti",
    report_btn: "Denuntia",
    report_title: "Intentionem denuntiare",
    join_prayer_btn: "Coniungo me in oratione",
    share_btn: "Communica",
    qr_btn: "Codex QR",
    closed_circles: "Circuli Clausi Orationis",
    invite_to_pray_btn: "Invita ad orandum",
    testimony_btn: "Testimonium",
    declare_grace_btn: "Gratiam concessam testari",
    grace_granted_badge: "Gratia Concessa",
    cirios: "cerei",
    united: "uniti",
    join_circle_btn: "Adiungere Circulo",
    holy_father_desc: "Coniunge te in oratione cum omni vocatione urgenti, allocutione et causa publica a Sancto Patre et Sancta Sede edita. Communio fidelium ante Altare cum Successore Petri ardet.",
    intentions_in_altar: "Intentiones in Altari Meo",
    intentions_in_altar_desc: "Privatae. In hoc tantum instrumento custoditae.",
    no_personal_intentions: "Nondum intentiones personales scriptas habes.",
    add_personal_intention: "Adde Intentionem Personalem",
    text_protected_device: "Textus in instrumento tuo custoditus",
    open_circle_btn: "Aperi Circulum",
    no_circles: "Nunc ad nullum Circulum Clausum pertines.",
    create_first_circle: "Crea primum meum Circulum Clausum",
    invite_fraternal_title: "Invitatio Fraterna ad Orationem",
    candle_lit_for: "Cereus Accensus pro"
  }
};

const CATEGORY_LABELS_FALLBACK: Record<string, Record<string, string>> = {
  es: {
    health: 'Salud y Sanación',
    family_peace: 'Familia y Reconciliación',
    work_needs: 'Trabajo y Necesidades',
    departed: 'Eterno Descanso',
    thanksgiving: 'Acción de Gracias',
    vocations: 'Vocaciones y Vida Consagrada',
    church_mission: 'Por la Iglesia, los sacerdotes y obispos',
    world_peace_wisdom: 'Paz Mundial y Sabiduría',
    special: 'Intención Especial',
  },
  en: {
    health: 'Health & Healing',
    family_peace: 'Family & Reconciliation',
    work_needs: 'Work & Needs',
    departed: 'Eternal Rest',
    thanksgiving: 'Thanksgiving',
    vocations: 'Vocations & Consecrated Life',
    church_mission: 'For the Church, Priests & Bishops',
    world_peace_wisdom: 'World Peace & Wisdom',
    special: 'Special Intention',
  },
  pt: {
    health: 'Saúde e Cura',
    family_peace: 'Família e Reconciliação',
    work_needs: 'Trabalho e Necessidades',
    departed: 'Descanso Eterno',
    thanksgiving: 'Ação de Graças',
    vocations: 'Vocações e Vida Consagrada',
    church_mission: 'Pela Igreja, Sacerdotes e Bispos',
    world_peace_wisdom: 'Paz Mundial e Sabedoria',
    special: 'Intenção Especial',
  },
  it: {
    health: 'Salute e Guarigione',
    family_peace: 'Famiglia e Riconciliazione',
    work_needs: 'Lavoro e Necessità',
    departed: 'Eterno Riposo',
    thanksgiving: 'Ringraziamento',
    vocations: 'Vocazioni e Vita Consacrata',
    church_mission: 'Per la Chiesa, Sacerdoti e Vescovi',
    world_peace_wisdom: 'Pace Mondiale e Sapienza',
    special: 'Intenzione Speciale',
  },
  fr: {
    health: 'Santé et Guérison',
    family_peace: 'Famille et Réconciliation',
    work_needs: 'Travail et Nécessités',
    departed: 'Repos Éternel',
    thanksgiving: 'Action de Grâce',
    vocations: 'Vocations et Vie Consacrée',
    church_mission: 'Pour l’Église, les Prêtres et les Évêques',
    world_peace_wisdom: 'Paix dans le Monde et Sagesse',
    special: 'Intention Particulière',
  },
  pl: {
    health: 'Zdrowie i Uzdrowienie',
    family_peace: 'Rodzina i Pojednanie',
    work_needs: 'Praca i Potrzeby',
    departed: 'Wieczny Odpoczynek',
    thanksgiving: 'Dziękczynienie',
    vocations: 'Powołania i Życie Konsekrowane',
    church_mission: 'Za Kościół, Kapłanów i Biskupów',
    world_peace_wisdom: 'Pokój na Świecie i Mądrość',
    special: 'Intencja Specjalna',
  },
  de: {
    health: 'Gesundheit & Heilung',
    family_peace: 'Familie & Versöhnung',
    work_needs: 'Arbeit & Nöte',
    departed: 'Ewige Ruhe',
    thanksgiving: 'Danksagung',
    vocations: 'Berufungen & Geistliches Leben',
    church_mission: 'Für die Kirche, Priester und Bischöfe',
    world_peace_wisdom: 'Weltfrieden & Weisheit',
    special: 'Besonderes Anliegen',
  },
  tl: {
    health: 'Kalusugan at Pagpapagaling',
    family_peace: 'Pamilya at Pagkakasundo',
    work_needs: 'Trabaho at Pangangailangan',
    departed: 'Kapayapaang Walang Hanggan',
    thanksgiving: 'Pasasalamat',
    vocations: 'Bokasyon at Buhay Konsagrado',
    church_mission: 'Para sa Simbahan, mga Pari at Obispo',
    world_peace_wisdom: 'Kapayapaan sa Daigdig at Karunungan',
    special: 'Natatanging Kahilingan',
  },
  ko: {
    health: '건강과 치유',
    family_peace: '가정의 평화와 화해',
    work_needs: '일터와 생계의 필요',
    departed: '영원한 안식 (연령)',
    thanksgiving: '감사 기도',
    vocations: '성소와 봉헌 생활',
    church_mission: '교회와 사제·주교단을 위하여',
    world_peace_wisdom: '세계 평화와 지혜',
    special: '특별 기도 지향',
  },
  vi: {
    health: 'Sức Khỏe & Chữa Lành',
    family_peace: 'Gia Đình & Hòa Giải',
    work_needs: 'Công Việc & Nhu Cầu',
    departed: 'Các Đẳng Linh Hồn',
    thanksgiving: 'Tạ Ơn Chúa',
    vocations: 'Ơn Gọi & Đời Sống Thánh Hiến',
    church_mission: 'Cầu Cho Hội Thánh, Linh Mục & Giám Mục',
    world_peace_wisdom: 'Hòa Bình Thế Giới & ơn Khôn Ngoan',
    special: 'Ý Chỉ Đặc Biệt',
  },
  ml: {
    health: 'ആരോഗ്യവും രോഗശാന്തിയും',
    family_peace: 'കുടുംബ സമാധാനവും അനുരഞ്ജനവും',
    work_needs: 'തൊഴിലും ആവശ്യങ്ങളും',
    departed: 'നിത്യശാന്തി',
    thanksgiving: 'കൃതജ്ഞതാ പ്രാർത്ഥന',
    vocations: 'ദൈവവിളിയും സമർപ്പിത ജീവിതവും',
    church_mission: 'സഭയ്ക്കും വൈദികർക്കും മെത്രാന്മാർക്കും വേണ്ടി',
    world_peace_wisdom: 'ലോകസമാധാനവും ജ്ഞാനവും',
    special: 'പ്രത്യേക നിയോഗം',
  },
  id: {
    health: 'Kesehatan & Kesembuhan',
    family_peace: 'Keluarga & Rekonsiliasi',
    work_needs: 'Pekerjaan & Kebutuhan',
    departed: 'Istirahat Kekal',
    thanksgiving: 'Ucapan Syukur',
    vocations: 'Panggilan & Hidup Bakti',
    church_mission: 'Bagi Gereja, Imam, dan Uskup',
    world_peace_wisdom: 'Perdamaian Dunia & Kebijaksanaan',
    special: 'Intensi Khusus',
  },
  sw: {
    health: 'Afya na Uponyaji',
    family_peace: 'Familia na Upatanisho',
    work_needs: 'Kazi na Mahitaji',
    departed: 'Pumziko la Milele',
    thanksgiving: 'Shukrani',
    vocations: 'Miito na Maisha ya Wakfu',
    church_mission: 'Kwa ajili ya Kanisa, Mapadre na Maaskofu',
    world_peace_wisdom: 'Amani ya Dunia na Hekima',
    special: 'Nia Maalum',
  },
  hr: {
    health: 'Zdravlje i Ozdravljenje',
    family_peace: 'Obitelj i Pomirenje',
    work_needs: 'Posao i Potrebe',
    departed: 'Vječni Pokoj',
    thanksgiving: 'Zahvala',
    vocations: 'Zvanja i Posvećeni Život',
    church_mission: 'Za Crkvu, Svećenike i Biskupe',
    world_peace_wisdom: 'Mir u Svijetu i Mudrost',
    special: 'Posebna Nakana',
  },
  ht: {
    health: 'Sante ak Gerizon',
    family_peace: 'Fanmi ak Rekonsilyasyon',
    work_needs: 'Travay ak Bezwen',
    departed: 'Repo Etènèl',
    thanksgiving: 'Aksyon de Gras',
    vocations: 'Vokasyon ak Lavi Konsakre',
    church_mission: 'Pou Legliz la, Prèt ak Evèk yo',
    world_peace_wisdom: 'Lapè nan Mond lan ak Sajès',
    special: 'Entansyon Espesyal',
  },
  la: {
    health: 'Salus et Sanatio',
    family_peace: 'Familia et Reconciliatio',
    work_needs: 'Labor et Necessitates',
    departed: 'Requies Aeterna',
    thanksgiving: 'Gratiarum Actio',
    vocations: 'Vocationes et Vita Consecrata',
    church_mission: 'Pro Ecclesia, Sacerdotibus et Episcopis',
    world_peace_wisdom: 'Pax Mundi et Sapientia',
    special: 'Intentio Specialis',
  },
};

const INTERCESSION_UI_STRINGS: Record<string, Record<string, string>> = {
  es: {
    fraternal_intention: "Intención Fraterna",
    prayer_intention: "Intención de Oración",
    choose_badge: "Nueva Petición ante el Altar",
    choose_type_title: "Elige el Tipo de Intención",
    choose_type_desc: "Puedes resguardar tu intención en tu altar personal o abrir un círculo cerrado con contador grupal.",
    personal_opt_title: "Intención Personal (En mi Altar)",
    personal_opt_badge: "Gratuito",
    personal_opt_desc: "Se guarda exclusivamente en tu dispositivo. Puedes invitar a rezar por su categoría sin revelar tu texto.",
    circle_opt_title: "Círculo Cerrado de Oración",
    circle_opt_badge: "Kit $4,99 · Custodio",
    circle_opt_desc: "Enlace privado con contador grupal en vivo. Ábrelo con Kit de Vigilia Familiar ($4,99 pago único, hasta 25 participantes) o membresía Custodio Familiar (acceso abierto en Ventana Fundacional).",
    back_btn: "← Volver",
    personal_form_title: "Intención Personal en mi Altar",
    personal_form_subtitle: "Guardada únicamente en tu dispositivo con privacidad absoluta.",
    category_label: "Categoría Litúrgica",
    reason_label: "Motivo o Petición",
    personal_placeholder: "Escribe brevemente por quién o qué ofreces esta oración...",
    save_to_altar_btn: "Guardar en mi Altar",
    circle_form_title: "Nuevo Círculo Cerrado",
    circle_form_desc: "Se creará un enlace privado de oración grupal con contador en vivo.",
    circle_title_label: "Título del Círculo (Ej. Por la salud de la abuela Carmen)",
    circle_title_placeholder: "Título breve y claro",
    circle_desc_label: "Mensaje de Acompañamiento (Opcional)",
    circle_desc_placeholder: "Palabras de consuelo o motivo de súplica para los participantes...",
    circle_opening: "Abriendo Círculo...",
    circle_create_btn: "Crear y Compartir Círculo",
    communion_custody: "Comunión & Custodia",
    custodians_notice_p1: "Puedes abrir un Círculo Cerrado de Oración con seguimiento en vivo mediante un Kit de Vigilia Familiar ($4,99 pago único, hasta 25 participantes) o con tu membresía de Custodio Familiar. Este cuidado resguarda la reverencia de la oración y sostiene altares en zonas de emergencia. Durante la Ventana Fundacional, el acceso permanece abierto gratuitamente.",
    open_circle_free_btn: "Abrir Círculo Cerrado (Acceso Fundacional)",
    enter_key_btn: "Ingresar Llave de Acompañamiento",
    continue_personal_btn: "Continuar con una Intención Personal en mi dispositivo",
    commitment_title: "¿De qué forma deseas ofrecer tu oración por esta intención ante el Señor?",
    commit_candle_title: "Encender Cirio en mi Altar",
    commit_candle_desc: "Lámpara votiva encendida en tu dispositivo",
    commit_rosary_title: "Orar Santo Rosario",
    commit_rosary_desc: "Acompañar con la oración de los misterios",
    commit_novena_title: "Iniciar Novenario (9 Días)",
    commit_novena_desc: "Compromiso de oración constante de 9 días",
  },
  en: {
    fraternal_intention: "Fraternal Intention",
    prayer_intention: "Prayer Intention",
    choose_badge: "New Petition before the Altar",
    choose_type_title: "Choose the Type of Intention",
    choose_type_desc: "You can keep your intention on your personal altar or open a closed circle with a group counter.",
    personal_opt_title: "Personal Intention (On my Altar)",
    personal_opt_badge: "Free",
    personal_opt_desc: "Stored exclusively on your device. You can invite others to pray for its category without revealing your text.",
    circle_opt_title: "Closed Prayer Circle",
    circle_opt_badge: "Kit $4.99 · Custodian",
    circle_opt_desc: "Private link with a live group counter. Open it with a Family Vigil Kit ($4.99 one-time payment, up to 25 participants) or Family Custodian membership (open during Foundational Window).",
    back_btn: "← Back",
    personal_form_title: "Personal Intention on my Altar",
    personal_form_subtitle: "Saved solely on your device with absolute privacy.",
    category_label: "Liturgical Category",
    reason_label: "Reason or Petition",
    personal_placeholder: "Write briefly for whom or what you offer this prayer...",
    save_to_altar_btn: "Save to my Altar",
    circle_form_title: "New Closed Circle",
    circle_form_desc: "A private group prayer link with a live counter will be created.",
    circle_title_label: "Circle Title (e.g. For Grandma Carmen's health)",
    circle_title_placeholder: "Short and clear title",
    circle_desc_label: "Accompanying Message (Optional)",
    circle_desc_placeholder: "Words of comfort or purpose of supplication for participants...",
    circle_opening: "Opening Circle...",
    circle_create_btn: "Create and Share Circle",
    communion_custody: "Communion & Custody",
    custodians_notice_p1: "You can open a Closed Prayer Circle with live tracking either with a Family Vigil Kit ($4.99 one-time payment, up to 25 participants) or with a Family Custodian membership. This care preserves the reverence of prayer and supports altars in crisis areas. Free foundational access remains open.",
    open_circle_free_btn: "Open Closed Circle (Foundational Access)",
    enter_key_btn: "Enter Custodian Key",
    continue_personal_btn: "Continue with a Personal Intention on my device",
    commitment_title: "In what way do you wish to offer your prayer for this intention before the Lord?",
    commit_candle_title: "Light a Candle on my Altar",
    commit_candle_desc: "Votive candle burning on your device",
    commit_rosary_title: "Pray Holy Rosary",
    commit_rosary_desc: "Accompany with the prayer of the mysteries",
    commit_novena_title: "Start Novena (9 Days)",
    commit_novena_desc: "9-day commitment of steadfast prayer",
  },
  pt: {
    fraternal_intention: "Intenção Fraterna",
    prayer_intention: "Intenção de Oração",
    choose_badge: "Nova Petição diante do Altar",
    choose_type_title: "Escolha o Tipo de Intenção",
    choose_type_desc: "Você pode guardar sua intenção em seu altar pessoal ou abrir um círculo fechado com contador de grupo.",
    personal_opt_title: "Intenção Pessoal (No meu Altar)",
    personal_opt_badge: "Gratuito",
    personal_opt_desc: "Salvo exclusivamente no seu dispositivo. Você pode convidar outros para rezar pela categoria sem revelar seu texto.",
    circle_opt_title: "Círculo Fechado de Oração",
    circle_opt_badge: "Kit $4,99 · Custódio",
    circle_opt_desc: "Link privado com contador de grupo ao vivo. Abra com o Kit de Vigília Familiar ($4,99 pagamento único, até 25 participantes) ou assinatura Custódio Familiar (acesso aberto na Janela Fundacional).",
    back_btn: "← Voltar",
    personal_form_title: "Intenção Pessoal no meu Altar",
    personal_form_subtitle: "Salva unicamente no seu dispositivo com privacidade absoluta.",
    category_label: "Categoria Litúrgica",
    reason_label: "Motivo ou Petição",
    personal_placeholder: "Escreva brevemente por quem ou pelo que você oferece esta oração...",
    save_to_altar_btn: "Salvar no meu Altar",
    circle_form_title: "Novo Círculo Fechado",
    circle_form_desc: "Será criado um link privado de oração em grupo com contador ao vivo.",
    circle_title_label: "Título do Círculo (Ex.: Pela saúde da vovó Carmen)",
    circle_title_placeholder: "Título breve e claro",
    circle_desc_label: "Mensagem de Acompanhamento (Opcional)",
    circle_desc_placeholder: "Palavras de consolo ou motivo de súplica para os participantes...",
    circle_opening: "Abrindo Círculo...",
    circle_create_btn: "Criar e Compartilhar Círculo",
    communion_custody: "Comunhão & Custódia",
    custodians_notice_p1: "Você pode abrir um Círculo Fechado de Oração com acompanhamento ao vivo por meio do Kit de Vigília Familiar ($4,99 pagamento único, até 25 participantes) ou da assinatura Custódio Familiar. Esse cuidado preserva a reverência da oração e sustenta altares em zonas de emergência. Durante a Janela Fundacional, o acesso gratuito permanece aberto.",
    open_circle_free_btn: "Abrir Círculo Fechado (Acesso Fundacional)",
    enter_key_btn: "Inserir Chave de Custódio",
    continue_personal_btn: "Continuar com uma Intenção Pessoal no meu dispositivo",
    commitment_title: "De que forma deseja oferecer sua oração por esta intenção diante do Senhor?",
    commit_candle_title: "Acender Vela no meu Altar",
    commit_candle_desc: "Lâmpada votiva acesa no seu dispositivo",
    commit_rosary_title: "Rezar Santo Rosário",
    commit_rosary_desc: "Acompanhar com a oração dos mistérios",
    commit_novena_title: "Iniciar Novena (9 Dias)",
    commit_novena_desc: "Compromisso de oração constante de 9 dias",
  },
  it: {
    fraternal_intention: "Intenzione Fraterna",
    prayer_intention: "Intenzione di Preghiera",
    choose_badge: "Nuova Petizione davanti all'Altare",
    choose_type_title: "Scegli il Tipo di Intenzione",
    choose_type_desc: "Puoi custodire la tua intenzione sul tuo altare personale o aprire un cerchio chiuso con contatore di gruppo.",
    personal_opt_title: "Intenzione Personale (Sul mio Altare)",
    personal_opt_badge: "Gratuito",
    personal_opt_desc: "Salvata esclusivamente sul tuo dispositivo. Puoi invitare a pregare per la categoria senza rivelare il tuo testo.",
    circle_opt_title: "Cerchio Chiuso di Preghiera",
    circle_opt_badge: "Kit $4,99 · Custode",
    circle_opt_desc: "Link privato con contatore di gruppo in tempo reale. Apribile con il Kit di Veglia Familiare ($4,99 pagamento unico, fino a 25 partecipanti) o l'abbonamento Custode Familiare (accesso aperto nella Finestra Fondazionale).",
    back_btn: "← Indietro",
    personal_form_title: "Intenzione Personale sul mio Altare",
    personal_form_subtitle: "Salvata unicamente sul tuo dispositivo con riservatezza assoluta.",
    category_label: "Categoria Liturgica",
    reason_label: "Motivo o Richiesta",
    personal_placeholder: "Scrivi brevemente per chi o per cosa offri questa preghiera...",
    save_to_altar_btn: "Salva sul mio Altare",
    circle_form_title: "Nuovo Cerchio Chiuso",
    circle_form_desc: "Verrà creato un link privato di preghiera di gruppo con contatore in tempo reale.",
    circle_title_label: "Titolo del Cerchio (Es. Per la salute della nonna Carmen)",
    circle_title_placeholder: "Titolo breve e chiaro",
    circle_desc_label: "Messaggio di Accompagnamento (Opzionale)",
    circle_desc_placeholder: "Parole di conforto o motivo di supplica per i partecipanti...",
    circle_opening: "Apertura Cerchio...",
    circle_create_btn: "Crea e Condividi Cerchio",
    communion_custody: "Comunione & Custodia",
    custodians_notice_p1: "Puoi aprire un Cerchio Chiuso di Preghiera con monitoraggio in tempo reale tramite il Kit di Veglia Familiare ($4,99 pagamento unico, fino a 25 partecipanti) o con l'iscrizione a Custode Familiare. Questa cura custodisce la preghiera e sostiene altari in zone di emergenza. Durante la Finestra Fondazionale, l'accesso gratuito resta aperto.",
    open_circle_free_btn: "Apri Cerchio Chiuso (Accesso Fondazionale)",
    enter_key_btn: "Inserisci Chiave di Custode",
    continue_personal_btn: "Continua con un'Intenzione Personale sul mio dispositivo",
    commitment_title: "In che modo desideri offrire la tua preghiera per questa intenzione davanti al Signore?",
    commit_candle_title: "Accendi Cero sul mio Altare",
    commit_candle_desc: "Lampada votiva accesa sul tuo dispositivo",
    commit_rosary_title: "Recita il Santo Rosario",
    commit_rosary_desc: "Accompagnare con la preghiera dei misteri",
    commit_novena_title: "Inizia Novena (9 Giorni)",
    commit_novena_desc: "Impegno di preghiera costante per 9 giorni",
  },
  fr: {
    fraternal_intention: "Intention Fraternelle",
    prayer_intention: "Intention de Prière",
    choose_badge: "Nouvelle Demande devant l'Autel",
    choose_type_title: "Choisissez le Type de Demande",
    choose_type_desc: "Vous pouvez garder votre demande sur votre autel personnel ou ouvrir un cercle fermé avec compteur de groupe.",
    personal_opt_title: "Intention Personnelle (Sur mon Autel)",
    personal_opt_badge: "Gratuit",
    personal_opt_desc: "Enregistrée exclusivement sur votre appareil. Vous pouvez inviter à prier pour sa catégorie sans révéler votre texte.",
    circle_opt_title: "Cercle Fermé de Prière",
    circle_opt_badge: "Kit 4,99 $ · Gardien",
    circle_opt_desc: "Lien privé avec compteur de groupe en direct. Ouvrez-le avec un Kit de Veillée Familiale (4,99 $ paiement unique, jusqu'à 25 participants) ou un abonnement Gardien Familial (accès ouvert en Fenêtre Fondatrice).",
    back_btn: "← Retour",
    personal_form_title: "Intention Personnelle sur mon Autel",
    personal_form_subtitle: "Enregistrée uniquement sur votre appareil avec une confidentialité absolue.",
    category_label: "Catégorie Liturgique",
    reason_label: "Motif ou Demande",
    personal_placeholder: "Écrivez brièvement pour qui ou pour quoi vous offrez cette prière...",
    save_to_altar_btn: "Enregistrer sur mon Autel",
    circle_form_title: "Nouveau Cercle Fermé",
    circle_form_desc: "Un lien privé de prière de groupe avec compteur en direct sera créé.",
    circle_title_label: "Titre du Cercle (Ex. Pour la santé de grand-mère Carmen)",
    circle_title_placeholder: "Titre bref et clair",
    circle_desc_label: "Message d'Accompagnement (Facultatif)",
    circle_desc_placeholder: "Mots de réconfort ou motif de supplication pour les participants...",
    circle_opening: "Ouverture du Cercle...",
    circle_create_btn: "Créer et Partager le Cercle",
    communion_custody: "Communion & Garde",
    custodians_notice_p1: "Vous pouvez ouvrir un Cercle Fermé de Prière avec suivi en direct via le Kit de Veillée Familiale (4,99 $ paiement unique, jusqu'à 25 participants) ou l'abonnement Gardien Familial. Ce soin protège la prière et soutient les autels en zones de crise. Pendant la Fenêtre Fondatrice, l'accès gratuit reste ouvert.",
    open_circle_free_btn: "Ouvrir un Cercle Fermé (Accès Fondateur)",
    enter_key_btn: "Entrer la Clé de Gardien",
    continue_personal_btn: "Continuer avec une Intention Personnelle sur mon appareil",
    commitment_title: "De quelle manière souhaitez-vous offrir votre prière pour cette intention devant le Seigneur ?",
    commit_candle_title: "Allumer un Cierge sur mon Autel",
    commit_candle_desc: "Lampe votive allumée sur votre appareil",
    commit_rosary_title: "Prier le Saint Rosaire",
    commit_rosary_desc: "Accompagner par la prière des mystères",
    commit_novena_title: "Commencer une Neuvaine (9 Jours)",
    commit_novena_desc: "Engagement de prière constante de 9 jours",
  },
  pl: {
    fraternal_intention: "Intencja Braterska",
    prayer_intention: "Intencja Modlitewna",
    choose_badge: "Nowa Prośba przed Ołtarzem",
    choose_type_title: "Wybierz Rodzaj Intencji",
    choose_type_desc: "Możesz zachować swoją intencję na swoim osobistym ołtarzu lub otworzyć zamknięty krąg z licznikiem grupowym.",
    personal_opt_title: "Intencja Osobista (Na moim Ołtarzu)",
    personal_opt_badge: "Bezpłatne",
    personal_opt_desc: "Zapisana wyłącznie na Twoim urządzeniu. Możesz zaprosić do modlitwy w jej kategorii bez ujawniania tekstu.",
    circle_opt_title: "Zamknięty Krąg Modlitwy",
    circle_opt_badge: "Pakiet $4,99 · Kustosz",
    circle_opt_desc: "Prywatny link z licznikiem na żywo. Otwórz przez Pakiet Czuwania Rodzinnego ($4,99 jednorazowo, do 25 uczestników) lub członkostwo Kustosza Rodzinnego (otwarty dostęp fundacyjny).",
    back_btn: "← Wstecz",
    personal_form_title: "Intencja Osobista na moim Ołtarzu",
    personal_form_subtitle: "Zapisana wyłącznie na Twoim urządzeniu z całkowitą prywatnością.",
    category_label: "Kategoria Liturgiczna",
    reason_label: "Powód lub Prośba",
    personal_placeholder: "Napisz krótko, za kogo lub w jakiej intencji ofiarujesz tę modlitwę...",
    save_to_altar_btn: "Zapisz na moim Ołtarzu",
    circle_form_title: "Nowy Zamknięty Krąg",
    circle_form_desc: "Zostanie utworzony prywatny link do modlitwy grupowej z licznikiem na żywo.",
    circle_title_label: "Tytuł Kręgu (np. Za zdrowie babci Marii)",
    circle_title_placeholder: "Krótki i jasny tytuł",
    circle_desc_label: "Wiadomość Towarzysząca (Opcjonalnie)",
    circle_desc_placeholder: "Słowa pocieszenia lub intencja modlitewna dla uczestników...",
    circle_opening: "Otwieranie Kręgu...",
    circle_create_btn: "Utwórz i Udostępnij Krąg",
    communion_custody: "Komunia & Kustodia",
    custodians_notice_p1: "Możesz otworzyć Zamknięty Krąg Modlitwy z licznikiem na żywo poprzez Pakiet Czuwania Rodzinnego ($4,99 jednorazowo, do 25 uczestników) lub członkostwo Kustosza Rodzinnego. Wspiera to ołtarze w strefach kryzysowych. W okresie fundacyjnym bezpłatny dostęp pozostaje otwarty.",
    open_circle_free_btn: "Otwórz Zamknięty Krąg (Dostęp Fundacyjny)",
    enter_key_btn: "Wprowadź Klucz Kustosza",
    continue_personal_btn: "Kontynuuj z Intencją Osobistą na moim urządzeniu",
    commitment_title: "W jaki sposób pragniesz ofiarować swoją modlitwę w tej intencji przed Panem?",
    commit_candle_title: "Zapalić Świecę na moim Ołtarzu",
    commit_candle_desc: "Świeca wotywna płonąca na Twoim urządzeniu",
    commit_rosary_title: "Odmów Różaniec Święty",
    commit_rosary_desc: "Towarzyszyć modlitwą tajemnic",
    commit_novena_title: "Rozpocznij Nowennę (9 Dni)",
    commit_novena_desc: "9-dniowe zobowiązanie do wytrwałej modlitwy",
  },
  de: {
    fraternal_intention: "Brüderliches Anliegen",
    prayer_intention: "Gebetsanliegen",
    choose_badge: "Neue Bitte vor dem Altar",
    choose_type_title: "Wähle die Art des Anliegens",
    choose_type_desc: "Du kannst dein Anliegen auf deinem persönlichen Altar bewahren oder einen geschlossenen Kreis mit Gruppenzähler öffnen.",
    personal_opt_title: "Persönliches Anliegen (Auf meinem Altar)",
    personal_opt_badge: "Kostenlos",
    personal_opt_desc: "Wird ausschließlich auf deinem Gerät gespeichert. Du kannst zum Gebet für die Kategorie einladen, ohne deinen Text preiszugeben.",
    circle_opt_title: "Geschlossener Gebetskreis",
    circle_opt_badge: "Paket $4,99 · Kustode",
    circle_opt_desc: "Privater Link mit Live-Gruppenzähler. Öffne ihn mit dem Familien-Nachtwache-Paket ($4,99 einmalig, bis zu 25 Teilnehmer) oder einer Familien-Kustoden-Mitgliedschaft (offen im Gründungsfenster).",
    back_btn: "← Zurück",
    personal_form_title: "Persönliches Anliegen auf meinem Altar",
    personal_form_subtitle: "Ausschließlich auf deinem Gerät mit absoluter Privatsphäre gespeichert.",
    category_label: "Liturgische Kategorie",
    reason_label: "Anliegen oder Bitte",
    personal_placeholder: "Schreibe kurz, für wen oder was du dieses Gebet darbringst...",
    save_to_altar_btn: "Auf meinem Altar speichern",
    circle_form_title: "Neuer geschlossener Kreis",
    circle_form_desc: "Ein privater Gruppen-Gebetslink mit Live-Zähler wird erstellt.",
    circle_title_label: "Titel des Kreises (z. B. Für die Gesundheit von Oma Maria)",
    circle_title_placeholder: "Kurzer und klarer Titel",
    circle_desc_label: "Begleitende Nachricht (Optional)",
    circle_desc_placeholder: "Worte des Trostes oder Grund des Gebets für die Teilnehmer...",
    circle_opening: "Kreis wird geöffnet...",
    circle_create_btn: "Kreis erstellen und teilen",
    communion_custody: "Gemeinschaft & Kustodie",
    custodians_notice_p1: "Einen Geschlossenen Gebetskreis mit Live-Zähler kannst du entweder mit dem Familien-Nachtwache-Paket ($4,99 einmalig, bis zu 25 Teilnehmer) oder einer Familien-Kustoden-Mitgliedschaft öffnen. So bleibt die Ehrfurcht gewahrt und Gemeinschaften in Not werden gestützt. Im Gründungsfenster bleibt der freie Zugang offen.",
    open_circle_free_btn: "Geschlossenen Kreis öffnen (Gründungszugang)",
    enter_key_btn: "Kustodenschlüssel eingeben",
    continue_personal_btn: "Mit persönlichem Anliegen auf meinem Gerät fortfahren",
    commitment_title: "Auf welche Weise möchtest du dein Gebet für dieses Anliegen vor dem Herrn darbringen?",
    commit_candle_title: "Kerze auf meinem Altar entzünden",
    commit_candle_desc: "Opferkerze auf deinem Gerät entzündet",
    commit_rosary_title: "Heiligen Rosenkranz beten",
    commit_rosary_desc: "Mit dem Gebet der Geheimnisse begleiten",
    commit_novena_title: "Novene beginnen (9 Tage)",
    commit_novena_desc: "9 Tage verbindliches Gebet",
  },
  tl: {
    fraternal_intention: "Kapatirang Kahilingan",
    prayer_intention: "Kahilingan sa Panalangin",
    choose_badge: "Bagong Kahilingan sa harap ng Dambana",
    choose_type_title: "Piliin ang Uri ng Intensiyon",
    choose_type_desc: "Maaari mong itabi ang iyong intensiyon sa iyong sariling dambana o magbukas ng saradong pangkat na may panggrupong bilang.",
    personal_opt_title: "Personal na Intensiyon (Sa aking Dambana)",
    personal_opt_badge: "Libre",
    personal_opt_desc: "Nakatabi lamang sa iyong aparato. Maaari kang mag-imbita na manalangin para sa kategorya nito nang hindi ibinubunyag ang iyong teksto.",
    circle_opt_title: "Saradong Pangkat ng Panalangin",
    circle_opt_badge: "Kit $4.99 · Katiwala",
    circle_opt_desc: "Pribadong link na may live na bilang. Buksan ito gamit ang Family Vigil Kit ($4.99 isang beses na bayad, hanggang 25 kalahok) o pagiging Katiwala ng Pamilya (bukas sa Foundational Window).",
    back_btn: "← Bumalik",
    personal_form_title: "Personal na Intensiyon sa aking Dambana",
    personal_form_subtitle: "Nakatago lamang sa iyong aparato nang may ganap na privacy.",
    category_label: "Liturhikal na Kategorya",
    reason_label: "Dahilan o Kahilingan",
    personal_placeholder: "Sumulat nang maikli para kanino o ano ang iniaalay mong panalangin...",
    save_to_altar_btn: "Itabi sa aking Dambana",
    circle_form_title: "Bagong Saradong Pangkat",
    circle_form_desc: "Bumubuo ng pribadong link ng panggrupong panalangin na may live counter.",
    circle_title_label: "Pamagat ng Pangkat (Hal. Para sa kalusugan ni Lola Maria)",
    circle_title_placeholder: "Maikli at malinaw na pamagat",
    circle_desc_label: "Mensahe ng Pagsama (Opsyonal)",
    circle_desc_placeholder: "Mga salita ng kaaliwan o layunin ng pagsusumamo para sa mga kalahok...",
    circle_opening: "Binubuksan ang Pangkat...",
    circle_create_btn: "Gumawa at Ibahagi ang Pangkat",
    communion_custody: "Pakikipagkaisa at Pangangalaga",
    custodians_notice_p1: "Maaari kang magbukas ng Saradong Pangkat ng Panalangin gamit ang Family Vigil Kit ($4.99 isang beses na bayad, hanggang 25 kalahok) o ang pagiging Katiwala ng Pamilya. Pinangangalagaan nito ang kabanalan ng panalangin at tinutulungan ang mga dambana sa krisis. Sa Foundational Window, bukas pa rin ang libreng access.",
    open_circle_free_btn: "Magbukas ng Saradong Pangkat (Foundational Access)",
    enter_key_btn: "Ipasok ang Susi ng Katiwala",
    continue_personal_btn: "Magpatuloy sa isang Personal na Intensiyon sa aking aparato",
    commitment_title: "Sa anong paraan mo nais ialay ang iyong panalangin para sa intensiyong ito sa harap ng Panginoon?",
    commit_candle_title: "Magsindi ng Kandila sa aking Dambana",
    commit_candle_desc: "Kandilang pansindi na may sindi sa iyong aparato",
    commit_rosary_title: "Magdasal ng Banal na Rosaryo",
    commit_rosary_desc: "Samahan sa panalangin ng mga misteryo",
    commit_novena_title: "Simulan ang Nobena (9 na Araw)",
    commit_novena_desc: "9 na araw na pangako ng patuloy na panalangin",
  },
  ko: {
    fraternal_intention: "형제적 기도 지향",
    prayer_intention: "기도 지향",
    choose_badge: "제단 앞의 새로운 청원",
    choose_type_title: "기도 지향 유형 선택",
    choose_type_desc: "개인 제단에 기도 지향을 간직하거나 실시간 카운터가 있는 비공개 기도 모임을 열 수 있습니다.",
    personal_opt_title: "개인 기도 지향 (내 제단에 보관)",
    personal_opt_badge: "무료",
    personal_opt_desc: "오직 귀하의 기기에만 저장됩니다. 내용을 공개하지 않고 카테고리만으로 기도를 청할 수 있습니다.",
    circle_opt_title: "비공개 기도 모임",
    circle_opt_badge: "키트 $4.99 · 수호자",
    circle_opt_desc: "실시간 카운터가 포함된 비공개 링크를 생성합니다. 가족 밤샘 기도 키트($4.99 1회 결제, 최대 25명) 또는 가족 수호자 멤버십으로 개설할 수 있습니다(창립 개방 기간 무료).",
    back_btn: "← 뒤로",
    personal_form_title: "내 제단의 개인 기도 지향",
    personal_form_subtitle: "완벽한 개인정보 보호와 함께 오직 귀하의 기기에만 저장됩니다.",
    category_label: "전례 카테고리",
    reason_label: "기도 지향 및 사연",
    personal_placeholder: "누구를 위해, 혹은 어떤 지향으로 이 기도를 바치는지 간략히 적어주세요...",
    save_to_altar_btn: "내 제단에 저장",
    circle_form_title: "새 비공개 기도 모임",
    circle_form_desc: "실시간 카운터가 있는 비공개 그룹 기도 링크가 생성됩니다.",
    circle_title_label: "모임 제목 (예: 할머니의 건강 회복을 위하여)",
    circle_title_placeholder: "짧고 명확한 제목",
    circle_desc_label: "동반 메시지 (선택 사항)",
    circle_desc_placeholder: "참여자들에게 전할 위로의 말이나 기도 지향 설명...",
    circle_opening: "모임 생성 중...",
    circle_create_btn: "모임 생성 및 공유",
    communion_custody: "친교 및 수호",
    custodians_notice_p1: "비공개 기도 모임은 가족 밤샘 기도 키트($4.99 1회 결제, 최대 25명) 또는 가족 수호자 멤버십으로 개설할 수 있습니다. 이는 기도의 경건함을 지키고 위기 지역 제단을 후원합니다. 창립 개방 기간 동안 무료 이용이 열려 있습니다.",
    open_circle_free_btn: "비공개 기도 모임 열기 (창립 무료 개방)",
    enter_key_btn: "수호자 열쇠 입력하기",
    continue_personal_btn: "기기에 저장되는 개인 기도 지향으로 계속하기",
    commitment_title: "주님 앞에서 이 지향을 위해 어떤 방식으로 기도를 봉헌하시겠습니까?",
    commit_candle_title: "내 제단에 봉헌 초 켜기",
    commit_candle_desc: "기기에 타오르는 봉헌 등불",
    commit_rosary_title: "거룩한 묵주기도 바치기",
    commit_rosary_desc: "신비 묵상 기도로 동반하기",
    commit_novena_title: "9일 기도 시작하기 (9일)",
    commit_novena_desc: "9일간의 항구한 기도 서약",
  },
  vi: {
    fraternal_intention: "Ý Nguyện Huynh Đệ",
    prayer_intention: "Ý Nguyện Cầu Nguyện",
    choose_badge: "Lời Khẩn Nguyện Mới Trước Bàn Thờ",
    choose_type_title: "Chọn Loại Ý Nguyện",
    choose_type_desc: "Bạn có thể lưu giữ ý nguyện trên bàn thờ cá nhân hoặc mở một vòng cầu nguyện khép kín có bộ đếm chung.",
    personal_opt_title: "Ý Nguyện Cá Nhân (Trên Bàn Thờ Của Tôi)",
    personal_opt_badge: "Miễn phí",
    personal_opt_desc: "Chỉ lưu trên thiết bị của bạn. Bạn có thể mời người khác cầu nguyện theo danh mục mà không tiết lộ nội dung.",
    circle_opt_title: "Vòng Cầu Nguyện Khép Kín",
    circle_opt_badge: "Gói $4.99 · Bảo Trợ",
    circle_opt_desc: "Liên kết riêng tư có bộ đếm trực tiếp. Mở bằng Bộ Canh Thức Gia Đình ($4.99 thanh toán một lần, tối đa 25 người) hoặc tư cách Người Bảo Trợ Gia Đình (đang mở miễn phí trong Cửa Sổ Khởi Đầu).",
    back_btn: "← Quay lại",
    personal_form_title: "Ý Nguyện Cá Nhân Trên Bàn Thờ",
    personal_form_subtitle: "Chỉ lưu trên thiết bị của bạn với sự riêng tư tuyệt đối.",
    category_label: "Danh Mục Phụng Vụ",
    reason_label: "Ý Chỉ Hoặc Lời Cầu Xin",
    personal_placeholder: "Viết ngắn gọn người hoặc ý chỉ bạn muốn dâng lời cầu nguyện này...",
    save_to_altar_btn: "Lưu Vào Bàn Thờ Của Tôi",
    circle_form_title: "Vòng Cầu Nguyện Khép Kín Mới",
    circle_form_desc: "Một liên kết cầu nguyện nhóm riêng tư với bộ đếm trực tiếp sẽ được tạo.",
    circle_title_label: "Tiêu Đề Vòng Cầu Nguyện (VD: Cầu cho sức khỏe của bà Maria)",
    circle_title_placeholder: "Tiêu đề ngắn gọn và rõ ràng",
    circle_desc_label: "Lời Nhắn Đồng Hành (Tùy chọn)",
    circle_desc_placeholder: "Lời khích lệ hoặc lý do cầu nguyện dành cho các thành viên...",
    circle_opening: "Đang mở Vòng Cầu Nguyện...",
    circle_create_btn: "Tạo & Chia Sẻ Vòng Cầu Nguyện",
    communion_custody: "Hiệp Thông & Bảo Trợ",
    custodians_notice_p1: "Bạn có thể mở Vòng Cầu Nguyện Khép Kín với bộ đếm trực tiếp bằng Bộ Canh Thức Gia Đình ($4.99 thanh toán một lần, tối đa 25 người) hoặc tư cách Người Bảo Trợ Gia Đình, giúp nâng đỡ các bàn thờ vùng khủng hoảng. Trong Cửa Sổ Khởi Đầu, quyền truy cập miễn phí vẫn đang mở.",
    open_circle_free_btn: "Mở Vòng Cầu Nguyện Khép Kín (Truy Cập Khởi Đầu)",
    enter_key_btn: "Nhập Chìa Khóa Bảo Trợ",
    continue_personal_btn: "Tiếp tục với Ý Nguyện Cá Nhân trên thiết bị",
    commitment_title: "Bạn muốn dâng lời cầu nguyện cho ý chỉ này trước Chúa theo cách nào?",
    commit_candle_title: "Thắp Nến Trên Bàn Thờ Của Tôi",
    commit_candle_desc: "Ngọn đèn khấn cháy sáng trên thiết bị của bạn",
    commit_rosary_title: "Lần Hạt Mân Côi",
    commit_rosary_desc: "Đồng hành qua việc suy niệm các mầu nhiệm",
    commit_novena_title: "Bắt Đầu Tuần Cửu Nhật (9 Ngày)",
    commit_novena_desc: "Cam kết cầu nguyện kiên trì suốt 9 ngày",
  },
  ml: {
    fraternal_intention: "സാഹോദര്യ നിയോഗം",
    prayer_intention: "പ്രാർത്ഥനാ നിയോഗം",
    choose_badge: "അൾത്താരയ്ക്ക് മുന്നിൽ പുതിയ നിയോഗം",
    choose_type_title: "നിയോഗത്തിന്റെ തരം തിരഞ്ഞെടുക്കുക",
    choose_type_desc: "നിങ്ങളുടെ വ്യക്തിഗത അൾത്താരയിൽ നിയോഗം സൂക്ഷിക്കാം അല്ലെങ്കിൽ സ്വകാര്യ പ്രാർത്ഥനാ വലയം തുറക്കാം.",
    personal_opt_title: "വ്യക്തിഗത നിയോഗം (എന്റെ അൾത്താരയിൽ)",
    personal_opt_badge: "സൗജന്യം",
    personal_opt_desc: "നിങ്ങളുടെ ഉപകരണത്തിൽ മാത്രം സേവ് ചെയ്യുന്നു. വിവരങ്ങൾ വെളിപ്പെടുത്താതെ പ്രാർത്ഥിക്കാൻ ക്ഷണിക്കാം.",
    circle_opt_title: "സ്വകാര്യ പ്രാർത്ഥനാ വലയം",
    circle_opt_badge: "കിറ്റ് $4.99 · കസ്റ്റോഡിയൻ",
    circle_opt_desc: "തത്സമയ കൗണ്ടറുള്ള സ്വകാര്യ ലിങ്ക്. ഫാമിലി വിജിൽ കിറ്റ് ($4.99 ഒറ്റത്തവണ പേയ്‌മെന്റ്, 25 പേർ വരെ) അല്ലെങ്കിൽ ഫാമിലി കസ്റ്റോഡിയൻ അംഗത്വം വഴി തുറക്കാം (സ്ഥാപക ഘട്ടത്തിൽ സൗജന്യ പ്രവേശനം ലഭ്യമാണ്).",
    back_btn: "← തിരികെ",
    personal_form_title: "എന്റെ അൾത്താരയിലെ വ്യക്തിഗത നിയോഗം",
    personal_form_subtitle: "പൂർണ്ണ സ്വകാര്യതയോടെ നിങ്ങളുടെ ഉപകരണത്തിൽ മാത്രം സൂക്ഷിക്കുന്നു.",
    category_label: "വിഭാഗം",
    reason_label: "നിയോഗം അല്ലെങ്കിൽ പ്രാർത്ഥന",
    personal_placeholder: "ആർക്കുവേണ്ടിയാണ് ഈ പ്രാർത്ഥന സമർപ്പിക്കുന്നതെന്ന് ചുരുക്കത്തിൽ കുറിക്കുക...",
    save_to_altar_btn: "എന്റെ അൾത്താരയിൽ സേവ് ചെയ്യുക",
    circle_form_title: "പുതിയ സ്വകാര്യ പ്രാർത്ഥനാ വലയം",
    circle_form_desc: "തത്സമയ കൗണ്ടറുള്ള സ്വകാര്യ പ്രാർത്ഥനാ ലിങ്ക് നിർമ്മിക്കപ്പെടും.",
    circle_title_label: "വലയത്തിന്റെ പേര് (ഉദാ: മരിയയുടെ രോഗശാന്തിക്കായി)",
    circle_title_placeholder: "ലളിതവും വ്യക്തവുമായ തലക്കെട്ട്",
    circle_desc_label: "സന്ദേശം (നിർബന്ധമില്ല)",
    circle_desc_placeholder: "പങ്കെടുക്കുന്നവർക്കുള്ള പ്രാർത്ഥനാ സന്ദേശം...",
    circle_opening: "വലയം തുറക്കുന്നു...",
    circle_create_btn: "വലയം നിർമ്മിച്ച് പങ്കിടുക",
    communion_custody: "കൂട്ടായ്മയും സംരക്ഷണവും",
    custodians_notice_p1: "ഫാമിലി വിജിൽ കിറ്റ് ($4.99 ഒറ്റത്തവണ പേയ്‌മെന്റ്, 25 പേർ വരെ) അല്ലെങ്കിൽ ഫാമിലി കസ്റ്റോഡിയൻ അംഗത്വം വഴി തത്സമയ കൗണ്ടറുള്ള സ്വകാര്യ പ്രാർത്ഥനാ വലയം തുറക്കാം. സ്ഥാപക ഘട്ടത്തിൽ സൗജന്യ പ്രവേശനം തുറന്നിരിക്കുന്നു.",
    open_circle_free_btn: "സ്വകാര്യ വലയം തുറക്കുക (സൗജന്യ സ്ഥാപക പ്രവേശനം)",
    enter_key_btn: "കസ്റ്റോഡിയൻ കീ നൽകുക",
    continue_personal_btn: "വ്യക്തിഗത നിയോഗവുമായി തുടരുക",
    commitment_title: "കർത്താവിന് മുന്നിൽ ഈ നിയോഗത്തിനായി എങ്ങനെയാണ് പ്രാർത്ഥന സമർപ്പിക്കാൻ ആഗ്രഹിക്കുന്നത്?",
    commit_candle_title: "എന്റെ അൾത്താരയിൽ മെഴുകുതിരി തെളിയിക്കുക",
    commit_candle_desc: "നിങ്ങളുടെ ഉപകരണത്തിൽ ജ്വലിക്കുന്ന നേർച്ചവിളക്ക്",
    commit_rosary_title: "പരിശുദ്ധ ജപമാല ചൊല്ലുക",
    commit_rosary_desc: "രഹസ്യങ്ങളുടെ ധ്യാനത്തിലൂടെ പങ്കുചേരുക",
    commit_novena_title: "നൊവേന ആരംഭിക്കുക (9 ദിവസങ്ങൾ)",
    commit_novena_desc: "9 ദിവസത്തെ തുടർച്ചയായ പ്രാർത്ഥനാ വാഗ്ദാനം",
  },
  id: {
    fraternal_intention: "Intensi Persaudaraan",
    prayer_intention: "Intensi Doa",
    choose_badge: "Permohonan Baru di Hadapan Altar",
    choose_type_title: "Pilih Jenis Intensi",
    choose_type_desc: "Anda dapat menyimpan intensi di altar pribadi atau membuka lingkaran doa tertutup dengan penghitung grup.",
    personal_opt_title: "Intensi Pribadi (Di Altarku)",
    personal_opt_badge: "Gratis",
    personal_opt_desc: "Disimpan khusus di perangkat Anda. Anda dapat mengundang orang lain berdoa menurut kategorinya tanpa membuka teks Anda.",
    circle_opt_title: "Lingkaran Doa Tertutup",
    circle_opt_badge: "Kit $4.99 · Penjaga",
    circle_opt_desc: "Tautan pribadi dengan penghitung langsung. Buka dengan Kit Vigili Keluarga ($4.99 sekali bayar, hingga 25 peserta) atau keanggotaan Penjaga Keluarga (akses terbuka pada Masa Pendirian).",
    back_btn: "← Kembali",
    personal_form_title: "Intensi Pribadi di Altarku",
    personal_form_subtitle: "Disimpan sepenuhnya di perangkat Anda dengan privasi mutlak.",
    category_label: "Kategori Liturgis",
    reason_label: "Alasan atau Permohonan",
    personal_placeholder: "Tuliskan secara singkat untuk siapa atau apa Anda mempersembahkan doa ini...",
    save_to_altar_btn: "Simpan di Altarku",
    circle_form_title: "Lingkaran Tertutup Baru",
    circle_form_desc: "Tautan doa kelompok pribadi dengan penghitung langsung akan dibuat.",
    circle_title_label: "Judul Lingkaran (Mis. Untuk kesembuhan Nenek Maria)",
    circle_title_placeholder: "Judul singkat dan jelas",
    circle_desc_label: "Pesan Pendamping (Opsional)",
    circle_desc_placeholder: "Kata-kata penghiburan atau pokok permohonan bagi para peserta...",
    circle_opening: "Membuka Lingkaran...",
    circle_create_btn: "Buat dan Bagikan Lingkaran",
    communion_custody: "Persekutuan & Penjagaan",
    custodians_notice_p1: "Anda dapat membuka Lingkaran Doa Tertutup dengan pelacakan langsung melalui Kit Vigili Keluarga ($4.99 sekali bayar, hingga 25 peserta) atau keanggotaan Penjaga Keluarga untuk menopang altar di wilayah krisis. Selama Masa Pendirian, akses gratis tetap terbuka.",
    open_circle_free_btn: "Buka Lingkaran Tertutup (Akses Pendirian Gratis)",
    enter_key_btn: "Masukkan Kunci Penjaga",
    continue_personal_btn: "Lanjutkan dengan Intensi Pribadi di perangkat saya",
    commitment_title: "Dengan cara apa Anda ingin mempersembahkan doa bagi intensi ini di hadapan Tuhan?",
    commit_candle_title: "Nyalakan Lilin di Altarku",
    commit_candle_desc: "Pelita nazar menyala di perangkat Anda",
    commit_rosary_title: "Doakan Rosario Suci",
    commit_rosary_desc: "Mendampingi dengan doa peristiwa-peristiwa Rosario",
    commit_novena_title: "Mulai Novena (9 Hari)",
    commit_novena_desc: "Komitmen doa tekun selama 9 hari",
  },
  sw: {
    fraternal_intention: "Nia ya Kidugu",
    prayer_intention: "Nia ya Sala",
    choose_badge: "Ombi Jipya mbele ya Altare",
    choose_type_title: "Chagua Aina ya Nia",
    choose_type_desc: "Unaweza kuhifadhi nia yako kwenye altare yako binafsi au kufungua mduara uliofungwa wenye kihesabu cha kikundi.",
    personal_opt_title: "Nia Binafsi (Kwenye Altare Yangu)",
    personal_opt_badge: "Bure",
    personal_opt_desc: "Inahifadhiwa kwenye kifaa chako pekee. Unaweza kualika wengine kusali kwa ajili ya kategoria yake bila kufichua maandishi yako.",
    circle_opt_title: "Mduara Uliofungwa wa Sala",
    circle_opt_badge: "Kifurushi $4.99 · Mlinzi",
    circle_opt_desc: "Kiungo cha faragha chenye kihesabu cha moja kwa moja. Fungua kwa Kifurushi cha Kesha la Familia ($4.99 malipo ya mara moja, hadi washiriki 25) au uanachama wa Mlinzi wa Familia (ufikiaji wa bure umefunguliwa katika Dirisha la Msingi).",
    back_btn: "← Rudi",
    personal_form_title: "Nia Binafsi kwenye Altare Yangu",
    personal_form_subtitle: "Imehifadhiwa kwenye kifaa chako pekee kwa faragha kamili.",
    category_label: "Kategoria ya Kiliturujia",
    reason_label: "Sababu au Ombi",
    personal_placeholder: "Andika kwa ufupi unamtolea nani au nini sala hii...",
    save_to_altar_btn: "Hifadhi kwenye Altare Yangu",
    circle_form_title: "Mduara Mpya Uliofungwa",
    circle_form_desc: "Kiungo cha faragha cha sala ya kikundi chenye kihesabu cha moja kwa moja kitaundwa.",
    circle_title_label: "Kichwa cha Mduara (Mf. Kwa afya ya Bibi Maria)",
    circle_title_placeholder: "Kichwa kifupi na wazi",
    circle_desc_label: "Ujumbe wa Kusindikiza (Hiari)",
    circle_desc_placeholder: "Maneno ya faraja au kusudi la dua kwa washiriki...",
    circle_opening: "Inafungua Mduara...",
    circle_create_btn: "Unda na Shiriki Mduara",
    communion_custody: "Ushirika na Ulinzi",
    custodians_notice_p1: "Unaweza kufungua Mduara Uliofungwa wa Sala kwa Kifurushi cha Kesha la Familia ($4.99 malipo ya mara moja, hadi washiriki 25) au uanachama wa Mlinzi wa Familia ili kusaidia altare za maeneo ya dharura. Katika Dirisha la Msingi, ufikiaji wa bure uko wazi.",
    open_circle_free_btn: "Fungua Mduara Uliofungwa (Ufikiaji wa Msingi)",
    enter_key_btn: "Weka Ufunguo wa Mlinzi",
    continue_personal_btn: "Endelea na Nia Binafsi kwenye kifaa changu",
    commitment_title: "Ungependa kutoa sala yako kwa njia gani kwa ajili ya nia hii mbele za Bwana?",
    commit_candle_title: "Washa Mshumaa kwenye Altare Yangu",
    commit_candle_desc: "Taa ya nadhiri inayowaka kwenye kifaa chako",
    commit_rosary_title: "Sali Rozari Takatifu",
    commit_rosary_desc: "Sindikiza kwa sala ya mafumbo",
    commit_novena_title: "Anza Novena (Siku 9)",
    commit_novena_desc: "Ahadi ya sala ya kudumu ya siku 9",
  },
  hr: {
    fraternal_intention: "Bratska Nakana",
    prayer_intention: "Molitvena Nakana",
    choose_badge: "Nova Molba pred Oltarom",
    choose_type_title: "Odaberite Vrstu Nakane",
    choose_type_desc: "Možete pohraniti svoju nakanu na osobnom oltaru ili otvoriti zatvoreni krug s grupnim brojačem.",
    personal_opt_title: "Osobna Nakana (Na mojem Oltaru)",
    personal_opt_badge: "Besplatno",
    personal_opt_desc: "Sprema se isključivo na vašem uređaju. Možete pozvati na molitvu za kategoriju bez otkrivanja teksta.",
    circle_opt_title: "Zatvoreni Molitveni Krug",
    circle_opt_badge: "Paket $4,99 · Čuvar",
    circle_opt_desc: "Privatna poveznica s brojačem uživo. Otvorite putem Paketa Obiteljskog Bdijenja ($4,99 jednokratno, do 25 sudionika) ili članstva Obiteljskog Čuvara (otvoreno u Temeljnom Razdoblju).",
    back_btn: "← Natrag",
    personal_form_title: "Osobna Nakana na mojem Oltaru",
    personal_form_subtitle: "Spremljeno isključivo na vašem uređaju uz potpunu privatnost.",
    category_label: "Liturgijska Kategorija",
    reason_label: "Razlog ili Molba",
    personal_placeholder: "Napišite kratko za koga ili što prikazujete ovu molitvu...",
    save_to_altar_btn: "Spremi na moj Oltar",
    circle_form_title: "Novi Zatvoreni Krug",
    circle_form_desc: "Stvorit će se privatna poveznica za grupnu molitvu s brojačem uživo.",
    circle_title_label: "Naslov Kruga (npr. Za zdravlje bake Marije)",
    circle_title_placeholder: "Kratak i jasan naslov",
    circle_desc_label: "Popratna Poruka (Neobavezno)",
    circle_desc_placeholder: "Riječi utjehe ili razlog prošnje za sudionike...",
    circle_opening: "Otvaranje Kruga...",
    circle_create_btn: "Stvori i Podijeli Krug",
    communion_custody: "Zajedništvo i Čuvanje",
    custodians_notice_p1: "Zatvoreni Molitveni Krug s praćenjem uživo možete otvoriti putem Paketa Obiteljskog Bdijenja ($4,99 jednokratno, do 25 sudionika) ili članstva Obiteljskog Čuvara, čime podupirete oltare u kriznim područjima. Tijekom Temeljnog Razdoblja besplatan pristup ostaje otvoren.",
    open_circle_free_btn: "Otvori Zatvoreni Krug (Temeljni Pristup)",
    enter_key_btn: "Unesi Ključ Čuvara",
    continue_personal_btn: "Nastavi s Osobnom Nakanom na mojem uređaju",
    commitment_title: "Na koji način želite prikazati svoju molitvu za ovu nakanu pred Gospodinom?",
    commit_candle_title: "Upali Svijeću na mojem Oltaru",
    commit_candle_desc: "Zavjetna svjetiljka upaljena na vašem uređaju",
    commit_rosary_title: "Moli Svetu Krunicu",
    commit_rosary_desc: "Pratiti molitvom otajstava",
    commit_novena_title: "Započni Devetnicu (9 Dana)",
    commit_novena_desc: "9-dnevna predanost ustrajnoj molitvi",
  },
  ht: {
    fraternal_intention: "Entansyon Fratènèl",
    prayer_intention: "Entansyon Lapriyè",
    choose_badge: "Nouvo Demann devan Lotèl la",
    choose_type_title: "Chwazi Kalite Entansyon an",
    choose_type_desc: "Ou ka kenbe entansyon w sou lotèl pèsonèl ou oswa louvri yon sèk fèmen ak kontè gwoup.",
    personal_opt_title: "Entansyon Pèsonèl (Sou Lotèl Mwen)",
    personal_opt_badge: "Gratis",
    personal_opt_desc: "Anrejistre sèlman sou aparèy ou a. Ou ka envite moun priye pou kategori li san devwale tèks ou a.",
    circle_opt_title: "Sèk Lapriyè Fèmen",
    circle_opt_badge: "Twous $4,99 · Gadyen",
    circle_opt_desc: "Lyen prive ak kontè an dirèk. Louvri l ak Twous Veye Familyal ($4,99 yon sèl peman, jiska 25 patisipan) oswa manm Gadyen Familyal (aksè gratis ouvri nan Fenèt Fondasyon an).",
    back_btn: "← Retounen",
    personal_form_title: "Entansyon Pèsonèl sou Lotèl Mwen",
    personal_form_subtitle: "Anrejistre sèlman sou aparèy ou a ak konfidansyalite total.",
    category_label: "Kategori Litijik",
    reason_label: "Motif oswa Demann",
    personal_placeholder: "Ekri tou kout pou ki moun oswa pou ki sa w ap ofri priyè sa a...",
    save_to_altar_btn: "Anrejistre sou Lotèl Mwen",
    circle_form_title: "Nouvo Sèk Fèmen",
    circle_form_desc: "Yon lyen prive lapriyè an gwoup ak kontè an dirèk pral kreye.",
    circle_title_label: "Tit Sèk la (Egz. Pou sante grann Mari)",
    circle_title_placeholder: "Tit kout e klè",
    circle_desc_label: "Mesaj Akonpayman (Opsyonèl)",
    circle_desc_placeholder: "Pawòl konsolasyon oswa motif lapriyè pou patisipan yo...",
    circle_opening: "Ap Louvri Sèk la...",
    circle_create_btn: "Kreye epi Pataje Sèk la",
    communion_custody: "Kominyon & Gadyen",
    custodians_notice_p1: "Ou ka louvri yon Sèk Lapriyè Fèmen ak kontè an dirèk swa ak Twous Veye Familyal ($4,99 yon sèl peman, jiska 25 patisipan) oswa ak manm Gadyen Familyal pou soutni lotèl nan zòn ijans. Pandan Fenèt Fondasyon an, aksè gratis la rete ouvri.",
    open_circle_free_btn: "Louvri Sèk Fèmen (Aksè Fondasyon)",
    enter_key_btn: "Antre Kle Gadyen an",
    continue_personal_btn: "Kontinye ak yon Entansyon Pèsonèl sou aparèy mwen",
    commitment_title: "Nan ki fason ou vle ofri lapriyè w pou entansyon sa a devan Seyè a?",
    commit_candle_title: "Limen Balèn sou Lotèl Mwen",
    commit_candle_desc: "Lanp votif ki limen sou aparèy ou a",
    commit_rosary_title: "Priye Sen Wozè",
    commit_rosary_desc: "Akonpaye ak priyè mistè yo",
    commit_novena_title: "Kòmanse Novèn (9 Jou)",
    commit_novena_desc: "Angajman lapriyè konstan pandan 9 jou",
  },
  la: {
    fraternal_intention: "Intentio Fraterna",
    prayer_intention: "Intentio Orationis",
    choose_badge: "Nova Petitio ante Altare",
    choose_type_title: "Elige Genus Intentionis",
    choose_type_desc: "Intentionem tuam in altari personali custodire vel circulum clausum cum numeratore coetus aperire potes.",
    personal_opt_title: "Intentio Personalis (In Altari Meo)",
    personal_opt_badge: "Gratuitum",
    personal_opt_desc: "In solo instrumento tuo servatur. Alios ad orandum pro categoria invitare potes sine textu tuo revelando.",
    circle_opt_title: "Circulus Clausus Orationis",
    circle_opt_badge: "Fasciculus $4,99 · Custos",
    circle_opt_desc: "Nexus privatus cum numeratore vivo. Aperiri potest Fasciculo Vigiliae Familiaris ($4,99 semel solutum, usque ad 25 participes) vel sodalitate Custodis Familiaris (aditus in Tempore Fundationis patet).",
    back_btn: "← Redi",
    personal_form_title: "Intentio Personalis in Altari Meo",
    personal_form_subtitle: "In solo instrumento tuo cum summa secreti tutela servata.",
    category_label: "Categoria Liturgica",
    reason_label: "Causa vel Petitio",
    personal_placeholder: "Breviter scribe pro quo vel qua re hanc orationem offers...",
    save_to_altar_btn: "Serva in Altari Meo",
    circle_form_title: "Novus Circulus Clausus",
    circle_form_desc: "Nexus privatus orationis coetus cum numeratore vivo creabitur.",
    circle_title_label: "Titulus Circuli (Ex. Pro valetudine aviae Mariae)",
    circle_title_placeholder: "Titulus brevis et clarus",
    circle_desc_label: "Nuntius Comitatus (Ad libitum)",
    circle_desc_placeholder: "Verba solacii vel ratio supplicationis pro participibus...",
    circle_opening: "Circulus Aperitur...",
    circle_create_btn: "Crea et Communica Circulum",
    communion_custody: "Communio & Custodia",
    custodians_notice_p1: "Circulum Clausum Orationis cum numeratore vivo aperire potes vel Fasciculo Vigiliae Familiaris ($4,99 semel solutum, usque ad 25 participes) vel sodalitate Custodis Familiaris, quae altaria in locis discriminis sustinent. Tempore Fundationis aditus gratuitus patet.",
    open_circle_free_btn: "Aperi Circulum Clausum (Aditus Fundationis)",
    enter_key_btn: "Insere Clavem Custodis",
    continue_personal_btn: "Perge cum Intentione Personali in instrumento meo",
    commitment_title: "Quomodo vis orationem tuam pro hac intentione coram Domino offerre?",
    commit_candle_title: "Accende Cereum in Altari Meo",
    commit_candle_desc: "Lucerna votiva in instrumento tuo ardens",
    commit_rosary_title: "Ora Sanctum Rosarium",
    commit_rosary_desc: "Oratione mysteriorum comitari",
    commit_novena_title: "Incipe Novenam (9 Dies)",
    commit_novena_desc: "Promissum orationis constantis per 9 dies",
  },
};

function getViralBannerDescription(locale: string, catName: string) {
  switch (locale) {
    case 'en':
      return (
        <>
          A brother in faith has lit a candle on LumenPax for an intention of{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> and invites you to join in prayer before the altar.
        </>
      );
    case 'pt':
      return (
        <>
          Um irmão na fé acendeu uma vela no LumenPax por uma intenção de{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> e convida você a se unir em oração diante do altar.
        </>
      );
    case 'it':
      return (
        <>
          Un fratello nella fede ha acceso un cero su LumenPax per un&apos;intenzione di{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> e ti invita a unirti in preghiera davanti all&apos;altare.
        </>
      );
    case 'fr':
      return (
        <>
          Un frère dans la foi a allumé un cierge sur LumenPax pour une intention de{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> et vous invite à vous unir dans la prière devant l&apos;autel.
        </>
      );
    case 'pl':
      return (
        <>
          Brat w wierze zapalił świecę na LumenPax w intencji:{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> i zaprasza Cię do zjednoczenia się w modlitwie przed ołtarzem.
        </>
      );
    case 'de':
      return (
        <>
          Ein Glaubensbruder hat auf LumenPax eine Kerze für das Anliegen «
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong>» entzündet und lädt dich ein, dich im Gebet vor dem Altar anzuschließen.
        </>
      );
    case 'tl':
      return (
        <>
          Isang kapatid sa pananampalataya ang nagsindi ng kandila sa LumenPax para sa intensiyong{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> at inaanyayahan kang makiisa sa panalangin sa harap ng dambana.
        </>
      );
    case 'ko':
      return (
        <>
          신앙의 형제자매가 LumenPax에서{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> 지향으로 초를 켜고 제단 앞에서 함께 기도하기를 청합니다.
        </>
      );
    case 'vi':
      return (
        <>
          Một người anh chị em trong đức tin đã thắp nến trên LumenPax cho ý chỉ{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> và mời bạn cùng hiệp lời cầu nguyện trước bàn thờ.
        </>
      );
    case 'ml':
      return (
        <>
          വിശ്വാസത്തിലുള്ള ഒരു സഹോദരൻ LumenPax-ൽ{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> എന്ന നിയോഗത്തിനായി മെഴുകുതിരി തെളിയിക്കുകയും അൾത്താരയ്ക്ക് മുന്നിൽ പ്രാർത്ഥനയിൽ പങ്കുചേരാൻ നിങ്ങളെ ക്ഷണിക്കുകയും ചെയ്യുന്നു.
        </>
      );
    case 'id':
      return (
        <>
          Seorang saudara seiman telah menyalakan lilin di LumenPax untuk intensi{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> dan mengundang Anda bergabung dalam doa di hadapan altar.
        </>
      );
    case 'sw':
      return (
        <>
          Ndugu katika imani amewasha mshumaa kwenye LumenPax kwa nia ya{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> na anakualika kuungana katika sala mbele ya altare.
        </>
      );
    case 'hr':
      return (
        <>
          Brat u vjeri upalio je svijeću na LumenPaxu za nakanu{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> i poziva vas da se pridružite u molitvi pred oltarom.
        </>
      );
    case 'ht':
      return (
        <>
          Yon frè nan lafwa limen yon balèn sou LumenPax pou yon entansyon{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> epi li envite w rantre nan lapriyè devan lotèl la.
        </>
      );
    case 'la':
      return (
        <>
          Frater in fide cereum in LumenPax accendit pro intentione{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> et te invitat ut in oratione ante altare coniungaris.
        </>
      );
    default:
      return (
        <>
          Un hermano en la fe ha encendido un cirio en LumenPax por una intención de{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> y te invita a unirte en oración ante el altar.
        </>
      );
  }
}

const SEARCH_PLACEHOLDER: Record<string, string> = {
  es: "Buscar causas de oración...",
  en: "Search prayer causes...",
  pt: "Pesquisar causas de oração...",
  it: "Cerca cause di preghiera...",
  fr: "Rechercher des causes de prière...",
  pl: "Szukaj intencji modlitewnych...",
  de: "Gebetsanliegen suchen...",
  tl: "Maghanap ng mga layunin...",
  ko: "기도 지향 검색...",
  vi: "Tìm kiếm ý cầu nguyện...",
  ml: "പ്രാർത്ഥനാ നിയോഗങ്ങൾ തിരയുക...",
  id: "Cari ujud doa...",
  sw: "Tafuta nia za sala...",
  hr: "Pretraži molitvene nakane...",
  ht: "Chèche kòz lapriyè...",
  la: "Quaerere causas orationis...",
};

const ALL_CATEGORIES_LABEL: Record<string, string> = {
  es: "Todas",
  en: "All",
  pt: "Todas",
  it: "Tutte",
  fr: "Toutes",
  pl: "Wszystkie",
  de: "Alle",
  tl: "Lahat",
  ko: "전체",
  vi: "Tất cả",
  ml: "എല്ലാം",
  id: "Semua",
  sw: "Zote",
  hr: "Sve",
  ht: "Tout",
  la: "Omnes",
};

const CLEAR_SEARCH_LABEL: Record<string, string> = {
  es: "Limpiar búsqueda",
  en: "Clear search",
  pt: "Limpar pesquisa",
  it: "Cancella ricerca",
  fr: "Effacer la recherche",
  pl: "Wyczyść wyszukiwanie",
  de: "Suche löschen",
  tl: "Linisin ang paghahanap",
  ko: "검색 지우기",
  vi: "Xóa tìm kiếm",
  ml: "തിരച്ചിൽ മായ്ക്കുക",
  id: "Hapus pencarian",
  sw: "Futa utafutaji",
  hr: "Očisti pretragu",
  ht: "Efase rechèch la",
  la: "Dele quaestionem",
};

const CAUSES_SEARCH_SINGULAR: Record<string, string> = {
  es: "causa",
  en: "cause",
  pt: "causa",
  it: "causa",
  fr: "cause",
  pl: "sprawa",
  de: "Anliegen",
  tl: "dahilan",
  ko: "지향",
  vi: "ý nguyện",
  ml: "നിയോഗം",
  id: "ujuda",
  sw: "nia",
  hr: "nakana",
  ht: "kòz",
  la: "causa",
};

const CAUSES_SEARCH_PLURAL: Record<string, string> = {
  es: "causas",
  en: "causes",
  pt: "causas",
  it: "cause",
  fr: "causes",
  pl: "sprawy",
  de: "Anliegen",
  tl: "mga layunin",
  ko: "지향",
  vi: "ý nguyện",
  ml: "നിയോഗങ്ങൾ",
  id: "ujud-ujud",
  sw: "nia",
  hr: "nakane",
  ht: "kòz yo",
  la: "causae",
};

const NO_CAUSES_FOUND_MSG: Record<string, (q: string) => string> = {
  es: (q) => `No se encontraron causas para "${q}".`,
  en: (q) => `No causes found for "${q}".`,
  pt: (q) => `Nenhuma causa encontrada para "${q}".`,
  it: (q) => `Nessuna causa trovata per "${q}".`,
  fr: (q) => `Aucune cause trouvée pour « ${q} ».`,
  pl: (q) => `Nie znaleziono spraw dla „${q}”.`,
  de: (q) => `Keine Gebetsanliegen für „${q}“ gefunden.`,
  tl: (q) => `Walang natagpuang layunin para sa "${q}".`,
  ko: (q) => `"${q}"에 대한 기도 지향을 찾을 수 없습니다.`,
  vi: (q) => `Không tìm thấy ý nguyện nào cho "${q}".`,
  ml: (q) => `"${q}" എന്നതിനായി നിയോഗങ്ങളൊന്നും കണ്ടെത്തിയില്ല.`,
  id: (q) => `Tidak ada ujud doa yang ditemukan untuk "${q}".`,
  sw: (q) => `Hakuna nia zilizopatikana kwa "${q}".`,
  hr: (q) => `Nisu pronađene nakane za "${q}".`,
  ht: (q) => `Pa gen kòz ki jwenn pou "${q}".`,
  la: (q) => `Nullae causae pro "${q}" inventae sunt.`,
};

const OFFICIAL_GLOBAL_CAUSES_I18N: Record<string, Record<string, { title: string; description: string }>> = {
  church: {
    es: {
      title: 'Por la Iglesia, los sacerdotes y obispos',
      description: 'Oremos por la Santa Iglesia de Dios, por la fidelidad de sus sacerdotes y obispos y la santificación de todo el pueblo fiel en comunión con Pedro.',
    },
    en: {
      title: 'For the Church, priests, and bishops',
      description: "Let us pray for God's Holy Church, for the faithfulness of its priests and bishops, and the sanctification of all faithful people in communion with Peter.",
    },
    pt: {
      title: 'Pela Igreja, os sacerdotes e bispos',
      description: 'Oremos pela Santa Igreja de Deus, pela fidelidade dos seus sacerdotes e bispos e pela santificação de todo o povo fiel em comunhão com Pedro.',
    },
    it: {
      title: 'Per la Chiesa, i sacerdoti e i vescovi',
      description: 'Preghiamo per la Santa Chiesa di Dio, per la fedeltà dei suoi sacerdoti e vescovi e la santificazione di tutto il popolo fedele in comunione con Pietro.',
    },
    fr: {
      title: "Pour l'Église, les prêtres et les évêques",
      description: "Prions pour la Sainte Église de Dieu, pour la fidélité de ses prêtres et évêques et la sanctification de tout le peuple fidèle en communion avec Pierre.",
    },
    pl: {
      title: 'Za Kościół, kapłanów i biskupów',
      description: 'Módlmy się za Święty Kościół Boży, o wierność jego kapłanów i biskupów oraz uświęcenie całego ludu wiernego w komunii z Piotrem.',
    },
    de: {
      title: 'Für die Kirche, die Priester und Bischöfe',
      description: 'Beten wir für die heilige Kirche Gottes, für die Treue ihrer Priester und Bischöfe und für die Heiligung des ganzen gläubigen Volkes in Gemeinschaft mit Petrus.',
    },
    tl: {
      title: 'Para sa Simbahan, mga pari at obispo',
      description: 'Manalangin tayo para sa Banal na Simbahan ng Diyos, sa katapatan ng kanyang mga pari at obispo, at sa pagpapabanal ng buong sambayanang tapat kaisa ni Pedro.',
    },
    ko: {
      title: '교회와 사제, 주교단을 위하여',
      description: '하느님의 거룩한 교회와 사제, 주교들의 충실함, 그리고 베드로와 일치 안에서 모든 신자들의 성화를 위하여 기도합시다.',
    },
    vi: {
      title: 'Cầu cho Hội Thánh, các linh mục và giám mục',
      description: 'Chúng ta hãy cầu nguyện cho Hội Thánh Chúa, cho sự trung thành của các linh mục, giám mục và sự thánh hóa của toàn thể đoàn dân tín hữu hiệp thông cùng Thánh Phêrô.',
    },
    ml: {
      title: 'തിരുസഭയ്ക്കും വൈദികർക്കും മെത്രാന്മാർക്കും വേണ്ടി',
      description: 'ദൈവത്തിന്റെ പരിശുദ്ധ സഭയ്ക്കും വൈദികരുടെയും മെത്രാന്മാരുടെയും വിശ്വസ്തതയ്ക്കും പത്രോസിനോടുള്ള കൂട്ടായ്മയിൽ എല്ലാ വിശ്വാസികളുടെയും വിശുദ്ധീകരണത്തിനും വേണ്ടി പ്രാർത്ഥിക്കാം.',
    },
    id: {
      title: 'Bagi Gereja, para imam, dan uskup',
      description: 'Marilah berdoa bagi Gereja Allah yang kudus, kesetiaan para imam dan uskup, serta pengudusan seluruh umat beriman dalam persekutuan dengan Petrus.',
    },
    sw: {
      title: 'Kwa ajili ya Kanisa, mapadre na maaskofu',
      description: 'Tuombee Kanisa Takatifu la Mungu, uaminifu wa mapadre na maaskofu wake, na utakaso wa waamini wote katika umoja na Petro.',
    },
    hr: {
      title: 'Za Crkvu, svećenike i biskupe',
      description: 'Molimo za svetu Crkvu Božju, za vjernost njezinih svećenika i biskupa te za posvećenje cijeloga vjernoga puka u zajedništvu s Petrom.',
    },
    ht: {
      title: 'Pou Legliz la, prèt yo ak evèk yo',
      description: 'Ann lapriyè pou Legliz Sen Bondye a, pou fidelite prèt ak evèk li yo, epi pou sanktifikasyon tout pèp fidèl la nan kominyon ak Pyè.',
    },
    la: {
      title: 'Pro Ecclesia, sacerdotibus et episcopis',
      description: 'Oremus pro Sancta Ecclesia Dei, pro fidelitate sacerdotum et episcoporum eius, atque pro sanctificatione totius populi fidelis in communione cum Petro.',
    },
  },
  peace: {
    es: {
      title: 'Por la paz en las naciones en guerra y el consuelo de las víctimas',
      description: 'Suplicamos el cese del fuego, la reconciliación entre los pueblos heridos por el odio y el socorro para los refugiados y huérfanos.',
    },
    en: {
      title: 'For peace in nations at war and solace for victims',
      description: 'We pray for ceasefires, reconciliation among peoples wounded by hatred, and relief for refugees and orphans.',
    },
    pt: {
      title: 'Pela paz nas nações em guerra e o consolo das vítimas',
      description: 'Suplicamos pelo cessar-fogo, reconciliação entre os povos feridos pelo ódio e alívio para os refugiados e órfãos.',
    },
    it: {
      title: 'Per la pace nelle nazioni in guerra e il conforto delle vittime',
      description: "Supplichiamo per il cessate il fuoco, la riconciliazione tra i popoli feriti dall'odio e il soccorso ai rifugiati e agli orfani.",
    },
    fr: {
      title: 'Pour la paix dans les nations en guerre et le réconfort des victimes',
      description: 'Nous supplions pour le cessez-le-feu, la réconciliation entre les peuples blessés par la haine et le secours aux réfugiés et orphelins.',
    },
    pl: {
      title: 'O pokój w narodach ogarniętych wojną i pocieszenie dla ofiar',
      description: 'Błagamy o zawieszenie broni, pojednanie między narodami zranionymi nienawiścią oraz ratunek dla uchodźców i sierot.',
    },
    de: {
      title: 'Für den Frieden in kriegführenden Nationen und den Trost der Opfer',
      description: 'Wir flehen um Waffenstillstand, Versöhnung zwischen den vom Hass verwundeten Völkern und Hilfe für Flüchtlinge und Waisen.',
    },
    tl: {
      title: 'Para sa kapayapaan sa mga bansang may digmaan at kaaliwan ng mga biktima',
      description: 'Nagsusumamo tayo para sa pagtigil ng putukan, pagkakasundo ng mga bayang sinugatan ng poot, at saklolo para sa mga refugee at ulila.',
    },
    ko: {
      title: '전쟁 중인 나라들의 평화와 희생자들의 위로를 위하여',
      description: '휴전과 증오로 상처받은 민족들의 화해, 그리고 난민과 고아들을 향한 구원의 손길을 간절히 청합니다.',
    },
    vi: {
      title: 'Cầu cho hòa bình tại các quốc gia chiến tranh và an ủi các nạn nhân',
      description: 'Chúng con tha thiết nài xin lệnh ngừng bắn, sự hòa giải giữa các dân tộc bị tổn thương vì hận thù, và sự cứu trợ cho những người tị nạn cùng trẻ mồ côi.',
    },
    ml: {
      title: 'യുദ്ധക്കെടുതി അനുഭവിക്കുന്ന രാജ്യങ്ങളിലെ സമാധാനത്തിനും ഇരകളുടെ ആശ്വാസത്തിനും വേണ്ടി',
      description: 'വെടിനിർത്തലിനും വിദ്വേഷത്താൽ മുറിവേറ്റ ജനതകൾ തമ്മിലുള്ള അനുരഞ്ജനത്തിനും അഭയാർത്ഥികൾക്കും അനാഥർക്കുമുള്ള സഹായത്തിനും വേണ്ടി ഞങ്ങൾ പ്രാർത്ഥിക്കുന്നു.',
    },
    id: {
      title: 'Bagi perdamaian di bangsa-bangsa yang dilanda perang dan penghiburan bagi korban',
      description: 'Kami memohon gencatan senjata, rekonsiliasi antar bangsa yang terluka oleh kebencian, serta bantuan bagi para pengungsi dan anak yatim.',
    },
    sw: {
      title: 'Kwa ajili ya amani katika mataifa yenye vita na faraja kwa wahanga',
      description: 'Tunaomba kusitishwa kwa mapigano, upatanisho kati ya watu waliojeruhiwa na chuki, na misaada kwa wakimbizi na yatima.',
    },
    hr: {
      title: 'Za mir u narodima pogođenim ratom i utjehu žrtava',
      description: 'Usrdno molimo za prekid vatre, pomirenje među narodima ranjenim mržnjom i pomoć izbjeglicama i siročadi.',
    },
    ht: {
      title: 'Pou lapè nan peyi ki nan lagè ak konsolasyon pou viktim yo',
      description: 'Nou sipliye pou sispann tire, rekonsilyasyon ant pèp ki blese pa lahèn, ak sekou pou refijye ak òfelen yo.',
    },
    la: {
      title: 'Pro pace in nationibus bello vexatis et solacio victimarum',
      description: 'Supplicamus pro armistitio, reconciliatione inter populos odio vulneratos, et auxilio pro profugis atque orphanis.',
    },
  },
  humanitarian: {
    es: {
      title: 'Por los damnificados de catástrofes naturales y emergencias humanitarias',
      description: 'Por las familias que han perdido su hogar ante terremotos, inundaciones y sequías, para que encuentren auxilio solidario y esperanza.',
    },
    en: {
      title: 'For victims of natural disasters and humanitarian emergencies',
      description: 'For families who have lost their homes in earthquakes, floods, and droughts, that they may find solidarity and hope.',
    },
    pt: {
      title: 'Pelos desabrigados de desastres naturais e emergências humanitárias',
      description: 'Pelas famílias que perderam seus lares em terremotos, inundações e secas, para que encontrem auxílio solidário e esperança.',
    },
    it: {
      title: 'Per i colpiti da catastrofi naturali ed emergenze umanitarie',
      description: 'Per le famiglie che hanno perso la propria casa a causa di terremoti, alluvioni e siccità, affinché trovino soccorso solidale e speranza.',
    },
    fr: {
      title: 'Pour les sinistrés des catastrophes naturelles et urgences humanitaires',
      description: "Pour les familles ayant perdu leur foyer lors de séismes, inondations et sécheresses, afin qu'elles trouvent secours et espérance.",
    },
    pl: {
      title: 'Za poszkodowanych w katastrofach naturalnych i kryzysach humanitarnych',
      description: 'Za rodziny, które straciły dom w trzęsieniach ziemi, powodziach i suszach, aby odnalazły braterską pomoc i nadzieję.',
    },
    de: {
      title: 'Für die Opfer von Naturkatastrophen und humanitären Notlagen',
      description: 'Für die Familien, die durch Erdbeben, Überschwemmungen und Dürren ihre Heimat verloren haben, damit sie geschwisterliche Hilfe und Hoffnung finden.',
    },
    tl: {
      title: 'Para sa mga biktima ng likas na sakuna at kagipitang pantao',
      description: 'Para sa mga pamilyang nawalan ng tahanan sa lindol, baha, at tagtuyot, upang makatagpo sila ng mapagkalingang tulong at pag-asa.',
    },
    ko: {
      title: '자연재해 피해자와 인도주의적 위기에 처한 이들을 위하여',
      description: '지진, 홍수, 가뭄으로 삶의 터전을 잃은 가정들이 연대의 도움과 희망을 찾을 수 있도록 기도합니다.',
    },
    vi: {
      title: 'Cầu cho các nạn nhân thiên tai và những hoàn cảnh khẩn cấp nhân đạo',
      description: 'Cầu cho những gia đình bị mất nhà cửa vì động đất, lũ lụt và hạn hán, xin cho họ tìm được sự nâng đỡ đầy tình huynh đệ và niềm hy vọng.',
    },
    ml: {
      title: 'പ്രകൃതിദുരന്തങ്ങളാലും മാനുഷിക പ്രതിസന്ധികളാലും ദുരിതമനുഭവിക്കുന്നവർക്കായി',
      description: 'ഭൂകമ്പം, പ്രളയം, വരൾച്ച എന്നിവയാൽ ഭവനങ്ങൾ നഷ്ടപ്പെട്ട കുടുംബങ്ങൾക്ക് സാന്ത്വനവും പ്രതീക്ഷയും ലഭിക്കുന്നതിനായി പ്രാർത്ഥിക്കുന്നു.',
    },
    id: {
      title: 'Bagi korban bencana alam dan kedaruratan kemanusiaan',
      description: 'Bagi keluarga-keluarga yang kehilangan tempat tinggal akibat gempa bumi, banjir, dan kekeringan, agar menemukan pertolongan penuh solidaritas dan harapan.',
    },
    sw: {
      title: 'Kwa ajili ya wahanga wa majanga ya asili na dharura za kibinadamu',
      description: 'Kwa familia zilizopoteza makazi kwa matetemeko ya ardhi, mafuriko na ukame, ili zipate msaada wa mshikamano na matumaini.',
    },
    hr: {
      title: 'Za stradale u prirodnim katastrofama i humanitarnim krizama',
      description: 'Za obitelji koje su izgubile domove u potresima, poplavama i sušama, da pronađu bratsku pomoć i nadu.',
    },
    ht: {
      title: 'Pou viktim katastwòf natirèl ak ijans imanitè yo',
      description: 'Pou fanmi ki pèdi kay yo nan tranblemanntè, inondasyon ak sechrès, pou yo jwenn sekou ak espwa nan solidarite.',
    },
    la: {
      title: 'Pro calamitatibus naturalibus et necessitatibus humanitariis afflictis',
      description: 'Pro familiis quae domos suas terrae motibus, inundationibus et siccitate amiserunt, ut auxilium fraternale et spem inveniant.',
    },
  },
};

function getLocalizedOfficialCause(
  cause: { id?: string; category_key?: string; title: string; description: string; translations_json?: Record<string, unknown> | null },
  activeLocale: string
): { title: string; description: string } {
  const norm = (activeLocale || 'es').toLowerCase().slice(0, 2);

  // 1. Si translations_json tiene una traducción explícita para este locale
  if (cause.translations_json && typeof cause.translations_json === 'object') {
    const transObj = cause.translations_json as Record<string, unknown>;
    const localeTrans = transObj[norm] as { title?: string; description?: string } | undefined;
    if (localeTrans && typeof localeTrans === 'object' && localeTrans.title && localeTrans.description) {
      return { title: localeTrans.title, description: localeTrans.description };
    }
  }

  // 2. Identificar si es una causa canónica de la Santa Sede por id, categoría o palabras clave
  const id = cause.id || '';
  const cat = cause.category_key || '';
  const lowerTitle = (cause.title || '').toLowerCase();

  let causeKey: 'church' | 'peace' | 'humanitarian' | null = null;

  if (
    id === 'global-cause-church' ||
    cat === 'church_mission' ||
    lowerTitle.includes('iglesia') ||
    lowerTitle.includes('sacerdotes') ||
    lowerTitle.includes('priests') ||
    lowerTitle.includes('bishops')
  ) {
    causeKey = 'church';
  } else if (
    id === 'global-cause-peace' ||
    cat === 'world_peace_wisdom' ||
    lowerTitle.includes('paz en las naciones') ||
    lowerTitle.includes('peace in nations') ||
    lowerTitle.includes('paix dans les nations') ||
    lowerTitle.includes('pokój w narodach') ||
    lowerTitle.includes('frieden')
  ) {
    causeKey = 'peace';
  } else if (
    id === 'global-cause-humanitarian' ||
    lowerTitle.includes('damnificados') ||
    lowerTitle.includes('catástrofes') ||
    lowerTitle.includes('disasters') ||
    lowerTitle.includes('desastres') ||
    lowerTitle.includes('humanitarias') ||
    lowerTitle.includes('humanitarian')
  ) {
    causeKey = 'humanitarian';
  }

  if (causeKey) {
    const langEntry = OFFICIAL_GLOBAL_CAUSES_I18N[causeKey][norm] || OFFICIAL_GLOBAL_CAUSES_I18N[causeKey].es;
    if (langEntry) {
      return { title: langEntry.title, description: langEntry.description };
    }
  }

  return { title: cause.title, description: cause.description };
}

const CANONICAL_CATEGORIES = [
  'health',
  'family_peace',
  'work_needs',
  'departed',
  'thanksgiving',
  'vocations',
  'church_mission',
  'world_peace_wisdom',
  'special',
] as const;

interface DevotionalConflictStrings {
  candleConflictTitle: string;
  candleRemaining: string;
  candleCurrentLabel: string;
  candleNewLabel: string;
  candleKeepBtn: string;
  candleReplaceBtn: string;
  rosaryResumeBtn: string;
  rosaryNewBtn: string;
  novenaSetupTitle: string;
  novenaIntentionLabel: string;
  novenaSaintLabel: string;
  novenaModeLabel: string;
  novenaModePrayerOnly: string;
  novenaModePrayerOnlyDesc: string;
  novenaModeRosaryPlus: string;
  novenaModeRosaryPlusDesc: string;
  novenaStartBtn: string;
}

const DEVOTIONAL_CONFLICT_I18N: Record<string, DevotionalConflictStrings> = {
  es: {
    candleConflictTitle: 'Ya tienes un Cirio encendido en tu Altar',
    candleRemaining: '{days}d {hours}h restantes',
    candleCurrentLabel: 'Cirio actual',
    candleNewLabel: 'Nueva intención elegida',
    candleKeepBtn: 'Conservar Cirio Actual',
    candleReplaceBtn: 'Reemplazar con esta Intención',
    rosaryResumeBtn: 'Retomar Rosario Actual (Misterio {mystery})',
    rosaryNewBtn: 'Ofrecer Nuevo Rosario con esta Intención',
    novenaSetupTitle: 'Configurar Novena (9 Días)',
    novenaIntentionLabel: 'Intención de la Novena',
    novenaSaintLabel: 'Elige el Santo o Advocación',
    novenaModeLabel: 'Modalidad de Oración',
    novenaModePrayerOnly: 'Solo Oración de la Novena',
    novenaModePrayerOnlyDesc: 'Oración diaria del día 1 al 9',
    novenaModeRosaryPlus: 'Santo Rosario + Novena',
    novenaModeRosaryPlusDesc: 'Comenzar rezando el Santo Rosario y luego el Día 1',
    novenaStartBtn: 'Iniciar Novena (Día 1 de 9)',
  },
  en: {
    candleConflictTitle: 'You already have a lit Candle on your Altar',
    candleRemaining: '{days}d {hours}h remaining',
    candleCurrentLabel: 'Current candle',
    candleNewLabel: 'New intention chosen',
    candleKeepBtn: 'Keep Current Candle',
    candleReplaceBtn: 'Replace with this Intention',
    rosaryResumeBtn: 'Resume Current Rosary (Mystery {mystery})',
    rosaryNewBtn: 'Offer New Rosary for this Intention',
    novenaSetupTitle: 'Set Up Novena (9 Days)',
    novenaIntentionLabel: 'Novena Intention',
    novenaSaintLabel: 'Choose Saint or Marian Title',
    novenaModeLabel: 'Prayer Mode',
    novenaModePrayerOnly: 'Novena Prayer Only',
    novenaModePrayerOnlyDesc: 'Daily novena prayer from Day 1 to 9',
    novenaModeRosaryPlus: 'Holy Rosary + Novena',
    novenaModeRosaryPlusDesc: 'Begin by praying the Holy Rosary, then Day 1',
    novenaStartBtn: 'Start Novena (Day 1 of 9)',
  },
  pt: {
    candleConflictTitle: 'Você já tem uma Vela acesa em seu Altar',
    candleRemaining: '{days}d {hours}h restantes',
    candleCurrentLabel: 'Vela atual',
    candleNewLabel: 'Nova intenção escolhida',
    candleKeepBtn: 'Manter Vela Atual',
    candleReplaceBtn: 'Substituir por esta Intenção',
    rosaryResumeBtn: 'Retomar Rosário Atual (Mistério {mystery})',
    rosaryNewBtn: 'Oferecer Novo Rosário com esta Intenção',
    novenaSetupTitle: 'Configurar Novena (9 Dias)',
    novenaIntentionLabel: 'Intenção da Novena',
    novenaSaintLabel: 'Escolha o Santo ou Invocação',
    novenaModeLabel: 'Modalidade de Oração',
    novenaModePrayerOnly: 'Apenas Oração da Novena',
    novenaModePrayerOnlyDesc: 'Oração diária do dia 1 ao 9',
    novenaModeRosaryPlus: 'Santo Rosário + Novena',
    novenaModeRosaryPlusDesc: 'Começar rezando o Santo Rosário e depois o Dia 1',
    novenaStartBtn: 'Iniciar Novena (Dia 1 de 9)',
  },
  it: {
    candleConflictTitle: 'Hai già un Cero acceso sul tuo Altare',
    candleRemaining: '{days}g {hours}h rimanenti',
    candleCurrentLabel: 'Cero attuale',
    candleNewLabel: 'Nuova intenzione scelta',
    candleKeepBtn: 'Conserva Cero Attuale',
    candleReplaceBtn: 'Sostituisci con questa Intenzione',
    rosaryResumeBtn: 'Riprendi Rosario Attuale (Mistero {mystery})',
    rosaryNewBtn: 'Offri Nuovo Rosario per questa Intenzione',
    novenaSetupTitle: 'Configura Novena (9 Giorni)',
    novenaIntentionLabel: 'Intenzione della Novena',
    novenaSaintLabel: 'Scegli il Santo o Titolo Mariano',
    novenaModeLabel: 'Modalità di Preghiera',
    novenaModePrayerOnly: 'Solo Preghiera della Novena',
    novenaModePrayerOnlyDesc: 'Preghiera quotidiana dal giorno 1 al 9',
    novenaModeRosaryPlus: 'Santo Rosario + Novena',
    novenaModeRosaryPlusDesc: 'Inizia recitando il Santo Rosario e poi il Giorno 1',
    novenaStartBtn: 'Inizia Novena (Giorno 1 di 9)',
  },
  fr: {
    candleConflictTitle: 'Vous avez déjà un Cierge allumé sur votre Autel',
    candleRemaining: '{days}j {hours}h restantes',
    candleCurrentLabel: 'Cierge actuel',
    candleNewLabel: 'Nouvelle intention choisie',
    candleKeepBtn: 'Conserver le Cierge Actuel',
    candleReplaceBtn: 'Remplacer par cette Intention',
    rosaryResumeBtn: 'Reprendre le Rosaire Actuel (Mystère {mystery})',
    rosaryNewBtn: 'Offrir un Nouveau Rosaire pour cette Intention',
    novenaSetupTitle: 'Configurer la Neuvaine (9 Jours)',
    novenaIntentionLabel: 'Intention de la Neuvaine',
    novenaSaintLabel: 'Choisissez le Saint ou Titre Marial',
    novenaModeLabel: 'Mode de Prière',
    novenaModePrayerOnly: 'Prière de la Neuvaine Uniquement',
    novenaModePrayerOnlyDesc: 'Prière quotidienne du jour 1 au jour 9',
    novenaModeRosaryPlus: 'Saint Rosaire + Neuvaine',
    novenaModeRosaryPlusDesc: 'Commencer par le Saint Rosaire puis le Jour 1',
    novenaStartBtn: 'Commencer la Neuvaine (Jour 1 sur 9)',
  },
  pl: {
    candleConflictTitle: 'Masz już zapaloną Świecę na swoim Ołtarzu',
    candleRemaining: 'Pozostało {days}d {hours}h',
    candleCurrentLabel: 'Obecna świeca',
    candleNewLabel: 'Wybrana nowa intencja',
    candleKeepBtn: 'Zachowaj Obecną Świecę',
    candleReplaceBtn: 'Zastąp tą Intencją',
    rosaryResumeBtn: 'Wznów Obecny Różaniec (Tajemnica {mystery})',
    rosaryNewBtn: 'Ofiaruj Nowy Różaniec w tej Intencji',
    novenaSetupTitle: 'Skonfiguruj Nowennę (9 Dni)',
    novenaIntentionLabel: 'Intencja Nowenny',
    novenaSaintLabel: 'Wybierz Świętego lub Tytuł Maryjny',
    novenaModeLabel: 'Forma Modlitwy',
    novenaModePrayerOnly: 'Tylko Modlitwa Nowenny',
    novenaModePrayerOnlyDesc: 'Codzienna modlitwa od dnia 1 do 9',
    novenaModeRosaryPlus: 'Różaniec Święty + Nowenna',
    novenaModeRosaryPlusDesc: 'Rozpocznij od Różańca Świętego, a następnie Dzień 1',
    novenaStartBtn: 'Rozpocznij Nowennę (Dzień 1 z 9)',
  },
  de: {
    candleConflictTitle: 'Du hast bereits eine brennende Kerze auf deinem Altar',
    candleRemaining: 'Noch {days}T {hours}Std',
    candleCurrentLabel: 'Aktuelle Kerze',
    candleNewLabel: 'Neu gewähltes Anliegen',
    candleKeepBtn: 'Aktuelle Kerze behalten',
    candleReplaceBtn: 'Durch dieses Anliegen ersetzen',
    rosaryResumeBtn: 'Aktuellen Rosenkranz fortsetzen (Geheimnis {mystery})',
    rosaryNewBtn: 'Neuen Rosenkranz für dieses Anliegen aufopfern',
    novenaSetupTitle: 'Novene einrichten (9 Tage)',
    novenaIntentionLabel: 'Anliegen der Novene',
    novenaSaintLabel: 'Heiligen oder Marientitel wählen',
    novenaModeLabel: 'Gebetsweise',
    novenaModePrayerOnly: 'Nur Novenengebet',
    novenaModePrayerOnlyDesc: 'Tägliches Gebet von Tag 1 bis 9',
    novenaModeRosaryPlus: 'Heiliger Rosenkranz + Novene',
    novenaModeRosaryPlusDesc: 'Mit dem Heiligen Rosenkranz beginnen, danach Tag 1',
    novenaStartBtn: 'Novene beginnen (Tag 1 von 9)',
  },
  tl: {
    candleConflictTitle: 'Mayroon ka nang nakasinding Kandila sa iyong Dambana',
    candleRemaining: '{days}a {hours}o ang natitira',
    candleCurrentLabel: 'Kasalukuyang kandila',
    candleNewLabel: 'Bagong piniling intensiyon',
    candleKeepBtn: 'Panatilihin ang Kasalukuyang Kandila',
    candleReplaceBtn: 'Palitan ng Intensiyong Ito',
    rosaryResumeBtn: 'Ipagpatuloy ang Kasalukuyang Rosaryo (Misteryo {mystery})',
    rosaryNewBtn: 'Mag-alay ng Bagong Rosaryo para sa Intensiyong Ito',
    novenaSetupTitle: 'Ayusin ang Nobena (9 na Araw)',
    novenaIntentionLabel: 'Intensiyon ng Nobena',
    novenaSaintLabel: 'Piliin ang Santo o Titulo ni Maria',
    novenaModeLabel: 'Paraan ng Panalangin',
    novenaModePrayerOnly: 'Panalangin ng Nobena Lamang',
    novenaModePrayerOnlyDesc: 'Araw-araw na panalangin mula Araw 1 hanggang 9',
    novenaModeRosaryPlus: 'Banal na Rosaryo + Nobena',
    novenaModeRosaryPlusDesc: 'Magsimula sa pagdarasal ng Rosaryo at pagkatapos ay Araw 1',
    novenaStartBtn: 'Simulan ang Nobena (Araw 1 ng 9)',
  },
  ko: {
    candleConflictTitle: '제단에 이미 켜진 봉헌 초가 있습니다',
    candleRemaining: '{days}일 {hours}시간 남음',
    candleCurrentLabel: '현재 봉헌 초',
    candleNewLabel: '새로 선택한 기도 지향',
    candleKeepBtn: '현재 초 유지하기',
    candleReplaceBtn: '이 지향으로 교체하기',
    rosaryResumeBtn: '진행 중인 묵주기도 이어가기 (신비 {mystery})',
    rosaryNewBtn: '이 지향으로 새 묵주기도 봉헌하기',
    novenaSetupTitle: '9일 기도 설정 (9일)',
    novenaIntentionLabel: '9일 기도 지향',
    novenaSaintLabel: '성인 또는 성모 호칭 선택',
    novenaModeLabel: '기도 방식',
    novenaModePrayerOnly: '9일 기도만 바치기',
    novenaModePrayerOnlyDesc: '1일차부터 9일차까지 매일 기도',
    novenaModeRosaryPlus: '거룩한 묵주기도 + 9일 기도',
    novenaModeRosaryPlusDesc: '묵주기도로 시작하여 1일차 기도 이어가기',
    novenaStartBtn: '9일 기도 시작 (9일 중 1일차)',
  },
  vi: {
    candleConflictTitle: 'Bạn đã có một Ngọn Nến đang thắp trên Bàn Thờ',
    candleRemaining: 'Còn {days} ngày {hours} giờ',
    candleCurrentLabel: 'Ngọn nến hiện tại',
    candleNewLabel: 'Ý nguyện mới đã chọn',
    candleKeepBtn: 'Giữ Ngọn Nến Hiện Tại',
    candleReplaceBtn: 'Thay Bằng Ý Nguyện Này',
    rosaryResumeBtn: 'Tiếp Tục Chuỗi Mân Côi Hiện Tại (Mầu Nhiệm {mystery})',
    rosaryNewBtn: 'Dâng Chuỗi Mân Côi Mới Cho Ý Nguyện Này',
    novenaSetupTitle: 'Thiết Lập Tuần Cửu Nhật (9 Ngày)',
    novenaIntentionLabel: 'Ý Chỉ Tuần Cửu Nhật',
    novenaSaintLabel: 'Chọn Thánh hoặc Tước Hiệu Đức Mẹ',
    novenaModeLabel: 'Hình Thức Cầu Nguyện',
    novenaModePrayerOnly: 'Chỉ Kinh Tuần Cửu Nhật',
    novenaModePrayerOnlyDesc: 'Cầu nguyện hằng ngày từ Ngày 1 đến Ngày 9',
    novenaModeRosaryPlus: 'Kinh Mân Côi + Tuần Cửu Nhật',
    novenaModeRosaryPlusDesc: 'Bắt đầu bằng Kinh Mân Côi rồi đến Ngày 1',
    novenaStartBtn: 'Bắt Đầu Tuần Cửu Nhật (Ngày 1 / 9)',
  },
  ml: {
    candleConflictTitle: 'നിങ്ങളുടെ അൾത്താരയിൽ ഇതിനകം ഒരു മെഴുകുതിരി തെളിയിച്ചിട്ടുണ്ട്',
    candleRemaining: '{days}ദിവസം {hours}മണിക്കൂർ ബാക്കി',
    candleCurrentLabel: 'നിലവിലെ മെഴുകുതിരി',
    candleNewLabel: 'തിരഞ്ഞെടുത്ത പുതിയ നിയോഗം',
    candleKeepBtn: 'നിലവിലെ മെഴുകുതിരി നിലനിർത്തുക',
    candleReplaceBtn: 'ഈ നിയോഗം കൊണ്ട് മാറ്റുക',
    rosaryResumeBtn: 'നിലവിലെ ജപമാല തുടരുക (രഹസ്യം {mystery})',
    rosaryNewBtn: 'ഈ നിയോഗത്തിനായി പുതിയ ജപമാല സമർപ്പിക്കുക',
    novenaSetupTitle: 'നൊവേന ക്രമീകരിക്കുക (9 ദിവസം)',
    novenaIntentionLabel: 'നൊവേന നിയോഗം',
    novenaSaintLabel: 'വിശുദ്ധനെയോ മാതാവിന്റെ നാമമോ തിരഞ്ഞെടുക്കുക',
    novenaModeLabel: 'പ്രാർത്ഥനാ രീതി',
    novenaModePrayerOnly: 'നൊവേന പ്രാർത്ഥന മാത്രം',
    novenaModePrayerOnlyDesc: 'ഒന്നാം ദിവസം മുതൽ 9 വരെ ദൈനംദിന പ്രാർത്ഥന',
    novenaModeRosaryPlus: 'പരിശുദ്ധ ജപമാല + നൊവേന',
    novenaModeRosaryPlusDesc: 'ജപമാലയോടെ ആരംഭിച്ച് ഒന്നാം ദിവസത്തിലേക്ക്',
    novenaStartBtn: 'നൊവേന ആരംഭിക്കുക (ദിവസം 1 / 9)',
  },
  id: {
    candleConflictTitle: 'Anda sudah memiliki Lilin yang menyala di Altar',
    candleRemaining: 'Tersisa {days}h {hours}j',
    candleCurrentLabel: 'Lilin saat ini',
    candleNewLabel: 'Intensi baru yang dipilih',
    candleKeepBtn: 'Pertahankan Lilin Saat Ini',
    candleReplaceBtn: 'Ganti dengan Intensi Ini',
    rosaryResumeBtn: 'Lanjutkan Rosario Saat Ini (Peristiwa {mystery})',
    rosaryNewBtn: 'Persembahkan Rosario Baru untuk Intensi Ini',
    novenaSetupTitle: 'Atur Novena (9 Hari)',
    novenaIntentionLabel: 'Intensi Novena',
    novenaSaintLabel: 'Pilih Santo atau Gelar Maria',
    novenaModeLabel: 'Cara Doa',
    novenaModePrayerOnly: 'Hanya Doa Novena',
    novenaModePrayerOnlyDesc: 'Doa harian dari Hari 1 sampai 9',
    novenaModeRosaryPlus: 'Rosario Suci + Novena',
    novenaModeRosaryPlusDesc: 'Awali dengan Rosario Suci lalu Hari 1',
    novenaStartBtn: 'Mulai Novena (Hari 1 dari 9)',
  },
  sw: {
    candleConflictTitle: 'Tayari una Mshumaa uliowashwa kwenye Altare yako',
    candleRemaining: 'Siku {days} saa {hours} zimebaki',
    candleCurrentLabel: 'Mshumaa wa sasa',
    candleNewLabel: 'Nia mpya iliyochaguliwa',
    candleKeepBtn: 'Hifadhi Mshumaa wa Sasa',
    candleReplaceBtn: 'Badilisha na Nia Hii',
    rosaryResumeBtn: 'Endelea na Rozari ya Sasa (Fumbo {mystery})',
    rosaryNewBtn: 'Toa Rozari Mpya kwa Nia Hii',
    novenaSetupTitle: 'Sanidi Novena (Siku 9)',
    novenaIntentionLabel: 'Nia ya Novena',
    novenaSaintLabel: 'Chagua Mtakatifu au Jina la Maria',
    novenaModeLabel: 'Namna ya Sala',
    novenaModePrayerOnly: 'Sala ya Novena Pekee',
    novenaModePrayerOnlyDesc: 'Sala ya kila siku kuanzia Siku ya 1 hadi 9',
    novenaModeRosaryPlus: 'Rozari Takatifu + Novena',
    novenaModeRosaryPlusDesc: 'Anza kwa kusali Rozari Takatifu kisha Siku ya 1',
    novenaStartBtn: 'Anza Novena (Siku 1 kati ya 9)',
  },
  hr: {
    candleConflictTitle: 'Već imate upaljenu Svijeću na svom Oltaru',
    candleRemaining: 'Preostalo {days}d {hours}h',
    candleCurrentLabel: 'Trenutačna svijeća',
    candleNewLabel: 'Nova odabrana nakana',
    candleKeepBtn: 'Zadrži Trenutačnu Svijeću',
    candleReplaceBtn: 'Zamijeni ovom Nakanom',
    rosaryResumeBtn: 'Nastavi Trenutačnu Krunicu (Otajstvo {mystery})',
    rosaryNewBtn: 'Prikaži Novu Krunicu za ovu Nakanu',
    novenaSetupTitle: 'Postavi Devetnicu (9 Dana)',
    novenaIntentionLabel: 'Nakana Devetnice',
    novenaSaintLabel: 'Odaberite Sveca ili Marijanski Naslov',
    novenaModeLabel: 'Način Molitve',
    novenaModePrayerOnly: 'Samo Molitva Devetnice',
    novenaModePrayerOnlyDesc: 'Svakodnevna molitva od 1. do 9. dana',
    novenaModeRosaryPlus: 'Sveta Krunica + Devetnica',
    novenaModeRosaryPlusDesc: 'Započni Svetom Krunicom, zatim 1. dan',
    novenaStartBtn: 'Započni Devetnicu (1. od 9 dana)',
  },
  ht: {
    candleConflictTitle: 'Ou deja gen yon Balèn limen sou Lotèl ou a',
    candleRemaining: '{days}j {hours}è ki rete',
    candleCurrentLabel: 'Balèn aktyèl la',
    candleNewLabel: 'Nouvo entansyon chwazi a',
    candleKeepBtn: 'Kenbe Balèn Aktyèl la',
    candleReplaceBtn: 'Ranplase ak Entansyon sa a',
    rosaryResumeBtn: 'Kontinye Wozè Aktyèl la (Mistè {mystery})',
    rosaryNewBtn: 'Ofri yon Nouvo Wozè pou Entansyon sa a',
    novenaSetupTitle: 'Konfigire Novèn (9 Jou)',
    novenaIntentionLabel: 'Entansyon Novèn nan',
    novenaSaintLabel: 'Chwazi Sen oswa Tit Mari a',
    novenaModeLabel: 'Fason pou Priye',
    novenaModePrayerOnly: 'Priyè Novèn Sèlman',
    novenaModePrayerOnlyDesc: 'Priyè chak jou soti nan Jou 1 rive 9',
    novenaModeRosaryPlus: 'Sen Wozè + Novèn',
    novenaModeRosaryPlusDesc: 'Kòmanse ak Sen Wozè a epi Jou 1',
    novenaStartBtn: 'Kòmanse Novèn (Jou 1 sou 9)',
  },
  la: {
    candleConflictTitle: 'Iam habes Cereum accensum in Altari tuo',
    candleRemaining: '{days}d {hours}h supersunt',
    candleCurrentLabel: 'Cereus praesens',
    candleNewLabel: 'Nova intentio electa',
    candleKeepBtn: 'Serva Cereum Praesentem',
    candleReplaceBtn: 'Substitue hac Intentione',
    rosaryResumeBtn: 'Perge Rosarium Praesens (Mysterium {mystery})',
    rosaryNewBtn: 'Offer Novum Rosarium pro hac Intentione',
    novenaSetupTitle: 'Novena Ordinanda (9 Dies)',
    novenaIntentionLabel: 'Intentio Novenae',
    novenaSaintLabel: 'Elige Sanctum vel Titulum Marianum',
    novenaModeLabel: 'Modus Orationis',
    novenaModePrayerOnly: 'Oratio Novenae Tantum',
    novenaModePrayerOnlyDesc: 'Oratio quotidiana a die I ad IX',
    novenaModeRosaryPlus: 'Sanctum Rosarium + Novena',
    novenaModeRosaryPlusDesc: 'Incipe a Sancto Rosario et deinde Dies I',
    novenaStartBtn: 'Incipe Novenam (Dies I ex IX)',
  },
};

type NewModalStep = 'choose' | 'personal_form' | 'circle_form' | 'non_custodian_notice';
const VALID_NEW_MODAL_STEPS: readonly NewModalStep[] = [
  'choose',
  'personal_form',
  'circle_form',
  'non_custodian_notice',
];

export default function IntercesionClient({
  locale,
  dict,
  initialGlobalCauses,
  viralCat,
  viralId,
  initialCreateCircle,
  initialCircleTitle,
}: IntercesionClientProps) {
  const router = useRouter();
  const {
    activeCandle,
    activeRosary,
    activeNovena,
    startCandle,
    startRosary,
    startNovena,
    abandonNovena,
  } = useDevotionalState();
  const commDict = dict?.Community || {};
  const altarDict = dict?.Altar || {};
  const accessibilityDict = dict?.Accessibility || {};
  const locFallback = INTERCESSION_FALLBACKS[locale] || INTERCESSION_FALLBACKS.es;
  const conflictTxt = DEVOTIONAL_CONFLICT_I18N[locale] || DEVOTIONAL_CONFLICT_I18N.es;
  const t = useCallback(
    (key: string, dictVal?: string) => {
      const fallbackText =
        locFallback[key] ||
        INTERCESSION_FALLBACKS.en[key] ||
        key.replace(/_/g, ' ');
      return resolveDictionaryText(
        dictVal !== undefined ? { [key]: dictVal } : undefined,
        key,
        fallbackText,
        locale
      );
    },
    [locFallback, locale]
  );
  const ui = INTERCESSION_UI_STRINGS[locale] || INTERCESSION_UI_STRINGS.es;

  // Tab activo: 'global' (Causas del Mundo) o 'personal' (Mis Intenciones & Círculos)
  const [activeTab, setActiveTab] = useState<'global' | 'personal'>('global');

  // Causas Globales y Búsqueda
  const [globalCauses, setGlobalCauses] = useState<GlobalCauseItem[]>(initialGlobalCauses);
  const [reportsMap, setReportsMap] = useState<Record<string, number>>({});
  const [intercessionSearch, setIntercessionSearch] = useState("");
  const [intercessionCategory, setIntercessionCategory] = useState("all");

  const filteredGlobalCauses = useMemo(() => {
    let list = globalCauses.filter((cause) => Math.max(cause.reports_count || 0, reportsMap[cause.id] || 0) < 3);
    if (intercessionCategory !== 'all') {
      list = list.filter((cause) => cause.category_key === intercessionCategory);
    }
    const q = intercessionSearch.trim().toLowerCase();
    if (q) {
      list = list.filter((cause) => {
        const localized = getLocalizedOfficialCause(cause, locale);
        const title = (cause.title || '').toLowerCase();
        const desc = (cause.description || '').toLowerCase();
        const locTitle = (localized.title || '').toLowerCase();
        const locDesc = (localized.description || '').toLowerCase();
        return title.includes(q) || desc.includes(q) || locTitle.includes(q) || locDesc.includes(q);
      });
    }
    return list;
  }, [globalCauses, reportsMap, intercessionCategory, intercessionSearch, locale]);

  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    globalCauses.forEach((c) => {
      if (c.category_key) cats.add(c.category_key);
    });
    return Array.from(cats);
  }, [globalCauses]);

  // Intenciones personales leídas 100% desde localStorage
  const [personalIntentions, setPersonalIntentions] = useState<LocalPersonalIntention[]>([]);

  // Círculos cerrados a los que pertenece el usuario (UUIDs en localStorage)
  const [joinedCircleIds, setJoinedCircleIds] = useState<string[]>([]);
  const [joinedCircles, setJoinedCircles] = useState<ClosedCircleItem[]>([]);
  const [createdCircleIds, setCreatedCircleIds] = useState<string[]>([]);
  const [grantedCircleIds, setGrantedCircleIds] = useState<string[]>([]);

  // Estatus de Custodio (Abierto gratuitamente en la Edición Fundacional hasta diciembre)
  const [isCustodio, setIsCustodio] = useState(true);
  const [localUserName, setLocalUserName] = useState<string>('');

  // Estados de modales
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newModalStep, setNewModalStep] = useState<'choose' | 'personal_form' | 'circle_form' | 'non_custodian_notice'>('choose');
  const [commitmentSheetOpen, setCommitmentSheetOpen] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState<{
    id: string;
    title: string;
    category: string;
    description?: string;
    isCircle?: boolean;
  } | null>(null);
  const [highlightedTargetId, setHighlightedTargetId] = useState<string | null>(null);
  const [pendingCommitTarget, setPendingCommitTarget] = useState<{
    id: string;
    title: string;
    category: string;
    description?: string;
    isCircle?: boolean;
  } | null>(null);
  const [candleConflictOpen, setCandleConflictOpen] = useState(false);
  const [rosaryConflictOpen, setRosaryConflictOpen] = useState(false);
  const [novenaConflictOpen, setNovenaConflictOpen] = useState(false);
  const [novenaSetupOpen, setNovenaSetupOpen] = useState(false);
  const [novenaSaintId, setNovenaSaintId] = useState<string>(CANONICAL_NOVENA_SAINTS[0].id);
  const [novenaMode, setNovenaMode] = useState<'prayer_only' | 'rosary_plus_novena'>('prayer_only');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Formulario de nueva intención personal
  const [personalCat, setPersonalCat] = useState<string>('health');
  const [personalText, setPersonalText] = useState<string>('');

  // Formulario de Círculo Cerrado (Custodio)
  const [circleCat, setCircleCat] = useState<string>('health');
  const [circleTitle, setCircleTitle] = useState<string>('');
  const [circleDesc, setCircleDesc] = useState<string>('');
  const [circleAuthor, setCircleAuthor] = useState<string>('');
  const [circleSaving, setCircleSaving] = useState(false);
  const [circleError, setCircleError] = useState<string | null>(null);

  // Participante opcional para compromiso de oración
  const [commitParticipantName, setCommitParticipantName] = useState<string>('');
  const [commitParticipantRole, setCommitParticipantRole] = useState<string>('');

  // Recepción de enlaces virales
  const [featuredViralCategory, setFeaturedViralCategory] = useState<string | null>(null);
  const [viralNoticeDismissed, setViralNoticeDismissed] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [qrModalData, setQrModalData] = useState<{
    isOpen: boolean;
    title: string;
    subtitle?: string;
    url: string;
  }>({
    isOpen: false,
    title: '',
    url: '',
  });

  const extraTxt = useMemo(() => getIntercesionExtra(locale), [locale]);

  const handleReturnToCommitmentSheet = useCallback(() => {
    setCandleConflictOpen(false);
    setRosaryConflictOpen(false);
    setNovenaConflictOpen(false);
    setNovenaSetupOpen(false);
    if (pendingCommitTarget) {
      setSelectedTarget(pendingCommitTarget);
      setCommitmentSheetOpen(true);
    }
  }, [pendingCommitTarget]);

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back en sub-modales sin URL propia;
  // newModalOpen y commitmentSheetOpen se sincronizan directamente vía searchParams + popstate)
  useModalBackNavigation(qrModalData.isOpen, () => setQrModalData((prev) => ({ ...prev, isOpen: false })), 'intercesion-qr-modal');
  useModalBackNavigation(candleConflictOpen, handleReturnToCommitmentSheet, 'intercesion-candle-conflict');
  useModalBackNavigation(rosaryConflictOpen, handleReturnToCommitmentSheet, 'intercesion-rosary-conflict');
  useModalBackNavigation(novenaConflictOpen, handleReturnToCommitmentSheet, 'intercesion-novena-conflict');
  useModalBackNavigation(novenaSetupOpen, handleReturnToCommitmentSheet, 'intercesion-novena-setup');

  const pushedKeysRef = useRef<Set<string>>(new Set());
  const { captureScroll, restoreScroll, preserveScrollAcrossTransition } = useScrollPreservation({
    isOverlayOpen:
      newModalOpen ||
      qrModalData.isOpen ||
      commitmentSheetOpen ||
      candleConflictOpen ||
      rosaryConflictOpen ||
      novenaConflictOpen ||
      novenaSetupOpen,
  });

  const updateIntercesionUrl = useCallback(
    (updates: Record<string, string | null>, push = false, syncKey?: string) => {
      if (typeof window === 'undefined') return;
      const url = new URL(window.location.href);
      for (const [key, val] of Object.entries(updates)) {
        if (val !== null && val !== '') {
          url.searchParams.set(key, val);
        } else {
          url.searchParams.delete(key);
        }
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      if (push) {
        if (syncKey) pushedKeysRef.current.add(syncKey);
        const nextState = syncKey
          ? { ...(window.history.state || {}), lumenpaxUrlSync: syncKey }
          : window.history.state;
        window.history.pushState(nextState, '', nextUrl);
      } else {
        window.history.replaceState(window.history.state, '', nextUrl);
      }
    },
    []
  );

  const openCommitmentTarget = useCallback(
    (target: {
      id: string;
      title: string;
      category: string;
      description?: string;
      isCircle?: boolean;
    }) => {
      captureScroll();
      setSelectedTarget(target);
      setCommitmentSheetOpen(true);
      updateIntercesionUrl({ cause: target.id }, true, 'cause');
    },
    [captureScroll, updateIntercesionUrl]
  );

  const closeCommitmentTarget = useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      pushedKeysRef.current.has('cause') &&
      window.history.state?.lumenpaxUrlSync === 'cause'
    ) {
      pushedKeysRef.current.delete('cause');
      setCommitmentSheetOpen(false);
      window.history.back();
      restoreScroll();
      return;
    }
    pushedKeysRef.current.delete('cause');
    setCommitmentSheetOpen(false);
    updateIntercesionUrl({ cause: null, id: null, circle: null }, false);
    restoreScroll();
  }, [restoreScroll, updateIntercesionUrl]);

  const openNewModal = useCallback(
    (step: NewModalStep = 'choose', push = true) => {
      captureScroll();
      setNewModalStep(step);
      setNewModalOpen(true);
      updateIntercesionUrl({ modal: 'nueva', step }, push, push ? 'nueva' : undefined);
    },
    [captureScroll, updateIntercesionUrl]
  );

  const changeNewModalStep = useCallback(
    (step: NewModalStep) => {
      setNewModalStep(step);
      updateIntercesionUrl({ modal: 'nueva', step }, false);
    },
    [updateIntercesionUrl]
  );

  const closeNewModal = useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      pushedKeysRef.current.has('nueva') &&
      window.history.state?.lumenpaxUrlSync === 'nueva'
    ) {
      pushedKeysRef.current.delete('nueva');
      setNewModalOpen(false);
      window.history.back();
      restoreScroll();
      return;
    }
    pushedKeysRef.current.delete('nueva');
    setNewModalOpen(false);
    updateIntercesionUrl({ modal: null, step: null, create: null, title: null }, false);
    restoreScroll();
  }, [restoreScroll, updateIntercesionUrl]);

  const handleSelectTab = useCallback(
    (nextTab: 'global' | 'personal', explicitUrlTab?: 'muro' | 'papa' | 'mias' | 'circulos') => {
      preserveScrollAcrossTransition(() => {
        setActiveTab(nextTab);
        const urlTab = explicitUrlTab || (nextTab === 'global' ? 'papa' : 'mias');
        updateIntercesionUrl({ tab: urlTab }, true);
      });
    },
    [preserveScrollAcrossTransition, updateIntercesionUrl]
  );
  useScrollLock(
    newModalOpen ||
      qrModalData.isOpen ||
      commitmentSheetOpen ||
      candleConflictOpen ||
      rosaryConflictOpen ||
      novenaConflictOpen ||
      novenaSetupOpen
  );

  // Nombres de categorías localizadas con fallback estricto en los 8 idiomas
  const categoryLabels: Record<string, string> = useMemo(() => {
    const c = dict?.Categories || {};
    const fb = CATEGORY_LABELS_FALLBACK[locale] || CATEGORY_LABELS_FALLBACK.es;
    return {
      health: c.health || fb.health,
      family_peace: c.peace_family || c.family_peace || fb.family_peace,
      peace_family: c.peace_family || c.family_peace || fb.family_peace,
      work_needs: c.work_needs || fb.work_needs,
      departed: c.departed || fb.departed,
      thanksgiving: c.thanksgiving || fb.thanksgiving,
      vocations: c.vocations || fb.vocations,
      church_mission: c.church_mission || fb.church_mission,
      world_peace_wisdom: c.world_peace_wisdom || fb.world_peace_wisdom,
      special: c.special || fb.special,
    };
  }, [dict, locale]);

  // Normalizar categoría
  const resolveCategoryKey = useCallback((raw?: string): string | null => {
    if (!raw) return null;
    const clean = raw.toLowerCase().trim();
    if (clean === 'family_peace' || clean === 'peace_family') return 'family_peace';
    if ((CANONICAL_CATEGORIES as readonly string[]).includes(clean)) return clean;
    return null;
  }, []);

  // Carga inicial de datos locales y sincronización
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      // Verificar si es Custodio o Edición Fundacional abierta hasta diciembre
      const foundationalOpen = new Date().getFullYear() <= 2026;
      const custodioActive =
        foundationalOpen ||
        safeGetItem('lumenpax_is_custodio') === 'true' ||
        Boolean(safeGetItem('lumenpax_custodio_key'));
      setIsCustodio(custodioActive);

      // Nombre local
      const storedName = safeGetItem('lumenpax_user_name') || safeGetItem('user_name') || '';
      setLocalUserName(storedName);

      // Cargar intenciones personales desde localStorage
      let personalList: LocalPersonalIntention[] = [];
      try {
        const rawA = safeGetItem('lumenpax_personal_intentions');
        const rawB = safeGetItem('personal_intentions');
        const parsed = rawA ? JSON.parse(rawA) : rawB ? JSON.parse(rawB) : [];
        if (Array.isArray(parsed)) {
          personalList = parsed.map((item: Record<string, unknown>) => ({
            id: String(item.id || Date.now()),
            category: typeof item.category === 'string' ? item.category : 'health',
            text: typeof item.text === 'string' ? item.text : typeof item.title === 'string' ? item.title : '',
            date: typeof item.date === 'string' ? item.date : new Date().toISOString(),
            type: (item.type as 'cirio' | 'rosario' | 'novena') || 'cirio',
            expiresAt: typeof item.expiresAt === 'string' ? item.expiresAt : null,
            is_granted: Boolean(item.is_granted || item.isGranted),
          }));
        }
      } catch {
        personalList = [];
      }
      setPersonalIntentions(personalList);

      // Cargar intenciones con gracia concedida persistidas
      try {
        const rawGranted = safeGetItem('lumenpax_granted_intentions');
        if (rawGranted) {
          const parsedG = JSON.parse(rawGranted);
          if (Array.isArray(parsedG)) setGrantedCircleIds(parsedG);
        }
        const rawReports = safeGetItem('lumenpax_intention_reports');
        if (rawReports) {
          const parsedR = JSON.parse(rawReports);
          if (parsedR && typeof parsedR === 'object' && !Array.isArray(parsedR)) {
            setReportsMap(parsedR);
          }
        }
      } catch { }

      // Cargar IDs de círculos cerrados
      let circleIds: string[] = [];
      try {
        const rawCircles = safeGetItem('lumenpax_joined_circles');
        if (rawCircles) {
          const parsed = JSON.parse(rawCircles);
          if (Array.isArray(parsed)) circleIds = parsed;
        }
      } catch {
        circleIds = [];
      }
      setJoinedCircleIds(circleIds);

      // Cargar círculos creados por este usuario
      try {
        const rawCreated = safeGetItem('lumenpax_created_circles');
        if (rawCreated) {
          const parsedC = JSON.parse(rawCreated);
          if (Array.isArray(parsedC)) setCreatedCircleIds(parsedC);
        }
      } catch { }

      const urlParams = new URLSearchParams(window.location.search);

      // Sincronizar pestaña inicial (?tab=muro|papa|mias|circulos|global|personal)
      const initialTabParam = urlParams.get('tab')?.toLowerCase();
      if (initialTabParam === 'mias' || initialTabParam === 'circulos' || initialTabParam === 'personal') {
        setActiveTab('personal');
        if (initialTabParam === 'circulos') {
          setTimeout(() => {
            document.getElementById('intercesion-circulos-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 120);
        }
      } else if (initialTabParam === 'muro' || initialTabParam === 'papa' || initialTabParam === 'global') {
        setActiveTab('global');
      }

      // Sincronizar búsqueda (?q=) y categoría (?cat=)
      const initialQuery = urlParams.get('q');
      if (initialQuery !== null) {
        setIntercessionSearch(initialQuery);
      }
      const initialCatParam = urlParams.get('cat');
      if (initialCatParam) {
        const resolvedFilterCat = resolveCategoryKey(initialCatParam);
        if (resolvedFilterCat) {
          setIntercessionCategory(resolvedFilterCat);
        }
      }

      // Si viene viralId o ?cause= / ?circle= / ?id= en la URL, localizar/unir, resaltar y abrir compromiso
      const targetCircleId = viralId || urlParams.get('cause') || urlParams.get('circle') || urlParams.get('id');
      if (targetCircleId) {
        const openResolvedTarget = (res: {
          id: string;
          category_key: string;
          title: string;
          description: string;
          is_global_cause?: boolean;
          translations_json?: Record<string, unknown> | null;
          candles_count?: number;
          prayers_count?: number;
          created_at?: string;
          is_granted?: boolean;
          author?: string;
          participants?: Array<{ name: string; role?: string }>;
        }) => {
          if (cancelled) return;
          const isCircle = !res.is_global_cause;
          const localized = isCircle
            ? { title: res.title, description: res.description }
            : getLocalizedOfficialCause(res, locale);

          if (isCircle) {
            if (!circleIds.includes(targetCircleId)) {
              const updated = [targetCircleId, ...circleIds].slice(0, 50);
              safeSetItem('lumenpax_joined_circles', JSON.stringify(updated));
              setJoinedCircleIds(updated);
            }
            setJoinedCircles((prev) => {
              if (prev.some((c) => c.id === res.id)) return prev;
              return [
                {
                  id: res.id,
                  category_key: res.category_key,
                  title: res.title,
                  description: res.description,
                  candles_count: res.candles_count ?? 0,
                  prayers_count: res.prayers_count ?? 0,
                  created_at: res.created_at || new Date().toISOString(),
                  is_public: false,
                  is_global_cause: false,
                  is_granted: res.is_granted,
                  author: res.author,
                  participants: res.participants,
                },
                ...prev,
              ];
            });
            setActiveTab('personal');
          } else {
            setActiveTab('global');
            setIntercessionCategory('all');
            setIntercessionSearch('');
          }

          setHighlightedTargetId(res.id);
          setSelectedTarget({
            id: res.id,
            title: localized.title,
            category: res.category_key,
            description: localized.description,
            isCircle,
          });
          setCommitmentSheetOpen(true);

          setTimeout(() => {
            if (cancelled) return;
            const el = document.getElementById(`intercesion-item-${res.id}`);
            el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 250);
        };

        getIntentionByIdAction(targetCircleId, locale)
          .then((res) => {
            if (cancelled) return;
            if (res) {
              openResolvedTarget(res);
              return;
            }
            const fallbackCause = initialGlobalCauses.find((c) => c.id === targetCircleId);
            if (fallbackCause) {
              openResolvedTarget({ ...fallbackCause, is_global_cause: true });
            }
          })
          .catch(() => {
            if (cancelled) return;
            const fallbackCause = initialGlobalCauses.find((c) => c.id === targetCircleId);
            if (fallbackCause) {
              openResolvedTarget({ ...fallbackCause, is_global_cause: true });
            }
          });
      }

      // Si viene viralCat (?cat=...)
      if (viralCat) {
        const resolved = resolveCategoryKey(viralCat);
        if (resolved) {
          setFeaturedViralCategory(resolved);
        }
      }

      // Si viene solicitud de creación de círculo (?create=circle) o modal (?modal=nueva&step=...)
      const shouldCreate = initialCreateCircle || urlParams.get('create') === 'circle';
      const urlTitle = initialCircleTitle || urlParams.get('title') || '';
      const modalParam = urlParams.get('modal');
      const stepParam = urlParams.get('step');

      if (shouldCreate) {
        setActiveTab('personal');
        setNewModalStep('circle_form');
        if (urlTitle) {
          setCircleTitle(urlTitle);
          setCircleDesc(urlTitle);
        }
        setNewModalOpen(true);
      } else if (modalParam === 'nueva') {
        const resolvedStep = (VALID_NEW_MODAL_STEPS as readonly string[]).includes(stepParam || '')
          ? (stepParam as NewModalStep)
          : 'choose';
        setNewModalStep(resolvedStep);
        setNewModalOpen(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [locale, viralCat, viralId, initialCreateCircle, initialCircleTitle, initialGlobalCauses, resolveCategoryKey]);

  // Sincronización reactiva con popstate (Botón Atrás móvil / navegador sin salir de /intercesion)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);

      const tabParam = params.get('tab')?.toLowerCase();
      if (tabParam === 'mias' || tabParam === 'circulos' || tabParam === 'personal') {
        setActiveTab('personal');
      } else if (tabParam === 'muro' || tabParam === 'papa' || tabParam === 'global' || !tabParam) {
        if (!params.get('cause') && !params.get('circle') && !params.get('id')) {
          setActiveTab('global');
        }
      }

      setIntercessionSearch(params.get('q') || '');
      const catParam = params.get('cat');
      const resolvedCat = catParam ? resolveCategoryKey(catParam) : null;
      setIntercessionCategory(resolvedCat || 'all');

      const causeId = params.get('cause') || params.get('circle') || params.get('id');
      if (causeId) {
        const globalMatch = globalCauses.find((c) => c.id === causeId);
        if (globalMatch) {
          const localized = getLocalizedOfficialCause(globalMatch, locale);
          setSelectedTarget({
            id: globalMatch.id,
            title: localized.title,
            category: globalMatch.category_key,
            description: localized.description,
          });
          setCommitmentSheetOpen(true);
        } else {
          const circleMatch = joinedCircles.find((c) => c.id === causeId);
          if (circleMatch) {
            setSelectedTarget({
              id: circleMatch.id,
              title: circleMatch.title,
              category: circleMatch.category_key,
              description: circleMatch.description,
              isCircle: true,
            });
            setCommitmentSheetOpen(true);
          } else {
            getIntentionByIdAction(causeId, locale)
              .then((res) => {
                if (!res) return;
                const isCircle = !res.is_global_cause;
                const localized = isCircle
                  ? { title: res.title, description: res.description }
                  : getLocalizedOfficialCause(res, locale);
                setSelectedTarget({
                  id: res.id,
                  title: localized.title,
                  category: res.category_key,
                  description: localized.description,
                  isCircle,
                });
                setCommitmentSheetOpen(true);
              })
              .catch(() => {});
          }
        }
      } else {
        pushedKeysRef.current.delete('cause');
        setCommitmentSheetOpen(false);
      }

      const modalParam = params.get('modal');
      const createParam = params.get('create');
      const stepParam = params.get('step');
      if (createParam === 'circle') {
        setNewModalStep('circle_form');
        setNewModalOpen(true);
      } else if (modalParam === 'nueva') {
        const resolvedStep = (VALID_NEW_MODAL_STEPS as readonly string[]).includes(stepParam || '')
          ? (stepParam as NewModalStep)
          : 'choose';
        setNewModalStep(resolvedStep);
        setNewModalOpen(true);
      } else {
        pushedKeysRef.current.delete('nueva');
        setNewModalOpen(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [globalCauses, joinedCircles, locale, resolveCategoryKey]);

  // Cargar datos en vivo de los Círculos Cerrados
  useEffect(() => {
    if (joinedCircleIds.length === 0) {
      queueMicrotask(() => setJoinedCircles([]));
      return;
    }
    getJoinedCirclesAction(joinedCircleIds)
      .then((data) => {
        setJoinedCircles(data);
      })
      .catch((err) => {
        console.error('Error cargando círculos:', err);
      });
  }, [joinedCircleIds]);

  // Alternar estado de Gracia Concedida en Intención Personal (localStorage)
  const handleToggleGracePersonal = (id: string) => {
    const updated = personalIntentions.map((item) => {
      if (item.id === id) {
        return { ...item, is_granted: !item.is_granted };
      }
      return item;
    });
    setPersonalIntentions(updated);
    try {
      const serialized = JSON.stringify(updated);
      safeSetItem('lumenpax_personal_intentions', serialized);
      safeSetItem('personal_intentions', serialized);
    } catch { }
  };

  // Declarar Gracia Concedida en Círculo Cerrado (Supabase y localStorage)
  const handleDeclareGraceCircle = async (circleId: string) => {
    const isCurrentlyGranted = Boolean(grantedCircleIds.includes(circleId) || joinedCircles.find(c => c.id === circleId)?.is_granted);
    const nextGranted = !isCurrentlyGranted;

    setGrantedCircleIds((prev) => {
      const next = nextGranted ? (prev.includes(circleId) ? prev : [...prev, circleId]) : prev.filter(id => id !== circleId);
      try {
        safeSetItem('lumenpax_granted_intentions', JSON.stringify(next));
      } catch { }
      return next;
    });

    setJoinedCircles((prev) =>
      prev.map((c) => (c.id === circleId ? { ...c, is_granted: nextGranted, category_key: nextGranted ? 'thanksgiving' : c.category_key } : c))
    );

    triggerTactileFeedback(60);
    setShareFeedback(
      nextGranted
        ? extraTxt.thanksgivingDeclaredToast
        : extraTxt.supplicationActiveToast
    );
    setTimeout(() => setShareFeedback(null), 3000);

    if (nextGranted) {
      try {
        await declareGraceGrantedAction(circleId, getClientUserToken());
      } catch (e) {
        console.error('[Intercesión] Error al declarar gracia en círculo:', e);
      }
    }
  };

  // Reportar petición comunitaria discreta ([ ⚑ Reportar ])
  const handleReportPublicIntention = async (id: string) => {
    const currentCount = reportsMap[id] || 0;
    const nextCount = currentCount + 1;

    setReportsMap((prev) => {
      const updated = { ...prev, [id]: nextCount };
      try {
        safeSetItem('lumenpax_intention_reports', JSON.stringify(updated));
      } catch { }
      return updated;
    });

    setShareFeedback(extraTxt.reportThanks);
    setTimeout(() => setShareFeedback(null), 4000);

    try {
      const userToken = getClientUserToken();
      const res = await reportIntentionAction(id, userToken);
      if (res?.rateLimited) {
        setShareFeedback(res.error || extraTxt.reportRateLimit);
        return;
      }
      if (res.reportsCount >= 3 || nextCount >= 3) {
        setGlobalCauses((prev) => prev.filter((c) => c.id !== id));
      }
    } catch {
      if (nextCount >= 3) {
        setGlobalCauses((prev) => prev.filter((c) => c.id !== id));
      }
    }
  };

  // Manejo de compartir intención personal con Palanca Viral segura (?cat=) y testimonio de gracia (?grace=1)
  const handleSharePersonalViral = async (intention: LocalPersonalIntention) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.lumenpax.org';
    const cleanCat = resolveCategoryKey(intention.category) || 'health';
    const catName = categoryLabels[cleanCat] || categoryLabels.health;
    const isGrace = Boolean(intention.is_granted);
    const shareUrl = `${origin}/${locale}/intercesion?cat=${encodeURIComponent(cleanCat)}${isGrace ? '&grace=1' : ''}`;
    const displayName = localUserName.trim() || (BROTHER_IN_FAITH[locale] || BROTHER_IN_FAITH.es);

    let shareText = '';
    if (isGrace) {
      const gratitudeMsg = GRATITUDE_SHARE_MESSAGES[locale] || GRATITUDE_SHARE_MESSAGES.es;
      shareText = `${gratitudeMsg} ${shareUrl}`;
    } else {
      if (locale === 'en') {
        shareText = `${displayName} has lit a candle on LumenPax for a ${catName} intention and invites you to join in prayer:`;
      } else if (locale === 'pt') {
        shareText = `${displayName} acendeu uma vela no LumenPax por uma intenção de ${catName} e convida você a acompanhá-lo em oração:`;
      } else if (locale === 'it') {
        shareText = `${displayName} ha acceso un cero su LumenPax per un'intenzione di ${catName} e ti invita ad accompagnarlo in preghiera:`;
      } else if (locale === 'fr') {
        shareText = `${displayName} a allumé un cierge sur LumenPax pour une intention de ${catName} et vous invite à vous unir en prière :`;
      } else if (locale === 'pl') {
        shareText = `${displayName} zapalił świecę na LumenPax w intencji: ${catName} i zaprasza Cię do wspólnej modlitwy:`;
      } else if (locale === 'de') {
        shareText = `${displayName} hat auf LumenPax eine Kerze für das Anliegen «${catName}» entzündet und lädt dich zum Gebet ein:`;
      } else if (locale === 'tl') {
        shareText = `Nagsindi si ${displayName} ng kandila sa LumenPax para sa intensiyong ${catName} at inaanyayahan kang sumama sa panalangin:`;
      } else if (locale === 'ko') {
        shareText = `${displayName}님이 LumenPax에서 ${catName} 지향으로 초를 켜고 함께 기도하기를 청합니다:`;
      } else if (locale === 'vi') {
        shareText = `${displayName} đã thắp nến trên LumenPax cho ý chỉ ${catName} và mời bạn cùng hiệp lời cầu nguyện:`;
      } else if (locale === 'ml') {
        shareText = `${displayName} LumenPax-ൽ ${catName} എന്ന നിയോഗത്തിനായി മെഴുകുതിരി തെളിയിക്കുകയും പ്രാർത്ഥനയിൽ പങ്കുചേരാൻ നിങ്ങളെ ക്ഷണിക്കുകയും ചെയ്യുന്നു:`;
      } else if (locale === 'id') {
        shareText = `${displayName} telah menyalakan lilin di LumenPax untuk intensi ${catName} dan mengundang Anda bergabung dalam doa:`;
      } else if (locale === 'sw') {
        shareText = `${displayName} amewasha mshumaa kwenye LumenPax kwa nia ya ${catName} na anakualika kuungana naye katika sala:`;
      } else if (locale === 'hr') {
        shareText = `${displayName} je upalio/la svijeću na LumenPaxu za nakanu ${catName} i poziva vas na zajedničku molitvu:`;
      } else if (locale === 'ht') {
        shareText = `${displayName} limen yon balèn sou LumenPax pou yon entansyon ${catName} epi li envite w priye avèk li:`;
      } else if (locale === 'la') {
        shareText = `${displayName} cereum in LumenPax accendit pro intentione ${catName} et te invitat ad orandum:`;
      } else {
        shareText = `${displayName} ha encendido un cirio en LumenPax por una intención de ${catName} y te invita a acompañarlo en oración:`;
      }
    }

    const shareTitle = isGrace
      ? `LumenPax · ${GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}`
      : `LumenPax · ${catName}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err: unknown) {
        if ((err as Error)?.name === 'AbortError') {
          return;
        }
      }
    }
    const clipboardPayload = shareText.includes(shareUrl) ? shareText : `${shareText}\n${shareUrl}`;
    await copyToClipboard(clipboardPayload);
  };

  const copyToClipboard = async (text: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setShareFeedback(extraTxt.msgLinkCopied);
        setTimeout(() => setShareFeedback(null), 3000);
      }
    } catch { }
  };

  // Manejo de compartir Causa del Mundo o Círculo Cerrado (?id=) con soporte de testimonio de gracia (?grace=1)
  const handleShareById = async (id: string, title: string, isGrace: boolean = false, isCircle: boolean = false) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.lumenpax.org';
    const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(id)}${isGrace ? '&grace=1' : ''}`;
    let shareText = '';

    if (isGrace) {
      const template = dict?.Community?.grace_declared_msg || "✨ ¡Gracia Concedida! Damos gracias a Dios por escuchar nuestra oración en la capilla: «{title}». Testimonio en {url}";
      shareText = template.replace('{title}', title).replace('{url}', shareUrl);
    } else if (isCircle || joinedCircleIds.includes(id)) {
      const template = dict?.Community?.relay_share_msg || "Ya encendí mi cirio en nuestra capilla privada: «{title}». Únete en oración y enciende el tuyo en {url}";
      shareText = template.replace('{title}', title).replace('{url}', shareUrl);
    } else {
      shareText = extraTxt.shareChainTemplate.replace('{title}', title).replace('{url}', shareUrl);
    }

    const shareTitle = isGrace
      ? `LumenPax · ${commDict.grace_granted_badge || GRACE_ANSWERED_BADGE[locale] || 'Acción de Gracias'} · ${title}`
      : `LumenPax · ${title}`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err: unknown) {
        if ((err as Error)?.name !== 'AbortError') {
          await copyToClipboard(shareText);
          setQrModalData({
            isOpen: true,
            title: title || extraTxt.intimateChapel,
            subtitle: extraTxt.qrScanSubtitle,
            url: shareUrl,
          });
        }
      }
    } else {
      await copyToClipboard(shareText);
      setQrModalData({
        isOpen: true,
        title: title || extraTxt.intimateChapel,
        subtitle: extraTxt.qrScanSubtitle,
        url: shareUrl,
      });
    }
  };

  // Obtener participantes de la Capilla Iluminada (Supabase + localStorage)
  const getCircleParticipants = useCallback((circle: ClosedCircleItem): Array<{ name: string; role?: string }> => {
    let localList: Array<{ name: string; role?: string }> = [];
    try {
      const raw = safeGetItem(`lumenpax_circle_participants_${circle.id}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) localList = parsed;
      }
    } catch { }

    const remoteList = circle.participants || (circle.author ? [{ name: circle.author }] : []);
    const combined = [...remoteList];
    for (const item of localList) {
      if (!combined.some(c => c.name.toLowerCase() === item.name.toLowerCase())) {
        combined.push(item);
      }
    }
    return combined;
  }, []);

  // Visualización litúrgica de «Capilla Iluminada» para Círculos Cerrados
  const renderCapillaIluminada = (circle: ClosedCircleItem) => {
    const participants = getCircleParticipants(circle);
    const totalCandles = Math.max(circle.candles_count ?? 0, participants.length);
    const displayCount = Math.min(totalCandles, 12);
    const cirioByLabel = CIRIO_BY_LABELS[locale] || CIRIO_BY_LABELS.es;
    const chapelTitle = CAPILLA_ILUMINADA_LABELS[locale] || CAPILLA_ILUMINADA_LABELS.es;

    return (
      <div className="my-3 p-3 sm:p-3.5 rounded-xl bg-[#D4AF37]/5 dark:bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 transition-all">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
            <Flame size={15} className="text-[#78530D] dark:text-[#D4AF37] fill-[#78530D] dark:fill-[#D4AF37] animate-pulse shrink-0" />
            <span>{chapelTitle}</span>
          </div>
          <span className="text-xs sm:text-sm font-mono lining-nums tabular-nums font-semibold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0">
            {totalCandles} {t('cirios', locFallback.cirios)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {participants.length > 0 ? (
            <>
              {participants.slice(0, 12).map((p, pIdx) => (
                <div
                  key={`p-${pIdx}`}
                  className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-xs sm:text-sm font-serif text-[#78530D] dark:text-[#E5C158] shadow-2xs animate-in fade-in"
                  title={`${cirioByLabel} ${p.name}`}
                >
                  <div className="relative flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#D4AF37] blur-[2px] animate-ping opacity-75" />
                    <Flame size={13} className="text-[#78530D] dark:text-[#D4AF37] fill-[#78530D] dark:fill-[#D4AF37] relative z-10 animate-pulse" />
                  </div>
                  <span className="font-medium break-words" dir="auto">{p.name}</span>
                  {p.role && <span className="text-xs opacity-90 italic">({p.role})</span>}
                </div>
              ))}
              {totalCandles > participants.length && Array.from({ length: Math.min(totalCandles - participants.length, 12 - participants.length) }).map((_, fIdx) => (
                <div
                  key={`anon-${fIdx}`}
                  className="inline-flex items-center gap-1 py-1 px-2 rounded-lg bg-[#D4AF37]/10 border border-[#78530D]/25 dark:border-[#D4AF37]/25 text-xs sm:text-sm font-serif text-[#78530D] dark:text-[#E5C158]"
                  title={`${cirioByLabel} ${extraTxt.brotherInCommunion} #${participants.length + fIdx + 1}`}
                >
                  <Flame size={12} className="text-[#78530D] dark:text-[#D4AF37] fill-[#78530D] dark:fill-[#D4AF37] animate-pulse shrink-0" />
                  <span className="text-xs italic">{cirioByLabel}</span>
                </div>
              ))}
            </>
          ) : (
            <div className="flex flex-col gap-1.5 w-full">
              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: displayCount }).map((_, idx) => (
                  <div
                    key={`flame-${idx}`}
                    className="relative flex items-center justify-center p-1.5 rounded-lg bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 shadow-2xs group cursor-default transition-transform hover:scale-110"
                    title={`${cirioByLabel} ${extraTxt.communionInPrayer} #${idx + 1}`}
                  >
                    <div className="w-3 h-3 rounded-full bg-[#D4AF37] blur-[3px] animate-ping opacity-60 absolute" />
                    <Flame size={15} className="text-[#78530D] dark:text-[#D4AF37] fill-[#78530D] dark:fill-[#D4AF37] relative z-10 animate-pulse" />
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm font-serif italic text-[#78530D] dark:text-[#E5C158] pt-0.5">
                {cirioByLabel} {totalCandles} {totalCandles === 1 ? extraTxt.personSingular : extraTxt.peoplePlural}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Guardar Intención Personal en localStorage
  const handleSavePersonal = () => {
    const text = personalText.trim();
    if (!text) return;

    const newItem: LocalPersonalIntention = {
      id: Date.now().toString(),
      category: personalCat,
      text,
      date: new Date().toISOString(),
      type: 'cirio',
    };

    const updated = [newItem, ...personalIntentions];
    setPersonalIntentions(updated);
    try {
      const serialized = JSON.stringify(updated);
      safeSetItem('lumenpax_personal_intentions', serialized);
      safeSetItem('personal_intentions', serialized);
    } catch {
      // storage error
    }

    setPersonalText('');
    setNewModalOpen(false);
    setActiveTab('personal');
    updateIntercesionUrl({ modal: null, step: null, create: null, title: null, tab: 'mias' }, false);
  };

  // Crear Círculo Cerrado de Oración (Solo Custodios)
  const handleCreateClosedCircle = async () => {
    const title = circleTitle.trim();
    const desc = circleDesc.trim();
    if (!title || title.length < 3) {
      setCircleError(extraTxt.titleMinChars);
      return;
    }

    setCircleSaving(true);
    setCircleError(null);

    try {
      const userToken = getClientUserToken() || 'anon_user';
      const authorName = circleAuthor.trim();
      const res = await createClosedCircleAction({
        user_token: userToken,
        category_key: circleCat,
        title,
        description: desc || title,
        locale,
        author: authorName || undefined,
      });

      if (!res.success || !res.data) {
        setCircleError(res.error || extraTxt.createCircleError);
        return;
      }

      const newId = res.data.id;
      // Guardar en localStorage de círculos
      const updatedIds = [newId, ...joinedCircleIds];
      setJoinedCircleIds(updatedIds);
      safeSetItem('lumenpax_joined_circles', JSON.stringify(updatedIds));

      const updatedCreated = [newId, ...createdCircleIds];
      setCreatedCircleIds(updatedCreated);
      safeSetItem('lumenpax_created_circles', JSON.stringify(updatedCreated));

      if (authorName) {
        safeSetItem(`lumenpax_circle_participants_${newId}`, JSON.stringify([{ name: authorName, role: 'fundador' }]));
      }

      // Agregar a lista en pantalla
      const newCircleItem: ClosedCircleItem = {
        id: newId,
        category_key: circleCat,
        title,
        description: desc || title,
        prayers_count: 1,
        candles_count: 1,
        created_at: res.data.created_at,
        is_public: false,
        is_global_cause: false,
        author: authorName || undefined,
        participants: authorName ? [{ name: authorName, role: 'fundador' }] : [],
      };
      setJoinedCircles(prev => [newCircleItem, ...prev]);

      // Resetear formulario y cerrar modal
      setCircleTitle('');
      setCircleDesc('');
      setCircleAuthor('');
      setNewModalOpen(false);
      setActiveTab('personal');

      // Redirigir a la vista privada de la nueva Capilla Íntima con el Bottom Sheet de compromiso abierto
      setSelectedTarget({
        id: newId,
        title,
        category: circleCat,
        description: desc || title,
        isCircle: true,
      });
      setCommitmentSheetOpen(true);
      updateIntercesionUrl({ modal: null, step: null, create: null, title: null, tab: 'circulos', cause: newId }, true);
    } catch (err: unknown) {
      setCircleError(err instanceof Error ? err.message : 'Error inesperado.');
    } finally {
      setCircleSaving(false);
    }
  };

  // Registrar compromiso en Supabase, participantes de círculo e historial personal sin sobrescribir estados activos
  const recordPrayerCommitment = async (
    target: {
      id: string;
      title: string;
      category: string;
      description?: string;
      isCircle?: boolean;
    },
    type: 'cirio' | 'rosario' | 'novena',
    expiresAt?: string | null
  ) => {
    const cleanTitle = sanitizeIntentionTitle(target.title) || target.title;
    const participantName = commitParticipantName.trim();
    const participantRole = commitParticipantRole.trim() || undefined;

    try {
      const userToken = getClientUserToken() || safeGetItem('lumenpax_user_token') || undefined;
      await joinPrayerCommitAction({
        id: target.id,
        type,
        user_token: userToken,
        participant_name: participantName || undefined,
        participant_role: participantRole,
      });
    } catch {
      // fallo silencioso
    }

    if (target.isCircle && participantName) {
      try {
        const key = `lumenpax_circle_participants_${target.id}`;
        const raw = safeGetItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        const list: Array<{ name: string; role?: string }> = Array.isArray(parsed) ? parsed : [];
        if (!list.some((p) => p.name.toLowerCase() === participantName.toLowerCase())) {
          list.push({ name: participantName, role: participantRole });
          safeSetItem(key, JSON.stringify(list));
        }
      } catch { }
    }

    setGlobalCauses((prev) =>
      prev.map((c) =>
        c.id === target.id
          ? {
              ...c,
              prayers_count: (c.prayers_count ?? 0) + 1,
              candles_count: type === 'cirio' ? (c.candles_count ?? 0) + 1 : (c.candles_count ?? 0),
            }
          : c
      )
    );

    setJoinedCircles((prev) =>
      prev.map((c) => {
        if (c.id === target.id) {
          const updatedParts =
            participantName && !c.participants?.some((p) => p.name.toLowerCase() === participantName.toLowerCase())
              ? [...(c.participants || []), { name: participantName, role: participantRole }]
              : c.participants || [];
          return {
            ...c,
            prayers_count: (c.prayers_count ?? 0) + 1,
            candles_count: type === 'cirio' ? (c.candles_count ?? 0) + 1 : (c.candles_count ?? 0),
            participants: updatedParts,
          };
        }
        return c;
      })
    );

    const newPersonal: LocalPersonalIntention = {
      id: Date.now().toString(),
      category: target.category,
      text: cleanTitle,
      date: new Date().toISOString(),
      type,
      expiresAt: expiresAt ?? null,
    };
    const updatedPersonal =
      type === 'cirio'
        ? [newPersonal, ...personalIntentions.filter((item) => item.type !== 'cirio')]
        : [newPersonal, ...personalIntentions];
    setPersonalIntentions(updatedPersonal);
    try {
      const serialized = JSON.stringify(updatedPersonal);
      safeSetItem('lumenpax_personal_intentions', serialized);
      safeSetItem('personal_intentions', serialized);
    } catch {
      // ignore
    }
  };

  const resetCommitmentInputs = () => {
    setCommitmentSheetOpen(false);
    setCandleConflictOpen(false);
    setRosaryConflictOpen(false);
    setNovenaConflictOpen(false);
    setNovenaSetupOpen(false);
    setPendingCommitTarget(null);
    setCommitParticipantName('');
    setCommitParticipantRole('');
  };

  const finalizeCandleCommit = async (target: {
    id: string;
    title: string;
    category: string;
    description?: string;
    isCircle?: boolean;
  }) => {
    const cleanTitle = sanitizeIntentionTitle(target.title) || target.title;
    const candle = startCandle({
      intentionId: target.id,
      intentionTitle: cleanTitle,
    });
    await recordPrayerCommitment(target, 'cirio', candle.expiresAt);
    resetCommitmentInputs();
    router.push(`/${locale}`);
  };

  const finalizeRosaryCommit = async (target: {
    id: string;
    title: string;
    category: string;
    description?: string;
    isCircle?: boolean;
  }) => {
    const cleanTitle = sanitizeIntentionTitle(target.title) || target.title;
    startRosary({
      intentionTitle: cleanTitle,
      mysterySet: getMysterySetForDate(),
      currentStepIndex: 0,
      totalSteps: 82,
      mode: 'guided',
    });
    await recordPrayerCommitment(target, 'rosario');
    resetCommitmentInputs();
    router.push(`/${locale}/rezo`);
  };

  const handleConfirmStartNovena = async () => {
    if (!pendingCommitTarget) return;
    const cleanTitle = sanitizeIntentionTitle(pendingCommitTarget.title) || pendingCommitTarget.title;
    if (activeNovena) {
      abandonNovena();
    }
    startNovena({
      saintId: novenaSaintId,
      saintName: getLocalizedNovenaSaintName(novenaSaintId, locale),
      intentionTitle: cleanTitle,
      mode: novenaMode,
    });
    if (novenaMode === 'rosary_plus_novena') {
      startRosary({
        intentionTitle: cleanTitle,
        mysterySet: getMysterySetForDate(),
        currentStepIndex: 0,
        totalSteps: 82,
        mode: 'guided',
      });
    }
    await recordPrayerCommitment(pendingCommitTarget, 'novena');
    const destination =
      novenaMode === 'rosary_plus_novena'
        ? `/${locale}/rezo?from=novena&day=1&saint=${encodeURIComponent(novenaSaintId)}`
        : `/${locale}/novena?step=prayer`;
    resetCommitmentInputs();
    router.push(destination);
  };

  // Confirmar compromiso de oración (Cirio, Rosario o Novena) con verificación de pilares activos
  const handleCommitPrayer = async (type: 'cirio' | 'rosario' | 'novena') => {
    if (!selectedTarget) return;

    if (type === 'cirio') {
      const hasActiveCandle = Boolean(activeCandle && !getRemainingCandleTime(activeCandle).expired);
      if (hasActiveCandle) {
        setPendingCommitTarget(selectedTarget);
        setCommitmentSheetOpen(false);
        setNowMs(Date.now());
        setCandleConflictOpen(true);
        return;
      }
      await finalizeCandleCommit(selectedTarget);
      return;
    }

    if (type === 'rosario') {
      if (activeRosary && activeRosary.currentStepIndex > 0) {
        setPendingCommitTarget(selectedTarget);
        setCommitmentSheetOpen(false);
        setRosaryConflictOpen(true);
        return;
      }
      await finalizeRosaryCommit(selectedTarget);
      return;
    }

    // type === 'novena'
    setPendingCommitTarget(selectedTarget);
    setNovenaSaintId(CANONICAL_NOVENA_SAINTS[0].id);
    setNovenaMode('prayer_only');
    setCommitmentSheetOpen(false);
    if (activeNovena) {
      setNovenaConflictOpen(true);
    } else {
      setNovenaSetupOpen(true);
    }
  };

  const tabHolyFatherLabel = t('tab_holy_father', commDict.tab_holy_father || commDict.holy_father_intentions);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#FDFBF7] dark:bg-[#121214] text-[#1C1917] dark:text-[#F4F4F5] pb-28 pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-[#D4AF37]/30 selection:text-[#1C1917] dark:selection:text-[#F4F4F5] font-sans">
      {/* Toast de compartir */}
      {shareFeedback && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[150] bg-[#D4AF37] text-[#111113] font-bold px-4 py-2 rounded-full shadow-lg text-sm uppercase tracking-wider animate-in fade-in slide-in-from-top-2 max-w-[90vw] break-words text-center">
          {shareFeedback}
        </div>
      )}

      {/* ENCABEZADO LITÚRGICO */}
      <header className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD3] dark:border-[#27272A] pb-5 min-w-0 w-full">
        <div className="min-w-0 max-w-full">
          <span className="text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center gap-1.5 mb-2 max-w-full break-words">
            <Users size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" aria-hidden="true" />
            <span className="min-w-0 break-words">{t('page_title', commDict.page_title)}</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5] break-words [overflow-wrap:anywhere]">
            {t('page_title', commDict.page_title)}
          </h1>
          <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] mt-1 max-w-xl leading-relaxed break-words">
            {t('page_subtitle', commDict.page_subtitle)}
          </p>
        </div>

        {/* Botón Principal: Nueva Intención */}
        <button
          type="button"
          onClick={() => openNewModal('choose', true)}
          className="self-start sm:self-auto bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-2.5 px-4 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 shadow-md inline-flex items-center justify-center text-center gap-2 cursor-pointer shrink-0 max-w-full"
        >
          <Plus size={16} strokeWidth={3} className="shrink-0" aria-hidden="true" />
          <span className="break-words">{stripPlusPrefix(t('new_intention_btn', commDict.new_intention_btn))}</span>
        </button>
      </header>

      {/* TARJETA DESTACADA: RECEPCIÓN VIRAL POR CATEGORÍA (?cat=...) */}
      {featuredViralCategory && !viralNoticeDismissed && (
        <section className="mb-6 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#78530D] dark:border-[#D4AF37] rounded-2xl p-5 sm:p-6 shadow-[0_0_25px_rgba(212,175,55,0.15)] animate-in fade-in duration-300">
          <div className="flex items-center justify-between gap-3 w-full mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <Flame size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span className="text-sm uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] break-words">
                {t('invite_fraternal_title', commDict.invite_fraternal_title)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setViralNoticeDismissed(true)}
              className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#3F3F46] hover:text-[#111113] dark:text-[#E4E4E7] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label={accessibilityDict.close_dialog || 'Cerrar'}
            >
              <X size={16} />
            </button>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-2 break-words">
            {commDict.candle_lit_for} {categoryLabels[featuredViralCategory] || categoryLabels.health}
          </h2>
          <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed mb-4 break-words">
            {getViralBannerDescription(locale, categoryLabels[featuredViralCategory] || categoryLabels.health)}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTarget({
                id: `viral-cat-${featuredViralCategory}`,
                title: categoryLabels[featuredViralCategory] || (INTERCESSION_UI_STRINGS[locale]?.fraternal_intention || 'Intención Fraterna'),
                category: featuredViralCategory,
                description: commDict.invite_fraternal_title,
              });
              setCommitmentSheetOpen(true);
            }}
            className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 px-5 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 shadow-md inline-flex items-center justify-center text-center gap-2 cursor-pointer w-full sm:w-auto"
          >
            <Flame size={16} className="shrink-0" />
            <span>{commDict.join_in_prayer_btn}</span>
          </button>
        </section>
      )}

      {/* PESTAÑAS PRINCIPALES */}
      <div role="tablist" aria-label={commDict.tab_holy_father || "Intercesión"} className="grid grid-cols-2 border-b border-[#E5DFD3] dark:border-[#27272A] mb-6 w-full min-w-0">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'global'}
          onClick={() => handleSelectTab('global', 'papa')}
          className={`min-w-0 pb-3 px-2 text-xs sm:text-sm uppercase tracking-wider font-bold inline-flex flex-wrap items-center justify-center text-center gap-1.5 sm:gap-2 border-b-2 transition-all cursor-pointer ${activeTab === 'global'
              ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
              : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <Globe size={16} className="shrink-0" aria-hidden="true" />
          <span className="leading-tight text-balance min-w-0 break-words [overflow-wrap:anywhere]">{tabHolyFatherLabel}</span>
          <span className="text-xs sm:text-sm font-mono lining-nums tabular-nums px-2 py-0.5 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] shrink-0">
            {globalCauses.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'personal'}
          onClick={() => handleSelectTab('personal', 'mias')}
          className={`min-w-0 pb-3 px-2 text-xs sm:text-sm uppercase tracking-wider font-bold inline-flex flex-wrap items-center justify-center text-center gap-1.5 sm:gap-2 border-b-2 transition-all cursor-pointer ${activeTab === 'personal'
              ? 'border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
              : 'border-transparent text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <Heart size={16} className="shrink-0" aria-hidden="true" />
          <span className="leading-tight text-balance min-w-0 break-words [overflow-wrap:anywhere]">{t('tab_my_intentions_and_circles', commDict.tab_my_intentions_and_circles)}</span>
          <span className="text-xs sm:text-sm font-mono lining-nums tabular-nums px-2 py-0.5 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] shrink-0">
            {personalIntentions.length + joinedCircles.length}
          </span>
        </button>
      </div>

      {/* CONTENIDO PESTAÑA 1: LLAMADOS DEL SANTO PADRE & LA SANTA SEDE */}
      {activeTab === 'global' && (
        <div className="space-y-4">
          <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] rounded-xl p-4 flex items-center gap-3 text-base text-[#3F3F46] dark:text-[#E4E4E7]">
            <Shield size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
            <span className="leading-relaxed break-words">
              {t('holy_father_desc', dict?.Community?.holy_father_desc)}
            </span>
          </div>

          {/* Barra de Búsqueda y Filtros de Causas Globales */}
          <div className="flex flex-col gap-2.5">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3F3F46] dark:text-[#E4E4E7] pointer-events-none" size={16} />
              <input
                type="text"
                value={intercessionSearch}
                onChange={(e) => {
                  const val = e.target.value;
                  setIntercessionSearch(val);
                  updateIntercesionUrl({ q: val.trim() ? val : null }, false);
                }}
                placeholder={SEARCH_PLACEHOLDER[locale] || SEARCH_PLACEHOLDER.es}
                className="w-full bg-[#EAE4D7] dark:bg-[#1E1E22] text-[#1C1917] dark:text-[#F4F4F5] text-sm border border-[#E5DFD3] dark:border-[#3F3F46] rounded-xl pl-10 pr-10 py-2.5 outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] font-sans"
              />
              {intercessionSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setIntercessionSearch('');
                    updateIntercesionUrl({ q: null }, false);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white p-1 rounded-md transition-colors cursor-pointer"
                  aria-label={CLEAR_SEARCH_LABEL[locale] || CLEAR_SEARCH_LABEL.es}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Chips de categorías */}
            {availableCategories.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setIntercessionCategory('all');
                    updateIntercesionUrl({ cat: null }, false);
                  }}
                  className={`px-3 py-1.5 rounded-full font-medium transition-all shrink-0 cursor-pointer inline-flex items-center justify-center text-center ${
                    intercessionCategory === 'all'
                      ? 'bg-[#D4AF37] text-[#111113] font-semibold shadow-sm'
                      : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  {ALL_CATEGORIES_LABEL[locale] || ALL_CATEGORIES_LABEL.es}
                </button>
                {availableCategories.map((catKey) => {
                  const label = categoryLabels[catKey] || catKey;
                  const isSelected = intercessionCategory === catKey;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => {
                        setIntercessionCategory(catKey);
                        updateIntercesionUrl({ cat: catKey }, false);
                      }}
                      className={`px-3 py-1.5 rounded-full font-medium transition-all shrink-0 cursor-pointer inline-flex items-center justify-center text-center ${
                        isSelected
                          ? 'bg-[#D4AF37] text-[#111113] font-semibold shadow-sm'
                          : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] hover:bg-black/10 dark:hover:bg-white/10'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            <SearchFeedbackBar
              totalResults={filteredGlobalCauses.length}
              query={intercessionSearch}
              category={intercessionCategory !== 'all' ? (categoryLabels[intercessionCategory] || intercessionCategory) : undefined}
              onClear={() => {
                setIntercessionSearch('');
                setIntercessionCategory('all');
                updateIntercesionUrl({ q: null, cat: null }, false);
              }}
              labelSingular={CAUSES_SEARCH_SINGULAR[locale] || CAUSES_SEARCH_SINGULAR.es}
              labelPlural={CAUSES_SEARCH_PLURAL[locale] || CAUSES_SEARCH_PLURAL.es}
            />
          </div>

          {filteredGlobalCauses.length === 0 ? (
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-white/10 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#E5C158]">
                <Search size={22} className="opacity-85" />
              </div>
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed break-words">
                {(NO_CAUSES_FOUND_MSG[locale] || NO_CAUSES_FOUND_MSG.es)(intercessionSearch)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIntercessionSearch('');
                  setIntercessionCategory('all');
                  updateIntercesionUrl({ q: null, cat: null }, false);
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#3F3F46] dark:text-[#E4E4E7] border border-black/10 dark:border-white/15 transition-colors cursor-pointer"
              >
                {CLEAR_SEARCH_LABEL[locale] || CLEAR_SEARCH_LABEL.es}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
              {filteredGlobalCauses.map((cause, index) => {
                const localized = getLocalizedOfficialCause(cause, locale);
                const catLabel = categoryLabels[cause.category_key] || categoryLabels.church_mission;
                const isHighlighted = highlightedTargetId === cause.id;
                return (
                  <div
                    id={`intercesion-item-${cause.id}`}
                    key={cause.id}
                    style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                    className={`search-result-item bg-[#F3EFE6] dark:bg-[#27272A] border rounded-2xl p-5 sm:p-6 transition-all relative shadow-sm flex flex-col justify-between h-full overflow-hidden ${
                      isHighlighted
                        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.28)]'
                        : 'border-[#E5DFD3] dark:border-[#3F3F46]/60 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                        <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md border border-[#78530D]/25 dark:border-[#D4AF37]/25">
                          {catLabel}
                        </span>
                        <div className="flex items-center gap-2 ml-auto">
                          <span className="text-sm sm:text-base font-mono lining-nums tabular-nums text-[#3F3F46] dark:text-[#E4E4E7] flex items-center gap-1.5">
                            <Users size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                            <strong>{(cause.prayers_count ?? 0).toLocaleString()}</strong> {t('faithful_united', commDict.faithful_united)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleReportPublicIntention(cause.id)}
                            className="px-2 py-1 rounded-lg text-xs sm:text-sm font-medium text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                            title={t('report_title', commDict.report_title)}
                          >
                            <Flag size={12} className="shrink-0" />
                            <span>{t('report_btn', commDict.report_btn)}</span>
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 flex-grow mb-4">
                        <h3 className="font-serif text-xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-2 leading-snug break-words">
                          <SearchHighlight text={localized.title} query={intercessionSearch} />
                        </h3>
                        <p className="text-base sm:text-lg text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                          <SearchHighlight text={localized.description} query={intercessionSearch} />
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#3F3F46]/40 space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          openCommitmentTarget({
                            id: cause.id,
                            title: localized.title,
                            category: cause.category_key,
                            description: localized.description,
                          })
                        }
                        className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-2.5 px-3 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-98 shadow-sm inline-flex items-center justify-center text-center gap-2 cursor-pointer"
                      >
                        <Flame size={15} className="shrink-0 text-[#111113]" />
                        <span>{t('join_prayer_btn', commDict.join_prayer_btn || commDict.join_prayer)}</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleShareById(cause.id, localized.title)}
                          className="bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/15 text-[#111113] dark:text-[#F4F4F5] font-semibold py-2 px-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                          title={t('share_btn', commDict.share_btn || commDict.share)}
                        >
                          <Share2 size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{t('share_btn', commDict.share_btn || commDict.share)}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.lumenpax.org';
                            const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(cause.id)}`;
                            setQrModalData({
                              isOpen: true,
                              title: localized.title,
                              subtitle: t('tab_holy_father', commDict.tab_holy_father),
                              url: shareUrl,
                            });
                          }}
                          title={t('qr_btn', commDict.qr_btn)}
                          className="bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/15 text-[#78530D] dark:text-[#E5C158] font-semibold py-2 px-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                        >
                          <QrCode size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{t('qr_btn', commDict.qr_btn)}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* CONTENIDO PESTAÑA 2: MIS INTENCIONES & CÍRCULOS */}
      {activeTab === 'personal' && (
        <div className="space-y-8">
          {/* SECCIÓN A: INTENCIONES PERSONALES (En mi Altar - localStorage) */}
          <section id="intercesion-mias-section" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2">
                  <Flame size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{commDict.intentions_in_altar}</span>
                </h2>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {commDict.intentions_in_altar_desc}
                </p>
              </div>
            </div>

            {personalIntentions.length === 0 ? (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] rounded-2xl p-6 text-center space-y-2">
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">{commDict.no_personal_intentions}</p>
                <button
                  type="button"
                  onClick={() => openNewModal('personal_form', true)}
                  className="text-sm text-[#78530D] dark:text-[#E5C158] font-bold uppercase tracking-wider hover:underline inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus size={14} className="shrink-0" />
                  <span>{stripPlusPrefix(t('add_personal_intention', commDict.add_personal_intention))}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
                {personalIntentions.map((intent) => {
                  const catLabel = categoryLabels[intent.category] || categoryLabels.health;
                  const isGrace = Boolean(intent.is_granted);

                  return (
                    <div
                      key={intent.id}
                      className={`bg-[#F3EFE6] dark:bg-[#27272A] rounded-xl p-4 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden ${isGrace
                          ? 'border border-[#78530D] dark:border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.14)] ring-1 ring-[#D4AF37]/30'
                          : 'border border-[#E5DFD3] dark:border-[#3F3F46]'
                        }`}
                    >
                      <div>
                        {/* Etiqueta superior de Gracia Concedida */}
                        {isGrace && (
                          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 px-3 py-1 rounded-full animate-in fade-in mb-2">
                            <Sparkles size={13} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
                            <span>{stripUiSymbolPrefix(commDict.grace_granted_badge || GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es)}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded">
                            {catLabel}
                          </span>
                          <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] lining-nums tabular-nums">
                            {new Date(intent.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 flex-grow my-3">
                        <p className="text-base italic font-serif text-[#111113] dark:text-[#F4F4F5] leading-relaxed break-words">
                          &quot;{intent.text}&quot;
                        </p>
                      </div>

                      <div className="mt-auto pt-3 border-t border-[#E5DFD3] dark:border-[#3F3F46]/40 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          {/* Botón discreto con borde dorado para declarar gracia */}
                          <button
                            type="button"
                            onClick={() => handleToggleGracePersonal(intent.id)}
                            className={`py-2 px-2.5 rounded-xl border text-xs sm:text-sm font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 leading-tight ${isGrace
                                ? 'border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158]'
                                : 'border-[#78530D]/50 dark:border-[#D4AF37]/50 hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] hover:bg-[#D4AF37]/10 bg-transparent'
                              }`}
                            title={isGrace ? stripUiSymbolPrefix(commDict.grace_granted_badge || locFallback.grace_granted_badge) : (commDict.declare_grace_btn || locFallback.declare_grace_btn)}
                          >
                            <Flame size={13} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
                            <span>
                              {isGrace
                                ? stripUiSymbolPrefix((GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declared)
                                : (commDict.declare_grace_btn || (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declare)}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSharePersonalViral(intent)}
                            className={`py-2 px-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center text-center gap-1.5 transition-colors cursor-pointer leading-tight ${isGrace
                                ? 'bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] border-[#D4AF37] font-bold shadow-sm'
                                : 'bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border-[#E5DFD3] dark:border-white/15 text-[#111113] dark:text-[#F4F4F5]'
                              }`}
                            title={isGrace ? (commDict.testimony_btn || locFallback.testimony_btn) : (commDict.invite_to_pray_btn || locFallback.invite_to_pray_btn)}
                          >
                            {isGrace ? <Sparkles size={13} className="text-[#111113] shrink-0" /> : <Share2 size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />}
                            <span>{isGrace ? (commDict.testimony_btn || locFallback.testimony_btn) : (commDict.invite_to_pray_btn || locFallback.invite_to_pray_btn)}</span>
                          </button>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] pt-0.5">
                          <Lock size={12} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{commDict.text_protected_device}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* SECCIÓN B: CÍRCULOS CERRADOS DE ORACIÓN (Custodios & Invitaciones) */}
          <section id="intercesion-circulos-section" className="space-y-4 pt-2 border-t border-[#E5DFD3] dark:border-[#27272A]">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2">
                  <Shield size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{commDict.closed_circles}</span>
                </h2>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {commDict.closed_circles_desc}
                </p>
              </div>

              {isCustodio && joinedCircles.length > 0 && (
                <button
                  type="button"
                  onClick={() => openNewModal('circle_form', true)}
                  className="bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-[#323238] border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider py-1.5 px-3 rounded-lg inline-flex items-center justify-center text-center gap-2 cursor-pointer"
                >
                  <Plus size={14} className="shrink-0" />
                  <span>{stripPlusPrefix(t('open_circle_btn', commDict.open_circle_btn))}</span>
                </button>
              )}
            </div>

            {joinedCircles.length === 0 ? (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] rounded-2xl p-6 text-center space-y-3">
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {commDict.no_circles}
                </p>
                {isCustodio ? (
                  <button
                    type="button"
                    onClick={() => openNewModal('circle_form', true)}
                    className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-2.5 px-4 rounded-xl text-sm uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center text-center gap-2"
                  >
                    <Plus size={14} strokeWidth={3} className="shrink-0" />
                    <span>{stripPlusPrefix(t('create_first_circle', commDict.create_first_circle))}</span>
                  </button>
                ) : (
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] max-w-md mx-auto leading-relaxed">
                    {commDict.closed_circles_desc}
                  </p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
                {joinedCircles.map((circle) => {
                  const catLabel = categoryLabels[circle.category_key] || categoryLabels.family_peace;
                  const isGrace = Boolean(circle.is_granted || grantedCircleIds.includes(circle.id));
                  const isHighlighted = highlightedTargetId === circle.id;

                  return (
                    <div
                      id={`intercesion-item-${circle.id}`}
                      key={circle.id}
                      className={`rounded-2xl p-5 relative shadow-md transition-all duration-300 flex flex-col justify-between h-full overflow-hidden ${isHighlighted
                          ? 'border-2 border-[#D4AF37] bg-[#F3EFE6] dark:bg-[#27272A] ring-2 ring-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.3)]'
                          : isGrace
                          ? 'border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/10 dark:bg-[#D4AF37]/10 shadow-[0_0_30px_rgba(212,175,55,0.25)] ring-1 ring-[#D4AF37]/40'
                          : 'border-2 border-[#78530D]/35 dark:border-[#D4AF37]/40 bg-[#F3EFE6] dark:bg-[#27272A]'
                        }`}
                    >
                      <div>
                        {/* Etiqueta superior de Gracia Concedida */}
                        {isGrace && (
                          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/45 px-3 py-1 rounded-full animate-in fade-in mb-2 shadow-2xs">
                            <Sparkles size={13} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
                            <span>{stripUiSymbolPrefix(commDict.grace_granted_badge || GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es)}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                          <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded border border-[#78530D]/30 dark:border-[#D4AF37]/30">
                            {catLabel} · {t('closed_circles', commDict.closed_circles)}
                          </span>
                          <div className="flex items-center gap-3 text-sm font-mono lining-nums tabular-nums ml-auto">
                            <span className="flex items-center gap-1 text-[#111113] dark:text-[#E4E4E7]">
                              <Flame size={13} className="text-[#78530D] dark:text-[#D4AF37] fill-[#78530D] dark:fill-[#D4AF37]" />
                              <strong>{circle.candles_count ?? 0}</strong> {t('cirios', dict?.Altar?.cirio || locFallback.cirios)}
                            </span>
                            <span className="flex items-center gap-1 text-[#111113] dark:text-[#E4E4E7]">
                              <Users size={13} className="text-[#78530D] dark:text-[#D4AF37]" />
                              <strong>{circle.prayers_count ?? 0}</strong> {t('united', commDict.faithful_united || locFallback.united)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleReportPublicIntention(circle.id)}
                              className="px-2 py-1 rounded-lg text-xs sm:text-sm font-medium text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                              title={t('report_title', commDict.report_title)}
                            >
                              <Flag size={12} className="shrink-0" />
                              <span>{t('report_btn', commDict.report_btn)}</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex-1 flex-grow mb-2">
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-1 break-words">
                            {circle.title}
                          </h3>
                          {circle.description && (
                            <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                              {circle.description}
                            </p>
                          )}
                        </div>

                        {/* Capilla Iluminada */}
                        {renderCapillaIluminada(circle)}

                        {/* Botón para Declarar Gracia Concedida / Acción de Gracias */}
                        <div className="pt-1 mb-2">
                          <button
                            type="button"
                            onClick={() => handleDeclareGraceCircle(circle.id)}
                            className={`py-1.5 px-3 rounded-lg border text-xs sm:text-sm font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 leading-tight ${isGrace
                                ? 'border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold shadow-2xs'
                                : 'border-[#78530D]/50 dark:border-[#D4AF37]/50 hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] hover:bg-[#D4AF37]/10 bg-transparent'
                              }`}
                          >
                            {isGrace ? (
                              <Check size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                            ) : (
                              <Sparkles size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                            )}
                            <span>
                              {isGrace
                                ? stripUiSymbolPrefix(commDict.grace_granted_badge || (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declared)
                                : stripUiSymbolPrefix(commDict.declare_grace_action || commDict.declare_grace_btn || (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declare)}
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#3F3F46]/40 space-y-2">
                        <button
                          type="button"
                          onClick={() =>
                            openCommitmentTarget({
                              id: circle.id,
                              title: circle.title,
                              category: circle.category_key,
                              description: circle.description,
                              isCircle: true,
                            })
                          }
                          className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-2.5 px-3 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-98 shadow-sm inline-flex items-center justify-center text-center gap-2 cursor-pointer"
                        >
                          <Flame size={15} className="shrink-0 text-[#111113]" />
                          <span>{t('join_circle_btn', commDict.join_prayer_btn || locFallback.join_circle_btn)}</span>
                        </button>

                        {/* Botón de Relevo / Gratitud conectado exclusivamente a Web Share API */}
                        <button
                          type="button"
                          onClick={() => handleShareById(circle.id, circle.title, isGrace, true)}
                          className={`w-full py-2.5 px-3 rounded-xl text-sm uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2 cursor-pointer font-bold text-center active:scale-98 shadow-xs ${
                            isGrace
                              ? 'bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold border border-[#D4AF37]'
                              : 'bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158]'
                          }`}
                        >
                          {isGrace ? (
                            <>
                              <Sparkles size={15} className="text-[#111113] shrink-0" />
                              <span>{dict.Community?.testimony_btn || commDict.testimony_btn || locFallback.testimony_btn}</span>
                            </>
                          ) : (
                            <>
                              <Flame size={15} className="text-[#78530D] dark:text-[#D4AF37] fill-[#78530D] dark:fill-[#D4AF37] shrink-0 animate-pulse" />
                              <span>{stripUiSymbolPrefix(dict.Community?.relay_btn) || RELAY_BTN_FALLBACKS[locale] || RELAY_BTN_FALLBACKS.es}</span>
                            </>
                          )}
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleShareById(circle.id, circle.title, isGrace, true)}
                            className="py-2 px-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer font-semibold text-center bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/15 text-[#111113] dark:text-[#F4F4F5]"
                          >
                            <Share2 size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                            <span>{t('invite_to_pray_btn', commDict.invite_to_pray_btn || 'Invitar a orar')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.lumenpax.org';
                              const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(circle.id)}${isGrace ? '&grace=1' : ''}`;
                              setQrModalData({
                                isOpen: true,
                                title: circle.title,
                                subtitle: isGrace ? (commDict.testimony_btn || 'Acción de Gracias') : (commDict.closed_circles || 'Círculo Cerrado'),
                                url: shareUrl,
                              });
                            }}
                            title={t('qr_btn', commDict.qr_btn)}
                            className="py-2 px-2.5 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                          >
                            <QrCode size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                            <span>{t('qr_btn', commDict.qr_btn || 'Código QR')}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* MODAL: NUEVA INTENCIÓN CON BIFURCACIÓN INTELIGENTE */}
      {newModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#E5DFD3] dark:border-[#27272A] w-full max-w-lg rounded-t-3xl md:rounded-2xl p-6 sm:p-7 relative shadow-2xl space-y-5 animate-in slide-in-from-bottom-6 duration-200 max-h-[92vh] overflow-y-auto">
            {/* PASO 1: BIFURCACIÓN */}
            {newModalStep === 'choose' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 w-full mb-4">
                  <div className="space-y-1 min-w-0">
                    <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] block">
                      {ui.choose_badge}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                      {ui.choose_type_title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeNewModal}
                    className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={accessibilityDict.close_dialog || 'Cerrar'}
                  >
                    <X size={18} />
                  </button>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                  {ui.choose_type_desc}
                </p>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  {/* Opción A: Intención Personal */}
                  <button
                    type="button"
                    onClick={() => changeNewModalStep('personal_form')}
                    className="text-left bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323238] border border-[#E5DFD3] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37]/50 rounded-xl p-4 transition-all space-y-1.5 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-base text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] flex items-center gap-2">
                        <Flame size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                        <span>{ui.personal_opt_title}</span>
                      </span>
                      <span className="text-xs sm:text-sm uppercase font-bold bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] px-2 py-0.5 rounded shrink-0">
                        {ui.personal_opt_badge}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                      {ui.personal_opt_desc}
                    </p>
                  </button>

                  {/* Opción B: Círculo Cerrado */}
                  <button
                    type="button"
                    onClick={() => {
                      if (isCustodio) {
                        changeNewModalStep('circle_form');
                      } else {
                        changeNewModalStep('non_custodian_notice');
                      }
                    }}
                    className="text-left bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323238] border-2 border-[#78530D]/40 dark:border-[#D4AF37]/50 hover:border-[#78530D] dark:hover:border-[#D4AF37] rounded-xl p-4 transition-all space-y-1.5 cursor-pointer group relative shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-base text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] flex items-center gap-2">
                        <Shield size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                        <span>{ui.circle_opt_title}</span>
                      </span>
                      <span className="text-xs sm:text-sm uppercase font-bold bg-[#D4AF37] text-[#111113] px-2 py-0.5 rounded font-mono shrink-0">
                        {ui.circle_opt_badge}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                      {ui.circle_opt_desc}
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2A: FORMULARIO PERSONAL */}
            {newModalStep === 'personal_form' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 w-full mb-4">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => changeNewModalStep('choose')}
                      className="text-sm text-[#78530D] dark:text-[#E5C158] hover:underline mb-1 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {ui.back_btn}
                    </button>
                    <h3 className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                      {ui.personal_form_title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeNewModal}
                    className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={accessibilityDict.close_dialog || 'Cerrar'}
                  >
                    <X size={18} />
                  </button>
                </div>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {ui.personal_form_subtitle}
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block mb-1">
                      {ui.category_label}
                    </label>
                    <select
                      value={personalCat}
                      onChange={(e) => setPersonalCat(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none"
                    >
                      {CANONICAL_CATEGORIES.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {categoryLabels[catKey] || catKey}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block mb-1">
                      {ui.reason_label}
                    </label>
                    <textarea
                      value={personalText}
                      onChange={(e) => setPersonalText(e.target.value)}
                      rows={3}
                      placeholder={ui.personal_placeholder}
                      maxLength={180}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl p-3 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={!personalText.trim()}
                    onClick={handleSavePersonal}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] disabled:opacity-40 text-[#111113] font-bold py-3 px-4 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-98 shadow-md inline-flex items-center justify-center text-center gap-2 cursor-pointer"
                  >
                    <Flame size={16} className="shrink-0" />
                    <span className="leading-none">{ui.save_to_altar_btn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2B: FORMULARIO CÍRCULO CERRADO (CUSTODIOS) */}
            {newModalStep === 'circle_form' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 w-full mb-4">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => changeNewModalStep('choose')}
                      className="text-sm text-[#78530D] dark:text-[#E5C158] hover:underline mb-1 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {ui.back_btn}
                    </button>
                    <h3 className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2">
                      <Shield size={20} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span>{ui.circle_form_title}</span>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeNewModal}
                    className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={accessibilityDict.close_dialog || 'Cerrar'}
                  >
                    <X size={18} />
                  </button>
                </div>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {ui.circle_form_desc}
                </p>

                {circleError && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-500/40 text-red-800 dark:text-red-200 text-sm rounded-xl">
                    {circleError}
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block mb-1">
                      {ui.category_label}
                    </label>
                    <select
                      value={circleCat}
                      onChange={(e) => setCircleCat(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none"
                    >
                      {CANONICAL_CATEGORIES.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {categoryLabels[catKey] || catKey}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block mb-1">
                      {ui.circle_title_label}
                    </label>
                    <input
                      type="text"
                      value={circleTitle}
                      onChange={(e) => setCircleTitle(e.target.value)}
                      maxLength={100}
                      placeholder={ui.circle_title_placeholder}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block mb-1">
                      {ui.circle_desc_label}
                    </label>
                    <textarea
                      value={circleDesc}
                      onChange={(e) => setCircleDesc(e.target.value)}
                      rows={3}
                      placeholder={ui.circle_desc_placeholder}
                      maxLength={280}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl p-3 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block mb-1">
                      {extraTxt.optionalAuthorLabel}
                    </label>
                    <input
                      type="text"
                      value={circleAuthor}
                      onChange={(e) => setCircleAuthor(e.target.value)}
                      maxLength={60}
                      placeholder={extraTxt.optionalAuthorPlaceholder}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={circleSaving || !circleTitle.trim()}
                    onClick={handleCreateClosedCircle}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] disabled:opacity-40 text-[#111113] font-bold py-3.5 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-98 shadow-md inline-flex items-center justify-center text-center gap-2 cursor-pointer"
                  >
                    <Shield size={16} className="shrink-0" />
                    <span>{circleSaving ? ui.circle_opening : ui.circle_create_btn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2C: AVISO PASTORAL PARA NO CUSTODIOS */}
            {newModalStep === 'non_custodian_notice' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 w-full mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                      <Shield size={20} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] block">
                        {ui.communion_custody}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                        {ui.circle_opt_title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closeNewModal}
                    className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={accessibilityDict.close_dialog || 'Cerrar'}
                  >
                    <X size={18} />
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                  {ui.custodians_notice_p1}
                </p>

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => changeNewModalStep('circle_form')}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 px-4 rounded-xl text-sm uppercase tracking-wider text-center transition-all active:scale-98 shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame size={15} className="shrink-0" />
                    <span>{ui.open_circle_free_btn}</span>
                  </button>

                  <Link
                    href={`/${locale}/ajustes?action=restore`}
                    className="w-full bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-[#323238] border border-[#E5DFD3] dark:border-white/15 text-[#111113] dark:text-[#F4F4F5] hover:text-black dark:hover:text-white font-medium py-3 px-4 rounded-xl text-sm uppercase tracking-wider text-center transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <KeyRound size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                    <span>{ui.enter_key_btn}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => changeNewModalStep('personal_form')}
                    className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white underline pt-1 text-center cursor-pointer"
                  >
                    {ui.continue_personal_btn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM SHEET DE COMPROMISO DE ORACIÓN */}
      {commitmentSheetOpen && selectedTarget && (
        <div className="fixed inset-0 z-[130] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#E5DFD3] dark:border-[#27272A] w-full max-w-md md:max-w-lg rounded-t-3xl md:rounded-2xl p-6 sm:p-7 relative shadow-2xl space-y-5 animate-in slide-in-from-bottom-6 duration-200 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 min-w-0 flex-wrap">
                <Flame size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span className="break-words leading-snug">{categoryLabels[selectedTarget.category] || ui.prayer_intention}</span>
              </span>
              <button
                type="button"
                onClick={closeCommitmentTarget}
                className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label={accessibilityDict.close_dialog || 'Cerrar'}
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug break-words">
                {selectedTarget.title}
              </h3>
              {Boolean(selectedTarget.description && selectedTarget.description.trim()) && (
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed italic font-serif break-words">
                  &quot;{selectedTarget.description?.trim()}&quot;
                </p>
              )}
            </div>

            {selectedTarget.isCircle && (() => {
              const matchingCircle = joinedCircles.find(c => c.id === selectedTarget.id);
              return matchingCircle ? renderCapillaIluminada(matchingCircle) : null;
            })()}

            {selectedTarget.isCircle && (
              <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-[#78530D]/30 dark:border-[#D4AF37]/30 space-y-2">
                <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block">
                  {extraTxt.optionalCommitLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={commitParticipantName}
                    onChange={(e) => setCommitParticipantName(e.target.value)}
                    maxLength={40}
                    placeholder={extraTxt.commitNamePlaceholder}
                    className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3 py-2 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none"
                  />
                  <input
                    type="text"
                    value={commitParticipantRole}
                    onChange={(e) => setCommitParticipantRole(e.target.value)}
                    maxLength={30}
                    placeholder={extraTxt.commitRolePlaceholder}
                    className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3 py-2 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none"
                  />
                </div>
              </div>
            )}

            <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7]">
              {ui.commitment_title}
            </p>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {/* Opción 1: Encender Cirio */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('cirio')}
                className="w-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323238] border border-[#78530D]/40 dark:border-[#D4AF37]/50 hover:border-[#78530D] dark:hover:border-[#D4AF37] rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                    <Flame size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] block break-words">
                      {ui.commit_candle_title}
                    </span>
                    <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] break-words">
                      {ui.commit_candle_desc}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              </button>

              {/* Opción 2: Santo Rosario */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('rosario')}
                className="w-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323238] border border-[#E5DFD3] dark:border-[#3F3F46] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                    <RosaryIcon size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] block break-words">
                      {ui.commit_rosary_title}
                    </span>
                    <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] break-words">
                      {ui.commit_rosary_desc}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#3F3F46] dark:text-[#E4E4E7] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] shrink-0" />
              </button>

              {/* Opción 3: Novenario */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('novena')}
                className="w-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323238] border border-[#E5DFD3] dark:border-[#3F3F46] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                    <CalendarClock size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] block break-words">
                      {ui.commit_novena_title}
                    </span>
                    <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] break-words">
                      {ui.commit_novena_desc}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#3F3F46] dark:text-[#E4E4E7] group-hover:text-[#78530D] dark:group-hover:text-[#E5C158] shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}
      {/* DIÁLOGO DE CONFLICTO: CIRIO ACTIVO EN EL ALTAR */}
      {candleConflictOpen && activeCandle && pendingCommitTarget && (() => {
        const remaining = getRemainingCandleTime(activeCandle, nowMs);
        const currentClean = sanitizeIntentionTitle(activeCandle.intentionTitle);
        const nextClean = sanitizeIntentionTitle(pendingCommitTarget.title) || pendingCommitTarget.title;
        const remainingLabel = (altarDict.vigil_remaining || conflictTxt.candleRemaining)
          .replace('{days}', String(remaining.days))
          .replace('{hours}', String(remaining.hours));

        return (
          <div
            className="fixed inset-0 z-[135] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="intercesion-candle-conflict-title"
          >
            <div className="fixed inset-0" onClick={handleReturnToCommitmentSheet} aria-hidden="true" />
            <div className="relative z-10 w-full max-w-md bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#27272A] rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col gap-5 animate-in zoom-in-95 duration-200">
              <div className="flex items-start justify-between gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Flame size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
                  </div>
                  <div className="min-w-0">
                    <h3
                      id="intercesion-candle-conflict-title"
                      className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#D4AF37] leading-snug"
                    >
                      {conflictTxt.candleConflictTitle}
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3F3F46] dark:text-[#E4E4E7] mt-0.5 lining-nums tabular-nums">
                      <Clock size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span>{remainingLabel}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReturnToCommitmentSheet}
                  className="w-9 h-9 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E5DFD3] dark:hover:bg-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#3F3F46] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label={accessibilityDict.close_dialog || 'Cerrar'}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3">
                {currentClean && (
                  <div className="rounded-2xl bg-[#F3EFE6] dark:bg-[#121214] border border-[#D6CFC2] dark:border-[#27272A] p-4">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#D4AF37] block mb-1">
                      {conflictTxt.candleCurrentLabel}
                    </span>
                    <p className="font-serif text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed break-words">
                      {currentClean}
                    </p>
                  </div>
                )}

                <div className="rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/35 p-4">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] block mb-1">
                    {conflictTxt.candleNewLabel}
                  </span>
                  <p className="font-serif text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed break-words">
                    {nextClean}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleReturnToCommitmentSheet}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C59F2D] text-[#111113] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2"
                >
                  <Flame size={16} className="text-[#111113] shrink-0" />
                  <span>{conflictTxt.candleKeepBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => finalizeCandleCommit(pendingCommitTarget)}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#3F3F46] border border-[#D6CFC2] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] font-semibold text-sm transition-all active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <RefreshCw size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{conflictTxt.candleReplaceBtn}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* DIÁLOGO DE CONFLICTO: ROSARIO EN CURSO */}
      <ActiveRosaryResumeModal
        isOpen={rosaryConflictOpen}
        onClose={handleReturnToCommitmentSheet}
        activeRosary={activeRosary}
        onResume={() => {
          resetCommitmentInputs();
          router.push(`/${locale}/rezo`);
        }}
        onRestart={() => {
          if (pendingCommitTarget) {
            void finalizeRosaryCommit(pendingCommitTarget);
          }
        }}
        dict={{
          ...altarDict,
          rosary_active_resume: conflictTxt.rosaryResumeBtn,
          rosary_active_restart: conflictTxt.rosaryNewBtn,
        }}
        accessibilityDict={accessibilityDict}
      />

      {/* DIÁLOGO DE CONFLICTO: NOVENA ACTIVA */}
      <ActiveNovenaConflictModal
        isOpen={novenaConflictOpen}
        onClose={handleReturnToCommitmentSheet}
        activeNovena={activeNovena}
        locale={locale}
        onContinue={() => {
          resetCommitmentInputs();
          router.push(`/${locale}/novena?step=prayer`);
        }}
        onAbandonAndStartNew={() => {
          setNovenaConflictOpen(false);
          setNovenaSetupOpen(true);
        }}
        dict={altarDict}
        accessibilityDict={accessibilityDict}
      />

      {/* MODAL DE CONFIGURACIÓN DE NOVENA (SANTO + MODALIDAD) */}
      {novenaSetupOpen && pendingCommitTarget && (
        <div
          className="fixed inset-0 z-[135] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intercesion-novena-setup-title"
        >
          <div className="fixed inset-0" onClick={handleReturnToCommitmentSheet} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-md bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#27272A] rounded-t-3xl sm:rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col gap-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                  <CalendarClock size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
                </div>
                <h3
                  id="intercesion-novena-setup-title"
                  className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#D4AF37] leading-snug"
                >
                  {conflictTxt.novenaSetupTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleReturnToCommitmentSheet}
                className="w-9 h-9 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E5DFD3] dark:hover:bg-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#3F3F46] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label={accessibilityDict.close_dialog || 'Cerrar'}
              >
                <X size={18} />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F3EFE6] dark:bg-[#121214] border border-[#D6CFC2] dark:border-[#27272A] p-4">
              <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#D4AF37] block mb-1">
                {conflictTxt.novenaIntentionLabel}
              </span>
              <p className="font-serif text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed break-words">
                {sanitizeIntentionTitle(pendingCommitTarget.title) || pendingCommitTarget.title}
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="intercesion-novena-saint"
                className="text-xs uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block"
              >
                {conflictTxt.novenaSaintLabel}
              </label>
              <select
                id="intercesion-novena-saint"
                value={novenaSaintId}
                onChange={(e) => setNovenaSaintId(e.target.value)}
                className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#3F3F46] focus:border-[#78530D] dark:focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none font-serif"
              >
                {CANONICAL_NOVENA_SAINTS.map((saint) => (
                  <option key={saint.id} value={saint.id}>
                    {getLocalizedNovenaSaintName(saint.id, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#3F3F46] dark:text-[#E4E4E7] block">
                {conflictTxt.novenaModeLabel}
              </span>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setNovenaMode('prayer_only')}
                  className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                    novenaMode === 'prayer_only'
                      ? 'bg-[#D4AF37]/15 border-[#78530D] dark:border-[#D4AF37]'
                      : 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#E5DFD3] dark:border-[#3F3F46]'
                  }`}
                >
                  <span className="font-serif font-bold text-sm text-[#111113] dark:text-[#F4F4F5] block">
                    {conflictTxt.novenaModePrayerOnly}
                  </span>
                  <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7]">
                    {conflictTxt.novenaModePrayerOnlyDesc}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setNovenaMode('rosary_plus_novena')}
                  className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                    novenaMode === 'rosary_plus_novena'
                      ? 'bg-[#D4AF37]/15 border-[#78530D] dark:border-[#D4AF37]'
                      : 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#E5DFD3] dark:border-[#3F3F46]'
                  }`}
                >
                  <span className="font-serif font-bold text-sm text-[#111113] dark:text-[#F4F4F5] block">
                    {conflictTxt.novenaModeRosaryPlus}
                  </span>
                  <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7]">
                    {conflictTxt.novenaModeRosaryPlusDesc}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmStartNovena}
              className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C59F2D] text-[#111113] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2"
            >
              <CalendarClock size={16} className="text-[#111113] shrink-0" />
              <span>{conflictTxt.novenaStartBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL LITÚRGICO DE CÓDIGO QR PARA GRUPOS Y PARROQUIAS */}
      <LiturgicalQrModal
        isOpen={qrModalData.isOpen}
        onClose={() => setQrModalData((prev) => ({ ...prev, isOpen: false }))}
        title={qrModalData.title}
        subtitle={qrModalData.subtitle}
        url={qrModalData.url}
      />
    </main>
  );
}
