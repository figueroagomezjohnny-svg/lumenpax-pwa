"use client";

import React, { useState } from "react";
import { Shield, Sparkles, ChevronRight, ChevronLeft, Flame, CalendarClock, Check, HeartHandshake } from "lucide-react";
import RosaryIcon from "@/components/RosaryIcon";
import type { SaintRecord } from "@/lib/saints";
import InstallPrompt from "@/components/InstallPrompt";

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
    formation_title: "Formación Litúrgica",
    formation_subtitle: "El sentido sagrado de las herramientas de oración.",
    candle_title: "El Cirio de Oración",
    candle_desc: "Símbolo de Cristo, Luz del mundo, y de nuestra oración incesante.",
    rosary_title: "El Santo Rosario",
    rosary_desc: "Oración meditativa cristocéntrica de la mano de la Virgen María.",
    novena_title: "La Novena",
    novena_desc: "Un ciclo de perseverancia de nueve días, originado en el Cenáculo (Hch 1:14).",
    final_btn: "Entrar a mi Altar",
    step3_next_btn: "Consagrar Santuario",
    step_indicator: "Paso {current} de 3",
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
    formation_title: "Liturgical Formation",
    formation_subtitle: "The sacred meaning behind our prayer tools.",
    candle_title: "The Prayer Candle",
    candle_desc: "Symbol of Christ, Light of the world, and our unceasing prayer.",
    rosary_title: "The Holy Rosary",
    rosary_desc: "Christ-centered meditative prayer hand in hand with the Virgin Mary.",
    novena_title: "The Novena",
    novena_desc: "A nine-day cycle of perseverance, rooted in the Upper Room (Acts 1:14).",
    final_btn: "Enter My Altar",
    step3_next_btn: "Consecrate Sanctuary",
    step_indicator: "Step {current} of 3",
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
    formation_title: "Formação Litúrgica",
    formation_subtitle: "O sentido sagrado das ferramentas de oração.",
    candle_title: "O Cirio de Oração",
    candle_desc: "Símbolo de Cristo, Luz do mundo, e da nossa oração incessante.",
    rosary_title: "O Santo Rosário",
    rosary_desc: "Oração meditativa cristocêntrica pelas mãos da Virgem Maria.",
    novena_title: "A Novena",
    novena_desc: "Um ciclo de perseverança de nove dias, originado no Cenáculo (At 1:14).",
    final_btn: "Entrar no meu Altar",
    step3_next_btn: "Consagrar Santuário",
    step_indicator: "Passo {current} de 3",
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
    formation_title: "Formazione Liturgica",
    formation_subtitle: "Il significato sacro degli strumenti di preghiera.",
    candle_title: "Il Cero di Preghiera",
    candle_desc: "Simbolo di Cristo, Luce del mondo, e della nostra preghiera incessante.",
    rosary_title: "Il Santo Rosario",
    rosary_desc: "Preghiera meditativa cristocentrica per mano della Vergine Maria.",
    novena_title: "La Novena",
    novena_desc: "Un ciclo di perseveranza di nove giorni, nato nel Cenacolo (At 1,14).",
    final_btn: "Entra nel mio Altare",
    step3_next_btn: "Consacra Santuario",
    step_indicator: "Passo {current} di 3",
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
    formation_title: "Formation Liturgique",
    formation_subtitle: "Le sens sacré des outils de prière.",
    candle_title: "Le Cierge de Prière",
    candle_desc: "Symbole du Christ, Lumière du monde, et de notre prière incessante.",
    rosary_title: "Le Saint Rosaire",
    rosary_desc: "Prière méditative christocentrique guidée par la Vierge Marie.",
    novena_title: "La Neuvaine",
    novena_desc: "Un cycle de persévérance de neuf jours, né au Cénacle (Ac 1:14).",
    final_btn: "Entrer dans mon Autel",
    step3_next_btn: "Consacrer le Sanctuaire",
    step_indicator: "Étape {current} sur 3",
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
    formation_title: "Formacja Liturgiczna",
    formation_subtitle: "Święte znaczenie narzędzi modlitwy.",
    candle_title: "Świeca Modlitewna",
    candle_desc: "Symbol Chrystusa, Światłości świata, i naszej nieustannej modlitwy.",
    rosary_title: "Święty Różaniec",
    rosary_desc: "Chrystocentryczna modlitwa medytacyjna prowadzona ręką Maryi.",
    novena_title: "Nowenna",
    novena_desc: "Dziewięciodniowy cykl wytrwałości, zrodzony w Wieczerniku (Dz 1, 14).",
    final_btn: "Wejdź do mojego Ołtarza",
    step3_next_btn: "Poświęć Sanktuarium",
    step_indicator: "Krok {current} z 3",
    back_btn: "Wstecz",
  }
};

