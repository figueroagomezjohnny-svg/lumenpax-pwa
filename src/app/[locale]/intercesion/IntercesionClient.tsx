"use client";

import { safeGetItem, safeSetItem } from '@/lib/safeStorage';
import { useState, useEffect, useMemo, useCallback } from 'react';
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
} from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import LiturgicalQrModal from '@/components/LiturgicalQrModal';
import SearchFeedbackBar from '@/components/SearchFeedbackBar';
import SearchHighlight from '@/components/SearchHighlight';
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation';
import { useScrollLock } from '@/lib/scrollLock';
import { getClientUserToken } from '@/lib/altarSync';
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

export const GRATITUDE_SHARE_MESSAGES: Record<string, string> = {
  es: 'Damos gracias a Dios por los frutos de esta oración en LumenPax. Únete a nuestra alabanza aquí:',
  en: 'We give thanks to God for the fruits of this prayer on LumenPax. Join our praise here:',
  pt: 'Damos graças a Deus pelos frutos desta oração no LumenPax. Junte-se ao nosso louvor aqui:',
  it: 'Rendiamo grazie a Dio per i frutti di questa preghiera su LumenPax. Unisciti alla nostra lode qui:',
  fr: 'Nous rendons grâce à Dieu pour les fruits de cette prière sur LumenPax. Rejoignez notre louange ici :',
  pl: 'Dziękujemy Bogu za owoce tej modlitwy w LumenPax. Dołącz do naszego dziękczynienia tutaj:',
  de: 'Wir danken Gott für die Früchte dieses Gebets auf LumenPax. Schließe dich unserem Lobpreis hier an:',
  tl: 'Nagpapasalamat kami sa Diyos para sa mga bunga ng panalanging ito sa LumenPax. Makiisa sa aming papuri dito:',
};

export const GRACE_ANSWERED_BADGE: Record<string, string> = {
  es: '🕊️ Acción de Gracias',
  en: '🕊️ Thanksgiving',
  pt: '🕊️ Ação de Graças',
  it: '🕊️ Ringraziamento',
  fr: '🕊️ Action de Grâce',
  pl: '🕊️ Dziękczynienie',
  de: '🕊️ Danksagung',
  tl: '🕊️ Pasasalamat',
};

export const GRACE_BTN_TEXT: Record<string, { declare: string; declared: string }> = {
  es: { declare: 'Testimoniar Gracia', declared: '✓ Gracia Concedida' },
  en: { declare: 'Testify Grace', declared: '✓ Grace Granted' },
  pt: { declare: 'Testemunhar Graça', declared: '✓ Graça Concedida' },
  it: { declare: 'Testimoniare Grazia', declared: '✓ Grazia Concessa' },
  fr: { declare: 'Témoigner d’une Grâce', declared: '✓ Grâce Accordée' },
  pl: { declare: 'Świadectwo Łaski', declared: '✓ Łaska Otrzymana' },
  de: { declare: 'Gnade bezeugen', declared: '✓ Gnade empfangen' },
  tl: { declare: 'Magpatotoo sa Biyaya', declared: '✓ Ipinagkaloob' },
};

const BROTHER_IN_FAITH: Record<string, string> = {
  es: 'Un hermano en la fe',
  en: 'A brother in faith',
  pt: 'Um irmão na fé',
  it: 'Un fratello nella fede',
  fr: 'Un frère dans la foi',
  pl: 'Brat w wierze',
  de: 'Ein Glaubensbruder',
  tl: 'Isang kapatid sa pananampalataya'
};

