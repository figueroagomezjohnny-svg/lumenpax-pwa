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
import { safeGetItem } from "@/lib/safeStorage";
import {
  formatQuotedDevotionalText,
  normalizeDevotionalText,
  resolveDevotionalText,
} from "@/lib/devotionalTextResolver";
import { universalImageDownload } from "@/lib/universalImageDownload";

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

function stripEmoji(text?: string): string {
  if (!text) return "";
  return text
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function getEditorialAccent(hex: string): string {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return "#78530D";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  // Relative luminance check: ensure high contrast on #FDFBF7 parchment
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? "#78530D" : hex;
}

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
      la: "Nihil te turbet, nihil te terreat; omnia transeunt, Deus non mutatur. Patientia omnia vincit; qui Deum habet, nihil illi deest: solus Deus sufficit.",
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
      la: "Dominus illuminatio mea et salus mea: quem timebo? Dominus protector vitae meae: a quo trepidabo?",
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
      la: "Verso l'alto: vita christiana est constans ascensus ad Deum in caritate et spe.",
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
      la: "Omnia ad Maiorem Dei Gloriam (AMDG): in omnibus operibus, sermonibus et cogitationibus.",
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
  fillStyle: string,
  fontWeight = "bold"
) {
  ctx.save();
  ctx.letterSpacing = letterSpacing;
  ctx.fillStyle = fillStyle;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let fontSize = initialFontSize;
  ctx.font = `${fontWeight} ${fontSize}px ${fontStack}`.trim();
  let measured = ctx.measureText(text).width;

  while (measured > maxWidth && fontSize > minFontSize) {
    fontSize -= 1;
    ctx.font = `${fontWeight} ${fontSize}px ${fontStack}`.trim();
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

function drawMonasticBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  haloCenterY: number,
  haloColorStops: Array<[number, string]>,
  withCornerCrosses = false
) {
  ctx.fillStyle = "#121214";
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    340,
    width / 2,
    height / 2,
    1150
  );
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignette.addColorStop(1, "rgba(0, 0, 0, 0.62)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  const safeX = 108;
  const safeY = 250;
  const safeW = width - safeX * 2;
  const safeH = height - safeY * 2;

  ctx.save();
  const haloGrad = ctx.createRadialGradient(540, haloCenterY, 30, 540, haloCenterY, 620);
  for (const [offset, stopColor] of haloColorStops) {
    haloGrad.addColorStop(offset, stopColor);
  }
  ctx.fillStyle = haloGrad;
  ctx.fillRect(safeX, safeY, safeW, Math.min(1000, safeH));
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(safeX, safeY, safeW, safeH);

  ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(safeX + 12, safeY + 12, safeW - 24, safeH - 24);

  if (withCornerCrosses) {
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
    drawCornerCross(safeX + 34, safeY + 34);
    drawCornerCross(width - safeX - 34, safeY + 34);
    drawCornerCross(safeX + 34, height - safeY - 34);
    drawCornerCross(width - safeX - 34, height - safeY - 34);
  }
  ctx.restore();
}

function drawEditorialBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  accentColor: string,
  haloCenterY = 480
) {
  ctx.fillStyle = "#FDFBF7";
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  const paperGrad = ctx.createRadialGradient(
    width / 2,
    height / 2,
    260,
    width / 2,
    height / 2,
    1100
  );
  paperGrad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
  paperGrad.addColorStop(1, "rgba(238, 230, 218, 0.72)");
  ctx.fillStyle = paperGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  const safeX = 108;
  const safeY = 250;
  const safeW = width - safeX * 2;
  const safeH = height - safeY * 2;

  ctx.save();
  const softHalo = ctx.createRadialGradient(540, haloCenterY, 20, 540, haloCenterY, 560);
  softHalo.addColorStop(0, `${accentColor}16`);
  softHalo.addColorStop(0.55, "rgba(243, 239, 230, 0.35)");
  softHalo.addColorStop(1, "rgba(253, 251, 247, 0)");
  ctx.fillStyle = softHalo;
  ctx.fillRect(safeX, safeY, safeW, Math.min(960, safeH));
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "#1C1917";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(safeX, safeY, safeW, safeH);

  ctx.strokeStyle = "#D6CFC2";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(safeX + 12, safeY + 12, safeW - 24, safeH - 24);

  const drawModernCorner = (cx: number, cy: number) => {
    ctx.save();
    ctx.fillStyle = "#78530D";
    ctx.fillRect(cx - 5, cy - 5, 10, 10);
    ctx.restore();
  };
  drawModernCorner(safeX + 26, safeY + 26);
  drawModernCorner(width - safeX - 26, safeY + 26);
  drawModernCorner(safeX + 26, height - safeY - 26);
  drawModernCorner(width - safeX - 26, height - safeY - 26);
  ctx.restore();
}

