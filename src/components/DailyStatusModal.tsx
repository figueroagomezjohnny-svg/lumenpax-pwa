"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  Download,
  Share2,
  Flame,
  Users,
  Check,
  AlertCircle,
  BookOpen,
  Quote,
  Sun,
  Moon,
} from "lucide-react";
import type { DailyLiturgy } from "@/lib/liturgy";
import { useScrollLock } from "@/lib/scrollLock";
import { type SupportedLocale, LOCALE_NAMES, isSupportedLocale } from "@/i18n";
import { useLocaleDict } from "@/components/DictionaryProvider";
import { DAILY_STATUS_TEXTS } from "@/lib/dailyStatusI18n";

export type DailyStatusMode = "evangelio" | "jaculatoria" | "vigilia" | "cirio" | "comunidad";
export type GospelDesign = "monastico" | "luz";
export type JaculatoriaKey =
  | "nihil_te_turbet"
  | "dominus_illuminatio"
  | "verso_l_alto"
  | "ad_maiorem_dei_gloriam";

export interface DailyStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
  liturgy?: DailyLiturgy | null;
  candle?: {
    isLit: boolean;
    intention?: string;
    expiresAt?: string;
  } | null;
  dict?: Record<string, Record<string, string>>;
}

/**
 * Pila tipográfica universal multi-alfabeto:
 * Soporta caracteres latinos extendidos (alemán ä/ö/ü/ß, polaco, croata),
 * vietnamita con marcas tonales superpuestas (ả, ệ, ổ, ử),
 * coreano Hangul (저희를 위하여 빌어주소서),
 * y malayalam (ഞങ്ങൾക്കുവേണ്ടി പ്രാർത്ഥിക്കണമേ)
 * sin riesgo de corte, desborde o glifos ausentes (tofu).
 */
const MULTI_ALPHABET_SERIF =
  '"Cormorant Garamond", "Cinzel", "Noto Serif", "Noto Serif KR", "Batang", "Noto Serif Malayalam", "Georgia", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Noto Sans Malayalam", "Kartika", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';

const MULTI_ALPHABET_SANS =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", "Noto Sans KR", "Noto Sans Malayalam", "Apple SD Gothic Neo", "Malgun Gothic", "Kartika", Roboto, "Helvetica Neue", Arial, sans-serif';

interface JaculatoriaData {
  key: JaculatoriaKey;
  latinTitle: string;
  latinFull: string;
  author: string;
  translations: Record<string, string>;
}

