"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Shield,
  QrCode,
  Check,
  KeyRound,
  Flame,
  Mail,
  Copy,
  CheckCircle2,
  RefreshCw,
  Share2,
  Church,
  Users,
  HeartHandshake,
  Globe2,
  ExternalLink,
  Download,
  HelpCircle,
  ShieldCheck
} from "lucide-react";
import ShareButton from "@/components/ShareButton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import SanctuaryGuideModal from "@/components/SanctuaryGuideModal";
import LiturgicalQrModal from "@/components/LiturgicalQrModal";
import DailyStatusModal from "@/components/DailyStatusModal";
import { SUPPORTED_LOCALES, ORDERED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, LOCALE_SPANISH_NAMES } from "@/i18n";
import { getCustodyTexts, type CustodyTexts } from "@/lib/custody-i18n";
import { saveSanctuaryOffline, checkSanctuaryOffline } from "@/lib/offlineCache";
import { saveKeyToDeviceKeychain, applyRestoredPreferences, getClientUserToken } from "@/lib/altarSync";
import { checkAdminSessionAction, logoutAdminAction } from "../admin/actions";

interface AjustesClientProps {
  locale: string;
  dict?: Record<string, Record<string, string>>;
  country?: string;
  isCrisisCountry?: boolean;
}

const HOW_IT_WORKS_LABELS: Record<string, string> = {
  es: "Cómo funciona LumenPax",
  en: "How LumenPax works",
  pt: "Como funciona o LumenPax",
  it: "Come funziona LumenPax",
  fr: "Comment fonctionne LumenPax",
  pl: "Jak działa LumenPax",
  de: "Wie LumenPax funktioniert",
  tl: "Paano gumagana ang LumenPax",
  ml: "LumenPax എങ്ങനെ പ്രവർത്തിക്കുന്നു",
  id: "Cara kerja LumenPax",
  vi: "Cách LumenPax hoạt động",
  ko: "LumenPax 작동 방식",
  sw: "Jinsi LumenPax inavyofanya kazi",
  hr: "Kako funkcionira LumenPax",
  ht: "Kijan LumenPax fonksyone",
};

const RENEWAL_ALERT_LABELS: Record<string, { message: string; button: string }> = {
  es: {
    message: "🕯️ Gracias por acompañar y sostener con tu caridad este santuario libre y gratuito para todos los hermanos del mundo.",
    button: "Colaborar con el Santuario",
  },
  en: {
    message: "🕯️ Thank you for accompanying and sustaining with your charity this sanctuary, freely open to brothers and sisters worldwide.",
    button: "Support the Sanctuary",
  },
  pt: {
    message: "🕯️ Obrigado por acompanhar e sustentar com sua caridade este santuário livre e gratuito para todos os irmãos do mundo.",
    button: "Apoiar o Santuário",
  },
  it: {
    message: "🕯️ Grazie per accompagnare e sostenere con la tua carità questo santuario libero e gratuito per tutti i fratelli del mondo.",
    button: "Sostieni il Santuario",
  },
  fr: {
    message: "🕯️ Merci d'accompagner et de soutenir par votre charité ce sanctuaire libre et gratuit pour tous nos frères dans le monde.",
    button: "Soutenir le Sanctuaire",
  },
  pl: {
    message: "🕯️ Dziękujemy za towarzyszenie i wspieranie z miłością tego wolnego i bezpłatnego sanktuarium dla wszystkich braci na świecie.",
    button: "Wesprzyj Sanktuarium",
  },
  de: {
    message: "🕯️ Danke, dass Sie dieses freie und offene Heiligtum für alle Brüder und Schwestern weltweit mit Ihrer Nächstenliebe tragen.",
    button: "Heiligtum unterstützen",
  },
  tl: {
    message: "🕯️ Salamat sa pagsama at pagtaguyod nang may kawanggawa sa santuwaryong ito na bukas at libre para sa lahat.",
    button: "Suportahan ang Santuwaryo",
  },
  ko: {
    message: "🕯️ 전 세계 모든 형제자매들을 위해 완전히 열려 있는 이 무료 성소를 사랑으로 함께 지탱해 주셔서 감사드립니다.",
    button: "성소 후원하기",
  },
  vi: {
    message: "🕯️ Cảm ơn bạn đã đồng hành và nâng đỡ nguyện đường tự do, mở cửa miễn phí cho tất cả mọi người trên thế giới.",
    button: "Ủng hộ Nguyện Đường",
  },
  ml: {
    message: "🕯️ ലോകമെമ്പാടുമുള്ള സഹോദരങ്ങൾക്കായി തുറന്നിരിക്കുന്ന ഈ പുണ്യസങ്കേതത്തെ സ്നേഹത്തോടെ പിന്തുണയ്ക്കുന്നതിന് നന്ദി.",
    button: "സങ്കേതത്തെ പിന്തുണയ്ക്കുക",
  },
  id: {
    message: "🕯️ Terima kasih telah mendampingi dan menopang tempat suci yang terbuka gratis bagi semua saudara di dunia ini.",
    button: "Dukung Tempat Suci",
  },
  sw: {
    message: "🕯️ Asante kwa kuandamana na kutegemeza patakatifu hapa pasipo malipo kwa ajili ya ndugu wote ulimwenguni.",
    button: "Tegemeza Patakatifu",
  },
  hr: {
    message: "🕯️ Hvala vam što svojom kršćanskom ljubavlju podržavate ovo besplatno svetište otvoreno za sve ljude svijeta.",
    button: "Podrži Svetište",
  },
  ht: {
    message: "🕯️ Mèsi dèske w akonpaye epi soutni ak charite sanktyè gratis sa a ki louvri pou tout frè ak sè nan lemonn.",
    button: "Soutni Sanktyè a",
  },
};

const BETA_BANNER_TITLE: Record<string, string> = {
  es: "AVISO DE VERSIÓN BETA 3.1",
  en: "BETA 3.1 VERSION NOTICE",
  pt: "AVISO DE VERSÃO BETA 3.1",
  it: "AVVISO DI VERSIONE BETA 3.1",
  fr: "AVIS DE VERSION BÊTA 3.1",
  pl: "OGŁOSZENIE O WERSJI BETA 3.1",
  de: "HINWEIS ZUR BETA-VERSION 3.1",
  tl: "PAUNAWA UKOL SA BERSYONG BETA 3.1",
  ko: "베타 3.1 버전 안내",
  vi: "THÔNG BÁO PHIÊN BẢN BETA 3.1",
  ml: "ബീറ്റാ 3.1 പതിപ്പ് അറിയിപ്പ്",
  id: "PEMBERITAHUAN VERSI BETA 3.1",
  sw: "ILANI YA TOLEO LA BETA 3.1",
  hr: "OBAVIJEST O OTVORENOJ BETA VERZIJI",
  ht: "AVI SOU VÈSYON BETA LOUVRI",
};

const BETA_BANNER_MESSAGE: Record<string, string> = {
  es: "LumenPax se encuentra en Versión Beta 3.1. Todas las funciones espirituales del santuario están abiertas gratuitamente para todo el mundo. Al tratarse de una versión en evolución, podemos presentar algunos errores que iremos subsanando progresivamente; agradecemos de corazón tu reporte de errores y tus sugerencias en nuestro correo oficial.",
  en: "LumenPax is currently in Beta 3.1 Version. All spiritual functions of the sanctuary are freely open to everyone in the world. As this is an evolving version, some errors may occur which we will progressively fix; we sincerely appreciate your bug reports and suggestions sent to our official email.",
  pt: "O LumenPax encontra-se em Versão Beta 3.1. Todas as funções espirituais do santuário estão abertas gratuitamente para todo o mundo. Por se tratar de uma versão em evolução, podem surgir alguns erros que corrigiremos progressivamente; agradecemos de coração o envio de relatos de erros e sugestões ao nosso e-mail oficial.",
  it: "LumenPax si trova in Versione Beta 3.1. Tutte le funzioni spirituali del santuario sono aperte gratuitamente per tutto il mondo. Trattandosi di una versione in continua evoluzione, potrebbero presentarsi alcuni errori che correggeremo progressivamente; vi ringraziamo di cuore per la segnalazione di errori e per i vostri suggerimenti alla nostra email ufficiale.",
  fr: "LumenPax est actuellement en Version Bêta 3.1. Toutes les fonctions spirituelles du sanctuaire sont ouvertes gratuitement à tous dans le monde entier. S'agissant d'une version en pleine évolution, quelques erreurs peuvent survenir et nous les corrigerons progressivement ; nous vous remercions de tout cœur pour vos signalements d'erreurs et vos suggestions à notre adresse officielle.",
  pl: "LumenPax znajduje się obecnie w Wersji Beta 3.1. Wszystkie funkcje duchowe sanktuarium są otwarte bezpłatnie dla wszystkich na całym świecie. Ponieważ jest to wersja rozwijająca się, mogą pojawić się pewne błędy, które będziemy stopniowo naprawiać; serdecznie dziękujemy za zgłaszanie błędów oraz sugestii na nasz oficjalny adres e-mail.",
  de: "LumenPax befindet sich in der Beta-Version 3.1. Alle spirituellen Funktionen des Heiligtums stehen allen Menschen weltweit kostenlos offen. Da es sich um eine weiterentwickelte Version handelt, können vereinzelt Fehler auftreten, die wir schrittweise beheben; wir danken Ihnen von Herzen für Fehlerberichte und Anregungen an unsere offizielle E-Mail-Adresse.",
  tl: "Ang LumenPax ay kasalukuyang nasa Bersyon Beta 3.1. Ang lahat ng espirituwal na gawaing-santuwaryo ay bukas nang libre para sa lahat sa buong daigdig. Dahil ito ay patuloy pang pinapaunlad, maaaring may ilang kakulangan na aming unti-unting aayusin; taos-puso kaming nagpapasalamat sa inyong pag-uulat ng mga aberya at mungkahi sa aming opisyal na email.",
  ko: "LumenPax는 현재 베타 3.1 버전으로 운영 중입니다. 성지의 모든 영적 기능은 전 세계 모든 이에게 무료로 열려 있습니다. 지속적으로 발전하는 과정에 있어 일부 오류가 발생할 수 있으며 순차적으로 수정해 나갈 예정입니다. 공식 이메일로 보내주시는 오류 제보와 소중한 제안에 진심으로 감사드립니다.",
  vi: "LumenPax hiện đang trong Phiên bản Beta 3.1. Tất cả các tính năng linh đạo của thánh địa đều được mở miễn phí cho mọi người trên toàn thế giới. Do đây là phiên bản đang trong quá trình hoàn thiện, có thể xuất hiện một số lỗi mà chúng tôi sẽ dần khắc phục; chúng tôi chân thành cảm ơn các báo cáo lỗi và góp ý của quý vị gửi về email chính thức.",
  ml: "LumenPax ഇപ്പോൾ ബീറ്റാ 3.1 പതിപ്പിലാണ്. തിരുസങ്കേതത്തിലെ എല്ലാ ആത്മീയ ശുശ്രൂഷകളും ലോകമെമ്പാടുമുള്ള എല്ലാവർക്കും സൗജന്യമായി ലഭ്യമാണ്. ഇതൊരു പരിവർത്തന ഘട്ടത്തിലുള്ള പതിപ്പായതിനാൽ ചില പിഴവുകൾ ഉണ്ടായേക്കാം, അവ ഞങ്ങൾ ഘട്ടംഘട്ടമായി പരിഹരിക്കും; ഔദ്യോഗിക ഇമെയിൽ വഴി നിങ്ങൾ നൽകുന്ന പിഴവ് റിപ്പോർട്ടുകൾക്കും നിർദ്ദേശങ്ങൾക്കും ഹൃദയം നിറഞ്ഞ നന്ദി അറിയിക്കുന്നു.",
  id: "LumenPax saat ini berada dalam Versi Beta 3.1. Semua sarana rohani tempat suci ini terbuka gratis untuk semua orang di dunia. Mengingat ini adalah versi yang sedang terus disempurnakan, mungkin terdapat beberapa kendala yang akan kami perbaiki secara bertahap; kami dengan tulus berterima kasih atas laporan kendala dan saran Anda ke email resmi kami.",
  sw: "LumenPax sasa ipo katika Toleo la Beta 3.1. Kazi zote za kiroho za patakatifu zipo wazi bila malipo kwa kila mtu ulimwenguni kote. Kwa kuwa toleo hili linazidi kuboreshwa, makosa madogo yanaweza kujitokeza ambayo tutayarekebisha hatua kwa hatua; tunashukuru kwa dhati ripoti zako za hitilafu na mapendekezo yako kwenye barua pepe yetu rasmi.",
  hr: "LumenPax se trenutno nalazi u Beta Verziji 3.1. Sve duhovne funkcije svetišta besplatno su otvorene za sve ljude diljem svijeta. Budući da se radi o verziji u razvoju, mogu se pojaviti određene pogreške koje ćemo postupno otklanjati; od srca zahvaljujemo na vašim prijavama pogrešaka i prijedlozima na našu službenu e-poštu.",
  ht: "LumenPax trouve l kounye a nan Vèsyon Beta 3.1. Tout fonksyon espirityèl sanktiyè a louvri gratis pou tout moun nan lemonn antye. Piske se yon vèsyon k ap evolye, ka gen kèk erè n ap korije piti piti; nou di w mèsi ak tout kè nou pou rapò erè ak sijesyon w voye nan imèl ofisyèl nou an.",
};

