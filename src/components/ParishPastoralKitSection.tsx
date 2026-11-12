"use client";

import React, { useState } from "react";
import { Church, Mail, Copy, Check, ShieldCheck } from "lucide-react";

interface ParishPastoralKitSectionProps {
  locale?: string;
}

interface I18nParishKitText {
  badge: string;
  tagline: string;
  title: string;
  description: string;
  notice_title: string;
  notice_desc: string;
  label_parish: string;
  placeholder_parish: string;
  label_priest: string;
  placeholder_priest: string;
  label_contact: string;
  placeholder_contact: string;
  btn_submit: string;
  btn_copy: string;
  btn_copied: string;
  footer_notice: string;
  email: {
    fallback_parish: string;
    fallback_priest: string;
    fallback_contact: string;
    subject: (parish: string) => string;
    body: (params: { priest: string; parish: string; contact: string; lang: string }) => string;
  };
}

const I18N_PARISH_KIT: Record<string, I18nParishKitText> = {
  es: {
    badge: "100% Gratuito y Libre",
    tagline: "Ministerio Sacerdotal y Diocesano",
    title: "Acreditación y Kit Pastoral para Sacerdotes y Diócesis",
    description: "LumenPax pone a disposición de obispos, sacerdotes y párrocos un Kit Pastoral consagrado: afiches sagrados imprimibles en alta resolución con Código QR personalizado para carteleras de templos y enlaces de acogida fraterna para boletines y grupos parroquiales.",
    notice_title: "Proceso de Validación de Autenticidad:",
    notice_desc: "Para salvaguardar la santidad del ministerio presbiteral y evitar suplantaciones de identidad, la emisión de las credenciales y afiches oficiales pasa por una breve verificación previa de autenticidad con nuestro equipo de secretaría pastoral.",
    label_parish: "Nombre de la Parroquia o Diócesis",
    placeholder_parish: "Ej. Parroquia San José (Diócesis de...)",
    label_priest: "Nombre del Sacerdote / Párroco",
    placeholder_priest: "Ej. Pbro. Miguel Rodríguez",
    label_contact: "Correo Electrónico Parroquial Oficial o Teléfono de Contacto",
    placeholder_contact: "Ej. parroquia.sanjose@diocesis.org / +34 912 345 678",
    btn_submit: "Solicitar Acreditación y Kit Pastoral",
    btn_copy: "Copiar Solicitud",
    btn_copied: "Solicitud Copiada",
    footer_notice: "Atención y validación pastoral directa con nuestro equipo eclesial a través de alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Nombre de la Parroquia / Diócesis]",
      fallback_priest: "[Nombre del Sacerdote / Párroco]",
      fallback_contact: "[Correo Parroquial o Teléfono Oficial]",
      subject: (p) => `Solicitud de Acreditación Pastoral y Kit Sacerdotal — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Paz y bien, equipo pastoral de LumenPax:\n\nDeseo solicitar la acreditación oficial y el Kit Pastoral Sacerdotal con Código QR personalizado para nuestra comunidad parroquial o diocesana.\n\n• Sacerdote / Párroco solicitante: ${priest}\n• Parroquia o Diócesis: ${parish}\n• Contacto oficial de verificación: ${contact}\n• Idioma de correspondencia: ${lang}\n\nQuedamos a la espera de la confirmación eclesial y de la emisión de nuestro afiche sagrado imprimible para la cartelera del templo.`,
    },
  },
  en: {
    badge: "100% Free & Open",
    tagline: "Priestly & Diocesan Ministry",
    title: "Accreditation and Pastoral Kit for Priests & Dioceses",
    description: "LumenPax offers bishops, parish priests, and clergy a consecrated Pastoral Kit: high-resolution printable sacred posters with a personalized QR code for church noticeboards, along with fraternal welcome links for parish bulletins and community groups.",
    notice_title: "Authenticity Verification Process:",
    notice_desc: "To safeguard the sacred dignity of priestly ministry and prevent impersonation, the issuance of official credentials and posters undergoes a brief authenticity review by our pastoral team.",
    label_parish: "Parish or Diocese Name",
    placeholder_parish: "e.g., St. Joseph Parish (Diocese of...)",
    label_priest: "Parish Priest / Clergy Name",
    placeholder_priest: "e.g., Rev. Michael Rodriguez",
    label_contact: "Official Parish Email or Contact Phone",
    placeholder_contact: "e.g., parish.office@diocese.org / +1 (555) 123-4567",
    btn_submit: "Request Accreditation and Pastoral Kit",
    btn_copy: "Copy Application Email",
    btn_copied: "Application Copied",
    footer_notice: "Direct pastoral validation and care via alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Parish / Diocese Name]",
      fallback_priest: "[Parish Priest / Clergy Name]",
      fallback_contact: "[Official Parish Email or Phone]",
      subject: (p) => `Pastoral Accreditation & Clergy Kit Request — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Peace and all good, LumenPax Pastoral Team:\n\nI would like to request official accreditation and the Priestly Pastoral Kit with personalized QR Code for our parish or diocesan community.\n\n• Requesting Parish Priest / Clergy: ${priest}\n• Parish or Diocese: ${parish}\n• Official Verification Contact: ${contact}\n• Language of correspondence: ${lang}\n\nWe look forward to confirmation and receiving our printable sacred poster for the church bulletin board.`,
    },
  },
  pt: {
    badge: "100% Gratuito e Livre",
    tagline: "Ministério Sacerdotal e Diocesano",
    title: "Acreditação e Kit Pastoral para Sacerdotes e Dioceses",
    description: "O LumenPax disponibiliza aos bispos, sacerdotes e párocos um Kit Pastoral consagrado: cartazes sagrados para impressão em alta resolução com Código QR personalizado para murais paroquiais e links de acolhida fraterna para boletins e grupos da comunidade.",
    notice_title: "Processo de Verificação de Autenticidade:",
    notice_desc: "Para salvaguardar a santidade do ministério presbiteral e evitar usurpação de identidade, a emissão das credenciais e cartazes passa por uma breve conferência prévia da secretaria pastoral.",
    label_parish: "Nome da Paróquia ou Diocese",
    placeholder_parish: "Ex.: Paróquia São José (Diocese de...)",
    label_priest: "Nome do Sacerdote / Pároco",
    placeholder_priest: "Ex.: Pe. Miguel Rodrigues",
    label_contact: "E-mail Paroquial Oficial ou Telefone de Contato",
    placeholder_contact: "Ex.: paroquia.saojose@diocese.org / +55 (11) 98765-4321",
    btn_submit: "Solicitar Acreditação e Kit Pastoral",
    btn_copy: "Copiar Solicitação",
    btn_copied: "Solicitação Copiada",
    footer_notice: "Atendimento e validação pastoral direta através de alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Nome da Paróquia / Diocese]",
      fallback_priest: "[Nome do Sacerdote / Pároco]",
      fallback_contact: "[E-mail ou Telefone Oficial Paroquial]",
      subject: (p) => `Solicitação de Acreditação Pastoral e Kit Presbiteral — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Paz e bem, equipe pastoral do LumenPax:\n\nDesejo solicitar a acreditação oficial e o Kit Pastoral Sacerdotal com Código QR personalizado para a nossa comunidade paroquial ou diocesana.\n\n• Sacerdote / Pároco solicitante: ${priest}\n• Paróquia ou Diocese: ${parish}\n• Contato oficial de confirmação: ${contact}\n• Idioma de correspondência: ${lang}\n\nAguardamos a confirmação e o envio do cartaz sagrado imprimível para o mural de nossa igreja.`,
    },
  },
  it: {
    badge: "100% Gratuito e Libero",
    tagline: "Ministero Sacerdotale e Diocesano",
    title: "Accreditamento e Kit Pastorale per Sacerdoti e Diocesi",
    description: "LumenPax mette a disposizione di vescovi, sacerdoti e parroci un Kit Pastorale dedicato: poster sacri stampabili ad alta risoluzione con QR Code personalizzato per le bacheche parrocchiali e link di accoglienza fraterna per bollettini e gruppi.",
    notice_title: "Processo di Verifica dell'Autenticità:",
    notice_desc: "A tutela della dignità del ministero presbiterale e per prevenire sostituzioni di persona, il rilascio delle credenziali e dei poster ufficiali è subordinato a una breve verifica della segreteria pastorale.",
    label_parish: "Nome della Parrocchia o Diocesi",
    placeholder_parish: "Es. Parrocchia San Giuseppe (Diocesi di...)",
    label_priest: "Nome del Sacerdote / Parroco",
    placeholder_priest: "Es. Don Michele Rossi",
    label_contact: "Email Parrocchiale Ufficiale o Recapito Telefonico",
    placeholder_contact: "Es. parrocchia.sangiuseppe@diocesi.it / +39 06 1234567",
    btn_submit: "Richiedi Accreditamento e Kit Pastorale",
    btn_copy: "Copia Richiesta",
    btn_copied: "Richiesta Copiata",
    footer_notice: "Assistenza e validazione pastorale diretta tramite alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Nome della Parrocchia / Diocesi]",
      fallback_priest: "[Nome del Sacerdote / Parroco]",
      fallback_contact: "[Email o Telefono Ufficiale]",
      subject: (p) => `Richiesta di Accreditamento Pastorale e Kit Sacerdotale — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Pace e bene, team pastorale di LumenPax:\n\nDesidero richiedere l'accreditamento ufficiale e il Kit Pastorale Sacerdotale con QR Code personalizzato per la nostra comunità parrocchiale o diocesana.\n\n• Sacerdote / Parroco richiedente: ${priest}\n• Parrocchia o Diocesi: ${parish}\n• Contatto ufficiale di verifica: ${contact}\n• Lingua di corrispondenza: ${lang}\n\nRestiamo in attesa della conferma ecclesiale e dell'invio del poster sacro stampabile.`,
    },
  },
  fr: {
    badge: "100% Gratuit et Libre",
    tagline: "Ministère Sacerdotal et Diocésain",
    title: "Accréditation et Kit Pastoral pour Prêtres et Diocèses",
    description: "LumenPax met à la disposition des évêques, prêtres et curés un Kit Pastoral consacré : affiches sacrées imprimables en haute résolution avec QR Code personnalisé pour les panneaux d'affichage des églises et liens d'accueil fraternel pour les bulletins paroissiaux.",
    notice_title: "Processus de Validation d'Authenticité :",
    notice_desc: "Afin de préserver la sainteté du ministère presbytéral et d'éviter toute usurpation d'identité, la délivrance des accréditations officielles fait l'objet d'une rapide vérification par notre secrétariat pastoral.",
    label_parish: "Nom de la Paroisse ou du Diocèse",
    placeholder_parish: "Ex. Paroisse Saint-Joseph (Diocèse de...)",
    label_priest: "Nom du Prêtre / Curé",
    placeholder_priest: "Ex. Abbé Michel Dupont",
    label_contact: "Courriel Paroissial Officiel ou Téléphone de Contact",
    placeholder_contact: "Ex. paroisse.stjoseph@diocese.fr / +33 1 23 45 67 89",
    btn_submit: "Demander l'Accréditation et le Kit Pastoral",
    btn_copy: "Copier la Demande",
    btn_copied: "Demande Copiée",
    footer_notice: "Assistance et validation pastorale directe via alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Nom de la Paroisse / Diocèse]",
      fallback_priest: "[Nom du Prêtre / Curé]",
      fallback_contact: "[Courriel ou Téléphone Paroissial]",
      subject: (p) => `Demande d'Accréditation Pastorale et Kit Sacerdotal — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Paix et bien, équipe pastorale LumenPax :\n\nJe souhaite solliciter l'accréditation officielle et le Kit Pastoral avec QR Code personnalisé pour notre communauté paroissiale ou diocésaine.\n\n• Prêtre / Curé demandeur : ${priest}\n• Paroisse ou Diocèse : ${parish}\n• Contact officiel de vérification : ${contact}\n• Langue de correspondance : ${lang}\n\nDans l'attente de votre confirmation et de la réception de l'affiche sacrée à imprimer pour notre église.`,
    },
  },
  pl: {
    badge: "W 100% Bezpłatny i Otwarty",
    tagline: "Posługa Kapłańska i Diecezjalna",
    title: "Akredytacja i Zestaw Duszpasterski dla Kapłanów i Diecezji",
    description: "LumenPax udostępnia biskupom, kapłanom i proboszczom poświęcony Zestaw Duszpasterski: święte plakaty do druku w wysokiej rozdzielczości ze spersonalizowanym kodem QR do gablot kościelnych oraz braterskie linki powitalne do biuletynów i wspólnot parafialnych.",
    notice_title: "Proces Weryfikacji Autentyczności:",
    notice_desc: "W trosce o świętość posługi kapłańskiej oraz zapobieganie podszywaniu się pod duchownych, wydanie oficjalnych materiałów podlega krótkiej weryfikacji przez nasz sekretariat duszpasterski.",
    label_parish: "Nazwa Parafii lub Diecezji",
    placeholder_parish: "Np. Parafia św. Józefa (Diecezja...)",
    label_priest: "Imię i Nazwisko Kapłana / Proboszcza",
    placeholder_priest: "Np. Ks. Michał Kowalski",
    label_contact: "Oficjalny E-mail Parafialny lub Telefon Kontaktowy",
    placeholder_contact: "Np. kancelaria@parafia.pl / +48 22 123 45 67",
    btn_submit: "Poproś o Akredytację i Zestaw Duszpasterski",
    btn_copy: "Kopiuj Zgłoszenie",
    btn_copied: "Zgłoszenie Skopiowane",
    footer_notice: "Bezpośrednia opieka i weryfikacja duszpasterska pod adresem alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Nazwa Parafii / Diecezji]",
      fallback_priest: "[Imię i Nazwisko Kapłana / Proboszcza]",
      fallback_contact: "[Oficjalny E-mail lub Telefon]",
      subject: (p) => `Wniosek o Akredytację Duszpasterską i Zestaw Kapłański — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Pokój i dobro, Zespole Duszpasterski LumenPax:\n\nPragnę poprosić o oficjalną akredytację oraz Kapłański Zestaw Duszpasterski ze spersonalizowanym kodem QR dla naszej parafii lub diecezji.\n\n• Kapłan / Proboszcz wnioskujący: ${priest}\n• Parafia lub Diecezja: ${parish}\n• Oficjalny kontakt weryfikacyjny: ${contact}\n• Język korespondencji: ${lang}\n\nOczekujemy na potwierdzenie i udostępnienie plakatu do druku do gabloty kościelnej.`,
    },
  },
  de: {
    badge: "100% Kostenlos & Frei",
    tagline: "Priesterlicher & Diözesaner Dienst",
    title: "Akkreditierung und Pastorales Kit für Priester und Diözesen",
    description: "LumenPax stellt Bischöfen, Priestern und Pfarrern ein geweihtes pastorales Kit zur Verfügung: hochauflösende druckbare sakrale Plakate mit personalisiertem QR-Code für Kirchenanschlagtafeln und brüderliche Willkommens-Links für Pfarrbriefe und Gemeindegruppen.",
    notice_title: "Verfahren zur Echtheitsüberprüfung:",
    notice_desc: "Um die Würde des priesterlichen Dienstes zu schützen und Identitätsmissbrauch auszuschließen, erfolgt die Ausstellung offizieller Materialien nach kurzer Prüfung durch unser Pastoralsekretariat.",
    label_parish: "Name der Pfarrei oder Diözese",
    placeholder_parish: "Z.B. Pfarrei St. Josef (Bistum...)",
    label_priest: "Name des Priesters / Pfarrers",
    placeholder_priest: "Z.B. Pfr. Michael Schmidt",
    label_contact: "Offizielle Pfarr-E-Mail oder Telefonnummer",
    placeholder_contact: "Z.B. pfarramt.stjosef@bistum.de / +49 89 123456",
    btn_submit: "Akkreditierung und Pastorales Kit Anfordern",
    btn_copy: "Anfrage Kopieren",
    btn_copied: "Anfrage Kopiert",
    footer_notice: "Direkte pastorale Begleitung und Prüfung über alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Name der Pfarrei / Diözese]",
      fallback_priest: "[Name des Priesters / Pfarrers]",
      fallback_contact: "[Offizielle Kontakt-E-Mail oder Telefon]",
      subject: (p) => `Antrag auf Pastorale Akkreditierung und Priester-Kit — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Friede und Heil, Pastorales Team von LumenPax:\n\nIch möchte die offizielle Akkreditierung und das pastorale Kit mit individuellem QR-Code für unsere Pfarrei oder Diözese anfordern.\n\n• Antragstellender Priester / Pfarrer: ${priest}\n• Pfarrei oder Diözese: ${parish}\n• Offizieller Bestätigungskontakt: ${contact}\n• Korrespondenzsprache: ${lang}\n\nWir freuen uns auf die Bestätigung und das druckbare Plakat für den Schaukasten der Kirche.`,
    },
  },
  tl: {
    badge: "100% Libre at Bukas",
    tagline: "Paring at Pandiyosesis na Ministeryo",
    title: "Akreditasyon at Kagamitang Pastoral para sa mga Pari at Diyosesis",
    description: "Inihahandog ng LumenPax sa mga obispo, pari, at kura paroko ang isang sagradong Kagamitang Pastoral: mga maiimprintang poster sa mataas na resolusyon na may pasadyang QR Code para sa mga anunsyo sa simbahan at mga link ng pagtanggap para sa mga bulletin at samahang pamparokya.",
    notice_title: "Proseso ng Pagpapatunay ng Pagkakakilanlan:",
    notice_desc: "Upang mapangalagaan ang kabanalan ng ministeryo ng pagkapari at maiwasan ang panlilinlang, ang pagbibigay ng mga opisyal na poster at kagamitan ay sumasailalim sa maikling pagsusuri ng aming tanggapang pastoral.",
    label_parish: "Pangalan ng Parokya o Diyosesis",
    placeholder_parish: "Hal. Parokya ni San Jose (Diyosesis ng...)",
    label_priest: "Pangalan ng Pari / Kura Paroko",
    placeholder_priest: "Hal. Reb. Padre Miguel Rodriguez",
    label_contact: "Opisyal na Email ng Parokya o Telepono",
    placeholder_contact: "Hal. parokya.sanjose@diocesis.ph / +63 2 8123 4567",
    btn_submit: "Humingi ng Akreditasyon at Kagamitang Pastoral",
    btn_copy: "Kopyahin ang Kahilingan",
    btn_copied: "Nakopya ang Kahilingan",
    footer_notice: "Direktang ugnayan at pagpapatunay sa alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Pangalan ng Parokya / Diyosesis]",
      fallback_priest: "[Pangalan ng Pari / Kura Paroko]",
      fallback_contact: "[Opisyal na Email o Telepono]",
      subject: (p) => `Kahilingan para sa Akreditasyong Pastoral at Kagamitang Pangpari — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Kapayapaan at kabutihan, Pangkat Pastoral ng LumenPax:\n\nNais ko pong humiling ng opisyal na akreditasyon at Kagamitang Pastoral na may pasadyang QR Code para sa aming pamayanang pamparokya o pandiyosesis.\n\n• Humihiling na Pari / Kura: ${priest}\n• Parokya o Diyosesis: ${parish}\n• Opisyal na ugnayan sa pagpapatunay: ${contact}\n• Wika ng komunikasyon: ${lang}\n\nInaasahan po namin ang pagpapatibay at ang maiimprintang sagradong poster para sa paskilan ng aming simbahan.`,
    },
  },
  ko: {
    badge: "100% 무료 및 전면 개방",
    tagline: "사제 및 교구 사목 직무",
    title: "사제 및 교구를 위한 사목 공인 및 목회 키트",
    description: "LumenPax는 주교, 신부, 본당 주임사제를 위해 봉헌된 사목 키트를 제공합니다: 성당 게시판용 맞춤형 QR 코드가 포함된 고해상도 인쇄용 성화 포스터 및 본당 주보와 공동체 모임을 위한 형제적 환영 링크.",
    notice_title: "신원 확인 및 진위 검증 절차:",
    notice_desc: "사제 직무의 거룩함을 수호하고 사칭을 방지하기 위해, 공식 인증서 및 인쇄물 발급은 사목 사무국의 간단한 사전 신원 확인 후 진행됩니다.",
    label_parish: "본당 또는 교구명",
    placeholder_parish: "예: 성 요셉 성당 (서울대교구...)",
    label_priest: "사제 / 주임신부 성명",
    placeholder_priest: "예: 김 미카엘 신부",
    label_contact: "본당 공식 이메일 또는 연락처",
    placeholder_contact: "예: stjoseph@catholic.or.kr / 02-1234-5678",
    btn_submit: "사목 공인 및 목회 키트 신청",
    btn_copy: "신청서 복사",
    btn_copied: "신청서 복사 완료",
    footer_notice: "alianzas@lumenpax.org을 통해 사목 전담팀과 직접 확인 및 소통하실 수 있습니다.",
    email: {
      fallback_parish: "[본당 또는 교구명]",
      fallback_priest: "[사제 / 주임신부 성명]",
      fallback_contact: "[본당 공식 이메일 또는 연락처]",
      subject: (p) => `사목 공인 및 사제 키트 신청 — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `평화와 선, LumenPax 사목 전담팀 귀하:\n\n본당 또는 교구 공동체를 위한 공식 사목 공인 및 맞춤형 QR 코드가 포함된 사제 키트를 신청합니다.\n\n• 신청 사제 / 주임신부: ${priest}\n• 본당 또는 교구: ${parish}\n• 공식 확인 연락처: ${contact}\n• 서신 교환 언어: ${lang}\n\n성당 게시판용 인쇄 성화 포스터 발송 및 확인을 기다립니다.`,
    },
  },
  vi: {
    badge: "100% Miễn phí & Tự do",
    tagline: "Thừa tác vụ Linh mục & Giáo phận",
    title: "Xác thực & Bộ Công cụ Mục vụ dành cho Linh mục & Giáo phận",
    description: "LumenPax cung cấp cho các giám mục, linh mục và cha sở Bộ công cụ Mục vụ thánh hiến: áp phích thánh có thể in độ phân giải cao với Mã QR tùy chỉnh cho bảng thông báo nhà thờ và các liên kết đón tiếp huynh đệ cho bản tin giáo xứ.",
    notice_title: "Quy trình Xác thực Tính Trung thực:",
    notice_desc: "Để bảo vệ sự thánh thiêng của thiên chức linh mục và ngăn ngừa giả mạo, việc cấp chứng nhận và áp phích chính thức sẽ qua một bước thẩm tra ngắn từ ban mục vụ.",
    label_parish: "Tên Giáo xứ hoặc Giáo phận",
    placeholder_parish: "Vd: Giáo xứ Thánh Giuse (Giáo phận...)",
    label_priest: "Tên Linh mục / Cha sở",
    placeholder_priest: "Vd: Lm. Giuse Nguyễn Văn A",
    label_contact: "Email Chính thức của Giáo xứ hoặc Số Điện thoại",
    placeholder_contact: "Vd: giaoxu.giuse@giaophan.org / +84 28 1234 5678",
    btn_submit: "Đăng ký Xác thực & Bộ Công cụ Mục vụ",
    btn_copy: "Sao chép Đơn Đăng ký",
    btn_copied: "Đã sao chép Đơn",
    footer_notice: "Liên hệ và xác thực mục vụ trực tiếp qua alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Tên Giáo xứ / Giáo phận]",
      fallback_priest: "[Tên Linh mục / Cha sở]",
      fallback_contact: "[Email hoặc Điện thoại Chính thức]",
      subject: (p) => `Đơn Yêu cầu Xác thực Mục vụ & Bộ Công cụ Linh mục — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Bình an và Thiện hảo, Kính gửi Ban Mục vụ LumenPax:\n\nTôi xin đăng ký xác thực chính thức và Bộ Công cụ Mục vụ có Mã QR riêng cho cộng đoàn giáo xứ hoặc giáo phận.\n\n• Linh mục / Cha sở yêu cầu: ${priest}\n• Giáo xứ hoặc Giáo phận: ${parish}\n• Liên hệ xác minh chính thức: ${contact}\n• Ngôn ngữ thư từ: ${lang}\n\nChúng tôi rất mong nhận được xác nhận và áp phích thánh để in niêm yết tại nhà thờ.`,
    },
  },
  ml: {
    badge: "100% സൗജന്യവും തുറന്നതും",
    tagline: "പൗരോഹിത്യപരവും രൂപതാപരവുമായ ശുശ്രൂഷ",
    title: "വൈദികർക്കും രൂപതകൾക്കുമുള്ള അക്രഡിറ്റേഷനും പാസ്റ്ററൽ കിറ്റും",
    description: "മെത്രാന്മാർക്കും വൈദികർക്കും ഇടവക വികാരിമാർക്കുമായി ലുമെൻപാക്സ് സമർപ്പിത പാസ്റ്ററൽ കിറ്റ് ലഭ്യമാക്കുന്നു: ദേവാലയ നോട്ടീസ് ബോർഡുകൾക്കായി വ്യക്തിഗതമാക്കിയ ക്യുആർ കോഡുള്ള ഉയർന്ന റെസല്യൂഷൻ പ്രിന്റ് ചെയ്യാവുന്ന വിശുദ്ധ പോസ്റ്ററുകളും ഇടവക ബുള്ളറ്റിനുകൾക്കായുള്ള ലിങ്കുകളും.",
    notice_title: "ആധികാരികത പരിശോധനാ പ്രക്രിയ:",
    notice_desc: "പൗരോഹിത്യ ശുശ്രൂഷയുടെ പവിത്രത സംരക്ഷിക്കുന്നതിനും വ്യാജന്മാരെ തടയുന്നതിനുമായി, ഔദ്യോഗിക രേഖകളുടെ വിതരണം ഞങ്ങളുടെ പാസ്റ്ററൽ സെക്രട്ടേറിയറ്റിന്റെ പരിശോധനയ്ക്ക് വിധേയമാണ്.",
    label_parish: "ഇടവകയുടെയോ രൂപതയുടെയോ പേര്",
    placeholder_parish: "ഉദാ: സെന്റ് ജോസഫ് ഇടവക (രൂപത...)",
    label_priest: "വൈദികന്റെ / വികാരിയുടെ പേര്",
    placeholder_priest: "ഉദാ: ഫാ. തോമസ് ജോസഫ്",
    label_contact: "ഔദ്യോഗിക ഇടവക ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ നമ്പർ",
    placeholder_contact: "ഉദാ: parish@diocese.org / +91 484 1234567",
    btn_submit: "അക്രഡിറ്റേഷനും പാസ്റ്ററൽ കിറ്റിനും അപേക്ഷിക്കുക",
    btn_copy: "അപേക്ഷ പകർത്തുക",
    btn_copied: "അപേക്ഷ പകർത്തി",
    footer_notice: "alianzas@lumenpax.org വഴി നേരിട്ടുള്ള പാസ്റ്ററൽ പരിശോധനയും സഹായവും.",
    email: {
      fallback_parish: "[ഇടവകയുടെ / രൂപതയുടെ പേര്]",
      fallback_priest: "[വൈദികന്റെ / വികാരിയുടെ പേര്]",
      fallback_contact: "[ഔദ്യോഗിക ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ]",
      subject: (p) => `പാസ്റ്ററൽ അക്രഡിറ്റേഷനും വൈദിക കിറ്റിനുമുള്ള അപേക്ഷ — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `സമാധാനവും നന്മയും, ലുമെൻപാക്സ് പാസ്റ്ററൽ ടീം:\n\nഞങ്ങളുടെ ഇടവക/രൂപതാ സമൂഹത്തിനായി ക്യുആർ കോഡുള്ള വൈദിക പാസ്റ്ററൽ കിറ്റിനും ഔദ്യോഗിക അക്രഡിറ്റേഷനുമായി അപേക്ഷിക്കുന്നു.\n\n• അപേക്ഷിക്കുന്ന വൈദികൻ: ${priest}\n• ഇടവക അല്ലെങ്കിൽ രൂപത: ${parish}\n• ഔദ്യോഗിക പരിശോധനയ്ക്കുള്ള വിവരങ്ങൾ: ${contact}\n• ഭാഷ: ${lang}\n\nസ്ഥിരീകരണത്തിനും പ്രിന്റ് ചെയ്യാവുന്ന വിശുദ്ധ പോസ്റ്ററിനുമായി കാത്തിരിക്കുന്നു.`,
    },
  },
  id: {
    badge: "100% Gratis dan Terbuka",
    tagline: "Pelayanan Imamat & Keuskupan",
    title: "Akreditasi dan Paket Pastoral bagi Para Imam & Keuskupan",
    description: "LumenPax menyediakan bagi para uskup, imam, dan romo paroki sebuah Paket Pastoral yang dikuduskan: poster rohani resolusi tinggi siap cetak dengan Kode QR khusus untuk papan pengumuman gereja dan tautan sambutan persaudaraan untuk warta paroki.",
    notice_title: "Proses Verifikasi Keaslian:",
    notice_desc: "Demi menjaga kekudusan pelayanan imamat dan mencegah peniruan identitas, penerbitan kredensial resmi melalui peninjauan singkat oleh tim sekretariat pastoral kami.",
    label_parish: "Nama Paroki atau Keuskupan",
    placeholder_parish: "Contoh: Paroki Santo Yosef (Keuskupan...)",
    label_priest: "Nama Imam / Romo Paroki",
    placeholder_priest: "Contoh: Romo Yohanes Prabowo, Pr",
    label_contact: "Surel Resmi Paroki atau Nomor Telepon Kontak",
    placeholder_contact: "Contoh: sekretariat@paroki.org / +62 21 1234567",
    btn_submit: "Ajukan Akreditasi dan Paket Pastoral",
    btn_copy: "Salin Pengajuan",
    btn_copied: "Pengajuan Disalin",
    footer_notice: "Layanan dan verifikasi pastoral langsung melalui alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Nama Paroki / Keuskupan]",
      fallback_priest: "[Nama Imam / Romo Paroki]",
      fallback_contact: "[Surel atau Telepon Resmi Paroki]",
      subject: (p) => `Permohonan Akreditasi Pastoral & Paket Imamat — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Salam damai dan kebaikan, Tim Pastoral LumenPax:\n\nSaya ingin mengajukan akreditasi resmi dan Paket Pastoral Imam dengan Kode QR khusus untuk komunitas paroki atau keuskupan kami.\n\n• Imam / Romo pemohon: ${priest}\n• Paroki atau Keuskupan: ${parish}\n• Kontak resmi verifikasi: ${contact}\n• Bahasa korespondensi: ${lang}\n\nKami menantikan konfirmasi dan pengiriman poster rohani siap cetak untuk papan pengumuman gereja kami.`,
    },
  },
  sw: {
    badge: "Bure 100% na Wazi",
    tagline: "Huduma ya Kikuhani na ya Kidiosisi",
    title: "Uidhinishaji na Zana za Kichungaji kwa Mapadre na Majimbo",
    description: "LumenPax inawapa maaskofu, mapadre na maparoko Zana ya Kichungaji iliyowekwa wakfu: mabango matakatifu ya kuchapishwa yenye ubora wa juu yakiwa na Msimbo wa QR wa kibinafsi kwa ajili ya mbao za matangazo ya kanisani na viungo vya ukaribisho wa kidugu.",
    notice_title: "Mchakato wa Kuthibitisha Ukweli:",
    notice_desc: "Ili kulinda utakatifu wa huduma ya kipadre na kuzuia ulaghai, utoaji wa stakabadhi rasmi hupitia uhakiki mfupi na timu yetu ya kichungaji.",
    label_parish: "Jina la Parokia au Jimbo",
    placeholder_parish: "Mfano: Parokia ya Mtakatifu Yosefu (Jimbo la...)",
    label_priest: "Jina la Padre / Paroko",
    placeholder_priest: "Mfano: Padre Yohana Mwamba",
    label_contact: "Barua Pepe Rasmi ya Parokia au Nambari ya Simu",
    placeholder_contact: "Mfano: parokia@jimbo.org / +255 22 123 4567",
    btn_submit: "Omba Uidhinishaji na Zana za Kichungaji",
    btn_copy: "Nakili Maombi",
    btn_copied: "Maombi Yamenakiliwa",
    footer_notice: "Uthibitisho na huduma ya kichungaji ya moja kwa moja kupitia alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Jina la Parokia / Jimbo]",
      fallback_priest: "[Jina la Padre / Paroko]",
      fallback_contact: "[Barua Pepe Rasmi au Simu ya Parokia]",
      subject: (p) => `Maombi ya Uidhinishaji wa Kichungaji na Zana za Kipadre — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Amani na wema, Timu ya Kichungaji ya LumenPax:\n\nNingependa kuomba uidhinishaji rasmi na Zana za Kipadre zenye Msimbo wa QR wa kibinafsi kwa ajili ya parokia au jimbo letu.\n\n• Padre / Paroko anayeomba: ${priest}\n• Parokia au Jimbo: ${parish}\n• Mawasiliano rasmi ya uhakiki: ${contact}\n• Lugha ya mawasiliano: ${lang}\n\nTunasubiri uthibitisho na kupokea bango takatifu la kuchapisha kanisani.`,
    },
  },
  hr: {
    badge: "100% Besplatno i Slobodno",
    tagline: "Svećenička i Biskupijska Služba",
    title: "Akreditacija i Pastoralni Komplet za Svećenike i Biskupije",
    description: "LumenPax stavlja na raspolaganje biskupima, svećenicima i župnicima posvećeni Pastoralni Komplet: tiskane sakralne plakate visoke rezolucije s prilagođenim QR kodom za župne oglasne ploče i bratske poveznice dobrodošlice za župne listiće.",
    notice_title: "Postupak Provjere Vjerodostojnosti:",
    notice_desc: "Kako bi se očuvalo dostojanstvo svećeničkog služenja i spriječilo lažno predstavljanje, izdavanje službenih materijala prolazi kroz kratku provjeru našeg pastoralnog tajništva.",
    label_parish: "Naziv Župe ili Biskupije",
    placeholder_parish: "Npr. Župa sv. Josipa (Biskupija...)",
    label_priest: "Ime Svećenika / Župnika",
    placeholder_priest: "Npr. Vlč. Ivan Horvat",
    label_contact: "Službena Župna E-pošta ili Telefon",
    placeholder_contact: "Npr. zupa.svjosip@biskupija.hr / +385 1 1234 567",
    btn_submit: "Zatražite Akreditaciju i Pastoralni Komplet",
    btn_copy: "Kopiraj Zahtjev",
    btn_copied: "Zahtjev Kopiran",
    footer_notice: "Izravna pastoralna provjera i podrška na alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Naziv Župe / Biskupije]",
      fallback_priest: "[Ime Svećenika / Župnika]",
      fallback_contact: "[Službena E-pošta ili Telefon]",
      subject: (p) => `Zahtjev za Pastoralnu Akreditaciju i Svećenički Komplet — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Mir i dobro, Pastoralni Tim LumenPax:\n\nŽelim zatražiti službenu akreditaciju i Pastoralni Komplet s prilagođenim QR kodom za našu župnu ili biskupijsku zajednicu.\n\n• Svećenik / Župnik podnositelj: ${priest}\n• Župa ili Biskupija: ${parish}\n• Službeni kontakt za provjeru: ${contact}\n• Jezik komunikacije: ${lang}\n\nRadujemo se potvrdi i primitku sakralnog plakata za oglasnu ploču crkve.`,
    },
  },
  ht: {
    badge: "100% Gratis ak Lib",
    tagline: "Ministè Sasèdotal ak Dyosèz",
    title: "Akreditasyon ak Twous Pastoral pou Prèt ak Dyosèz",
    description: "LumenPax mete a dispozisyon evèk, prèt ak kire yo yon Twous Pastoral konsakre: afich sakre printable an wo rezolisyon avèk Kòd QR pèsonalize pou tablo afichaj legliz yo ak lyen akeyi fratènèl pou bilten pawas yo.",
    notice_title: "Pwosesis Validasyon Otantisite:",
    notice_desc: "Pou pwoteje senbòl ministè prèt la epi evite fo idantite, emisyon afich ak dokiman ofisyèl yo pase anba yon ti verifikasyon sekretarya pastoral nou an.",
    label_parish: "Non Pawas oswa Dyosèz la",
    placeholder_parish: "Eg. Pawas Sen Jozèf (Dyosèz...)",
    label_priest: "Non Prèt la / Kire a",
    placeholder_priest: "Eg. Pè Jan Michel",
    label_contact: "Imèl Ofisyèl Pawas la oswa Nimewo Telefòn",
    placeholder_contact: "Eg. pawas.senjozef@dyosez.ht / +509 3123 4567",
    btn_submit: "Mande Akreditasyon ak Twous Pastoral",
    btn_copy: "Kopye Demann lan",
    btn_copied: "Demann Kopye",
    footer_notice: "Sèvis ak verifikasyon pastoral dirèk nan alianzas@lumenpax.org.",
    email: {
      fallback_parish: "[Non Pawas / Dyosèz la]",
      fallback_priest: "[Non Prèt / Kire a]",
      fallback_contact: "[Imèl oswa Telefòn Ofisyèl Pawas la]",
      subject: (p) => `Demann Akreditasyon Pastoral ak Twous Sasèdotal — ${p}`,
      body: ({ priest, parish, contact, lang }) =>
        `Lapè ak tout byen, Ekip Pastoral LumenPax:\n\nMwen ta renmen mande akreditasyon ofisyèl ak Twous Pastoral Sasèdotal avèk Kòd QR pèsonalize pou kominote pawas oswa dyosèz nou an.\n\n• Prèt / Kire k ap fè demann lan: ${priest}\n• Pawas oswa Dyosèz: ${parish}\n• Kontak ofisyèl pou verifikasyon: ${contact}\n• Lang korespondans: ${lang}\n\nN ap tann konfimasyon an ak afich sakre printable la pou afiche nan legliz la.`,
    },
  },
};