const JACULATORIAS: Record<JaculatoriaKey, JaculatoriaData> = {
  nihil_te_turbet: {
    key: "nihil_te_turbet",
    latinTitle: "Nihil te turbet",
    latinFull: "Nihil te turbet, nihil te terreat; omnia transeunt, Deus non mutatur. Patientia omnia vincit; qui Deum habet, nihil illi deest: solus Deus sufficit.",
    author: "Sancta Teresia de Avila",
    translations: {
      es: "Nada te turbe, nada te espante; todo se pasa, Dios no se muda. La paciencia todo lo alcanza; quien a Dios tiene, nada le falta: sólo Dios basta.",
      en: "Let nothing disturb you, let nothing frighten you; all things pass, God never changes. Patience obtains all things; whoever has God lacks nothing: God alone suffices.",
      pt: "Nada te perturbe, nada te espante; tudo passa, Deus não muda. A paciência tudo alcança; quem tem Deus, nada lhe falta: só Deus basta.",
      it: "Niente ti turbi, niente ti spaventi; tutto passa, Dio non cambia. La pazienza ottiene tutto; a chi ha Dio, nulla manca: solo Dio basta.",
      fr: "Que rien ne te trouble, que rien ne t'effraie ; tout passe, Dieu ne change pas. La patience triomphe de tout ; qui a Dieu ne manque de rien : Dieu seul suffit.",
      pl: "Niech nic cię nie smuci, niech nic cię nie przeraża; wszystko mija, Bóg się nie zmienia. Cierpliwość osiąga wszystko; kto ma Boga, temu nic nie brakuje: Bóg sam wystarcza.",
      de: "Nichts soll dich verwirren, nichts dich erschrecken; alles vergeht, Gott bleibt derselbe. Die Geduld erreicht alles; wer Gott besitzt, dem fehlt nichts: Gott allein genügt.",
      tl: "Huwag kang mabalisa, huwag kang matakot; lahat ay lumilipas, ang Diyos ay hindi nagbabago. Ang pagtitiyaga ay nagtatamo ng lahat; ang may Diyos ay walang kulang: Diyos lamang ang sapat.",
      ml: "ഒന്നും നിന്നെ അലട്ടാതിരിക്കട്ടെ, ഒന്നും നിന്നെ ഭയപ്പെടുത്താതിരിക്കട്ടെ; എല്ലാം കടന്നുപോകും, ദൈവം മാറുന്നില്ല. ക്ഷമ എല്ലാം നേടുന്നു; ദൈവമുള്ളവന് ഒന്നും കുറവില്ല: ദൈവം മാത്രം മതി.",
      id: "Jangan biarkan apa pun mengganggumu, jangan biarkan apa pun menakutimu; semua berlalu, Allah tidak berubah. Kesabaran memperoleh segalanya; siapa memiliki Allah tiada kekurangan: hanya Allah yang cukup.",
      vi: "Đừng để điều gì làm bạn bấn loạn, đừng sợ hãi; mọi sự rồi sẽ qua, chỉ Thiên Chúa không đổi dời. Lòng kiên nhẫn đạt được mọi sự; ai có Thiên Chúa chẳng thiếu chi: một mình Chúa là đủ.",
      ko: "아무것도 너를 흔들지 못하게 하고, 아무것도 두려워 마라. 모든 것은 지나가나 하느님은 변함없으시다. 인내는 모든 것을 얻고, 하느님을 모신 이에게는 부족함이 없으니 오직 하느님만으로 족하다.",
      sw: "Usifadhaike na chochote, usiogope chochote; yote yanapita, Mungu habadiliki. Subira hushinda yote; aliye na Mungu hapungukiwi na kitu: Mungu pekee anatosha.",
      hr: "Neka te ništa ne zbuni, neka te ništa ne plaši; sve prolazi, Bog se ne mijenja. Strpljivost sve postiže; tko ima Boga, ništa mu ne manjka: samo Bog je dostatan.",
      ht: "Pa kite anyen boulvèse w, pa pè anyen; tout bagay pase, Bondye pa janm chanje. Pasyans reyalize tout bagay; moun ki gen Bondye pa manke anyen: Bondye sèl sifi.",
    },
  },
  dominus_illuminatio: {
    key: "dominus_illuminatio",
    latinTitle: "Dominus illuminatio mea",
    latinFull: "Dominus illuminatio mea et salus mea: quem timebo? Dominus protector vitae meae: a quo trepidabo?",
    author: "Psalmus 27 (26), 1",
    translations: {
      es: "El Señor es mi luz y mi salvación: ¿a quién temeré? El Señor es el baluarte de mi vida: ¿ante quién temblaré?",
      en: "The Lord is my light and my salvation: whom shall I fear? The Lord is the stronghold of my life: of whom shall I be afraid?",
      pt: "O Senhor é a minha luz e a minha salvação: a quem temerei? O Senhor é a fortaleza da minha vida: perante quem tremerei?",
      it: "Il Signore è mia luce e mia salvezza: di chi avrò timore? Il Signore è difesa della mia vida: di chi avrò paura?",
      fr: "Le Seigneur est ma lumière et mon salut : de qui aurais-je crainte ? Le Seigneur est le rempart de ma vie : devant qui tremblerais-je ?",
      pl: "Pan moim światłem i zbawieniem moim: kogóż mam się lękać? Pan obrońcą mego życia: przed kim mam drżeć?",
      de: "Der Herr ist mein Licht und mein Heil: Vor wem sollte ich mich fürchten? Der Herr ist die Kraft meines Lebens: Vor wem sollte mir bangen?",
      tl: "Ang Panginoon ang aking liwanag at kaligtasan: kanino ako matatakot? Ang Panginoon ang tanggulan ng aking buhay: kanino ako manginginig?",
      ml: "കർത്താവ് എന്റെ വെളിച്ചവും എന്റെ രക്ഷയുമാകുന്നു: ഞാൻ ആരെ ഭയപ്പെടണം? കർത്താവ് എന്റെ ജീവന്റെ കോട്ടയാകുന്നു: ഞാൻ ആരെ ഓർത്തു വിറയ്ക്കണം?",
      id: "Tuhan adalah terangku dan keselamatanku: kepada siapakah aku harus takut? Tuhan adalah benteng hidupku: terhadap siapakah aku harus gemetar?",
      vi: "Chúa là nguồn ánh sáng và ơn cứu độ của tôi: tôi còn phải sợ ai? Chúa là thành lũy bảo vệ mạng sống tôi: tôi còn phải khiếp sợ ai?",
      ko: "주님은 나의 빛, 나의 구원이시니 내가 누구를 두려워하랴? 주님은 내 생명의 요새이시니 내가 누구 앞에 떨려하랴?",
      sw: "Bwana ni nuru yangu na wokovu wangu: nimwogope nani? Bwana ni ngome ya uzima wangu: nimtetemekee nani?",
      hr: "Gospodin mi je svjetlost i spasenje: koga da se bojim? Gospodin je štit života moga: pred kim da trepetam?",
      ht: "Senyè a se limyè mwen ak delivrans mwen: poukisa pou m ta pè? Senyè a se fòtrès lavi mwen: devan kilès pou m ta tranble?",
    },
  },
  verso_l_alto: {
    key: "verso_l_alto",
    latinTitle: "Verso l'alto",
    latinFull: "Verso l'alto: vita christiana est constans ascensus ad Deum in caritate et spe.",
    author: "Beatus Pier Giorgio Frassati",
    translations: {
      es: "Hacia lo alto: la vida cristiana es un constante ascenso hacia Dios en la caridad y la esperanza.",
      en: "Toward the heights: the Christian life is a constant ascent toward God in charity and hope.",
      pt: "Rumo ao alto: a vida cristã é uma subida constante para Deus na caridade e na esperança.",
      it: "Verso l'alto: la vita cristiana è una continua ascesa verso Dio nella carità e nella speranza.",
      fr: "Vers le haut : la vie chrétienne est une ascension constante vers Dieu dans la charité et l'espérance.",
      pl: "Ku górze: życie chrześcijańskie to nieustanny wzrost ku Bogu w miłości i nadziei.",
      de: "Dem Himmel entgegen: Das christliche Leben ist ein beständiger Aufstieg zu Gott in Liebe und Hoffnung.",
      tl: "Patungo sa kaitaasan: ang buhay kristiyano ay patuloy na pag-akyat patungo sa Diyos sa pag-ibig at pag-asa.",
      ml: "ഉയരങ്ങളിലേക്ക്: ക്രിസ്തീയ ജീവിതം സ്നേഹത്തിലും പ്രത്യാശയിലും ദൈവത്തിലേക്കുള്ള നിരന്തരമായ ആരോഹണമാണ്.",
      id: "Menuju ke tempat tinggi: hidup kristiani adalah pendakian terus-menerus menuju Allah dalam kasih dan pengharapan.",
      vi: "Hướng lên đỉnh cao: đời sống Kitô hữu là một bước tiến không ngừng về cùng Thiên Chúa trong đức mến và niềm hy vọng.",
      ko: "저 높은 곳을 향하여: 그리스도인의 삶은 사랑과 희망 안에서 하느님을 향해 끊임없이 올라가는 것입니다.",
      sw: "Kuelekea juu: maisha ya kikristo ni kupaa daima kuelekea kwa Mungu katika upendo na matumaini.",
      hr: "Prema visinama: kršćanski život je neprestano uzdizanje k Bogu u ljubavi i nadi.",
      ht: "Anwo nèt: lavi kretyen an se yon monte kontinyèl pou jwenn Bondye nan renmen ak esperans.",
    },
  },
  ad_maiorem_dei_gloriam: {
    key: "ad_maiorem_dei_gloriam",
    latinTitle: "Ad Maiorem Dei Gloriam",
    latinFull: "Omnia ad Maiorem Dei Gloriam (AMDG): in omnibus operibus, sermonibus et cogitationibus.",
    author: "Sanctus Ignatius de Loyola",
    translations: {
      es: "A la Mayor Gloria de Dios (AMDG): en cada una de nuestras obras, palabras y pensamientos.",
      en: "For the Greater Glory of God (AMDG): in every one of our deeds, words, and thoughts.",
      pt: "Para a Maior Glória de Deus (AMDG): em cada uma de nossas ações, palavras e pensamentos.",
      it: "A Maggior Gloria di Dio (AMDG): in ogni nostra opera, parola e pensiero.",
      fr: "Pour la Plus Grande Gloire de Dieu (AMDG) : en chacune de nos œuvres, paroles et pensées.",
      pl: "Na Większą Chwałę Bożą (AMDG): w każdym naszym czynie, słowie i myśli.",
      de: "Zur Höheren Ehre Gottes (AMDG): in jedem unserer Werke, Worte und Gedanken.",
      tl: "Para sa Mas Dakilang Kaluwalhatian ng Diyos (AMDG): sa bawat isa sa ating mga gawa, salita, at kaisipan.",
      ml: "ദൈവത്തിന്റെ കൂടുതൽ മഹത്വത്തിനായി (AMDG): നമ്മുടെ എല്ലാ പ്രവൃത്തികളിലും വാക്കുകളിലും ചിന്തകളിലും.",
      id: "Demi Kemuliaan Allah yang Lebih Besar (AMDG): dalam setiap tindakan, perkataan, dan pikiran kita.",
      vi: "Để Thiên Chúa được vinh hiển hơn (AMDG): trong mọi hành động, lời nói và ý nghĩ của chúng ta.",
      ko: "하느님의 더 큰 영광을 위하여 (AMDG): 우리의 모든 행위와 말과 생각 안에서.",
      sw: "Kwa Utukufu Mkubwa wa Mungu (AMDG): katika kila tendo, neno na wazo letu.",
      hr: "Na Veću Slavu Božju (AMDG): u svakom našem djelu, riječi i misli.",
      ht: "Pou Pi Gwo Glwa Bondye (AMDG): nan chak aksyon, pawòl ak panse nou.",
    },
  },
};

interface FitTextResult {
  lines: string[];
  fontSize: number;
  lineHeight: number;
  totalHeight: number;
}

/**
 * Motor tipográfico dinámico y anti-desborde para Canvas 2D:
 * - Reduce automáticamente el tamaño de fuente si el texto supera el área disponible.
 * - Si una palabra individual supera el ancho máximo (e.g. palabras compuestas en Alemán),
 *   la divide de forma segura con guión.
 * - Aplica multiplicador de interlineado adaptado a idiomas con diacríticos superpuestos (vi, ml).
 */
function calculateResponsiveLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxHeight: number,
  initialFontSize: number,
  minFontSize: number,
  lineHeightMultiplier: number,
  fontStack: string,
  fontWeight: string,
  fontStyle: string,
  maxLines: number
): FitTextResult {
  const splitLongWord = (word: string, currentFontSize: number): string[] => {
    ctx.font = `${fontStyle} ${fontWeight} ${currentFontSize}px ${fontStack}`.trim();
    if (ctx.measureText(word).width <= maxWidth) {
      return [word];
    }
    const chunks: string[] = [];
    let currentChunk = "";
    for (const char of word) {
      if (ctx.measureText(currentChunk + char + "-").width > maxWidth && currentChunk.length > 0) {
        chunks.push(currentChunk + "-");
        currentChunk = char;
      } else {
        currentChunk += char;
      }
    }
    if (currentChunk) chunks.push(currentChunk);
    return chunks;
  };

  let bestFontSize = initialFontSize;
  let finalLines: string[] = [];
  let finalLineHeight = initialFontSize * lineHeightMultiplier;

  for (let fs = initialFontSize; fs >= minFontSize; fs -= 2) {
    ctx.font = `${fontStyle} ${fontWeight} ${fs}px ${fontStack}`.trim();
    const lh = fs * lineHeightMultiplier;

    const rawWords = text.replace(/\s+/g, " ").trim().split(" ");
    const words: string[] = [];
    for (const rw of rawWords) {
      const subChunks = splitLongWord(rw, fs);
      words.push(...subChunks);
    }

    const lines: string[] = [];
    let curLine = "";

    for (let i = 0; i < words.length; i++) {
      const test = curLine ? `${curLine} ${words[i]}` : words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        curLine = test;
      } else {
        if (curLine) lines.push(curLine);
        curLine = words[i];
      }
    }
    if (curLine) lines.push(curLine);

    const totalH = lines.length * lh;
    if (totalH <= maxHeight && lines.length <= maxLines) {
      bestFontSize = fs;
      finalLines = lines;
      finalLineHeight = lh;
      break;
    }

    bestFontSize = fs;
    finalLines = lines;
    finalLineHeight = lh;
  }

  if (finalLines.length > maxLines) {
    const truncated = finalLines.slice(0, maxLines);
    let last = truncated[maxLines - 1];
    ctx.font = `${fontStyle} ${fontWeight} ${bestFontSize}px ${fontStack}`.trim();
    while (ctx.measureText(last + "...").width > maxWidth && last.length > 0) {
      last = last.slice(0, -1).trim();
    }
    truncated[maxLines - 1] = last + "...";
    finalLines = truncated;
  }

  return {
    lines: finalLines,
    fontSize: bestFontSize,
    lineHeight: finalLineHeight,
    totalHeight: finalLines.length * finalLineHeight,
  };
}

function drawResponsiveText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  maxHeight: number,
  initialFontSize: number,
  minFontSize: number,
  lineHeightMultiplier: number,
  fontStack: string,
  fontWeight: string,
  fontStyle: string,
  fillStyle: string,
  maxLines = 8
): number {
  const result = calculateResponsiveLines(
    ctx,
    text,
    maxWidth,
    maxHeight,
    initialFontSize,
    minFontSize,
    lineHeightMultiplier,
    fontStack,
    fontWeight,
    fontStyle,
    maxLines
  );

  ctx.save();
  ctx.font = `${fontStyle} ${fontWeight} ${result.fontSize}px ${fontStack}`.trim();
  ctx.fillStyle = fillStyle;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let currentY = startY + result.lineHeight / 2;
  for (const line of result.lines) {
    ctx.fillText(line, centerX, currentY);
    currentY += result.lineHeight;
  }
  ctx.restore();

  return startY + result.totalHeight;
}

/**
 * Dibuja un encabezado litúrgico centrado garantizando que JAMÁS desborde el ancho máximo (maxWidth).
 * Escala dinámicamente el tamaño de fuente y, en caso extremo, divide en 2 líneas.
 */
function drawFittedHeader(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  maxWidth: number,
  initialFontSize: number,
  minFontSize: number,
  fontStack: string,
  letterSpacing: string,
  fillStyle: string
) {
  ctx.save();
  ctx.letterSpacing = letterSpacing;
  ctx.fillStyle = fillStyle;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let fontSize = initialFontSize;
  ctx.font = `bold ${fontSize}px ${fontStack}`;
  let measured = ctx.measureText(text).width;

  while (measured > maxWidth && fontSize > minFontSize) {
    fontSize -= 1;
    ctx.font = `bold ${fontSize}px ${fontStack}`;
    measured = ctx.measureText(text).width;
  }

  if (measured > maxWidth && text.includes(" • ")) {
    const parts = text.split(" • ");
    const line1 = parts[0];
    const line2 = parts.slice(1).join(" • ");
    ctx.fillText(line1, centerX, centerY - (fontSize * 0.7));
    ctx.fillText(line2, centerX, centerY + (fontSize * 0.7));
  } else {
    ctx.fillText(text, centerX, centerY);
  }
  ctx.restore();
}

function getDeviceLocalIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function DailyStatusModal({
  isOpen,
  onClose,
  locale,
  liturgy: initialLiturgy,
  candle: initialCandle,
  dict,
}: DailyStatusModalProps) {
  const [fetchedLiturgy, setFetchedLiturgy] = useState<DailyLiturgy | null>(null);
  const liturgy = fetchedLiturgy || initialLiturgy || null;
  const [candle, setCandle] = useState<DailyStatusModalProps["candle"]>(initialCandle || null);

  // Modos disponibles
  const initialMode: DailyStatusMode = initialCandle?.isLit ? "vigilia" : "evangelio";
  const [mode, setMode] = useState<DailyStatusMode>(initialMode);

  // Opciones editoriales específicas
  const [gospelDesign, setGospelDesign] = useState<GospelDesign>("monastico");
  const [selectedJaculatoria, setSelectedJaculatoria] =
    useState<JaculatoriaKey>("nihil_te_turbet");

  const [isGenerating, setIsGenerating] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Diccionario y textos litúrgicos
  const { dict: ctxDict } = useLocaleDict();
  const resolvedLocale: SupportedLocale = isSupportedLocale(locale) ? locale : "es";
  const d = dict?.Altar || ctxDict.Altar || {};
  const aDict = dict?.Accessibility || ctxDict.Accessibility || {};
  const canvasT = DAILY_STATUS_TEXTS[resolvedLocale] || DAILY_STATUS_TEXTS.es;
  const modalTitle = d.daily_status_title || "Estado del Día (9:16)";
  const modalSubtitle =
    d.daily_status_subtitle || "Historias y Estados para WhatsApp, Instagram y Redes Sociales";
  const labelGospel = d.daily_status_mode_gospel || "Evangelio del Día";
  const labelJaculatoria = d.mode_jaculatory || "Jaculatorias";
  const labelVigil = d.mode_vigil || "Mi Vigilia Activa";
  const labelDesignMonastic = d.design_monastic || "Clásico Monástico";
  const labelDesignModern = d.design_modern || "Juvenil Editorial / Luz";
  const labelCommunity = d.daily_status_mode_community || "Cadena de Oración";
  const labelDownload = d.daily_status_download || "Descargar para Estado (9:16)";
  const labelShare = d.daily_status_share || "Compartir en Redes";
  const labelCopied = d.daily_status_copied || "¡Imagen descargada y lista para compartir!";

  // Llamados a la acción del pie de conversión
  const ctaLine1 = d.daily_status_cta_line1 || "🕯️ ENCIENDE TU CIRIO Y ORA EL ROSARIO EN AUDIO";
  const ctaLine2 = d.daily_status_cta_line2 || "Gratis, sin cuentas y sin anuncios en:";

  // Cargar datos locales / fallback si no vinieron en props o desfasan con la fecha local del dispositivo
  useEffect(() => {
    if (!isOpen) return;

    const localIso = getDeviceLocalIsoDate();
    const tz =
      typeof Intl !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone || ""
        : "";

    // 1. Liturgia
    if (!liturgy || liturgy.date !== localIso) {
      const params = new URLSearchParams({ locale, date: localIso });
      if (tz) params.set("tz", tz);
      fetch(`/api/liturgy?${params.toString()}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data) setFetchedLiturgy(data);
        })
        .catch(() => {});
    }

    // 2. Cirio
    if (!candle && typeof window !== "undefined") {
      queueMicrotask(() => {
        try {
          const savedIntentions = localStorage.getItem("lumenpax_intentions");
          let activeIntention = "";
          let isLit = false;
          if (savedIntentions) {
            const parsed = JSON.parse(savedIntentions);
            const c = Array.isArray(parsed)
              ? parsed.find(
                  (item: {
                    type: string;
                    title?: string;
                    text?: string;
                    expiresAt?: string;
                    date?: string;
                  }) => item.type === "cirio"
                )
              : undefined;
            if (c) {
              activeIntention = c.text || c.title || "";
              if (c.expiresAt) {
                isLit = new Date() < new Date(c.expiresAt);
              } else if (c.date) {
                const exp = new Date(new Date(c.date).getTime() + 9 * 24 * 60 * 60 * 1000);
                isLit = new Date() < exp;
              }
            }
          }
          setCandle({
            isLit,
            intention: activeIntention,
          });
          if (isLit) {
            setMode("vigilia");
          }
        } catch {}
      });
    } else if (candle?.isLit) {
      queueMicrotask(() => {
        setMode("vigilia");
      });
    }
  }, [isOpen, liturgy, candle, locale]);

  useScrollLock(isOpen);

  // Manejo de tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Renderizador principal del Canvas (1080 x 2400 px, 9:16 vertical clásico editorial)
  const drawCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 1080;
    const height = 2400;
    canvas.width = width;
    canvas.height = height;

    if (typeof document !== "undefined" && "fonts" in document) {
      try {
        await document.fonts.ready;
      } catch {}
    }

    const colorHex = liturgy?.hex || "#10B981";
    const dateStr =
      liturgy?.formattedDate ||
      new Date().toLocaleDateString(locale, { dateStyle: "full" });
    const isSpecialScript = locale === "vi" || locale === "ml";
    const baseLineHeightMultiplier = isSpecialScript ? 1.52 : 1.42;

    // Normalizar modo: si vino "cirio" antiguo, tratarlo como "vigilia"
    const effectiveMode = mode === "cirio" ? "vigilia" : mode;

    // =========================================================================
    // CASO 1: EVANGELIO DEL DÍA (Doble opción de diseño: A - Monástico / B - Luz)
    // =========================================================================
    if (effectiveMode === "evangelio") {
      const rawSeason = liturgy?.seasonName || canvasT.ordinaryTime;
      const cleanSeason = rawSeason.replace(/\s*\([^)]*\)/g, "").trim().toUpperCase();

      const rawColor = liturgy?.colorName?.[locale] || liturgy?.colorName?.es || canvasT.greenColor;
      const cleanColor = rawColor.replace(/\s*\([^)]*\)/g, "").trim().toUpperCase();
      const seasonText = cleanSeason;
      const colorText = cleanColor;

      const quoteText =
        liturgy?.spiritualAdvice?.[locale] ||
        liturgy?.theologicalMeaning?.[locale] ||
        liturgy?.celebrationTitle ||
        canvasT.defaultGospelQuote;

      // -----------------------------------------------------------------------
      // DISEÑO A — CLÁSICO MONÁSTICO (#121214)
      // Fondo negro pizarra profundo, halo litúrgico sutil, marco en bronce #D4AF37
      // -----------------------------------------------------------------------
      if (gospelDesign === "monastico") {
        ctx.fillStyle = "#121214";
        ctx.fillRect(0, 0, width, height);

        // Viñeta oscura
        ctx.save();
        const vignette = ctx.createRadialGradient(
          width / 2,
          height / 2,
          400,
          width / 2,
          height / 2,
          1300
        );
        vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
        vignette.addColorStop(1, "rgba(0, 0, 0, 0.62)");
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();

        // Halo litúrgico sutil oficial
        ctx.save();
        const haloGrad = ctx.createRadialGradient(540, 430, 30, 540, 430, 680);
        haloGrad.addColorStop(0, `${colorHex}42`);
        haloGrad.addColorStop(0.55, `${colorHex}14`);
        haloGrad.addColorStop(1, "rgba(18, 18, 20, 0)");
        ctx.fillStyle = haloGrad;
        ctx.fillRect(48, 48, width - 96, 1100);
        ctx.restore();

        // Doble marco perimetral en bronce litúrgico (#D4AF37)
        ctx.save();
        ctx.strokeStyle = "#D4AF37";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(48, 48, width - 96, height - 96);

        ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(62, 62, width - 124, height - 124);

        // Cruces de esquina
        const drawCornerCross = (cx: number, cy: number) => {
          ctx.save();
          ctx.strokeStyle = "#D4AF37";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx - 10, cy);
          ctx.lineTo(cx + 10, cy);
          ctx.moveTo(cx, cy - 10);
          ctx.lineTo(cx, cy + 10);
          ctx.stroke();
          ctx.restore();
        };
        drawCornerCross(86, 86);
        drawCornerCross(width - 86, 86);
        drawCornerCross(86, height - 86);
        drawCornerCross(width - 86, height - 86);
        ctx.restore();

        // Cruz del altar en bronce
        ctx.save();
        ctx.strokeStyle = "#D4AF37";
        ctx.lineWidth = 2.5;
        ctx.lineCap = "square";
        ctx.beginPath();
        ctx.moveTo(540, 340);
        ctx.lineTo(540, 440);
        ctx.moveTo(502, 372);
        ctx.lineTo(578, 372);
        ctx.stroke();

        ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(540, 372, 20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Cabecera litúrgica con contención estricta al 72% del ancho (14% margen de seguridad por lado)
        drawFittedHeader(
          ctx,
          `${seasonText} • ${colorText}`,
          540,
          490,
          width * 0.72,
          22,
          15,
          MULTI_ALPHABET_SANS,
          "4px",
          "#D4AF37"
        );

        ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
        ctx.fillStyle = "#D4D4D8";
        ctx.fillText(dateStr, 540, 535);

        ctx.strokeStyle = "#D4AF37";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(380, 575);
        ctx.lineTo(700, 575);
        ctx.stroke();
        ctx.restore();

        // Título del Evangelio
        ctx.save();
        ctx.font = `bold 32px ${MULTI_ALPHABET_SANS}`;
        ctx.letterSpacing = "5px";
        ctx.fillStyle = "#D4AF37";
        ctx.textAlign = "center";
        ctx.fillText(canvasT.monasticWordHeader, 540, 730);
        ctx.restore();

        // Cita del Evangelio con escalado tipográfico multi-alfabeto dinámico
        const endQuoteY = drawResponsiveText(
          ctx,
          `«${quoteText}»`,
          540,
          810,
          840,
          560,
          50,
          26,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "italic",
          "#F4F4F5",
          7
        );

        // Memoria litúrgica si existe
        if (liturgy?.celebrationTitle) {
          ctx.save();
          ctx.font = `bold 28px ${MULTI_ALPHABET_SERIF}`;
          ctx.fillStyle = "#D4AF37";
          ctx.textAlign = "center";
          ctx.fillText(liturgy.celebrationTitle, 540, endQuoteY + 45);
          ctx.restore();
        }

        // Separador fino
        ctx.save();
        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(420, endQuoteY + 95);
        ctx.lineTo(660, endQuoteY + 95);
        ctx.stroke();
        ctx.restore();

        // Invitación espiritual
        drawResponsiveText(
          ctx,
          canvasT.monasticInvite,
          540,
          endQuoteY + 130,
          820,
          180,
          32,
          22,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "normal",
          "#D4D4D8",
          3
        );
      } else {
        // ---------------------------------------------------------------------
        // DISEÑO B — JUVENIL EDITORIAL / LUZ (#FDFBF7)
        // Cartel tipográfico contemporáneo de alto contraste sobre pergamino cálido
        // ---------------------------------------------------------------------
        ctx.fillStyle = "#FDFBF7";
        ctx.fillRect(0, 0, width, height);

        // Degradado radial sutil de papel cálido a los bordes
        ctx.save();
        const paperGrad = ctx.createRadialGradient(
          width / 2,
          height / 2,
          300,
          width / 2,
          height / 2,
          1250
        );
        paperGrad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
        paperGrad.addColorStop(1, "rgba(238, 230, 218, 0.7)");
        ctx.fillStyle = paperGrad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();

        // Marco editorial contemporáneo en grafito (#18181B) y acento litúrgico
        ctx.save();
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(48, 48, width - 96, height - 96);

        ctx.strokeStyle = `${colorHex}66`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(60, 60, width - 120, height - 120);

        // Acentos geométricos de esquina contemporáneos
        const drawModernCorner = (cx: number, cy: number) => {
          ctx.save();
          ctx.fillStyle = "#18181B";
          ctx.fillRect(cx - 5, cy - 5, 10, 10);
          ctx.restore();
        };
        drawModernCorner(76, 76);
        drawModernCorner(width - 76, 76);
        drawModernCorner(76, height - 76);
        drawModernCorner(width - 76, height - 76);
        ctx.restore();

        // Emblema sagrado minimalista en el color litúrgico oficial
        ctx.save();
        ctx.strokeStyle = colorHex;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(540, 350);
        ctx.lineTo(540, 436);
        ctx.moveTo(508, 380);
        ctx.lineTo(572, 380);
        ctx.stroke();

        ctx.fillStyle = colorHex;
        ctx.beginPath();
        ctx.arc(540, 380, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Badge litúrgico superior redondeado con contención estricta
        const badgeW = Math.min(760, width * 0.72);
        const badgeH = 46;
        const badgeX = 540 - badgeW / 2;
        const badgeY = 465;
        ctx.save();
        ctx.fillStyle = `${colorHex}18`;
        ctx.strokeStyle = `${colorHex}55`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 23);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawFittedHeader(
          ctx,
          `${canvasT.luzHeaderBadge} • ${seasonText}`,
          540,
          badgeY + badgeH / 2,
          badgeW - 48,
          20,
          14,
          MULTI_ALPHABET_SANS,
          "3px",
          colorHex
        );

        // Fecha litúrgica en grafito
        ctx.save();
        ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
        ctx.fillStyle = "#27272A";
        ctx.textAlign = "center";
        ctx.fillText(dateStr, 540, 550);

        // Regla fina con acento litúrgico
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(380, 585);
        ctx.lineTo(700, 585);
        ctx.stroke();

        ctx.fillStyle = colorHex;
        ctx.fillRect(534, 581, 12, 8);
        ctx.restore();

        // Gran titular de cartel editorial
        ctx.save();
        ctx.font = `bold 32px ${MULTI_ALPHABET_SANS}`;
        ctx.letterSpacing = "6px";
        ctx.fillStyle = "#18181B";
        ctx.textAlign = "center";
        ctx.fillText(canvasT.luzWordToday, 540, 710);
        ctx.restore();

        // Cita central del Evangelio: tipografía de alto impacto editorial
        const endQuoteY = drawResponsiveText(
          ctx,
          `“${quoteText}”`,
          540,
          790,
          840,
          580,
          52,
          28,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "600",
          "normal",
          "#18181B",
          7
        );

        // Barra de acento litúrgico
        ctx.save();
        ctx.fillStyle = colorHex;
        ctx.fillRect(540 - 45, endQuoteY + 35, 90, 4);
        ctx.restore();

        // Celebración litúrgica si existe
        if (liturgy?.celebrationTitle) {
          ctx.save();
          ctx.font = `bold 26px ${MULTI_ALPHABET_SANS}`;
          ctx.letterSpacing = "2px";
          ctx.fillStyle = colorHex;
          ctx.textAlign = "center";
          ctx.fillText(liturgy.celebrationTitle.toUpperCase(), 540, endQuoteY + 75);
          ctx.restore();
        }

        // Prompt para historias/estados
        drawResponsiveText(
          ctx,
          canvasT.luzInvite,
          540,
          endQuoteY + 115,
          820,
          160,
          30,
          22,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SANS,
          "normal",
          "normal",
          "#52525B",
          3
        );
      }
    }

    // =========================================================================
    // CASO 2: JACULATORIAS EN LATÍN + IDIOMA LOCAL
    // Frases breves con latín sagrado grande y traducción local dinámicamente escalada
    // =========================================================================
    if (effectiveMode === "jaculatoria") {
      const jac = JACULATORIAS[selectedJaculatoria] || JACULATORIAS.nihil_te_turbet;
      const localTranslation = jac.translations[locale] || jac.translations.es;
      const localeDisplayName = LOCALE_NAMES[locale as SupportedLocale] || locale.toUpperCase();

      // Fondo pizarra litúrgico profundo (#121214)
      ctx.fillStyle = "#121214";
      ctx.fillRect(0, 0, width, height);

      // Resplandor áureo central
      ctx.save();
      const goldGlow = ctx.createRadialGradient(540, 780, 40, 540, 780, 650);
      goldGlow.addColorStop(0, "rgba(212, 175, 55, 0.24)");
      goldGlow.addColorStop(1, "rgba(18, 18, 20, 0)");
      ctx.fillStyle = goldGlow;
      ctx.fillRect(48, 48, width - 96, 1200);
      ctx.restore();

      // Doble marco perimetral en bronce litúrgico
      ctx.save();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(48, 48, width - 96, height - 96);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
      ctx.lineWidth = 1;
      ctx.strokeRect(62, 62, width - 124, height - 124);
      ctx.restore();

      // Cruz / Emblema sacro superior
      ctx.save();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(540, 340);
      ctx.lineTo(540, 435);
      ctx.moveTo(505, 370);
      ctx.lineTo(575, 370);
      ctx.stroke();

      ctx.strokeStyle = "rgba(212, 175, 55, 0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(540, 370, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Cabecera de la Jaculatoria con contención estricta al 72% del ancho
      drawFittedHeader(
        ctx,
        canvasT.jacHeader,
        540,
        485,
        width * 0.72,
        22,
        15,
        MULTI_ALPHABET_SANS,
        "4px",
        "#D4AF37"
      );

      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(dateStr, 540, 530);

      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 570);
      ctx.lineTo(700, 570);
      ctx.stroke();
      ctx.restore();

      // Badge: Latín Litúrgico
      ctx.save();
      const badgeW = 320;
      const badgeH = 40;
      ctx.fillStyle = "rgba(212, 175, 55, 0.12)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(540 - badgeW / 2, 670, badgeW, badgeH, 20);
      ctx.fill();
      ctx.stroke();

      ctx.font = `bold 20px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "4px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("LATINUM LITURGICUM", 540, 670 + badgeH / 2);
      ctx.restore();

      // Frase en Latín litúrgico grande y solemne
      const endLatinY = drawResponsiveText(
        ctx,
        `«${jac.latinTitle.toUpperCase()}»`,
        540,
        750,
        860,
        240,
        64,
        36,
        1.35,
        MULTI_ALPHABET_SERIF,
        "bold",
        "normal",
        "#FFFFFF",
        3
      );

      // Autor / Cita canónica en latín
      ctx.save();
      ctx.font = `italic 28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText(`— ${jac.author} —`, 540, endLatinY + 35);
      ctx.restore();

      // Separador central ornamental
      ctx.save();
      ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(360, endLatinY + 80);
      ctx.lineTo(490, endLatinY + 80);
      ctx.moveTo(590, endLatinY + 80);
      ctx.lineTo(720, endLatinY + 80);
      ctx.stroke();

      ctx.font = `20px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✦", 540, endLatinY + 80);
      ctx.restore();

      // Badge: Idioma Local del Usuario
      ctx.save();
      const transBadgeW = 380;
      const transBadgeH = 38;
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(540 - transBadgeW / 2, endLatinY + 115, transBadgeW, transBadgeH, 19);
      ctx.fill();
      ctx.stroke();

      ctx.font = `bold 18px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "3px";
      ctx.fillStyle = "#E4E4E7";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`LENGUA: ${localeDisplayName.toUpperCase()}`, 540, endLatinY + 115 + transBadgeH / 2);
      ctx.restore();

      // Traducción en el idioma activo del usuario con escalado dinámico
      const endTransY = drawResponsiveText(
        ctx,
        `«${localTranslation}»`,
        540,
        endLatinY + 185,
        840,
        480,
        46,
        24,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "italic",
        "#F4F4F5",
        6
      );

      // Frase de meditación
      drawResponsiveText(
        ctx,
        canvasT.jacMeditate,
        540,
        endTransY + 45,
        820,
        140,
        30,
        22,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "normal",
        "#E4E4E7",
        3
      );
    }

    // =========================================================================
    // CASO 3: ESTADO «MI VIGILIA ACTIVA»
    // Tarjeta vertical 9:16 con el cirio encendido, la intención e invitando a orar en www.lumenpax.org
    // =========================================================================
    if (effectiveMode === "vigilia") {
      const isLit = candle?.isLit;
      const intention = candle?.intention;

      // Fondo pizarra (#121214)
      ctx.fillStyle = "#121214";
      ctx.fillRect(0, 0, width, height);

      // Cálido resplandor del cirio encendido
      ctx.save();
      const candleGlow = ctx.createRadialGradient(540, 560, 30, 540, 560, 680);
      candleGlow.addColorStop(0, "rgba(245, 158, 11, 0.32)");
      candleGlow.addColorStop(0.5, "rgba(212, 175, 55, 0.16)");
      candleGlow.addColorStop(1, "rgba(18, 18, 20, 0)");
      ctx.fillStyle = candleGlow;
      ctx.fillRect(48, 48, width - 96, 1200);
      ctx.restore();

      // Doble marco perimetral en bronce litúrgico
      ctx.save();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(48, 48, width - 96, height - 96);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
      ctx.lineWidth = 1;
      ctx.strokeRect(62, 62, width - 124, height - 124);
      ctx.restore();

      // Dibujo vectorial del Cirio Encendido de LumenPax
      ctx.save();
      const candleCenterX = 540;
      const flameCenterY = 380;

      // Halo exterior brillante de la llama
      const flameAura = ctx.createRadialGradient(
        candleCenterX,
        flameCenterY,
        4,
        candleCenterX,
        flameCenterY,
        55
      );
      flameAura.addColorStop(0, "rgba(253, 224, 71, 0.85)");
      flameAura.addColorStop(0.4, "rgba(245, 158, 11, 0.55)");
      flameAura.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = flameAura;
      ctx.beginPath();
      ctx.arc(candleCenterX, flameCenterY, 55, 0, Math.PI * 2);
      ctx.fill();

      // Núcleo de la llama (gota)
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.moveTo(candleCenterX, flameCenterY - 26);
      ctx.bezierCurveTo(
        candleCenterX + 16,
        flameCenterY - 6,
        candleCenterX + 16,
        flameCenterY + 16,
        candleCenterX,
        flameCenterY + 18
      );
      ctx.bezierCurveTo(
        candleCenterX - 16,
        flameCenterY + 16,
        candleCenterX - 16,
        flameCenterY - 6,
        candleCenterX,
        flameCenterY - 26
      );
      ctx.fill();

      // Corazón blanco/marfil de la llama
      ctx.fillStyle = "#FFFBEB";
      ctx.beginPath();
      ctx.moveTo(candleCenterX, flameCenterY - 14);
      ctx.bezierCurveTo(
        candleCenterX + 8,
        flameCenterY - 2,
        candleCenterX + 8,
        flameCenterY + 12,
        candleCenterX,
        flameCenterY + 14
      );
      ctx.bezierCurveTo(
        candleCenterX - 8,
        flameCenterY + 12,
        candleCenterX - 8,
        flameCenterY - 2,
        candleCenterX,
        flameCenterY - 14
      );
      ctx.fill();

      // Mecha del cirio
      ctx.strokeStyle = "#3F3F46";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(candleCenterX, flameCenterY + 16);
      ctx.lineTo(candleCenterX, flameCenterY + 26);
      ctx.stroke();

      // Cuerpo del cirio de cera marfil
      const candleW = 46;
      const candleH = 68;
      const candleX = candleCenterX - candleW / 2;
      const candleY = flameCenterY + 26;

      ctx.fillStyle = "#FAF7F2";
      ctx.fillRect(candleX, candleY, candleW, candleH);

      // Sombra lateral del cirio
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.fillRect(candleX + candleW - 10, candleY, 10, candleH);

      // Palmatoria / Soporte de bronce
      ctx.fillStyle = "#D4AF37";
      ctx.beginPath();
      ctx.ellipse(candleCenterX, candleY + candleH, 34, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cabecera litúrgica con contención estricta al 72% del ancho
      drawFittedHeader(
        ctx,
        canvasT.vigilHeader,
        540,
        535,
        width * 0.72,
        22,
        15,
        MULTI_ALPHABET_SANS,
        "4px",
        "#D4AF37"
      );

      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(dateStr, 540, 580);

      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 620);
      ctx.lineTo(700, 620);
      ctx.stroke();
      ctx.restore();

      // Sección de la Intención
      let nextY = 720;
      if (isLit && intention) {
        ctx.save();
        ctx.font = `bold 32px ${MULTI_ALPHABET_SANS}`;
        ctx.letterSpacing = "5px";
        ctx.fillStyle = "#D4AF37";
        ctx.textAlign = "center";
        ctx.fillText(canvasT.vigilForLabel, 540, nextY);
        ctx.restore();

        const endIntentionY = drawResponsiveText(
          ctx,
          `«${intention}»`,
          540,
          nextY + 70,
          840,
          480,
          52,
          26,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "italic",
          "#FFFFFF",
          6
        );

        ctx.save();
        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(420, endIntentionY + 40);
        ctx.lineTo(660, endIntentionY + 40);
        ctx.stroke();
        ctx.restore();

        drawResponsiveText(
          ctx,
          canvasT.vigilCandleInvite,
          540,
          endIntentionY + 80,
          820,
          160,
          32,
          22,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "normal",
          "#D4D4D8",
          3
        );
      } else {
        ctx.save();
        ctx.font = `bold 32px ${MULTI_ALPHABET_SANS}`;
        ctx.letterSpacing = "5px";
        ctx.fillStyle = "#D4AF37";
        ctx.textAlign = "center";
        ctx.fillText(canvasT.vigilHomeTitle, 540, nextY);
        ctx.restore();

        const endIntentionY = drawResponsiveText(
          ctx,
          canvasT.vigilHomeQuote,
          540,
          nextY + 70,
          840,
          480,
          48,
          26,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "italic",
          "#FFFFFF",
          6
        );

        ctx.save();
        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(420, endIntentionY + 40);
        ctx.lineTo(660, endIntentionY + 40);
        ctx.stroke();
        ctx.restore();

        drawResponsiveText(
          ctx,
          canvasT.vigilJoin,
          540,
          endIntentionY + 80,
          820,
          160,
          32,
          22,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "normal",
          "#D4D4D8",
          3
        );
      }

      // Tarjeta destacada invitando a orar en www.lumenpax.org
      ctx.save();
      const vigilBoxW = 840;
      const vigilBoxH = 175;
      const vigilBoxX = 540 - vigilBoxW / 2;
      const vigilBoxY = 1540;

      ctx.fillStyle = "rgba(212, 175, 55, 0.08)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.38)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(vigilBoxX, vigilBoxY, vigilBoxW, vigilBoxH, 20);
      ctx.fill();
      ctx.stroke();

      ctx.font = `bold 22px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "4px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText(canvasT.vigilAccompany, 540, vigilBoxY + 45);

      ctx.font = `bold 42px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "2px";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("www.lumenpax.org", 540, vigilBoxY + 100);

      ctx.font = `22px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(canvasT.vigilCardSub, 540, vigilBoxY + 145);
      ctx.restore();
    }

    // =========================================================================
    // CASO 4: CADENA DE ORACIÓN (Comunidad)
    // =========================================================================
    if (effectiveMode === "comunidad") {
      ctx.fillStyle = "#121214";
      ctx.fillRect(0, 0, width, height);

      // Resplandor azulado/oro
      ctx.save();
      const blueGlow = ctx.createRadialGradient(540, 480, 40, 540, 480, 650);
      blueGlow.addColorStop(0, "rgba(59, 130, 246, 0.22)");
      blueGlow.addColorStop(0.5, "rgba(212, 175, 55, 0.12)");
      blueGlow.addColorStop(1, "rgba(18, 18, 20, 0)");
      ctx.fillStyle = blueGlow;
      ctx.fillRect(48, 48, width - 96, 1100);
      ctx.restore();

      // Doble marco perimetral
      ctx.save();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(48, 48, width - 96, height - 96);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
      ctx.lineWidth = 1;
      ctx.strokeRect(62, 62, width - 124, height - 124);
      ctx.restore();

      // Cruz
      ctx.save();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(540, 340);
      ctx.lineTo(540, 435);
      ctx.moveTo(505, 370);
      ctx.lineTo(575, 370);
      ctx.stroke();
      ctx.restore();

      // Cabecera con contención estricta al 72% del ancho
      drawFittedHeader(
        ctx,
        canvasT.commHeader,
        540,
        490,
        width * 0.72,
        22,
        15,
        MULTI_ALPHABET_SANS,
        "4px",
        "#D4AF37"
      );

      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(dateStr, 540, 535);

      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 575);
      ctx.lineTo(700, 575);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.font = `bold 32px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "5px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText(canvasT.commBanner, 540, 730);
      ctx.restore();

      const endQuoteY = drawResponsiveText(
        ctx,
        canvasT.commQuote,
        540,
        820,
        840,
        460,
        50,
        26,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "italic",
        "#F4F4F5",
        5
      );

      ctx.save();
      ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(420, endQuoteY + 45);
      ctx.lineTo(660, endQuoteY + 45);
      ctx.stroke();
      ctx.restore();

      drawResponsiveText(
        ctx,
        canvasT.commBody,
        540,
        endQuoteY + 95,
        820,
        260,
        34,
        22,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "normal",
        "#D4D4D8",
        5
      );
    }

    // =========================================================================
    // PIE DE CONVERSIÓN ("PUENTE PARA NUEVOS CATÓLICOS")
    // Adaptado al diseño oscuro (Monástico / Jaculatorias / Vigilia / Comunidad)
    // o al diseño claro (Juvenil Editorial / Luz)
    // =========================================================================
    const cardX = 90;
    const cardY = 1860;
    const cardW = 900;
    const cardH = 340;
    const cardR = 28;

    if (effectiveMode === "evangelio" && gospelDesign === "luz") {
      // Tarjeta inferior clara para diseño Juvenil Editorial / Luz
      ctx.save();
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = `${colorHex}45`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(cardX + 8, cardY + 8, cardW - 16, cardH - 16, cardR - 4);
      ctx.stroke();

      // Línea 1 (en color litúrgico oficial)
      ctx.font = `bold 26px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "2px";
      ctx.fillStyle = colorHex;
      ctx.textAlign = "center";
      ctx.fillText(ctaLine1, 540, cardY + 75);

      // Separador fino
      ctx.strokeStyle = "rgba(24, 24, 27, 0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(320, cardY + 115);
      ctx.lineTo(760, cardY + 115);
      ctx.stroke();

      // Línea 2
      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#52525B";
      ctx.fillText(canvasT.footerLuz, 540, cardY + 165);

      // Línea 3: LUMENPAX.ORG
      ctx.font = `bold 56px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "8px";
      ctx.fillStyle = "#18181B";
      ctx.fillText("LUMENPAX.ORG", 540, cardY + 245);

      // Enlace www.lumenpax.org
      ctx.font = `bold 22px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "3px";
      ctx.fillStyle = colorHex;
      ctx.fillText("www.lumenpax.org", 540, cardY + 295);

      // Cierre al pie
      ctx.font = `bold 18px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "4px";
      ctx.fillStyle = "#71717A";
      ctx.fillText(canvasT.footerLuzEnd, 540, height - 110);
      ctx.restore();
    } else {
      // Tarjeta inferior oscura clásica (#18181B y bronce #D4AF37)
      ctx.save();
      ctx.fillStyle = "#18181B";
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
      ctx.fill();
      ctx.stroke();

      // Línea 1 en oro litúrgico
      ctx.font = `bold 26px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "2px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText(ctaLine1, 540, cardY + 75);

      // Separador fino interior
      ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(320, cardY + 115);
      ctx.lineTo(760, cardY + 115);
      ctx.stroke();

      // Línea 2
      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = "#F4F4F5";
      ctx.fillText(ctaLine2, 540, cardY + 165);

      // Línea 3: LUMENPAX.ORG
      ctx.font = `bold 56px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "8px";
      ctx.fillStyle = "#D4AF37";
      ctx.fillText("LUMENPAX.ORG", 540, cardY + 245);

      // Enlace web canónico
      ctx.font = `bold 22px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "3px";
      ctx.fillStyle = "rgba(212, 175, 55, 0.85)";
      ctx.fillText("www.lumenpax.org", 540, cardY + 295);

      // Leyenda de cierre al pie
      ctx.font = `bold 18px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "4px";
      ctx.fillStyle = "#71717A";
      ctx.fillText(canvasT.footerDarkEnd, 540, height - 110);
      ctx.restore();
    }
  }, [
    mode,
    gospelDesign,
    selectedJaculatoria,
    liturgy,
    candle,
    locale,
    ctaLine1,
    ctaLine2,
    canvasT,
  ]);

  // Redibujar al abrir o cambiar cualquier opción
  useEffect(() => {
    if (isOpen) {
      drawCanvas();
    }
  }, [isOpen, mode, gospelDesign, selectedJaculatoria, drawCanvas]);

  // Descarga del archivo PNG 9:16
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const dataUrl = canvas.toDataURL("image/png");
      const todayISO = liturgy?.date || getDeviceLocalIsoDate();
      const link = document.createElement("a");
      link.download = `lumenpax-estado-${mode}-${todayISO}.png`;
      link.href = dataUrl;
      link.click();

      setFeedback({ type: "success", text: labelCopied });
      setTimeout(() => setFeedback(null), 4000);
    } catch {
      setFeedback({ type: "error", text: canvasT.errorGen });
    }
  };

  // Compartir mediante Web Share API
  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    setFeedback(null);

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) throw new Error("Error generating image.");

      const todayISO = liturgy?.date || getDeviceLocalIsoDate();
      const file = new File([blob], `lumenpax-estado-${mode}-${todayISO}.png`, {
        type: "image/png",
      });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "LumenPax · Digital Altar",
          text: canvasT.shareText,
        });
        setFeedback({ type: "success", text: labelCopied });
      } else {
        handleDownload();
      }
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        handleDownload();
      }
    } finally {
      setIsGenerating(false);
      setTimeout(() => setFeedback(null), 4000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-status-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[94vh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#18181B] text-[#F4F4F5] border border-[#D4AF37]/45 shadow-2xl overflow-hidden transition-all"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: "0 25px 60px rgba(0,0,0,0.7), 0 0 35px rgba(212,175,55,0.22)",
        }}
      >
        {/* Barra superior en oro litúrgico */}
        <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

        {/* Encabezado del modal */}
        <div className="p-4 sm:p-5 pb-3 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Flame size={18} className="text-[#D4AF37]" />
            </div>
            <div>
              <h3
                id="daily-status-modal-title"
                className="font-serif text-lg sm:text-xl font-bold text-[#F4F4F5] leading-tight"
              >
                {modalTitle}
              </h3>
              <p className="text-xs text-[#E4E4E7]">{modalSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label={aDict.close_dialog || "Cerrar ventana"}
          >
            <X size={18} />
          </button>
        </div>

        {/* Selector principal de los 4 modos litúrgicos */}
        <div className="px-4 sm:px-5 pt-3 pb-1">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-black/45 border border-white/10">
            {/* Opción 1: Evangelio del Día */}
            <button
              type="button"
              onClick={() => setMode("evangelio")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "evangelio"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-200 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <BookOpen
                size={13}
                className={mode === "evangelio" ? "text-[#121214] shrink-0" : "text-[#D4AF37] shrink-0"}
              />
              <span className="break-words leading-tight text-center">{labelGospel}</span>
            </button>

            {/* Opción 2: Jaculatorias (Latín + Idioma Local) */}
            <button
              type="button"
              onClick={() => setMode("jaculatoria")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "jaculatoria"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-200 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <Quote
                size={13}
                className={mode === "jaculatoria" ? "text-[#121214] shrink-0" : "text-[#D4AF37] shrink-0"}
              />
              <span className="break-words leading-tight text-center">{labelJaculatoria}</span>
            </button>

            {/* Opción 3: Mi Vigilia Activa */}
            <button
              type="button"
              onClick={() => setMode("vigilia")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "vigilia" || mode === "cirio"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-200 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <Flame
                size={13}
                className={
                  mode === "vigilia" || mode === "cirio" ? "text-[#121214] shrink-0" : "text-[#D4AF37] shrink-0"
                }
              />
              <span className="break-words leading-tight text-center">{labelVigil}</span>
            </button>

            {/* Opción 4: Cadena de Oración */}
            <button
              type="button"
              onClick={() => setMode("comunidad")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "comunidad"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-200 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <Users
                size={13}
                className={mode === "comunidad" ? "text-[#121214] shrink-0" : "text-[#D4AF37] shrink-0"}
              />
              <span className="break-words leading-tight text-center">{labelCommunity}</span>
            </button>
          </div>
        </div>

        {/* Sub-selectores según el modo activo */}
        <div className="px-4 sm:px-5 py-1.5">
          {/* Sub-selector para Evangelio: Diseño A (Monástico) vs Diseño B (Luz) */}
          {mode === "evangelio" && (
            <div className="flex items-center justify-center gap-2 p-1 rounded-xl bg-black/30 border border-white/10">
              <button
                type="button"
                onClick={() => setGospelDesign("monastico")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  gospelDesign === "monastico"
                    ? "bg-[#121214] text-[#E5C158] border border-[#D4AF37]/60 shadow-sm"
                    : "text-[#E4E4E7] hover:text-white"
                }`}
              >
                <Moon size={12} className="text-[#D4AF37]" />
                <span>{labelDesignMonastic} (#121214)</span>
              </button>

              <button
                type="button"
                onClick={() => setGospelDesign("luz")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  gospelDesign === "luz"
                    ? "bg-[#FDFBF7] text-[#111113] font-bold border border-amber-300 shadow-sm"
                    : "text-[#E4E4E7] hover:text-white"
                }`}
              >
                <Sun size={12} className="text-amber-500" />
                <span>{labelDesignModern} (#FDFBF7)</span>
              </button>
            </div>
          )}

          {/* Sub-selector para Jaculatorias: 4 frases canónicas */}
          {mode === "jaculatoria" && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-black/30 border border-white/10">
              <button
                type="button"
                onClick={() => setSelectedJaculatoria("nihil_te_turbet")}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                  selectedJaculatoria === "nihil_te_turbet"
                    ? "bg-[#D4AF37]/25 text-[#E5C158] border border-[#D4AF37] font-bold"
                    : "text-[#E4E4E7] hover:text-white bg-white/5"
                }`}
              >
                «Nihil te turbet»
              </button>

              <button
                type="button"
                onClick={() => setSelectedJaculatoria("dominus_illuminatio")}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                  selectedJaculatoria === "dominus_illuminatio"
                    ? "bg-[#D4AF37]/25 text-[#E5C158] border border-[#D4AF37] font-bold"
                    : "text-[#E4E4E7] hover:text-white bg-white/5"
                }`}
              >
                «Dominus illuminatio»
              </button>

              <button
                type="button"
                onClick={() => setSelectedJaculatoria("verso_l_alto")}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                  selectedJaculatoria === "verso_l_alto"
                    ? "bg-[#D4AF37]/25 text-[#E5C158] border border-[#D4AF37] font-bold"
                    : "text-[#E4E4E7] hover:text-white bg-white/5"
                }`}
              >
                «Verso l'alto»
              </button>

              <button
                type="button"
                onClick={() => setSelectedJaculatoria("ad_maiorem_dei_gloriam")}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                  selectedJaculatoria === "ad_maiorem_dei_gloriam"
                    ? "bg-[#D4AF37]/25 text-[#E5C158] border border-[#D4AF37] font-bold"
                    : "text-[#E4E4E7] hover:text-white bg-white/5"
                }`}
              >
                «AMDG»
              </button>
            </div>
          )}

          {/* Sub-banner para Vigilia Activa: Estado del cirio del usuario */}
          {(mode === "vigilia" || mode === "cirio") && (
            <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">
              <div className="flex items-center gap-2 text-amber-200 min-w-0">
                <Flame size={14} className="text-amber-400 shrink-0" />
                <span className="break-words">
                  {candle?.isLit
                    ? candle?.intention
                      ? canvasT.bannerActiveCandleFor.replace("{intention}", candle.intention)
                      : canvasT.bannerActiveCandle
                    : canvasT.bannerUniversalVigil}
                </span>
              </div>
              <span className="text-xs text-amber-200 font-mono shrink-0 ml-2">
                www.lumenpax.org
              </span>
            </div>
          )}
        </div>

        {/* Previsualización en pantalla del Canvas (1080x2400) */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-2 flex flex-col items-center justify-center min-h-[280px]">
          <canvas
            ref={canvasRef}
            width={1080}
            height={2400}
            className="w-auto max-h-[44vh] sm:max-h-[48vh] max-w-[86%] aspect-[9/20] rounded-xl shadow-2xl border border-[#D4AF37]/35 bg-[#121214] mx-auto object-contain block transition-all"
          />
        </div>

        {/* Mensaje de feedback / confirmación */}
        {feedback && (
          <div
            className={`mx-4 sm:mx-6 my-1 p-2.5 rounded-xl text-xs flex items-center gap-2 ${
              feedback.type === "success"
                ? "bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37]"
                : "bg-red-500/15 border border-red-500/40 text-red-300"
            }`}
          >
            {feedback.type === "success" ? <Check size={14} /> : <AlertCircle size={14} />}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Botones inferiores de acción centrados */}
        <div className="p-4 sm:p-5 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-[#F4F4F5] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <Download size={16} className="text-[#D4AF37]" />
            <span>{labelDownload}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            disabled={isGenerating}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <Share2 size={16} />
            <span>{labelShare}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
