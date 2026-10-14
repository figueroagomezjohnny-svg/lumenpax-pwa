"use client";

import React, { useState, useEffect } from "react";
import { Download, Share, Smartphone, PlusSquare, Check, Flame, ChevronLeft } from "lucide-react";

interface InstallPromptProps {
  locale?: string;
  onInstallSuccess?: () => void;
  onContinueInBrowser?: () => void;
  onBack?: () => void;
  showAsCard?: boolean;
}

const INSTALL_I18N: Record<string, {
  title: string;
  text: string;
  btn_install: string;
  btn_continue: string;
  ios_badge: string;
  ios_instruction: string;
  ios_step1: string;
  ios_step2: string;
  ios_step3: string;
  btn_ready: string;
  back_btn: string;
  installed_msg: string;
}> = {
  es: {
    title: "Consagra tu Santuario",
    text: "Para una experiencia de recogimiento silencioso, sin distracciones ni barras de navegación, instala LumenPax en tu dispositivo.",
    btn_install: "Instalar Aplicación",
    btn_continue: "Continuar en el navegador",
    ios_badge: "Instalación en iPhone / iPad (Safari)",
    ios_instruction: "Toca el icono Compartir en la barra de tu navegador y selecciona 'Añadir a la pantalla de inicio'.",
    ios_step1: "Toca el botón Compartir en la barra inferior de Safari",
    ios_step2: "Desplázate y selecciona «Añadir a la pantalla de inicio»",
    ios_step3: "Pulsa «Añadir» en la esquina superior derecha",
    btn_ready: "Entrar a mi Altar",
    back_btn: "Atrás",
    installed_msg: "¡Santuario Consagrado en tu Dispositivo!"
  },
  en: {
    title: "Consecrate Your Sanctuary",
    text: "For an experience of silent recollection, free from distractions and browser bars, install LumenPax on your device.",
    btn_install: "Install Application",
    btn_continue: "Continue in browser",
    ios_badge: "Installation on iPhone / iPad (Safari)",
    ios_instruction: "Tap the Share icon in your browser bar and select 'Add to Home Screen'.",
    ios_step1: "Tap the Share button in Safari's bottom toolbar",
    ios_step2: "Scroll and select 'Add to Home Screen'",
    ios_step3: "Tap 'Add' in the top right corner",
    btn_ready: "Enter My Altar",
    back_btn: "Back",
    installed_msg: "Sanctuary Consecrated on your Device!"
  },
  pt: {
    title: "Consagre o seu Santuário",
    text: "Para uma experiência de recolhimento silencioso, sem distrações nem barras de navegação, instale o LumenPax no seu dispositivo.",
    btn_install: "Instalar Aplicativo",
    btn_continue: "Continuar no navegador",
    ios_badge: "Instalação no iPhone / iPad (Safari)",
    ios_instruction: "Toque no ícone Compartilhar na barra do navegador e selecione 'Adicionar à Tela de Início'.",
    ios_step1: "Toque no botão Compartilhar na barra inferior do Safari",
    ios_step2: "Role para baixo e selecione «Adicionar à Tela de Início»",
    ios_step3: "Toque em «Adicionar» no canto superior direito",
    btn_ready: "Entrar no meu Altar",
    back_btn: "Voltar",
    installed_msg: "Santuário Consagrado no seu Dispositivo!"
  },
  it: {
    title: "Consacra il tuo Santuario",
    text: "Per un'esperienza di silenzioso raccoglimento, senza distrazioni né barre di navigazione, installa LumenPax sul tuo dispositivo.",
    btn_install: "Installa Applicazione",
    btn_continue: "Continua nel browser",
    ios_badge: "Installazione su iPhone / iPad (Safari)",
    ios_instruction: "Tocca l'icona Condividi nella barra del browser e seleziona 'Aggiungi a schermata Home'.",
    ios_step1: "Tocca il pulsante Condividi nella barra inferiore di Safari",
    ios_step2: "Scorri e seleziona «Aggiungi a schermata Home»",
    ios_step3: "Tocca «Aggiungi» nell'angolo in alto a destra",
    btn_ready: "Entra nel mio Altare",
    back_btn: "Indietro",
    installed_msg: "Santuario Consacrato sul tuo Dispositivo!"
  },
  fr: {
    title: "Consacrez votre Sanctuaire",
    text: "Pour une expérience de recueillement silencieux, sans distractions ni barres de navigation, installez LumenPax sur votre appareil.",
    btn_install: "Installer l'Application",
    btn_continue: "Continuer dans le navigateur",
    ios_badge: "Installation sur iPhone / iPad (Safari)",
    ios_instruction: "Touchez l'icône Partager dans la barre de votre navigateur et sélectionnez 'Sur l'écran d'accueil'.",
    ios_step1: "Touchez le bouton Partager dans la barre inférieure de Safari",
    ios_step2: "Faites défiler et sélectionnez «Sur l'écran d'accueil»",
    ios_step3: "Touchez «Ajouter» dans le coin supérieur droit",
    btn_ready: "Entrer dans mon Autel",
    back_btn: "Retour",
    installed_msg: "Sanctuaire Consacré sur votre Appareil !"
  },
  pl: {
    title: "Poświęć swoje Sanktuarium",
    text: "Dla doświadczenia cichego skupienia, bez rozproszeń i pasków przeglądarki, zainstaluj LumenPax na swoim urządzeniu.",
    btn_install: "Zainstaluj Aplikację",
    btn_continue: "Kontynuuj w przeglądarce",
    ios_badge: "Instalacja na iPhone / iPad (Safari)",
    ios_instruction: "Dotknij ikony Udostępnij na pasku przeglądarki i wybierz 'Do ekranu początkowego'.",
    ios_step1: "Dotknij przycisku Udostępnij na dolnym pasku Safari",
    ios_step2: "Przewiń i wybierz «Do ekranu początkowego»",
    ios_step3: "Dotknij «Dodaj» w prawym górnym rogu",
    btn_ready: "Wejdź do mojego Ołtarza",
    back_btn: "Wstecz",
    installed_msg: "Sanktuarium Poświęcone na twoim Urządzeniu!"
  }
};

