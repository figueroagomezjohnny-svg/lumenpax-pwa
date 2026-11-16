"use client";

import { useState, useEffect } from "react";
import { Flame, X, Share } from "lucide-react";
import { safeGetItem, safeSetItem } from "@/lib/safeStorage";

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
    btn_install: "Instalar Santuario",
    ios_guide: "Toca el icono Compartir en la barra de tu navegador y selecciona 'Añadir a la pantalla de inicio'.",
    btn_understood: "Entendido",
    close_label: "Descartar recordatorio"
  },
  en: {
    message: "For recollection without distractions and immediate access, install LumenPax on your home screen.",
    btn_install: "Install Sanctuary",
    ios_guide: "Tap the Share icon in your browser bar and select 'Add to Home Screen'.",
    btn_understood: "Got it",
    close_label: "Dismiss reminder"
  },
  pt: {
    message: "Para um recolhimento sem distrações e acesso imediato, instale o LumenPax na sua tela de início.",
    btn_install: "Instalar Santuário",
    ios_guide: "Toque no ícone Compartilhar na barra do navegador e selecione 'Adicionar à Tela de Início'.",
    btn_understood: "Entendido",
    close_label: "Dispensar lembrete"
  },
  it: {
    message: "Per un raccoglimento senza distrazioni e accesso immediato, installa LumenPax sulla tua schermata iniziale.",
    btn_install: "Installa Santuario",
    ios_guide: "Tocca l'icona Condividi nella barra del browser e seleziona 'Aggiungi a schermata Home'.",
    btn_understood: "Ho capito",
    close_label: "Ignora promemoria"
  },
  fr: {
    message: "Pour un recueillement sans distractions et un accès immédiat, installez LumenPax sur votre écran d'accueil.",
    btn_install: "Installer le Sanctuaire",
    ios_guide: "Touchez l'icône Partager dans la barre de votre navigateur et sélectionnez 'Sur l'écran d'accueil'.",
    btn_understood: "Compris",
    close_label: "Ignorer le rappel"
  },
  pl: {
    message: "Dla skupienia bez rozproszeń i natychmiastowego dostępu, zainstaluj LumenPax na ekranie początkowym.",
    btn_install: "Zainstaluj Sanktuarium",
    ios_guide: "Dotknij ikony Udostępnij na pasku przeglądarki i wybierz 'Do ekranu początkowego'.",
    btn_understood: "Rozumiem",
    close_label: "Odrzuć przypomnienie"
  },
  de: {
    message: "Für ungestörte Einkehr und sofortigen Zugang installieren Sie LumenPax auf Ihrem Startbildschirm.",
    btn_install: "Heiligtum installieren",
    ios_guide: "Tippen Sie in der Browserleiste auf das Teilen-Symbol und wählen Sie 'Zum Home-Bildschirm'.",
    btn_understood: "Verstanden",
    close_label: "Erinnerung verwerfen"
  },
  tl: {
    message: "Para sa pananalanging walang abala at agarang pag-access, i-install ang LumenPax sa iyong home screen.",
    btn_install: "I-install ang Santuwaryo",
    ios_guide: "Pindutin ang Share icon sa iyong browser at piliin ang 'Idagdag sa Home Screen'.",
    btn_understood: "Naiintindihan",
    close_label: "I-dismiss ang paalala"
  },
  ko: {
    message: "방해 없는 묵상과 즉각적인 접속을 위해 홈 화면에 LumenPax를 설치하세요.",
    btn_install: "성소 앱 설치",
    ios_guide: "브라우저 하단의 공유 아이콘을 누른 후 '홈 화면에 추가'를 선택하세요.",
    btn_understood: "확인",
    close_label: "알림 닫기"
  },
  vi: {
    message: "Để cầu nguyện trọn vẹn không xao lãng và truy cập tức thì, hãy cài đặt LumenPax vào màn hình chính.",
    btn_install: "Cài đặt Đền Thánh",
    ios_guide: "Nhấn vào biểu tượng Chia sẻ trên thanh trình duyệt và chọn 'Thêm vào Màn hình chính'.",
    btn_understood: "Đã hiểu",
    close_label: "Đóng lời nhắc"
  },
  ml: {
    message: "തടസ്സങ്ങളില്ലാത്ത പ്രാർത്ഥനയ്ക്കും വേഗത്തിലുള്ള പ്രവേശനത്തിനും LumenPax നിങ്ങളുടെ ഹോം സ്ക്രീനിൽ ഇൻസ്റ്റാൾ ചെയ്യുക.",
    btn_install: "സങ്കേതം ഇൻസ്റ്റാൾ ചെയ്യുക",
    ios_guide: "ബ്രൗസർ ബാറിലെ Share ഐക്കണിൽ ടാപ്പുചെയ്‌ത് 'Add to Home Screen' തിരഞ്ഞെടുക്കുക.",
    btn_understood: "മനസ്സിലായി",
    close_label: "അറിയിപ്പ് ഒഴിവാക്കുക"
  },
  id: {
    message: "Untuk keheningan doa tanpa gangguan dan akses cepat, instal LumenPax di layar utama Anda.",
    btn_install: "Instal Tempat Suci",
    ios_guide: "Ketuk ikon Bagikan di bilah browser Anda dan pilih 'Tambahkan ke Layar Utama'.",
    btn_understood: "Mengerti",
    close_label: "Tutup pengingat"
  },
  sw: {
    message: "Kwa ajili ya sala tulivu isiyo na usumbufu na ufikiaji wa haraka, sakinisha LumenPax kwenye skrini yako ya mwanzo.",
    btn_install: "Sakinisha Patakatifu",
    ios_guide: "Gusa aikoni ya Kushiriki (Share) kwenye kivinjari chako na uchague 'Ongeza kwenye Skrini ya Mwanzo'.",
    btn_understood: "Nimeelewa",
    close_label: "Funga kikumbusho"
  },
  hr: {
    message: "Za sabranost bez ometanja i trenutačni pristup, instalirajte LumenPax na svoj početni zaslon.",
    btn_install: "Instaliraj Svetište",
    ios_guide: "Dodirnite ikonu Dijeli u traci preglednika i odaberite 'Dodaj na početni zaslon'.",
    btn_understood: "Razumijem",
    close_label: "Odbaci podsjetnik"
  },
  ht: {
    message: "Pou yon rekèyman san distraksyon ak aksè imedya, enstale LumenPax sou ekran akèy ou.",
    btn_install: "Enstale Sanktyè a",
    ios_guide: "Peze ikòn Pataje nan ba navigatè w la epi chwazi 'Ajoute sou ekran akèy la'.",
    btn_understood: "Konprann",
    close_label: "Fèmen rapèl la"
  }
};