function drawCrossEmblem(
  ctx: CanvasRenderingContext2D,
  strokeColor: string,
  withRing: boolean,
  ringColor?: string
) {
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "square";
  ctx.beginPath();
  ctx.moveTo(540, 340);
  ctx.lineTo(540, 438);
  ctx.moveTo(504, 372);
  ctx.lineTo(576, 372);
  ctx.stroke();

  if (withRing) {
    ctx.strokeStyle = ringColor || strokeColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(540, 372, 19, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawVotiveCandle(ctx: CanvasRenderingContext2D, isLight: boolean) {
  ctx.save();
  const candleCenterX = 540;
  const flameCenterY = 380;

  const flameAura = ctx.createRadialGradient(
    candleCenterX,
    flameCenterY,
    4,
    candleCenterX,
    flameCenterY,
    58
  );
  flameAura.addColorStop(0, isLight ? "rgba(245, 158, 11, 0.55)" : "rgba(253, 224, 71, 0.85)");
  flameAura.addColorStop(0.45, isLight ? "rgba(217, 119, 6, 0.25)" : "rgba(245, 158, 11, 0.55)");
  flameAura.addColorStop(1, "rgba(245, 158, 11, 0)");
  ctx.fillStyle = flameAura;
  ctx.beginPath();
  ctx.arc(candleCenterX, flameCenterY, 58, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = isLight ? "#D97706" : "#F59E0B";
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

  ctx.strokeStyle = "#3F3F46";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(candleCenterX, flameCenterY + 16);
  ctx.lineTo(candleCenterX, flameCenterY + 26);
  ctx.stroke();

  const candleW = 46;
  const candleH = 68;
  const candleX = candleCenterX - candleW / 2;
  const candleY = flameCenterY + 26;

  ctx.fillStyle = isLight ? "#EFE8DA" : "#FAF7F2";
  ctx.fillRect(candleX, candleY, candleW, candleH);
  if (isLight) {
    ctx.strokeStyle = "#D6CFC2";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(candleX, candleY, candleW, candleH);
  }

  ctx.fillStyle = isLight ? "rgba(120, 83, 13, 0.16)" : "rgba(0, 0, 0, 0.22)";
  ctx.fillRect(candleX + candleW - 10, candleY, 10, candleH);

  ctx.fillStyle = isLight ? "#78530D" : "#D4AF37";
  ctx.beginPath();
  ctx.ellipse(candleCenterX, candleY + candleH, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawConversionFooter(
  ctx: CanvasRenderingContext2D,
  height: number,
  isLight: boolean,
  ctaLine1: string,
  ctaLine2: string,
  footerEndText: string
) {
  const cardX = 148;
  const cardY = 1365;
  const cardW = 784;
  const cardH = 225;
  const cardR = 24;

  ctx.save();
  ctx.fillStyle = isLight ? "#F3EFE6" : "#18181B";
  ctx.strokeStyle = isLight ? "#1C1917" : "#D4AF37";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
  ctx.fill();
  ctx.stroke();

  if (isLight) {
    ctx.strokeStyle = "#D6CFC2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(cardX + 7, cardY + 7, cardW - 14, cardH - 14, cardR - 4);
    ctx.stroke();
  }
  ctx.restore();

  // Línea 1: Llamado a la acción (auto-ajustado para evitar desbordes)
  drawFittedHeader(
    ctx,
    ctaLine1,
    540,
    cardY + 46,
    cardW - 56,
    21,
    13,
    MULTI_ALPHABET_SANS,
    "2px",
    isLight ? "#78530D" : "#D4AF37",
    "bold"
  );

  // Separador fino interior
  ctx.save();
  ctx.strokeStyle = isLight ? "rgba(28, 25, 23, 0.16)" : "rgba(212, 175, 55, 0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(330, cardY + 76);
  ctx.lineTo(750, cardY + 76);
  ctx.stroke();
  ctx.restore();

  // Línea 2: Santuario Abierto sin cuentas ni anuncios en:
  drawFittedHeader(
    ctx,
    ctaLine2,
    540,
    cardY + 112,
    cardW - 56,
    22,
    14,
    MULTI_ALPHABET_SERIF,
    "0px",
    isLight ? "#1C1917" : "#F4F4F5",
    "normal"
  );

  // Línea 3: LUMENPAX.ORG
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold 44px ${MULTI_ALPHABET_SANS}`;
  ctx.letterSpacing = "7px";
  ctx.fillStyle = isLight ? "#1C1917" : "#D4AF37";
  ctx.fillText("LUMENPAX.ORG", 540, cardY + 164);

  ctx.font = `bold 19px ${MULTI_ALPHABET_SANS}`;
  ctx.letterSpacing = "3px";
  ctx.fillStyle = isLight ? "#78530D" : "rgba(212, 175, 55, 0.85)";
  ctx.fillText("www.lumenpax.org", 540, cardY + 202);

  // Leyenda de cierre al pie dentro de la zona segura (height - 250 = 1670)
  ctx.font = `bold 16px ${MULTI_ALPHABET_SANS}`;
  ctx.letterSpacing = "4px";
  ctx.fillStyle = isLight ? "#52525B" : "#71717A";
  ctx.fillText(footerEndText, 540, 1626);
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
  const resolvedLocale =
    locale in DAILY_STATUS_TEXTS ? locale : isSupportedLocale(locale) ? locale : "es";
  const d = dict?.Altar || ctxDict.Altar || {};
  const aDict = dict?.Accessibility || ctxDict.Accessibility || {};
  const canvasT = DAILY_STATUS_TEXTS[resolvedLocale] || DAILY_STATUS_TEXTS.es;
  const modalTitle = stripEmoji(d.daily_status_title) || canvasT.modalTitle;
  const modalSubtitle = stripEmoji(d.daily_status_subtitle) || canvasT.modalSubtitle;
  const labelGospel = stripEmoji(d.daily_status_mode_gospel) || canvasT.labelGospel;
  const labelJaculatoria = stripEmoji(d.mode_jaculatory) || canvasT.labelJaculatoria;
  const labelVigil = stripEmoji(d.mode_vigil) || canvasT.labelVigil;
  const labelDesignMonastic =
    stripEmoji(d.design_monastic).replace(/\s*\(#121214\)/gi, "").trim() ||
    canvasT.labelDesignMonastic;
  const labelDesignModern =
    stripEmoji(d.design_modern).replace(/\s*\(#FDFBF7\)/gi, "").trim() ||
    canvasT.labelDesignModern;
  const labelCommunity = stripEmoji(d.daily_status_mode_community) || canvasT.labelCommunity;
  const labelDownload = stripEmoji(d.daily_status_download) || canvasT.labelDownload;
  const labelShare = stripEmoji(d.daily_status_share) || canvasT.labelShare;
  const labelCopied = stripEmoji(d.daily_status_copied) || canvasT.labelCopied;

  // Llamados a la acción del pie de conversión (Santuario Abierto)
  const ctaLine1 = canvasT.ctaLine1;
  const ctaLine2 = canvasT.ctaLine2;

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
          const savedIntentions = safeGetItem("lumenpax_intentions");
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

  // Renderizador principal del Canvas (1080 x 1920 px, 9:16 exacto con Safe Zone anti-parallax)
  const drawCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 1080;
    const height = 1920;
    canvas.width = width;
    canvas.height = height;

    if (typeof document !== "undefined" && "fonts" in document) {
      try {
        await document.fonts.ready;
      } catch {}
    }

    const colorHex = liturgy?.hex || "#10B981";
    const lightAccent = getEditorialAccent(colorHex);
    const isLight = gospelDesign === "luz";
    const dateStr =
      liturgy?.formattedDate ||
      new Date().toLocaleDateString(locale === "la" ? "la" : locale, { dateStyle: "full" });
    const isSpecialScript = locale === "vi" || locale === "ml";
    const baseLineHeightMultiplier = isSpecialScript ? 1.52 : 1.42;

    // Normalizar modo: si vino "cirio" antiguo, tratarlo como "vigilia"
    const effectiveMode = mode === "cirio" ? "vigilia" : mode;

    // =========================================================================
    // CASO 1: PALABRA Y PAUSA / EVANGELIO DEL DÍA (Monástico / Juvenil Editorial)
    // =========================================================================
    if (effectiveMode === "evangelio") {
      const rawSeason = liturgy?.seasonName || canvasT.ordinaryTime;
      const cleanSeason = rawSeason.replace(/\s*\([^)]*\)/g, "").trim().toUpperCase();

      const rawColor = liturgy?.colorName?.[locale] || liturgy?.colorName?.es || canvasT.greenColor;
      const cleanColor = rawColor.replace(/\s*\([^)]*\)/g, "").trim().toUpperCase();
      const seasonText = cleanSeason;
      const colorText = cleanColor;

      const quoteText = resolveDevotionalText(
        [
          liturgy?.spiritualAdvice?.[locale],
          liturgy?.theologicalMeaning?.[locale],
          liturgy?.celebrationTitle,
        ],
        canvasT.defaultGospelQuote
      );

      if (!isLight) {
        drawMonasticBackdrop(
          ctx,
          width,
          height,
          430,
          [
            [0, `${colorHex}42`],
            [0.55, `${colorHex}14`],
            [1, "rgba(18, 18, 20, 0)"],
          ],
          true
        );

        drawCrossEmblem(ctx, "#D4AF37", true, "rgba(212, 175, 55, 0.45)");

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

        ctx.save();
        ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
        ctx.fillStyle = "#D4D4D8";
        ctx.textAlign = "center";
        ctx.fillText(dateStr, 540, 535);

        ctx.strokeStyle = "#D4AF37";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(380, 575);
        ctx.lineTo(700, 575);
        ctx.stroke();
        ctx.restore();

        drawFittedHeader(
          ctx,
          canvasT.monasticWordHeader,
          540,
          730,
          width * 0.82,
          32,
          18,
          MULTI_ALPHABET_SANS,
          "5px",
          "#D4AF37"
        );

        const endQuoteY = drawResponsiveText(
          ctx,
          formatQuotedDevotionalText(quoteText, "«", "»") || "",
          540,
          790,
          780,
          360,
          44,
          24,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "italic",
          "#F4F4F5",
          6
        );

        if (liturgy?.celebrationTitle) {
          ctx.save();
          ctx.font = `bold 26px ${MULTI_ALPHABET_SERIF}`;
          ctx.fillStyle = "#D4AF37";
          ctx.textAlign = "center";
          ctx.fillText(liturgy.celebrationTitle, 540, endQuoteY + 35);
          ctx.restore();
        }

        ctx.save();
        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(420, endQuoteY + 72);
        ctx.lineTo(660, endQuoteY + 72);
        ctx.stroke();
        ctx.restore();

        drawResponsiveText(
          ctx,
          canvasT.monasticInvite,
          540,
          endQuoteY + 102,
          760,
          120,
          28,
          20,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "normal",
          "normal",
          "#D4D4D8",
          2
        );
      } else {
        drawEditorialBackdrop(ctx, width, height, lightAccent, 430);

        ctx.save();
        ctx.strokeStyle = lightAccent;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(540, 350);
        ctx.lineTo(540, 436);
        ctx.moveTo(508, 380);
        ctx.lineTo(572, 380);
        ctx.stroke();

        ctx.fillStyle = lightAccent;
        ctx.beginPath();
        ctx.arc(540, 380, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const badgeW = Math.min(760, width * 0.72);
        const badgeH = 46;
        const badgeX = 540 - badgeW / 2;
        const badgeY = 465;
        ctx.save();
        ctx.fillStyle = "#F3EFE6";
        ctx.strokeStyle = "#D6CFC2";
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
          lightAccent
        );

        ctx.save();
        ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
        ctx.fillStyle = "#3F3F46";
        ctx.textAlign = "center";
        ctx.fillText(dateStr, 540, 550);

        ctx.strokeStyle = "#1C1917";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(380, 585);
        ctx.lineTo(700, 585);
        ctx.stroke();

        ctx.fillStyle = lightAccent;
        ctx.fillRect(534, 581, 12, 8);
        ctx.restore();

        drawFittedHeader(
          ctx,
          canvasT.luzWordToday,
          540,
          710,
          width * 0.82,
          32,
          18,
          MULTI_ALPHABET_SANS,
          "6px",
          "#1C1917"
        );

        const endQuoteY = drawResponsiveText(
          ctx,
          formatQuotedDevotionalText(quoteText, "“", "”") || "",
          540,
          775,
          780,
          360,
          46,
          25,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SERIF,
          "600",
          "normal",
          "#1C1917",
          6
        );

        ctx.save();
        ctx.fillStyle = lightAccent;
        ctx.fillRect(540 - 45, endQuoteY + 28, 90, 4);
        ctx.restore();

        if (liturgy?.celebrationTitle) {
          ctx.save();
          ctx.font = `bold 24px ${MULTI_ALPHABET_SANS}`;
          ctx.letterSpacing = "2px";
          ctx.fillStyle = lightAccent;
          ctx.textAlign = "center";
          ctx.fillText(liturgy.celebrationTitle.toUpperCase(), 540, endQuoteY + 62);
          ctx.restore();
        }

        drawResponsiveText(
          ctx,
          canvasT.luzInvite,
          540,
          endQuoteY + 95,
          760,
          120,
          28,
          20,
          baseLineHeightMultiplier,
          MULTI_ALPHABET_SANS,
          "normal",
          "normal",
          "#52525B",
          2
        );
      }
    }

    // =========================================================================
    // CASO 2: JACULATORIAS EN LATÍN + IDIOMA LOCAL
    // =========================================================================
    if (effectiveMode === "jaculatoria") {
      const jac = JACULATORIAS[selectedJaculatoria] || JACULATORIAS.nihil_te_turbet;
      const localTranslation = jac.translations[locale] || jac.translations.es;
      const localeDisplayName =
        locale === "la"
          ? "Latina"
          : LOCALE_NAMES[locale as SupportedLocale] || locale.toUpperCase();

      const accentColor = isLight ? "#78530D" : "#D4AF37";
      const mainTextColor = isLight ? "#1C1917" : "#FFFFFF";
      const bodyTextColor = isLight ? "#1C1917" : "#F4F4F5";
      const mutedTextColor = isLight ? "#3F3F46" : "#E4E4E7";

      if (!isLight) {
        drawMonasticBackdrop(ctx, width, height, 780, [
          [0, "rgba(212, 175, 55, 0.24)"],
          [1, "rgba(18, 18, 20, 0)"],
        ]);
      } else {
        drawEditorialBackdrop(ctx, width, height, "#78530D", 780);
      }

      drawCrossEmblem(
        ctx,
        accentColor,
        true,
        isLight ? "rgba(120, 83, 13, 0.35)" : "rgba(212, 175, 55, 0.5)"
      );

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
        accentColor
      );

      ctx.save();
      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = isLight ? "#3F3F46" : "#D4D4D8";
      ctx.textAlign = "center";
      ctx.fillText(dateStr, 540, 530);

      ctx.strokeStyle = isLight ? "#1C1917" : "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 570);
      ctx.lineTo(700, 570);
      ctx.stroke();
      ctx.restore();

      // Badge: Latín Litúrgico
      ctx.save();
      const badgeW = 340;
      const badgeH = 40;
      ctx.fillStyle = isLight ? "#F3EFE6" : "rgba(212, 175, 55, 0.12)";
      ctx.strokeStyle = isLight ? "#D6CFC2" : "rgba(212, 175, 55, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(540 - badgeW / 2, 670, badgeW, badgeH, 20);
      ctx.fill();
      ctx.stroke();

      ctx.font = `bold 20px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "4px";
      ctx.fillStyle = accentColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("LATINUM LITURGICUM", 540, 670 + badgeH / 2);
      ctx.restore();

      // Frase en Latín litúrgico grande y solemne
      const endLatinY = drawResponsiveText(
        ctx,
        formatQuotedDevotionalText(jac.latinTitle.toUpperCase(), "«", "»") || "",
        540,
        735,
        780,
        180,
        54,
        32,
        1.32,
        MULTI_ALPHABET_SERIF,
        "bold",
        "normal",
        mainTextColor,
        3
      );

      // Autor / Cita canónica en latín
      ctx.save();
      ctx.font = `italic 26px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = accentColor;
      ctx.textAlign = "center";
      ctx.fillText(`— ${jac.author} —`, 540, endLatinY + 28);
      ctx.restore();

      // Separador central ornamental
      ctx.save();
      ctx.strokeStyle = isLight ? "rgba(120, 83, 13, 0.35)" : "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(360, endLatinY + 62);
      ctx.lineTo(490, endLatinY + 62);
      ctx.moveTo(590, endLatinY + 62);
      ctx.lineTo(720, endLatinY + 62);
      ctx.stroke();

      ctx.font = `20px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = accentColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✦", 540, endLatinY + 62);
      ctx.restore();

      // Badge: Idioma Local del Usuario
      ctx.save();
      const transBadgeW = 400;
      const transBadgeH = 36;
      ctx.fillStyle = isLight ? "#F3EFE6" : "rgba(255, 255, 255, 0.06)";
      ctx.strokeStyle = isLight ? "#D6CFC2" : "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(540 - transBadgeW / 2, endLatinY + 90, transBadgeW, transBadgeH, 18);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      drawFittedHeader(
        ctx,
        `${canvasT.langPrefix}: ${localeDisplayName.toUpperCase()}`,
        540,
        endLatinY + 90 + transBadgeH / 2,
        transBadgeW - 36,
        17,
        13,
        MULTI_ALPHABET_SANS,
        "3px",
        mutedTextColor
      );

      // Traducción en el idioma activo del usuario con escalado dinámico
      const endTransY = drawResponsiveText(
        ctx,
        formatQuotedDevotionalText(localTranslation, "«", "»") || "",
        540,
        endLatinY + 150,
        780,
        210,
        38,
        22,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "italic",
        bodyTextColor,
        4
      );

      // Frase de meditación
      drawResponsiveText(
        ctx,
        canvasT.jacMeditate,
        540,
        endTransY + 30,
        760,
        95,
        26,
        19,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "normal",
        mutedTextColor,
        2
      );
    }

    // =========================================================================
    // CASO 3: ESTADO «MI VIGILIA ACTIVA»
    // =========================================================================
    if (effectiveMode === "vigilia") {
      const isLit = candle?.isLit;
      const intention = candle?.intention;
      const accentColor = isLight ? "#78530D" : "#D4AF37";
      const mainTextColor = isLight ? "#1C1917" : "#FFFFFF";
      const mutedTextColor = isLight ? "#3F3F46" : "#D4D4D8";

      if (!isLight) {
        drawMonasticBackdrop(ctx, width, height, 560, [
          [0, "rgba(245, 158, 11, 0.32)"],
          [0.5, "rgba(212, 175, 55, 0.16)"],
          [1, "rgba(18, 18, 20, 0)"],
        ]);
      } else {
        drawEditorialBackdrop(ctx, width, height, "#B45309", 560);
      }

      drawVotiveCandle(ctx, isLight);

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
        accentColor
      );

      ctx.save();
      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = mutedTextColor;
      ctx.textAlign = "center";
      ctx.fillText(dateStr, 540, 580);

      ctx.strokeStyle = isLight ? "#1C1917" : "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 620);
      ctx.lineTo(700, 620);
      ctx.stroke();
      ctx.restore();

      const nextY = 690;
      const cleanIntention = normalizeDevotionalText(intention);
      const headingLabel = isLit && cleanIntention ? canvasT.vigilForLabel : canvasT.vigilHomeTitle;
      const mainQuote =
        (isLit && cleanIntention ? formatQuotedDevotionalText(cleanIntention, "«", "»") : null) ||
        canvasT.vigilHomeQuote;
      const inviteLabel = isLit && cleanIntention ? canvasT.vigilCandleInvite : canvasT.vigilJoin;

      drawFittedHeader(
        ctx,
        headingLabel,
        540,
        nextY,
        width * 0.72,
        30,
        17,
        MULTI_ALPHABET_SANS,
        "5px",
        accentColor
      );

      const endIntentionY = drawResponsiveText(
        ctx,
        mainQuote,
        540,
        nextY + 60,
        780,
        280,
        isLit && intention ? 44 : 42,
        24,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "italic",
        mainTextColor,
        5
      );

      ctx.save();
      ctx.strokeStyle = isLight ? "rgba(120, 83, 13, 0.35)" : "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(420, endIntentionY + 32);
      ctx.lineTo(660, endIntentionY + 32);
      ctx.stroke();
      ctx.restore();

      drawResponsiveText(
        ctx,
        inviteLabel,
        540,
        endIntentionY + 64,
        760,
        115,
        28,
        20,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "normal",
        mutedTextColor,
        2
      );

      // Tarjeta destacada invitando a orar en www.lumenpax.org
      ctx.save();
      const vigilBoxW = 780;
      const vigilBoxH = 140;
      const vigilBoxX = 540 - vigilBoxW / 2;
      const vigilBoxY = 1200;

      ctx.fillStyle = isLight ? "#F3EFE6" : "rgba(212, 175, 55, 0.08)";
      ctx.strokeStyle = isLight ? "#D6CFC2" : "rgba(212, 175, 55, 0.38)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(vigilBoxX, vigilBoxY, vigilBoxW, vigilBoxH, 20);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      drawFittedHeader(
        ctx,
        canvasT.vigilAccompany,
        540,
        vigilBoxY + 36,
        vigilBoxW - 64,
        20,
        13,
        MULTI_ALPHABET_SANS,
        "4px",
        accentColor
      );

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `bold 36px ${MULTI_ALPHABET_SANS}`;
      ctx.letterSpacing = "2px";
      ctx.fillStyle = mainTextColor;
      ctx.fillText("www.lumenpax.org", 540, vigilBoxY + 80);

      ctx.font = `20px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = mutedTextColor;
      ctx.fillText(canvasT.vigilCardSub, 540, vigilBoxY + 116);
      ctx.restore();
    }

    // =========================================================================
    // CASO 4: CADENA DE ORACIÓN (Comunidad)
    // =========================================================================
    if (effectiveMode === "comunidad") {
      const accentColor = isLight ? "#78530D" : "#D4AF37";
      const mainTextColor = isLight ? "#1C1917" : "#F4F4F5";
      const mutedTextColor = isLight ? "#3F3F46" : "#D4D4D8";

      if (!isLight) {
        drawMonasticBackdrop(ctx, width, height, 480, [
          [0, "rgba(59, 130, 246, 0.22)"],
          [0.5, "rgba(212, 175, 55, 0.12)"],
          [1, "rgba(18, 18, 20, 0)"],
        ]);
      } else {
        drawEditorialBackdrop(ctx, width, height, "#78530D", 480);
      }

      drawCrossEmblem(ctx, accentColor, false);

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
        accentColor
      );

      ctx.save();
      ctx.font = `28px ${MULTI_ALPHABET_SERIF}`;
      ctx.fillStyle = mutedTextColor;
      ctx.textAlign = "center";
      ctx.fillText(dateStr, 540, 535);

      ctx.strokeStyle = isLight ? "#1C1917" : "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 575);
      ctx.lineTo(700, 575);
      ctx.stroke();
      ctx.restore();

      drawFittedHeader(
        ctx,
        canvasT.commBanner,
        540,
        730,
        width * 0.82,
        32,
        18,
        MULTI_ALPHABET_SANS,
        "5px",
        accentColor
      );

      const endQuoteY = drawResponsiveText(
        ctx,
        canvasT.commQuote,
        540,
        795,
        780,
        330,
        44,
        24,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "italic",
        mainTextColor,
        5
      );

      ctx.save();
      ctx.strokeStyle = isLight ? "rgba(120, 83, 13, 0.35)" : "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(420, endQuoteY + 35);
      ctx.lineTo(660, endQuoteY + 35);
      ctx.stroke();
      ctx.restore();

      drawResponsiveText(
        ctx,
        canvasT.commBody,
        540,
        endQuoteY + 75,
        760,
        190,
        30,
        20,
        baseLineHeightMultiplier,
        MULTI_ALPHABET_SERIF,
        "normal",
        "normal",
        mutedTextColor,
        4
      );
    }

    // =========================================================================
    // PIE DE CONVERSIÓN ("SANTUARIO ABIERTO") PARA LOS 4 MODOS
    // =========================================================================
    drawConversionFooter(
      ctx,
      height,
      isLight,
      ctaLine1,
      ctaLine2,
      isLight ? canvasT.footerLuzEnd : canvasT.footerDarkEnd
    );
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

  // URL canónica de respaldo OG con invalidación de caché v=3
  const getDailyOgUrl = useCallback(() => {
    const todayISO = liturgy?.date || getDeviceLocalIsoDate();
    const params = new URLSearchParams({
      locale: resolvedLocale,
      format: "estado",
      mode,
      design: gospelDesign,
      date: todayISO,
      download: "1",
      v: "3",
    });
    return `/api/og/descargable?${params.toString()}`;
  }, [liturgy?.date, resolvedLocale, mode, gospelDesign]);

  // Descarga del archivo PNG 9:16
  const handleDownload = async () => {
    if (isGenerating) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    setFeedback(null);

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      const todayISO = liturgy?.date || getDeviceLocalIsoDate();
      const filename = `lumenpax-estado-${mode}-${todayISO}.png`;

      const result = await universalImageDownload({
        blob: blob || undefined,
        url: getDailyOgUrl(),
        filename,
        title: "LumenPax · Digital Altar",
        text: canvasT.shareText,
        preferShareOnMobile: false,
        locale: resolvedLocale,
      });

      if (result.ok) {
        if (result.method !== "aborted") {
          setFeedback({ type: "success", text: labelCopied });
        }
      } else {
        setFeedback({ type: "error", text: canvasT.errorGen });
      }
    } catch {
      setFeedback({ type: "error", text: canvasT.errorGen });
    } finally {
      setIsGenerating(false);
      setTimeout(() => setFeedback(null), 4000);
    }
  };

  // Compartir mediante Web Share API / Universal Image Download
  const handleShare = async () => {
    if (isGenerating) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    setFeedback(null);

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      const todayISO = liturgy?.date || getDeviceLocalIsoDate();
      const filename = `lumenpax-estado-${mode}-${todayISO}.png`;

      const result = await universalImageDownload({
        blob: blob || undefined,
        url: getDailyOgUrl(),
        filename,
        title: "LumenPax · Digital Altar",
        text: canvasT.shareText,
        preferShareOnMobile: true,
        locale: resolvedLocale,
      });

      if (result.ok) {
        if (result.method !== "aborted") {
          setFeedback({ type: "success", text: labelCopied });
        }
      } else {
        setFeedback({ type: "error", text: canvasT.errorGen });
      }
    } catch {
      setFeedback({ type: "error", text: canvasT.errorGen });
    } finally {
      setIsGenerating(false);
      setTimeout(() => setFeedback(null), 4000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-status-modal-title"
    >
      <div
        className="relative w-full max-w-xl h-[92dvh] max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl overflow-hidden overscroll-contain transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra superior en oro litúrgico */}
        <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#78530D] dark:via-[#D4AF37] to-transparent opacity-90 shrink-0" />

        {/* Zona 1: Encabezado del modal (Header fijo) */}
        <div className="p-4 sm:p-5 pb-3 border-b border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/70 dark:bg-[#18181B] flex items-center justify-between gap-3 w-full shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/20 border border-[#78530D]/30 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Flame size={18} className="text-[#78530D] dark:text-[#D4AF37]" />
            </div>
            <div className="min-w-0">
              <h3
                id="daily-status-modal-title"
                className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] leading-tight lining-nums tabular-nums"
              >
                {modalTitle}
              </h3>
              <p className="text-xs text-[#4A463F] dark:text-[#D4D4D8]">{modalSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={stripEmoji(aDict.close_dialog) || "Cerrar ventana"}
          >
            <X size={18} />
          </button>
        </div>

        {/* Zona 2: Cuerpo desplazable con selectores, canvas compacto y feedback */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-5 py-3 space-y-3 min-h-0">
          {/* Selector principal de los 4 modos litúrgicos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700">
            {/* Opción 1: Palabra y Pausa (Evangelio) */}
            <button
              type="button"
              onClick={() => setMode("evangelio")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "evangelio"
                  ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <BookOpen
                size={13}
                className={
                  mode === "evangelio"
                    ? "text-[#111113] shrink-0"
                    : "text-[#78530D] dark:text-[#D4AF37] shrink-0"
                }
              />
              <span className="break-words leading-tight text-center">{labelGospel}</span>
            </button>

            {/* Opción 2: Jaculatorias (Latín + Idioma Local) */}
            <button
              type="button"
              onClick={() => setMode("jaculatoria")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "jaculatoria"
                  ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <Quote
                size={13}
                className={
                  mode === "jaculatoria"
                    ? "text-[#111113] shrink-0"
                    : "text-[#78530D] dark:text-[#D4AF37] shrink-0"
                }
              />
              <span className="break-words leading-tight text-center">{labelJaculatoria}</span>
            </button>

            {/* Opción 3: Mi Vigilia Activa */}
            <button
              type="button"
              onClick={() => setMode("vigilia")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-1.5 cursor-pointer ${
                mode === "vigilia" || mode === "cirio"
                  ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <Flame
                size={13}
                className={
                  mode === "vigilia" || mode === "cirio"
                    ? "text-[#111113] shrink-0"
                    : "text-[#78530D] dark:text-[#D4AF37] shrink-0"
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
                  ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <Users
                size={13}
                className={
                  mode === "comunidad"
                    ? "text-[#111113] shrink-0"
                    : "text-[#78530D] dark:text-[#D4AF37] shrink-0"
                }
              />
              <span className="break-words leading-tight text-center">{labelCommunity}</span>
            </button>
          </div>

          {/* Sub-selectores: Estilo Editorial (siempre activo para los 4 modos) + opciones de modo */}
          <div className="space-y-1.5">
            {/* Selector de Estilo: Clásico Monástico vs Juvenil Editorial */}
            <div className="flex items-center justify-center gap-2 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700">
              <button
                type="button"
                onClick={() => setGospelDesign("monastico")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  gospelDesign === "monastico"
                    ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                    : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
                }`}
              >
                <Moon size={13} className={gospelDesign === "monastico" ? "text-[#111113]" : "text-[#78530D] dark:text-[#D4AF37]"} />
                <span>{labelDesignMonastic}</span>
              </button>

              <button
                type="button"
                onClick={() => setGospelDesign("luz")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  gospelDesign === "luz"
                    ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                    : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
                }`}
              >
                <Sun size={13} className={gospelDesign === "luz" ? "text-[#111113]" : "text-[#78530D] dark:text-amber-400"} />
                <span>{labelDesignModern}</span>
              </button>
            </div>

            {/* Sub-selector para Jaculatorias: 4 frases canónicas */}
            {mode === "jaculatoria" && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700">
                <button
                  type="button"
                  onClick={() => setSelectedJaculatoria("nihil_te_turbet")}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                    selectedJaculatoria === "nihil_te_turbet"
                      ? "bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158] border border-[#78530D] dark:border-[#D4AF37] font-bold"
                      : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white bg-[#FDFBF7] dark:bg-[#18181B]"
                  }`}
                >
                  «Nihil te turbet»
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedJaculatoria("dominus_illuminatio")}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                    selectedJaculatoria === "dominus_illuminatio"
                      ? "bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158] border border-[#78530D] dark:border-[#D4AF37] font-bold"
                      : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white bg-[#FDFBF7] dark:bg-[#18181B]"
                  }`}
                >
                  «Dominus illuminatio»
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedJaculatoria("verso_l_alto")}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                    selectedJaculatoria === "verso_l_alto"
                      ? "bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158] border border-[#78530D] dark:border-[#D4AF37] font-bold"
                      : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white bg-[#FDFBF7] dark:bg-[#18181B]"
                  }`}
                >
                  «Verso l&apos;alto»
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedJaculatoria("ad_maiorem_dei_gloriam")}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium tracking-wide transition-all inline-flex items-center justify-center text-center break-words cursor-pointer ${
                    selectedJaculatoria === "ad_maiorem_dei_gloriam"
                      ? "bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158] border border-[#78530D] dark:border-[#D4AF37] font-bold"
                      : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white bg-[#FDFBF7] dark:bg-[#18181B]"
                  }`}
                >
                  «AMDG»
                </button>
              </div>
            )}

            {/* Sub-banner para Vigilia Activa: Estado del cirio del usuario */}
            {(mode === "vigilia" || mode === "cirio") && (
              <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-xs">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] min-w-0">
                  <Flame size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span className="break-words">
                    {candle?.isLit
                      ? candle?.intention
                        ? canvasT.bannerActiveCandleFor.replace("{intention}", candle.intention)
                        : canvasT.bannerActiveCandle
                      : canvasT.bannerUniversalVigil}
                  </span>
                </div>
                <span className="text-xs text-[#78530D] dark:text-[#E5C158] font-mono shrink-0 ml-2">
                  www.lumenpax.org
                </span>
              </div>
            )}
          </div>

          {/* Previsualización compacta en pantalla del Estado del Día */}
          <div className="flex flex-col items-center justify-center py-1">
            <canvas
              ref={canvasRef}
              width={1080}
              height={1920}
              className={`max-h-[34dvh] sm:max-h-[42dvh] w-auto aspect-[9/16] object-contain mx-auto rounded-xl border border-[#D4AF37]/40 shadow-xl my-auto block transition-all ${
                gospelDesign === "luz" ? "bg-[#FDFBF7]" : "bg-[#121214]"
              }`}
            />
          </div>

          {/* Mensaje de feedback / confirmación */}
          {feedback && (
            <div
              className={`p-2.5 rounded-xl text-xs flex items-center gap-2 shrink-0 ${
                feedback.type === "success"
                  ? "bg-[#F3EFE6] dark:bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
                  : "bg-red-50 dark:bg-red-500/15 border border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-300"
              }`}
            >
              {feedback.type === "success" ? <Check size={14} /> : <AlertCircle size={14} />}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>

        {/* Zona 3: Footer fijo siempre visible con safe-area */}
        <div className="p-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#D4AF37]/30 bg-[#FDFBF7] dark:bg-[#18181B] flex flex-row items-center justify-center gap-2.5 shrink-0 sticky bottom-0 z-10">
          <button
            type="button"
            onClick={handleDownload}
            disabled={isGenerating}
            className="flex-1 py-3 px-4 min-h-[48px] rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#121214] font-semibold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-sm lining-nums tabular-nums"
          >
            <Download size={16} className="shrink-0" />
            <span>{labelDownload}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            disabled={isGenerating}
            className="flex-1 py-3 px-4 min-h-[48px] rounded-xl bg-transparent hover:bg-[#D4AF37]/15 text-[#111113] dark:text-[#F4F4F5] border border-[#D4AF37]/60 font-semibold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-sm lining-nums tabular-nums"
          >
            <Share2 size={16} className="shrink-0" />
            <span>{labelShare}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
