"use client";

import { useState, useEffect } from "react";
import { 
  Shield, 
  ChevronRight, 
  ChevronLeft, 
  Flame, 
  CalendarClock, 
  Check, 
  BookOpen,
  Sun,
  Moon,
  Users
} from "lucide-react";
import RosaryIcon from "@/components/RosaryIcon";
import { countryDevotionMap, type SaintRecord } from "@/lib/saints";
import InstallPrompt from "@/components/InstallPrompt";
import { 
  type DevocionarioConfig, 
  DEFAULT_DEVOCIONARIO_CONFIG, 
  saveDevocionarioConfig,
  getDevocionarioConfig
} from "@/lib/devocionario";
import { triggerSilentPreferencesBackup } from "@/lib/altarSync";
import { schedulePatronFeastReminders } from "@/lib/PrayerReminders";
import { safeGetItem, safeSetItem } from "@/lib/safeStorage";

interface OnboardingProps {
  locale: string;
  country: string;
  initialSaints?: SaintRecord[];
  onComplete: (data: {
    userName: string;
    patronTitle: string;
    patronImageUrl?: string | null;
    patronId?: string | null;
    marianTitle: string;
    marianImageUrl?: string | null;
    marianId?: string | null;
  }) => void;
}

const DEFAULT_PATRONS = [
  "San Padre Pío de Pietrelcina",
  "San José Gregorio Hernández",
  "Beato Carlo Acutis",
  "San José",
  "San Judas Tadeo",
  "San Miguel Arcángel",
  "San Benito Abad",
  "San Francisco de Asís",
  "San Antonio de Padua",
  "San Martín de Porres",
  "Santa Rosa de Lima",
  "San Chárbel Makhlouf",
  "San Juan Pablo II",
  "San Juan Bosco",
  "Santa Teresa de Lisieux",
  "Santa Faustina Kowalska",
  "Santa Teresa de Calcuta",
  "San Expedito"
];

const DEFAULT_MARIAN = [
  "Nuestra Señora del Socorro",
  "Virgen de Guadalupe",
  "Divina Pastora",
  "Nuestra Señora de Coromoto",
  "Virgen de Chiquinquirá",
  "Virgen de la Caridad del Cobre",
  "Nuestra Señora de Aparecida",
  "Nuestra Señora de Fátima",
  "Nuestra Señora de Lourdes",
  "Virgen del Carmen",
  "Virgen Desatanudos",
  "Virgen de Luján",
  "Virgen de la Medalla Milagrosa",
  "María Auxiliadora"
];

