"use client";

import React, { useState, useEffect } from "react";
import { Flame, X, Share } from "lucide-react";

interface DelayedInstallToastProps {
  locale?: string;
}

const TOAST_I18N: Record<string, {
  message: string;
  btn_install: string;
  ios_guide: string;
  btn_understood: string;
  close_label: string;
}> = {
  es: {
    message: "Para un recogimiento sin distracciones y acceso inmediato, instala LumenPax en tu pantalla de inicio.",
    btn_install: "[ Instalar Santuario ]",
    ios_guide: "Toca el icono Compartir en la barra de tu navegador y selecciona 'Añadir a la pantalla de inicio'.",
    btn_understood: "Entendido",
    close_label: "Descartar recordatorio"
  },
  en: {
    message: "For recollection without distractions and immediate access, install LumenPax on your home screen.",
    btn_install: "[ Install Sanctuary ]",
    ios_guide: "Tap the Share icon in your browser bar and select 'Add to Home Screen'.",
    btn_understood: "Got it",
    close_label: "Dismiss reminder"
  },
  pt: {
    message: "Para um recolhimento sem distrações e acesso imediato, instale o LumenPax na sua tela de início.",
    btn_install: "[ Instalar Santuário ]",
    ios_guide: "Toque no ícone Compartilhar na barra do navegador e selecione 'Adicionar à Tela de Início'.",
    btn_understood: "Entendido",
    close_label: "Dispensar lembrete"
  },
  it: {
    message: "Per un raccoglimento senza distrazioni e accesso immediato, installa LumenPax sulla tua schermata iniziale.",
    btn_install: "[ Installa Santuario ]",
    ios_guide: "Tocca l'icona Condividi nella barra del browser e seleziona 'Aggiungi a schermata Home'.",
    btn_understood: "Ho capito",
    close_label: "Ignora promemoria"
  },
  fr: {
    message: "Pour un recueillement sans distractions et un accès immédiat, installez LumenPax sur votre écran d'accueil.",
    btn_install: "[ Installer le Sanctuaire ]",
    ios_guide: "Touchez l'icône Partager dans la barre de votre navigateur et sélectionnez 'Sur l'écran d'accueil'.",
    btn_understood: "Compris",
    close_label: "Ignorer le rappel"
  },
  pl: {
    message: "Dla skupienia bez rozproszeń i natychmiastowego dostępu, zainstaluj LumenPax na ekranie początkowym.",
    btn_install: "[ Zainstaluj Sanktuarium ]",
    ios_guide: "Dotknij ikony Udostępnij na pasku przeglądarki i wybierz 'Do ekranu początkowego'.",
    btn_understood: "Rozumiem",
    close_label: "Odrzuć przypomnienie"
  }
};

export default function DelayedInstallToast({ locale = "es" }: DelayedInstallToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  const t = TOAST_I18N[locale] || TOAST_I18N.es;

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Condición a: No estar ya instalada (modo navegador)
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window.navigator as any).standalone === true ||
      document.referrer.includes("android-app://");

    // Condición b: Sesiones >= 3
    const sessions = parseInt(localStorage.getItem("lumenpax_sessions") || "0", 10);

    // Condición c: No haber descartado previamente el recordatorio
    const dismissed = localStorage.getItem("lumenpax_install_dismissed") === "true";

    // Detectar iOS
    const ua = window.navigator.userAgent || "";
    const isIosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
    setIsIOS(isIosDevice);

    // Recuperar prompt diferido si existe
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

    window.addEventListener("lumenpax_beforeinstallprompt_ready", onPromptReady);

    // Solo mostrar si se cumplen estrictamente las 3 condiciones
    if (!isStandalone && sessions >= 3 && !dismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);

      return () => {
        clearTimeout(timer);
        window.removeEventListener("lumenpax_beforeinstallprompt_ready", onPromptReady);
      };
    }

    return () => {
      window.removeEventListener("lumenpax_beforeinstallprompt_ready", onPromptReady);
    };
  }, []);

  const handleDismiss = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("lumenpax_install_dismissed", "true");
    }
    setIsVisible(false);
  };

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSGuide((prev) => !prev);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const promptEvent = deferredPrompt || (window as any).__lumenpax_deferred_prompt;
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === "accepted") {
          handleDismiss();
        }
      } catch (err) {
        console.warn("[LumenPax Toast] install error:", err);
      }
    } else {
      // Si no hay evento diferido (ej. Chrome desktop que requiere menú)
      setShowIOSGuide(true);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Recordatorio de instalación"
      className="fixed bottom-20 sm:bottom-22 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-lg z-40 pointer-events-auto animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <div className="bg-[#18181B]/95 backdrop-blur-md border border-[#27272A] shadow-[0_8px_32px_rgba(0,0,0,0.6)] rounded-2xl p-3.5 sm:p-4 text-[#F4F4F5] transition-all">
        <div className="flex items-center gap-3">
          {/* Pequeño destello sagrado */}
          <div className="w-8 h-8 rounded-xl bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
            <Flame size={16} className="text-[#D4AF37]" />
          </div>

          {/* Mensaje sutil */}
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-[13px] font-serif text-[#A1A1AA] leading-snug">
              {t.message}
            </p>
          </div>

          {/* Botón de acción e icono de cerrar */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleInstallClick}
              className="text-[#D4AF37] hover:text-[#ebd074] font-serif font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer active:scale-95 whitespace-nowrap"
            >
              {t.btn_install}
            </button>

            <button
              type="button"
              onClick={handleDismiss}
              title={t.close_label}
              aria-label={t.close_label}
              className="text-zinc-500 hover:text-zinc-200 p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Guía interactiva desplegable para iOS Safari */}
        {showIOSGuide && (
          <div className="mt-3 pt-3 border-t border-white/5 flex items-start gap-2.5 text-xs font-sans text-zinc-300 animate-in fade-in duration-200">
            <Share size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
            <span className="leading-snug text-zinc-300 flex-1">
              {t.ios_guide}
            </span>
            <button
              type="button"
              onClick={handleDismiss}
              className="text-xs font-serif font-semibold text-[#D4AF37] hover:underline shrink-0 ml-1 cursor-pointer"
            >
              {t.btn_understood}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