export default function Onboarding({
  locale = "es",
  country = "ES",
  initialSaints = [],
  onComplete
}: OnboardingProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isStandalone, setIsStandalone] = useState(false);
  const [userName, setUserName] = useState("");
  const [patron, setPatron] = useState("San Padre Pío de Pietrelcina");
  const [customPatron, setCustomPatron] = useState("");
  const [marian, setMarian] = useState("Nuestra Señora del Socorro");
  const [customMarian, setCustomMarian] = useState("");

  const texts = ONBOARDING_I18N[locale] || ONBOARDING_I18N.es;

  // Detectar si la app ya corre en modo standalone
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window.navigator as any).standalone === true ||
        document.referrer.includes("android-app://");
      setIsStandalone(standalone);
    }
  }, []);

  // Adaptación devocional según país al inicio
  React.useEffect(() => {
    if (country === "MX") {
      setPatron("San Felipe de Jesús");
      setMarian("Virgen de Guadalupe");
    } else if (country === "AR") {
      setPatron("San Martín de Tours");
      setMarian("Virgen de Luján");
    } else if (country === "CO") {
      setPatron("San Pedro Claver");
      setMarian("Virgen de Chiquinquirá");
    } else if (country === "BR") {
      setPatron("San Antonio de Padua");
      setMarian("Nuestra Señora de Aparecida");
    } else if (country === "VE") {
      setPatron("San José Gregorio Hernández");
      setMarian("Nuestra Señora de Coromoto");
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
      localStorage.setItem("lumenpax_user_name", finalName);
      localStorage.setItem("user_name", finalName);
      localStorage.setItem("patron_saint", JSON.stringify(patronData));
      localStorage.setItem("marian_devotion", JSON.stringify(marianData));
      localStorage.setItem("lumenpax_onboarding_completed", "true");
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

  const totalSteps = isStandalone ? 3 : 4;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-[#18181B] border border-[#D4AF37]/35 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.18)] p-6 sm:p-8 flex flex-col justify-between max-h-[92vh] overflow-y-auto text-[#F4F4F5]">
        
        {/* Cabecera / Indicador de Paso */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-xs font-serif uppercase tracking-widest text-[#D4AF37] font-bold">
              LumenPax Sanctum
            </span>
          </div>
          <span className="text-xs font-mono text-zinc-400">
            {texts.step_indicator.replace("{current}", String(step)).replace("3", String(totalSteps))}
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
                <Sparkles size={12} className="text-[#D4AF37]" />
                <span>{texts.privacy_badge}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-serif leading-relaxed text-zinc-300 text-center bg-white/5 border border-white/10 p-4 rounded-2xl shadow-inner">
              &quot;{texts.privacy_notice}&quot;
            </p>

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
                <span className="text-[11px] font-serif text-zinc-300 mt-1 truncate max-w-[100px]">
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
                <span className="text-[11px] font-serif text-zinc-300 mt-1 truncate max-w-[100px]">
                  {effectiveMarian}
                </span>
              </div>
            </div>

            <div className="flex gap-3 mt-3">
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

        {/* ── PANTALLA 3: FORMACIÓN LITÚRGICA ── */}
        {step === 3 && (
          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">
                {texts.formation_title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-serif">
                {texts.formation_subtitle}
              </p>
            </div>

            {/* Tarjeta 1: Cirio de Oración */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <Flame size={20} className="fill-[#D4AF37]/20" />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.candle_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-1">
                  {texts.candle_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 2: Santo Rosario */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <RosaryIcon size={20} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.rosary_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-1">
                  {texts.rosary_desc}
                </p>
              </div>
            </div>

            {/* Tarjeta 3: La Novena */}
            <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                <CalendarClock size={20} />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-sm font-serif font-bold text-[#D4AF37] leading-tight">
                  {texts.novena_title}
                </h4>
                <p className="text-xs font-serif text-zinc-300 leading-snug mt-1">
                  {texts.novena_desc}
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
              {isStandalone ? (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(212,175,55,0.4)] text-sm sm:text-base cursor-pointer"
                >
                  <Check size={18} strokeWidth={3} />
                  <span>{texts.final_btn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3.5 px-5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(212,175,55,0.4)] text-sm sm:text-base cursor-pointer"
                >
                  <span>{texts.step3_next_btn || "Consagrar Santuario"}</span>
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* ── PANTALLA 4: CONSAGRA TU SANTUARIO (INSTALL PWA - Solo si no es standalone) ── */}
        {step === 4 && !isStandalone && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-200">
            <InstallPrompt
              locale={locale}
              onInstallSuccess={handleFinish}
              onContinueInBrowser={handleFinish}
              onBack={() => setStep(3)}
            />
          </div>
        )}

      </div>
    </div>
  );
}
