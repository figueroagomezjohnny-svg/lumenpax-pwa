"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Handshake,
  Search,
  ExternalLink,
  Plus,
  Mail,
  Copy,
  Check,
  Building2,
  GraduationCap,
  Church,
  Users,
  Eye,
  EyeOff,
  Clock,
  Sparkles,
  Download,
  Upload,
  ArrowRight,
  ShieldCheck,
  SendHorizontal,
  Printer,
  Share2,
} from "lucide-react";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import {
  getInstitutionalCrmAction,
  createInstitutionalLeadAction,
  updateInstitutionalLeadAction,
  logInstitutionContactedAction,
  type InstitutionalCrmRecord
} from "@/app/[locale]/admin/actions";
import { SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, type SupportedLocale } from "@/i18n";

// Búsquedas pre-traducidas en 15 idiomas para prospección institucional
const SEARCH_QUERIES_BY_LANG: Record<string, {
  seminary: string;
  university: string;
  school: string;
  diocese: string;
  movement: string;
}> = {
  es: {
    seminary: "Seminarios mayores católicos",
    university: "Universidades católicas",
    school: "Colegios católicos",
    diocese: "Diócesis y cancillerías católicas",
    movement: "Pastoral juvenil católica y movimientos"
  },
  en: {
    seminary: "Catholic major seminaries",
    university: "Catholic universities and colleges",
    school: "Catholic high schools",
    diocese: "Catholic dioceses and chanceries",
    movement: "Catholic youth ministry and movements"
  },
  pt: {
    seminary: "Seminários maiores católicos",
    university: "Universidades católicas",
    school: "Colégios católicos",
    diocese: "Dioceses católicas",
    movement: "Pastoral juvenil católica"
  },
  it: {
    seminary: "Seminari maggiori cattolici",
    university: "Università cattoliche",
    school: "Istituti scolastici cattolici",
    diocese: "Diocesi cattoliche e cancellerie",
    movement: "Pastorale giovanile cattolica"
  },
  fr: {
    seminary: "Grands séminaires catholiques",
    university: "Universités catholiques",
    school: "Établissements scolaires catholiques",
    diocese: "Diocèses catholiques",
    movement: "Pastorale des jeunes catholiques"
  },
  pl: {
    seminary: "Wyższe seminaria duchowne",
    university: "Katolickie uniwersytety",
    school: "Szkoły katolickie",
    diocese: "Diecezje katolickie",
    movement: "Duszpasterstwo młodzieży katolickiej"
  },
  de: {
    seminary: "Katholische Priesterseminare",
    university: "Katholische Universitäten",
    school: "Katholische Gymnasien und Schulen",
    diocese: "Katholische Bistümer und Diözesen",
    movement: "Katholische Jugendseelsorge"
  },
  tl: {
    seminary: "Seminaryo Katoliko para sa mga Pari",
    university: "Pamantasang Katoliko",
    school: "Paaralang Katoliko",
    diocese: "Diyosesis ng Simbahang Katolika",
    movement: "Pastoral ng Kabataang Katoliko"
  },
  ml: {
    seminary: "കത്തോലിക്കാ മേജർ സെമിനാരികൾ",
    university: "കത്തോലിക്കാ സർവ്വകലാശാലകൾ",
    school: "കത്തോലിക്കാ വിദ്യാലയങ്ങൾ",
    diocese: "കത്തോലിക്കാ രൂപതകൾ",
    movement: "കത്തോലിക്കാ യുവജന കൂട്ടായ്മകൾ"
  },
  id: {
    seminary: "Seminari Tinggi Katolik calon imam",
    university: "Universitas Katolik",
    school: "Sekolah Menengah Katolik",
    diocese: "Keuskupan Katolik di Indonesia",
    movement: "Pastoral Kaum Muda Katolik (OMK)"
  },
  vi: {
    seminary: "Đại Chủng Viện đào tạo linh mục Công Giáo",
    university: "Đại Học Công Giáo",
    school: "Trường Học Công Giáo",
    diocese: "Tòa Giám Mục và Giáo Phận Công Giáo",
    movement: "Mục Vụ Giới Trẻ Công Giáo"
  },
  ko: {
    seminary: "가톨릭 대신학교 성직자 양성",
    university: "가톨릭 대학교",
    school: "가톨릭 고등학교 및 사립학교",
    diocese: "한국 천주교 교구청",
    movement: "가톨릭 청년사목 및 청소년사목"
  },
  sw: {
    seminary: "Seminari Kuu za Kikatoliki za Malezi ya Mapadre",
    university: "Vyuo Vikuu vya Kikatoliki",
    school: "Shule za Sekondari za Kikatoliki",
    diocese: "Majimbo ya Kanisa Katoliki",
    movement: "Utume wa Vijana Wakatoliki (VIWAWA)"
  },
  hr: {
    seminary: "Katolička bogoslovna sjemeništa",
    university: "Katolička sveučilišta i fakulteti",
    school: "Katoličke klasične gimnazije",
    diocese: "Katoličke biskupije i nadbiskupije",
    movement: "Pastoral mladih Katoličke Crkve"
  },
  ht: {
    seminary: "Gran Semenè Katolik pou fòmasyon pè",
    university: "Inivèsite Katolik Dayiti",
    school: "Lekòl ak Kolèj Katolik",
    diocese: "Evèche ak Diyosèz Katolik",
    movement: "Pastoral Jenès Katolik"
  }
};

// Modelos de Cartas Oficiales en 15 Idiomas con Espejo Fiel en Español
type TemplateId = "seminary" | "pastoral_youth" | "diocese" | "responder_followup";

interface EmailTemplate {
  title: string;
  subject: string;
  subjectEs: string;
  body: string;
  bodyEs: string;
}