export default function ParishPastoralKitSection({
  locale = "es",
}: ParishPastoralKitSectionProps) {
  const t = I18N_PARISH_KIT[locale] || I18N_PARISH_KIT.es;

  const [parishName, setParishName] = useState<string>("");
  const [priestName, setPriestName] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const cleanParish = parishName.trim() || t.email.fallback_parish;
  const cleanPriest = priestName.trim() || t.email.fallback_priest;
  const cleanContact = contactInfo.trim() || t.email.fallback_contact;

  const emailSubject = t.email.subject(parishName.trim() || cleanParish);
  const emailBody = t.email.body({
    priest: cleanPriest,
    parish: cleanParish,
    contact: cleanContact,
    lang: locale.toUpperCase(),
  });

  const mailtoUrl = `mailto:alianzas@lumenpax.org?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyRequest = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`Para: alianzas@lumenpax.org\nAsunto: ${emailSubject}\n\n${emailBody}`)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        })
        .catch(() => {});
    }
  };

  return (
    <section className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D] dark:border-[#D4AF37] rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#78530D] dark:via-[#D4AF37] to-transparent opacity-90" />

      {/* Cabecera */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0">
            <Church size={22} className="text-[#78530D] dark:text-[#D4AF37]" />
          </div>
          <div>
            <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-0.5 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-block break-words">
              {t.badge}
            </span>
          </div>
        </div>
        <span className="text-sm font-serif italic text-[#3F3F46] dark:text-[#E4E4E7]">
          {t.tagline}
        </span>
      </div>

      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-2 break-words">
          {t.title}
        </h2>
        <p className="text-base text-[#111113] dark:text-[#E4E4E7] leading-relaxed font-serif">
          {t.description}
        </p>
      </div>

      {/* AVISO DE VALIDACIÓN Y SALVAGUARDA SACERDOTAL */}
      <div className="p-4 rounded-xl bg-white/75 dark:bg-[#202024]/75 border border-[#78530D]/35 dark:border-[#D4AF37]/35 flex items-start gap-3">
        <ShieldCheck size={20} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
        <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed font-sans">
          <strong className="text-[#111113] dark:text-[#F4F4F5] font-semibold">{t.notice_title} </strong>
          {t.notice_desc}
        </p>
      </div>

      {/* FORMULARIO DE SOLICITUD DE ACREDITACIÓN */}
      <div className="p-5 sm:p-6 rounded-xl bg-white/75 dark:bg-[#121214]/75 border border-[#D6CFC2] dark:border-[#27272A] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] block mb-1.5">
              {t.label_parish}
            </label>
            <input
              type="text"
              placeholder={t.placeholder_parish}
              value={parishName}
              onChange={(e) => setParishName(e.target.value)}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1c1f] text-sm text-[#111113] dark:text-[#F4F4F5] font-sans focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] block mb-1.5">
              {t.label_priest}
            </label>
            <input
              type="text"
              placeholder={t.placeholder_priest}
              value={priestName}
              onChange={(e) => setPriestName(e.target.value)}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1c1f] text-sm text-[#111113] dark:text-[#F4F4F5] font-sans focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]"
            />
          </div>
        </div>

        <div>
          <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] block mb-1.5">
            {t.label_contact}
          </label>
          <input
            type="text"
            placeholder={t.placeholder_contact}
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            className="w-full py-2.5 px-3.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1c1f] text-sm text-[#111113] dark:text-[#F4F4F5] font-sans focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]"
          />
        </div>

        {/* Botones de Acción */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={mailtoUrl}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 inline-flex items-center justify-center gap-2 cursor-pointer text-center break-words"
          >
            <Mail size={16} className="shrink-0" />
            <span>{t.btn_submit}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyRequest}
            className="py-3 px-4 rounded-xl border border-black/15 dark:border-white/15 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 bg-black/5 dark:bg-white/5 text-[#111113] dark:text-[#F4F4F5] transition-all text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 text-center"
          >
            {copied ? <Check size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" /> : <Copy size={14} className="shrink-0" />}
            <span>{copied ? t.btn_copied : t.btn_copy}</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans text-center leading-relaxed">
          {t.footer_notice}
        </p>
      </div>
    </section>
  );
}