const INTERCESSION_FALLBACKS: Record<string, Record<string, string>> = {
  es: {
    page_title: "Intercesión",
    page_subtitle: "Unidos en la súplica ante el Altar. Participa en las causas universales de la Iglesia o acompaña las intenciones fraternas de tu círculo.",
    new_intention_btn: "+ Nueva Intención",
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
    grace_granted_badge: "✓ Gracia Concedida",
    cirios: "cirios",
    united: "unidos",
    join_circle_btn: "Unirme al Círculo",
    holy_father_desc: "Únete en oración a cada llamado urgente, alocución y causa oficial emitida por el Santo Padre y la Santa Sede a través de sus medios y canales oficiales. La comunión de los fieles arde ante el Altar junto al Sucesor de Pedro.",
    intentions_in_altar: "Intenciones en mi Altar",
    intentions_in_altar_desc: "Privadas. Custodiadas únicamente en este dispositivo.",
    no_personal_intentions: "Aún no tienes intenciones personales registradas.",
    add_personal_intention: "+ Añadir Intención Personal",
    text_protected_device: "Texto custodiado en tu dispositivo",
    open_circle_btn: "+ Abrir Círculo",
    no_circles: "Actualmente no perteneces a ningún Círculo Cerrado.",
    create_first_circle: "+ Crear mi primer Círculo Cerrado",
    invite_fraternal_title: "Invitación Fraterna de Oración",
    candle_lit_for: "Cirio Encendido por"
  },
  en: {
    page_title: "Intercession",
    page_subtitle: "United in supplication before the Altar. Participate in the universal causes of the Church or accompany the fraternal intentions of your circle.",
    new_intention_btn: "+ New Intention",
    tab_holy_father: "Appeals of the Holy Father & Holy See",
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
    grace_granted_badge: "✓ Grace Granted",
    cirios: "candles",
    united: "united",
    join_circle_btn: "Join Circle",
    holy_father_desc: "Join in prayer with every urgent appeal, address and official cause issued by the Holy Father and the Holy See. The communion of the faithful burns before the Altar alongside the Successor of Peter.",
    intentions_in_altar: "Intentions on my Altar",
    intentions_in_altar_desc: "Private. Kept solely on this device.",
    no_personal_intentions: "You have no personal intentions registered yet.",
    add_personal_intention: "+ Add Personal Intention",
    text_protected_device: "Text kept on your device",
    open_circle_btn: "+ Open Circle",
    no_circles: "You do not currently belong to any Closed Circle.",
    create_first_circle: "+ Create my first Closed Circle",
    invite_fraternal_title: "Fraternal Prayer Invitation",
    candle_lit_for: "Candle Lit for"
  },
  it: {
    page_title: "Intercessione",
    page_subtitle: "Uniti nella supplica davanti all'Altare. Partecipa alle cause universali della Chiesa o accompagna le intenzioni fraterne del tuo cerchio.",
    new_intention_btn: "+ Nuova Intenzione",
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
    grace_granted_badge: "✓ Grazia Concessa",
    cirios: "ceri",
    united: "uniti",
    join_circle_btn: "Unisciti al Cerchio",
    holy_father_desc: "Unisciti in preghiera a ogni appello urgente, discorso e causa ufficiale diffusa dal Santo Padre e dalla Santa Sede. La comunione dei fedeli arde davanti all'Altare con il Successore di Pietro.",
    intentions_in_altar: "Intenzioni sul mio Altare",
    intentions_in_altar_desc: "Private. Custodite unicamente su questo dispositivo.",
    no_personal_intentions: "Non hai ancora intenzioni personali registrate.",
    add_personal_intention: "+ Aggiungi Intenzione Personale",
    text_protected_device: "Testo custodito sul tuo dispositivo",
    open_circle_btn: "+ Apri Cerchio",
    no_circles: "Attualmente non appartieni a nessun Cerchio Chiuso.",
    create_first_circle: "+ Crea il mio primo Cerchio Chiuso",
    invite_fraternal_title: "Invito Fraterno di Preghiera",
    candle_lit_for: "Cero Acceso per"
  },
  pt: {
    page_title: "Intercessão",
    page_subtitle: "Unidos na súplica diante do Altar. Participe das causas universais da Igreja ou acompanhe as intenções fraternas do seu círculo.",
    new_intention_btn: "+ Nova Intenção",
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
    grace_granted_badge: "✓ Graça Concedida",
    cirios: "velas",
    united: "unidos",
    join_circle_btn: "Entrar no Círculo",
    holy_father_desc: "Una-se em oração a cada apelo urgente, alocução e causa oficial emitida pelo Santo Padre e pela Santa Sé. A comunhão dos fiéis arde diante do Altar junto ao Sucessor de Pedro.",
    intentions_in_altar: "Intenções no meu Altar",
    intentions_in_altar_desc: "Privadas. Guardadas unicamente neste dispositivo.",
    no_personal_intentions: "Você ainda não possui intenções pessoais registradas.",
    add_personal_intention: "+ Adicionar Intenção Pessoal",
    text_protected_device: "Texto guardado no seu dispositivo",
    open_circle_btn: "+ Abrir Círculo",
    no_circles: "Atualmente você não pertence a nenhum Círculo Fechado.",
    create_first_circle: "+ Criar meu primeiro Círculo Fechado",
    invite_fraternal_title: "Convite Fraterno de Oração",
    candle_lit_for: "Vela Acesa por"
  },
  fr: {
    page_title: "Intercession",
    page_subtitle: "Unis dans la supplication devant l'Autel. Participez aux causes universelles de l'Église ou accompagnez les intentions fraternelles de votre cercle.",
    new_intention_btn: "+ Nouvelle Intention",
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
    grace_granted_badge: "✓ Grâce Accordée",
    cirios: "cierges",
    united: "unis",
    join_circle_btn: "Rejoindre le Cercle",
    holy_father_desc: "Unissez-vous dans la prière à chaque appel urgent, discours et cause officielle émis par le Saint-Père et le Saint-Siège. La communion des fidèles brûle devant l'Autel aux côtés du Successeur de Pierre.",
    intentions_in_altar: "Intentions sur mon Autel",
    intentions_in_altar_desc: "Privées. Conservées uniquement sur cet appareil.",
    no_personal_intentions: "Vous n'avez pas encore d'intentions personnelles enregistrées.",
    add_personal_intention: "+ Ajouter une Intention Personnelle",
    text_protected_device: "Texte conservé sur votre appareil",
    open_circle_btn: "+ Ouvrir un Cercle",
    no_circles: "Vous n'appartenez actuellement à aucun Cercle Fermé.",
    create_first_circle: "+ Créer mon premier Cercle Fermé",
    invite_fraternal_title: "Invitation Fraternelle à la Prière",
    candle_lit_for: "Cierge Allumé pour"
  },
  pl: {
    page_title: "Wstawiennictwo",
    page_subtitle: "Zjednoczeni w błaganiu przed Ołtarzem. Weź udział w powszechnych sprawach Kościoła lub towarzysz braterskim intencjom swojego kręgu.",
    new_intention_btn: "+ Nowa Intencja",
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
    grace_granted_badge: "✓ Łaska Otrzymana",
    cirios: "świec",
    united: "zjednoczonych",
    join_circle_btn: "Dołącz do Kręgu",
    holy_father_desc: "Zjednocz się w modlitwie z każdym pilnym apelem, orędziem i oficjalną intencją ogłaszaną przez Ojca Świętego i Stolicę Apostolską. Komunia wiernych płonie przed Ołtarzem wraz z Następcą Piotra.",
    intentions_in_altar: "Intencje na moim Ołtarzu",
    intentions_in_altar_desc: "Prywatne. Przechowywane wyłącznie na tym urządzeniu.",
    no_personal_intentions: "Nie masz jeszcze zarejestrowanych osobistych intencji.",
    add_personal_intention: "+ Dodaj Osobistą Intencję",
    text_protected_device: "Tekst strzeżony na Twoim urządzeniu",
    open_circle_btn: "+ Otwórz Krąg",
    no_circles: "Obecnie nie należysz do żadnego Zamkniętego Kręgu.",
    create_first_circle: "+ Stwórz mój pierwszy Zamknięty Krąg",
    invite_fraternal_title: "Braterskie Zaproszenie do Modlitwy",
    candle_lit_for: "Świeca Zapalona za"
  },
  de: {
    page_title: "Fürbitte",
    page_subtitle: "Vereint im Gebet vor dem Altar. Beteilige dich an den weltweiten Anliegen der Kirche oder begleite die geschwisterlichen Anliegen deines Kreises.",
    new_intention_btn: "+ Neues Anliegen",
    tab_holy_father: "Aufrufe des Heiligen Vaters & Heiligen Stuhls",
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
    grace_granted_badge: "✓ Gnade empfangen",
    cirios: "Kerzen",
    united: "vereint",
    join_circle_btn: "Dem Kreis beitreten",
    holy_father_desc: "Schließe dich im Gebet jedem dringenden Aufruf, jeder Ansprache und jedem offiziellen Anliegen des Heiligen Vaters und des Heiligen Stuhls an. Die Gemeinschaft der Gläubigen brennt vor dem Altar an der Seite des Nachfolgers Petri.",
    intentions_in_altar: "Anliegen auf meinem Altar",
    intentions_in_altar_desc: "Privat. Ausschließlich auf diesem Gerät verwahrt.",
    no_personal_intentions: "Du hast noch keine persönlichen Anliegen eingetragen.",
    add_personal_intention: "+ Persönliches Anliegen hinzufügen",
    text_protected_device: "Text auf deinem Gerät verwahrt",
    open_circle_btn: "+ Kreis eröffnen",
    no_circles: "Du gehörst derzeit keinem geschlossenen Kreis an.",
    create_first_circle: "+ Meinen ersten geschlossenen Kreis gründen",
    invite_fraternal_title: "Brüderliche Gebetseinladung",
    candle_lit_for: "Kerze entzündet für"
  },
  tl: {
    page_title: "Pamamagitan",
    page_subtitle: "Nagkakaisa sa pagsusumamo sa harap ng Dambana. Makibahagi sa mga pangkalahatang adhikaing pansimbahan o samahan ang mga panalangin ng iyong pangkat.",
    new_intention_btn: "+ Bagong Kahilingan",
    tab_holy_father: "Mga Panawagan ng Santo Papa & Banal na Luklukan",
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
    grace_granted_badge: "✓ Biyayang Ipinagkaloob",
    cirios: "kandila",
    united: "nagkakaisa",
    join_circle_btn: "Sumali sa Pangkat",
    holy_father_desc: "Makiisa sa panalangin sa bawat agarang panawagan, talumpati, at opisyal na adhikain ng Santo Papa at ng Banal na Luklukan. Ang pakikipagkaisa ng mga mananampalataya ay nagniningas sa harap ng Dambana kasama ang Kahalili ni Pedro.",
    intentions_in_altar: "Mga Kahilingan sa aking Dambana",
    intentions_in_altar_desc: "Pribado. Iningatan lamang sa aparatong ito.",
    no_personal_intentions: "Wala ka pang naitalang pansariling kahilingan.",
    add_personal_intention: "+ Magdagdag ng Pansariling Kahilingan",
    text_protected_device: "Tekstong iniingatan sa iyong aparato",
    open_circle_btn: "+ Magbukas ng Pangkat",
    no_circles: "Kasalukuyan kang hindi kabilang sa anumang Lihim na Pangkat.",
    create_first_circle: "+ Lumikha ng aking unang Lihim na Pangkat",
    invite_fraternal_title: "Kapatirang Paanyaya sa Panalangin",
    candle_lit_for: "Kandilang Nakasindi para sa"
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
    circle_opt_badge: "Custodios",
    circle_opt_desc: "Genera un enlace privado con contador grupal en vivo para compartir con tu familia o grupo por WhatsApp.",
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
    custodians_notice_p1: "La apertura de Círculos Cerrados con seguimiento en vivo para familiares y comunidades es un fruto reservado a los Custodios de LumenPax. Este cuidado resguarda la reverencia de la oración, evita la saturación técnica y sostiene gratuitamente el altar de comunidades en zonas bajo conflicto armado y emergencia humanitaria.",
    open_circle_free_btn: "Abrir Círculo Cerrado (Acceso Libre)",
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
    circle_opt_badge: "Custodians",
    circle_opt_desc: "Generates a private link with a live group counter to share with your family or group on WhatsApp.",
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
    custodians_notice_p1: "Opening Closed Circles with live tracking for families and communities is reserved for LumenPax Custodians. This care preserves the reverence of prayer and supports altars in crisis areas.",
    open_circle_free_btn: "Open Closed Circle (Free Access)",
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
    circle_opt_badge: "Custódios",
    circle_opt_desc: "Gera um link privado com contador de grupo ao vivo para compartilhar com sua família ou grupo pelo WhatsApp.",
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
    custodians_notice_p1: "A criação de Círculos Fechados é reservada aos Custódios de LumenPax para preservar a reverência da oração e sustentar comunidades em emergência.",
    open_circle_free_btn: "Abrir Círculo Fechado (Acesso Livre)",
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
    circle_opt_badge: "Custodi",
    circle_opt_desc: "Genera un link privato con contatore di gruppo in tempo reale da condividere con la famiglia o il gruppo via WhatsApp.",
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
    custodians_notice_p1: "La creazione di Cerchi Chiusi è riservata ai Custodi di LumenPax per custodire la preghiera e sostenere comunità in zone di emergenza.",
    open_circle_free_btn: "Apri Cerchio Chiuso (Accesso Libero)",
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
    circle_opt_badge: "Gardiens",
    circle_opt_desc: "Génère un lien privé avec compteur de groupe en direct à partager avec votre famille ou groupe sur WhatsApp.",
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
    custodians_notice_p1: "L'ouverture de Cercles Fermés est réservée aux Gardiens de LumenPax pour protéger la prière et soutenir les communautés éprouvées.",
    open_circle_free_btn: "Ouvrir un Cercle Fermé (Accès Libre)",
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
    circle_opt_badge: "Kustosze",
    circle_opt_desc: "Generuje prywatny link z licznikiem grupowym na żywo do udostępnienia rodzinie lub grupie przez WhatsApp.",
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
    custodians_notice_p1: "Tworzenie Zamkniętych Kręgów jest owocem zarezerwowanym dla Kustoszy LumenPax, wspierających modlitwę i ołtarze w strefach kryzysowych.",
    open_circle_free_btn: "Otwórz Zamknięty Krąg (Wolny Dostęp)",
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
    circle_opt_badge: "Kustoden",
    circle_opt_desc: "Erstellt einen privaten Link mit Live-Gruppenzähler zum Teilen mit deiner Familie oder Gruppe über WhatsApp.",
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
    custodians_notice_p1: "Geschlossene Kreise sind den Kustoden von LumenPax vorbehalten, um die Ehrfurcht des Gebets zu wahren und Gemeinschaften in Not zu tragen.",
    open_circle_free_btn: "Geschlossenen Kreis öffnen (Freier Zugang)",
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
    circle_opt_badge: "Mga Katiwala",
    circle_opt_desc: "Bumubuo ng pribadong link na may live na panggrupong bilang upang ibahagi sa iyong pamilya o grupo sa pamamagitan ng WhatsApp.",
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
    custodians_notice_p1: "Ang pagbubukas ng Saradong Pangkat ay nakalaan para sa mga Katiwala ng LumenPax upang mapanatili ang kabanalan ng panalangin at suportahan ang mga dambana sa mga lugar ng krisis.",
    open_circle_free_btn: "Magbukas ng Saradong Pangkat (Libre)",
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
    default:
      return (
        <>
          Un hermano en la fe ha encendido un cirio en LumenPax por una intención de{' '}
          <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{catName}</strong> y te invita a unirte en oración ante el altar.
        </>
      );
  }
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

export default function IntercesionClient({
  locale,
  dict,
  initialGlobalCauses,
  viralCat,
  viralId,
}: IntercesionClientProps) {
  const router = useRouter();
  const commDict = dict?.Community || {};
  const locFallback = INTERCESSION_FALLBACKS[locale] || INTERCESSION_FALLBACKS.es;
  const t = useCallback((key: string, dictVal?: string) => dictVal || locFallback[key] || '', [locFallback]);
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
        const title = (cause.title || '').toLowerCase();
        const desc = (cause.description || '').toLowerCase();
        return title.includes(q) || desc.includes(q);
      });
    }
    return list;
  }, [globalCauses, reportsMap, intercessionCategory, intercessionSearch]);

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

  // Formulario de nueva intención personal
  const [personalCat, setPersonalCat] = useState<string>('health');
  const [personalText, setPersonalText] = useState<string>('');

  // Formulario de Círculo Cerrado (Custodio)
  const [circleCat, setCircleCat] = useState<string>('health');
  const [circleTitle, setCircleTitle] = useState<string>('');
  const [circleDesc, setCircleDesc] = useState<string>('');
  const [circleSaving, setCircleSaving] = useState(false);
  const [circleError, setCircleError] = useState<string | null>(null);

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

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back en Intercesión)
  useModalBackNavigation(newModalOpen, () => setNewModalOpen(false), 'intercesion-new-modal');
  useModalBackNavigation(qrModalData.isOpen, () => setQrModalData((prev) => ({ ...prev, isOpen: false })), 'intercesion-qr-modal');
  useScrollLock(newModalOpen || qrModalData.isOpen);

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

    queueMicrotask(() => {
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
        const rawA = localStorage.getItem('lumenpax_personal_intentions');
        const rawB = localStorage.getItem('personal_intentions');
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
        const rawGranted = localStorage.getItem('lumenpax_granted_intentions');
        if (rawGranted) {
          const parsedG = JSON.parse(rawGranted);
          if (Array.isArray(parsedG)) setGrantedCircleIds(parsedG);
        }
        const rawReports = localStorage.getItem('lumenpax_intention_reports');
        if (rawReports) {
          setReportsMap(JSON.parse(rawReports));
        }
      } catch { }

      // Cargar IDs de círculos cerrados
      let circleIds: string[] = [];
      try {
        const rawCircles = localStorage.getItem('lumenpax_joined_circles');
        if (rawCircles) {
          const parsed = JSON.parse(rawCircles);
          if (Array.isArray(parsed)) circleIds = parsed;
        }
      } catch {
        circleIds = [];
      }
      setJoinedCircleIds(circleIds);

      // Si viene viralId en la URL, agregarlo automáticamente a lumenpax_joined_circles
      if (viralId) {
        getIntentionByIdAction(viralId, locale).then((res) => {
          if (res) {
            if (!res.is_global_cause) {
              if (!circleIds.includes(viralId)) {
                const updated = [viralId, ...circleIds].slice(0, 50);
                safeSetItem('lumenpax_joined_circles', JSON.stringify(updated));
                setJoinedCircleIds(updated);
              }
            }
            setSelectedTarget({
              id: res.id,
              title: res.title,
              category: res.category_key,
              description: res.description,
              isCircle: !res.is_global_cause,
            });
            setCommitmentSheetOpen(true);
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
    });
  }, [locale, viralCat, viralId, resolveCategoryKey]);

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
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updated));
      localStorage.setItem('personal_intentions', JSON.stringify(updated));
    } catch { }
  };

  // Declarar Gracia Concedida en Círculo Cerrado (Supabase y localStorage)
  const handleDeclareGraceCircle = async (circleId: string) => {
    setGrantedCircleIds((prev) => {
      const next = prev.includes(circleId) ? prev : [...prev, circleId];
      try {
        localStorage.setItem('lumenpax_granted_intentions', JSON.stringify(next));
      } catch { }
      return next;
    });

    setJoinedCircles((prev) =>
      prev.map((c) => (c.id === circleId ? { ...c, is_granted: true, category_key: 'thanksgiving' } : c))
    );

    try {
      await declareGraceGrantedAction(circleId, localUserName);
    } catch (e) {
      console.error('[Intercesión] Error al declarar gracia en círculo:', e);
    }
  };

  // Reportar petición comunitaria discreta ([ ⚑ Reportar ])
  const handleReportPublicIntention = async (id: string) => {
    const currentCount = reportsMap[id] || 0;
    const nextCount = currentCount + 1;

    setReportsMap((prev) => {
      const updated = { ...prev, [id]: nextCount };
      try {
        localStorage.setItem('lumenpax_intention_reports', JSON.stringify(updated));
      } catch { }
      return updated;
    });

    setShareFeedback('Gracias por cuidar la paz del santuario. Los administradores revisarán esta petición');
    setTimeout(() => setShareFeedback(null), 4000);

    try {
      const userToken = getClientUserToken();
      const res = await reportIntentionAction(id, userToken);
      if (res?.rateLimited) {
        setShareFeedback(res.error || 'Has alcanzado el límite de 2 reportes comunitarios por día.');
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
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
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
      } else {
        shareText = `${displayName} ha encendido un cirio en LumenPax por una intención de ${catName} y te invita a acompañarlo en oración:`;
      }
    }

    const shareTitle = isGrace
      ? `LumenPax · ${GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}`
      : `LumenPax · ${catName}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // Cancelado o fallback
      }
    } else {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setShareFeedback(locale === 'es' ? 'Enlace copiado al portapapeles' : 'Link copied to clipboard');
      setTimeout(() => setShareFeedback(null), 3000);
    }
  };

  // Manejo de compartir Causa del Mundo o Círculo Cerrado (?id=) con soporte de testimonio de gracia (?grace=1)
  const handleShareById = async (id: string, title: string, isGrace: boolean = false) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
    const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(id)}${isGrace ? '&grace=1' : ''}`;
    let shareText = '';

    if (isGrace) {
      const gratitudeMsg = GRATITUDE_SHARE_MESSAGES[locale] || GRATITUDE_SHARE_MESSAGES.es;
      shareText = `LumenPax — ${title}\n\n${gratitudeMsg} ${shareUrl}`;
    } else {
      shareText = `LumenPax — Cadena de Oración: "${title}". Acompáñanos a orar por esta causa aquí:`;
    }

    const shareTitle = isGrace
      ? `LumenPax · ${GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es} · ${title}`
      : `LumenPax · ${title}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // Cancelado
      }
    } else {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setShareFeedback(locale === 'es' ? 'Enlace copiado al portapapeles' : 'Link copied to clipboard');
      setTimeout(() => setShareFeedback(null), 3000);
    }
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
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updated));
      localStorage.setItem('personal_intentions', JSON.stringify(updated));
    } catch {
      // storage error
    }

    setPersonalText('');
    setNewModalOpen(false);
    setActiveTab('personal');
  };

  // Crear Círculo Cerrado de Oración (Solo Custodios)
  const handleCreateClosedCircle = async () => {
    const title = circleTitle.trim();
    const desc = circleDesc.trim();
    if (!title || title.length < 3) {
      setCircleError(locale === 'es' ? 'Ingresa un título de al menos 3 caracteres' : 'Enter a title of at least 3 characters');
      return;
    }

    setCircleSaving(true);
    setCircleError(null);

    try {
      const userToken = localStorage.getItem('lumenpax_user_token') || 'anon_user';
      const res = await createClosedCircleAction({
        user_token: userToken,
        category_key: circleCat,
        title,
        description: desc || title,
        locale,
        author: localUserName.trim() || undefined,
      });

      if (!res.success || !res.data) {
        setCircleError(res.error || 'No se pudo crear el círculo de oración.');
        return;
      }

      const newId = res.data.id;
      // Guardar en localStorage de círculos
      const updatedIds = [newId, ...joinedCircleIds];
      setJoinedCircleIds(updatedIds);
      localStorage.setItem('lumenpax_joined_circles', JSON.stringify(updatedIds));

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
      };
      setJoinedCircles(prev => [newCircleItem, ...prev]);

      // Resetear formulario y cerrar modal
      setCircleTitle('');
      setCircleDesc('');
      setNewModalOpen(false);
      setActiveTab('personal');

      // Compartir de inmediato el enlace del círculo
      handleShareById(newId, title);
    } catch (err: unknown) {
      setCircleError(err instanceof Error ? err.message : 'Error inesperado.');
    } finally {
      setCircleSaving(false);
    }
  };

  // Confirmar compromiso de oración (Cirio, Rosario o Novena)
  const handleCommitPrayer = async (type: 'cirio' | 'rosario' | 'novena') => {
    if (!selectedTarget) return;

    // Incrementar en Supabase si no es causa estática
    try {
      const userToken = localStorage.getItem('lumenpax_user_token') || undefined;
      await joinPrayerCommitAction({
        id: selectedTarget.id,
        type,
        user_token: userToken,
      });
    } catch {
      // fallo silencioso
    }

    // Actualizar contadores locales optimistas
    setGlobalCauses(prev =>
      prev.map(c =>
        c.id === selectedTarget.id
          ? {
            ...c,
            prayers_count: c.prayers_count + 1,
            candles_count: type === 'cirio' ? c.candles_count + 1 : c.candles_count,
          }
          : c
      )
    );

    setJoinedCircles(prev =>
      prev.map(c =>
        c.id === selectedTarget.id
          ? {
            ...c,
            prayers_count: c.prayers_count + 1,
            candles_count: type === 'cirio' ? c.candles_count + 1 : c.candles_count,
          }
          : c
      )
    );

    // Guardar en intenciones personales del altar
    const newPersonal: LocalPersonalIntention = {
      id: Date.now().toString(),
      category: selectedTarget.category,
      text: selectedTarget.title,
      date: new Date().toISOString(),
      type,
    };
    const updatedPersonal = [newPersonal, ...personalIntentions];
    setPersonalIntentions(updatedPersonal);
    try {
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updatedPersonal));
      localStorage.setItem('personal_intentions', JSON.stringify(updatedPersonal));
    } catch {
      // ignore
    }

    setCommitmentSheetOpen(false);

    if (type === 'rosario') {
      router.push(`/${locale}/rezo`);
    } else if (type === 'novena') {
      router.push(`/${locale}/novena`);
    } else {
      router.push(`/${locale}`);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] dark:bg-[#121214] text-[#1C1917] dark:text-[#F4F4F5] pb-36 pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-[#D4AF37]/30 selection:text-[#1C1917] dark:selection:text-[#F4F4F5] font-sans">
      {/* Toast de compartir */}
      {shareFeedback && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[150] bg-[#D4AF37] text-zinc-950 font-bold px-4 py-2 rounded-full shadow-lg text-xs uppercase tracking-wider animate-in fade-in slide-in-from-top-2">
          {shareFeedback}
        </div>
      )}

      {/* ENCABEZADO LITÚRGICO */}
      <header className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD3] dark:border-[#27272A] pb-5">
        <div>
          <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center gap-1.5 mb-2">
            <Users size={12} className="text-[#D4AF37]" />
            <span>{t('page_title', commDict.page_title)}</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F4F4F5]">
            {t('page_title', commDict.page_title)}
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] mt-1 max-w-xl leading-relaxed">
            {t('page_subtitle', commDict.page_subtitle)}
          </p>
        </div>

        {/* Botón Principal: + Nueva Intención */}
        <button
          type="button"
          onClick={() => {
            setNewModalStep('choose');
            setNewModalOpen(true);
          }}
          className="self-start sm:self-auto bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 shadow-md flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus size={16} strokeWidth={3} />
          <span>{t('new_intention_btn', commDict.new_intention_btn)}</span>
        </button>
      </header>

      {/* TARJETA DESTACADA: RECEPCIÓN VIRAL POR CATEGORÍA (?cat=...) */}
      {featuredViralCategory && !viralNoticeDismissed && (
        <section className="mb-6 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D4AF37] rounded-2xl p-5 sm:p-6 relative shadow-[0_0_25px_rgba(212,175,55,0.15)] animate-in fade-in duration-300">
          <button
            type="button"
            onClick={() => setViralNoticeDismissed(true)}
            className="absolute top-3 right-3 text-[#57534E] hover:text-[#1C1917] dark:text-zinc-400 dark:hover:text-white p-1.5 cursor-pointer"
          >
            <X size={16} />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Flame size={18} className="text-[#D4AF37]" />
            <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#78540B] dark:text-[#D4AF37]">
              {commDict.invite_fraternal_title}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] mb-2">
            {commDict.candle_lit_for} {categoryLabels[featuredViralCategory] || categoryLabels.health}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed mb-4">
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
            className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 px-5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
          >
            <Flame size={16} />
            <span>{commDict.join_in_prayer_btn}</span>
          </button>
        </section>
      )}

      {/* PESTAÑAS PRINCIPALES */}
      <div className="flex border-b border-[#E5DFD3] dark:border-[#27272A] mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('global')}
          className={`flex-1 pb-3 text-xs sm:text-sm uppercase tracking-wider font-bold flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${activeTab === 'global'
              ? 'border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37]'
              : 'border-transparent text-[#57534E] dark:text-[#A1A1AA] hover:text-[#1C1917] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <Globe size={16} />
          <span>{t('tab_holy_father', commDict.tab_holy_father || commDict.holy_father_intentions)}</span>
          <span className="text-xs sm:text-sm font-mono px-2 py-0.5 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] text-[#1C1917] dark:text-zinc-300">
            {globalCauses.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('personal')}
          className={`flex-1 pb-3 text-xs sm:text-sm uppercase tracking-wider font-bold flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${activeTab === 'personal'
              ? 'border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37]'
              : 'border-transparent text-[#57534E] dark:text-[#A1A1AA] hover:text-[#1C1917] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <Heart size={16} />
          <span>{t('tab_my_intentions_and_circles', commDict.tab_my_intentions_and_circles)}</span>
          <span className="text-xs sm:text-sm font-mono px-2 py-0.5 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] text-[#1C1917] dark:text-zinc-300">
            {personalIntentions.length + joinedCircles.length}
          </span>
        </button>
      </div>

      {/* CONTENIDO PESTAÑA 1: LLAMADOS DEL SANTO PADRE & LA SANTA SEDE */}
      {activeTab === 'global' && (
        <div className="space-y-4">
          <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-xl p-4 flex items-center gap-3 text-base text-[#27272A] dark:text-[#D4D4D8]">
            <Shield size={18} className="text-[#D4AF37] shrink-0" />
            <span>
              {t('holy_father_desc', dict?.Community?.holy_father_desc)}
            </span>
          </div>

          {/* Barra de Búsqueda y Filtros de Causas Globales */}
          <div className="flex flex-col gap-2.5">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none" size={16} />
              <input
                type="text"
                value={intercessionSearch}
                onChange={(e) => setIntercessionSearch(e.target.value)}
                placeholder="Buscar causas de oración por título o intención..."
                className="w-full bg-[#EAE4D7] dark:bg-[#1E1E22] text-text-main text-sm border border-black/10 dark:border-white/10 rounded-xl pl-10 pr-10 py-2.5 outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500 font-sans"
              />
              {intercessionSearch && (
                <button
                  type="button"
                  onClick={() => setIntercessionSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1 rounded-md transition-colors"
                  aria-label="Limpiar búsqueda"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Chips de categorías */}
            {availableCategories.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                <button
                  type="button"
                  onClick={() => setIntercessionCategory('all')}
                  className={`px-3 py-1.5 rounded-full font-medium transition-all shrink-0 cursor-pointer ${
                    intercessionCategory === 'all'
                      ? 'bg-[#D4AF37] text-black font-semibold shadow-sm'
                      : 'bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  Todas
                </button>
                {availableCategories.map((catKey) => {
                  const label = categoryLabels[catKey] || catKey;
                  const isSelected = intercessionCategory === catKey;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => setIntercessionCategory(catKey)}
                      className={`px-3 py-1.5 rounded-full font-medium transition-all shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#D4AF37] text-black font-semibold shadow-sm'
                          : 'bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-black/10 dark:hover:bg-white/10'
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
              }}
              labelSingular="causa"
              labelPlural="causas"
            />
          </div>

          {filteredGlobalCauses.length === 0 ? (
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-white/5 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37]">
                <Search size={22} className="opacity-80" />
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 font-serif">
                No se encontraron causas para &ldquo;{intercessionSearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => { setIntercessionSearch(''); setIntercessionCategory('all'); }}
                className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
              >
                Limpiar búsqueda
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
              {filteredGlobalCauses.map((cause, index) => {
                const catLabel = categoryLabels[cause.category_key] || categoryLabels.church_mission;
                return (
                  <div
                    key={cause.id}
                    style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                    className="search-result-item bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-2xl p-5 sm:p-6 transition-all relative shadow-sm flex flex-col justify-between h-full overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                        <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                          {catLabel}
                        </span>
                        <div className="flex items-center gap-2 ml-auto">
                          <span className="text-sm sm:text-base font-mono text-[#27272A] dark:text-[#D4D4D8] flex items-center gap-1.5">
                            <Users size={14} className="text-[#D4AF37]" />
                            <strong>{cause.prayers_count.toLocaleString()}</strong> {t('faithful_united', commDict.faithful_united)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleReportPublicIntention(cause.id)}
                            className="px-2 py-1 rounded-lg text-xs sm:text-sm font-medium text-[#27272A] dark:text-[#D4D4D8] hover:text-[#78540B] dark:hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                            title={t('report_title', commDict.report_title)}
                          >
                            <Flag size={11} className="shrink-0" />
                            <span>{t('report_btn', commDict.report_btn)}</span>
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 flex-grow mb-4">
                        <h3 className="font-serif text-xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2 leading-snug">
                          <SearchHighlight text={cause.title} query={intercessionSearch} />
                        </h3>
                        <p className="text-base sm:text-lg text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
                          <SearchHighlight text={cause.description} query={intercessionSearch} />
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40 space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTarget({
                            id: cause.id,
                            title: cause.title,
                            category: cause.category_key,
                            description: cause.description,
                          });
                          setCommitmentSheetOpen(true);
                        }}
                        className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-3 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 shadow-sm flex items-center justify-center gap-2 cursor-pointer font-semibold"
                      >
                        <Flame size={15} className="shrink-0 text-[#121214]" />
                        <span>{t('join_prayer_btn', commDict.join_prayer_btn || commDict.join_prayer)}</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleShareById(cause.id, cause.title)}
                          className="bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/10 text-[#1C1917] dark:text-[#F4F4F5] font-semibold py-2 px-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                          title={t('share_btn', commDict.share_btn || commDict.share)}
                        >
                          <Share2 size={13} className="text-[#D4AF37] shrink-0" />
                          <span>{t('share_btn', commDict.share_btn || commDict.share)}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
                            const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(cause.id)}`;
                            setQrModalData({
                              isOpen: true,
                              title: cause.title,
                              subtitle: t('tab_holy_father', commDict.tab_holy_father),
                              url: shareUrl,
                            });
                          }}
                          title={t('qr_btn', commDict.qr_btn)}
                          className="bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/10 text-[#78540B] dark:text-[#D4AF37] font-semibold py-2 px-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                        >
                          <QrCode size={13} className="text-[#D4AF37] shrink-0" />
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
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                  <Flame size={18} className="text-[#D4AF37]" />
                  <span>{commDict.intentions_in_altar}</span>
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                  {commDict.intentions_in_altar_desc}
                </p>
              </div>
            </div>

            {personalIntentions.length === 0 ? (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 text-center space-y-2">
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">{commDict.no_personal_intentions}</p>
                <button
                  type="button"
                  onClick={() => {
                    setNewModalStep('personal_form');
                    setNewModalOpen(true);
                  }}
                  className="text-xs text-[#78540B] dark:text-[#D4AF37] font-bold uppercase tracking-wider hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>{commDict.add_personal_intention}</span>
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
                          ? 'border border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.14)] ring-1 ring-[#D4AF37]/30'
                          : 'border border-[#E5DFD3] dark:border-[#27272A]'
                        }`}
                    >
                      <div>
                        {/* Etiqueta superior de Gracia Concedida */}
                        {isGrace && (
                          <div className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-1 rounded-full animate-in fade-in mb-2">
                            <span>{commDict.grace_granted_badge || GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded">
                            {catLabel}
                          </span>
                          <span className="text-xs sm:text-sm text-[#57534E] dark:text-zinc-500">
                            {new Date(intent.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 flex-grow my-3">
                        <p className="text-base italic font-serif text-[#1C1917] dark:text-[#F4F4F5] leading-relaxed">
                          &quot;{intent.text}&quot;
                        </p>
                      </div>

                      <div className="mt-auto pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          {/* Botón discreto con borde dorado para declarar gracia */}
                          <button
                            type="button"
                            onClick={() => handleToggleGracePersonal(intent.id)}
                            className={`py-2 px-2.5 rounded-xl border text-xs sm:text-sm font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 leading-tight ${isGrace
                                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37]'
                                : 'border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 bg-transparent'
                              }`}
                            title={isGrace ? (commDict.grace_granted_badge || 'Gracia concedida') : (commDict.declare_grace_btn || 'Testimoniar gracia concedida')}
                          >
                            <Flame size={13} className="shrink-0 text-[#78540B] dark:text-[#D4AF37]" />
                            <span>
                              {isGrace
                                ? (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declared
                                : (commDict.declare_grace_btn || (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declare)}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSharePersonalViral(intent)}
                            className={`py-2 px-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center text-center gap-1.5 transition-colors cursor-pointer leading-tight ${isGrace
                                ? 'bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] border-[#D4AF37] font-bold shadow-sm'
                                : 'bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border-[#E5DFD3] dark:border-white/10 text-[#1C1917] dark:text-[#F4F4F5]'
                              }`}
                            title={isGrace ? (commDict.testimony_btn || 'Testimonio') : (commDict.invite_to_pray_btn || 'Invitar a orar')}
                          >
                            {isGrace ? <span className="shrink-0">🕊️</span> : <Share2 size={13} className="text-[#D4AF37] shrink-0" />}
                            <span>{isGrace ? (commDict.testimony_btn || 'Testimonio') : (commDict.invite_to_pray_btn || 'Invitar a orar')}</span>
                          </button>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#57534E] dark:text-zinc-500 pt-0.5">
                          <Lock size={11} className="text-[#D4AF37] shrink-0" />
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
          <section className="space-y-4 pt-2 border-t border-[#E5DFD3] dark:border-[#27272A]">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                  <Shield size={18} className="text-[#D4AF37]" />
                  <span>{commDict.closed_circles}</span>
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                  {commDict.closed_circles_desc}
                </p>
              </div>

              {isCustodio && (
                <button
                  type="button"
                  onClick={() => {
                    setNewModalStep('circle_form');
                    setNewModalOpen(true);
                  }}
                  className="bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-[#323238] border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37] font-bold text-xs uppercase tracking-wider py-1.5 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>{commDict.open_circle_btn}</span>
                </button>
              )}
            </div>

            {joinedCircles.length === 0 ? (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 text-center space-y-3">
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                  {commDict.no_circles}
                </p>
                {isCustodio ? (
                  <button
                    type="button"
                    onClick={() => {
                      setNewModalStep('circle_form');
                      setNewModalOpen(true);
                    }}
                    className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Plus size={14} strokeWidth={3} />
                    <span>{commDict.create_first_circle}</span>
                  </button>
                ) : (
                  <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] max-w-md mx-auto">
                    {commDict.closed_circles_desc}
                  </p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
                {joinedCircles.map((circle) => {
                  const catLabel = categoryLabels[circle.category_key] || categoryLabels.family_peace;
                  const isGrace = Boolean(circle.is_granted || grantedCircleIds.includes(circle.id));

                  return (
                    <div
                      key={circle.id}
                      className={`bg-[#F3EFE6] dark:bg-[#27272A] rounded-2xl p-5 relative shadow-md transition-all duration-300 flex flex-col justify-between h-full overflow-hidden ${isGrace
                          ? 'border border-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.20)] ring-1 ring-[#D4AF37]/35'
                          : 'border-2 border-[#D4AF37]/40'
                        }`}
                    >
                      <div>
                        {/* Etiqueta superior de Gracia Concedida */}
                        {isGrace && (
                          <div className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-1 rounded-full animate-in fade-in mb-2">
                            <span>{commDict.grace_granted_badge || GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                          <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded border border-[#D4AF37]/30">
                            {catLabel} · {t('closed_circles', commDict.closed_circles)}
                          </span>
                          <div className="flex items-center gap-3 text-sm font-mono ml-auto">
                            <span className="flex items-center gap-1 text-[#18181B] dark:text-[#D4D4D8]">
                              <Flame size={13} className="text-[#D4AF37]" />
                              <strong>{circle.candles_count}</strong> {t('cirios', dict?.Altar?.cirio)}
                            </span>
                            <span className="flex items-center gap-1 text-[#18181B] dark:text-[#D4D4D8]">
                              <Users size={13} className="text-[#D4AF37]" />
                              <strong>{circle.prayers_count}</strong> {t('united', commDict.faithful_united)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleReportPublicIntention(circle.id)}
                              className="px-2 py-1 rounded-lg text-xs sm:text-sm font-medium text-[#27272A] dark:text-[#D4D4D8] hover:text-[#78540B] dark:hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                              title={t('report_title', commDict.report_title)}
                            >
                              <Flag size={11} className="shrink-0" />
                              <span>{t('report_btn', commDict.report_btn)}</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex-1 flex-grow mb-3">
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F4F4F5] mb-1">
                            {circle.title}
                          </h3>
                          {circle.description && (
                            <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                              {circle.description}
                            </p>
                          )}
                        </div>

                        {/* Botón discreto para Declarar Gracia Concedida */}
                        <div className="pt-1 mb-2">
                          <button
                            type="button"
                            onClick={() => handleDeclareGraceCircle(circle.id)}
                            className={`py-1.5 px-3 rounded-lg border text-xs sm:text-sm font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 leading-tight ${isGrace
                                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37]'
                                : 'border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 bg-transparent'
                              }`}
                          >
                            <Flame size={12} className="shrink-0 text-[#78540B] dark:text-[#D4AF37]" />
                            <span>
                              {isGrace
                                ? (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declared
                                : (commDict.declare_grace_btn || (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declare)}
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40 space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTarget({
                              id: circle.id,
                              title: circle.title,
                              category: circle.category_key,
                              description: circle.description,
                              isCircle: true,
                            });
                            setCommitmentSheetOpen(true);
                          }}
                          className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-3 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 shadow-sm flex items-center justify-center gap-2 cursor-pointer font-semibold"
                        >
                          <Flame size={15} className="shrink-0 text-[#121214]" />
                          <span>{t('join_circle_btn', commDict.join_prayer_btn)}</span>
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleShareById(circle.id, circle.title, isGrace)}
                            className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer font-semibold text-center ${isGrace
                                ? 'bg-[#D4AF37]/20 border border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/30'
                                : 'bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/10 text-[#1C1917] dark:text-[#F4F4F5]'
                              }`}
                          >
                            {isGrace ? <span>🕊️</span> : <Share2 size={13} className="text-[#D4AF37] shrink-0" />}
                            <span>{isGrace ? t('testimony_btn', commDict.testimony_btn) : t('invite_to_pray_btn', commDict.invite_to_pray_btn)}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
                              const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(circle.id)}${isGrace ? '&grace=1' : ''}`;
                              setQrModalData({
                                isOpen: true,
                                title: circle.title,
                                subtitle: isGrace ? t('testimony_btn', commDict.testimony_btn) : t('closed_circles', commDict.closed_circles),
                                url: shareUrl,
                              });
                            }}
                            title={t('qr_btn', commDict.qr_btn)}
                            className="py-2 px-2.5 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                          >
                            <QrCode size={13} className="text-[#D4AF37] shrink-0" />
                            <span>{t('qr_btn', commDict.qr_btn)}</span>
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
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#E5DFD3] dark:border-[#27272A] w-full max-w-lg rounded-t-3xl md:rounded-2xl p-6 sm:p-7 relative shadow-2xl space-y-5 animate-in slide-in-from-bottom-6 duration-200">
            <button
              type="button"
              onClick={() => setNewModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>

            {/* PASO 1: BIFURCACIÓN */}
            {newModalStep === 'choose' && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37]">
                    {ui.choose_badge}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                    {ui.choose_type_title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {ui.choose_type_desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  {/* Opción A: Intención Personal */}
                  <button
                    type="button"
                    onClick={() => setNewModalStep('personal_form')}
                    className="text-left bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-xl p-4 transition-all space-y-1.5 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-base text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] flex items-center gap-2">
                        <Flame size={16} className="text-[#D4AF37]" />
                        <span>{ui.personal_opt_title}</span>
                      </span>
                      <span className="text-xs sm:text-sm uppercase font-bold bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] px-2 py-0.5 rounded">
                        {ui.personal_opt_badge}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                      {ui.personal_opt_desc}
                    </p>
                  </button>

                  {/* Opción B: Círculo Cerrado */}
                  <button
                    type="button"
                    onClick={() => {
                      if (isCustodio) {
                        setNewModalStep('circle_form');
                      } else {
                        setNewModalStep('non_custodian_notice');
                      }
                    }}
                    className="text-left bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border-2 border-[#D4AF37]/50 hover:border-[#D4AF37] rounded-xl p-4 transition-all space-y-1.5 cursor-pointer group relative shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-base text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] flex items-center gap-2">
                        <Shield size={16} className="text-[#D4AF37]" />
                        <span>{ui.circle_opt_title}</span>
                      </span>
                      <span className="text-xs sm:text-sm uppercase font-bold bg-[#D4AF37] text-zinc-950 px-2 py-0.5 rounded font-mono">
                        {ui.circle_opt_badge}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                      {ui.circle_opt_desc}
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2A: FORMULARIO PERSONAL */}
            {newModalStep === 'personal_form' && (
              <div className="space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={() => setNewModalStep('choose')}
                    className="text-xs text-[#78540B] dark:text-[#D4AF37] hover:underline mb-1 inline-flex items-center gap-1 cursor-pointer"
                  >
                    {ui.back_btn}
                  </button>
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                    {ui.personal_form_title}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                    {ui.personal_form_subtitle}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      {ui.category_label}
                    </label>
                    <select
                      value={personalCat}
                      onChange={(e) => setPersonalCat(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] dark:text-[#F4F4F5] outline-none"
                    >
                      {CANONICAL_CATEGORIES.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {categoryLabels[catKey] || catKey}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      {ui.reason_label}
                    </label>
                    <textarea
                      value={personalText}
                      onChange={(e) => setPersonalText(e.target.value)}
                      rows={3}
                      placeholder={ui.personal_placeholder}
                      maxLength={180}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl p-3 text-sm text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-[#57534E]/60 dark:placeholder:text-zinc-600 outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={!personalText.trim()}
                    onClick={handleSavePersonal}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] disabled:opacity-40 text-[#121214] font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame size={16} />
                    <span>{ui.save_to_altar_btn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2B: FORMULARIO CÍRCULO CERRADO (CUSTODIOS) */}
            {newModalStep === 'circle_form' && (
              <div className="space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={() => setNewModalStep('choose')}
                    className="text-xs text-[#78540B] dark:text-[#D4AF37] hover:underline mb-1 inline-flex items-center gap-1 cursor-pointer"
                  >
                    {ui.back_btn}
                  </button>
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                    <Shield size={20} className="text-[#D4AF37]" />
                    <span>{ui.circle_form_title}</span>
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                    {ui.circle_form_desc}
                  </p>
                </div>

                {circleError && (
                  <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs rounded-xl">
                    {circleError}
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      {ui.category_label}
                    </label>
                    <select
                      value={circleCat}
                      onChange={(e) => setCircleCat(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] dark:text-[#F4F4F5] outline-none"
                    >
                      {CANONICAL_CATEGORIES.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {categoryLabels[catKey] || catKey}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      {ui.circle_title_label}
                    </label>
                    <input
                      type="text"
                      value={circleTitle}
                      onChange={(e) => setCircleTitle(e.target.value)}
                      maxLength={100}
                      placeholder={ui.circle_title_placeholder}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-[#57534E]/60 dark:placeholder:text-zinc-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      {ui.circle_desc_label}
                    </label>
                    <textarea
                      value={circleDesc}
                      onChange={(e) => setCircleDesc(e.target.value)}
                      rows={3}
                      placeholder={ui.circle_desc_placeholder}
                      maxLength={280}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl p-3 text-sm text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-[#57534E]/60 dark:placeholder:text-zinc-600 outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={circleSaving || !circleTitle.trim()}
                    onClick={handleCreateClosedCircle}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] disabled:opacity-40 text-[#121214] font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Shield size={16} />
                    <span>{circleSaving ? ui.circle_opening : ui.circle_create_btn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2C: AVISO PASTORAL PARA NO CUSTODIOS */}
            {newModalStep === 'non_custodian_notice' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37]">
                      {ui.communion_custody}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                      {ui.circle_opt_title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                  {ui.custodians_notice_p1}
                </p>

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setNewModalStep('circle_form')}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider text-center transition-all active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame size={15} />
                    <span>{ui.open_circle_free_btn}</span>
                  </button>

                  <Link
                    href={`/${locale}/ajustes?action=restore`}
                    className="w-full bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-[#323238] border border-[#E5DFD3] dark:border-white/10 text-[#18181B] dark:text-[#D4D4D8] hover:text-black dark:hover:text-white font-medium py-3 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <KeyRound size={15} className="text-[#D4AF37]" />
                    <span>{ui.enter_key_btn}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setNewModalStep('personal_form')}
                    className="text-xs sm:text-sm text-[#57534E] dark:text-zinc-400 hover:text-[#1C1917] dark:hover:text-zinc-200 underline pt-1 text-center cursor-pointer"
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
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#E5DFD3] dark:border-[#27272A] w-full max-w-md md:max-w-lg rounded-t-3xl md:rounded-2xl p-6 sm:p-7 relative shadow-2xl space-y-5 animate-in slide-in-from-bottom-6 duration-200">
            <button
              type="button"
              onClick={() => setCommitmentSheetOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>

            <div className="space-y-1.5">
              <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
                <Flame size={13} className="text-[#D4AF37]" />
                <span>{categoryLabels[selectedTarget.category] || ui.prayer_intention}</span>
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] leading-snug">
                {selectedTarget.title}
              </h3>
              {selectedTarget.description && (
                <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed italic font-serif">
                  &quot;{selectedTarget.description}&quot;
                </p>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA]">
              {ui.commitment_title}
            </p>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {/* Opción 1: Encender Cirio */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('cirio')}
                className="w-full bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#D4AF37]/50 hover:border-[#D4AF37] rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Flame size={18} />
                  </div>
                  <div>
                    <span className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] block">
                      {ui.commit_candle_title}
                    </span>
                    <span className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA]">
                      {ui.commit_candle_desc}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#D4AF37]" />
              </button>

              {/* Opción 2: Santo Rosario */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('rosario')}
                className="w-full bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <RosaryIcon size={18} />
                  </div>
                  <div>
                    <span className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] block">
                      {ui.commit_rosary_title}
                    </span>
                    <span className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA]">
                      {ui.commit_rosary_desc}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#57534E] dark:text-zinc-500 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37]" />
              </button>

              {/* Opción 3: Novenario */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('novena')}
                className="w-full bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <CalendarClock size={18} />
                  </div>
                  <div>
                    <span className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] block">
                      {ui.commit_novena_title}
                    </span>
                    <span className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA]">
                      {ui.commit_novena_desc}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#57534E] dark:text-zinc-500 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37]" />
              </button>
            </div>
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
