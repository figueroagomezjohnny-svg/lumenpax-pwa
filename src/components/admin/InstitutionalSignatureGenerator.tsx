"use client";

import React, { useState, useMemo } from "react";
import { 
  Mail, 
  Copy, 
  Check, 
  Flame, 
  ExternalLink, 
  Sparkles,
  Church,
  Globe
} from "lucide-react";
import { SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, type SupportedLocale } from "@/i18n";

interface SignatureTexts {
  title: string;
  subtitle: string;
  sanctuaryTagline: string;
  vigilBadge: string;
  lightCandleLink: string;
  parishKitLink: string;
  embedWidgetLink: string;
  contactSecretariat: string;
}

const SIGNATURE_I18N: Record<SupportedLocale, SignatureTexts> = {
  es: {
    title: "Secretaría General y Relaciones Eclesiales",
    subtitle: "Santuario y Altar Litúrgico Católico Digital",
    sanctuaryTagline: "100% Libre de Anuncios · Ventana Fundacional Gratuita · Zero-Knowledge",
    vigilBadge: "🕯️ Sello de Vigilia en Vivo: Oración Universal en Comunión Continua",
    lightCandleLink: "Encender un Cirio Litúrgico de 7 Días",
    parishKitLink: "Kit Parroquial y Cartelera QR Imprimible",
    embedWidgetLink: "Widget Litúrgico 'Altar del Día' para su Web",
    contactSecretariat: "Correspondencia Oficial:",
  },
  en: {
    title: "General Secretariat & Ecclesial Relations",
    subtitle: "Digital Liturgical Catholic Sanctuary & Altar",
    sanctuaryTagline: "100% Ad-Free · Free Foundational Access · Zero-Knowledge",
    vigilBadge: "🕯️ Live Vigil Seal: Universal Prayer in Continuous Communion",
    lightCandleLink: "Light a 7-Day Liturgical Candle",
    parishKitLink: "Parish Kit & Printable QR Noticeboard Poster",
    embedWidgetLink: "Free 'Altar of the Day' Embeddable Widget",
    contactSecretariat: "Official Correspondence:",
  },
  pt: {
    title: "Secretaria Geral e Relações Eclesiais",
    subtitle: "Santuário e Altar Litúrgico Católico Digital",
    sanctuaryTagline: "100% Sem Anúncios · Acesso Fundacional Gratuito · Zero-Knowledge",
    vigilBadge: "🕯️ Selo de Vigília ao Vivo: Oração Universal em Comunhão Contínua",
    lightCandleLink: "Acender uma Vela Litúrgica de 7 Dias",
    parishKitLink: "Kit Paroquial e Cartaz QR Imprimível",
    embedWidgetLink: "Widget Litúrgico para o seu Site",
    contactSecretariat: "Correspondência Oficial:",
  },
  it: {
    title: "Segreteria Generale e Relazioni Ecclesiali",
    subtitle: "Santuario e Altare Liturgico Cattolico Digitale",
    sanctuaryTagline: "100% Senza Pubblicità · Accesso Gratuito · Zero-Knowledge",
    vigilBadge: "🕯️ Sigillo di Veglia dal Vivo: Preghiera Universale in Continua Comunione",
    lightCandleLink: "Accendere un Cero Liturgico di 7 Giorni",
    parishKitLink: "Kit Parrocchiale e Locandina QR Stampabile",
    embedWidgetLink: "Widget Liturgico per il Vostro Sito Web",
    contactSecretariat: "Corrispondenza Ufficiale:",
  },
  fr: {
    title: "Secrétariat Général et Relations Ecclésiales",
    subtitle: "Sanctuaire et Autel Liturgique Catholique Numérique",
    sanctuaryTagline: "100% Sans Pub · Accès Fondateur Gratuit · Zero-Knowledge",
    vigilBadge: "🕯️ Sceau de Veillée en Direct : Prière Universelle en Communion Continue",
    lightCandleLink: "Allumer un Cierge Liturgique de 7 Jours",
    parishKitLink: "Kit Paroissial et Affiche QR Imprimable",
    embedWidgetLink: "Widget Liturgique pour votre Site Internet",
    contactSecretariat: "Correspondance Officielle :",
  },
  pl: {
    title: "Sekretariat Generalny i Relacje Kościelne",
    subtitle: "Cyfrowe Sanktuarium i Katolicki Ołtarz Liturgiczny",
    sanctuaryTagline: "100% Bez Reklam · Bezpłatny Dostęp · Zero-Knowledge",
    vigilBadge: "🕯️ Pieczęć Modlitewnego Czuwania: Nieustanna Wspólnota Modlitwy",
    lightCandleLink: "Zapal 7-Dniową Świecę Liturgiczną",
    parishKitLink: "Zestaw Parafialny i Plakat z Kodem QR",
    embedWidgetLink: "Darmowy Widżet Liturgiczny na Waszą Stronę",
    contactSecretariat: "Oficjalna Korespondencja:",
  },
  de: {
    title: "Generalsekretariat & Kirchliche Beziehungen",
    subtitle: "Digitales Heiligtum & Katholischer Liturgischer Altar",
    sanctuaryTagline: "100% Werbefrei · Kostenfreier Zugang · Zero-Knowledge",
    vigilBadge: "🕯️ Siegel der Lebendigen Wache: Universales Gebet in ständiger Gemeinschaft",
    lightCandleLink: "Eine liturgische 7-Tage-Kerze entzünden",
    parishKitLink: "Pfarr-Kit & Druckbarer QR-Aushang",
    embedWidgetLink: "Liturgisches Web-Widget für Ihre Seite",
    contactSecretariat: "Offizielle Korrespondenz:",
  },
  tl: {
    title: "Pangkalahatang Sekretaryat at Ugnayang Pansimbahan",
    subtitle: "Digital na Dambana at Katolikong Liturhikong Altar",
    sanctuaryTagline: "100% Walang Ads · Libreng Pag-access · Zero-Knowledge",
    vigilBadge: "🕯️ Selyo ng Buhay na Lamay: Panalangin sa Patuloy na Pakikiisa",
    lightCandleLink: "Magsindi ng 7-Araw na Kandilang Liturhiko",
    parishKitLink: "Kit ng Parokya at Maiimprintang Poster na may QR",
    embedWidgetLink: "Widget ng Altar para sa inyong Website",
    contactSecretariat: "Opisyal na Liham:",
  },
  ml: {
    title: "ജനറൽ സെക്രട്ടറിയേറ്റ് & സഭാ ബന്ധങ്ങൾ",
    subtitle: "ഡിജിറ്റൽ ആരാധനാക്രമ ബലിപീഠം",
    sanctuaryTagline: "100% പരസ്യരഹിതം · സൗജന്യ പ്രവേശനം · Zero-Knowledge",
    vigilBadge: "🕯️ ലൈവ് വിജിൽ മുദ്ര: നിരന്തരമായ പ്രാർത്ഥനാ കൂട്ടായ്മ",
    lightCandleLink: "7 ദിവസത്തെ തിരി തെളിയിക്കുക",
    parishKitLink: "ഇടവക കിറ്റും ക്യുആർ പോസ്റ്ററും",
    embedWidgetLink: "വെബ്സൈറ്റിനായുള്ള ലിറ്റർജിക്കൽ വിഡ്ജറ്റ്",
    contactSecretariat: "ഔദ്യോഗിക ആശയവിനിമയം:",
  },
  id: {
    title: "Sekretariat Jenderal & Hubungan Gerejawi",
    subtitle: "Santuari & Altar Liturgis Katolik Digital",
    sanctuaryTagline: "100% Bebas Iklan · Akses Gratis · Zero-Knowledge",
    vigilBadge: "🕯️ Segel Vigili Doa: Persekutuan Doa Berkelanjutan",
    lightCandleLink: "Nyalakan Lilin Liturgis 7 Hari",
    parishKitLink: "Kit Paroki & Poster QR Siap Cetak",
    embedWidgetLink: "Widget Altar untuk Situs Web Anda",
    contactSecretariat: "Korespondensi Resmi:",
  },
  vi: {
    title: "Ban Thư Ký Tổng Hợp & Quan Hệ Giáo Hội",
    subtitle: "Nơi Thánh & Bàn Thờ Phụng Vụ Công Giáo Kỹ Thuật Số",
    sanctuaryTagline: "100% Không Quảng Cáo · Truy Cập Miễn Phí · Zero-Knowledge",
    vigilBadge: "🕯️ Dấu Ấn Canh Thức Sống Động: Hiệp Thông Cầu Nguyện Liên Lỉ",
    lightCandleLink: "Thắp Ngọn Nến Phụng Vụ 7 Ngày",
    parishKitLink: "Bộ Mục Vụ Giáo Xứ & Áp Phích Mã QR",
    embedWidgetLink: "Tiện Ích Nhúng Bàn Thờ Cho Trang Web",
    contactSecretariat: "Liên Hệ Chính Thức:",
  },
  ko: {
    title: "총 사무국 및 교회 협력실",
    subtitle: "디지털 전례 가톨릭 제대 및 성소",
    sanctuaryTagline: "100% 무광고 · 전면 무료 개방 · Zero-Knowledge",
    vigilBadge: "🕯️ 실시간 철야 기도의 인장: 보편 교회의 끊임없는 기도 일치",
    lightCandleLink: "7일 전례 기도 초 밝히기",
    parishKitLink: "본당 키트 및 인쇄용 QR 포스터",
    embedWidgetLink: "홈페이지용 전례 제대 위젯",
    contactSecretariat: "공식 서신처:",
  },
  sw: {
    title: "Sekretarieti Kuu na Uhusiano wa Kikanisa",
    subtitle: "Madhabahu ya Liturujia ya Kikatoliki ya Kidijitali",
    sanctuaryTagline: "100% Bila Matangazo · Bure Kabisa · Zero-Knowledge",
    vigilBadge: "🕯️ Muhuri wa Kukesha Moja kwa Moja: Sala Endelevu ya Umoja",
    lightCandleLink: "Washa Mshumaa wa Siku 7 wa Kiliturujia",
    parishKitLink: "Kit cha Parokia na Bango la QR",
    embedWidgetLink: "Widget ya Madhabahu kwa Tovuti Yenu",
    contactSecretariat: "Mawasiliano Rasmi:",
  },
  hr: {
    title: "Glavno Tajništvo i Crkveni Odnosi",
    subtitle: "Digitalno Svetište i Katolički Liturgijski Oltar",
    sanctuaryTagline: "100% Bez Reklama · Besplatan Pristup · Zero-Knowledge",
    vigilBadge: "🕯️ Pečat Molitvenog Bdijenja: Neprekidno Zajedništvo Molitve",
    lightCandleLink: "Upalite 7-dnevnu Liturgijsku Svijeću",
    parishKitLink: "Župni Paket i Tiskani QR Plakat",
    embedWidgetLink: "Liturgijski Widget za Vašu Web Stranicu",
    contactSecretariat: "Službena Korespondencija:",
  },
  ht: {
    title: "Sekretarya Jeneral ak Relasyon Eklezyal",
    subtitle: "Sanktè ak Lotèl Litijik Katolik Dijital",
    sanctuaryTagline: "100% San Piblisite · Aksè Gratis · Zero-Knowledge",
    vigilBadge: "🕯️ Sele Veye Lapriyè an Dirèk: Lapriyè san Sispann nan Inite",
    lightCandleLink: "Limen yon Bouji Litijik 7 Jou",
    parishKitLink: "Kit Pawas ak Afich QR pou Enprime",
    embedWidgetLink: "Widget Lotèl pou Sit Entènèt Ou",
    contactSecretariat: "Korespondans Ofisyèl:",
  },
};