const ONBOARDING_I18N: Record<string, Record<string, string>> = {
  es: {
    welcome_title: "Bienvenido a LumenPax",
    privacy_notice: "Este santuario digital no utiliza registros, cuentas ni cookies. Tu información es anónima y se guarda únicamente en tu dispositivo.",
    privacy_badge: "Privacidad Litúrgica • Sin cuentas ni rastreo",
    name_label: "¿Cómo deseas ser llamado en tu altar?",
    name_placeholder: "Ej. Familia Martínez, Juan o Mi Hogar",
    step1_btn: "Comenzar Configuración",
    devotion_title: "Tus Intercesores Celestes",
    devotion_subtitle: "Elige al Santo Patrono y a la Advocación Mariana que custodiarán el Altar junto al Crucifijo.",
    patron_label: "Santo Patrono",
    marian_label: "Advocación Mariana",
    custom_choice: "Escribir otra devoción...",
    step2_btn: "Continuar a la Formación",
    configure_devotions_later: "Configurar más tarde en el Altar",
    formation_title: "Formación Litúrgica",
    formation_subtitle: "El sentido sagrado de las herramientas de oración.",
    candle_title: "El Cirio de Oración",
    candle_desc: "Símbolo de Cristo, Luz del mundo, y de nuestra oración incesante de 9 días.",
    rosary_title: "El Santo Rosario",
    rosary_desc: "Oración meditativa cristocéntrica de la mano de la Virgen María.",
    novena_title: "La Novena",
    novena_desc: "Un ciclo de perseverancia de nueve días, originado en el Cenáculo (Hch 1:14).",
    devotional_title: "El Devocionario del Alba y del Ocaso",
    devotional_desc: "Tus oraciones de cabecera para consagrar la mañana al despertar y dar gracias en la noche antes de dormir, con lectura cómoda de letra amplia.",
    chapel_title: "La Capilla Íntima",
    chapel_desc: "Círculo cerrado de intercesión para orar con tus seres queridos ante una causa común, 100% privado y sin registro de datos.",
    step3_btn: "Continuar al Devocionario",
    devocionario_title: "Devocionario Personal",
    devocionario_subtitle: "Selecciona tus oraciones del Alba y del Ocaso, o configúralas más tarde en tu Altar.",
    morning_heading: "☀️ Oración de la Mañana (Al despertar)",
    night_heading: "🌙 Oración de la Noche (Antes de dormir)",
    check_signum_crucis: "Señal de la Cruz",
    check_morning_offering: "Ofrecimiento del Día",
    check_pater_noster: "Padre Nuestro",
    check_ave_maria: "Ave María",
    check_gloria_patri: "Gloria al Padre",
    check_guardian_angel: "Ángel de la Guarda",
    check_sub_tuum: "Bajo tu Amparo",
    check_salve_regina: "La Salve (Salve Regina)",
    check_act_of_contrition: "Acto de Contrición",
    check_patron_saint: "Oración a {patron}",
    check_examination: "Breve Examen de Conciencia",
    check_night_rest: "Oración de Descanso",
    check_psalm_91: "Salmo 91 (Amparo del Altísimo)",
    check_marian: "Oración a {marian}",
    step4_save_btn: "Guardar y Continuar",
    step4_skip_btn: "Configurar más tarde",
    final_btn: "Entrar a mi Altar",
    step3_next_btn: "Consagrar Santuario",
    step_indicator: "Paso {current} de {total}",
    back_btn: "Atrás",
  },
  en: {
    welcome_title: "Welcome to LumenPax",
    privacy_notice: "This digital sanctuary does not use registrations, accounts, or cookies. Your information is anonymous and stored solely on your device.",
    privacy_badge: "Sacred Privacy • No accounts, no tracking",
    name_label: "How would you like to be called at your altar?",
    name_placeholder: "e.g. Martinez Family, John, or My Home",
    step1_btn: "Begin Setup",
    devotion_title: "Your Heavenly Intercessors",
    devotion_subtitle: "Choose the Patron Saint and Marian Devotion to flank the Crucifix on your personal Altar.",
    patron_label: "Patron Saint",
    marian_label: "Marian Devotion",
    custom_choice: "Write another devotion...",
    step2_btn: "Continue to Catechesis",
    configure_devotions_later: "Configure later at the Altar",
    formation_title: "Liturgical Formation",
    formation_subtitle: "The sacred meaning behind our prayer tools.",
    candle_title: "The Prayer Candle",
    candle_desc: "Symbol of Christ, Light of the world, and our unceasing 9-day prayer.",
    rosary_title: "The Holy Rosary",
    rosary_desc: "Christ-centered meditative prayer hand in hand with the Virgin Mary.",
    novena_title: "The Novena",
    novena_desc: "A nine-day cycle of perseverance, rooted in the Upper Room (Acts 1:14).",
    devotional_title: "The Dawn & Dusk Devotional",
    devotional_desc: "Your bedside prayers to consecrate the morning upon waking and give thanks at night before sleeping, with comfortable large-print reading.",
    chapel_title: "The Intimate Chapel",
    chapel_desc: "A private intercession circle to pray with loved ones for a common cause, 100% confidential and account-free.",
    step3_btn: "Continue to Devotional",
    devocionario_title: "Personal Devotional",
    devocionario_subtitle: "Select your Dawn and Dusk prayers now, or configure them later at your Altar.",
    morning_heading: "☀️ Morning Prayer (Upon waking)",
    night_heading: "🌙 Night Prayer (Before sleeping)",
    check_signum_crucis: "Sign of the Cross",
    check_morning_offering: "Morning Offering",
    check_pater_noster: "Our Father",
    check_ave_maria: "Hail Mary",
    check_gloria_patri: "Glory Be",
    check_guardian_angel: "Guardian Angel",
    check_sub_tuum: "Under Thy Protection",
    check_salve_regina: "Hail, Holy Queen",
    check_act_of_contrition: "Act of Contrition",
    check_patron_saint: "Prayer to {patron}",
    check_examination: "Brief Examination of Conscience",
    check_night_rest: "Night Rest Prayer",
    check_psalm_91: "Psalm 91 (Shelter of the Most High)",
    check_marian: "Prayer to {marian}",
    step4_save_btn: "Save and Continue",
    step4_skip_btn: "Configure later",
    final_btn: "Enter My Altar",
    step3_next_btn: "Consecrate Sanctuary",
    step_indicator: "Step {current} of {total}",
    back_btn: "Back",
  },
  pt: {
    welcome_title: "Bem-vindo ao LumenPax",
    privacy_notice: "Este santuário digital não utiliza registros, contas nem cookies. Suas informações são anônimas e salvas apenas no seu dispositivo.",
    privacy_badge: "Privacidade Litúrgica • Sem contas nem rastreamento",
    name_label: "Como deseja ser chamado em seu altar?",
    name_placeholder: "Ex. Família Silva, João ou Meu Lar",
    step1_btn: "Iniciar Configuração",
    devotion_title: "Seus Intercessores Celestes",
    devotion_subtitle: "Escolha o Santo Padroeiro e a Invocação Mariana que guardarão o Altar junto ao Crucifixo.",
    patron_label: "Santo Padroeiro",
    marian_label: "Invocação Mariana",
    custom_choice: "Digitar outra devoção...",
    step2_btn: "Continuar para a Formação",
    configure_devotions_later: "Configurar mais tarde no Altar",
    formation_title: "Formação Litúrgica",
    formation_subtitle: "O sentido sagrado das ferramentas de oração.",
    candle_title: "O Círio de Oração",
    candle_desc: "Símbolo de Cristo, Luz do mundo, e da nossa oração incessante de 9 dias.",
    rosary_title: "O Santo Rosário",
    rosary_desc: "Oração meditativa cristocêntrica pelas mãos da Virgem Maria.",
    novena_title: "A Novena",
    novena_desc: "Um ciclo de perseverança de nove dias, originado no Cenáculo (At 1:14).",
    devotional_title: "O Devocionário do Alvorecer e do Crepúsculo",
    devotional_desc: "Suas orações de cabeceira para consagrar a manhã ao acordar e render graças à noite antes de dormir, com leitura confortável em letras amplas.",
    chapel_title: "A Capela Íntima",
    chapel_desc: "Círculo fechado de intercessão para rezar com seus entes queridos por uma causa comum, 100% privado e sem registo de dados.",
    step3_btn: "Continuar para o Devocionário",
    devocionario_title: "Devocionário Pessoal",
    devocionario_subtitle: "Selecione suas orações da Manhã e da Noite, ou configure-as mais tarde no seu Altar.",
    morning_heading: "☀️ Oração da Manhã (Ao acordar)",
    night_heading: "🌙 Oração da Noite (Antes de dormir)",
    check_signum_crucis: "Sinal da Cruz",
    check_morning_offering: "Oferecimento do Dia",
    check_pater_noster: "Pai Nosso",
    check_ave_maria: "Ave Maria",
    check_gloria_patri: "Glória ao Pai",
    check_guardian_angel: "Santo Anjo da Guarda",
    check_sub_tuum: "À Vossa Proteção",
    check_salve_regina: "Salve Rainha",
    check_act_of_contrition: "Ato de Contrição",
    check_patron_saint: "Oração a {patron}",
    check_examination: "Breve Exame de Consciência",
    check_night_rest: "Oração de Descanso",
    check_psalm_91: "Salmo 91 (Refúgio do Altíssimo)",
    check_marian: "Oração a {marian}",
    step4_save_btn: "Salvar e Continuar",
    step4_skip_btn: "Configurar mais tarde",
    final_btn: "Entrar no meu Altar",
    step3_next_btn: "Consagrar Santuário",
    step_indicator: "Passo {current} de {total}",
    back_btn: "Voltar",
  },
  it: {
    welcome_title: "Benvenuto a LumenPax",
    privacy_notice: "Questo santuario digitale non richiede registrazioni, account né cookie. Le tue informazioni sono anonime e custodite solo sul tuo dispositivo.",
    privacy_badge: "Privacy Liturgica • Nessun account o tracciamento",
    name_label: "Come desideri essere chiamato nel tuo altare?",
    name_placeholder: "Es. Famiglia Rossi, Giovanni o Mia Dimora",
    step1_btn: "Inizia Configurazione",
    devotion_title: "I Tuoi Intercessori Celesti",
    devotion_subtitle: "Scegli il Santo Patrono e la Devozione Mariana che affiancheranno il Crocifisso nel tuo Altare.",
    patron_label: "Santo Patrono",
    marian_label: "Devozione Mariana",
    custom_choice: "Scrivere un'altra devozione...",
    step2_btn: "Continua alla Formazione",
    configure_devotions_later: "Configura più tardi nell'Altare",
    formation_title: "Formazione Liturgica",
    formation_subtitle: "Il significato sacro degli strumenti di preghiera.",
    candle_title: "Il Cero di Preghiera",
    candle_desc: "Simbolo di Cristo, Luce del mondo, e della nostra preghiera incessante di 9 giorni.",
    rosary_title: "Il Santo Rosario",
    rosary_desc: "Preghiera meditativa cristocentrica per mano della Vergine Maria.",
    novena_title: "La Novena",
    novena_desc: "Un ciclo di perseveranza di nove giorni, nato nel Cenacolo (At 1,14).",
    devotional_title: "Il Devozionale dell'Alba e del Tramonto",
    devotional_desc: "Le tue preghiere da comodino per consacrare il mattino al risveglio e ringraziare la sera prima di dormire, con una comoda lettura a caratteri grandi.",
    chapel_title: "La Cappella Intima",
    chapel_desc: "Cerchia riservata di intercessione per pregare con i propri cari per una causa comune, 100% privata e senza registrazione dati.",
    step3_btn: "Continua al Devozionale",
    devocionario_title: "Devozionale Personale",
    devocionario_subtitle: "Seleziona le tue preghiere del Mattino e della Notte, o configuralle più tardi nel tuo Altare.",
    morning_heading: "☀️ Preghiera del Mattino (Al risveglio)",
    night_heading: "🌙 Preghiera della Notte (Prima di dormire)",
    check_signum_crucis: "Segno della Croce",
    check_morning_offering: "Offerta del Giorno",
    check_pater_noster: "Padre Nostro",
    check_ave_maria: "Ave Maria",
    check_gloria_patri: "Gloria al Padre",
    check_guardian_angel: "Angelo Custode",
    check_sub_tuum: "Sotto la Tua Protezione",
    check_salve_regina: "Salve Regina",
    check_act_of_contrition: "Atto di Dolore",
    check_patron_saint: "Preghiera a {patron}",
    check_examination: "Breve Esame di Coscienza",
    check_night_rest: "Preghiera di Riposo",
    check_psalm_91: "Salmo 91 (Rifugio dell'Altissimo)",
    check_marian: "Preghiera a {marian}",
    step4_save_btn: "Salva e Continua",
    step4_skip_btn: "Configura più tardi",
    final_btn: "Entra nel mio Altare",
    step3_next_btn: "Consacra Santuario",
    step_indicator: "Passo {current} de {total}",
    back_btn: "Indietro",
  },
  fr: {
    welcome_title: "Bienvenue à LumenPax",
    privacy_notice: "Ce sanctuaire numérique n'utilise ni inscription, ni compte, ni cookies. Vos informations sont anonymes et conservées uniquement sur votre appareil.",
    privacy_badge: "Confidentialité Liturgique • Sans compte ni traçage",
    name_label: "Comment souhaitez-vous être nommé sur votre autel ?",
    name_placeholder: "Ex. Famille Martin, Pierre ou Mon Foyer",
    step1_btn: "Commencer la Configuration",
    devotion_title: "Vos Intercesseurs Célestes",
    devotion_subtitle: "Choisissez le Saint Patron et la Dévotion Mariale pour entourer le Crucifix de votre Autel.",
    patron_label: "Saint Patron",
    marian_label: "Dévotion Mariale",
    custom_choice: "Écrire une autre dévotion...",
    step2_btn: "Continuer vers la Formation",
    configure_devotions_later: "Configurer plus tard sur l'Autel",
    formation_title: "Formation Liturgique",
    formation_subtitle: "Le sens sacré des outils de prière.",
    candle_title: "Le Cierge de Prière",
    candle_desc: "Symbole du Christ, Lumière du monde, et de notre prière incessante de 9 jours.",
    rosary_title: "Le Saint Rosaire",
    rosary_desc: "Prière méditative christocentrique guidée par la Vierge Marie.",
    novena_title: "La Neuvaine",
    novena_desc: "Un cycle de persévérance de neuf jours, né au Cénacle (Ac 1:14).",
    devotional_title: "Le Dévotionnaire de l'Aube et du Crépuscule",
    devotional_desc: "Vos prières de chevet pour consacrer le matin au réveil et rendre grâce le soir avant de dormir, avec une lecture confortable en grands caractères.",
    chapel_title: "La Chapelle Intime",
    chapel_desc: "Cercle privé d'intercession pour prier avec vos proches pour une cause commune, 100% confidentiel sans inscription.",
    step3_btn: "Continuer vers le Dévotionnaire",
    devocionario_title: "Dévotionnaire Personnel",
    devocionario_subtitle: "Sélectionnez vos prières de l'Aube et du Soir, ou configurez-les plus tard sur votre Autel.",
    morning_heading: "☀️ Prière du Matin (Au réveil)",
    night_heading: "🌙 Prière du Soir (Avant de dormir)",
    check_signum_crucis: "Signe de la Croix",
    check_morning_offering: "Offrande du Jour",
    check_pater_noster: "Notre Père",
    check_ave_maria: "Je vous salue Marie",
    check_gloria_patri: "Gloire au Père",
    check_guardian_angel: "Ange Gardien",
    check_sub_tuum: "Sous l'Abri de Ta Miséricorde",
    check_salve_regina: "Salve Regina",
    check_act_of_contrition: "Acte de Contrition",
    check_patron_saint: "Prière à {patron}",
    check_examination: "Bref Examen de Conscience",
    check_night_rest: "Prière de Repos",
    check_psalm_91: "Psaume 91 (L'Abri du Très-Haut)",
    check_marian: "Prière à {marian}",
    step4_save_btn: "Enregistrer et Continuer",
    step4_skip_btn: "Configurer plus tard",
    final_btn: "Entrer dans mon Autel",
    step3_next_btn: "Consacrer le Sanctuaire",
    step_indicator: "Étape {current} sur {total}",
    back_btn: "Retour",
  },
  pl: {
    welcome_title: "Witaj w LumenPax",
    privacy_notice: "To cyfrowe sanktuarium nie wymaga rejestracji, kont ani plików cookie. Twoje dane są anonimowe i przechowywane wyłącznie na Twoim urządzeniu.",
    privacy_badge: "Prywatność Liturgiczna • Bez kont i śledzenia",
    name_label: "Jak chcesz być nazywany przy swoim ołtarzu?",
    name_placeholder: "Np. Rodzina Kowalskich, Jan lub Mój Dom",
    step1_btn: "Rozpocznij Konfigurację",
    devotion_title: "Twoi Niebiańscy Orędownicy",
    devotion_subtitle: "Wybierz Świętego Patrona i Wezwanie Maryjne, które będą strzec Ołtarza obok Krzyża.",
    patron_label: "Święty Patron",
    marian_label: "Kult Maryjny",
    custom_choice: "Wpisz inne wezwanie...",
    step2_btn: "Przejdź do Formacji",
    configure_devotions_later: "Skonfiguruj później przy Ołtarzu",
    formation_title: "Formacja Liturgiczna",
    formation_subtitle: "Święte znaczenie narzędzi modlitwy.",
    candle_title: "Świeca Modlitewna",
    candle_desc: "Symbol Chrystusa, Światłości świata, i naszej nieustannej 9-dniowej modlitwy.",
    rosary_title: "Święty Różaniec",
    rosary_desc: "Chrystocentryczna modlitwa medytacyjna prowadzona ręką Maryi.",
    novena_title: "Nowenna",
    novena_desc: "Dziewięciodniowy cykl wytrwałości, zrodzony w Wieczerniku (Dz 1, 14).",
    devotional_title: "Modlitewnik Świtu i Zmierzchu",
    devotional_desc: "Twoje codzienne modlitwy przy łóżku, by poświęcić poranek po przebudzeniu i dziękować nocą przed snem, z wygodnym czytaniem dużym drukiem.",
    chapel_title: "Kaplica Kameralna",
    chapel_desc: "Zamknięty krąg wstawienniczy do modlitwy z bliskimi we wspólnej sprawie, w 100% prywatny i bez rejestracji danych.",
    step3_btn: "Przejdź do Modlitewnika",
    devocionario_title: "Modlitewnik Osobisty",
    devocionario_subtitle: "Wybierz modlitwy Świtu i Zmierzchu teraz, lub skonfiguruj je później przy Ołtarzu.",
    morning_heading: "☀️ Modlitwa Poranna (Po przebudzeniu)",
    night_heading: "🌙 Modlitwa Wieczorna (Przed snem)",
    check_signum_crucis: "Znak Krzyża",
    check_morning_offering: "Ofiarowanie Dnia",
    check_pater_noster: "Ojcze Nasz",
    check_ave_maria: "Zdrowaś Maryjo",
    check_gloria_patri: "Chwała Ojcu",
    check_guardian_angel: "Anioł Stróż",
    check_sub_tuum: "Pod Twoją Obronę",
    check_salve_regina: "Witaj Królowo",
    check_act_of_contrition: "Akt Żalu",
    check_patron_saint: "Modlitwa do {patron}",
    check_examination: "Krótki Rachunek Sumienia",
    check_night_rest: "Modlitwa o Spoczynek",
    check_psalm_91: "Psalm 91 (Pod Osłoną Najwyższego)",
    check_marian: "Modlitwa do {marian}",
    step4_save_btn: "Zapisz i Kontynuuj",
    step4_skip_btn: "Skonfiguruj później",
    final_btn: "Wejdź do mojego Ołtarza",
    step3_next_btn: "Poświęć Sanktuarium",
    step_indicator: "Krok {current} z {total}",
    back_btn: "Wstecz",
  },
  de: {
    welcome_title: "Willkommen bei LumenPax",
    privacy_notice: "Dieses digitale Heiligtum benötigt keine Registrierung, Konten oder Cookies. Deine Daten sind anonym und werden ausschließlich auf deinem Gerät gespeichert.",
    privacy_badge: "Liturgischer Datenschutz • Ohne Konten oder Tracking",
    name_label: "Wie möchtest du an deinem Altar genannt werden?",
    name_placeholder: "Z. B. Familie Müller, Johannes oder Mein Zuhause",
    step1_btn: "Einrichtung starten",
    devotion_title: "Deine Himmlischen Fürsprecher",
    devotion_subtitle: "Wähle den Schutzpatron und die Marienandacht, die deinen Altar neben dem Kreuz begleiten.",
    patron_label: "Schutzpatron",
    marian_label: "Marienandacht",
    custom_choice: "Eigene Andacht eingeben...",
    step2_btn: "Weiter zur Einführung",
    configure_devotions_later: "Später am Altar einrichten",
    formation_title: "Liturgische Einführung",
    formation_subtitle: "Die heilige Bedeutung der Gebetswerkzeuge.",
    candle_title: "Gebetskerze",
    candle_desc: "Symbol für Christus, das Licht der Welt, und unser beständiges 9-tägiges Gebet.",
    rosary_title: "Heiliger Rosenkranz",
    rosary_desc: "Christozentrisches Betrachtungsgebet an der Hand Mariens.",
    novena_title: "Novene",
    novena_desc: "Neuntägiger Zyklus des beharrlichen Gebets aus dem Abendmahlssaal (Apg 1,14).",
    devotional_title: "Morgen- & Abendandachtsbuch",
    devotional_desc: "Deine täglichen Gebete am Morgen und vor dem Schlafengehen in angenehmer großer Schrift.",
    chapel_title: "Die Stille Kapelle",
    chapel_desc: "Ein vertraulicher Fürbittekreis zum gemeinsamen Gebet mit Angehörigen, 100% privat ohne Datenerfassung.",
    step3_btn: "Weiter zum Andachtsbuch",
    devocionario_title: "Persönliches Andachtsbuch",
    devocionario_subtitle: "Wähle jetzt deine Morgen- und Abendgebete oder richte sie später am Altar ein.",
    morning_heading: "☀️ Morgengebet (Beim Aufwachen)",
    night_heading: "🌙 Abendgebet (Vor dem Schlafen)",
    check_signum_crucis: "Kreuzzeichen",
    check_morning_offering: "Morgenopfer",
    check_pater_noster: "Vaterunser",
    check_ave_maria: "Gegrüßet seist du, Maria",
    check_gloria_patri: "Ehre sei dem Vater",
    check_guardian_angel: "Schutzengelgebet",
    check_sub_tuum: "Unter deinen Schutz und Schirm",
    check_salve_regina: "Salve Regina",
    check_act_of_contrition: "Reuegebet",
    check_patron_saint: "Gebet zu {patron}",
    check_examination: "Kurze Gewissenserforschung",
    check_night_rest: "Gebet zur Nachtruhe",
    check_psalm_91: "Psalm 91 (Unter dem Schirm des Höchsten)",
    check_marian: "Gebet zu {marian}",
    step4_save_btn: "Speichern und Weiter",
    step4_skip_btn: "Später einrichten",
    final_btn: "Meinen Altar betreten",
    step3_next_btn: "Heiligtum weihen",
    step_indicator: "Schritt {current} von {total}",
    back_btn: "Zurück",
  },
  tl: {
    welcome_title: "Maligayang pagdating sa LumenPax",
    privacy_notice: "Ang digital na santuwaryong ito ay hindi nangangailangan ng pagpaparehistro, account, o cookies. Ang iyong impormasyon ay pribado at nakatago lamang sa iyong aparato.",
    privacy_badge: "Liturhikal na Privacy • Walang account o pagsubaybay",
    name_label: "Paano mo nais tawagin sa iyong dambana?",
    name_placeholder: "Hal. Pamilya Santos, Juan o Aking Tahanan",
    step1_btn: "Simulan ang Pag-aayos",
    devotion_title: "Ang Iyong mga Tagapamagitan sa Langit",
    devotion_subtitle: "Piliin ang Santong Patron at Debosyong Mariano na magbabantay sa iyong Dambana sa tabi ng Krus.",
    patron_label: "Santong Patron",
    marian_label: "Debosyong Mariano",
    custom_choice: "Maglagay ng ibang debosyon...",
    step2_btn: "Magpatuloy sa Pagsasanay",
    configure_devotions_later: "Ayusin mamaya sa Dambana",
    formation_title: "Pagsasanay Liturhikal",
    formation_subtitle: "Ang banal na kahulugan ng mga kagamitan sa panalangin.",
    candle_title: "Kandila ng Panalangin",
    candle_desc: "Simbolo ni Kristo, ang Liwanag ng Mundo, at ng ating patuloy na 9-araw na panalangin.",
    rosary_title: "Banal na Rosaryo",
    rosary_desc: "Pagninilay na nakasentro kay Kristo sa paggabay ng kamay ni Maria.",
    novena_title: "Nobena",
    novena_desc: "Siyam na araw ng matiyagang panalangin na nagmula sa Senakulo (Gawa 1:14).",
    devotional_title: "Aklat-Dasalan sa Umaga at Gabi",
    devotional_desc: "Ang iyong pang-araw-araw na panalangin sa paggising at bago matulog na may malinaw at malaking titik.",
    chapel_title: "Ang Munting Kapilya",
    chapel_desc: "Pribadong pangkat ng pamamagitan upang manalangin kasama ang mga mahal sa buhay, 100% kumpidensyal at walang rehistro.",
    step3_btn: "Magpatuloy sa Aklat-Dasalan",
    devocionario_title: "Personal na Aklat-Dasalan",
    devocionario_subtitle: "Piliin ang iyong mga panalangin sa Umaga at Gabi ngayon, o ayusin ito mamaya sa Dambana.",
    morning_heading: "☀️ Panalangin sa Umaga (Sa Paggising)",
    night_heading: "🌙 Panalangin sa Gabi (Bago Matulog)",
    check_signum_crucis: "Antanda ng Krus",
    check_morning_offering: "Pag-aalay sa Umaga",
    check_pater_noster: "Ama Namin",
    check_ave_maria: "Aba Ginoong Maria",
    check_gloria_patri: "Luwalhati sa Ama",
    check_guardian_angel: "Anghel na Tagatanod",
    check_sub_tuum: "Sa Ilalim ng Iyong Pagkakandili",
    check_salve_regina: "Aba Po Santa Mariang Hari",
    check_act_of_contrition: "Pagsisisi",
    check_patron_saint: "Panalangin kay {patron}",
    check_examination: "Maikling Pagsusuri ng Budhi",
    check_night_rest: "Panalangin sa Pamamahinga",
    check_psalm_91: "Salmo 91 (Sa Lilim ng Kataas-taasan)",
    check_marian: "Panalangin kay {marian}",
    step4_save_btn: "I-save at Magpatuloy",
    step4_skip_btn: "Ayusin mamaya",
    final_btn: "Pumasok sa aking Dambana",
    step3_next_btn: "Italaga ang Santuwaryo",
    step_indicator: "Hakbang {current} ng {total}",
    back_btn: "Bumalik",
  },
  ko: {
    welcome_title: "LumenPax에 오신 것을 환영합니다",
    privacy_notice: "이 디지털 성소는 회원가입, 계정 또는 쿠키를 요구하지 않습니다. 모든 데이터는 익명으로 오직 귀하의 기기에만 보관됩니다.",
    privacy_badge: "전례적 개인정보 보호 • 계정 및 추적 없음",
    name_label: "제단에서 어떻게 불리기를 원하십니까?",
    name_placeholder: "예: 김가네 가정, 요한 또는 나의 집",
    step1_btn: "설정 시작하기",
    devotion_title: "천상의 전구자 선택",
    devotion_subtitle: "십자가 곁에서 당신의 제단을 지켜줄 수호성인과 성모 신심을 선택하세요.",
    patron_label: "수호성인",
    marian_label: "성모 신심",
    custom_choice: "직접 입력하기...",
    step2_btn: "전례 안내로 이동",
    configure_devotions_later: "나중에 제단에서 설정하기",
    formation_title: "전례 안내",
    formation_subtitle: "기도 도구에 담긴 거룩한 의미.",
    candle_title: "봉헌 초",
    candle_desc: "세상의 빛이신 그리스도와 9일간의 항구한 기도를 상징합니다.",
    rosary_title: "거룩한 묵주기도",
    rosary_desc: "성모님의 손을 잡고 바치는 그리스도 중심의 관상 기도.",
    novena_title: "9일 기도",
    novena_desc: "다락방에서 시작된 9일간의 항구한 기도 여정 (사도 1,14).",
    devotional_title: "아침·저녁 기도서",
    devotional_desc: "기상 후 아침을 봉헌하고 취침 전 감사드리는 큰 글씨 매일 기도서.",
    chapel_title: "작은 기도방",
    chapel_desc: "공동의 지향을 위해 소중한 이들과 함께 기도하는 비공개 모임으로, 회원가입 없이 100% 안전하게 보호됩니다.",
    step3_btn: "기도서 설정으로 이동",
    devocionario_title: "개인 매일 기도서",
    devocionario_subtitle: "지금 아침·저녁 기도문을 선택하거나 나중에 제단에서 설정할 수 있습니다.",
    morning_heading: "☀️ 아침 기도 (기상 후)",
    night_heading: "🌙 저녁 기도 (취침 전)",
    check_signum_crucis: "성호경",
    check_morning_offering: "아침 봉헌 기도",
    check_pater_noster: "주님의 기도",
    check_ave_maria: "성모송",
    check_gloria_patri: "영광송",
    check_guardian_angel: "수호천사에게 바치는 기도",
    check_sub_tuum: "성모님께 자비를 구하는 기도",
    check_salve_regina: "성모 찬송 (Salve Regina)",
    check_act_of_contrition: "통회기도",
    check_patron_saint: "{patron}께 바치는 기도",
    check_examination: "간단한 양심 성찰",
    check_night_rest: "안식을 위한 기도",
    check_psalm_91: "시편 91편 (지극히 높으신 분의 보호)",
    check_marian: "{marian}께 바치는 기도",
    step4_save_btn: "저장 및 계속",
    step4_skip_btn: "나중에 설정",
    final_btn: "내 제단으로 들어가기",
    step3_next_btn: "성소 봉헌하기",
    step_indicator: "{total}단계 중 {current}단계",
    back_btn: "뒤로",
  },
  vi: {
    welcome_title: "Chào mừng đến với LumenPax",
    privacy_notice: "Đền thánh kỹ thuật số này không yêu cầu đăng ký, tài khoản hay cookie. Dữ liệu của bạn được ẩn danh và chỉ lưu trữ trên thiết bị của bạn.",
    privacy_badge: "Bảo Mật Phụng Vụ • Không tài khoản hay theo dõi",
    name_label: "Bạn muốn được gọi tên gì bên bàn thờ của mình?",
    name_placeholder: "VD: Gia đình Nguyễn, Phêrô hoặc Mái Ấm Của Tôi",
    step1_btn: "Bắt Đầu Thiết Lập",
    devotion_title: "Các Đấng Bảo Trợ Trên Trời",
    devotion_subtitle: "Chọn Thánh Quan Thầy và Tước Hiệu Đức Mẹ sẽ đồng hành bên Bàn Thờ cùng Thánh Giá.",
    patron_label: "Thánh Quan Thầy",
    marian_label: "Tước Hiệu Đức Mẹ",
    custom_choice: "Nhập tên thánh khác...",
    step2_btn: "Tiếp Tục Tìm Hiểu",
    configure_devotions_later: "Thiết lập sau tại Bàn Thờ",
    formation_title: "Huấn Luyện Phụng Vụ",
    formation_subtitle: "Ý nghĩa thánh thiêng của các khí cụ cầu nguyện.",
    candle_title: "Nến Cầu Nguyện",
    candle_desc: "Biểu tượng Chúa Kitô, Ánh Sáng thế gian và lời cầu nguyện kiên trì suốt 9 ngày.",
    rosary_title: "Kinh Mân Côi",
    rosary_desc: "Lời cầu nguyện chiêm niệm đặt Chúa Kitô làm trung tâm dưới sự dẫn dắt của Mẹ Maria.",
    novena_title: "Tuần Cửu Nhật",
    novena_desc: "Hành trình 9 ngày kiên trì cầu nguyện khởi nguồn từ Nhà Tiệc Ly (Cv 1,14).",
    devotional_title: "Sổ Tay Kinh Sáng & Kinh Tối",
    devotional_desc: "Các kinh nguyện hằng ngày để thánh hiến buổi sáng khi thức dậy và tạ ơn trước khi ngủ với cỡ chữ lớn dễ đọc.",
    chapel_title: "Nguyện Đường Thân Mật",
    chapel_desc: "Vòng tròn cầu thay riêng tư để hiệp lời cầu nguyện cùng người thân, bảo mật 100% không cần đăng ký dữ liệu.",
    step3_btn: "Tiếp Tục Đến Sổ Tay Kinh Nguyện",
    devocionario_title: "Sổ Tay Kinh Nguyện Cá Nhân",
    devocionario_subtitle: "Chọn các kinh Sáng và Tối ngay bây giờ, hoặc thiết lập sau tại Bàn Thờ.",
    morning_heading: "☀️ Kinh Sáng (Khi thức dậy)",
    night_heading: "🌙 Kinh Tối (Trước khi ngủ)",
    check_signum_crucis: "Dấu Thánh Giá",
    check_morning_offering: "Kinh Dâng Ngày",
    check_pater_noster: "Kinh Lạy Cha",
    check_ave_maria: "Kinh Kính Mừng",
    check_gloria_patri: "Kinh Sáng Danh",
    check_guardian_angel: "Kinh Đức Thánh Thiên Thần Bản Mệnh",
    check_sub_tuum: "Kinh Trông Cậy",
    check_salve_regina: "Kinh Lạy Nữ Vương",
    check_act_of_contrition: "Kinh Ăn Năn Tội",
    check_patron_saint: "Kinh cầu cùng {patron}",
    check_examination: "Xét Mình Vắn Tắt",
    check_night_rest: "Kinh Bình An Đêm",
    check_psalm_91: "Thánh Vịnh 91 (Nương Bóng Đấng Tối Cao)",
    check_marian: "Kinh cầu cùng {marian}",
    step4_save_btn: "Lưu & Tiếp Tục",
    step4_skip_btn: "Thiết lập sau",
    final_btn: "Bước vào Bàn Thờ của tôi",
    step3_next_btn: "Thánh Hiến Đền Thánh",
    step_indicator: "Bước {current} / {total}",
    back_btn: "Quay lại",
  },
  ml: {
    welcome_title: "LumenPax-ലേക്ക് സ്വാഗതം",
    privacy_notice: "ഈ ഡിജിറ്റൽ സങ്കേതത്തിന് രജിസ്ട്രേഷനോ അക്കൗണ്ടുകളോ കുക്കികളോ ആവശ്യമില്ല. നിങ്ങളുടെ വിവരങ്ങൾ പൂർണ്ണമായും നിങ്ങളുടെ ഉപകരണത്തിൽ മാത്രം സൂക്ഷിക്കുന്നു.",
    privacy_badge: "ആരാധനാക്രമ സ്വകാര്യത • അക്കൗണ്ടുകളോ ട്രാക്കിംഗോ ഇല്ല",
    name_label: "നിങ്ങളുടെ അൾത്താരയിൽ ഏത് പേരിൽ അറിയപ്പെടാൻ ആഗ്രഹിക്കുന്നു?",
    name_placeholder: "ഉദാ: ജോസഫ് കുടുംബം, തോമസ് അല്ലെങ്കിൽ എന്റെ ഭവനം",
    step1_btn: "ക്രമീകരണം ആരംഭിക്കുക",
    devotion_title: "നിങ്ങളുടെ സ്വർഗ്ഗീയ മധ്യസ്ഥർ",
    devotion_subtitle: "കുരിശിനരികിൽ നിങ്ങളുടെ അൾത്താര കാത്തുസൂക്ഷിക്കാൻ മധ്യസ്ഥ വിശുദ്ധനെയും മാതാവിന്റെ ഭക്തിയും തിരഞ്ഞെടുക്കുക.",
    patron_label: "മധ്യസ്ഥ വിശുദ്ധൻ",
    marian_label: "മരിയൻ ഭക്തി",
    custom_choice: "മറ്റൊരു നാമം നൽകുക...",
    step2_btn: "പരിശീലനത്തിലേക്ക് തുടരുക",
    configure_devotions_later: "പിന്നീട് അൾത്താരയിൽ ക്രമീകരിക്കുക",
    formation_title: "ആരാധനാക്രമ പരിശീലനം",
    formation_subtitle: "പ്രാർത്ഥനാ ഉപകരണങ്ങളുടെ വിശുദ്ധമായ അർത്ഥം.",
    candle_title: "പ്രാർത്ഥനാ മെഴുകുതിരി",
    candle_desc: "ലോകത്തിന്റെ പ്രകാശമായ ക്രിസ്തുവിന്റെയും നമ്മുടെ 9 ദിവസത്തെ നിരന്തര പ്രാർത്ഥനയുടെയും പ്രതീകം.",
    rosary_title: "പരിശുദ്ധ ജപമാല",
    rosary_desc: "പരിശുദ്ധ മറിയത്തിന്റെ കൈപിടിച്ച് ക്രിസ്തുവിനെ ധ്യാനിക്കുന്ന പ്രാർത്ഥന.",
    novena_title: "നൊവേന",
    novena_desc: "സെഹിയോൻ മാളികയിൽ ആരംഭിച്ച ഒമ്പത് ദിവസത്തെ തീക്ഷ്ണമായ പ്രാർത്ഥന (നടപടി 1:14).",
    devotional_title: "പ്രഭാത & സന്ധ്യാ പ്രാർത്ഥനാഗ്രന്ഥം",
    devotional_desc: "ഉണരുമ്പോൾ പ്രഭാതം സമർപ്പിക്കാനും ഉറങ്ങും മുമ്പ് നന്ദി പറയാനുമുള്ള നിങ്ങളുടെ ദൈനംദിന പ്രാർത്ഥനകൾ.",
    chapel_title: "സന്ധ്യാ നമസ്കാരം കൂട്ടായ്മ",
    chapel_desc: "ഒരു പൊതു നിയോഗത്തിനായി പ്രിയപ്പെട്ടവരോടൊപ്പം പ്രാർത്ഥിക്കാനുള്ള രഹസ്യ കൂട്ടായ്മ, രജിസ്ട്രേഷൻ ഇല്ലാതെ 100% സ്വകാര്യം.",
    step3_btn: "പ്രാർത്ഥനാഗ്രന്ഥത്തിലേക്ക് തുടരുക",
    devocionario_title: "വ്യക്തിഗത പ്രാർത്ഥനാഗ്രന്ഥം",
    devocionario_subtitle: "പ്രഭാത, രാത്രി പ്രാർത്ഥനകൾ ഇപ്പോൾ തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ പിന്നീട് ക്രമീകരിക്കുക.",
    morning_heading: "☀️ പ്രഭാത പ്രാർത്ഥന (ഉണരുമ്പോൾ)",
    night_heading: "🌙 രാത്രി പ്രാർത്ഥന (ഉറങ്ങുന്നതിന് മുമ്പ്)",
    check_signum_crucis: "കുരിശടയാളം",
    check_morning_offering: "പ്രഭാത സമർപ്പണം",
    check_pater_noster: "സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ",
    check_ave_maria: "നന്മനിറഞ്ഞ മറിയമേ",
    check_gloria_patri: "പിതാവിനും പുത്രനും",
    check_guardian_angel: "കാവൽ മാലാഖയോടുള്ള പ്രാർത്ഥന",
    check_sub_tuum: "ദൈവമാതാവേ നിന്റെ തണലിൽ",
    check_salve_regina: "പരിശുദ്ധ രാജ്ഞീ",
    check_act_of_contrition: "മനസ്താപപ്രകരണം",
    check_patron_saint: "{patron} പുണ്യവാളനോടുള്ള പ്രാർത്ഥന",
    check_examination: "ലഘു മനസ്സാക്ഷി പരിശോധന",
    check_night_rest: "രാത്രി വിശ്രമ പ്രാർത്ഥന",
    check_psalm_91: "സങ്കീർത്തനം 91",
    check_marian: "{marian} മാതാവിനോടുള്ള പ്രാർത്ഥന",
    step4_save_btn: "സേവ് ചെയ്ത് തുടരുക",
    step4_skip_btn: "പിന്നീട് ക്രമീകരിക്കുക",
    final_btn: "എന്റെ അൾത്താരയിലേക്ക് പ്രവേശിക്കുക",
    step3_next_btn: "സങ്കേതം പ്രതിഷ്ഠിക്കുക",
    step_indicator: "ഘട്ടം {current} / {total}",
    back_btn: "തിരികെ",
  },
  id: {
    welcome_title: "Selamat Datang di LumenPax",
    privacy_notice: "Tempat suci digital ini tidak memerlukan pendaftaran, akun, atau cookie. Data Anda bersifat anonim dan disimpan sepenuhnya di perangkat Anda.",
    privacy_badge: "Privasi Liturgis • Tanpa akun atau pelacakan",
    name_label: "Bagaimana Anda ingin disapa di altar Anda?",
    name_placeholder: "Mis. Keluarga Pratama, Yohanes, atau Rumahku",
    step1_btn: "Mulai Pengaturan",
    devotion_title: "Pendoa Syafaat Surgawi Anda",
    devotion_subtitle: "Pilih Santo Pelindung dan Devosi Maria yang akan mendampingi Altar Anda di samping Salib.",
    patron_label: "Santo Pelindung",
    marian_label: "Devosi Maria",
    custom_choice: "Tulis devosi lainnya...",
    step2_btn: "Lanjut ke Pembinaan",
    configure_devotions_later: "Atur nanti di Altar",
    formation_title: "Pembinaan Liturgis",
    formation_subtitle: "Makna suci dari sarana-sarana doa.",
    candle_title: "Lilin Doa",
    candle_desc: "Lambang Kristus, Terang Dunia, dan doa tekun kita selama 9 hari.",
    rosary_title: "Rosario Suci",
    rosary_desc: "Doa kontemplatif berpusat pada Kristus dengan tuntunan tangan Bunda Maria.",
    novena_title: "Novena",
    novena_desc: "Siklus sembilan hari ketekunan doa yang lahir di Ruang Atas (Kis 1:14).",
    devotional_title: "Buku Doa Pagi & Malam",
    devotional_desc: "Doa harian Anda untuk menguduskan pagi saat bangun tidur dan bersyukur di malam hari sebelum istirahat.",
    chapel_title: "Kapel Hening",
    chapel_desc: "Lingkaran syafaat tertutup untuk berdoa bersama orang terkasih bagi intensi bersama, 100% pribadi tanpa pendataan akun.",
    step3_btn: "Lanjut ke Buku Doa",
    devocionario_title: "Buku Doa Pribadi",
    devocionario_subtitle: "Pilih doa Pagi dan Malam Anda sekarang, atau atur nanti di Altar.",
    morning_heading: "☀️ Doa Pagi (Saat Bangun Tidur)",
    night_heading: "🌙 Doa Malam (Sebelum Tidur)",
    check_signum_crucis: "Tanda Salib",
    check_morning_offering: "Doa Persembahan Pagi",
    check_pater_noster: "Bapa Kami",
    check_ave_maria: "Salam Maria",
    check_gloria_patri: "Kemuliaan",
    check_guardian_angel: "Malaikat Pelindung",
    check_sub_tuum: "Di Bawah Perlindunganmu",
    check_salve_regina: "Salam Ya Ratu",
    check_act_of_contrition: "Doa Tobat",
    check_patron_saint: "Doa kepada {patron}",
    check_examination: "Pemeriksaan Batin Singkat",
    check_night_rest: "Doa Istirahat Malam",
    check_psalm_91: "Mazmur 91 (Dalam Naungan Yang Mahatinggi)",
    check_marian: "Doa kepada {marian}",
    step4_save_btn: "Simpan & Lanjutkan",
    step4_skip_btn: "Atur nanti",
    final_btn: "Masuk ke Altar Saya",
    step3_next_btn: "Kuduskan Tempat Suci",
    step_indicator: "Langkah {current} dari {total}",
    back_btn: "Kembali",
  },
  sw: {
    welcome_title: "Karibu LumenPax",
    privacy_notice: "Patakatifu hapa pa kidijitali hapahitaji usajili, akaunti wala vidakuzi. Taarifa zako ni za faragha na zinahifadhiwa kwenye kifaa chako pekee.",
    privacy_badge: "Faragha ya Kiliturujia • Bila akaunti wala ufuatiliaji",
    name_label: "Ungependa kuitwaje kwenye altare yako?",
    name_placeholder: "Mf. Familia ya Yohane, Maria au Nyumba Yangu",
    step1_btn: "Anza Usanidi",
    devotion_title: "Waombezi Wako wa Mbinguni",
    devotion_subtitle: "Chagua Mtakatifu Msimamizi na Ibada ya Maria watakaolinda Altare yako kando ya Msalaba.",
    patron_label: "Mtakatifu Msimamizi",
    marian_label: "Ibada ya Bikira Maria",
    custom_choice: "Andika ibada nyingine...",
    step2_btn: "Endelea kwenye Mafundisho",
    configure_devotions_later: "Sanidi baadaye kwenye Altare",
    formation_title: "Mafundisho ya Kiliturujia",
    formation_subtitle: "Maana takatifu ya vifaa vya sala.",
    candle_title: "Mshumaa wa Sala",
    candle_desc: "Ishara ya Kristo, Mwanga wa Ulimwengu, na sala yetu ya kudumu ya siku 9.",
    rosary_title: "Rozari Takatifu",
    rosary_desc: "Sala ya tafakuri inayomlenga Kristo ikiongozwa na mkono wa Mama Maria.",
    novena_title: "Novena",
    novena_desc: "Mzunguko wa siku tisa wa kudumu katika sala uliozaliwa katika Chumba cha Juu (Mdo 1:14).",
    devotional_title: "Kitabu cha Sala za Asubuhi na Jioni",
    devotional_desc: "Sala zako za kila siku za kuweka wakfu asubuhi unapoamka na kushukuru usiku kabla ya kulala.",
    chapel_title: "Jumuiya ya Sala",
    chapel_desc: "Mzunguko wa faragha wa maombezi kusali na wapendwa wako kwa nia moja, faragha ya 100% bila kujiandikisha.",
    step3_btn: "Endelea kwenye Kitabu cha Sala",
    devocionario_title: "Kitabu Binafsi cha Sala",
    devocionario_subtitle: "Chagua sala zako za Asubuhi na Usiku sasa, au uzisanidi baadaye kwenye Altare.",
    morning_heading: "☀️ Sala ya Asubuhi (Unapoamka)",
    night_heading: "🌙 Sala ya Usiku (Kabla ya Kulala)",
    check_signum_crucis: "Ishara ya Msalaba",
    check_morning_offering: "Majitoleo ya Asubuhi",
    check_pater_noster: "Baba Yetu",
    check_ave_maria: "Salamu Maria",
    check_gloria_patri: "Atukuzwe Baba",
    check_guardian_angel: "Malaika Mlinzi",
    check_sub_tuum: "Chini ya Ulinzi Wako",
    check_salve_regina: "Salamu Malkia",
    check_act_of_contrition: " Sala ya Kitubio",
    check_patron_saint: "Sala kwa {patron}",
    check_examination: "Uchunguzi Mfupi wa Dhamiri",
    check_night_rest: "Sala ya Kupumzika Usiku",
    check_psalm_91: "Zaburi 91 (Katika Ulinzi wa Aliye Juu)",
    check_marian: "Sala kwa {marian}",
    step4_save_btn: "Hifadhi na Endelea",
    step4_skip_btn: "Sanidi baadaye",
    final_btn: "Ingia kwenye Altare Yangu",
    step3_next_btn: "Weka Wakfu Patakatifu",
    step_indicator: "Hatua {current} kati ya {total}",
    back_btn: "Rudi",
  },
  hr: {
    welcome_title: "Dobrodošli u LumenPax",
    privacy_notice: "Ovo digitalno svetište ne zahtijeva registraciju, račune niti kolačiće. Vaši su podaci anonimni i pohranjeni isključivo na vašem uređaju.",
    privacy_badge: "Liturgijska Privatnost • Bez računa i praćenja",
    name_label: "Kako želite biti oslovljeni pred svojim oltarom?",
    name_placeholder: "Npr. Obitelj Horvat, Ivan ili Moj Dom",
    step1_btn: "Započni Postavljanje",
    devotion_title: "Vaši Nebeski Zagovornici",
    devotion_subtitle: "Odaberite Sveca Zaštitnika i Marijansku pobožnost koji će čuvati Oltar uz Križ.",
    patron_label: "Svetac Zaštitnik",
    marian_label: "Marijanska Pobožnost",
    custom_choice: "Upišite drugu pobožnost...",
    step2_btn: "Nastavi na Formaciju",
    configure_devotions_later: "Postavi kasnije na Oltaru",
    formation_title: "Liturgijska Formacija",
    formation_subtitle: "Sveto značenje molitvenih sredstava.",
    candle_title: "Molitvena Svijeća",
    candle_desc: "Simbol Krista, Svjetla svijeta, i naše ustrajne 9-dnevne molitve.",
    rosary_title: "Sveta Krunica",
    rosary_desc: "Kristocentrična kontemplativna molitva vođena Marijinom rukom.",
    novena_title: "Devetnica",
    novena_desc: "Devetodnevni ciklus ustrajnosti rođen u Dvorani Posljednje večere (Dj 1, 14).",
    devotional_title: "Jutarnji i Večernji Molitvenik",
    devotional_desc: "Vaše svakodnevne molitve za posvetu jutra pri buđenju i zahvalu navečer prije počinka.",
    chapel_title: "Uža Molitvena Kapela",
    chapel_desc: "Zatvoreni krug zagovora za molitvu s bližnjima za zajedničku nakanu, 100% privatno i bez prikupljanja podataka.",
    step3_btn: "Nastavi na Molitvenik",
    devocionario_title: "Osobni Molitvenik",
    devocionario_subtitle: "Odaberite jutarnje i večernje molitve sada ili ih postavite kasnije na Oltaru.",
    morning_heading: "☀️ Jutarnja Molitva (Pri buđenju)",
    night_heading: "🌙 Večernja Molitva (Prije spavanja)",
    check_signum_crucis: "Znak Križa",
    check_morning_offering: "Jutarnje Prikazanje",
    check_pater_noster: "Oče Naš",
    check_ave_maria: "Zdravo Marijo",
    check_gloria_patri: "Slava Ocu",
    check_guardian_angel: "Anđeo Čuvar",
    check_sub_tuum: "Pod Tvoju Obranu",
    check_salve_regina: "Zdravo Kraljice",
    check_act_of_contrition: "Čin Kajanja",
    check_patron_saint: "Molitva za {patron}",
    check_examination: "Kratki Ispit Savjesti",
    check_night_rest: "Molitva za Miran Počinak",
    check_psalm_91: "Psalam 91 (Pod Zaštitom Svevišnjega)",
    check_marian: "Molitva za {marian}",
    step4_save_btn: "Spremi i Nastavi",
    step4_skip_btn: "Postavi kasnije",
    final_btn: "Uđi u moj Oltar",
    step3_next_btn: "Posveti Svetište",
    step_indicator: "Korak {current} od {total}",
    back_btn: "Natrag",
  },
  ht: {
    welcome_title: "Byenvini nan LumenPax",
    privacy_notice: "Sanktyè dijital sa a pa mande enskripsyon, kont oswa cookies. Done w yo anonim epi yo konsève sèlman sou aparèy ou a.",
    privacy_badge: "Konfidansyalite Litijik • San kont ni trasaj",
    name_label: "Kijan ou vle yo rele w devan lotèl ou a?",
    name_placeholder: "Egz. Fanmi Pierre, Jan oswa Lakay Mwen",
    step1_btn: "Kòmanse Konfigirasyon an",
    devotion_title: "Entèsesè Selès Ou yo",
    devotion_subtitle: "Chwazi Sen Patwon ak Devosyon Maryal ki pral veye sou Lotèl la bò kote Kwa a.",
    patron_label: "Sen Patwon",
    marian_label: "Devosyon Maryal",
    custom_choice: "Ekri yon lòt devosyon...",
    step2_btn: "Kontinye nan Fòmasyon",
    configure_devotions_later: "Konfigire pita sou Lotèl la",
    formation_title: "Fòmasyon Litijik",
    formation_subtitle: "Sans sakre zouti lapriyè yo.",
    candle_title: "Balèn Lapriyè",
    candle_desc: "Senbòl Kris la, Limyè mond lan, ak lapriyè pèseveran 9 jou nou an.",
    rosary_title: "Sen Wozè",
    rosary_desc: "Priyè kontanplatif santre sou Kris la ki gide pa men Manman Mari.",
    novena_title: "Novèn",
    novena_desc: "Sik nèf jou pèseverans ki fèt nan Senak la (Travay 1, 14).",
    devotional_title: "Devosyonè Maten ak Aswè",
    devotional_desc: "Priyè chak jou ou yo pou konsakre maten an lè w leve epi remèsye Bondye aswè anvan w dòmi.",
    chapel_title: "Chapèl Entim",
    chapel_desc: "Yon sèk lapriyè fèmen pou priye ak moun ou renmen yo pou yon entansyon komen, 100% prive san okenn enskripsyon.",
    step3_btn: "Kontinye nan Devosyonè a",
    devocionario_title: "Devosyonè Pèsonèl",
    devocionario_subtitle: "Chwazi priyè Maten ak Aswè ou yo kounye a, oswa konfigire yo pita sou Lotèl la.",
    morning_heading: "☀️ Priyè Maten (Lè w leve)",
    night_heading: "🌙 Priyè Aswè (Anvan w dòmi)",
    check_signum_crucis: "Siy Lakwa",
    check_morning_offering: "Ofrann Maten",
    check_pater_noster: "Papa Nou",
    check_ave_maria: "Jezi Mari",
    check_gloria_patri: "Glwa pou Papa a",
    check_guardian_angel: "Zanj Gadyen",
    check_sub_tuum: "Anba Pwoteksyon Ou",
    check_salve_regina: "Salve Regina",
    check_act_of_contrition: "Akt Kontrisyon",
    check_patron_saint: "Priyè pou {patron}",
    check_examination: "Ti Egzamen Konsyans",
    check_night_rest: "Priyè pou Repo Nwit la",
    check_psalm_91: "Sòm 91 (Anba lonbraj Toupisan an)",
    check_marian: "Priyè pou {marian}",
    step4_save_btn: "Anrejistre epi Kontinye",
    step4_skip_btn: "Konfigire pita",
    final_btn: "Antre nan Lotèl mwen",
    step3_next_btn: "Konsakre Sanktyè a",
    step_indicator: "Etap {current} sou {total}",
    back_btn: "Retounen",
  }
};