export default function DelayedInstallToast({ locale = "es" }: DelayedInstallToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const t = TOAST_I18N[locale] || TOAST_I18N.es;

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Condición a: No estar ya instalada (modo navegador)
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true ||
      document.referrer.includes("android-app://");

    // Condición b: Sesiones >= 3
    const parsedSessions = parseInt(safeGetItem("lumenpax_sessions") || "0", 10);
    const sessions = Number.isFinite(parsedSessions) ? parsedSessions : 0;
    const dismissed = safeGetItem("lumenpax_install_dismissed") === "true";

    // Detectar iOS
    const ua = window.navigator.userAgent || "";
    const isIosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
    setTimeout(() => {
      setIsIOS(isIosDevice);
      if (window.__lumenpax_deferred_prompt) {
        setDeferredPrompt(window.__lumenpax_deferred_prompt);
      }
    }, 0);

    const onPromptReady = () => {
      if (window.__lumenpax_deferred_prompt) {
        setDeferredPrompt(window.__lumenpax_deferred_prompt);
      }
    };

    window.addEventListener("lumenpax_beforeinstallprompt_ready", onPromptReady);

    // Solo mostrar si se cumplen estrictamente las 3 condiciones
    // En iOS el aviso lo gestiona AppleExperienceBanner (evita duplicidad)
    if (!isStandalone && !isIosDevice && sessions >= 3 && !dismissed) {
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
      safeSetItem("lumenpax_install_dismissed", "true");
    }
    setIsVisible(false);
  };

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSGuide((prev) => !prev);
      return;
    }

    const promptEvent = deferredPrompt || window.__lumenpax_deferred_prompt;
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === "accepted") {
          handleDismiss();
        }
      } catch {
        // Prompt cancelado o no soportado en este entorno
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
      <div className="bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl rounded-2xl p-3.5 sm:p-4 text-[#111113] dark:text-[#F4F4F5] transition-all">
        <div className="flex items-center justify-between gap-3 w-full">
          {/* Pequeño destello sagrado */}
          <div className="w-8 h-8 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
            <Flame size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
          </div>

          {/* Mensaje sutil */}
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed">
              {t.message}
            </p>
          </div>

          {/* Botón de acción e icono de cerrar */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleInstallClick}
              className="text-[#78530D] dark:text-[#E5C158] hover:underline font-serif font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer active:scale-95 whitespace-nowrap"
            >
              {t.btn_install}
            </button>

            <button
              type="button"
              onClick={handleDismiss}
              title={t.close_label}
              aria-label={t.close_label}
              className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Guía interactiva desplegable para iOS Safari */}
        {showIOSGuide && (
          <div className="mt-3 pt-3 border-t border-[#D6CFC2] dark:border-zinc-700 flex items-start gap-2.5 text-xs font-sans text-[#4A463F] dark:text-zinc-300 animate-in fade-in duration-200">
            <Share size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
            <span className="leading-snug flex-1">
              {t.ios_guide}
            </span>
            <button
              type="button"
              onClick={handleDismiss}
              className="text-xs font-serif font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline shrink-0 ml-1 cursor-pointer"
            >
              {t.btn_understood}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