const SUGGESTION_BOX_LABELS: Record<string, {
  title: string;
  bugPill: string;
  suggestionPill: string;
  areaLabel: string;
  placeholder: string;
  sendBtn: string;
  copyEmailBtn: string;
  copiedToast: string;
}> = {
  es: {
    title: "Buzón de Sugerencias & Reporte de Errores",
    bugPill: "🐞 Reportar un Error",
    suggestionPill: "💡 Enviar una Sugerencia",
    areaLabel: "Área o función afectada:",
    placeholder: "Describe aquí el error encontrado o tu sugerencia fraterna para enriquecer LumenPax...",
    sendBtn: "✉️ Enviar Reporte por Correo",
    copyEmailBtn: "📋 Copiar Correo Oficial (buzon@lumenpax.org)",
    copiedToast: "¡Copiado!",
  },
  en: {
    title: "Suggestions Box & Bug Report",
    bugPill: "🐞 Report a Bug",
    suggestionPill: "💡 Send a Suggestion",
    areaLabel: "Affected area or feature:",
    placeholder: "Describe here the issue encountered or your fraternal suggestion to enrich LumenPax...",
    sendBtn: "✉️ Send Report by Email",
    copyEmailBtn: "📋 Copy Official Email (buzon@lumenpax.org)",
    copiedToast: "Copied!",
  },
  pt: {
    title: "Caixa de Sugestões e Relato de Erros",
    bugPill: "🐞 Relatar um Erro",
    suggestionPill: "💡 Enviar uma Sugestão",
    areaLabel: "Área ou função afetada:",
    placeholder: "Descreva aqui o erro encontrado ou sua sugestão fraterna para enriquecer o LumenPax...",
    sendBtn: "✉️ Enviar Relato por E-mail",
    copyEmailBtn: "📋 Copiar E-mail Oficial (buzon@lumenpax.org)",
    copiedToast: "Copiado!",
  },
  it: {
    title: "Casella dei Suggerimenti & Segnalazione Errori",
    bugPill: "🐞 Segnala un Errore",
    suggestionPill: "💡 Invia un Suggerimento",
    areaLabel: "Area o funzione interessata:",
    placeholder: "Descrivi qui l'errore riscontrato o il tuo suggerimento fraterno per arricchire LumenPax...",
    sendBtn: "✉️ Invia Segnalazione via Email",
    copyEmailBtn: "📋 Copia Email Ufficiale (buzon@lumenpax.org)",
    copiedToast: "Copiato!",
  },
  fr: {
    title: "Boîte à Suggestions & Signalement d'Erreurs",
    bugPill: "🐞 Signaler une Erreur",
    suggestionPill: "💡 Envoyer une Suggestion",
    areaLabel: "Zone ou fonction concernée :",
    placeholder: "Décrivez ici l'erreur constatée ou votre suggestion fraternelle pour enrichir LumenPax...",
    sendBtn: "✉️ Envoyer le Rapport par Courriel",
    copyEmailBtn: "📋 Copier le Courriel Officiel (buzon@lumenpax.org)",
    copiedToast: "Copié !",
  },
  pl: {
    title: "Skrzynka Sugestii i Zgłaszania Błędów",
    bugPill: "🐞 Zgłoś Błąd",
    suggestionPill: "💡 Prześlij Sugestię",
    areaLabel: "Obszar lub funkcja:",
    placeholder: "Opisz tutaj napotkany błąd lub braterską sugestię, aby wzbogacić LumenPax...",
    sendBtn: "✉️ Wyślij Zgłoszenie E-mailem",
    copyEmailBtn: "📋 Kopiuj Oficjalny E-mail (buzon@lumenpax.org)",
    copiedToast: "Skopiowano!",
  },
  de: {
    title: "Vorschlags- & Fehlerberichts-Postfach",
    bugPill: "🐞 Einen Fehler melden",
    suggestionPill: "💡 Einen Vorschlag senden",
    areaLabel: "Betroffener Bereich oder Funktion:",
    placeholder: "Beschreiben Sie hier den Fehler oder Ihren geschwisterlichen Vorschlag für LumenPax...",
    sendBtn: "✉️ Bericht per E-Mail senden",
    copyEmailBtn: "📋 Offizielle E-Mail kopieren (buzon@lumenpax.org)",
    copiedToast: "Kopiert!",
  },
  tl: {
    title: "Kahon ng Mungkahi at Ulat ng Aberya",
    bugPill: "🐞 Mag-ulat ng Aberya",
    suggestionPill: "💡 Magpadala ng Mungkahi",
    areaLabel: "Apektadong bahagi o gamit:",
    placeholder: "Ilarawan dito ang napansing aberya o ang iyong mungkahi upang mapagyaman ang LumenPax...",
    sendBtn: "✉️ Ipadala ang Ulat sa Email",
    copyEmailBtn: "📋 Kopyahin ang Opisyal na Email (buzon@lumenpax.org)",
    copiedToast: "Nakopya!",
  },
  ko: {
    title: "제안 및 오류 제보함",
    bugPill: "🐞 오류 제보하기",
    suggestionPill: "💡 제안 보내기",
    areaLabel: "해당 영역 또는 기능:",
    placeholder: "발견하신 오류나 LumenPax를 더욱 풍요롭게 할 소중한 제안을 남겨주세요...",
    sendBtn: "✉️ 이메일로 제보 보내기",
    copyEmailBtn: "📋 공식 이메일 복사 (buzon@lumenpax.org)",
    copiedToast: "복사되었습니다!",
  },
  vi: {
    title: "Hộp Góp Ý & Báo Cáo Lỗi",
    bugPill: "🐞 Báo Cáo Lỗi",
    suggestionPill: "💡 Gửi Góp Ý",
    areaLabel: "Khu vực hoặc tính năng liên quan:",
    placeholder: "Mô tả chi tiết lỗi phát sinh hoặc ý kiến đóng góp chân thành của bạn để hoàn thiện LumenPax...",
    sendBtn: "✉️ Gửi Báo Cáo Qua Email",
    copyEmailBtn: "📋 Sao chép Email Chính Thức (buzon@lumenpax.org)",
    copiedToast: "Đã sao chép!",
  },
  ml: {
    title: "നിർദ്ദേശങ്ങളും പിഴവ് റിപ്പോർട്ട് ബോക്സും",
    bugPill: "🐞 പിഴവ് റിപ്പോർട്ട് ചെയ്യുക",
    suggestionPill: "💡 നിർദ്ദേശം സമർപ്പിക്കുക",
    areaLabel: "ബാധിച്ച മേഖല അല്ലെങ്കിൽ സവിശേഷത:",
    placeholder: "കണ്ടെത്തിയ പിഴവോ LumenPax അനുഭവത്തെ സമ്പന്നമാക്കാനുള്ള നിർദ്ദേശങ്ങളോ ഇവിടെ വിവരിക്കുക...",
    sendBtn: "✉️ ഇമെയിൽ വഴി റിപ്പോർട്ട് അയയ്ക്കുക",
    copyEmailBtn: "📋 ഔദ്യോഗിക ഇമെയിൽ പകർത്തുക (buzon@lumenpax.org)",
    copiedToast: "പകർത്തി!",
  },
  id: {
    title: "Kotak Saran & Laporan Kendala",
    bugPill: "🐞 Laporkan Kendala",
    suggestionPill: "💡 Kirim Saran",
    areaLabel: "Bagian atau fitur terkait:",
    placeholder: "Jelaskan kendala yang dialami atau saran persaudaraan Anda untuk memperkaya sarana LumenPax...",
    sendBtn: "✉️ Kirim Laporan via Email",
    copyEmailBtn: "📋 Salin Email Resmi (buzon@lumenpax.org)",
    copiedToast: "Tersalin!",
  },
  sw: {
    title: "Sanduku la Mapendekezo na Ripoti za Hitilafu",
    bugPill: "🐞 Ripoti Hitilafu",
    suggestionPill: "💡 Tuma Pendekezo",
    areaLabel: "Eneo au kipengele husika:",
    placeholder: "Eleza hapa hitilafu uliyoiona au pendekezo lako la kidugu kuboresha LumenPax...",
    sendBtn: "✉️ Tuma Ripoti kwa Barua Pepe",
    copyEmailBtn: "📋 Nakili Barua Pepe Rasmi (buzon@lumenpax.org)",
    copiedToast: "Imenakiliwa!",
  },
  hr: {
    title: "Pretinac za Prijedloge i Prijavu Pogrešaka",
    bugPill: "🐞 Prijavi Pogrešku",
    suggestionPill: "💡 Pošalji Prijedlog",
    areaLabel: "Područje ili funkcija:",
    placeholder: "Ovdje opišite uočenu pogrešku ili bratski prijedlog za obogaćivanje LumenPax-a...",
    sendBtn: "✉️ Pošalji Prijavu E-poštom",
    copyEmailBtn: "📋 Kopiraj Službenu E-poštu (buzon@lumenpax.org)",
    copiedToast: "Kopirano!",
  },
  ht: {
    title: "Bwat Sijesyon ak Rapò Erè",
    bugPill: "🐞 Rapòte yon Erè",
    suggestionPill: "💡 Voye yon Sijesyon",
    areaLabel: "Zòn oswa fonksyon konsène a:",
    placeholder: "Dekri isit la erè ou jwenn nan oswa bèl sijesyon ou genyen pou anrichi LumenPax...",
    sendBtn: "✉️ Voye Rapò a pa Imèl",
    copyEmailBtn: "📋 Kopiye Imèl Ofisyèl (buzon@lumenpax.org)",
    copiedToast: "Kopiye!",
  },
};

