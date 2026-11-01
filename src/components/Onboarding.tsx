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
  Moon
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

  // Adaptación devocional según país al inicio
  useEffect(() => {
    const devotion = countryDevotionMap(country);
    if (devotion) {
      const id = setTimeout(() => {
        setPatron(devotion.s);
        setMarian(devotion.m);
      }, 0);
      return () => clearTimeout(id);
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
        localStorage.setItem("lumenpax_user_name", finalName);
        localStorage.setItem("user_name", finalName);
        localStorage.setItem("patron_saint", JSON.stringify(patronData));
        localStorage.setItem("marian_devotion", JSON.stringify(marianData));
        localStorage.setItem("lumenpax_onboarding_completed", "true");
        localStorage.setItem("lastFreeAccessNoticeTimestamp", String(Date.now()));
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
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-[#18181B] border border-[#D4AF37]/35 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.18)] p-6 sm:p-8 flex flex-col justify-between max-h-[92vh] overflow-y-auto text-[#F4F4F5]">
        
        {/* Cabecera / Indicador de Paso con separación perfecta entre punto y texto */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-6 gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse shrink-0" />
            <span className="text-xs font-serif uppercase tracking-widest text-[#D4AF37] font-bold whitespace-nowrap">
              LumenPax Sanctum
            </span>
          </div>
          <span className="text-xs font-mono text-zinc-400 shrink-0">
            {texts.step_indicator
              .replace("{current}", String(step))
              .replace("{total}", String(displayTotalSteps))}
          </span>
        </div>

        {/* ── PANTALLA 1: PRIVACIDAD Y NOMBRE ── */}
        {step === 1 && (
          <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <Shield size={28} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">
                {texts.welcome_title}
              </h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-full bg-white/5 border border-white/10 text-[11px] text-zinc-300 font-sans">
                <Shield size={12} className="text-[#D4AF37]" />
                <span>{texts.privacy_badge}</span>
              </div>
            </div>

            <p className="text-base font-serif leading-relaxed text-[#D4D4D8] text-center bg-white/5 border border-white/10 p-4 rounded-2xl shadow-inner">
              &quot;{texts.privacy_notice}&quot;
            </p>

            {/* Aviso Fraterno de Lanzamiento: Edición Fundacional de Acceso Libre */}
            <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-left space-y-1.5">
              <div className="flex items-center gap-2 text-[#D4AF37] font-serif font-bold text-base">
                <Flame size={16} className="shrink-0" />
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
                    : 'Edición Fundacional de Acceso Libre'}
                </span>
              </div>
              <p className="text-base text-[#F4F4F5] font-serif leading-relaxed">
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
                  : 'Para acompañar tu vida de oración en este tiempo de gracia, todas las herramientas contemplativas de LumenPax (Audio Coral continuo con pantalla activa, Cirio Perpetuo y Descargables Sacros) están completamente abiertas y gratuitas para ti hasta el 31 de diciembre. A partir de enero, podrás optar por sostener esta obra como Custodio.'}
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-2">
              <label htmlFor="onboarding-user-name" className="text-xs uppercase tracking-wider font-bold text-[#D4AF37] font-serif">
                {texts.name_label}
              </label>
              <input
                id="onboarding-user-name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={texts.name_placeholder}
                className="w-full bg-[#27272A] border border-[#D4AF37]/40 rounded-xl px-4 py-3.5 text-base text-[#F4F4F5] placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all font-serif"
                autoFocus
              />
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-4 w-full bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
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
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">
                {texts.devotion_title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-serif">
                {texts.devotion_subtitle}
              </p>
            </div>

            {/* Selector 1: Santo Patrono */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="onboarding-patron" className="text-xs uppercase tracking-wider font-bold text-zinc-300 font-serif flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                {texts.patron_label}
              </label>
              <select
                id="onboarding-patron"
                value={patron}
                onChange={(e) => setPatron(e.target.value)}
                className="w-full bg-[#27272A] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3.5 py-3 text-sm text-[#F4F4F5] outline-none font-serif cursor-pointer"
              >
                {DEFAULT_PATRONS.map(p => (
                  <option key={p} value={p} className="bg-[#27272A] text-white">
                    {p}
                  </option>
                ))}
                <option value="custom" className="bg-[#27272A] text-[#D4AF37]">
                  + {texts.custom_choice}
                </option>
              </select>
              {patron === "custom" && (
                <input
                  type="text"
                  value={customPatron}
                  onChange={(e) => setCustomPatron(e.target.value)}
                  placeholder="Nombre de tu Santo Patrono..."
                  className="w-full bg-[#27272A] border border-[#D4AF37]/50 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] mt-1 outline-none"
                />
              )}
            </div>

            {/* Selector 2: Advocación Mariana */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="onboarding-marian" className="text-xs uppercase tracking-wider font-bold text-zinc-300 font-serif flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                {texts.marian_label}
              </label>
              <select
                id="onboarding-marian"
                value={marian}
                onChange={(e) => setMarian(e.target.value)}
                className="w-full bg-[#27272A] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3.5 py-3 text-sm text-[#F4F4F5] outline-none font-serif cursor-pointer"
              >
                {DEFAULT_MARIAN.map(m => (
                  <option key={m} value={m} className="bg-[#27272A] text-white">
                    {m}
                  </option>
                ))}
                <option value="custom" className="bg-[#27272A] text-[#D4AF37]">
                  + {texts.custom_choice}
                </option>
              </select>
              {marian === "custom" && (
                <input
                  type="text"
                  value={customMarian}
                  onChange={(e) => setCustomMarian(e.target.value)}
                  placeholder="Nombre de la Advocación Mariana..."
                  className="w-full bg-[#27272A] border border-[#D4AF37]/50 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] mt-1 outline-none"
                />
              )}
            </div>

            {/* Previsualización del Tríptico */}
            <div className="bg-black/30 border border-white/5 rounded-2xl p-3 flex items-center justify-around text-center mt-1">
              <div className="flex flex-col items-center">
                <div className="w-8 h-12 rounded-t-full bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center text-[10px] text-[#D4AF37]">
                  †
                </div>
                <span className="text-[11px] font-serif text-zinc-300 mt-1 line-clamp-2 text-center leading-snug max-w-[110px]">
                  {effectivePatron}
                </span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-lg text-[#D4AF37] font-serif font-bold">☩</span>
                <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-serif">
                  Crucifijo
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-8 h-12 rounded-t-full bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center text-[10px] text-[#D4AF37]">
                  M
                </div>
                <span className="text-[11px] font-serif text-zinc-300 mt-1 line-clamp-2 text-center leading-snug max-w-[110px]">
                  {effectiveMarian}
                </span>
              </div>
            </div>

            {/* Enlace sutil para configurar más tarde en el altar */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-xs font-serif text-zinc-400 hover:text-[#D4AF37] underline underline-offset-4 transition-colors cursor-pointer"
              >
                [ {texts.configure_devotions_later} ]
              </button>
            </div>

            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded-xl border border-white/10 text-zinc-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>{texts.back_btn}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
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
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">
                {texts.formation_title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-serif">
                {texts.formation_subtitle}
              </p>
            </div>

            {/* Tarjeta 1: Cirio de Oración */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <Flame size={18} className="fill-[#D4AF37]/20" />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.candle_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-0.5">
                  {texts.candle_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 2: Santo Rosario */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <RosaryIcon size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.rosary_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-0.5">
                  {texts.rosary_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 3: La Novena */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <CalendarClock size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.novena_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-0.5">
                  {texts.novena_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 4: El Devocionario del Alba y del Ocaso */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen size={18} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.devotional_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-0.5">
                  {texts.devotional_desc}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3 px-4 rounded-xl border border-white/10 text-zinc-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>{texts.back_btn}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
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
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">
                {texts.devocionario_title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-serif">
                {texts.devocionario_subtitle}
              </p>
            </div>

            {/* Rutina de la Mañana */}
            <div className="bg-[#27272A]/80 border border-[#D4AF37]/30 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-serif font-bold text-[#D4AF37] uppercase tracking-wider">
                <Sun size={14} />
                <span>{texts.morning_heading}</span>
              </div>
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.signum_crucis)}
                    onChange={() => handleToggleMorning('signum_crucis')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_signum_crucis}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.morning_offering)}
                    onChange={() => handleToggleMorning('morning_offering')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_morning_offering}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.pater_noster)}
                    onChange={() => handleToggleMorning('pater_noster')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_pater_noster}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.ave_maria)}
                    onChange={() => handleToggleMorning('ave_maria')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_ave_maria}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.gloria_patri)}
                    onChange={() => handleToggleMorning('gloria_patri')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_gloria_patri}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.guardian_angel)}
                    onChange={() => handleToggleMorning('guardian_angel')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_guardian_angel}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.sub_tuum_praesidium)}
                    onChange={() => handleToggleMorning('sub_tuum_praesidium')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_sub_tuum}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-[#D4AF37] font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.morning.patron_saint)}
                    onChange={() => handleToggleMorning('patron_saint')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_patron_saint.replace("{patron}", effectivePatron)}</span>
                </label>
              </div>
            </div>

            {/* Rutina de la Noche */}
            <div className="bg-[#27272A]/80 border border-indigo-400/30 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-serif font-bold text-indigo-300 uppercase tracking-wider">
                <Moon size={14} />
                <span>{texts.night_heading}</span>
              </div>
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.signum_crucis)}
                    onChange={() => handleToggleNight('signum_crucis')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_signum_crucis}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.act_of_contrition)}
                    onChange={() => handleToggleNight('act_of_contrition')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_act_of_contrition}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.pater_noster)}
                    onChange={() => handleToggleNight('pater_noster')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_pater_noster}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.ave_maria)}
                    onChange={() => handleToggleNight('ave_maria')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_ave_maria}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.gloria_patri)}
                    onChange={() => handleToggleNight('gloria_patri')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_gloria_patri}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.guardian_angel)}
                    onChange={() => handleToggleNight('guardian_angel')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_guardian_angel}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-zinc-200">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.salve_regina)}
                    onChange={() => handleToggleNight('salve_regina')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>{texts.check_salve_regina}</span>
                </label>
                <label className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-black/20 cursor-pointer text-xs font-serif text-indigo-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(devConfig.night.marian_devotion)}
                    onChange={() => handleToggleNight('marian_devotion')}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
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
                  className="py-3 px-4 rounded-xl border border-white/10 text-zinc-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                  <span>{texts.back_btn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveDevocionarioAndContinue}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Check size={18} strokeWidth={2.5} />
                  <span>{isStandalone ? texts.final_btn : texts.step4_save_btn}</span>
                </button>
              </div>

              {/* Opción B: Configurar más tarde */}
              <button
                type="button"
                onClick={handleSkipDevocionario}
                className="w-full py-2.5 text-xs font-serif text-zinc-400 hover:text-[#D4AF37] text-center transition-colors cursor-pointer"
              >
                [ {texts.step4_skip_btn} ]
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