export default function InstitutionalSignatureGenerator() {
  const [selectedLang, setSelectedLang] = useState<SupportedLocale>("es");
  const [senderTitle, setSenderTitle] = useState("");
  const [senderEmail, setSenderEmail] = useState("alianzas@lumenpax.org");
  const [copied, setCopied] = useState(false);

  const t = SIGNATURE_I18N[selectedLang] || SIGNATURE_I18N.es;
  const currentTitle = senderTitle.trim() || t.title;

  const rawHtmlSignature = useMemo(() => {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1.4; color: #27272A; max-width: 540px; border-top: 2px solid #D4AF37; padding-top: 12px; margin-top: 14px;">
  <tr>
    <td valign="top" style="padding-right: 14px; text-align: center; width: 44px;">
      <div style="background-color: #121214; border: 1px solid #D4AF37; border-radius: 10px; width: 42px; height: 42px; line-height: 42px; text-align: center; color: #D4AF37; font-size: 20px;">
        🕯️
      </div>
    </td>
    <td valign="top">
      <div style="font-family: Georgia, serif; font-size: 16px; font-weight: bold; color: #121214; line-height: 1.2;">
        ${currentTitle}
      </div>
      <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #78540B; font-weight: bold; margin-top: 2px;">
        LumenPax · ${t.subtitle}
      </div>
      <div style="font-size: 11px; color: #71717A; margin-top: 2px;">
        ${t.sanctuaryTagline}
      </div>
      
      <div style="margin: 8px 0; padding: 6px 10px; background-color: #FAF5E8; border: 1px solid #E5C158; border-radius: 8px; font-size: 11px; color: #78540B; font-weight: 500;">
        ${t.vigilBadge}
      </div>

      <div style="font-size: 11px; color: #52525B; line-height: 1.6;">
        <span style="color: #71717A;">${t.contactSecretariat}</span> <a href="mailto:${senderEmail}" style="color: #78540B; text-decoration: underline; font-weight: 600;">${senderEmail}</a><br/>
        • <a href="https://www.lumenpax.org/${selectedLang}" style="color: #78540B; text-decoration: underline; font-weight: 600;">https://www.lumenpax.org</a> (${t.lightCandleLink})<br/>
        • <a href="https://www.lumenpax.org/${selectedLang}/parroquias" style="color: #78540B; text-decoration: underline; font-weight: 600;">${t.parishKitLink}</a><br/>
        • <a href="https://www.lumenpax.org/${selectedLang}/embed/altar" style="color: #78540B; text-decoration: underline; font-weight: 600;">${t.embedWidgetLink}</a>
      </div>
    </td>
  </tr>
</table>`;
  }, [selectedLang, currentTitle, senderEmail, t]);

  const handleCopySignature = async () => {
    try {
      if (typeof window !== "undefined" && navigator?.clipboard) {
        // Copiar tanto HTML enriquecido como texto plano
        const blobHtml = new Blob([rawHtmlSignature], { type: "text/html" });
        const blobPlain = new Blob([rawHtmlSignature], { type: "text/plain" });
        const item = new ClipboardItem({
          "text/html": blobHtml,
          "text/plain": blobPlain,
        });
        await navigator.clipboard.write([item]);
      } else {
        await navigator.clipboard.writeText(rawHtmlSignature);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback a texto plano si ClipboardItem falla en algún navegador
      try {
        await navigator.clipboard.writeText(rawHtmlSignature);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {}
    }
  };

  return (
    <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap border-b border-zinc-800 pb-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
            <Flame className="text-[#D4AF37]" size={20} />
            <span>Firma Institucional HTML ("Sello de Vigilia en Vivo")</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#E4E4E7] mt-0.5 leading-relaxed">
            Genera y copia la firma con formato enriquecido para tu cliente de correo oficial de @lumenpax.org en 15 idiomas.
          </p>
        </div>

        {/* Selector de Idioma */}
        <div className="flex items-center gap-2">
          <Globe size={14} className="text-[#D4AF37]" />
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value as SupportedLocale)}
            className="bg-[#121214] border border-zinc-700 text-zinc-200 text-xs rounded-xl px-3 py-1.5 outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            {SUPPORTED_LOCALES.map((lang) => (
              <option key={lang} value={lang}>
                {LOCALE_FLAGS[lang]} {LOCALE_NAMES[lang]} ({lang.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Controles de Personalización */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider mb-1">
            Nombre / Cargo en la Firma:
          </label>
          <input
            type="text"
            value={senderTitle}
            onChange={(e) => setSenderTitle(e.target.value)}
            placeholder={t.title}
            className="w-full bg-[#121214] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-[#F4F4F5] outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider mb-1">
            Correo Remitente Oficial (@lumenpax.org):
          </label>
          <select
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            className="w-full bg-[#121214] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-[#F4F4F5] outline-none cursor-pointer"
          >
            <option value="alianzas@lumenpax.org">alianzas@lumenpax.org (Alianzas Eclesiales)</option>
            <option value="buzon@lumenpax.org">buzon@lumenpax.org (Atención Pastoral)</option>
            <option value="prensa@lumenpax.org">prensa@lumenpax.org (Sala de Prensa)</option>
          </select>
        </div>
      </div>

      {/* Vista Previa Enriquecida de la Firma */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider block">
          Vista Previa de la Firma:
        </span>
        <div className="bg-white p-5 rounded-xl border border-zinc-300 shadow-inner overflow-x-auto text-black">
          <div dangerouslySetInnerHTML={{ __html: rawHtmlSignature }} />
        </div>
      </div>

      {/* Botón de Copiado */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <span className="text-xs text-[#E4E4E7] font-serif italic leading-relaxed">
          💡 Al pulsar el botón, la firma se copia con formato web listo para pegar directamente en la configuración de firmas de Gmail, Outlook o Apple Mail.
        </span>

        <button
          type="button"
          onClick={handleCopySignature}
          className={`py-2.5 px-5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shrink-0 ${
            copied
              ? "bg-emerald-600 text-white"
              : "bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214]"
          }`}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? "¡Firma Copiada!" : "📋 Copiar Firma para Cliente de Correo"}</span>
        </button>
      </div>
    </div>
  );
}