const REPORT_AREAS: { id: string; labels: Record<string, string> }[] = [
  {
    id: "altar",
    labels: {
      es: "Altar Litúrgico",
      en: "Liturgical Altar",
      pt: "Altar Litúrgico",
      it: "Altare Liturgico",
      fr: "Autel Liturgique",
      pl: "Ołtarz Liturgiczny",
      de: "Liturgischer Altar",
      tl: "Altar Liturhiko",
      ko: "전례 제대",
      vi: "Bàn Thờ Phụng Vụ",
      ml: "ലിറ്റർജിക്കൽ അൾത്താര",
      id: "Altar Liturgis",
      sw: "Madhabahu ya Liturujia",
      hr: "Liturgijski Oltar",
      ht: "Otèl Litijik",
    },
  },
  {
    id: "rosary",
    labels: {
      es: "Santo Rosario / Audio",
      en: "Holy Rosary / Audio",
      pt: "Santo Rosário / Áudio",
      it: "Santo Rosario / Audio",
      fr: "Saint Rosaire / Audio",
      pl: "Różaniec Święty / Audio",
      de: "Rosenkranz / Audio",
      tl: "Banal na Rosaryo / Audio",
      ko: "묵주 기도 / 오디오",
      vi: "Kinh Mân Côi / Âm thanh",
      ml: "വിശുദ്ധ ജപമാല / ഓഡിയോ",
      id: "Doa Rosario / Audio",
      sw: "Rozari Takatifu / Sauti",
      hr: "Krunica / Audio",
      ht: "Sen Rozè / Odyo",
    },
  },
  {
    id: "intercession",
    labels: {
      es: "Intercesión Litúrgica",
      en: "Liturgical Intercession",
      pt: "Intercessão Litúrgica",
      it: "Intercessione Liturgica",
      fr: "Intercession Liturgique",
      pl: "Wstawiennictwo Liturgiczne",
      de: "Liturgische Fürbitte",
      tl: "Panalanging Pamamagitan",
      ko: "전례적 전구 기도",
      vi: "Lời Nguyện Chuyển Cầu",
      ml: "മധ്യസ്ഥ പ്രാർത്ഥന",
      id: "Doa Syafaat Liturgis",
      sw: "Maombezi ya Kiliturujia",
      hr: "Liturgijski Zagovor",
      ht: "Lapriyè Entèsesyon",
    },
  },
  {
    id: "saints",
    labels: {
      es: "Santoral y Oraciones",
      en: "Saints & Devotions",
      pt: "Santoral e Orações",
      it: "Santorale e Preghiere",
      fr: "Sanctoral et Prières",
      pl: "Święci i Modlitwy",
      de: "Heiligenkalender & Gebete",
      tl: "Mga Santo at Panalangin",
      ko: "성인 축일 및 기도서",
      vi: "Các Thánh & Lời Nguyện",
      ml: "വിശുദ്ധരും പ്രാർത്ഥനകളും",
      id: "Orang Kudus & Doa",
      sw: "Watakatifu na Sala",
      hr: "Sveci i Molitve",
      ht: "Sen ak Lapriyè",
    },
  },
  {
    id: "i18n",
    labels: {
      es: "Traducción / Idioma",
      en: "Translation / Language",
      pt: "Tradução / Idioma",
      it: "Traduzione / Lingua",
      fr: "Traduction / Langue",
      pl: "Tłumaczenie / Język",
      de: "Übersetzung / Sprache",
      tl: "Pagsasalin / Wika",
      ko: "번역 / 언어",
      vi: "Bản dịch / Ngôn ngữ",
      ml: "വിവർത്തനം / ഭാഷ",
      id: "Terjemahan / Bahasa",
      sw: "Tafsiri / Lugha",
      hr: "Prijevod / Jezik",
      ht: "Tradiksyon / Lang",
    },
  },
  {
    id: "other",
    labels: {
      es: "Otro Asunto",
      en: "Other",
      pt: "Outro Assunto",
      it: "Altro Argomento",
      fr: "Autre Sujet",
      pl: "Inny Temat",
      de: "Anderes Anliegen",
      tl: "Iba Pa",
      ko: "기타 사항",
      vi: "Vấn đề khác",
      ml: "മറ്റ് കാര്യങ്ങൾ",
      id: "Hal Lain",
      sw: "Jambo Jingine",
      hr: "Ostalo",
      ht: "Lòt Bagay",
    },
  },
];

type CustodyRole = "custodio" | "parish" | "invitado";

const normalizeCustodyRole = (role?: string | null): CustodyRole => {
  if (role === "parish" || role === "pastoral") return "parish";
  if (role === "invitado") return "invitado";
  return "custodio";
};

interface KeyStatusResponse {
  ok: boolean;
  key: string;
  role: CustodyRole;
  max_keys: number;
  redeemed_keys?: number;
  valid_until?: string | null;
  is_renewal_window?: boolean;
  is_grace_period?: boolean;
  hours_until_expiration?: number | null;
  reclaimed_keys_notice?: number;
  pool_usage?: {
    family_fixed: number;
    provisional_45d: number;
  };
}

