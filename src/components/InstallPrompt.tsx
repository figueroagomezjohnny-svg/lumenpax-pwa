"use client";

import { useState, useEffect } from "react";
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
  },
  de: {
    title: "Weihe dein Heiligtum",
    text: "Für eine Erfahrung stiller Einkehr ohne Ablenkungen oder Browserleisten installiere LumenPax auf deinem Gerät.",
    btn_install: "App installieren",
    btn_continue: "Im Browser fortfahren",
    ios_badge: "Installation auf iPhone / iPad (Safari)",
    ios_instruction: "Tippe in der Browserleiste auf das Teilen-Symbol und wähle 'Zum Home-Bildschirm'.",
    ios_step1: "Tippe in der unteren Leiste von Safari auf das Teilen-Symbol",
    ios_step2: "Scrolle und wähle «Zum Home-Bildschirm»",
    ios_step3: "Tippe oben rechts auf «Hinzufügen»",
    btn_ready: "Meinen Altar betreten",
    back_btn: "Zurück",
    installed_msg: "Heiligtum auf deinem Gerät geweiht!"
  },
  tl: {
    title: "Italaga ang iyong Santuwaryo",
    text: "Para sa isang karanasan ng tahimik na pagninilay, walang abala at browser bar, i-install ang LumenPax sa iyong aparato.",
    btn_install: "I-install ang Aplikasyon",
    btn_continue: "Magpatuloy sa browser",
    ios_badge: "Pag-install sa iPhone / iPad (Safari)",
    ios_instruction: "Pindutin ang Share icon sa iyong browser bar at piliin ang 'Idagdag sa Home Screen'.",
    ios_step1: "Pindutin ang Share button sa ibabang toolbar ng Safari",
    ios_step2: "Mag-scroll at piliin ang «Idagdag sa Home Screen»",
    ios_step3: "Pindutin ang «Idagdag» sa kanang sulok sa itaas",
    btn_ready: "Pumasok sa aking Dambana",
    back_btn: "Bumalik",
    installed_msg: "Naitalaga na ang Santuwaryo sa iyong Aparato!"
  },
  ko: {
    title: "당신의 성소를 봉헌하세요",
    text: "방해 요소나 브라우저 주소창 없이 고요히 침잠하는 기도를 위해 기기에 LumenPax를 설치하세요.",
    btn_install: "앱 설치하기",
    btn_continue: "브라우저에서 계속하기",
    ios_badge: "iPhone / iPad 설치 안내 (Safari)",
    ios_instruction: "브라우저 바에서 공유 아이콘을 누르고 '홈 화면에 추가'를 선택하세요.",
    ios_step1: "Safari 하단 도구 모음에서 공유 버튼을 누르세요",
    ios_step2: "스크롤하여 «홈 화면에 추가»를 선택하세요",
    ios_step3: "오른쪽 상단의 «추가»를 누르세요",
    btn_ready: "내 제단으로 들어가기",
    back_btn: "뒤로",
    installed_msg: "기기에 성소가 봉헌되었습니다!"
  },
  vi: {
    title: "Thánh Hiến Đền Thánh Của Bạn",
    text: "Để có trải nghiệm cầu nguyện thinh lặng, không bị phân tâm hay vướng thanh trình duyệt, hãy cài đặt LumenPax trên thiết bị của bạn.",
    btn_install: "Cài Đặt Ứng Dụng",
    btn_continue: "Tiếp tục trên trình duyệt",
    ios_badge: "Cài đặt trên iPhone / iPad (Safari)",
    ios_instruction: "Nhấn vào biểu tượng Chia sẻ trên thanh trình duyệt và chọn 'Thêm vào Màn hình chính'.",
    ios_step1: "Nhấn nút Chia sẻ ở thanh công cụ dưới cùng của Safari",
    ios_step2: "Cuộn xuống và chọn «Thêm vào Màn hình chính»",
    ios_step3: "Nhấn «Thêm» ở góc trên bên phải",
    btn_ready: "Bước vào Bàn Thờ của tôi",
    back_btn: "Quay lại",
    installed_msg: "Đền Thánh đã được thiết lập trên thiết bị của bạn!"
  },
  ml: {
    title: "നിങ്ങളുടെ സങ്കേതം പ്രതിഷ്ഠിക്കുക",
    text: "തടസ്സങ്ങളോ ബ്രൗസർ ബാറുകളോ ഇല്ലാതെ ശാന്തമായ പ്രാർത്ഥനയ്ക്കായി നിങ്ങളുടെ ഉപകരണത്തിൽ LumenPax ഇൻസ്റ്റാൾ ചെയ്യുക.",
    btn_install: "ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക",
    btn_continue: "ബ്രൗസറിൽ തുടരുക",
    ios_badge: "iPhone / iPad-ൽ ഇൻസ്റ്റാൾ ചെയ്യാൻ (Safari)",
    ios_instruction: "ബ്രൗസർ ബാറിലെ Share ഐക്കണിൽ ടാപ്പുചെയ്ത് 'Add to Home Screen' തിരഞ്ഞെടുക്കുക.",
    ios_step1: "Safari-യുടെ താഴെയുള്ള ടൂൾബാറിലെ Share ബട്ടണിൽ ടാപ്പുചെയ്യുക",
    ios_step2: "സ്ക്രോൾ ചെയ്ത് «Add to Home Screen» തിരഞ്ഞെടുക്കുക",
    ios_step3: "വലത് മുകളിലെ മൂലയിലുള്ള «Add» അമർത്തുക",
    btn_ready: "എന്റെ അൾത്താരയിലേക്ക് പ്രവേശിക്കുക",
    back_btn: "തിരികെ",
    installed_msg: "നിങ്ങളുടെ ഉപകരണത്തിൽ സങ്കേതം സജ്ജമായി!"
  },
  id: {
    title: " Kuduskan Tempat Suci Anda",
    text: "Untuk pengalaman doa yang hening, bebas dari gangguan dan bilah browser, instal LumenPax di perangkat Anda.",
    btn_install: "Instal Aplikasi",
    btn_continue: "Lanjutkan di browser",
    ios_badge: "Instalasi di iPhone / iPad (Safari)",
    ios_instruction: "Ketuk ikon Bagikan di bilah browser Anda dan pilih 'Tambahkan ke Layar Utama'.",
    ios_step1: "Ketuk tombol Bagikan di bilah bawah Safari",
    ios_step2: "Gulir dan pilih «Tambahkan ke Layar Utama»",
    ios_step3: "Ketuk «Tambah» di sudut kanan atas",
    btn_ready: "Masuk ke Altar Saya",
    back_btn: "Kembali",
    installed_msg: "Tempat Suci Telah Terpasang di Perangkat Anda!"
  },
  sw: {
    title: "Weweka Wakfu Patakatifu Pako",
    text: "Kwa ajili ya utulivu wa sala bila usumbufu wala pau za kivinjari, sakinisha LumenPax kwenye kifaa chako.",
    btn_install: "Sakinisha Programu",
    btn_continue: "Endelea kwenye kivinjari",
    ios_badge: "Usakinishaji kwenye iPhone / iPad (Safari)",
    ios_instruction: "Gusa aikoni ya Kushiriki kwenye kivinjari chako na uchague 'Ongeza kwenye Skrini ya Mwanzo'.",
    ios_step1: "Gusa kitufe cha Kushiriki (Share) kwenye upau wa chini wa Safari",
    ios_step2: "Sogeza na uchague «Ongeza kwenye Skrini ya Mwanzo»",
    ios_step3: "Bonyeza «Ongeza» kwenye kona ya juu kulia",
    btn_ready: "Ingia kwenye Altare Yangu",
    back_btn: "Rudi",
    installed_msg: "Patakatifu Pamewekwa Wakfu kwenye Kifaa Chako!"
  },
  hr: {
    title: "Posvetite svoje Svetište",
    text: "Za iskustvo tihe sabranosti, bez ometanja i traka preglednika, instalirajte LumenPax na svoj uređaj.",
    btn_install: "Instaliraj Aplikaciju",
    btn_continue: "Nastavi u pregledniku",
    ios_badge: "Instalacija na iPhone / iPad (Safari)",
    ios_instruction: "Dodirnite ikonu Dijeli u traci preglednika i odaberite 'Dodaj na početni zaslon'.",
    ios_step1: "Dodirnite gumb Dijeli na donjoj alatnoj traci Safarija",
    ios_step2: "Pomaknite se i odaberite «Dodaj na početni zaslon»",
    ios_step3: "Dodirnite «Dodaj» u gornjem desnom kutu",
    btn_ready: "Uđi u moj Oltar",
    back_btn: "Natrag",
    installed_msg: "Svetište je posvećeno na vašem uređaju!"
  },
  ht: {
    title: "Konsakre Sanktyè ou a",
    text: "Pou yon eksperyans rekèyman an silans, san distraksyon ni ba navigatè, enstale LumenPax sou aparèy ou.",
    btn_install: "Enstale Aplikasyon an",
    btn_continue: "Kontinye nan navigatè a",
    ios_badge: "Enstalasyon sou iPhone / iPad (Safari)",
    ios_instruction: "Peze ikòn Pataje nan ba navigatè w la epi chwazi 'Ajoute sou ekran akèy la'.",
    ios_step1: "Peze bouton Pataje nan ba anba Safari a",
    ios_step2: "Desann epi chwazi « Ajoute sou ekran akèy la »",
    ios_step3: "Peze « Ajoute » nan kwen anwo adwat la",
    btn_ready: "Antre nan Lotèl mwen",
    back_btn: "Retounen",
    installed_msg: "Sanktyè a Konsakre sou Aparèy ou a!"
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
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  const t = INSTALL_I18N[locale] || INSTALL_I18N.es;

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Detectar si ya está en modo standalone (instalado)
    const checkStandalone = () => {
      const standaloneMQ = window.matchMedia("(display-mode: standalone)").matches;
      const navStandalone = window.navigator.standalone === true;
      const androidApp = document.referrer.includes("android-app://");
      return standaloneMQ || navStandalone || androidApp;
    };
    // 2. Detectar si es iOS (iPhone/iPad/iPod)
    const ua = window.navigator.userAgent || "";
    const isIosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);

    setTimeout(() => {
      setIsStandalone(checkStandalone());
      setIsIOS(isIosDevice);
      // 3. Capturar o recuperar prompt diferido (Android / Chrome / Desktop)
      if (window.__lumenpax_deferred_prompt) {
        setDeferredPrompt(window.__lumenpax_deferred_prompt);
      }
    }, 0);

    const onPromptReady = () => {
      if (window.__lumenpax_deferred_prompt) {
        setDeferredPrompt(window.__lumenpax_deferred_prompt);
      }
    };

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__lumenpax_deferred_prompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      window.__lumenpax_deferred_prompt = null;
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
    const promptEvent = deferredPrompt || window.__lumenpax_deferred_prompt;
    if (promptEvent) {
      setIsInstalling(true);
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === "accepted") {
          setInstalled(true);
          if (onInstallSuccess) onInstallSuccess();
        }
      } catch {
        // Prompt cancelado o no soportado en este entorno
      } finally {
        setIsInstalling(false);
        setDeferredPrompt(null);
        window.__lumenpax_deferred_prompt = null;
      }
    } else {
      // Si el navegador no disparó el evento o ya lo tiene en menú
      if (onContinueInBrowser) {
        onContinueInBrowser();
      }
    }
  };

  const content = (
    <div className="flex flex-col gap-5 text-[#111113] dark:text-[#F4F4F5] animate-in fade-in duration-300">
      {/* Icono de Cabecera Sacramental */}
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.25)] mb-3">
          <div className="absolute inset-0 rounded-2xl bg-[#D4AF37]/10 animate-pulse" />
          <Flame size={32} className="text-[#78530D] dark:text-[#D4AF37] relative z-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111113] dark:text-[#F4F4F5]">
          {t.title}
        </h2>
        <p className="text-xs sm:text-sm font-serif text-[#4A463F] dark:text-zinc-300 leading-relaxed mt-2 max-w-md mx-auto">
          {t.text}
        </p>
      </div>

      {/* DISPOSITIVO: iOS (Safari) */}
      {isIOS ? (
        <div className="flex flex-col gap-3">
          <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-4 sm:p-5 shadow-inner">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-xs font-serif uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158]">
                {t.ios_badge}
              </span>
            </div>

            <p className="font-serif text-xs sm:text-sm text-[#111113] dark:text-[#F4F4F5] font-semibold mb-3 leading-relaxed">
              &laquo;{t.ios_instruction}&raquo;
            </p>

            <div className="space-y-2.5 text-xs font-sans text-[#4A463F] dark:text-zinc-300">
              <div className="flex items-start gap-2.5 bg-[#FDFBF7] dark:bg-[#18181B] p-2.5 rounded-xl border border-[#D6CFC2] dark:border-zinc-700">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                  <Share size={14} />
                </div>
                <span className="leading-snug">{t.ios_step1}</span>
              </div>

              <div className="flex items-start gap-2.5 bg-[#FDFBF7] dark:bg-[#18181B] p-2.5 rounded-xl border border-[#D6CFC2] dark:border-zinc-700">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                  <PlusSquare size={14} />
                </div>
                <span className="leading-snug">{t.ios_step2}</span>
              </div>

              <div className="flex items-start gap-2.5 bg-[#FDFBF7] dark:bg-[#18181B] p-2.5 rounded-xl border border-[#D6CFC2] dark:border-zinc-700">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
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
              className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold font-serif py-3.5 px-6 rounded-xl transition-all active:scale-95 shadow-[0_4px_24px_rgba(212,175,55,0.4)] text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check size={18} strokeWidth={2.5} />
              <span>{t.btn_ready}</span>
            </button>

            <button
              type="button"
              onClick={onContinueInBrowser}
              className="w-full py-2.5 text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white transition-colors underline-offset-4 hover:underline text-center cursor-pointer"
            >
              {t.btn_continue}
            </button>
          </div>
        </div>
      ) : (
        /* DISPOSITIVO: Android / Desktop / Chrome */
        <div className="flex flex-col gap-3">
          <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-4 sm:p-5 text-center flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 text-[#78530D] dark:text-[#D4AF37] flex items-center justify-center mb-1">
              <Smartphone size={22} />
            </div>
            <p className="text-xs sm:text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed max-w-sm">
              LumenPax se instalará como una aplicación nativa de pleno derecho: acceso instantáneo desde tu pantalla de inicio, modo offline y sin barras de navegación.
            </p>
          </div>

          {/* Botones de acción Android / Desktop */}
          <div className="flex flex-col gap-2.5 mt-2">
            <button
              type="button"
              onClick={handleInstallClick}
              disabled={isInstalling || installed}
              className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold font-serif py-3.5 px-6 rounded-xl transition-all active:scale-95 shadow-[0_4px_24px_rgba(212,175,55,0.4)] text-sm sm:text-base flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70"
            >
              <Download size={18} strokeWidth={2.5} />
              <span>{installed ? t.installed_msg : t.btn_install}</span>
            </button>

            <button
              type="button"
              onClick={onContinueInBrowser}
              className="w-full py-2.5 text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white transition-colors underline-offset-4 hover:underline text-center cursor-pointer"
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
            className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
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
      <div className="bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-md w-full mx-auto">
        {content}
      </div>
    );
  }

  return content;
}