const EMAIL_TEMPLATES: Record<TemplateId, Record<string, EmailTemplate>> = {
  seminary: {
    es: {
      title: "Modelo A: Seminarios Mayores y Facultades Teológicas",
      subject: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverendo Padre Rector y Formadores:

Paz y bien en Cristo Jesús.

Nos dirigimos a su comunidad formativa desde LumenPax (www.lumenpax.org), santuario litúrgico digital abierto al servicio de la Iglesia Católica Universal, libre de algoritmos, publicidad y muros de pago.

Deseamos poner a disposición de los seminaristas y profesores un programa de Mecenazgo Institucional para implementar de forma 100% gratuita y sostenida nuestras herramientas devocionales: el rezo meditado del Santo Rosario con conmutador litúrgico en Latín, el Devocionario íntegro con las 12 oraciones fundamentales del Catecismo y el Martirologio Romano de los 365 días del año litúrgico.

A través de nuestro programa de bienhechores, su seminario puede ser apadrinado sin ningún costo operativo ni requerimiento de datos personales.

Quedamos a su fraterna disposición para coordinar una presentación virtual o enviarles el Kit Pastoral para su capilla y biblioteca.

En comunión de oraciones,
Secretaría de Alianzas y Mecenazgo Litúrgico
LumenPax · Altar Litúrgico Digital`,
      bodyEs: `Reverendo Padre Rector y Formadores:

Paz y bien en Cristo Jesús.

Nos dirigimos a su comunidad formativa desde LumenPax (www.lumenpax.org), santuario litúrgico digital abierto al servicio de la Iglesia Católica Universal, libre de algoritmos, publicidad y muros de pago.

Deseamos poner a disposición de los seminaristas y profesores un programa de Mecenazgo Institucional para implementar de forma 100% gratuita y sostenida nuestras herramientas devocionales: el rezo meditado del Santo Rosario con conmutador litúrgico en Latín, el Devocionario íntegro con las 12 oraciones fundamentales del Catecismo y el Martirologio Romano de los 365 días del año litúrgico.

A través de nuestro programa de bienhechores, su seminario puede ser apadrinado sin ningún costo operativo ni requerimiento de datos personales.

Quedamos a su fraterna disposición para coordinar una presentación virtual o enviarles el Kit Pastoral para su capilla y biblioteca.

En comunión de oraciones,
Secretaría de Alianzas y Mecenazgo Litúrgico
LumenPax · Altar Litúrgico Digital`
    },
    en: {
      title: "Model A: Major Seminaries & Theological Faculties",
      subject: "Formative Proposal & Digital Liturgical Patronage — LumenPax for Seminaries",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverend Father Rector and Faculty Formators:

Peace and all good in Christ Jesus.

We reach out to your seminary community from LumenPax (www.lumenpax.org), a free and open digital liturgical sanctuary serving the Universal Catholic Church, completely devoid of algorithms, commercial advertising, and paywalls.

We would be honored to provide your seminarians and faculty with an Institutional Patronage program, enabling full, sustained access to our sacred devotional aids: the meditated Holy Rosary with Latin liturgical switcher, the complete Devotional containing the 12 Fundamental Prayers of the Catechism, and the 365-day Roman Martyrology.

Through our network of generous Catholic benefactors, your seminary can be fully sponsored with zero financial overhead and without any requirement for personal accounts or user emails.

We remain at your fraternal service to schedule a brief virtual introduction or supply a bespoke Pastoral Kit for your chapel bulletin board.

In prayerful communion,
Secretariat for Alliances and Liturgical Patronage
LumenPax · Digital Liturgical Sanctuary`,
      bodyEs: `Reverendo Padre Rector y Formadores:

Paz y bien en Cristo Jesús.

Nos dirigimos a su comunidad formativa desde LumenPax (www.lumenpax.org), santuario litúrgico digital abierto al servicio de la Iglesia Católica Universal, libre de algoritmos, publicidad y muros de pago.

Deseamos poner a disposición de los seminaristas y profesores un programa de Mecenazgo Institucional para implementar de forma 100% gratuita y sostenida nuestras herramientas devocionales: el rezo meditado del Santo Rosario con conmutador litúrgico en Latín, el Devocionario íntegro con las 12 oraciones fundamentales del Catecismo y el Martirologio Romano de los 365 días del año litúrgico.

A través de nuestro programa de bienhechores, su seminario puede ser apadrinado sin ningún costo operativo ni requerimiento de datos personales.

Quedamos a su fraterna disposición para coordinar una presentación virtual o enviarles el Kit Pastoral para su capilla y biblioteca.

En comunión de oraciones,
Secretaría de Alianzas y Mecenazgo Litúrgico
LumenPax · Altar Litúrgico Digital`
    },
    pt: {
      title: "Modelo A: Seminários Maiores e Faculdades Teológicas",
      subject: "Proposta Formativa e Mecenato Litúrgico Digital — LumenPax para Seminários",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverendo Padre Reitor e Formadores:

Paz e bem em Cristo Jesus.

Escrevemos à vossa comunidade formativa a partir de LumenPax (www.lumenpax.org), um santuário litúrgico digital aberto ao serviço da Igreja Católica Universal, livre de algoritmos, publicidade comercial e pagamentos.

Desejamos disponibilizar aos seminaristas e professores o nosso programa de Mecenato Institucional, garantindo acesso 100% gratuito e contínuo às nossas ferramentas devocionais: o Santo Terço meditado com alternador em Latim litúrgico, o Devocionário com as 12 orações do Catecismo e o Martirológio Romano para os 365 dias do ano.

Através dos nossos benfeitores, o vosso seminário pode ser apadrinhado sem nenhum custo operacional e sem necessidade de registo ou recolha de e-mails.

Ficamos à vossa inteira disposição fraterna.

Em comunhão de oração,
Secretaria de Alianças e Mecenato Litúrgico
LumenPax · Altar Litúrgico Digital`,
      bodyEs: `Reverendo Padre Rector y Formadores:

Paz y bien en Cristo Jesús.

Nos dirigimos a su comunidad formativa desde LumenPax (www.lumenpax.org), santuario litúrgico digital abierto al servicio de la Iglesia Católica Universal, libre de algoritmos, publicidad y muros de pago.

Deseamos poner a disposición de los seminaristas y profesores un programa de Mecenazgo Institucional para implementar de forma 100% gratuita y sostenida nuestras herramientas devocionales: el rezo meditado del Santo Rosario con conmutador litúrgico en Latín, el Devocionario íntegro con las 12 oraciones fundamentales del Catecismo y el Martirologio Romano de los 365 días del año litúrgico.

A través de nuestro programa de bienhechores, su seminario puede ser apadrinado sin ningún costo operativo ni requerimiento de datos personales.

Quedamos a su fraterna disposición para coordinar una presentación virtual o enviarles el Kit Pastoral para su capilla y biblioteca.

En comunión de oraciones,
Secretaría de Alianzas y Mecenazgo Litúrgico
LumenPax · Altar Litúrgico Digital`
    },
    it: {
      title: "Modello A: Seminari Maggiori e Facoltà Teologiche",
      subject: "Proposta Formativa e Mecenatismo Liturgico — LumenPax per i Seminari",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverendo Padre Rettore e Formatori:

Pace e bene in Cristo Gesù.

Vi scriviamo da LumenPax (www.lumenpax.org), santuario liturgico digitale aperto al servizio della Chiesa Cattolica Universale, libero da algoritmi, pubblicità e barriere economiche.

Desideriamo offrire alla vostra comunità di seminaristi e docenti un programma di Mecenatismo Istituzionale per accedere gratuitamente al Santo Rosario meditato con commutatore liturgico in Latino, al Devozionario con le 12 preghiere del Catechismo e al Martirologio Romano completo.

Grazie ai nostri benefattori, il vostro seminario può essere adottato senza alcun onere e nella massima tutela della riservatezza personale.

Restiamo a vostra fraterna disposizione.

In comunione di preghiera,
Segreteria per le Alleanze e il Mecenatismo Liturgico
LumenPax · Altare Liturgico Digitale`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    fr: {
      title: "Modèle A: Grands Séminaires et Facultés de Théologie",
      subject: "Proposition Formative et Mécénat Liturgique — LumenPax pour Séminaires",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Révérend Père Recteur et Formateurs:

Paix et bénédiction dans le Christ Jésus.

Nous nous adressons à votre communauté depuis LumenPax (www.lumenpax.org), sanctuaire liturgique numérique au service de l'Église Catholique Universelle, libre de toute publicité et sans abonnement payant.

Nous souhaitons proposer à vos séminaristes un programme de Mécénat Institutionnel offrant un accès pérenne et gratuit au Saint Rosaire médité avec commutateur latin, au Dévotionnaire et au Martyrologe Romain.

Grâce à nos bienfaiteurs, votre séminaire peut être parrainé sans aucun frais.

Dans l'attente de votre réponse fraternelle,
Secrétariat aux Alliances et au Mécénat Liturgique
LumenPax · Autel Liturgique Numérique`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    pl: {
      title: "Wzór A: Wyższe Seminaria Duchowne",
      subject: "Propozycja Formacyjna i Mecenat Liturgiczny — LumenPax dla Seminariów",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Czcigodny Księże Rektorze i Formatorzy:

Pokój i Dobro w Chrystusie Panu.

Zwracamy się do Waszej wspólnoty z LumenPax (www.lumenpax.org) — cyfrowego sanktuarium liturgicznego w służbie Kościoła Powszechnego, wolnego od reklam i algorytmów komercyjnych.

Pragniemy zaoferować program Instytucjonalnego Mecenatu dla kleryków: rozważany Różaniec Święty z łacińskim przełącznikiem, Modlitewnik z 12 modlitwami Katechizmu oraz Martyrologium Rzymskie.

Dzięki katolickim dobroczyńcom Wasze seminarium może zostać objęte bezpłatnym patronatem.

Z modlitwą i szacunkiem,
Sekretariat ds. Mecenatu Liturgicznego
LumenPax · Cyfrowy Ołtarz Liturgiczny`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    de: {
      title: "Muster A: Priesterseminare und Theologische Fakultäten",
      subject: "Formatives Angebot & Liturgische Förderung — LumenPax für Seminare",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Sehr geehrter Herr Regens und geschätztes Kollegium:

Friede und Heil in Christus Jesus.

Wir wenden uns an Ihre Gemeinschaft von LumenPax (www.lumenpax.org), einem freien digitalen Heiligtum im Dienst der katholischen Universalkirche, frei von Werbung und Bezahlschranken.

Gerne bieten wir Ihren Seminaristen ein institutionelles Förderprogramm für den freien Zugang zu unseren liturgischen Hilfen (Betrachteter Rosenkranz mit Latein-Schalter, Gebetbuch mit den 12 Katechismusgebeten, Römisches Martyrologium).

Durch unsere Wohltäter kann Ihr Priesterseminar völlig kostenfrei gefördert werden.

Im geschwisterlichen Gebet verbunden,
Sekretariat für Liturgische Förderung
LumenPax · Digitaler Altar`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    tl: {
      title: "Modelo A: Mga Seminaryo ng Simbahang Katolika",
      subject: "Pormasyong Panukala at Kapatirang Pagtulong — LumenPax para sa Seminaryo",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Kagalang-galang na Rehtor at mga Tagapaghubog:

Kapayapaan at kabutihan kay Kristo Hesus.

Kami ay sumusulat sa inyo mula sa LumenPax (www.lumenpax.org), isang bukas na dambanang liturhiko para sa Simbahang Katolika sa buong daigdig, malaya sa mga anunsyo at bayad.

Nais naming ipagkaloob sa inyong mga seminarista ang programa ng Kapatirang Pagtulong upang magamit nang libre ang aming mga banal na debosyon: ang Banal na Rosaryo na may Latin, ang Aklat-Debosyonal at ang Martirolohyo Romano.

Sa tulong ng mga Katolikong tagapagtaguyod, ang inyong seminaryo ay maaaring tanggapin nang walang anumang bayad o pangangailangan ng personal na datos.

Kaisa sa panalangin,
Kalihiman ng Ugnayang Liturhiko
LumenPax · Dambanang Liturhiko`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    ml: {
      title: "മാതൃക A: മേജർ സെമിനാരികൾക്കുള്ള കത്ത്",
      subject: "ആത്മീയ രൂപീകരണവും ഡിജിറ്റൽ ലിറ്റർജിക്കൽ സഹായവും — LumenPax",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `ബഹുമാനപ്പെട്ട റെക്ടർ അച്ചനും രൂപീകരണാധികാരികൾക്കും:

ഈശോമിശിഹായിൽ സ്നേഹവും സമാധാനവും.

സാർവ്വത്രിക കത്തോലിക്കാ സഭയുടെ ശുശ്രൂഷയ്ക്കായി സമർപ്പിക്കപ്പെട്ടിരിക്കുന്ന ലുമെൻപാക്സ് (LumenPax - www.lumenpax.org) എന്ന ഡിജിറ്റൽ അൾത്താരയിൽ നിന്നാണ് ഞങ്ങൾ എഴുതുന്നത്. വാണിജ്യപരമായ പരസ്യങ്ങളോ ഫീസുകളോ ഇല്ലാതെ തികച്ചും സൗജന്യമായാണ് ഇത് പ്രവർത്തിക്കുന്നത്.

നിങ്ങളുടെ സെമിനാരി വിദ്യാർത്ഥികൾക്കായി വിശുദ്ധ ജപമാല ധ്യാനം, കത്തോലിക്കാ മതബോധനത്തിന്റെ 12 അടിസ്ഥാന പ്രാർത്ഥനകൾ, റോമൻ രക്തസാക്ഷി വിവരണം (Martyrology) എന്നിവ ഉൾക്കൊള്ളുന്ന സൗജന്യ ആത്മീയ പദ്ധതി ഞങ്ങൾ സമർപ്പിക്കുന്നു.

സുമനസ്സുകളായ അഭ്യുദയകാംക്ഷികളുടെ സഹായത്തോടെ നിങ്ങളുടെ സെമിനാരിക്ക് യാതൊരു സാമ്പത്തിക ബാധ്യതയുമില്ലാതെ ഈ സേവനം ലഭ്യമാക്കാൻ ഞങ്ങൾ സന്നദ്ധരാണ്.

പ്രാർത്ഥനാപൂർവ്വം,
ലിറ്റർജിക്കൽ സഖ്യ വിഭാഗം
LumenPax · ഡിജിറ്റൽ അൾത്താര`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    id: {
      title: "Model A: Seminari Tinggi & Fakultas Teologi Katolik",
      subject: "Proposal Pembinaan Rohani & Kemitraan Liturgis — LumenPax untuk Seminari",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Romo Rektor dan Para Pembina yang Terhormat:

Salam damai dan sukacita dalam Kristus Yesus.

Kami menyapa komunitas seminari Anda dari LumenPax (www.lumenpax.org), sebuah santuari liturgis digital yang melayani Gereja Katolik Universal, bebas dari iklan komersial dan biaya langganan.

Kami ingin mempersembahkan program Kemitraan Rohani bagi para frater calon imam: Doa Rosario Suci dengan pilihan Bahasa Latin, Buku Doa 12 Doa Dasar Katekismus, dan Martirologi Romawi harian.

Melalui para dermawan Katolik kami, seminari Anda dapat dipayungi secara penuh tanpa biaya operasional apa pun.

Teriring doa dan salam persaudaraan,
Sekretariat Kemitraan Liturgis
LumenPax · Altar Liturgis Digital`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    vi: {
      title: "Mẫu A: Đại Chủng Viện & Học Viện Thần Học",
      subject: "Đề Án Mục Vụ & Bảo Trợ Phụng Vụ Kỹ Thuật Số — LumenPax cho Chủng Viện",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Kính gửi Cha Giám Đốc và Quý Ban Đào Tạo:

Bình an trong Chúa Kitô.

Chúng con trân trọng gửi thư này từ LumenPax (www.lumenpax.org), nơi thánh phụng vụ kỹ thuật số phục vụ Giáo Hội Công Giáo Hoàn Vũ, hoàn toàn miễn phí, không quảng cáo và không thu phí người dùng.

Chúng con ước mong được đồng hành với quý thầy đại chủng sinh qua việc bảo trợ phụng vụ: Kinh Mân Côi suy niệm song ngữ La Tinh, Sách Kinh 12 Kinh Giáo Lý Căn Bản và Hạnh Các Thánh 365 ngày.

Nhờ các ân nhân Công Giáo hảo tâm, chủng viện của quý Cha có thể được bảo trợ hoàn toàn miễn phí.

Trong tâm tình hiệp thông cầu nguyện,
Ban Thư Ký Hiệp Lực Phụng Vụ
LumenPax · Bàn Thờ Kỹ Thuật Số`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    ko: {
      title: "양식 A: 대신학교 및 가톨릭 대신학원",
      subject: "영성 양성 및 디지털 전례 지원 제안 — 신학교를 위한 LumenPax",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `존경하는 신부님 (학장 신부님 및 양성 담당 교수진 귀하):

그리스도 안에서 평화와 일치를 빕니다.

보편 교회를 섬기는 비영리 디지털 전례 공간 LumenPax (www.lumenpax.org)에서 서신을 드립니다. 본 플랫폼은 상업적 광고나 유료 결제 없이 순수하게 운영됩니다.

귀 신학교의 신학생들과 성직자들을 위하여 라틴어 전례 묵주기도, 교리서의 12대 기본 기도문, 365일 로마 순교록을 전면 무료로 봉헌하고자 합니다.

가톨릭 후원자들의 나눔을 통하여 귀 신학교는 어떠한 재정적 부담이나 개인정보 요구 없이 영성 도구를 지원받으실 수 있습니다.

기도 안에서 함께하며,
전례 후원 및 연대 사무국
LumenPax · 디지털 제대`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    sw: {
      title: "Mfano A: Seminari Kuu za Kikatoliki",
      subject: "Pendekezo la Kichungaji na Ufadhili wa Kiliturujia — LumenPax kwa Seminari",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Padre Mkuu wa Seminari na Walimu wa Malezi:

Amani na wema katika Kristo Yesu.

Tunawasalimu kutoka LumenPax (www.lumenpax.org), madhabahu ya kiliturujia ya kidijitali inayohudumia Kanisa Katoliki Ulimwenguni, bila matangazo ya kibiashara wala malipo.

Tungependa kutoa mpango wa Ufadhili wa Kidugu kwa waseminari wenu ili wapate bure zana zetu za sala: Rozari Takatifu yenye Kilatini, Sala 12 za Msingi za Katekisimu na Kalenda ya Mashahidi wa Roma.

Kupitia wafadhili wetu wa Kikatoliki, seminari yenu inaweza kufadhiliwa kikamilifu bila gharama yoyote.

Katika muungano wa sala,
Sekretarieti ya Mahusiano ya Kiliturujia
LumenPax · Madhabahu ya Kidijitali`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    hr: {
      title: "Model A: Katolička Bogoslovna Sjemeništa",
      subject: "Formativni Prijedlog i Liturgijski Mecenat — LumenPax za Sjemeništa",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Poštovani oče Rektore i odgojitelji:

Mir i dobro u Kristu Isusu.

Obraćamo vam se iz LumenPaxa (www.lumenpax.org), digitalnog liturgijskog svetišta u službi Opće Crkve, slobodnog od reklama i komercijalnih pretplata.

Želimo ponuditi vašoj sjemenišnoj zajednici program Institucionalnog Mecenata za besplatno korištenje naših molitvenih alata: razmatrane Svete Krunice s latinskim tekstom, Molitvenika s 12 temeljnih molitava i Rimskog Martirologija.

Zahvaljujući katoličkim dobročiniteljima, vaše sjemenište može biti sponzorirano bez ikakvih troškova.

U zajedništvu molitve,
Tajništvo za Liturgijski Mecenat
LumenPax · Digitalni Oltar`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    },
    ht: {
      title: "Modèl A: Gran Semenè ak Fakilte Teoloji",
      subject: "Pwopozisyon Fòmasyon ak Mesenat Litijik — LumenPax pou Semenè",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Monpè Rektè ak Ekip Fòmatè yo:

Lapè ak benediksyon nan Jezikri.

Nou kontan ekri kominote fòmasyon nou an depi LumenPax (www.lumenpax.org), yon lotèl litijik dijital nan sèvis Legliz Katolik Inivèsèl la, san piblisite ni peman komèsyal.

Nou ta renmen mete a dispozisyon seminaris nou yo pwogram Mesenat Enstitisyonèl pou itilize Chaplè Sen medite ak konmitatè laten, Liv Priyè 12 Lapriyè Fondamantal Katechis la ak Kalandriye Sen yo.

Gras a byenfetè nou yo, semenè nou an ka jwenn parennaj sa a san okenn depans.

Nan inyon lapriyè,
Sekretarya pou Mesenat Litijik
LumenPax · Lotèl Dijital`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... (Propuesta para Seminarios)`
    }
  },
  pastoral_youth: {
    es: {
      title: "Modelo B: Colegios y Pastoral Juvenil / Universitaria",
      subject: "Alianza Formativa y Devocionario Juvenil Digital — LumenPax para la Juventud",
      subjectEs: "Alianza Formativa y Devocionario Juvenil Digital — LumenPax para la Juventud",
      body: `Estimados Directores y Coordinadores de Pastoral:

Paz y bien.

Les escribimos desde LumenPax (www.lumenpax.org) para ofrecer a sus estudiantes y jóvenes un recurso digital litúrgico sano, libre de distracciones y algoritmos.

Contamos con una sección dedicada a la 'Pastoral Juvenil y Vida Estudiantil' con oraciones inspiradas en San Carlo Acutis, San Juan Pablo II y Santo Tomás de Aquino, además del Examen de Conciencia breve y guiado para la Confesión.

A través de nuestro programa de Mecenazgo, podemos brindarles códigos y carteleras con Códigos QR litúrgicos para que los jóvenes recen con profundidad.

Fraternalmente en Cristo,
LumenPax · Pastoral Educativa y Universitaria`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... (Propuesta para Jóvenes)`
    }
  },
  diocese: {
    es: {
      title: "Modelo C: Cancillerías Diocesanas y Obispados",
      subject: "Presentación Institucional y Kit Pastoral Gratuito para Parroquias — LumenPax",
      subjectEs: "Presentación Institucional y Kit Pastoral Gratuito para Parroquias — LumenPax",
      body: `Excelentísimo y Reverendísimo Señor Obispo,
Muy Ilustres Miembros de la Curia Diocesana:

En espíritu de filial comunión y respeto eclesial nos dirigimos a su jurisdicción desde LumenPax (www.lumenpax.org).

Ponemos a disposición de su diócesis el Kit Pastoral Sacerdotal 100% gratuito: afiches con Código QR sagrado imprimibles para carteleras de templos y enlaces fraternos para boletines parroquiales y grupos de WhatsApp, orientados a revitalizar la devoción mariana y la preparación sacramental a la Confesión.

Quedamos a su disposición apostólica para coordinar la entrega de material impreso o digital.

Humildemente en el Señor,
Dirección de Alianzas Diocesanas · LumenPax`,
      bodyEs: `Excelentísimo Señor Obispo y Miembros de la Curia: (Propuesta Diocesana)`
    }
  },
  responder_followup: {
    es: {
      title: "Modelo D: Contestador / Seguimiento a Consultas y Padrinos",
      subject: "Re: Acompañamiento y Siguiente Paso en el Mecenazgo — LumenPax",
      subjectEs: "Re: Acompañamiento y Siguiente Paso en el Mecenazgo — LumenPax",
      body: `Estimados hermanos en Cristo:

Agradecemos profundamente su fraterna respuesta e interés en sostener y acompañar la presencia litúrgica de LumenPax.

Nos complace confirmarles los siguientes pasos para consolidar esta alianza:
1. Asignación del enlace institucional personalizado para su comunidad o entidad apadrinada.
2. Envío del Kit Gráfico Litúrgico con Código QR de alta resolución para impresión en carteleras.
3. Inclusión en el registro conmemorativo de oraciones ante el Altar.

Cualquier duda adicional, estamos permanentemente atentos por esta vía.

Que el Señor y la Santísima Virgen bendigan abundantemente sus labores.

Fraternalmente,
Secretaría de Coordinación y Mecenazgo
LumenPax · Santuario Litúrgico Digital`,
      bodyEs: `Estimados hermanos en Cristo: Agradecemos profundamente su fraterna respuesta... (Contestador)`
    }
  }
};

export default function EstacionMecenazgoCrm() {
  const [leads, setLeads] = useState<InstitutionalCrmRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<InstitutionalCrmRecord | null>(null);

  // Sub-Módulo A: Búsqueda Asistida
  const [searchCountry, setSearchCountry] = useState("PE");
  const [searchLang, setSearchLang] = useState<SupportedLocale>("es");
  const [searchType, setSearchType] = useState<"seminary" | "university" | "school" | "diocese" | "movement">("seminary");

  // Formulario de Registro Rápido
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState<"seminary" | "university" | "school" | "diocese" | "movement">("seminary");
  const [formCountry, setFormCountry] = useState("PE");
  const [formLang, setFormLang] = useState<SupportedLocale>("es");
  const [formContactRole, setFormContactRole] = useState("");
  const [formContactName, setFormContactName] = useState("");
  const [formContactEmail, setFormContactEmail] = useState("");
  const [formWebsite, setFormWebsite] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [savingLead, setSavingLead] = useState(false);

  // Sub-Módulo C: Motor de Correspondencia
  const [selectedTemplateId, setSelectedTemplateId] = useState<TemplateId>("seminary");
  const [emailLang, setEmailLang] = useState<SupportedLocale>("es");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Sub-Módulo D: Emisor y Generador Oficial de Kit Pastoral Sacerdotal
  const [pastoralParishName, setPastoralParishName] = useState("Parroquia San José");
  const [pastoralPriestName, setPastoralPriestName] = useState("Pbro. Miguel");
  const [pastoralLang, setPastoralLang] = useState<SupportedLocale>("es");
  const [adminCopiedLink, setAdminCopiedLink] = useState(false);
  const [showAdminPosterModal, setShowAdminPosterModal] = useState(false);

  const adminOrigin = typeof window !== "undefined" && window.location.origin ? window.location.origin : "https://www.lumenpax.org";
  const cleanAdminParish = pastoralParishName.trim() || "Nuestra Parroquia";
  const cleanAdminPriest = pastoralPriestName.trim() || "Pbro.";
  const adminPastoralInviteUrl = `${adminOrigin}/${pastoralLang}?origen=parroquia&parroquia=${encodeURIComponent(cleanAdminParish)}&sacerdote=${encodeURIComponent(cleanAdminPriest)}`;

  const adminWhatsappMessage = `Paz y bien, hermanos. Desde nuestra comunidad de ${cleanAdminParish}, ${cleanAdminPriest ? `junto a ${cleanAdminPriest}, ` : ""}los invitamos a unirse a LumenPax, nuestro santuario de oración diaria católica. Pueden ingresar libremente y orar en comunión desde este enlace: ${adminPastoralInviteUrl}`;

  const handleCopyAdminPastoralLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(adminPastoralInviteUrl).then(() => {
        setAdminCopiedLink(true);
        setTimeout(() => setAdminCopiedLink(false), 2500);
      }).catch(() => {});
    }
  };

  const handleShareAdminPastoralWa = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(adminWhatsappMessage)}`;
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Cargar registros al montar
  const loadLeads = () => {
    setLoading(true);
    getInstitutionalCrmAction()
      .then((res) => {
        if (res.success && res.data) {
          setLeads(res.data);
          if (res.data.length > 0 && !selectedLead) {
            setSelectedLead(res.data[0]);
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadLeads();
  }, []);

  // Construir consulta pre-traducida para Google
  const activeSearchQuery = useMemo(() => {
    const dict = SEARCH_QUERIES_BY_LANG[searchLang] || SEARCH_QUERIES_BY_LANG.es;
    return `${dict[searchType]} ${searchCountry}`;
  }, [searchLang, searchType, searchCountry]);

  const handleOpenGoogleSearch = () => {
    const url = `https://www.google.com/search?q=${encodeURIComponent(activeSearchQuery)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Crear Lead
  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSavingLead(true);
    try {
      const res = await createInstitutionalLeadAction({
        institution_name: formName.trim(),
        institution_type: formType,
        country_code: formCountry,
        language_code: formLang,
        contact_role: formContactRole.trim() || undefined,
        contact_name: formContactName.trim() || undefined,
        contact_email: formContactEmail.trim() || undefined,
        website_url: formWebsite.trim() || undefined,
        notes: formNotes.trim() || undefined
      });
      if (res.success) {
        setIsRegisterOpen(false);
        setFormName("");
        setFormContactEmail("");
        setFormNotes("");
        loadLeads();
      }
    } finally {
      setSavingLead(false);
    }
  };

  // Cambiar Estado con 1 Clic
  const handleStatusChange = async (id: string, newStatus: InstitutionalCrmRecord["status"]) => {
    await updateInstitutionalLeadAction(id, { status: newStatus });
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    if (selectedLead?.id === id) {
      setSelectedLead(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  // Alternar Visibilidad Pública (Vitrina de Mecenazgo)
  const handleTogglePublic = async (lead: InstitutionalCrmRecord) => {
    const nextVal = !lead.is_public_for_sponsorship;
    await updateInstitutionalLeadAction(lead.id, { is_public_for_sponsorship: nextVal });
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, is_public_for_sponsorship: nextVal } : l));
    if (selectedLead?.id === lead.id) {
      setSelectedLead(prev => prev ? { ...prev, is_public_for_sponsorship: nextVal } : null);
    }
  };

  // Registrar Envío de Correo
  const handleLogContact = async (leadId: string) => {
    await logInstitutionContactedAction(leadId);
    loadLeads();
  };

  // Plantilla de Correo Activa
  const activeEmailTemplate = useMemo(() => {
    const templatesGroup = EMAIL_TEMPLATES[selectedTemplateId] || EMAIL_TEMPLATES.seminary;
    return templatesGroup[emailLang] || templatesGroup.en || templatesGroup.es || EMAIL_TEMPLATES.seminary.es;
  }, [selectedTemplateId, emailLang]);

  // Copiar Correo
  const handleCopyEmail = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Exportar CSV
  const handleExportCsv = () => {
    const headers = ["ID", "Institucion", "Tipo", "Pais", "Idioma", "Rol", "Contacto", "Email", "Web", "Estado", "Padrino", "Publico", "Notas"];
    const rows = leads.map(l => [
      l.id,
      `"${l.institution_name.replace(/"/g, '""')}"`,
      l.institution_type,
      l.country_code,
      l.language_code,
      `"${(l.contact_role || "").replace(/"/g, '""')}"`,
      `"${(l.contact_name || "").replace(/"/g, '""')}"`,
      l.contact_email || "",
      l.website_url || "",
      l.status,
      `"${(l.sponsor_name || "").replace(/"/g, '""')}"`,
      l.is_public_for_sponsorship ? "SI" : "NO",
      `"${(l.notes || "").replace(/"/g, '""')}"`
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `lumenpax_mecenazgo_crm_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Cabecera de la Estación 5 */}
      <div className="bg-[#18181B] border border-[#D4AF37]/35 rounded-2xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏛️</span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#D4AF37]">
                Estación 5: Prospección Institucional, Mecenazgo y Secretaría (15 Idiomas)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl font-sans">
              Búsqueda asistida en 15 lenguas católicas, pipeline CRM de apadrinamiento pastoral y motor de correspondencia bilingüe con visor espejo.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIsRegisterOpen(true)}
              className="py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>Registrar Institución</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="py-2.5 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-all flex items-center gap-1.5 border border-zinc-700 cursor-pointer"
              title="Descargar base de datos CRM en formato CSV"
            >
              <Download size={14} />
              <span>CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SUB-MÓDULO A: BÚSQUEDA ASISTIDA POR PAÍS E IDIOMA                          */}
      {/* ========================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Search size={18} className="text-[#D4AF37]" />
          <h3 className="font-serif text-lg font-bold text-zinc-100">
            Sub-Módulo A: Búsqueda Asistida por País e Idioma
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">
              País Objetivo (Código ISO)
            </label>
            <input
              type="text"
              value={searchCountry}
              onChange={(e) => setSearchCountry(e.target.value.toUpperCase())}
              placeholder="Ej. PE, CO, IN, ID, VN, US, IT..."
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 uppercase font-mono outline-none focus:border-[#D4AF37]"
              maxLength={4}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">
              Idioma de Búsqueda (15 Idiomas)
            </label>
            <select
              value={searchLang}
              onChange={(e) => setSearchLang(e.target.value as SupportedLocale)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l} value={l}>
                  {LOCALE_FLAGS[l]} {l.toUpperCase()} — {LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">
              Tipo de Institución
            </label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value as any)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            >
              <option value="seminary">Seminarios Mayores (Sacerdocio)</option>
              <option value="university">Universidades Católicas</option>
              <option value="school">Colegios Católicos</option>
              <option value="diocese">Diócesis y Curias</option>
              <option value="movement">Pastoral Juvenil y Movimientos</option>
            </select>
          </div>
        </div>

        {/* Ecuación de Búsqueda Generada y Botón de Ejecución */}
        <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-700/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block">
              Consulta de Prospección Nativa Generada:
            </span>
            <p className="font-mono text-xs text-zinc-200 truncate">
              &ldquo;{activeSearchQuery}&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenGoogleSearch}
            className="py-2 px-4 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer"
          >
            <span>Buscar en Google</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SUB-MÓDULO B: PIPELINE CRM DE MECENAZGO INSTITUCIONAL                      */}
      {/* ========================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Handshake size={18} className="text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-zinc-100">
              Sub-Módulo B: Pipeline CRM de Instituciones ({leads.length})
            </h3>
          </div>
          <span className="text-xs text-zinc-400 font-sans">
            Haz clic en una institución para cargar su correspondencia bilingüe
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-900 text-zinc-400 uppercase tracking-wider font-semibold border-b border-zinc-800">
              <tr>
                <th className="p-3">Institución & Tipo</th>
                <th className="p-3">País/Idioma</th>
                <th className="p-3">Contacto / Correo</th>
                <th className="p-3">Estado Pipeline</th>
                <th className="p-3">Vitrina Pública</th>
                <th className="p-3">Padrino / Bienhechor</th>
                <th className="p-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 bg-zinc-950/40">
              {leads.map((lead) => {
                const isSelected = selectedLead?.id === lead.id;
                return (
                  <tr
                    key={lead.id}
                    onClick={() => {
                      setSelectedLead(lead);
                      if (lead.language_code && (SUPPORTED_LOCALES as readonly string[]).includes(lead.language_code)) {
                        setEmailLang(lead.language_code as SupportedLocale);
                      }
                    }}
                    className={`hover:bg-zinc-800/50 cursor-pointer transition-colors ${
                      isSelected ? "bg-[#D4AF37]/10 border-l-2 border-[#D4AF37]" : ""
                    }`}
                  >
                    <td className="p-3 min-w-[200px]">
                      <span className="font-serif font-bold text-zinc-100 block">
                        {lead.institution_name}
                      </span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                        {lead.institution_type}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      <span className="font-mono text-zinc-300 font-bold">
                        {lead.country_code}
                      </span>{" "}
                      <span className="text-[10px] text-zinc-500 uppercase">
                        ({lead.language_code})
                      </span>
                    </td>

                    <td className="p-3 min-w-[180px]">
                      <span className="text-zinc-300 block font-medium">
                        {lead.contact_name || lead.contact_role || "Sin contacto directo"}
                      </span>
                      {lead.contact_email ? (
                        <a
                          href={`mailto:${lead.contact_email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#D4AF37] hover:underline text-[11px] truncate block"
                        >
                          {lead.contact_email}
                        </a>
                      ) : (
                        <span className="text-zinc-600 text-[10px]">Sin correo</span>
                      )}
                    </td>

                    <td className="p-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as any)}
                        className="bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-1 text-[11px] text-zinc-200 outline-none focus:border-[#D4AF37]"
                      >
                        <option value="lead">1. Por Contactar</option>
                        <option value="contacted">2. 1er Correo Enviado</option>
                        <option value="in_conversation">3. En Conversación</option>
                        <option value="seeking_sponsor">4. En Vitrina (Busca Padrino)</option>
                        <option value="active_sponsored">5. Mecenazgo Activo</option>
                      </select>
                    </td>

                    <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => handleTogglePublic(lead)}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          lead.is_public_for_sponsorship
                            ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]"
                            : "bg-zinc-900 border-zinc-700 text-zinc-500 hover:text-zinc-300"
                        }`}
                        title={lead.is_public_for_sponsorship ? "Visible en vitrina pública de apadrinamiento" : "Oculto de vitrina pública"}
                      >
                        {lead.is_public_for_sponsorship ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                    </td>

                    <td className="p-3 min-w-[150px]">
                      {lead.sponsor_name ? (
                        <span className="text-emerald-400 font-semibold block text-[11px]">
                          ✓ {lead.sponsor_name}
                        </span>
                      ) : (
                        <span className="text-zinc-600 text-[10px]">Sin padrino</span>
                      )}
                    </td>

                    <td className="p-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => handleLogContact(lead.id)}
                        className="py-1 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-semibold border border-zinc-700 transition-colors inline-flex items-center gap-1 cursor-pointer"
                        title="Registrar que se envió correo hoy"
                      >
                        <Clock size={11} className="text-[#D4AF37]" />
                        <span>Log Envío</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SUB-MÓDULO C: MOTOR DE CORRESPONDENCIA Y SECRETARÍA BILINGÜE DUAL         */}
      {/* ========================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Mail size={18} className="text-[#D4AF37]" />
              <h3 className="font-serif text-lg font-bold text-zinc-100">
                Sub-Módulo C: Motor de Correspondencia Bilingüe (Visor Espejo Dual)
              </h3>
            </div>
            <p className="text-xs text-zinc-400 font-sans">
              Composición simultánea en la lengua de la institución y lectura espejo en español para el operador.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={selectedTemplateId}
              onChange={(e) => setSelectedTemplateId(e.target.value as TemplateId)}
              className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-zinc-100 font-medium outline-none focus:border-[#D4AF37]"
            >
              <option value="seminary">Modelo A: Seminarios Mayores</option>
              <option value="pastoral_youth">Modelo B: Colegios / Pastoral Juvenil</option>
              <option value="diocese">Modelo C: Cancillerías Diocesanas</option>
              <option value="responder_followup">Modelo D: Contestador / Seguimiento</option>
            </select>

            <select
              value={emailLang}
              onChange={(e) => setEmailLang(e.target.value as SupportedLocale)}
              className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-zinc-100 font-medium outline-none focus:border-[#D4AF37]"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l} value={l}>
                  {LOCALE_FLAGS[l]} {l.toUpperCase()} — {LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Barra de Acciones de Correo */}
        <div className="flex items-center justify-between gap-2 flex-wrap bg-zinc-900/70 p-3 rounded-xl border border-zinc-800">
          <div className="text-xs text-zinc-300 min-w-0">
            <span className="text-zinc-500">Destinatario activo: </span>
            <span className="font-bold text-zinc-100">
              {selectedLead ? selectedLead.institution_name : "Ninguno seleccionado"}
            </span>
            {selectedLead?.contact_email && (
              <span className="text-[#D4AF37] ml-2">({selectedLead.contact_email})</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopyEmail("subject", activeEmailTemplate.subject)}
              className="py-1.5 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 border border-zinc-700 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              {copiedKey === "subject" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copiedKey === "subject" ? "Copiado" : "Copiar Asunto"}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyEmail("body", activeEmailTemplate.body)}
              className="py-1.5 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 border border-zinc-700 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              {copiedKey === "body" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copiedKey === "body" ? "Copiado" : "Copiar Cuerpo"}</span>
            </button>

            {selectedLead?.contact_email && (
              <a
                href={`mailto:${selectedLead.contact_email}?subject=${encodeURIComponent(activeEmailTemplate.subject)}&body=${encodeURIComponent(activeEmailTemplate.body)}`}
                onClick={() => handleLogContact(selectedLead.id)}
                className="py-1.5 px-3 rounded-lg bg-[#D4AF37] hover:bg-[#ebd074] text-black text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <SendHorizontal size={13} strokeWidth={2.5} />
                <span>Abrir en Mailto</span>
              </a>
            )}
          </div>
        </div>

        {/* VISOR ESPEJO DUAL */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Panel Izquierdo: Idioma Destino */}
          <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-4 flex flex-col space-y-2">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-[11px] uppercase font-bold text-[#D4AF37] tracking-wider flex items-center gap-1.5">
                <span>{LOCALE_FLAGS[emailLang]}</span>
                <span>Texto Oficial ({LOCALE_NAMES[emailLang]})</span>
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Para Enviar</span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-semibold text-zinc-500">Asunto:</span>
              <p className="font-serif font-bold text-sm text-zinc-100">
                {activeEmailTemplate.subject}
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-800/80">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block mb-1">Cuerpo del Correo:</span>
              <pre className="font-sans text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed max-h-[380px] overflow-y-auto">
                {activeEmailTemplate.body}
              </pre>
            </div>
          </div>

          {/* Panel Derecho: Espejo Fiel en Español */}
          <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-4 flex flex-col space-y-2">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-[11px] uppercase font-bold text-zinc-300 tracking-wider flex items-center gap-1.5">
                <span>🇪🇸</span>
                <span>Espejo Fiel de Control (Español)</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">Control Administrativo</span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-semibold text-zinc-500">Asunto en Español:</span>
              <p className="font-serif font-bold text-sm text-zinc-200">
                {activeEmailTemplate.subjectEs}
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-800/80">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block mb-1">Cuerpo Espejo en Español:</span>
              <pre className="font-sans text-xs text-zinc-400 whitespace-pre-wrap leading-relaxed max-h-[380px] overflow-y-auto">
                {activeEmailTemplate.bodyEs}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SUB-MÓDULO D: EMISOR Y GENERADOR OFICIAL DE KIT PASTORAL          */}
      {/* (Cartelera Imprimible con QR Sagrado y Enlace Parroquial)        */}
      {/* ================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Church size={18} className="text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-zinc-100">
              Sub-Módulo D: Emisión y Generador Oficial de Kit Pastoral Sacerdotal (Con Validación Previa de Autenticidad)
            </h3>
          </div>
          <span className="text-xs bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 px-2.5 py-0.5 rounded-full font-mono">
            Exclusivo Administración
          </span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed font-sans">
          Herramienta administrativa protegida para emitir afiches imprimibles con Código QR consagrado y enlaces pastorales a párrocos y diócesis acreditados previamente, impidiendo la suplantación pública de identidad sacerdotal.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-[11px] uppercase font-bold text-zinc-400 block mb-1">Parroquia o Diócesis Verificada</label>
            <input
              type="text"
              value={pastoralParishName}
              onChange={(e) => setPastoralParishName(e.target.value)}
              placeholder="Ej. Parroquia San José"
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="text-[11px] uppercase font-bold text-zinc-400 block mb-1">Sacerdote / Párroco Acreditado</label>
            <input
              type="text"
              value={pastoralPriestName}
              onChange={(e) => setPastoralPriestName(e.target.value)}
              placeholder="Ej. Pbro. Miguel Rodríguez"
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="text-[11px] uppercase font-bold text-zinc-400 block mb-1">Idioma del Kit</label>
            <select
              value={pastoralLang}
              onChange={(e) => setPastoralLang(e.target.value as SupportedLocale)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l} value={l}>{l.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Enlace y Acciones */}
        <div className="p-3.5 bg-zinc-950/80 border border-zinc-800 rounded-xl space-y-2.5">
          <span className="text-[10px] uppercase font-bold text-[#D4AF37] block">Enlace Pastoral Consecrado:</span>
          <div className="font-mono text-xs text-zinc-300 truncate select-all bg-zinc-900 p-2 rounded-lg border border-zinc-800">{adminPastoralInviteUrl}</div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopyAdminPastoralLink}
              className="py-2 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {adminCopiedLink ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{adminCopiedLink ? "Copiado" : "Copiar Enlace"}</span>
            </button>
            <button
              type="button"
              onClick={handleShareAdminPastoralWa}
              className="py-2 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-xs font-semibold text-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 size={13} />
              <span>Enviar por WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAdminPosterModal(true)}
              className="py-2 px-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#ebd074] text-xs font-bold text-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Printer size={13} />
              <span>Ver e Imprimir Cartelera QR Sagrada</span>
            </button>
          </div>
        </div>
      </section>

      {/* MODAL: CARTELERA IMPRIMIBLE ADMINISTRATIVA CON QR */}
      {showAdminPosterModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#FAF7F0] text-zinc-900 border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col space-y-4 my-auto">
            <div className="flex items-center justify-between border-b border-[#D6CFC2] pb-3">
              <span className="text-xs uppercase font-bold tracking-widest text-[#78540B]">LumenPax • Afiche Oficial</span>
              <button
                type="button"
                onClick={() => setShowAdminPosterModal(false)}
                className="w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 text-zinc-800 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="text-center space-y-2 pt-2">
              <h2 className="font-serif text-2xl font-bold text-zinc-900">{cleanAdminParish}</h2>
              {cleanAdminPriest && (
                <p className="font-serif text-sm text-[#78540B] font-semibold">{cleanAdminPriest}</p>
              )}
              <p className="font-serif text-xs text-zinc-600 italic">
                &quot;Unidos en oración y comunión diaria con toda la Iglesia Universal&quot;
              </p>
            </div>

            <div className="flex justify-center p-4 bg-white rounded-2xl border border-[#D6CFC2] shadow-inner max-w-xs mx-auto">
              <LiturgicalQrCode value={adminPastoralInviteUrl} label="Escanear con tu móvil para ingresar al santuario" />
            </div>

            <p className="text-[11px] text-zinc-500 font-sans text-center">
              Fija este afiche en la cartelera o entrada del templo parroquial para que los fieles ingresen directamente en comunidad.
            </p>

            <div className="pt-2 flex justify-end gap-2 border-t border-[#D6CFC2]">
              <button
                type="button"
                onClick={() => setShowAdminPosterModal(false)}
                className="py-2 px-4 rounded-xl bg-black/10 text-xs font-semibold text-zinc-800 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
                className="py-2 px-4 rounded-xl bg-[#D4AF37] text-xs font-bold text-black flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Printer size={14} />
                <span>Imprimir Cartelera</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: REGISTRO RÁPIDO DE INSTITUCIÓN */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#18181B] border border-[#D4AF37]/40 rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="font-serif text-lg font-bold text-zinc-100 flex items-center gap-2">
                <Building2 size={18} className="text-[#D4AF37]" />
                <span>Registrar Nueva Institución en CRM</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsRegisterOpen(false)}
                className="text-zinc-400 hover:text-zinc-100 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Nombre de la Institución *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ej. Seminario Mayor Santo Toribio de Mogrovejo"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-zinc-100 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Tipo</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37]"
                  >
                    <option value="seminary">Seminario</option>
                    <option value="university">Universidad</option>
                    <option value="school">Colegio</option>
                    <option value="diocese">Diócesis</option>
                    <option value="movement">Movimiento</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">País ISO</label>
                  <input
                    type="text"
                    required
                    value={formCountry}
                    onChange={(e) => setFormCountry(e.target.value.toUpperCase())}
                    placeholder="PE"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 uppercase font-mono outline-none focus:border-[#D4AF37]"
                    maxLength={3}
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Idioma</label>
                  <select
                    value={formLang}
                    onChange={(e) => setFormLang(e.target.value as SupportedLocale)}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37]"
                  >
                    {SUPPORTED_LOCALES.map((l) => (
                      <option key={l} value={l}>{l.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Rol / Cargo</label>
                  <input
                    type="text"
                    value={formContactRole}
                    onChange={(e) => setFormContactRole(e.target.value)}
                    placeholder="Ej. Rector / Canciller"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Nombre Contacto</label>
                  <input
                    type="text"
                    value={formContactName}
                    onChange={(e) => setFormContactName(e.target.value)}
                    placeholder="Ej. Pbro. Juan Pérez"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    value={formContactEmail}
                    onChange={(e) => setFormContactEmail(e.target.value)}
                    placeholder="rectoria@seminario.edu"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Sitio Web</label>
                  <input
                    type="url"
                    value={formWebsite}
                    onChange={(e) => setFormWebsite(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Notas Pastorales</label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Detalles formativos, número de seminaristas, etc."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2 text-zinc-100 outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsRegisterOpen(false)}
                  className="py-2 px-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingLead}
                  className="py-2 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
                >
                  {savingLead ? "Guardando..." : "Guardar Institución"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