// Fila elegante de "Santuario sin Conexión (Offline)" para todo fiel del santuario
function OfflineSanctuaryRow({ t, locale }: { t: CustodyTexts; locale: string }) {
  const [isReady, setIsReady] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    checkSanctuaryOffline(locale).then((ready) => setIsReady(ready));
  }, [locale]);

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    setProgress(0);
    try {
      const res = await saveSanctuaryOffline(locale, (pct) => setProgress(pct));
      if (res && res.success) {
        setIsReady(true);
      }
    } catch (e) {
      console.error("[OfflineSanctuary]", e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-[#202024]/80 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xs transition-colors">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35 flex items-center justify-center shrink-0">
          <Download size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-serif font-bold text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5] break-words">
              {t.offlineSanctuary.title}
            </span>
            {isReady && (
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-sans animate-in fade-in">
                <Check size={12} strokeWidth={3} />
                <span>{t.offlineSanctuary.savedBadge}</span>
              </span>
            )}
          </div>
          <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed font-sans">
            {t.offlineSanctuary.desc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        {isSaving ? (
          <div className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-semibold">
            <RefreshCw size={14} className="animate-spin text-[#78530D] dark:text-[#D4AF37]" />
            <span>{t.offlineSanctuary.saving} {progress}%</span>
          </div>
        ) : isReady ? (
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-bold font-sans">
              <Check size={14} className="text-[#78530D] dark:text-[#D4AF37]" strokeWidth={3} />
              <span>{t.offlineSanctuary.savedBadge}</span>
            </div>
            <button
              type="button"
              onClick={handleSave}
              title={t.offlineSanctuary.updateBtn}
              className="py-2.5 px-3 rounded-xl border border-black/15 dark:border-white/15 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 text-xs sm:text-sm text-[#78530D] dark:text-[#E5C158] hover:bg-[#D4AF37]/10 transition-all cursor-pointer font-medium active:scale-95 flex items-center gap-1"
            >
              <RefreshCw size={13} />
              <span className="hidden sm:inline">{t.offlineSanctuary.updateBtn}</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2 shadow-xs text-center"
          >
            <Download size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
            <span>{t.offlineSanctuary.btnSave}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function AjustesClient({ locale, dict, country, isCrisisCountry = false }: AjustesClientProps) {
  const t = getCustodyTexts(locale);
  const cDict = dict?.Custody || {};

  // Estado para la llave de recuperación anónima
  const [keyInput, setKeyInput] = useState("");
  const [activeCustodioKey, setActiveCustodioKey] = useState<string | null>(null);
  const [keyValidationStatus, setKeyValidationStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [showQrCode, setShowQrCode] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  // Estado para alternar formulario de restauración cuando ya se tiene una llave activa
  const [showAlternativeKeyForm, setShowAlternativeKeyForm] = useState(false);

  // Estado para el modal de custodia
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"custodio" | null>(null);

  // Estado para despliegue voluntario del recuadro informativo de custodios (Beta Fundacional)
  const [showSupportNotice, setShowSupportNotice] = useState(false);

  // Rol de custodia y cupos de llaves de acompañamiento
  const [custodyRole, setCustodyRole] = useState<CustodyRole | null>(null);
  const [maxKeys, setMaxKeys] = useState(0);
  const [redeemedKeys, setRedeemedKeys] = useState(0);
  const [reclaimedKeysNotice, setReclaimedKeysNotice] = useState<number>(0);
  const [poolUsage, setPoolUsage] = useState<{ family_fixed: number; provisional_45d: number }>({
    family_fixed: 0,
    provisional_45d: 0,
  });
  const [isValidating, setIsValidating] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Estado para ofrenda al Fondo Fraterno / Mecenazgo Misionero
  const [donateKeysCount, setDonateKeysCount] = useState(1);
  const [isDonating, setIsDonating] = useState(false);
  const [donateFeedback, setDonateFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Estados de Respaldo Anónimo, Vínculo Familiar y Llavero
  const [userRestorationKey, setUserRestorationKey] = useState<string | null>(null);
  const [restoreAsParent, setRestoreAsParent] = useState(false);
  const [keychainSavedToast, setKeychainSavedToast] = useState(false);

  // Estados para el Buzón de Sugerencias y Reporte de Errores (Beta Abierta)
  const [reportType, setReportType] = useState<"bug" | "suggestion">("bug");
  const [reportArea, setReportArea] = useState<string>("altar");
  const [reportText, setReportText] = useState("");
  const [isEmailCopied, setIsEmailCopied] = useState(false);

  const handleSendReportEmail = () => {
    const subjectPrefix = reportType === "bug" ? "Error" : "Sugerencia";
    const areaObj = REPORT_AREAS.find((a) => a.id === reportArea);
    const areaLabel = areaObj?.labels[locale] || areaObj?.labels.es || reportArea;
    const subject = encodeURIComponent(`[LumenPax Beta - ${subjectPrefix}] ${areaLabel} (${locale.toUpperCase()})`);
    const bodyContent = `Tipo: ${reportType === "bug" ? "Reporte de Error" : "Sugerencia"}\nÁrea: ${areaLabel}\nIdioma: ${locale}\nFecha: ${new Date().toISOString()}\n\nDescripción:\n${reportText.trim() || "(Sin descripción adicional)"}`;
    const mailtoUrl = `mailto:buzon@lumenpax.org?subject=${subject}&body=${encodeURIComponent(bodyContent)}`;
    window.open(mailtoUrl, "_blank");
  };

  const handleCopyOfficialEmail = async () => {
    try {
      await navigator.clipboard.writeText("buzon@lumenpax.org");
      setIsEmailCopied(true);
      setTimeout(() => setIsEmailCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  // Estado del Búnker Fantasma para el Equipo de LumenPax
  const [isTeamDevice, setIsTeamDevice] = useState(false);

  // Estados para ventana de renovación de custodio (72 horas antes + 3 días de gracia)
  const [validUntil, setValidUntil] = useState<string | null>(null);
  const [isRenewalWindow, setIsRenewalWindow] = useState(false);
  const [isGracePeriod, setIsGracePeriod] = useState(false);

  // Modal Guía del Santuario y Modal Litúrgico QR
  const [sanctuaryGuideOpen, setSanctuaryGuideOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [qrModalData, setQrModalData] = useState<{
    isOpen: boolean;
    title: string;
    subtitle?: string;
    url: string;
  }>({
    isOpen: false,
    title: "",
    url: "",
  });

  const applyKeyData = (data: KeyStatusResponse) => {
    const normalizedRole = normalizeCustodyRole(data.role);
    setActiveCustodioKey(data.key);
    setCustodyRole(normalizedRole);
    setMaxKeys(data.max_keys);
    setRedeemedKeys(data.redeemed_keys ?? 0);
    if (typeof data.reclaimed_keys_notice === "number") setReclaimedKeysNotice(data.reclaimed_keys_notice);
    if (data.pool_usage) setPoolUsage(data.pool_usage);
    if (data.valid_until !== undefined) setValidUntil(data.valid_until);
    if (data.is_renewal_window !== undefined) setIsRenewalWindow(Boolean(data.is_renewal_window));
    if (data.is_grace_period !== undefined) setIsGracePeriod(Boolean(data.is_grace_period));
    try {
      localStorage.setItem("lumenpax_custodio_key", data.key);
      localStorage.setItem("lumenpax_is_custodio", "true");
      localStorage.setItem("lumenpax_custody_role", normalizedRole);
      localStorage.setItem("lumenpax_max_keys", String(data.max_keys));
      if (data.valid_until) {
        localStorage.setItem("lumenpax_valid_until", data.valid_until);
      }
    } catch {}
  };

  const fetchKeyStatus = async (key: string): Promise<KeyStatusResponse> => {
    const res = await fetch("/api/keys/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo validar la llave.");
    return data as KeyStatusResponse;
  };

  // Leer llave de custodia activa al montar sin bloquear render inicial
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        // 1. Verificación de dispositivo del equipo de LumenPax
        const isTeam = localStorage.getItem("lumenpax_team_device") === "true";
        if (isTeam) {
          setIsTeamDevice(true);
        } else {
          checkAdminSessionAction().then((res) => {
            if (res.is_team_device) {
              setIsTeamDevice(true);
              try { localStorage.setItem("lumenpax_team_device", "true"); } catch {}
            }
          }).catch(() => {});
        }

        // 2. Sincronización automática de pago confirmado (Webhook -> Frontend)
        const urlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
        const isPaymentSuccess = urlParams?.get("payment") === "success";
        const tokenInQuery = urlParams?.get("token");
        const effectiveUserToken = tokenInQuery || getClientUserToken();

        if (isPaymentSuccess) {
          // Consultar estado por user_token de forma automática (resuelve la llave activada por el Webhook)
          fetch("/api/keys/status", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_token: effectiveUserToken }),
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.ok && data.key) {
                applyKeyData(data);
                setDialogType("custodio");
                setDialogOpen(true);
                setStatusMessage("✓ Donación registrada. Gracias por colaborar voluntariamente con el sostenimiento de este santuario.");
              }
            })
            .catch(() => {});
        }

        const savedAnon = localStorage.getItem("lumenpax_restoration_key");
        if (savedAnon) setUserRestorationKey(savedAnon);

        const savedKey = localStorage.getItem("lumenpax_custodio_key");
        if (!savedKey) {
          if (isCrisisCountry && country) {
            fetch("/api/custodians/claim-missionary", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ country, user_token: effectiveUserToken }),
            })
              .then((res) => res.json())
              .then((data) => {
                if (data.ok && data.granted && data.key) {
                  applyKeyData({ ok: true, key: data.key, role: "custodio", max_keys: 0 });
                }
              })
              .catch(() => {});
          }
          return;
        }
        const savedRole = localStorage.getItem("lumenpax_custody_role");
        const savedMax = Number(localStorage.getItem("lumenpax_max_keys") || "0");
        const savedValidUntil = localStorage.getItem("lumenpax_valid_until");
        if (savedValidUntil) {
          setValidUntil(savedValidUntil);
          const expTime = new Date(savedValidUntil).getTime();
          const now = Date.now();
          const diffMs = expTime - now;
          const diffHours = diffMs / (1000 * 60 * 60);
          if (diffHours <= 72 && diffHours >= -72) {
            setIsRenewalWindow(true);
            if (diffHours < 0) setIsGracePeriod(true);
          }
        }
        setActiveCustodioKey(savedKey);
        if (savedRole) setCustodyRole(normalizeCustodyRole(savedRole));
        setMaxKeys(savedMax);
        // Sincronizar cupos reales con el servidor (silencioso si falla)
        fetchKeyStatus(savedKey).then(applyKeyData).catch(() => {});
      } catch (e) {
        console.error(e);
      }
    }, 0);
    return () => clearTimeout(id);
  }, [country, isCrisisCountry]);

  const handleLogoutTeam = async () => {
    try {
      await logoutAdminAction();
    } catch {}
    setIsTeamDevice(false);
    try {
      localStorage.removeItem("lumenpax_team_device");
    } catch {}
    setStatusMessage("Sesión de equipo finalizada.");
  };

  const handleSaveKeychain = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    const keyToSave = activeCustodioKey || userRestorationKey;
    if (!keyToSave) return;
    await saveKeyToDeviceKeychain(keyToSave);
    setKeychainSavedToast(true);
    setTimeout(() => setKeychainSavedToast(false), 3000);
  };

  // Validación / restauración de llave (LUMEN-, PARROQ-, LP- o Llave Maestra de Equipo)
  const handleValidateKey = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const rawKey = keyInput.trim();

    if (!rawKey) {
      setKeyValidationStatus("error");
      setStatusMessage("Por favor ingresa tu llave de recuperación de custodio.");
      return;
    }

    if (rawKey.length < 5) {
      setKeyValidationStatus("error");
      setStatusMessage("La llave ingresada debe contener al menos 5 caracteres (ej. LUMEN-7742, PARROQ-SANPEDRO o LP-XXXX).");
      return;
    }

    setIsValidating(true);
    try {
      const res = await fetch("/api/keys/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: rawKey,
          restore_as_parent: restoreAsParent,
          user_token: getClientUserToken(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo restaurar la llave.");

      // Si es un acceso del equipo de LumenPax (Búnker Fantasma)
      if (data.is_team_device) {
        setIsTeamDevice(true);
        try {
          localStorage.setItem("lumenpax_team_device", "true");
        } catch {}
        setKeyValidationStatus("success");
        setStatusMessage("🛡️ Acceso de equipo LumenPax verificado. Centro de Mando activado.");
        setKeyInput("");
        setRestoreAsParent(false);
        setShowAlternativeKeyForm(false);
        return;
      }

      // Aplicar preferencias litúrgicas respaldadas en el Altar y Devocionario
      if (data.preferences && Object.keys(data.preferences).length > 0) {
        applyRestoredPreferences(data.preferences);
      }

      if (data.user_token) {
        try {
          localStorage.setItem("lumenpax_user_token", data.user_token);
        } catch {}
      }

      applyKeyData(data);
      setKeyValidationStatus("success");
      setStatusMessage(
        data.restored_as_titular
          ? (cDict.restore_success_titular || "✓ Altar restaurado con éxito a través del vínculo familiar.")
          : normalizeCustodyRole(data.role) === "parish"
          ? (dict?.Settings?.parish_role_badge ? `✓ ${dict.Settings.parish_role_badge}` : t.variantC.badge)
          : data.role === "invitado"
          ? (dict?.Settings?.guest_role_badge ? `✓ ${dict.Settings.guest_role_badge}` : (cDict.altar_sustained || "Altar en Comunión"))
          : (dict?.Settings?.custodian_role_badge ? `✓ ${dict.Settings.custodian_role_badge}` : (cDict.silent_custody_active || "Custodia Activa"))
      );
      setKeyInput("");
      setRestoreAsParent(false);
      setShowAlternativeKeyForm(false);
    } catch (err) {
      setKeyValidationStatus("error");
      setStatusMessage(err instanceof Error ? err.message : "No se pudo validar la llave.");
    } finally {
      setIsValidating(false);
    }
  };

  const handleRemoveKey = () => {
    try {
      localStorage.removeItem("lumenpax_custodio_key");
      localStorage.removeItem("lumenpax_is_custodio");
      localStorage.removeItem("lumenpax_custody_role");
      localStorage.removeItem("lumenpax_max_keys");
      setActiveCustodioKey(null);
      setCustodyRole(null);
      setMaxKeys(0);
      setRedeemedKeys(0);
      setKeyValidationStatus("idle");
      setStatusMessage("");
      setShowQrCode(false);
    } catch (e) {
      console.error(e);
    }
  };

  // Compartir una llave de acompañamiento (invitación LP-) exclusiva para custodios
  const handlePrepareShareKey = async (
    pool?: "family_fixed" | "provisional_45d"
  ): Promise<{ title: string; text: string; url: string } | null> => {
    if (!activeCustodioKey) return null;
    setIsSharing(true);
    setShareFeedback(null);
    try {
      const res = await fetch("/api/keys/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner_key: activeCustodioKey, pool }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo generar la llave.");

      const origin = typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
      const url = `${origin}/${locale}/invitacion?key=${data.key}`;
      const poolSuffix = pool === "family_fixed" ? " (Familiar)" : pool === "provisional_45d" ? " (45 Días)" : "";
      const text = "Te comparto una llave de custodia para acompañar este altar en oración:";
      const title = `LumenPax · Llave de Custodia${poolSuffix}`;

      // Actualizar cupos en pantalla
      fetchKeyStatus(activeCustodioKey).then(applyKeyData).catch(() => {});
      setShareFeedback({ type: "success", text: `Llave generada (${data.key}). Enlace listo para compartir.` });

      return { title, text, url };
    } catch (err) {
      setShareFeedback({ type: "error", text: err instanceof Error ? err.message : "No se pudo compartir la llave." });
      return null;
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  // Ofrendar llaves de acompañamiento al Fondo Fraterno / Mecenazgo Misionero
  const handleDonateToMissionary = async () => {
    if (!activeCustodioKey) return;
    const available = Math.max(0, maxKeys - redeemedKeys);
    if (donateKeysCount <= 0 || donateKeysCount > available) {
      setDonateFeedback({
        type: "error",
        text: `Por favor ingresa una cantidad entre 1 y ${available} llave(s).`,
      });
      return;
    }

    setIsDonating(true);
    setDonateFeedback(null);
    try {
      const userToken = typeof window !== "undefined" ? localStorage.getItem("lumenpax_user_token") || "" : "";
      const res = await fetch("/api/custodians/donate-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner_key: activeCustodioKey,
          user_token: userToken,
          keys_count: donateKeysCount,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No se pudo realizar la ofrenda fraterna.");
      }

      setDonateFeedback({
        type: "success",
        text: t.donorPanel.donateSuccess(donateKeysCount),
      });

      // Actualizar estado local inmediatamente
      setRedeemedKeys((prev) => prev + donateKeysCount);
      setDonateKeysCount(1);

      // Re-sincronizar con el servidor
      fetchKeyStatus(activeCustodioKey).then(applyKeyData).catch(() => {});
    } catch (err) {
      setDonateFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Error al ofrendar las llaves.",
      });
    } finally {
      setIsDonating(false);
    }
  };

  // Determinar si el usuario actual es un Custodio activo (o Parroquia / Invitado)
  const isCustodioActive = Boolean(activeCustodioKey);
  const availableKeys = Math.max(0, maxKeys - redeemedKeys);
  const fixedAvailable = Math.max(0, 5 - (poolUsage.family_fixed || 0));
  const provisionalAvailable = Math.max(0, 10 - (poolUsage.provisional_45d || 0));

  return (
    <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-background text-text-main pb-32 font-sans transition-colors duration-300 selection:bg-[#D4AF37]/30 selection:text-text-main overscroll-x-none">
      {/* Barra Superior Litúrgica Adaptativa */}
      <nav className="sticky top-0 z-30 bg-background/95 dark:bg-[#121214]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#27272A] px-3 sm:px-4 py-2 sm:py-2.5 transition-colors w-full max-w-full overflow-x-hidden">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3 w-full min-w-0">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors py-1 px-2 rounded-xl hover:bg-black/5 dark:hover:bg-[#27272A]/50 active:scale-95 shrink-0"
          >
            <ChevronLeft size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
            <span className="hidden sm:inline">{cDict.back_to_altar || "Volver al Altar"}</span>
            <span className="sm:hidden font-serif">Altar</span>
          </Link>

          <div className="flex items-center gap-2 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setSanctuaryGuideOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] px-2 sm:px-2.5 py-1 rounded-xl hover:bg-black/5 dark:hover:bg-[#27272A]/50 transition-colors cursor-pointer active:scale-95 shrink-0"
              title={HOW_IT_WORKS_LABELS[locale] || HOW_IT_WORKS_LABELS.es}
            >
              <HelpCircle size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span className="hidden sm:inline">{HOW_IT_WORKS_LABELS[locale] || HOW_IT_WORKS_LABELS.es}</span>
            </button>
            <span className="hidden md:inline-flex text-xs sm:text-sm uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 items-center justify-center text-center leading-snug shadow-2xs shrink-0 break-words">
              <span>{cDict.title || "Custodia & Sostenimiento"}</span>
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 flex flex-col gap-8 sm:gap-10">
        {/* TARJETA FANTASMA — CENTRO DE MANDO EQUIPO LUMENPAX */}
        {isTeamDevice && (
          <div className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D] dark:border-[#D4AF37] rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-top-4">
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] text-2xl shrink-0 shadow-inner">
                  🛡️
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2 flex-wrap">
                    <span>🛡️ Centro de Mando — Equipo LumenPax</span>
                    <span className="text-xs font-sans font-bold bg-[#D4AF37] text-[#111113] px-2.5 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center justify-center text-center leading-snug">
                      Equipo
                    </span>
                  </h2>
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] mt-0.5 leading-relaxed">
                    Acceso búnker verificado: Difusión en 15 idiomas, moderación y telemetría litúrgica.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <Link
                  href={`/${locale}/admin`}
                  className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 text-center"
                >
                  <span>Ir al Centro de Mando</span>
                  <ExternalLink size={14} />
                </Link>
                <button
                  type="button"
                  onClick={handleLogoutTeam}
                  className="bg-[#EAE4D7] dark:bg-zinc-800 hover:bg-[#DDD6C8] dark:hover:bg-zinc-700 text-[#111113] dark:text-[#E4E4E7] font-medium px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer active:scale-95"
                >
                  Cerrar sesión de equipo
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Encabezado General */}
        <header className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/40 mb-2 shadow-inner">
            <Shield size={22} className="text-[#78530D] dark:text-[#E5C158]" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]">
            {cDict.sanctuary_stewardship || "Santuario & Sostenimiento"}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#27272A] dark:text-[#E4E4E7] font-serif italic max-w-lg mx-auto">
            {cDict.sanctuary_subtitle || "Preservando un espacio sagrado de comunión y oración sin publicidad ni algoritmos."}
          </p>
        </header>

        {/* a) SECCIÓN DE MISIÓN Y PRIVACIDAD (TRANSPARENCIA) */}
        <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#3F3F46] rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden transition-colors">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#78530D] dark:bg-[#D4AF37]" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
              {cDict.mission_title || "La Misión de LumenPax"}
            </h2>
          </div>

          <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans mb-6">
            {cDict.mission_desc || "Este altar digital nace para unir en oración a los católicos del mundo. Es un espacio libre de publicidad, algoritmos y recolección de datos personales. El anonimato de tus intenciones está protegido por diseño."}
          </p>

          <div className="pt-4 border-t border-[#D6CFC2] dark:border-[#3F3F46] flex flex-col gap-3">
            <span className="text-[15px] font-medium text-[#78530D] dark:text-[#E5C158] font-serif italic">
              {cDict.custody_fraternity || "• Custodia y fraternidad comunitaria"}
            </span>
            <a
              href="mailto:buzon@lumenpax.org"
              className="text-[15px] font-medium text-[#78530D] dark:text-[#E5C158] hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1.5"
            >
              <Mail size={15} className="text-[#78530D] dark:text-[#E5C158]" />
              <span>{cDict.custodian_suggestions || "Sugerencias a los custodios"}</span>
            </a>
          </div>
        </section>

        {/* b) BUZÓN OFICIAL DE SUGERENCIAS Y REPORTE DE ERRORES (VERSIÓN BETA ABIERTA EN 15 IDIOMAS) */}
        <section className="rounded-2xl border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#F3EFE6] dark:bg-[#18181B] p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6 animate-in fade-in">
          <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap border-b border-[#78530D]/25 dark:border-[#D4AF37]/30 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl shrink-0">✨</span>
              <div>
                <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] block">
                  {BETA_BANNER_TITLE[locale] || BETA_BANNER_TITLE.es}
                </span>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                  {SUGGESTION_BOX_LABELS[locale]?.title || SUGGESTION_BOX_LABELS.es.title}
                </h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold font-mono text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 shadow-xs">
              Beta 3.1 • Open
            </span>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#111113] dark:text-[#E4E4E7] font-serif">
            {BETA_BANNER_MESSAGE[locale] || BETA_BANNER_MESSAGE.es}
          </p>

          <div className="rounded-xl bg-white/80 dark:bg-[#202024]/90 border border-[#78530D]/35 dark:border-[#D4AF37]/40 p-4 sm:p-5 space-y-4 shadow-sm">
            {/* Selector de motivo */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setReportType("bug")}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 active:scale-95 text-center ${
                  reportType === "bug"
                    ? "bg-[#D4AF37] text-[#111113] shadow-sm font-bold"
                    : "bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#111113] dark:text-[#E4E4E7] border border-black/15 dark:border-white/15"
                }`}
              >
                <span>{SUGGESTION_BOX_LABELS[locale]?.bugPill || SUGGESTION_BOX_LABELS.es.bugPill}</span>
              </button>

              <button
                type="button"
                onClick={() => setReportType("suggestion")}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 active:scale-95 text-center ${
                  reportType === "suggestion"
                    ? "bg-[#D4AF37] text-[#111113] shadow-sm font-bold"
                    : "bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#111113] dark:text-[#E4E4E7] border border-black/15 dark:border-white/15"
                }`}
              >
                <span>{SUGGESTION_BOX_LABELS[locale]?.suggestionPill || SUGGESTION_BOX_LABELS.es.suggestionPill}</span>
              </button>
            </div>

            {/* Selector de área */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                {SUGGESTION_BOX_LABELS[locale]?.areaLabel || SUGGESTION_BOX_LABELS.es.areaLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {REPORT_AREAS.map((area) => {
                  const isSelected = reportArea === area.id;
                  const label = area.labels[locale] || area.labels.es;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setReportArea(area.id)}
                      className={`p-2.5 rounded-lg text-xs sm:text-sm font-medium text-left transition-all border cursor-pointer active:scale-98 break-words ${
                        isSelected
                          ? "bg-[#D4AF37]/25 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] font-bold shadow-xs"
                          : "bg-white dark:bg-[#18181B] border-black/15 dark:border-white/15 text-[#111113] dark:text-[#E4E4E7] hover:border-[#78530D]/40 dark:hover:border-[#D4AF37]/40"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Campo de texto libre */}
            <div className="space-y-1.5">
              <textarea
                rows={3}
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder={SUGGESTION_BOX_LABELS[locale]?.placeholder || SUGGESTION_BOX_LABELS.es.placeholder}
                className="w-full bg-white dark:bg-[#18181B] border border-black/15 dark:border-white/15 rounded-xl p-3 text-sm text-[#111113] dark:text-[#F4F4F5] placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] transition-colors resize-none shadow-inner"
              />
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleSendReportEmail}
                className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 text-center"
              >
                <Mail size={15} className="shrink-0" />
                <span>{SUGGESTION_BOX_LABELS[locale]?.sendBtn || SUGGESTION_BOX_LABELS.es.sendBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyOfficialEmail}
                className="px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-[#D4AF37]/20 border border-black/15 dark:border-white/15 text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] transition-all inline-flex items-center justify-center gap-2 cursor-pointer active:scale-98 text-center"
              >
                {isEmailCopied ? <Check size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" /> : <Copy size={14} className="shrink-0" />}
                <span>{isEmailCopied ? (SUGGESTION_BOX_LABELS[locale]?.copiedToast || "¡Copiado!") : (SUGGESTION_BOX_LABELS[locale]?.copyEmailBtn || "Copiar Correo Oficial")}</span>
              </button>
            </div>
          </div>
        </section>

        {/* c) y d) BOTÓN VOLUNTARIO DISCRETO Y RECUADRO INFORMATIVO DE CUSTODIOS (VERSIÓN BETA FUNDACIONAL) */}
        <section className="space-y-4">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowSupportNotice((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-[#78530D]/50 dark:border-[#D4AF37]/50 bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/10 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-sm sm:text-base tracking-wide transition-all shadow-sm hover:shadow-md cursor-pointer active:scale-98 text-center"
            >
              <span>{cDict.voluntary_support_btn || "🕯️ Deseo apoyar voluntariamente este Santuario"}</span>
            </button>
          </div>

          {showSupportNotice && (
            <div className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/60 dark:border-[#D4AF37]/60 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-[#78530D]/25 dark:border-[#D4AF37]/30 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Flame className="text-[#78530D] dark:text-[#D4AF37] shrink-0" size={20} />
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {cDict.community_custody || cDict.dialog_custody_title || "Compromiso de Custodio"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSupportNotice(false)}
                  className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
                  aria-label={cDict.close || "Cerrar"}
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3.5">
                <p className="text-sm sm:text-base leading-relaxed text-[#111113] dark:text-[#E4E4E7] font-serif">
                  {cDict.beta_foundational_notice}
                </p>

                {cDict.custody_desc && (
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans leading-relaxed pt-2 border-t border-[#D6CFC2]/60 dark:border-[#3F3F46]/60">
                    {cDict.custody_desc}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#78530D] dark:text-[#E5C158]">
                    <ShieldCheck size={15} />
                    <span>Santuario 100% Libre • Sin Publicidad • Privacidad Total</span>
                  </span>
                  <a
                    href="mailto:buzon@lumenpax.org"
                    className="inline-flex items-center gap-1.5 text-[#78530D] dark:text-[#E5C158] hover:underline font-semibold"
                  >
                    <Mail size={14} />
                    <span>buzon@lumenpax.org</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* GESTIÓN DE CUSTODIO ACTIVO (PARA DISPOSITIVOS CON LLAVE VINCULADA) */}
        {isCustodioActive && (
          <div className="space-y-8 animate-in fade-in">
              {/* Aviso Fraterno de Renovación Próxima para Custodios (72h antes o dentro de 3 días de gracia) */}
              {maxKeys === 15 && isRenewalWindow && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#D4AF37]/15 border-2 border-[#78530D] dark:border-[#D4AF37] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md animate-in fade-in">
                  <div className="flex items-start gap-3.5">
                    <span className="text-2xl shrink-0 mt-0.5">🕯️</span>
                    <div className="space-y-1">
                      <p className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-relaxed">
                        {RENEWAL_ALERT_LABELS[locale]?.message || RENEWAL_ALERT_LABELS.es.message}
                      </p>
                      {validUntil && (
                        <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                          {isGracePeriod ? "Período de gracia activo · " : "Vence: "}
                          {new Date(validUntil).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="w-full sm:w-auto shrink-0 bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] font-bold py-2 px-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs">
                    <Shield size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                    <span>Cobertura Activa · Lanzamiento</span>
                  </div>
                </div>
              )}

            {/* Tarjeta de Llave Activa Vinculada y Privilegios Litúrgicos */}
            <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/50 dark:border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#78530D] dark:via-[#D4AF37] to-transparent opacity-90" />

              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/35 dark:border-[#D4AF37]/35 flex items-center gap-1.5">
                  <Flame size={13} className="text-[#78530D] dark:text-[#D4AF37]" />
                  {custodyRole === "parish"
                    ? (cDict.pastoral_parish_ministry || "Ministerio Sacerdotal Parroquial")
                    : maxKeys === 0
                    ? (cDict.sustained_altar_fund || "Altar Sostenido · Fondo Fraterno")
                    : (cDict.silent_custody_active || "Custodia Silenciosa Activa")}
                </span>

                <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-serif italic">
                  {cDict.anonymous_protected || "100% Anónimo & Protegido"}
                </span>
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-2 flex items-center gap-2.5">
                  <span>{cDict.active_altar_title || "Tu Altar está en Comunión Sagrada"}</span>
                </h2>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {custodyRole === "parish"
                    ? (cDict.pastoral_altar_desc || "Este altar ejerce ministerio sacerdotal y parroquial y puede compartir llaves solemnes con sus fieles.")
                    : maxKeys === 0
                    ? (cDict.altar_sustained_desc || "Gozas de la comunión fraterna sostenida por un custodio. Todos los beneficios litúrgicos están encendidos en tu altar.")
                    : (cDict.custody_desc || "Gracias a tu fidelidad, este santuario permanece encendido y tus oraciones se custodian de forma perpetua.")}
                </p>
              </div>

              {/* Formulario semántico compatible con iCloud Keychain y Google Password Manager */}
              <form id="lumenpax-keychain-form" onSubmit={handleSaveKeychain} className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-[#27272A]/70 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block">
                      • {cDict.linked_custodian_key || "Llave de Custodio Vinculada"}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        name="lumenpax_key"
                        autoComplete="username"
                        value={activeCustodioKey || ""}
                        readOnly
                        aria-label="Llave de custodio"
                        className="font-mono text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] bg-transparent outline-none border-none p-0 cursor-default select-all"
                      />
                      <input
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        value={activeCustodioKey || ""}
                        readOnly
                        className="sr-only"
                        aria-hidden="true"
                        tabIndex={-1}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyText(activeCustodioKey || "")}
                      className="px-3 py-2 rounded-lg bg-[#EAE4D7] dark:bg-black/40 hover:bg-[#ded6c7] dark:hover:bg-black/60 border border-black/10 dark:border-white/15 text-[#78530D] dark:text-[#E5C158] transition-all cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-semibold active:scale-95"
                    >
                      {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowQrCode((prev) => !prev)}
                      className="px-3 py-2 rounded-lg bg-[#EAE4D7] dark:bg-black/40 hover:bg-[#ded6c7] dark:hover:bg-black/60 border border-black/5 dark:border-white/10 text-[#78540B] dark:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold active:scale-95"
                    >
                      <QrCode size={14} />
                      <span>{showQrCode ? (cDict.hide_qr || "Ocultar QR") : (cDict.show_qr || "Ver QR")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveKey}
                      className="px-2.5 py-2 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-red-600 dark:hover:text-red-400 transition-colors underline underline-offset-2 cursor-pointer"
                      title={cDict.unlink_title || "Desvincular esta llave de este dispositivo"}
                    >
                      {cDict.unlink || "Desvincular"}
                    </button>
                  </div>
                </div>

                {/* Botón para guardar en el llavero de iOS / Android */}
                <div className="pt-2 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/10 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]/50 text-xs sm:text-sm font-serif font-semibold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all cursor-pointer inline-flex items-center justify-center gap-2 shadow-xs active:scale-98"
                  >
                    <Shield size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                    <span>{cDict.keychain_save_btn || "Guardar llave en el llavero de mi teléfono"}</span>
                  </button>

                  {keychainSavedToast && (
                    <span className="text-xs sm:text-sm font-serif text-emerald-700 dark:text-emerald-400 flex items-center gap-1 animate-in fade-in">
                      <Check size={13} />
                      <span>{cDict.keychain_saved_toast || "Llave guardada en el llavero seguro de tu dispositivo"}</span>
                    </span>
                  )}
                </div>
              </form>

              {/* Código de vínculo familiar de emergencia (para usuarios con llave compartida) */}
              {maxKeys === 0 && (
                <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-sm font-serif text-[#111113] dark:text-[#F4F4F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-bold text-[#78530D] dark:text-[#E5C158] block">
                      {cDict.family_link_code_label || "Código de vínculo familiar:"} <span className="font-mono text-sm">{activeCustodioKey}</span>
                    </span>
                    <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] block leading-relaxed break-words">
                      ({cDict.family_link_code_desc || "Útil si tu familiar custodio necesita recuperar su altar en un teléfono nuevo"})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyText(activeCustodioKey || "")}
                    className="px-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 text-xs font-semibold text-[#78540B] dark:text-[#D4AF37] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer self-end sm:self-center"
                  >
                    {copiedKey ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                  </button>
                </div>
              )}

              {showQrCode && (
                <div className="pt-1">
                  <LiturgicalQrCode
                    value={activeCustodioKey || ""}
                    label={cDict.scan_qr_desc || "Escanea desde otro dispositivo para sincronizar tu altar de forma anónima"}
                  />
                </div>
              )}

              {/* Herramientas de Oración Activas en tu Altar */}
              <div className="rounded-xl bg-[#EAE4D7]/70 dark:bg-black/30 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3">
                <h4 className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                  <CheckCircle2 size={15} />
                  <span>{cDict.active_privileges_header || "Herramientas Activas en tu Altar:"}</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#111113] dark:text-[#F4F4F5]">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_candle || "Lámpara Votiva continua sin caducidad"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_intentions || "Hasta 3 intenciones activas simultáneas"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_audio || "Acompañamiento coral del Rosario"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_downloads || "Descargas litúrgicas diarias para estados"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_heritage || "Acervo sacro en alta resolución"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_monastic || "Modo Monástico de recogimiento nocturno"}</span>
                  </li>
                  <li className="flex items-center gap-2 sm:col-span-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span className="font-medium text-[#78530D] dark:text-[#E5C158]">{t.offlineSanctuary.benefit}</span>
                  </li>
                </ul>

                <div className="pt-2 border-t border-black/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setStatusModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-serif text-xs sm:text-sm font-bold uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-xs text-center"
                    title="Crear estados verticales 9:16 para WhatsApp y descargar fondos litúrgicos"
                  >
                    <Download size={15} className="text-[#78530D] dark:text-[#D4AF37]" />
                    <span>🎨 Crear Estado Litúrgico y Descargar Fondos</span>
                  </button>
                </div>
              </div>

              {/* Interruptor "Santuario sin Conexión (Offline)" para Custodios y Llaves */}
              <OfflineSanctuaryRow t={t} locale={locale} />
            </section>

            {/* VARIANTE C: Sacerdote / Ministerio Sacerdotal & Parroquias (role === 'parish') */}
            {custodyRole === "parish" && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/50 dark:border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Church size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                        {t.variantC.panelTitle(availableKeys, maxKeys)}
                      </h2>
                      <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                        {t.variantC.badge}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30">
                    {maxKeys >= 10000 ? "∞" : t.variantC.availableBadge(availableKeys, maxKeys)}
                  </span>
                </div>

                {reclaimedKeysNotice > 0 && (
                  <div className="p-4 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/50 dark:border-[#D4AF37]/50 text-[#78530D] dark:text-[#E4E4E7] text-sm leading-relaxed space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-[#111113] dark:text-[#F4F4F5]">
                      <Church size={15} className="text-[#78530D] dark:text-[#D4AF37]" />
                      <span>{t.variantC.pastoralRecycleNotice(reclaimedKeysNotice)}</span>
                    </div>
                  </div>
                )}

                <div className="rounded-xl bg-white/75 dark:bg-[#27272A]/60 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5">
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {t.variantC.panelClarification}
                  </p>

                  <div className="flex justify-between items-center text-sm font-medium text-[#111113] dark:text-[#F4F4F5]">
                    <span>{t.variantC.quotaLabel}</span>
                    <span className="text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                      {t.variantC.quotaStats(redeemedKeys, maxKeys)}
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${maxKeys > 0 ? (availableKeys / maxKeys) * 100 : 0}%` }}
                    />
                  </div>

                  <div className="flex items-stretch gap-2">
                    <ShareButton
                      title={t.shareTitle}
                      text={t.shareMessage}
                      url={`${typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                      onShareStart={() => handlePrepareShareKey()}
                      fallbackMessage={t.shareFallbackCopied}
                      disabled={isSharing || availableKeys <= 0}
                      className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3.5 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-sm break-words"
                    >
                      {isSharing ? <RefreshCw size={16} className="animate-spin shrink-0" /> : <Share2 size={16} className="shrink-0" />}
                      <span>
                        {availableKeys > 0
                          ? t.variantC.btnShareAvailable
                          : t.variantC.btnShareEmpty}
                      </span>
                    </ShareButton>
                    <button
                      type="button"
                      onClick={() => {
                        const origin = typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
                        const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                        setQrModalData({
                          isOpen: true,
                          title: cDict.pastoral_keys_title || "Llaves Parroquiales",
                          subtitle: dict?.Share?.qr_subtitle_default || cDict.pastoral_desc,
                          url: inviteUrl,
                        });
                      }}
                      disabled={availableKeys <= 0}
                      title={cDict.dialog_qr_label || "QR"}
                      className="px-3.5 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center text-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <QrCode size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span className="hidden sm:inline">QR</span>
                    </button>
                  </div>

                  {shareFeedback && (
                    <div
                      className={`p-3.5 rounded-xl text-sm leading-relaxed break-words ${
                        shareFeedback.type === "success"
                          ? "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
                          : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {shareFeedback.text}
                    </div>
                  )}
                </div>

                {/* Nota de reciclaje pastoral fraterno por inactividad */}
                <div className="rounded-xl bg-[#EAE4D7]/50 dark:bg-[#202024]/70 border border-[#78530D]/30 dark:border-[#D4AF37]/30 p-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                    <RefreshCw size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{t.variantC.pastoralInactivityNote}</span>
                  </div>
                </div>

                {/* Nota sobria sobre llaves familiares personales */}
                <div className="rounded-xl bg-[#EAE4D7]/60 dark:bg-[#202024] border border-[#78530D]/30 dark:border-[#D4AF37]/30 p-5 space-y-4">
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                    {t.variantC.personalNote}
                  </p>

                  <div className="pt-1">
                    <div className="inline-flex items-center justify-center text-center gap-2 py-2 px-3.5 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] text-sm font-semibold">
                      <Flame size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span>{cDict.beta_notice_title || cDict.beta_foundational_notice}</span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* PANEL DE CUSTODIO DONANTE ACTIVO (role === 'custodio' y max_keys > 0) */}
            {custodyRole !== "parish" && maxKeys > 0 && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Users size={16} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                        {t.donorPanel.availableHeader(availableKeys, maxKeys)}
                      </h2>
                      <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37]">
                        {t.donorPanel.badge}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30">
                    {maxKeys >= 10000 ? "∞" : t.donorPanel.availableBadge(availableKeys, maxKeys)}
                  </span>
                </div>

                <div className="rounded-xl bg-white/75 dark:bg-[#27272A]/60 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5">
                  <div className="flex justify-between items-center text-sm font-medium text-[#111113] dark:text-[#F4F4F5]">
                    <span>{t.donorPanel.quotaLabel}</span>
                    <span className="text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                      {maxKeys >= 10000 ? `${redeemedKeys} / ∞` : t.donorPanel.quotaStats(redeemedKeys, maxKeys)}
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${maxKeys > 0 ? (availableKeys / maxKeys) * 100 : 0}%` }}
                    />
                  </div>

                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {t.donorPanel.directUseReminder}
                  </p>
                </div>

                {/* Sub-tarjetas de los dos grupos: 5 Fijas Familiares y 10 Rotativas de 45 Días */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sub-tarjeta 1: 5 Llaves Familiares Fijas */}
                  <div className="rounded-xl bg-white/70 dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 break-words">
                          <Users size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{t.donorPanel.familyFixedTitle}</span>
                        </span>
                        <span className="text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0">
                          {fixedAvailable} / 5
                        </span>
                      </div>
                      <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                        {t.donorPanel.familyFixedDesc}
                      </p>
                      <div className="h-1.5 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${(fixedAvailable / 5) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-stretch gap-2 pt-2">
                      <ShareButton
                        title={t.shareTitle}
                        text={t.shareMessage}
                        url={`${typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                        onShareStart={() => handlePrepareShareKey("family_fixed")}
                        fallbackMessage={t.shareFallbackCopied}
                        disabled={isSharing || fixedAvailable <= 0}
                        className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-xs break-words"
                      >
                        {isSharing ? <RefreshCw size={15} className="animate-spin shrink-0" /> : <Share2 size={15} className="shrink-0" />}
                        <span>{t.donorPanel.familyFixedShare}</span>
                      </ShareButton>
                      <button
                        type="button"
                        onClick={() => {
                          const origin = typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
                          const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                          setQrModalData({
                            isOpen: true,
                            title: t.donorPanel.familyFixedTitle,
                            subtitle: t.donorPanel.familyFixedDesc,
                            url: inviteUrl,
                          });
                        }}
                        disabled={fixedAvailable <= 0}
                        title={cDict.dialog_qr_label || "QR"}
                        className="px-3 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <QrCode size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                      </button>
                    </div>
                  </div>

                  {/* Sub-tarjeta 2: 10 Llaves de Acompañamiento 45 Días */}
                  <div className="rounded-xl bg-white/70 dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 break-words">
                          <HeartHandshake size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{t.donorPanel.provisionalTitle}</span>
                        </span>
                        <span className="text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0">
                          {provisionalAvailable} / 10
                        </span>
                      </div>
                      <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                        {t.donorPanel.provisionalDesc}
                      </p>
                      <div className="h-1.5 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${(provisionalAvailable / 10) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-stretch gap-2 pt-2">
                      <ShareButton
                        title={t.shareTitle}
                        text={t.shareMessage}
                        url={`${typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                        onShareStart={() => handlePrepareShareKey("provisional_45d")}
                        fallbackMessage={t.shareFallbackCopied}
                        disabled={isSharing || provisionalAvailable <= 0}
                        className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-xs break-words"
                      >
                        {isSharing ? <RefreshCw size={15} className="animate-spin shrink-0" /> : <Share2 size={15} className="shrink-0" />}
                        <span>{t.donorPanel.provisionalShare}</span>
                      </ShareButton>
                      <button
                        type="button"
                        onClick={() => {
                          const origin = typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
                          const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                          setQrModalData({
                            isOpen: true,
                            title: t.donorPanel.provisionalTitle,
                            subtitle: t.donorPanel.provisionalDesc,
                            url: inviteUrl,
                          });
                        }}
                        disabled={provisionalAvailable <= 0}
                        title={cDict.dialog_qr_label || "QR"}
                        className="px-3 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <QrCode size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                      </button>
                    </div>
                  </div>
                </div>

                {shareFeedback && (
                  <div
                    className={`p-3.5 rounded-xl text-sm leading-relaxed break-words ${
                      shareFeedback.type === "success"
                        ? "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
                        : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                    }`}
                  >
                    {shareFeedback.text}
                  </div>
                )}

                {/* Sub-sección Mecenazgo Misionero & Fondo Fraterno */}
                <div className="rounded-xl bg-[#EAE4D7]/60 dark:bg-[#202024] border border-[#78530D]/40 dark:border-[#D4AF37]/40 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                      <Globe2 size={16} className="text-[#78530D] dark:text-[#E5C158]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5]">
                        {t.donorPanel.missionaryTitle}
                      </h3>
                      <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                        {t.donorPanel.missionarySubtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {t.donorPanel.missionaryDesc}
                  </p>

                  <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-[#18181B]/80 border border-[#E5DFD3] dark:border-[#3F3F46] space-y-3.5">
                    {/* Explicación en el selector numérico de donación de llaves */}
                    <div className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed font-serif italic bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 p-3 rounded-lg border border-[#78530D]/30 dark:border-[#D4AF37]/30">
                      <HeartHandshake size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{t.donorPanel.missionaryReflection}</span>
                    </div>

                    <label className="block text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                      {t.donorPanel.donateLabel}
                    </label>

                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min={1}
                        max={Math.max(1, availableKeys)}
                        value={donateKeysCount}
                        onChange={(e) => setDonateKeysCount(Math.max(1, Math.min(availableKeys, parseInt(e.target.value) || 1)))}
                        disabled={availableKeys <= 0 || isDonating}
                        className="w-24 bg-white dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] rounded-lg px-3 py-2 text-sm font-mono text-[#111113] dark:text-[#F4F4F5] text-center focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] disabled:opacity-50"
                      />
                      <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans">
                        {t.donorPanel.availableOf(availableKeys)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleDonateToMissionary}
                      disabled={isDonating || availableKeys <= 0}
                      className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 px-4 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 text-center"
                    >
                      {isDonating ? <RefreshCw size={14} className="animate-spin" /> : <Flame size={14} />}
                      <span>{isDonating ? t.donorPanel.donating : t.donorPanel.btnDonate}</span>
                    </button>

                    {donateFeedback && (
                      <div
                        className={`p-3 rounded-lg text-sm leading-relaxed ${
                          donateFeedback.type === "success"
                            ? "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
                            : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                        }`}
                      >
                        {donateFeedback.text}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Tarjeta de Respaldo Anónimo para usuario regular */}
        {userRestorationKey && !isCustodioActive && (
          <div className="p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-[#1f1f23] border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-xs animate-in fade-in">
            <div className="space-y-1">
              <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block">
                • {cDict.anonymous_backup_key_label || "Llave de Respaldo Anónimo del Altar"}
              </span>
              <span className="font-mono text-base font-bold text-[#111113] dark:text-[#F4F4F5]">
                {userRestorationKey}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveKeychain}
                className="py-2 px-3.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/15 dark:border-white/15 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 text-xs sm:text-sm font-serif font-semibold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Shield size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                <span>{cDict.keychain_save_btn || "Guardar en Llavero"}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyText(userRestorationKey)}
                className="py-2 px-3 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/15 dark:border-white/15 text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
              </button>
            </div>
          </div>
        )}

        {/* 6. SELECTOR GLOBAL DE 15 IDIOMAS DEL SANTUARIO */}
        <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#3F3F46] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/5 dark:border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/40 flex items-center justify-center shrink-0 shadow-2xs">
                <Globe2 size={20} className="text-[#D4AF37]" />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                  {dict?.Settings?.language || "Idioma del Santuario"}
                </h2>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans mt-0.5 leading-relaxed break-words">
                  {dict?.Settings?.language_subtitle || "Traduce la interfaz del santuario (15 idiomas) y el conmutador litúrgico en Latín."}
                </p>
              </div>
            </div>
            <div className="inline-flex items-center justify-center text-center flex-wrap gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-semibold">
              <span>{dict?.Settings?.live_15_badge || "15 idiomas vivos"}</span>
              <span className="opacity-60">•</span>
              <span>{dict?.Settings?.latin_liturgical_badge || "Latín Litúrgico"}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-1">
            {ORDERED_LOCALES.map((loc) => {
              const isCurrent = loc === locale;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    if (isCurrent) return;
                    try {
                      document.cookie = `NEXT_LOCALE=${loc}; path=/; max-age=31536000; SameSite=Lax`;
                      localStorage.setItem('lumenpax_locale', loc);
                    } catch {}
                    const segments = window.location.pathname.split('/').filter(Boolean);
                    if (segments.length > 0 && (SUPPORTED_LOCALES as readonly string[]).includes(segments[0])) {
                      segments[0] = loc;
                    } else {
                      segments.unshift(loc);
                    }
                    window.location.href = `/${segments.join('/')}`;
                  }}
                  className={`group relative p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isCurrent
                      ? "bg-[#D4AF37]/15 dark:bg-[#D4AF37]/10 border-[#D4AF37] shadow-sm ring-1 ring-[#D4AF37]/50"
                      : "bg-white/80 dark:bg-[#202024]/80 border-black/8 dark:border-white/8 hover:border-[#D4AF37]/50 hover:bg-white dark:hover:bg-[#27272A] hover:shadow-2xs"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      <span className="text-xl leading-none" role="img" aria-label={LOCALE_NAMES[loc]}>
                        {LOCALE_FLAGS[loc]}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-mono font-bold uppercase tracking-wider ${
                          isCurrent
                            ? "bg-[#D4AF37] text-[#111113]"
                            : "bg-black/5 dark:bg-white/10 text-[#3F3F46] dark:text-[#E4E4E7]"
                        }`}
                      >
                        {loc}
                      </span>
                    </div>
                    {isCurrent ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#78530D] dark:text-[#E5C158]">
                        <Check size={14} strokeWidth={3} className="text-[#78530D] dark:text-[#D4AF37]" />
                      </span>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-black/15 dark:bg-white/20 group-hover:bg-[#78530D]/60 dark:group-hover:bg-[#D4AF37]/60 transition-colors" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <span
                      className={`block font-serif text-sm sm:text-base font-bold leading-snug break-words ${
                        isCurrent ? "text-[#78530D] dark:text-[#E5C158]" : "text-[#111113] dark:text-[#F4F4F5]"
                      }`}
                    >
                      {LOCALE_NAMES[loc]}
                    </span>
                    <span className="block text-xs sm:text-sm font-sans text-[#3F3F46] dark:text-[#E4E4E7] mt-0.5 break-words leading-snug">
                      {LOCALE_SPANISH_NAMES[loc]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 7. TÉRMINOS LEGALES Y CONDICIONES (DISCLAIMER AL PIE) */}
        <footer className="pt-6 border-t border-[#D6CFC2] dark:border-[#3F3F46] text-center space-y-2">
          <p className="text-sm text-[#27272A] dark:text-[#E4E4E7] leading-relaxed font-sans max-w-xl mx-auto">
            {cDict.legal_disclaimer || "LumenPax es una plataforma devocional independiente. El compromiso de custodia es un acompañamiento voluntario que sostiene la infraestructura de este santuario digital."}
          </p>
          <p className="text-sm text-[#27272A] dark:text-[#E4E4E7] font-sans max-w-xl mx-auto leading-relaxed">
            <span>{cDict.legal_notice_prefix || "Al utilizar LumenPax o asumir un compromiso de Custodia, aceptas nuestros"}{" "}</span>
            <Link
              href={`/${locale}/legales#terminos`}
              className="text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors font-semibold"
            >
              {cDict.legal_terms_link || "Términos de Servicio"}
            </Link>{" "}
            <span>{cDict.legal_and || "y"}{" "}</span>
            <Link
              href={`/${locale}/legales#privacidad`}
              className="text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors font-semibold"
            >
              {cDict.legal_privacy_link || "Políticas de Privacidad"}
            </Link>{" "}
            <span className="opacity-60">•</span>{" "}
            <Link
              href={`/${locale}/legales#sostenimiento`}
              className="text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors font-semibold"
            >
              {cDict.legal_stewardship_link || "Aviso Legal & Sostenimiento"}
            </Link>
          </p>
        </footer>
      </div>

      {/* Modal Dialog Litúrgico para Custodia Nueva */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] text-[#111113] dark:text-[#F4F4F5] p-6 sm:p-7 rounded-2xl shadow-2xl">
          <DialogHeader className="text-left space-y-1">
            <DialogTitle className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2">
              {dialogType === "custodio" && (
                <>
                  <Flame className="text-[#78530D] dark:text-[#D4AF37]" size={22} />
                  <span>{cDict.dialog_custody_title || "Compromiso de Custodia"}</span>
                </>
              )}
            </DialogTitle>

            <DialogDescription className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans leading-relaxed">
              {cDict.dialog_custody_desc || "Tu compromiso permite mantener encendida la luz de este santuario digital."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 space-y-4 font-sans text-sm">
            {dialogType === "custodio" && (
              <div className="space-y-4">
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {cDict.dialog_unique_key_intro || "Se ha generado tu Llave Anónima de Respaldo. Guárdala en un lugar seguro para respaldar o sincronizar tu altar en cualquier dispositivo de forma 100% privada:"}
                </p>

                <div className="p-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                      {cDict.dialog_anonymous_key_label || "Tu Llave Anónima"}
                    </span>
                    <span className="font-mono text-base font-bold text-[#111113] dark:text-[#F4F4F5] block">
                      {activeCustodioKey || "LUMEN-CUSTODIO"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyText(activeCustodioKey || "LUMEN-CUSTODIO")}
                    className="p-2.5 rounded-lg bg-black/5 dark:bg-black/40 hover:bg-black/10 dark:hover:bg-black/60 border border-black/15 dark:border-white/15 text-[#78530D] dark:text-[#E5C158] transition-all cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
                  >
                    {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                  </button>
                </div>

                <LiturgicalQrCode
                  value={activeCustodioKey || "LUMEN-CUSTODIO"}
                  label={cDict.dialog_qr_label || "Escanea para respaldar o transferir tu llave"}
                />

                <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-sm text-[#111113] dark:text-[#F4F4F5] space-y-1.5">
                  <p className="font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                    <CheckCircle2 size={15} />
                    <span>{cDict.dialog_privileges_active || "Herramientas de Oración activas en este altar:"}</span>
                  </p>
                  <ul className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] list-disc list-inside space-y-1 pl-1">
                    <li>{cDict.privilege_candle || "Cirio encendido continuo sin caducidad de 7 días"}</li>
                    <li>{cDict.privilege_intentions || "Hasta 3 intenciones activas en oración simultánea"}</li>
                    <li>{cDict.benefit_family_keys || "Invitaciones fraternas ilimitadas para compartir con familiares y comunidad"}</li>
                    <li>{cDict.privilege_downloads || "Material descargable diario para estados"}</li>
                    <li>{cDict.privilege_heritage || "Acervo sacro en alta resolución"}</li>
                    <li>{cDict.privilege_monastic || "Modo Monástico nocturno"}</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className="w-full bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#ded6c7] dark:hover:bg-[#323238] text-[#111113] dark:text-[#F4F4F5] font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
            >
              {cDict.close || "Cerrar"}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* MODAL / GUÍA DEL SANTUARIO Y BENEFICIOS */}
      <SanctuaryGuideModal
        isOpen={sanctuaryGuideOpen}
        onClose={() => setSanctuaryGuideOpen(false)}
        locale={locale}
      />

      {/* MODAL LITÚRGICO DE CÓDIGO QR PARA PARROQUIAS Y GRUPOS */}
      <LiturgicalQrModal
        isOpen={qrModalData.isOpen}
        onClose={() => setQrModalData((prev) => ({ ...prev, isOpen: false }))}
        title={qrModalData.title}
        subtitle={qrModalData.subtitle}
        url={qrModalData.url}
      />

      {/* MODAL DE ESTADO LITÚRGICO E HISTORIAS 9:16 (BENEFICIO DE CUSTODIOS) */}
      <DailyStatusModal
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        locale={locale}
        dict={dict}
      />
    </main>
  );
}