export default function Onboarding({
  locale = "es",
  country = "ES",
  initialSaints = [],
  onComplete
}: OnboardingProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isStandalone, setIsStandalone] = useState(false);
  const [userName, setUserName] = useState("");
  const [patron, setPatron] = useState("San Padre Pío de Pietrelcina");
  const [customPatron, setCustomPatron] = useState("");
  const [marian, setMarian] = useState("Nuestra Señora del Socorro");
  const [customMarian, setCustomMarian] = useState("");

  // Estado del Devocionario dentro del Onboarding
  const [devConfig, setDevConfig] = useState<DevocionarioConfig>(() => {
    return getDevocionarioConfig();
  });

  const texts = ONBOARDING_I18N[locale] || ONBOARDING_I18N.es;

  // Detectar si la app ya corre en modo standalone
  useEffect(() => {
    if (typeof window !== "undefined") {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true ||
        document.referrer.includes("android-app://");
      const id = setTimeout(() => setIsStandalone(standalone), 0);
      return () => clearTimeout(id);
    }
  }, []);

  // Adaptación devocional según país al inicio (respetando siempre preferencias previas si existen)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const existingP = safeGetItem('patron_saint');
      const existingM = safeGetItem('marian_devotion');
      let pTitle: string | null = null;
      let mTitle: string | null = null;
      if (existingP) {
        try {
          const parsed = JSON.parse(existingP);
          pTitle = (parsed && typeof parsed === 'object' ? parsed.title : existingP) || null;
        } catch {
          pTitle = existingP.trim() || null;
        }
      }
      if (existingM) {
        try {
          const parsed = JSON.parse(existingM);
          mTitle = (parsed && typeof parsed === 'object' ? parsed.title : existingM) || null;
        } catch {
          mTitle = existingM.trim() || null;
        }
      }

      const devotion = countryDevotionMap(country);
      const id = setTimeout(() => {
        if (pTitle) setPatron(pTitle);
        else if (devotion) setPatron(devotion.s);

        if (mTitle) setMarian(mTitle);
        else if (devotion) setMarian(devotion.m);
      }, 0);
      return () => clearTimeout(id);
    } catch {
      // ignore
    }
  }, [country]);

  const effectivePatron = patron === "custom" ? (customPatron.trim() || "San José") : patron;
  const effectiveMarian = marian === "custom" ? (customMarian.trim() || "Virgen de Guadalupe") : marian;

  const handleFinish = () => {
    const finalName = userName.trim() || "Mi Hogar";

    // Buscar en catálogo si hay id e imagen correspondiente
    const matchedPatron = initialSaints.find(
      s => s.title.toLowerCase() === effectivePatron.toLowerCase() ||
           s.canonical_name.toLowerCase() === effectivePatron.toLowerCase()
    );
    const matchedMarian = initialSaints.find(
      s => s.title.toLowerCase() === effectiveMarian.toLowerCase() ||
           s.canonical_name.toLowerCase() === effectiveMarian.toLowerCase()
    );

    const patronData = {
      id: matchedPatron?.id || null,
      title: effectivePatron,
      image_url: matchedPatron?.image_url || null
    };

    const marianData = {
      id: matchedMarian?.id || null,
      title: effectiveMarian,
      image_url: matchedMarian?.image_url || null
    };

    if (typeof window !== "undefined") {
      try {
        safeSetItem("lumenpax_user_name", finalName);
        safeSetItem("user_name", finalName);
        safeSetItem("patron_saint", JSON.stringify(patronData));
        safeSetItem("marian_devotion", JSON.stringify(marianData));
        safeSetItem("lumenpax_onboarding_completed", "true");
        safeSetItem("lastFreeAccessNoticeTimestamp", String(Date.now()));
        schedulePatronFeastReminders(initialSaints, locale);
      } catch {}
      triggerSilentPreferencesBackup(500);
    }

    onComplete({
      userName: finalName,
      patronTitle: effectivePatron,
      patronImageUrl: patronData.image_url,
      patronId: patronData.id,
      marianTitle: effectiveMarian,
      marianImageUrl: marianData.image_url,
      marianId: marianData.id
    });
  };

  const handleToggleMorning = (key: keyof DevocionarioConfig['morning']) => {
    setDevConfig(prev => ({
      ...prev,
      morning: {
        ...prev.morning,
        [key]: !prev.morning[key]
      }
    }));
  };

  const handleToggleNight = (key: keyof DevocionarioConfig['night']) => {
    setDevConfig(prev => ({
      ...prev,
      night: {
        ...prev.night,
        [key]: !prev.night[key]
      }
    }));
  };

  const handleSaveDevocionarioAndContinue = () => {
    saveDevocionarioConfig(devConfig);
    if (isStandalone) {
      handleFinish();
    } else {
      setStep(5);
    }
  };

  const handleSkipDevocionario = () => {
    saveDevocionarioConfig(DEFAULT_DEVOCIONARIO_CONFIG);
    if (isStandalone) {
      handleFinish();
    } else {
      setStep(5);
    }
  };

  // Cálculo 100% dinámico del total de pasos garantizando que X <= Y jamás muestre "Paso 4 de 3"
  const totalSteps = isStandalone ? 4 : 5;
  const displayTotalSteps = Math.max(step, totalSteps);

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col justify-between max-h-[92vh] overflow-y-auto text-[#111113] dark:text-[#F4F4F5]">
        
        {/* Cabecera / Indicador de Paso con separación perfecta entre punto y texto */}
        <div className="flex items-center justify-between border-b border-[#D6CFC2] dark:border-zinc-800 pb-3 mb-6 gap-3 w-full">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse shrink-0" />
            <span className="text-xs font-serif uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold whitespace-nowrap">
              LumenPax Sanctum
            </span>
          </div>
          <span className="text-xs font-mono text-[#4A463F] dark:text-[#D4D4D8] shrink-0 lining-nums tabular-nums">
            {texts.step_indicator
              .replace("{current}", String(step))
              .replace("{total}", String(displayTotalSteps))}
          </span>
        </div>

        {/* ── PANTALLA 1: PRIVACIDAD Y NOMBRE ── */}
        {step === 1 && (
          <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/40 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37]">
                <Shield size={28} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
                {texts.welcome_title}
              </h2>
              <div className="inline-flex items-center justify-center text-center gap-1.5 px-3 py-1 mt-2 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-xs text-[#4A463F] dark:text-[#D4D4D8] font-sans">
                <Shield size={12} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>{texts.privacy_badge}</span>
              </div>
            </div>

            <p className="text-base font-serif leading-relaxed text-[#4A463F] dark:text-[#D4D4D8] text-center bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 p-4 rounded-2xl shadow-inner">
              &quot;{texts.privacy_notice}&quot;
            </p>

            {/* Aviso Fraterno de Lanzamiento: Versión 1.0 · Edición Fundacional de Acceso Libre */}
            <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/40 text-left space-y-1.5">
              <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base">
                <Flame size={16} className="shrink-0" />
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
              <p className="text-base text-[#111113] dark:text-[#F4F4F5] font-serif leading-relaxed">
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

            <div className="flex flex-col gap-2 mt-2">
              <label htmlFor="onboarding-user-name" className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] font-serif">
                {texts.name_label}
              </label>
              <input
                id="onboarding-user-name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={texts.name_placeholder}
                className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl px-4 py-3.5 text-base text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#5A5449] dark:placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all font-serif"
                autoFocus
              />
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-4 w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <span>{texts.step1_btn}</span>
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* ── PANTALLA 2: DEVOCIONES (SANTO Y VIRGEN) ── */}
        {step === 2 && (
          <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
                {texts.devotion_title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] mt-1 font-serif leading-relaxed">
                {texts.devotion_subtitle}
              </p>
            </div>

            {/* Selector 1: Santo Patrono */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="onboarding-patron" className="text-xs uppercase tracking-wider font-bold text-[#4A463F] dark:text-zinc-300 font-serif flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                {texts.patron_label}
              </label>
              <select
                id="onboarding-patron"
                value={patron}
                onChange={(e) => setPatron(e.target.value)}
                className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-3 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none font-serif cursor-pointer"
              >
                {DEFAULT_PATRONS.map(p => (
                  <option key={p} value={p} className="bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5]">
                    {p}
                  </option>
                ))}
                <option value="custom" className="bg-[#FDFBF7] dark:bg-[#27272A] text-[#78530D] dark:text-[#E5C158]">
                  + {texts.custom_choice}
                </option>
              </select>
              {patron === "custom" && (
                <input
                  type="text"
                  value={customPatron}
                  onChange={(e) => setCustomPatron(e.target.value)}
                  placeholder="Nombre de tu Santo Patrono..."
                  className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-sm text-[#111113] dark:text-[#F4F4F5] mt-1 outline-none"
                />
              )}
            </div>

            {/* Selector 2: Advocación Mariana */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="onboarding-marian" className="text-xs uppercase tracking-wider font-bold text-[#4A463F] dark:text-zinc-300 font-serif flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                {texts.marian_label}
              </label>
              <select
                id="onboarding-marian"
                value={marian}
                onChange={(e) => setMarian(e.target.value)}
                className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-3 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none font-serif cursor-pointer"
              >
                {DEFAULT_MARIAN.map(m => (
                  <option key={m} value={m} className="bg-[#FDFBF7] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5]">
                    {m}
                  </option>
                ))}
                <option value="custom" className="bg-[#FDFBF7] dark:bg-[#27272A] text-[#78530D] dark:text-[#E5C158]">
                  + {texts.custom_choice}
                </option>
              </select>
              {marian === "custom" && (
                <input
                  type="text"
                  value={customMarian}
                  onChange={(e) => setCustomMarian(e.target.value)}
                  placeholder="Nombre de la Advocación Mariana..."
                  className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-sm text-[#111113] dark:text-[#F4F4F5] mt-1 outline-none"
                />
              )}
            </div>

            {/* Previsualización del Tríptico */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3 flex items-center justify-around text-center mt-1 gap-2">
              <div className="flex flex-col items-center min-w-0">
                <div className="w-8 h-12 rounded-t-full bg-[#FDFBF7] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-xs text-[#78530D] dark:text-[#E5C158]">
                  †
                </div>
                <span className="text-xs font-serif text-[#111113] dark:text-[#F4F4F5] mt-1 break-words text-center leading-snug max-w-[120px]">
                  {effectivePatron}
                </span>
              </div>

              <div className="flex flex-col items-center shrink-0">
                <span className="text-lg text-[#78530D] dark:text-[#D4AF37] font-serif font-bold">☩</span>
                <span className="text-xs uppercase tracking-wider text-[#4A463F] dark:text-[#D4D4D8] font-serif">
                  Crucifijo
                </span>
              </div>

              <div className="flex flex-col items-center min-w-0">
                <div className="w-8 h-12 rounded-t-full bg-[#FDFBF7] dark:bg-[#18181B] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-xs text-[#78530D] dark:text-[#E5C158]">
                  M
                </div>
                <span className="text-xs font-serif text-[#111113] dark:text-[#F4F4F5] mt-1 break-words text-center leading-snug max-w-[120px]">
                  {effectiveMarian}
                </span>
              </div>
            </div>

            {/* Enlace sutil para configurar más tarde en el altar */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-xs sm:text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {texts.configure_devotions_later}
              </button>
            </div>

            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>{texts.back_btn}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>{texts.step2_btn}</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ── PANTALLA 3: FORMACIÓN LITÚRGICA (4 HERRAMIENTAS) ── */}
        {step === 3 && (
          <div className="flex flex-col gap-3.5 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
                {texts.formation_title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] mt-1 font-serif leading-relaxed">
                {texts.formation_subtitle}
              </p>
            </div>

            {/* Tarjeta 1: Cirio de Oración */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <Flame size={18} className="fill-[#D4AF37]/20" />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-tight">
                  {texts.candle_title}
                </h4>
                <p className="text-xs font-serif text-[#4A463F] dark:text-zinc-300 leading-snug mt-0.5">
                  {texts.candle_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 2: Santo Rosario */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <RosaryIcon size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-tight">
                  {texts.rosary_title}
                </h4>
                <p className="text-xs font-serif text-[#4A463F] dark:text-zinc-300 leading-snug mt-0.5">
                  {texts.rosary_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 3: La Novena */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <CalendarClock size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-tight">
                  {texts.novena_title}
                </h4>
                <p className="text-xs font-serif text-[#4A463F] dark:text-zinc-300 leading-snug mt-0.5">
                  {texts.novena_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 4: El Devocionario del Alba y del Ocaso */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-tight">
                  {texts.devotional_title}
                </h4>
                <p className="text-xs font-serif text-[#4A463F] dark:text-zinc-300 leading-snug mt-0.5">
                  {texts.devotional_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 5: Capilla Íntima */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <Users size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-tight">
                  {texts.chapel_title}
                </h4>
                <p className="text-xs font-serif text-[#4A463F] dark:text-zinc-300 leading-snug mt-0.5">
                  {texts.chapel_desc}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>{texts.back_btn}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold font-serif py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>{texts.step3_btn}</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ── PANTALLA 4: CONFIGURACIÓN DEL DEVOCIONARIO PERSONAL ── */}
        {step === 4 && (
          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
                {texts.devocionario_title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] mt-1 font-serif leading-relaxed">
                {texts.devocionario_subtitle}
              </p>
            </div>

            {/* Rutina de la Mañana */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-serif font-bold text-[#78530D] dark:text-[#E5C158] uppercase tracking-wider">
                <Sun size={14} />
                <span>{texts.morning_heading}</span>
              </div>
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.signum_crucis)}
                    onChange={() => handleToggleMorning('signum_crucis')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_signum_crucis}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.morning_offering)}
                    onChange={() => handleToggleMorning('morning_offering')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_morning_offering}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.pater_noster)}
                    onChange={() => handleToggleMorning('pater_noster')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_pater_noster}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.ave_maria)}
                    onChange={() => handleToggleMorning('ave_maria')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_ave_maria}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.gloria_patri)}
                    onChange={() => handleToggleMorning('gloria_patri')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_gloria_patri}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.guardian_angel)}
                    onChange={() => handleToggleMorning('guardian_angel')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_guardian_angel}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.sub_tuum_praesidium)}
                    onChange={() => handleToggleMorning('sub_tuum_praesidium')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_sub_tuum}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#78530D] dark:text-[#E5C158] font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.patron_saint)}
                    onChange={() => handleToggleMorning('patron_saint')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_patron_saint.replace("{patron}", effectivePatron)}</span>
                </label>
              </div>
            </div>

            {/* Rutina de la Noche */}
            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-indigo-400/30 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-serif font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
                <Moon size={14} />
                <span>{texts.night_heading}</span>
              </div>
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.signum_crucis)}
                    onChange={() => handleToggleNight('signum_crucis')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_signum_crucis}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.act_of_contrition)}
                    onChange={() => handleToggleNight('act_of_contrition')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_act_of_contrition}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.pater_noster)}
                    onChange={() => handleToggleNight('pater_noster')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_pater_noster}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.ave_maria)}
                    onChange={() => handleToggleNight('ave_maria')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_ave_maria}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.gloria_patri)}
                    onChange={() => handleToggleNight('gloria_patri')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_gloria_patri}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.guardian_angel)}
                    onChange={() => handleToggleNight('guardian_angel')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_guardian_angel}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-[#111113] dark:text-[#F4F4F5]">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.salve_regina)}
                    onChange={() => handleToggleNight('salve_regina')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_salve_regina}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-xs font-serif text-indigo-700 dark:text-indigo-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.marian_devotion)}
                    onChange={() => handleToggleNight('marian_devotion')}
                    className="w-4 h-4 rounded accent-[#78530D] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_marian.replace("{marian}", effectiveMarian)}</span>
                </label>
              </div>
            </div>

            {/* Dos Caminos Claros: Opción A (Guardar) / Opción B (Configurar más tarde) */}
            <div className="flex flex-col gap-2 mt-1">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="py-3 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                  <span>{texts.back_btn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveDevocionarioAndContinue}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold font-serif py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Check size={18} strokeWidth={2.5} />
                  <span>{isStandalone ? texts.final_btn : texts.step4_save_btn}</span>
                </button>
              </div>

              {/* Opción B: Configurar más tarde */}
              <button
                type="button"
                onClick={handleSkipDevocionario}
                className="w-full py-2.5 text-xs sm:text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#78530D] dark:hover:text-[#E5C158] text-center transition-colors cursor-pointer"
              >
                {texts.step4_skip_btn}
              </button>
            </div>
          </div>
        )}

        {/* ── PANTALLA 5: CONSAGRA TU SANTUARIO (INSTALL PWA - Solo si no es standalone) ── */}
        {step === 5 && !isStandalone && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-200">
            <InstallPrompt
              locale={locale}
              onInstallSuccess={handleFinish}
              onContinueInBrowser={handleFinish}
              onBack={() => setStep(4)}
            />
          </div>
        )}

      </div>
    </div>
  );
}
