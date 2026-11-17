"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X, Share, SquarePlus, ChevronDown, ChevronUp, Compass, Link2, Check } from "lucide-react";
import { isIOSDevice } from "@/lib/haptics";
import { safeGetItem, safeSetItem } from "@/lib/safeStorage";

interface AppleExperienceBannerProps {
  locale?: string;
}

interface BannerCopy {
  inapp: string;
  title: string;
  tabPhone: string;
  tabMac: string;
  step1: string;
  step2: string;
  macText: string;
  macBtn: string;
  copied: string;
  close: string;
  shareTitle: string;
}

const COPY: Record<string, BannerCopy> = {
  es: {
    inapp: "Para vivir la experiencia completa y guardar tu Altar en tu iPhone, toca el icono de Safari [🧭] abajo a la derecha.",
    title: "Lleva tu Altar contigo",
    tabPhone: "📲 En tu iPhone",
    tabMac: "💻 MacBook e iPad",
    step1: "Toca Compartir",
    step2: "Elige «Añadir a pantalla de inicio»",
    macText: "¿Usas MacBook o iPad? Abre LumenPax en tu computadora para vivir la experiencia del Santuario Panorámico de Escritorio.",
    macBtn: "🔗 Copiar o enviarme el enlace para mi Mac",
    copied: "Enlace copiado",
    close: "Cerrar aviso",
    shareTitle: "LumenPax · Altar Litúrgico",
  },
  en: {
    inapp: "To enjoy the full experience and save your Altar on your iPhone, tap the Safari icon [🧭] at the bottom right.",
    title: "Take your Altar with you",
    tabPhone: "📲 On your iPhone",
    tabMac: "💻 MacBook & iPad",
    step1: "Tap Share",
    step2: "Choose “Add to Home Screen”",
    macText: "Using a MacBook or iPad? Open LumenPax on your computer to enjoy the Panoramic Desktop Sanctuary experience.",
    macBtn: "🔗 Copy or send me the link for my Mac",
    copied: "Link copied",
    close: "Dismiss notice",
    shareTitle: "LumenPax · Liturgical Altar",
  },
  pt: {
    inapp: "Para viver a experiência completa e salvar seu Altar no iPhone, toque no ícone do Safari [🧭] no canto inferior direito.",
    title: "Leve seu Altar com você",
    tabPhone: "📲 No seu iPhone",
    tabMac: "💻 MacBook e iPad",
    step1: "Toque em Compartilhar",
    step2: "Escolha «Adicionar à Tela de Início»",
    macText: "Usa MacBook ou iPad? Abra o LumenPax no computador para viver a experiência do Santuário Panorâmico de Desktop.",
    macBtn: "🔗 Copiar ou enviar o link para o meu Mac",
    copied: "Link copiado",
    close: "Fechar aviso",
    shareTitle: "LumenPax · Altar Litúrgico",
  },
  it: {
    inapp: "Per vivere l'esperienza completa e salvare il tuo Altare sull'iPhone, tocca l'icona di Safari [🧭] in basso a destra.",
    title: "Porta con te il tuo Altare",
    tabPhone: "📲 Sul tuo iPhone",
    tabMac: "💻 MacBook e iPad",
    step1: "Tocca Condividi",
    step2: "Scegli «Aggiungi a schermata Home»",
    macText: "Usi un MacBook o un iPad? Apri LumenPax sul computer per vivere l'esperienza del Santuario Panoramico Desktop.",
    macBtn: "🔗 Copia o inviami il link per il mio Mac",
    copied: "Link copiato",
    close: "Chiudi avviso",
    shareTitle: "LumenPax · Altare Liturgico",
  },
  fr: {
    inapp: "Pour vivre l'expérience complète et garder votre Autel sur votre iPhone, touchez l'icône Safari [🧭] en bas à droite.",
    title: "Emportez votre Autel",
    tabPhone: "📲 Sur votre iPhone",
    tabMac: "💻 MacBook et iPad",
    step1: "Touchez Partager",
    step2: "Choisissez « Sur l'écran d'accueil »",
    macText: "Vous utilisez un MacBook ou un iPad ? Ouvrez LumenPax sur votre ordinateur pour vivre l'expérience du Sanctuaire Panoramique de bureau.",
    macBtn: "🔗 Copier ou m'envoyer le lien pour mon Mac",
    copied: "Lien copié",
    close: "Fermer l'avis",
    shareTitle: "LumenPax · Autel Liturgique",
  },
  pl: {
    inapp: "Aby korzystać w pełni i zapisać Ołtarz na iPhonie, dotknij ikony Safari [🧭] w prawym dolnym rogu.",
    title: "Zabierz swój Ołtarz ze sobą",
    tabPhone: "📲 Na iPhonie",
    tabMac: "💻 MacBook i iPad",
    step1: "Dotknij Udostępnij",
    step2: "Wybierz „Do ekranu początkowego”",
    macText: "Używasz MacBooka lub iPada? Otwórz LumenPax na komputerze, aby poznać Panoramiczne Sanktuarium w wersji na komputer.",
    macBtn: "🔗 Skopiuj lub wyślij mi link na mojego Maca",
    copied: "Skopiowano link",
    close: "Zamknij komunikat",
    shareTitle: "LumenPax · Ołtarz Liturgiczny",
  },
  de: {
    inapp: "Um das volle Erlebnis zu genießen und deinen Altar auf dem iPhone zu speichern, tippe unten rechts auf das Safari-Symbol [🧭].",
    title: "Nimm deinen Altar mit",
    tabPhone: "📲 Auf deinem iPhone",
    tabMac: "💻 MacBook & iPad",
    step1: "Tippe auf Teilen",
    step2: "Wähle „Zum Home-Bildschirm“",
    macText: "Nutzt du ein MacBook oder iPad? Öffne LumenPax am Computer und erlebe das Panorama-Heiligtum für den Desktop.",
    macBtn: "🔗 Link für meinen Mac kopieren oder senden",
    copied: "Link kopiert",
    close: "Hinweis schließen",
    shareTitle: "LumenPax · Liturgischer Altar",
  },
  tl: {
    inapp: "Para sa buong karanasan at mai-save ang iyong Altar sa iPhone, pindutin ang Safari icon [🧭] sa kanang ibaba.",
    title: "Dalhin ang iyong Altar",
    tabPhone: "📲 Sa iyong iPhone",
    tabMac: "💻 MacBook at iPad",
    step1: "Pindutin ang Share",
    step2: "Piliin ang «Add to Home Screen»",
    macText: "Gumagamit ng MacBook o iPad? Buksan ang LumenPax sa computer para maranasan ang Panoramic Desktop Sanctuary.",
    macBtn: "🔗 Kopyahin o ipadala ang link para sa aking Mac",
    copied: "Nakopya ang link",
    close: "Isara ang paalala",
    shareTitle: "LumenPax · Liturgical Altar",
  },
  hr: {
    inapp: "Za potpuno iskustvo i spremanje Oltara na iPhone, dodirni ikonu Safari [🧭] dolje desno.",
    title: "Ponesi svoj Oltar sa sobom",
    tabPhone: "📲 Na iPhoneu",
    tabMac: "💻 MacBook i iPad",
    step1: "Dodirni Dijeli",
    step2: "Odaberi «Dodaj na početni zaslon»",
    macText: "Koristiš MacBook ili iPad? Otvori LumenPax na računalu za iskustvo Panoramskog Svetišta.",
    macBtn: "🔗 Kopiraj ili pošalji poveznicu za Mac",
    copied: "Poveznica kopirana",
    close: "Zatvori obavijest",
    shareTitle: "LumenPax · Liturgijski Oltar",
  },
  id: {
    inapp: "Untuk pengalaman penuh dan menyimpan Altar di iPhone Anda, ketuk ikon Safari [🧭] di kanan bawah.",
    title: "Bawa Altar bersama Anda",
    tabPhone: "📲 Di iPhone Anda",
    tabMac: "💻 MacBook & iPad",
    step1: "Ketuk Bagikan",
    step2: "Pilih «Tambahkan ke Layar Utama»",
    macText: "Menggunakan MacBook atau iPad? Buka LumenPax di komputer untuk merasakan Tempat Suci Desktop Panoramik.",
    macBtn: "🔗 Salin atau kirim tautan untuk Mac saya",
    copied: "Tautan disalin",
    close: "Tutup pemberitahuan",
    shareTitle: "LumenPax · Altar Liturgis",
  },
  vi: {
    inapp: "Để trải nghiệm trọn vẹn và lưu Bàn Thờ trên iPhone, hãy chạm biểu tượng Safari [🧭] ở góc dưới bên phải.",
    title: "Mang theo Bàn Thờ bên mình",
    tabPhone: "📲 Trên iPhone",
    tabMac: "💻 MacBook & iPad",
    step1: "Chạm Chia sẻ",
    step2: "Chọn «Thêm vào Màn hình chính»",
    macText: "Bạn dùng MacBook hoặc iPad? Hãy mở LumenPax trên máy tính để trải nghiệm Đền Thờ Toàn Cảnh.",
    macBtn: "🔗 Sao chép hoặc gửi liên kết cho Mac",
    copied: "Đã sao chép liên kết",
    close: "Đóng thông báo",
    shareTitle: "LumenPax · Bàn Thờ Phụng Vụ",
  },
  ko: {
    inapp: "iPhone에서 전체 기능을 사용하고 제대를 저장하려면 오른쪽 하단의 Safari 아이콘 [🧭]을 누르세요.",
    title: "제대를 항상 곁에",
    tabPhone: "📲 iPhone에서",
    tabMac: "💻 MacBook 및 iPad",
    step1: "공유 누르기",
    step2: "«홈 화면에 추가» 선택",
    macText: "MacBook이나 iPad를 사용하시나요? 컴퓨터에서 LumenPax를 열어 파노라마 데스크톱 성소를 경험해 보세요.",
    macBtn: "🔗 Mac용 링크 복사 또는 보내기",
    copied: "링크 복사됨",
    close: "안내 닫기",
    shareTitle: "LumenPax · 전례 제대",
  },
  ml: {
    inapp: "പൂർണ്ണ അനുഭവത്തിനും നിങ്ങളുടെ iPhone-ൽ ബലിപീഠം സംരക്ഷിക്കുന്നതിനും താഴെ വലതുവശത്തുള്ള Safari ഐക്കണിൽ [🧭] തൊടുക.",
    title: "നിങ്ങളുടെ ബലിപീഠം കൂടെക്കരുതുക",
    tabPhone: "📲 iPhone-ൽ",
    tabMac: "💻 MacBook & iPad",
    step1: "Share തൊടുക",
    step2: "«Add to Home Screen» തിരഞ്ഞെടുക്കുക",
    macText: "MacBook അല്ലെങ്കിൽ iPad ഉപയോഗിക്കുന്നുണ്ടോ? ഡെസ്ക്ടോപ്പ് പനോരമിക് ആരാധനാലയം അനുഭവിക്കാൻ കമ്പ്യൂട്ടറിൽ LumenPax തുറക്കുക.",
    macBtn: "🔗 Mac-നായി ലിങ്ക് പകർത്തുക അല്ലെങ്കിൽ അയയ്ക്കുക",
    copied: "ലിങ്ക് പകർത്തി",
    close: "അറിയിപ്പ് അടയ്ക്കുക",
    shareTitle: "LumenPax · ആരാധനാക്രമ ബലിപീഠം",
  },
  sw: {
    inapp: "Kwa matumizi kamili na kuhifadhi Madhabahu kwenye iPhone yako, gusa ikoni ya Safari [🧭] chini kulia.",
    title: "Beba Madhabahu yako nawe",
    tabPhone: "📲 Kwenye iPhone yako",
    tabMac: "💻 MacBook & iPad",
    step1: "Gusa Shiriki",
    step2: "Chagua «Ongeza kwenye Skrini ya Kwanza»",
    macText: "Unatumia MacBook au iPad? Fungua LumenPax kwenye kompyuta kufurahia Patakatifu pa Eneo-kazi.",
    macBtn: "🔗 Nakili au nitumie kiungo kwa Mac yangu",
    copied: "Kiungo kimenakiliwa",
    close: "Funga taarifa",
    shareTitle: "LumenPax · Madhabahu ya Liturujia",
  },
  ht: {
    inapp: "Pou viv tout eksperyans lan epi sove Lotèl ou sou iPhone ou, peze ikòn Safari a [🧭] anba adwat.",
    title: "Pote Lotèl ou avèk ou",
    tabPhone: "📲 Sou iPhone ou",
    tabMac: "💻 MacBook & iPad",
    step1: "Peze Pataje",
    step2: "Chwazi «Ajoute sou Ekran Akèy»",
    macText: "Ou itilize MacBook oswa iPad? Louvri LumenPax sou òdinatè w pou viv eksperyans Sanktyè Panoramik la.",
    macBtn: "🔗 Kopye oswa voye lyen an pou Mac mwen",
    copied: "Lyen kopye",
    close: "Fèmen avi a",
    shareTitle: "LumenPax · Lotèl Litijik",
  },
};