export default function InstallPrompt({
  locale = "es",
  onInstallSuccess,
  onContinueInBrowser,
  onBack,
  showAsCard = false
}: InstallPromptProps) {
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  const t = INSTALL_I18N[locale] || INSTALL_I18N.es;

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Detectar si ya está en modo standalone (instalado)
    const checkStandalone = () => {
      const standaloneMQ = window.matchMedia("(display-mode: standalone)").matches;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const navStandalone = (window.navigator as any).standalone === true;
      const androidApp = document.referrer.includes("android-app://");
      return standaloneMQ || navStandalone || androidApp;
    };
    setIsStandalone(checkStandalone());

    // 2. Detectar si es iOS (iPhone/iPad/iPod)
    const ua = window.navigator.userAgent || "";
    const isIosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
    setIsIOS(isIosDevice);

    // 3. Capturar o recuperar prompt diferido (Android / Chrome / Desktop)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((window as any).__lumenpax_deferred_prompt) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setDeferredPrompt((window as any).__lumenpax_deferred_prompt);
    }

    const onPromptReady = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((window as any).__lumenpax_deferred_prompt) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setDeferredPrompt((window as any).__lumenpax_deferred_prompt);
      }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onBeforeInstall = (e: any) => {
      e.preventDefault();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__lumenpax_deferred_prompt = e;
      setDeferredPrompt(e);
    };

    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__lumenpax_deferred_prompt = null;
      if (onInstallSuccess) onInstallSuccess();
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("lumenpax_beforeinstallprompt_ready", onPromptReady);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("lumenpax_beforeinstallprompt_ready", onPromptReady);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, [onInstallSuccess]);

  // Si ya se está ejecutando como app instalada (standalone), no mostrar nada o completar
  if (isStandalone) {
    return null;
  }

  const handleInstallClick = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const promptEvent = deferredPrompt || (window as any).__lumenpax_deferred_prompt;
    if (promptEvent) {
      setIsInstalling(true);
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === "accepted") {
          setInstalled(true);
          if (onInstallSuccess) onInstallSuccess();
        }
      } catch (err) {
        console.warn("[LumenPax Install] error in prompt:", err);
      } finally {
        setIsInstalling(false);
        setDeferredPrompt(null);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).__lumenpax_deferred_prompt = null;
      }
    } else {
      // Si el navegador no disparó el evento o ya lo tiene en menú
      if (onContinueInBrowser) {
        onContinueInBrowser();
      }
    }
  };

  const content = (
    <div className="flex flex-col gap-5 text-[#F4F4F5] animate-in fade-in duration-300">
      {/* Icono de Cabecera Sacramental */}
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#27272A] border-2 border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.25)] mb-3">
          <div className="absolute inset-0 rounded-2xl bg-[#D4AF37]/10 animate-pulse" />
          <Flame size={32} className="text-[#D4AF37] relative z-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4F4F5]">
          {t.title}
        </h2>
        <p className="text-xs sm:text-sm font-serif text-zinc-300 leading-relaxed mt-2 max-w-md mx-auto">
          {t.text}
        </p>
      </div>

      {/* DISPOSITIVO: iOS (Safari) */}
      {isIOS ? (
        <div className="flex flex-col gap-3">
          <div className="bg-[#27272A] border border-[#D4AF37]/35 rounded-2xl p-4 sm:p-5 shadow-inner">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-[11px] font-serif uppercase tracking-wider font-bold text-[#D4AF37]">
                {t.ios_badge}
              </span>
            </div>

            <p className="font-serif text-xs sm:text-sm text-[#F4F4F5] font-semibold mb-3 leading-relaxed">
              &laquo;{t.ios_instruction}&raquo;
            </p>

            <div className="space-y-2.5 text-xs font-sans text-zinc-300">
              <div className="flex items-start gap-2.5 bg-black/30 p-2.5 rounded-xl border border-white/5">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                  <Share size={14} />
                </div>
                <span className="leading-snug">{t.ios_step1}</span>
              </div>

              <div className="flex items-start gap-2.5 bg-black/30 p-2.5 rounded-xl border border-white/5">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                  <PlusSquare size={14} />
                </div>
                <span className="leading-snug">{t.ios_step2}</span>
              </div>

              <div className="flex items-start gap-2.5 bg-black/30 p-2.5 rounded-xl border border-white/5">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={14} />
                </div>
                <span className="leading-snug">{t.ios_step3}</span>
              </div>
            </div>
          </div>

          {/* Botones de acción para iOS */}
          <div className="flex flex-col gap-2.5 mt-2">
            <button
              type="button"
              onClick={onInstallSuccess || onContinueInBrowser}
              className="w-full bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3.5 px-6 rounded-xl transition-all active:scale-95 shadow-[0_4px_24px_rgba(212,175,55,0.4)] text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check size={18} strokeWidth={2.5} />
              <span>{t.btn_ready}</span>
            </button>

            <button
              type="button"
              onClick={onContinueInBrowser}
              className="w-full py-2.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors underline-offset-4 hover:underline text-center cursor-pointer"
            >
              {t.btn_continue}
            </button>
          </div>
        </div>
      ) : (
        /* DISPOSITIVO: Android / Desktop / Chrome */
        <div className="flex flex-col gap-3">
          <div className="bg-[#27272A] border border-[#D4AF37]/30 rounded-2xl p-4 sm:p-5 text-center flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center mb-1">
              <Smartphone size={22} />
            </div>
            <p className="text-xs sm:text-sm font-serif text-zinc-300 leading-relaxed max-w-sm">
              LumenPax se instalará como una aplicación nativa de pleno derecho: acceso instantáneo desde tu pantalla de inicio, modo offline y sin barras de navegación.
            </p>
          </div>

          {/* Botones de acción Android / Desktop */}
          <div className="flex flex-col gap-2.5 mt-2">
            <button
              type="button"
              onClick={handleInstallClick}
              disabled={isInstalling || installed}
              className="w-full bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3.5 px-6 rounded-xl transition-all active:scale-95 shadow-[0_4px_24px_rgba(212,175,55,0.4)] text-sm sm:text-base flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70"
            >
              <Download size={18} strokeWidth={2.5} />
              <span>{installed ? t.installed_msg : t.btn_install}</span>
            </button>

            <button
              type="button"
              onClick={onContinueInBrowser}
              className="w-full py-2.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors underline-offset-4 hover:underline text-center cursor-pointer"
            >
              {t.btn_continue}
            </button>
          </div>
        </div>
      )}

      {/* Botón de retroceso opcional */}
      {onBack && (
        <div className="flex justify-start pt-1">
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ChevronLeft size={14} />
            <span>{t.back_btn}</span>
          </button>
        </div>
      )}
    </div>
  );

  if (showAsCard) {
    return (
      <div className="bg-[#27272A] border border-[#D4AF37]/35 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-md w-full mx-auto">
        {content}
      </div>
    );
  }

  return content;
}