const DISMISS_KEY = "lumenpax_apple_banner_dismissed";

type BannerKind = "none" | "inapp" | "safari";

function detectBannerKind(): BannerKind {
  if (typeof window === "undefined" || !isIOSDevice()) return "none";

  let standalone = false;
  try {
    standalone =
      window.navigator.standalone === true ||
      window.matchMedia("(display-mode: standalone)").matches;
  } catch {}
  if (standalone) return "none";

  const ua = window.navigator.userAgent || "";
  const isInApp = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Messenger|Line\/|MicroMessenger|Snapchat|TikTok/i.test(ua);
  if (isInApp) return "inapp";

  // Safari normal (excluye Chrome/Firefox/Edge iOS, que no permiten instalar con Compartir de la misma forma)
  const isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  return isSafari ? "safari" : "none";
}

export default function AppleExperienceBanner({ locale = "es" }: AppleExperienceBannerProps) {
  const pathname = usePathname();
  const [kind, setKind] = useState<BannerKind>("none");
  const [expanded, setExpanded] = useState(true);
  const [tab, setTab] = useState<"phone" | "mac">("phone");
  const [copied, setCopied] = useState(false);

  const t = COPY[locale] || COPY.es;

  useEffect(() => {
    const id = setTimeout(() => {
      const dismissed = safeGetItem(DISMISS_KEY) === "true";
      setKind(dismissed ? "none" : detectBannerKind());
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  const handleDismiss = () => {
    safeSetItem(DISMISS_KEY, "true");
    setKind("none");
  };

  const handleShareLink = async () => {
    const url = typeof window !== "undefined" ? window.location.origin + `/${locale}` : "";
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: t.shareTitle, url });
        return;
      }
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Portapapeles no disponible
    }
  };

  // Pantallas de inmersión: sin avisos
  if (kind === "none" || pathname.includes("/rezo") || pathname.includes("/embed") || pathname.includes("/admin")) {
    return null;
  }

  if (kind === "inapp") {
    return (
      <div
        role="region"
        aria-label={t.title}
        className="fixed top-0 inset-x-0 z-[70] bg-[#FDFBF7] dark:bg-[#18181B] border-b border-[#D6CFC2] dark:border-[#D4AF37]/30 text-[#111113] dark:text-[#F4F4F5] pt-[env(safe-area-inset-top)] shadow-md"
      >
        <div className="max-w-3xl mx-auto flex items-start justify-between gap-3 px-4 py-2.5">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <Compass size={20} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="flex-1 text-base leading-snug font-sans">{t.inapp}</p>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label={t.close}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label={t.title}
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-lg z-40 animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <div className="bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl rounded-2xl text-[#111113] dark:text-[#F4F4F5]">
        <div className="flex items-center justify-between gap-3 w-full px-4 py-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="flex-1 flex items-center justify-between gap-2 text-left font-serif font-bold text-lg active:scale-95 transition-transform min-w-0"
          >
            <span className="break-words leading-snug text-[clamp(1rem,3.6vw,1.125rem)]">{t.title}</span>
            {expanded ? <ChevronDown size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" /> : <ChevronUp size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />}
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label={t.close}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {expanded && (
          <div className="px-4 pb-4 space-y-3">
            <div role="tablist" className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700">
              {(["phone", "mac"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => setTab(k)}
                  className={`py-2 px-2 rounded-lg text-[clamp(0.85rem,3vw,1rem)] leading-snug break-words font-semibold active:scale-95 transition-transform ${
                    tab === k ? "bg-[#D4AF37] text-[#111113]" : "text-[#4A463F] dark:text-[#D4D4D8]"
                  }`}
                >
                  {k === "phone" ? t.tabPhone : t.tabMac}
                </button>
              ))}
            </div>

            {tab === "phone" ? (
              <ol className="space-y-2 text-base">
                <li className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                    <Share size={18} className="text-[#78530D] dark:text-[#D4AF37]" />
                  </span>
                  <span>1. {t.step1} [↑]</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                    <SquarePlus size={18} className="text-[#78530D] dark:text-[#D4AF37]" />
                  </span>
                  <span>2. {t.step2} [+]</span>
                </li>
              </ol>
            ) : (
              <div className="space-y-3">
                <p className="text-base leading-relaxed text-[#4A463F] dark:text-[#D4D4D8]">{t.macText}</p>
                <button
                  type="button"
                  onClick={handleShareLink}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-base active:scale-95 transition-transform cursor-pointer"
                >
                  {copied ? <Check size={18} /> : <Link2 size={18} />}
                  <span>{copied ? t.copied : t.macBtn}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

