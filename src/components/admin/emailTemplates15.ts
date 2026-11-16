import { SupportedLocale } from "@/i18n";

export type EmailMode = "modo1_prospeccion" | "modo2_contestador";

export type Modo1TemplateId =
  | "seminary"
  | "university_school"
  | "sponsor_proposal"
  | "diocese_kit";

export type Modo2ResponseStrategy =
  | "demo"
  | "confirm_mecenazgo"
  | "privacy_beta"
  | "parish_kit";

export interface TranslatedTemplate {
  title: string;
  subject: string;
  subjectEs: string;
  body: string;
  bodyEs: string;
}

// ============================================================================
// MODO 1: PROSPECCIÓN Y PRIMER CONTACTO (4 PLANTILLAS EN 15 IDIOMAS)
// ============================================================================

export const MODO1_TEMPLATES: Record<
  Modo1TemplateId,
  Record<SupportedLocale, TranslatedTemplate>
> = {
  // --------------------------------------------------------------------------
  // PLANTILLA A: SEMINARIOS MAYORES (Modo Seminarium y Beca de Mecenazgo)
  // --------------------------------------------------------------------------
  seminary: {
    es: {
      title: "Plantilla A: Presentación a Seminarios Mayores",
      subject: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverendo Padre Rector y Equipo de Formadores:

Paz y bien en Cristo Jesús.

Nos dirigimos con filial respeto a su comunidad desde LumenPax (www.lumenpax.org), santuario litúrgico digital abierto al servicio de la Iglesia Católica Universal, libre de algoritmos, publicidad comercial y muros de pago.

Deseamos poner a disposición de los seminaristas y profesores un programa de Mecenazgo Institucional para implementar de forma 100% gratuita y sostenida nuestras herramientas devocionales: la oración meditada del Santo Rosario con conmutador litúrgico en Latín, el Devocionario íntegro con las 12 oraciones fundamentales del Catecismo y el Martirologio Romano de los 365 días del año.

A través de nuestro fondo de bienhechores católicos, su seminario puede ser apadrinado sin ningún costo operativo ni requerimiento de datos personales.

Quedamos a su fraterna disposición para coordinar una presentación o enviarles el Kit Pastoral para su capilla y biblioteca.

En comunión de oraciones por las vocaciones sacerdotales,
Secretaría de Alianzas Eclesiales y Mecenazgo Litúrgico
LumenPax · Santuario Litúrgico Digital`,
      bodyEs: `Reverendo Padre Rector y Equipo de Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios]`
    },
    en: {
      title: "Template A: Presentation to Major Seminaries",
      subject: "Liturgical Formation Proposal & Sponsorship Program — LumenPax for Seminaries",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverend Father Rector and Formators:

Peace and all good in Christ Jesus.

We write to your formation community from LumenPax (www.lumenpax.org), a digital liturgical sanctuary dedicated to the Universal Catholic Church, entirely free from commercial advertising, tracking algorithms, and paywalls.

We would be honored to extend to your seminarians and faculty an Institutional Stewardship Program providing full, sustained access to our spiritual tools: the meditated Holy Rosary with a Latin liturgical toggle, the complete Catholic Devotional with the 12 core Catechism prayers, and the daily Roman Martyrology.

Through our network of Catholic benefactors, your seminary can be fully sponsored at zero financial cost and with complete Zero-Knowledge data privacy.

We remain at your fraternal service to schedule a brief digital orientation or to deliver the Pastoral Kit for your chapel and house of studies.

United in prayer for priestly vocations,
Secretariat for Ecclesiastical Partnerships & Liturgical Sponsorship
LumenPax · Digital Liturgical Sanctuary`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Inglés]`
    },
    pt: {
      title: "Modelo A: Apresentação a Seminários Maiores",
      subject: "Proposta Formativa e Mecenato Litúrgico Digital — LumenPax para Seminários",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverendo Padre Reitor e Equipe Formadora:

Paz e bem em Cristo Jesus.

Dirigimo-nos com filial respeito à vossa comunidade a partir de LumenPax (www.lumenpax.org), santuário litúrgico digital ao serviço da Igreja Católica Universal, livre de publicidade comercial e sem taxas de subscrição.

Desejamos oferecer aos seminaristas e docentes um programa de Mecenato Institucional para acolher de forma 100% gratuita as nossas ferramentas de piedade: o Santo Terço meditado com alternador em Latim, o Devocionário Católico com as 12 orações essenciais do Catecismo e o Martirológio Romano.

Graças aos nossos benfeitores católicos, o vosso seminário pode ser apadrinhado sem encargos económicos e com total salvaguarda da privacidade anónima.

Ficamos à vossa fraterna disposição para partilhar o Kit Pastoral oficial para a capela e biblioteca.

Unidos em oração pelas santas vocações,
Secretariado de Parcerias Eclesiais e Mecenato Litúrgico
LumenPax · Santuário Litúrgico Digital`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Portugués]`
    },
    it: {
      title: "Modello A: Presentazione ai Seminari Maggiori",
      subject: "Proposta Formativa e Mecenatismo Liturgico Digitale — LumenPax per i Seminari",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Reverendo Padre Rettore e Padri Formatori:

Pace e bene in Cristo Gesù.

Ci rivolgiamo con filiale venerazione alla vostra comunità da LumenPax (www.lumenpax.org), santuario liturgico digitale al servizio della Chiesa Cattolica Universale, esente da pubblicità e senza abbonamenti commerciali.

Desideriamo offrire ai seminaristi un programma di Mecenatismo Istituzionale per adottare gratuitamente i nostri sussidi di preghiera: il Santo Rosario meditato con commutatore liturgico in Latino, il Devozionario con le 12 preghiere del Catechismo e il Martirologio Romano dei 365 giorni dell'anno.

Attraverso i nostri benefattori cattolici, il vostro seminario può essere sostenuto senza alcun onere e nella massima tutela della riservatezza.

Restiamo a vostra fraterna disposizione per inviarvi il Kit Pastorale per la cappella e gli studenti.

In fraterna comunione per le vocazioni consacrate,
Segreteria per le Alleanze Ecclesiali e il Mecenatismo Liturgico
LumenPax · Santuario Liturgico Digitale`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Italiano]`
    },
    fr: {
      title: "Modèle A : Présentation aux Grands Séminaires",
      subject: "Proposition Formative et Mécénat Liturgique Numérique — LumenPax pour Séminaires",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Révérend Père Recteur et Pères Formateurs :

Paix et salut dans le Christ Jésus.

Nous nous adressons à votre maison de formation depuis LumenPax (www.lumenpax.org), sanctuaire liturgique numérique au service de l'Église Catholique Universelle, libre de toute réclame commerciale et d'abonnement payant.

Nous avons la joie de proposer à vos séminaristes un programme de Mécénat Institutionnel leur accordant un accès pérenne et gracieux au Saint Rosaire médité avec commutateur latin, au Dévotionnaire de base et au Martyrologe Romain quotidien.

Grâce à nos fidèles bienfaiteurs, votre séminaire peut être parrainé sans aucun coût financier et avec une protection rigoureuse de la vie privée Zero-Knowledge.

Demeurant à votre fraternelle disposition pour toute démonstration ou remise du Kit Pastoral imprimable,

En union de prière pour les vocations sacerdotales,
Secrétariat aux Alliances Éclésiales et au Mécénat Liturgique
LumenPax · Autel Liturgique Numérique`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Francés]`
    },
    pl: {
      title: "Wzór A: Wyższe Seminaria Duchowne",
      subject: "Propozycja Formacyjna i Mecenat Liturgiczny — LumenPax dla Seminariów",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Czcigodny Księże Rektorze i Ojcowie Formatorzy:

Pokój i Dobro w Chrystusie Panu.

Zwracamy się z synowskim szacunkiem do Waszej wspólnoty z LumenPax (www.lumenpax.org) — cyfrowego sanktuarium liturgicznego w służbie Kościoła Powszechnego, wolnego od komercyjnych reklam i opłat.

Pragniemy zaoferować alumnom program Instytucjonalnego Mecenatu dla bezpłatnego korzystania z rozważanego Różańca Świętego z łacińskim przełącznikiem, Modlitewnika Katechizmowego oraz codziennego Martyrologium Rzymskiego.

Dzięki katolickim dobroczyńcom Wasze seminarium może zostać objęte mecenatem bez żadnych kosztów materialnych i przy pełnej ochronie prywatności.

Pozostajemy do braterskiej dyspozycji w celu przekazania Materiałów Duszpasterskich dla kaplicy.

W jedności modlitewnej o święte powołania kapłańskie,
Sekretariat ds. Przymierzy Kościelnych i Mecenatu Liturgicznego
LumenPax · Cyfrowe Sanktuarium Liturgiczne`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Polaco]`
    },
    de: {
      title: "Muster A: Priesterseminare und Fakultäten",
      subject: "Formatives Angebot & Liturgische Förderung — LumenPax für Seminare",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Sehr geehrter Herr Regens und geschätztes Kollegium:

Friede und Heil in Christus Jesus.

Wir wenden uns an Ihre Priesterausbildungsgemeinschaft von LumenPax (www.lumenpax.org), einem freien digitalen Heiligtum im Dienst der katholischen Universalkirche, vollkommen frei von Werbung und Bezahlschranken.

Gerne bieten wir Ihren Alumnen ein institutionelles Förderprogramm für den dauerhaft freien Zugang zu unseren liturgischen Hilfen an (Betrachteter Rosenkranz mit Latein-Schalter, Gebetbuch der 12 Katechismusgebete, Römisches Martyrologium).

Durch unsere katholischen Wohltäter kann Ihr Seminar ohne jegliche finanzielle Lasten und unter absolutem Schutz der Privatsphäre gefördert werden.

Für die Zusendung des Pastoral-Kits für Ihre Hauskapelle stehen wir Ihnen gerne zur Verfügung.

Im geschwisterlichen Gebet für geistliche Berufungen verbunden,
Sekretariat für kirchliche Partnerschaften und liturgische Förderung
LumenPax · Digitales Liturgisches Heiligtum`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Alemán]`
    },
    tl: {
      title: "Modelo A: Mga Seminaryo ng Simbahang Katolika",
      subject: "Pormasyong Panukala at Kapatirang Pagtulong — LumenPax para sa Seminaryo",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Kagalang-galang na Rehtor at mga Tagapaghubog:

Kapayapaan at kabutihan kay Kristo Hesus.

Kami ay magalang na sumusulat sa inyo mula sa LumenPax (www.lumenpax.org), isang bukas na dambanang liturhiko para sa Simbahang Katolika sa buong daigdig, malaya sa komersyal na patalastas at bayad.

Nais naming ipagkaloob sa inyong mga seminarista ang programa ng Kapatirang Pagtulong upang magamit nang libre ang aming mga banal na debosyon: ang Banal na Rosaryo na may wikang Latin, ang Aklat-Debosyonal at ang Martirolohyo Romano.

Sa tulong ng mga Katolikong tagapagtaguyod, ang inyong seminaryo ay maaaring tanggapin nang walang anumang bayad o pangangailangan ng personal na datos.

Nakahanda kaming maglingkod upang maipamahagi ang Pastoral Kit para sa inyong kapilya.

Kaisa sa panalangin para sa mga bokasyon sa pagpapari,
Kalihiman ng Ugnayang Liturhiko
LumenPax · Dambanang Liturhiko`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Tagalo]`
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

വൈദികവിളികൾക്കായുള്ള പ്രാർത്ഥനയിൽ ഒന്നിച്ചുചേർന്നു കൊണ്ട്,
ലിറ്റർജിക്കൽ സഖ്യ വിഭാഗം
LumenPax · ഡിജിറ്റൽ അൾത്താര`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Malayalam]`
    },
    id: {
      title: "Model A: Seminari Tinggi Katolik",
      subject: "Proposal Pembinaan Rohani & Kemitraan Liturgis — LumenPax untuk Seminari",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Romo Rektor dan Para Pembina yang Terhormat:

Salam damai dan sukacita dalam Kristus Yesus.

Kami menyapa komunitas seminari Anda dari LumenPax (www.lumenpax.org), sebuah santuari liturgis digital yang melayani Gereja Katolik Universal, bebas dari iklan komersial dan biaya langganan.

Kami ingin mempersembahkan program Kemitraan Rohani bagi para frater calon imam: Doa Rosario Suci dengan pilihan Bahasa Latin, Buku Doa 12 Doa Dasar Katekismus, dan Martirologi Romawi harian.

Melalui para dermawan Katolik kami, seminari Anda dapat didukung secara penuh tanpa biaya operasional apa pun dan dengan privasi data yang terlindungi.

Kami siap membantu membagikan Kit Pastoral resmi untuk kapel dan perpustakaan Anda.

Dalam persekutuan doa bagi panggilan imamat suci,
Sekretariat Kemitraan Liturgis
LumenPax · Altar Liturgis Digital`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Indonesio]`
    },
    vi: {
      title: "Mẫu A: Đại Chủng Viện & Học Viện Thần Học",
      subject: "Đề Án Mục Vụ & Bảo Trợ Phụng Vụ Kỹ Thuật Số — LumenPax cho Chủng Viện",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Kính gửi Cha Giám Đốc và Quý Ban Đào Tạo:

Bình an trong Chúa Kitô.

Chúng con trân trọng gửi thư này từ LumenPax (www.lumenpax.org), nơi thánh phụng vụ kỹ thuật số phục vụ Giáo Hội Công Giáo Hoàn Vũ, hoàn toàn miễn phí, không quảng cáo và không thu phí người dùng.

Chúng con ước mong được đồng hành với quý thầy đại chủng sinh qua việc bảo trợ phụng vụ: Kinh Mân Côi suy niệm song ngữ La Tinh, Sách Kinh 12 Kinh Giáo Lý Căn Bản và Hạnh Các Thánh 365 ngày.

Nhờ các ân nhân Công Giáo hảo tâm, chủng viện của quý Cha có thể được bảo trợ hoàn toàn miễn phí mà không cần bất kỳ thông tin cá nhân nào.

Chúng con luôn sẵn lòng gửi Bộ Tài Liệu Mục Vụ chính thức cho nhà nguyện và chủng sinh.

Trong tâm tình hiệp thông cầu nguyện cho ơn gọi linh mục,
Ban Thư Ký Hiệp Lực Phụng Vụ
LumenPax · Bàn Thờ Kỹ Thuật Số`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Vietnamita]`
    },
    ko: {
      title: "양식 A: 대신학교 및 가톨릭 대신학원",
      subject: "영성 양성 및 디지털 전례 지원 제안 — 신학교를 위한 LumenPax",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `존경하는 학장 신부님 및 양성 담당 교수진 귀하:

그리스도 안에서 평화와 일치를 빕니다.

보편 교회를 섬기는 비영리 디지털 전례 공간 LumenPax (www.lumenpax.org)에서 서신을 드립니다. 본 플랫폼은 상업적 광고나 유료 결제 없이 순수하게 운영됩니다.

귀 신학교의 신학생들을 위하여 라틴어 전례 묵주기도, 교리서 12대 기본 기도문, 365일 로마 순교록을 전면 무료로 봉헌하고자 합니다.

가톨릭 후원자들의 나눔을 통하여 귀 신학교는 어떠한 재정적 부담이나 개인정보 요구 없이 영성 도구를 지원받으실 수 있습니다.

원내 성당 및 도서관을 위한 사목 키트 배포를 위해 언제든 성심껏 협력하겠습니다.

거룩한 사제 성소를 위한 기도의 일치 안에서,
전례 후원 및 연대 사무국
LumenPax · 디지털 제대`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Coreano]`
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

Tuko tayari kutoa Vifaa vya Kichungaji kwa ajili ya kanisa lenu na wanafunzi.

Katika umoja wa sala kwa ajili ya wito wa kipadre,
Sekretarieti ya Mahusiano ya Kiliturujia
LumenPax · Madhabahu ya Kidijitali`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Suajili]`
    },
    hr: {
      title: "Model A: Katolička Bogoslovna Sjemeništa",
      subject: "Formativni Prijedlog i Liturgijski Mecenat — LumenPax za Sjemeništa",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Poštovani oče Rektore i odgojitelji:

Mir i dobro u Kristu Isusu.

Obraćamo vam se iz LumenPaxa (www.lumenpax.org), digitalnog liturgijskog svetišta u službi Opće Crkve, slobodnog od reklama i komercijalnih pretplata.

Želimo ponuditi vašoj sjemenišnoj zajednici program Institucionalnog Mecenata za besplatno korištenje naših molitvenih alata: razmatrane Svete Krunice s latinskim tekstom, Molitvenika s 12 temeljnih molitava i Rimskog Martirologija.

Zahvaljujući katoličkim dobročiniteljima, vaše sjemenište može biti sponzorirano bez ikakvih troškova i uz potpunu zaštitu privatnosti.

Stojimo vam na raspolaganju za dostavu Pastoralnog Kita za vašu kapelu.

U zajedništvu molitve za svećenička zvanja,
Tajništvo za Liturgijski Mecenat
LumenPax · Digitalni Oltar`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Croata]`
    },
    ht: {
      title: "Modèl A: Gran Semenè Katolik",
      subject: "Pwopozisyon Fòmasyon ak Mesenat Litijik — LumenPax pou Semenè",
      subjectEs: "Propuesta Formativa y Mecenazgo Litúrgico Digital — LumenPax para Seminarios",
      body: `Monpè Rektè ak Ekip Fòmatè yo:

Lapè ak benediksyon nan Jezikri.

Nou kontan ekri kominote fòmasyon nou an depi LumenPax (www.lumenpax.org), yon lotèl litijik dijital nan sèvis Legliz Katolik Inivèsèl la, san piblisite ni peman komèsyal.

Nou ta renmen mete a dispozisyon seminaris nou yo pwogram Mesenat Enstitisyonèl pou itilize Chaplè Sen medite ak konmitatè laten, Liv Priyè 12 Lapriyè Fondamantal Katechis la ak Kalandriye Sen yo.

Gras a byenfetè nou yo, semenè nou an ka jwenn parennaj sa a san okenn depans ni bezwen bay enfòmasyon pèsonèl.

Nou rete disponib pou voye Twous Pastoral la pou chapèl ak bibliyotèk la.

Nan inyon lapriyè pou vokasyon prèt yo,
Sekretarya pou Mesenat Litijik
LumenPax · Lotèl Dijital`,
      bodyEs: `Reverendo Padre Rector y Formadores: Paz y bien en Cristo Jesús... [Presentación a Seminarios en Criollo Haitiano]`
    }
  },

  // --------------------------------------------------------------------------
  // PLANTILLA B: UNIVERSIDADES Y COLEGIOS (Capilla del Campus & Pastoral Juvenil)
  // --------------------------------------------------------------------------
  university_school: {
    es: {
      title: "Plantilla B: Universidades y Colegios Católicos",
      subject: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Estimados Directores y Coordinadores de Pastoral:

Paz y bien en el Señor.

Desde LumenPax (www.lumenpax.org) nos acercamos a su institución educativa para proponer una alianza fraterna que dote a sus estudiantes y familias de una 'Capilla Digital del Campus'.

Nuestro santuario está concebido para jóvenes, libre de distracciones comerciales y diseñado con privacidad estricta. Ofrece el Examen de Conciencia interactivo para la Confesión, el Santo Rosario meditado y oraciones de los santos patronos de la juventud (San Carlo Acutis, San Juan Bosco, San Juan Pablo II).

Mediante nuestro programa de Mecenazgo, facilitamos códigos litúrgicos y carteleras con Códigos QR sagrados para que los alumnos recen con hondura en el aula y el hogar.

A su disposición para enriquecer la pastoral juvenil de su comunidad,
Dirección de Alianzas Educativas y Universitarias
LumenPax · Pastoral y Cultura Católica`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades]`
    },
    en: {
      title: "Template B: Universities and Catholic Schools",
      subject: "Educational Alliance & Digital Campus Chapel for Students — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Dear School Leaders and Campus Ministry Directors:

Peace and grace in our Lord Jesus Christ.

We reach out to your educational community from LumenPax (www.lumenpax.org) to propose an institutional partnership offering your students a sacred 'Digital Campus Chapel'.

Designed intentionally without distracting ads or data tracking, LumenPax offers young people a guided Examination of Conscience for Confession, the contemplative Holy Rosary, and prayers inspired by youthful patrons (St. Carlo Acutis, St. John Bosco, St. John Paul II).

Through our Catholic Sponsorship initiative, your institution can receive official posters with liturgical QR codes to foster deep student prayer in campus centers and dormitories.

Warmly in Christ and ready to assist your student pastoral outreach,
Office of Academic and Youth Partnerships
LumenPax · Digital Campus Ministry`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Inglés]`
    },
    pt: {
      title: "Modelo B: Universidades e Colégios Católicos",
      subject: "Aliança Educativa e Capela Digital Universitária — LumenPax para Jovens",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Estimados Diretores e Coordenadores de Pastoral:

Paz e bem no Senhor.

A partir de LumenPax (www.lumenpax.org), propomos à vossa instituição de ensino uma parceria fraterna para disponibilizar aos estudantes uma verdadeira 'Capela Digital'.

Livre de anúncios e algoritmos invasivos, LumenPax proporciona aos jovens o Exame de Consciência guiado para a Confissão, o Santo Terço e invocações de santos padroeiros da juventude (São Carlo Acutis, Dom Bosco, São João Paulo II).

Através do nosso programa de Mecenato, enviamos cartazes oficiais com Códigos QR litúrgicos para salas de aula, capelas e grupos universitários.

À vossa inteira disposição para apoiar a pastoral estudantil,
Secretariado de Parcerias Educativas
LumenPax · Pastoral da Juventude Católica`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Portugués]`
    },
    it: {
      title: "Modello B: Università e Istituti Cattolici",
      subject: "Alleanza Formativa e Cappella Digitale del Campus — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Chiarissimi Presidi e Direttori della Pastorale Giovanile:

Pace e bene nel Signore Gesù.

Dalla piattaforma LumenPax (www.lumenpax.org), presentiamo alla vostra comunità accademica una proposta di collaborazione per creare una 'Cappella Digitale del Campus'.

Completamente gratuito e privo di distrazioni pubblicitarie, il santuario offre agli studenti l'Esame di Coscienza per la Confessione, il Santo Rosario e orazioni dei santi patroni della gioventù (San Carlo Acutis, San Giovanni Bosco, San Giovanni Paolo II).

Con il sostegno del nostro Mecenatismo, forniamo locandine ufficiali con QR Code liturgico per ravvivare la vita spirituale nel vostro ateneo.

A vostra disposizione per servire la pastorale giovanile,
Ufficio per le Relazioni Universitarie ed Educative
LumenPax · Cultura e Fede Giovanile`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Italiano]`
    },
    fr: {
      title: "Modèle B : Universités et Établissements Scolaires",
      subject: "Partenariat Éducatif et Chapelle Numérique du Campus — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Chers Chefs d'Établissement et Aumôniers :

Paix et espérance dans le Seigneur.

LumenPax (www.lumenpax.org) s'adresse à votre communauté scolaire pour vous soumettre une alliance pastorale dotant vos élèves d'une 'Chapelle Numérique de Campus'.

À l'abri des algorithmes commerciaux, notre plateforme aide les jeunes à prier avec l'Examen de Conscience préparatoire à la Confession, le Saint Rosaire et les prières des grands patrons de la jeunesse (Bienheureux Carlo Acutis, Saint Jean Bosco, Saint Jean-Paul II).

Grâce à notre fonds de parrainage, votre école peut recevoir nos affiches à Code QR sacré pour les oratoires et foyers étudiants.

Fraternellement dévoués à votre mission pastorale,
Direction des Alliances Éducatives
LumenPax · Pastorale Étudiante et Scolaire`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Francés]`
    },
    pl: {
      title: "Wzór B: Uniwersytety i Szkoły Katolickie",
      subject: "Przymierze Formacyjne i Cyfrowa Kaplica Kampusu — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Szanowni Państwo Dyrektorzy i Duszpasterze Młodzieży:

Pokój i dobro w Panu naszym Jezusie Chrystusie.

Zwracamy się z LumenPax (www.lumenpax.org), aby zaproponować Waszej placówce stworzenie 'Cyfrowej Kaplicy Kampusu' dla studentów i uczniów.

Bez reklam i komercyjnego szumu, LumenPax oferuje rachunek sumienia przed spowiedzią, Różaniec Święty oraz modlitwy świętych orędowników młodzieży (bł. Carlo Acutis, św. Jan Bosko, św. Jan Paweł II).

W ramach Mecenatu przekazujemy plakaty z liturgicznymi kodami QR do powieszenia w kaplicach i salach katechetycznych.

Z gotowością do wspierania duszpasterstwa młodzieży,
Dział Współpracy Edukacyjnej i Akademickiej
LumenPax · Duszpasterstwo Młodzieży`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Polaco]`
    },
    de: {
      title: "Muster B: Katholische Universitäten und Schulen",
      subject: "Bildungsbündnis und digitale Campus-Kapelle — LumenPax für die Jugend",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Sehr geehrte Schulleitungen und Hochschulseelsorger:

Friede und Heil im Herrn.

Von LumenPax (www.lumenpax.org) schlagen wir Ihrer Bildungseinrichtung eine fruchtbare Partnerschaft vor: eine 'Digitale Campus-Kapelle' für junge Menschen.

Frei von Werbealgorithmen bietet LumenPax Hilfen zur Gewissenserforschung vor der Beichte, den Rosenkranz und Fürbitten der Jugendpatrone (hl. Carlo Acutis, hl. Johannes Bosco, hl. Johannes Paul II.).

Durch unser Förderprogramm stellen wir offizielle Plakate mit liturgischen QR-Codes für Ihre Schulkapellen und Hochschulgemeinden kostenfrei bereit.

Im geschwisterlichen Dienst an der Jugend,
Bereich Kirchliche Hochschularbeit
LumenPax · Katholische Campus-Seelsorge`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Alemán]`
    },
    tl: {
      title: "Modelo B: Pamantasan at Paaralang Katoliko",
      subject: "Ugnayang Pormasyon at Digital na Kapilya para sa Kabataan — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Minamahal na mga Tagapamahala at Direktor ng Pastoral ng Kabataan:

Kapayapaan at pagpapala ng Panginoong Hesukristo.

Mula sa LumenPax (www.lumenpax.org), nais naming mag-alok ng pagtutulungan upang bigyan ang inyong mga mag-aaral ng 'Digital na Kapilya sa Paaralan'.

Malinis at walang patalastas, ang plataporma ay naglalaman ng gabay sa Pagsusuri ng Budhi sa Kumpisal, Banal na Rosaryo at mga panalangin kay San Carlo Acutis, San Juan Bosco at San Juan Pablo II.

Sa ilalim ng aming Kapatirang Pagtulong, handa kaming magpadala ng mga poster na may sagradong QR code para sa inyong mga kapilya at silid-aralan.

Kaisa sa paggabay sa pananampalataya ng kabataan,
Kagawaran ng Ugnayang Pampaaralan
LumenPax · Pastoral ng Kabataan`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Tagalo]`
    },
    ml: {
      title: "മാതൃക B: സർവ്വകലാശാലകൾക്കും സ്കൂളുകൾക്കുമുള്ള കത്ത്",
      subject: "യുവജനങ്ങൾക്കായുള്ള ഡിജിറ്റൽ പ്രാർത്ഥനാ സൗകര്യം — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `ബഹുമാനപ്പെട്ട അധ്യാപകരേ, ക്യാമ്പസ് മിനിസ്ട്രി ഡയറക്ടർമാരേ:

ഈശോമിശിഹായിൽ സ്നേഹവും സമാധാനവും.

ലുമെൻപാക്സിൽ (www.lumenpax.org) നിന്ന് നിങ്ങളുടെ വിദ്യാർത്ഥികൾക്കായി ഒരു 'ഡിജിറ്റൽ ക്യാമ്പസ് ചാപ്പൽ' സമർപ്പിക്കാൻ ഞങ്ങൾ ആഗ്രഹിക്കുന്നു.

വാണിജ്യപരസ്യങ്ങളില്ലാത്ത ഈ പ്ലാറ്റ്ഫോം കുമ്പസാരത്തിനായുള്ള മനസ്സാക്ഷി പരിശോധന, വിശുദ്ധ ജപമാല, യുവജന വിശുദ്ധരായ വിശുദ്ധ കാർലോ അക്കൂട്ടീസ്, വിശുദ്ധ ഡോൺ ബോസ്കോ, വിശുദ്ധ ജോൺ പോൾ രണ്ടാമൻ എന്നിവരുടെ പ്രാർത്ഥനകൾ നൽകുന്നു.

ക്യാമ്പസ് ചാപ്പലുകൾക്കായി ക്യു.ആർ കോഡ് അടങ്ങിയ സൗജന്യ പോസ്റ്ററുകൾ നൽകാൻ ഞങ്ങൾ തയ്യാറാണ്.

വിദ്യാർത്ഥി ശുശ്രൂഷയിൽ പങ്കുചേർന്നുകൊണ്ട്,
വിദ്യാഭ്യാസ സഖ്യ വിഭാഗം
LumenPax · യുവജന അപ്പസ്തോലേറ്റ്`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Malayalam]`
    },
    id: {
      title: "Model B: Universitas & Sekolah Menengah Katolik",
      subject: "Kemitraan Rohani & Kapel Digital Kampus bagi Kaum Muda — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Bapak/Ibu Pimpinan Sekolah dan Tim Pastoral Kampus yang Terhormat:

Salam damai dalam kasih Kristus.

LumenPax (www.lumenpax.org) mempersembahkan inisiatif 'Kapel Digital Kampus' bagi komunitas pelajar dan mahasiswa Katolik Anda.

Bebas dari iklan komersial, LumenPax menyediakan Pemeriksaan Batin untuk Sakramen Tobat, Doa Rosario, serta devosi para kudus pelindung pemuda (St. Carlo Acutis, St. Yohanes Bosko, St. Yohanes Paulus II).

Melalui program kemitraan kami, kami menyediakan poster resmi dengan QR Code liturgis untuk kapel sekolah dan ruang kelas.

Kami siap mendukung perutusan pastoral sekolah Anda,
Divisi Hubungan Pendidikan dan Kampus
LumenPax · Pastoral Kaum Muda Katolik`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Indonesio]`
    },
    vi: {
      title: "Mẫu B: Đại Học và Trường Học Công Giáo",
      subject: "Liên Minh Giáo Dục & Nhà Nguyện Kỹ Thuật Số cho Giới Trẻ — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Kính gửi Ban Giám Hiệu và Quý Cha Đặc Trách Giới Trẻ:

Bình an trong Chúa Giêsu Kitô.

Từ LumenPax (www.lumenpax.org), chúng con xin đề xuất một liên minh mục vụ để trao tặng học sinh và sinh viên một 'Nhà Nguyện Kỹ Thuật Số'.

Không quảng cáo phiền toái, LumenPax cung cấp phần Xét Mình Xưng Tội, Kinh Mân Côi và lời cầu nguyện của các Đấng Bảo Trợ giới trẻ (Chân phước Carlo Acutis, Thánh Gioan Bosco, Thánh Gioan Phaolô II).

Chúng con sẵn lòng cung cấp áp phích mã QR phụng vụ để đặt tại nhà nguyện và phòng sinh hoạt của trường.

Kính chúc quý trường nhiều hoa trái thiêng liêng,
Ban Mục Vụ Giáo Dục và Học Đường
LumenPax · Mục Vụ Sinh Viên`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Vietnamita]`
    },
    ko: {
      title: "양식 B: 가톨릭 대학교 및 가톨릭 중고등학교",
      subject: "청소년 및 청년을 위한 디지털 캠퍼스 경당 협약 — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `존경하는 교장 선생님 및 교목처 신부님 귀하:

주님의 은총과 평화가 함께하시길 빕니다.

LumenPax (www.lumenpax.org)에서 귀교의 학생들을 위하여 '디지털 캠퍼스 경당' 프로그램을 제안합니다.

상업적 광고가 없는 순수한 환경에서, 학생들을 위한 고해성사 성찰표, 묵주기도 및 청소년의 수호성인(복자 카를로 아쿠티스, 성 요한 보스코, 성 요한 바오로 2세) 기도문을 제공합니다.

학교 성당 및 게시판에 부착할 수 있는 전례 QR 코드 포스터를 무상으로 지원해 드립니다.

젊은이들의 신앙 양성을 위해 기쁜 마음으로 함께하겠습니다,
교육 및 대학 사목 연대처
LumenPax · 가톨릭 청년 사목`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Coreano]`
    },
    sw: {
      title: "Mfano B: Vyuo Vikuu na Shule za Kikatoliki",
      subject: "Ushirikiano wa Malezi na Kikanisa cha Kidijitali cha Wanafunzi — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Wakuu wa Shule na Walezi wa Utume wa Vijana:

Amani ya Bwana wetu Yesu Kristo iwe nanyi.

Kutoka LumenPax (www.lumenpax.org), tunapendekeza ushirikiano wa kichungaji kutoa 'Kikanisa cha Kidijitali' kwa wanafunzi wenu.

Bila matangazo, jukwaa lina zana ya Uchunguzi wa Dhamiri kwa ajili ya Ungamo, Rozari Takatifu na sala za watakatifu wa vijana (Mwenyeheri Carlo Acutis, Mtakatifu Yohane Bosco, Mtakatifu Yohane Paulo II).

Tuko tayari kutoa mabango yenye QR code za kiliturujia kwa ajili ya oratory na madarasa yenu.

Tuko tayari kuwasaidia katika utume wa vijana,
Kitengo cha Ushirikiano wa Kielimu
LumenPax · Utume wa Vijana Wakatoliki`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Suajili]`
    },
    hr: {
      title: "Model B: Katolička Sveučilišta i Gimnazije",
      subject: "Formativni Savez i Digitalna Kapelica Kampusa — LumenPax za Mlade",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Poštovani ravnatelji i pastoralni koordinatori:

Mir i dobro u Gospodinu.

Iz LumenPaxa (www.lumenpax.org) predlažemo vašoj odgojno-obrazovnoj ustanovi suradnju kojom učenicima darujemo 'Digitalnu Kapelicu Kampusa'.

Bez reklama i distrakcija, platforma nudi interaktivni ispit savjesti za svetu ispovijed, Krunicu te molitve zaštitnika mladih (bl. Carlo Acutis, sv. Ivan Bosco, sv. Ivan Pavao II.).

Kroz program mecenata dostavljamo liturgijske plakate s QR kodom za vaše kapele i školske prostore.

Stojimo na raspolaganju za podršku pastoralu mladih,
Ured za Obrazovnu i Sveučilišnu Suradnju
LumenPax · Pastoral Mladih`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Croata]`
    },
    ht: {
      title: "Modèl B: Inivèsite ak Lekòl Katolik",
      subject: "Patenarya Edikatif ak Chapèl Dijital pou Jenn Yo — LumenPax",
      subjectEs: "Alianza Formativa y Devocionario Digital para la Juventud — LumenPax",
      body: `Chè Direktè ak Responsab Pastoral Lekòl yo:

Lapè ak favè Jezikri avèk nou.

Depi LumenPax (www.lumenpax.org), nou kontan pwopoze yon alyans pou bay elèv nou yo yon 'Chapèl Dijital'.

San okenn piblisite, LumenPax ofri Egzamen Konsyans pou Konfesyon, Chaplè Sen ak lapriyè sen pwotektè jèn yo (Beni Carlo Acutis, Sen Jan Bosco, Sen Jan Pòl II).

Gras a pwogram parennaj nou an, nou ka voye afich ofisyèl ak Kòd QR litijik pou mete nan sal ak chapèl lekòl la.

Toujou pare pou ede pastoral lafwa jèn yo,
Biwo Patenarya Edikatif ak Inivèsitè
LumenPax · Pastoral Jèn Katolik`,
      bodyEs: `Estimados Directores y Coordinadores de Pastoral: Paz y bien... [Colegios y Universidades en Criollo Haitiano]`
    }
  },

  // --------------------------------------------------------------------------
  // PLANTILLA C: PROPUESTA A MECENAS Y BIENHECHORES (Apadrinar una Institución)
  // --------------------------------------------------------------------------
  sponsor_proposal: {
    es: {
      title: "Plantilla C: Propuesta a Mecenas y Bienhechores",
      subject: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Estimado Bienhechor y Amigo de LumenPax:

Que la paz de Cristo reine en su hogar y obras.

Le escribimos para presentarle una oportunidad fecunda de apostolado: el Programa de Mecenazgo y Apadrinamiento Católico de LumenPax (www.lumenpax.org).

A través de esta vía, familias benefactoras y empresas con sensibilidad de fe pueden apadrinar íntegramente la implementación de LumenPax en un Seminario Mayor, una Escuela Diocesana en zona de escasos recursos o una Diócesis bajo persecución o necesidad.

Su patrocinio financia de manera limpia y sin intermediarios el sostenimiento tecnológico, garantizando que cientos de futuros sacerdotes y jóvenes se formen con devocionarios, acompañamiento coral del Rosario y santoral perpetuo.

Nos honraría coordinar con usted qué institución específica desea apadrinar de nuestro registro de obras postuladas.

Con profunda gratitud y oraciones diarias ante el Altar,
Secretaría del Fondo Fraterno de Mecenazgo
LumenPax · Red Universal de Oración`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas]`
    },
    en: {
      title: "Template C: Proposal to Catholic Patrons and Benefactors",
      subject: "Christian Stewardship Proposal — Sponsor a Catholic Seminary or Mission with LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Dear Benefactor and Friend of LumenPax:

May the peace and grace of Christ abide with your family and good works.

We write to present a fruitful apostolate: the LumenPax Catholic Institutional Sponsorship Program (www.lumenpax.org).

Through this initiative, Christian patrons and philanthropic families can fully sponsor the deployment of LumenPax in a Catholic Major Seminary, a needy missionary school, or a diocesan community enduring conflict or hardship.

Your gift directly sustains the independent infrastructure, ensuring seminarians, students, and faithful receive uninterrupted, ad-free access to liturgical prayers, the Holy Rosary, and Catholic catechesis.

We would be delighted to consult with you on selecting a specific institution from our registry seeking sponsorship.

In prayerful gratitude and daily commemoration at the Altar,
Secretariat for the Fraternal Sponsorship Fund
LumenPax · Universal Prayer Network`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Inglés]`
    },
    pt: {
      title: "Modelo C: Proposta a Mecenas e Benfeitores",
      subject: "Proposta de Mecenato Católico — Apadrinhar um Seminário com LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Prezado Benfeitor e Irmão em Cristo:

Que a paz de Nosso Senhor habite sempre no vosso lar e nas vossas obras.

Apresentamos-lhe uma nobre via de caridade cristã: o Programa de Mecenato Institucional de LumenPax (www.lumenpax.org).

Por este meio, famílias e empresas católicas podem apadrinhar integralmente a presença de LumenPax num Seminário Maior, numa escola diocesana ou numa comunidade missionária com carências materiais.

O vosso apoio sustenta a infraestrutura técnica sagrada, permitindo que futuros sacerdotes e jovens rezem com o Santo Terço meditado, o Devocionário integral e o Martirológio.

Será uma alegria dialogar convosco para escolher a instituição que mais toque o vosso coração apostólico.

Com orações diárias de gratidão diante do Altar,
Secretaria do Fundo Fraterno de Mecenato
LumenPax · Rede Universal de Oração`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Portugués]`
    },
    it: {
      title: "Modello C: Proposta a Mecenati e Benefattori",
      subject: "Proposta di Mecenatismo Cristiano — Adottare un Seminario Cattolico con LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Gentilissimo Benefattore e Fratello nel Signore:

La pace di Cristo regni sempre nella vostra vita e nelle vostre opere di carità.

Desideriamo sottoporre alla vostra benevolenza il Programma di Mecenatismo Istituzionale di LumenPax (www.lumenpax.org).

Con questo strumento, famiglie e sostenitori cattolici possono sponsorizzare integralmente l'adozione di LumenPax in un Seminario Maggiore o in una scuola diocesana in aree di missione.

Il vostro contributo sostiene la libertà e la gratuità della piattaforma, donando a seminaristi e giovani fedeli un santuario quotidiano di preghiera privo di spot commerciali.

Saremmo lieti di concordare insieme quale realtà ecclesiale del nostro registro desiderate sostenere.

Con riconoscenza e ricordo continuo nella preghiera,
Segreteria del Fondo Fraterno di Mecenatismo
LumenPax · Rete Universale di Preghiera`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Italiano]`
    },
    fr: {
      title: "Modèle C : Proposition aux Mécènes et Bienfaiteurs",
      subject: "Proposition de Mécénat Chrétien — Parrainer un Séminaire avec LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Cher Bienfaiteur et Ami de l'Église :

Que la paix et la bénédiction de Notre-Seigneur demeurent sur vous.

Nous venons vous présenter une féconde initiative d'apostolat : le Programme de Mécénat Catholique de LumenPax (www.lumenpax.org).

Cette démarche permet à des familles chrétiennes ou fondations de parrainer intégralement un Grand Séminaire, une institution scolaire ou une communauté en détresse humanitaire.

Votre générosité assure la gratuité perpétuelle de ce sanctuaire liturgique, permettant à de futurs prêtres et jeunes de méditer le Rosaire et d'approfondir la foi catholique sans aucune intrusion publicitaire.

Nous serions très honorés de vous présenter les communautés en attente de parrainage.

Avec notre reconnaissance émue et nos prières quotidiennes,
Secrétariat du Fonds Fraternel de Mécénat
LumenPax · Réseau Universel de Prière`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Francés]`
    },
    pl: {
      title: "Wzór C: Propozycja dla Darczyńców i Mecenasów",
      subject: "Chrześcijański Mecenat Liturgiczny — Objęcie patronatem Seminarium z LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Szanowny Dobroczyńco i Przyjacielu LumenPax:

Niech pokój i łaska Chrystusa napełniają Twoje serce i dom.

Pragniemy przedstawić piękne dzieło apostolskie: Program Katolickiego Mecenatu Instytucjonalnego LumenPax (www.lumenpax.org).

Dzięki niemu darczyńcy indywidualni oraz katolickie firmy mogą objąć mecenatem Wyższe Seminarium Duchowne lub szkołę w rejonie misyjnym.

Twoje wsparcie pozwala utrzymać to sanktuarium wolnym od reklam, gwarantując seminarzystom i młodzieży bezpłatny dostęp do Różańca, modlitewnika oraz skarbów tradycji Kościoła.

Z radością wskażemy placówki oczekujące na mecenat w naszym rejestrze.

Z wdzięcznością i pamięcią w codziennej modlitwie,
Sekretariat Funduszu Braterskiego Mecenatu
LumenPax · Powszechna Sieć Modlitwy`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Polaco]`
    },
    de: {
      title: "Muster C: Angebot für Förderer und Wohltäter",
      subject: "Liturgische Patenschaft — Förderung eines Priesterseminars mit LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Sehr geehrter Förderer und Freund von LumenPax:

Der Friede Christi sei mit Ihnen und Ihrer Familie.

Wir möchten Ihnen eine fruchtbare Initiative christlicher Förderung vorstellen: das kirchliche Patenschaftsprogramm von LumenPax (www.lumenpax.org).

Auf diesem Weg können katholische Förderer die Nutzung von LumenPax in einem Priesterseminar oder einer bedürftigen katholischen Bildungseinrichtung vollständig ermöglichen.

Ihre Hilfe gewährleistet den werbefreien und unabhängigen Erhalt des Heiligtums für angehende Priester und Gläubige weltweit.

Gerne stimmen wir mit Ihnen ab, welche Institution aus unserer Vorschlagsliste Sie begleiten möchten.

In dankbarer Verbundenheit im täglichen Gebet vor dem Altar,
Sekretariat des brüderlichen Förderfonds
LumenPax · Weltweites Gebetsnetzwerk`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Alemán]`
    },
    tl: {
      title: "Modelo C: Panukala sa mga Tagapagtaguyod at Donasyon",
      subject: "Panukala ng Katolikong Pagtulong — Pagtustos sa Seminaryo kasama ang LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Mahal na Tagapagtaguyod at Kapatid kay Kristo:

Sumainyo nawa ang kapayapaan at pagpapala ng ating Panginoon.

Ipinakikilala namin sa inyo ang Programang Kapatirang Pagtulong ng LumenPax (www.lumenpax.org).

Sa pamamagitan nito, ang mga Katolikong pamilya at negosyo ay maaaring mag-isponsor sa isang Seminaryo o paaralang Katoliko na nangangailangan ng tulong espiritwal.

Tinitiyak ng inyong handog na mananatiling libre at walang patalastas ang mga panalangin para sa mga seminarista at kabataan.

Ikinagagalak naming ipagkatiwala sa inyo ang listahan ng mga institusyong naghihintay ng tulong.

Kalakip ang aming pasasalamat at panalangin sa Altar,
Kalihiman ng Kapatirang Pagtulong
LumenPax · Dambana ng Panalangin`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Tagalo]`
    },
    ml: {
      title: "മാതൃക C: അഭ്യുദയകാംക്ഷികൾക്കുള്ള കത്ത്",
      subject: "സെമിനാരികളെ ദത്തെടുക്കാനുള്ള സ്പോൺസർഷിപ്പ് പദ്ധതി — LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `പ്രിയപ്പെട്ട സുവിശേഷ മിത്രമേ:

ഈശോമിശിഹായിൽ സ്നേഹവും അനുഗ്രഹങ്ങളും നേരുന്നു.

കത്തോലിക്കാ സ്ഥാപനങ്ങളെ സഹായിക്കാനായി ലുമെൻപാക്സ് (www.lumenpax.org) ആരംഭിച്ച വിശുദ്ധ പദ്ധതി ഞങ്ങൾ നിങ്ങളുടെ മുൻപിൽ സമർപ്പിക്കുന്നു.

ഒരു മേജർ സെമിനാരിയെയോ പാവപ്പെട്ട മിഷൻ സ്കൂളുകളെയോ ഡിജിറ്റലായി സ്പോൺസർ ചെയ്യാൻ സുമനസ്സുകളായ കുടുംബങ്ങൾക്ക് ഇതിലൂടെ സാധിക്കുന്നു.

നിങ്ങളുടെ കാരുണ്യം മൂലം പരസ്യങ്ങളില്ലാതെ വിദ്യാർത്ഥികൾക്കും വൈദികാർത്ഥികൾക്കും ഈ ആത്മീയ സങ്കേതം സൗജന്യമായി ഉപയോഗിക്കാൻ സാധിക്കും.

ദത്തെടുക്കാനാഗ്രഹിക്കുന്ന സ്ഥാപനത്തെ തെരഞ്ഞെടുക്കാൻ ഞങ്ങൾ നിങ്ങളെ സഹായിക്കാം.

നിത്യമായ പ്രാർത്ഥനകളോടെ,
ലുമെൻപാക്സ് ചാരിറ്റി വിഭാഗം
LumenPax · സാർവ്വത്രിക പ്രാർത്ഥനാ കൂട്ടായ്മ`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Malayalam]`
    },
    id: {
      title: "Model C: Proposal bagi Dermawan & Pemerhati",
      subject: "Proposal Kemitraan Kristiani — Mendukung Seminari Katolik bersama LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Bapak/Ibu Sahabat dan Dermawan yang Terkasih dalam Kristus:

Semoga damai sejahtera Kristus melimpahi keluarga dan karya baik Anda.

Kami memperkenalkan Program Kemitraan Rohani LumenPax (www.lumenpax.org) sebagai wadah karya kasih nyata bagi Gereja.

Melalui program ini, para pemerhati Katolik dapat membiayai kehadiran LumenPax di Seminari Tinggi atau sekolah Katolik di daerah misi.

Bantuan Anda menjaga platform tetap bebas dari iklan dan komersialisasi, memastikan para calon imam dapat mendalami doa dan devosi dengan khusyuk.

Kami siap membantu Anda memilih institusi yang rindu menerima pendampingan ini.

Teriring doa syukur kami di hadapan Altar setiap hari,
Sekretariat Dana Persaudaraan Kemitraan
LumenPax · Jaringan Doa Universal`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Indonesio]`
    },
    vi: {
      title: "Mẫu C: Đề Án Dành Cho Quý Ân Nhân và Bảo Trợ",
      subject: "Đề Án Bảo Trợ Công Giáo — Đồng Hành Cùng Đại Chủng Viện với LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Kính gửi Quý Ân Nhân và Bạn Hữu của LumenPax:

Nguyện xin ân sủng và bình an của Chúa Kitô ở cùng quý vị.

Chúng con xin gửi đến quý vị một cơ hội tông đồ ý nghĩa: Chương Trình Bảo Trợ Giáo Hội của LumenPax (www.lumenpax.org).

Qua chương trình này, các gia đình và doanh nghiệp Công Giáo có thể tài trợ trọn gói việc áp dụng LumenPax tại một Đại Chủng Viện hoặc trường học nghèo nơi truyền giáo.

Sự quảng đại của quý vị giúp giữ cho nền tảng luôn miễn phí, không quảng cáo, nuôi dưỡng đời sống cầu nguyện cho các linh mục tương lai.

Chúng con rất mong được lắng nghe ý nguyện của quý vị để kết nối với cơ sở phù hợp.

Với lòng tri ân sâu xa và lời cầu nguyện mỗi ngày nơi Bàn Thờ,
Ban Thư Ký Quỹ Tương Trợ Phụng Vụ
LumenPax · Mạng Lưới Cầu Nguyện Hoàn Vũ`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Vietnamita]`
    },
    ko: {
      title: "양식 C: 가톨릭 후원자 및 은인을 위한 제안서",
      subject: "가톨릭 후원 제안 — LumenPax와 함께하는 신학교 결연 지원",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `존경하는 가톨릭 후원자 및 은인 귀하:

그리스도의 평화가 귀하의 가정과 하시는 일 위에 늘 함께하시길 빕니다.

보편 교회를 돕는 LumenPax (www.lumenpax.org)의 '가톨릭 제도적 결연 후원 프로그램'을 소개합니다.

신앙심 깊은 가톨릭 가정과 기업은 본 프로그램을 통해 대신학교나 소외 지역의 가톨릭 학교를 전면 후원하실 수 있습니다.

귀하의 나눔은 광고 없는 순수한 디지털 제대를 지켜주며, 미래 사제들과 청년들에게 영적 기도 도구를 전액 무료로 공급합니다.

후원을 희망하시는 구체적인 기관을 안내해 드리고자 합니다.

제대 앞에서의 매일의 감사 기도와 함께,
형제적 결연 후원 기금 사무국
LumenPax · 보편 기도 네트워크`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Coreano]`
    },
    sw: {
      title: "Mfano C: Pendekezo kwa Wafadhili wa Kikatoliki",
      subject: "Ufadhili wa Kikristo — Saidia Seminari ya Kikatoliki kupitia LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Mpendwa Mfadhili na Rafiki katika Kristo:

Amani ya Kristo itawale nyumbani mwako na kazi zako zote.

Tunakuletea fursa hii takatifu: Mpango wa Ufadhili wa Kidugu wa LumenPax (www.lumenpax.org).

Kupitia mpango huu, familia na wafanyabiashara wa Kikatoliki wanaweza kufadhili kikamilifu uwepo wa LumenPax katika Seminari Kuu au shule za misheni.

Ukarimu wako unahakikisha kuwa waseminari na vijana wanapata sala na Rozari bila gharama wala matangazo ya kibiashara.

Tutafurahi kukusaidia kuchagua taasisi ya kusaidia kutoka kwenye orodha yetu.

Kwa shukrani na sala za kila siku mbele ya Madhabahu,
Sekretarieti ya Mfuko wa Ufadhili wa Kidugu
LumenPax · Mtandao wa Sala Ulimwenguni`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Suajili]`
    },
    hr: {
      title: "Model C: Prijedlog za Dobročinitelje i Mecene",
      subject: "Prijedlog Katoličkog Mecenata — Sponzoriranje Sjemeništa putem LumenPaxa",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Poštovani dobročinitelju i prijatelju LumenPaxa:

Neka Kristov mir ispuni Vaš dom i Vaša plemenita djela.

Obraćamo Vam se s prijedlogom apostolata: Programom institucionalnog mecenata LumenPaxa (www.lumenpax.org).

Katoličke obitelji i poduzetnici mogu u potpunosti sponzorirati uvođenje LumenPaxa u bogoslovna sjemeništa ili katoličke škole u siromašnim područjima.

Vaš dar jamči rad ovog liturgijskog svetišta bez reklama i algoritama, pružajući bogoslovima svakodnevnu pomoć u molitvi i razmatranju.

Bila bi nam čast povezati Vas s institucijom koja čeka svoga dobročinitelja.

S dubokom zahvalnošću i molitvom pred Oltarom,
Tajništvo Zaklade za Liturgijski Mecenat
LumenPax · Opća Molitvena Mreža`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Croata]`
    },
    ht: {
      title: "Modèl C: Pwopozisyon pou Byenfetè ak Mesèn yo",
      subject: "Pwopozisyon Mesenat Kretyen — Pwoteje yon Semenè ak LumenPax",
      subjectEs: "Propuesta de Mecenazgo Cristiano — Apadrinar un Seminario u Obra Católica con LumenPax",
      body: `Chè Byenfetè ak Zanmi nan Kris la:

Se pou lapè Jezi kouvri fanmi ou ak tout bon zèv ou yo.

Nou ekri w pou n prezante w yon bèl opòtinite apostola: Pwogram Mesenat Enstitisyonèl LumenPax (www.lumenpax.org).

Gras a inisyativ sa a, fanmi ak antrepriz katolik ka pran an chaj yon Gran Semenè oswa yon lekòl pawas nan yon zòn ki nan difikilte.

Kado w la asire kote sa a rete gratis nèt san piblisite, pou seminaris ak jèn ka lapriyè Chaplè ak Liv Lapriyè a tout tan.

Nou t ap kontan chwazi ansanm avèk ou enstitisyon ou vle ede a.

Avèk anpil rekonesans ak lapriyè chak jou devan Lotèl la,
Sekretarya Fon Fratènèl Mesenat
LumenPax · Rezo Lapriyè Inivèsèl`,
      bodyEs: `Estimado Bienhechor: Que la paz de Cristo... [Propuesta a Mecenas en Criollo Haitiano]`
    }
  },

  // --------------------------------------------------------------------------
  // PLANTILLA D: ENTREGA DE KIT PASTORAL QR A SACERDOTES Y DIÓCESIS
  // --------------------------------------------------------------------------
  diocese_kit: {
    es: {
      title: "Plantilla D: Entrega de Kit Pastoral a Sacerdotes y Diócesis",
      subject: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Excelentísimo Señor Obispo / Estimado Párroco:

En comunión eclesial y con filial afecto en Cristo Jesús.

Desde LumenPax (www.lumenpax.org) ponemos a disposición de sus sacerdotes y parroquias el 'Kit Pastoral Litúrgico' 100% gratuito.

Este recurso incluye:
1. Afiches sagrados de alta resolución con Código QR personalizado para carteleras de templos y capillas.
2. Enlaces institucionales limpios para difundir en boletines parroquiales y grupos de WhatsApp de la comunidad.
3. Acceso libre a la oración meditada del Rosario, el Examen de Conciencia guiado para los fieles y el Martirologio Romano.

No cobramos ninguna tarifa ni recopilamos datos personales de los feligreses.

Para solicitar lotes impresos o el enlace específico para su jurisdicción, basta con responder a este correo.

Rogando a Nuestra Señora por la fecundidad de su ministerio sacerdotal,
Secretaría de Pastoral Sacerdotal y Diocesana
LumenPax · Santuario Litúrgico Digital`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR]`
    },
    en: {
      title: "Template D: Free Pastoral QR Kit for Priests and Dioceses",
      subject: "Complimentary Priestly Pastoral Kit — Sacred QR Posters for Parishes — LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Most Reverend Bishop / Dear Reverend Parish Priest:

In fraternal communion and deep priestly respect in Christ Jesus.

From LumenPax (www.lumenpax.org), we place at the disposal of your clergy and parishes our 100% complimentary 'Pastoral Liturgical Kit'.

This parish kit provides:
1. High-resolution sacred posters featuring a dedicated QR code for church noticeboards and vestibules.
2. Direct parish links for distribution across church bulletins and community messaging channels.
3. Open, ad-free access to the contemplative Holy Rosary, guided Examination of Conscience for Confession, and the Roman Martyrology.

We require no user fees and adhere strictly to Zero-Knowledge anonymity for all parishioners.

Simply reply to this message to coordinate the issuance of your parish link or printable materials.

Praying for the spiritual fruitfulness of your priestly ministry,
Secretariat for Clergy and Diocesan Outreach
LumenPax · Digital Liturgical Sanctuary`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Inglés]`
    },
    pt: {
      title: "Modelo D: Kit Pastoral Gratuito para Sacerdotes e Dioceses",
      subject: "Kit Pastoral Sacerdotal Gratuito — Cartazes com Código QR Sagrado LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Excelentíssimo Senhor Bispo / Estimado Pároco:

Em comunhão eclesial e com afeto fraterno em Cristo Jesus.

A partir de LumenPax (www.lumenpax.org), colocamos à disposição dos vossos sacerdotes e paróquias o 'Kit Pastoral Litúrgico' totalmente gratuito.

Este recurso inclui:
1. Cartazes sacros em alta resolução com Código QR dedicado para murais e átrios paroquiais.
2. Hiperligações fraternas para boletins e grupos paroquiais de WhatsApp.
3. Acesso desimpedido ao Santo Terço meditado, ao Exame de Consciência para a Confissão e ao Martirológio.

Não cobramos qualquer valor e preservamos o anonimato absoluto dos fiéis.

Basta responder a este correio para emitirmos o kit da vossa comunidade.

Em oração contínua pelo vosso ministério presbiteral,
Secretariado para o Clero e Ação Diocesana
LumenPax · Santuário Litúrgico Digital`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Portugués]`
    },
    it: {
      title: "Modello D: Kit Pastorale Gratuito per Parrocchie e Diocesi",
      subject: "Kit Pastorale Sacerdotale Gratuito — Locandine con QR Code Sacro LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Eccellentissimo Monsignore / Reverendo Parroco:

In filiale comunione e fraterno rispetto in Cristo Signore.

Da LumenPax (www.lumenpax.org) abbiamo la gioia di mettere a disposizione del vostro clero il 'Kit Pastorale Sacerdotale' interamente gratuito.

Il kit comprende:
1. Locandine sacre ad alta risoluzione con QR Code dedicato per le bacheche parrocchiali.
2. Collegamenti diretti da inserire nei bollettini parrocchiali e nelle comunicazioni ai fedeli.
3. Accesso universale al Santo Rosario meditato, all'Esame di Coscienza e al Martirologio Romano.

Nessuna spesa è richiesta e l'anonimato dei fedeli è rigorosamente custodito.

Siamo pronti a inviarvi il materiale semplicemente rispondendo a questo messaggio.

Pregando la Beata Vergine Maria per la fecondità del vostro ministero sacerdotale,
Segreteria per il Clero e le Diocesi
LumenPax · Santuario Liturgico Digitale`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Italiano]`
    },
    fr: {
      title: "Modèle D : Remise du Kit Pastoral aux Prêtres et Diocèses",
      subject: "Mise à disposition du Kit Pastoral Sacerdotal — Affiches à Code QR LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Excellence Monseigneur / Cher Père Curé :

En communion filiale et fraternelle dans le Christ Jésus.

LumenPax (www.lumenpax.org) a l'honneur de mettre gracieusement à la disposition de votre clergé le 'Kit Pastoral Sacerdotal'.

Ce matériel comprend :
1. Des affiches sacrées en haute définition avec Code QR personnalisé pour les panneaux d'affichage et porches d'églises.
2. Des liens paroissiaux pour bulletins de messe et listes de diffusion paroissiales.
3. Un accès libre et sans publicité au Rosaire médité, à l'Examen de Conscience pour la Confession et au Martyrologe Romain.

Aucune contribution n'est requise et l'anonymat des paroissiens est strictement respecté.

Il vous suffit de répondre à ce courriel pour recevoir le kit adapté à votre communauté.

Priant la Sainte Vierge pour la fécondité de votre saint ministère,
Secrétariat pour le Clergé et la Pastorale Diocésaine
LumenPax · Sanctuaire Liturgique Numérique`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Francés]`
    },
    pl: {
      title: "Wzór D: Duszpasterski Pakiet QR dla Parafii i Diecezji",
      subject: "Darmowy Kapłański Pakiet Duszpasterski — Plakaty z Liturgicznym Kodem QR LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Ekscelencjo Księże Biskupie / Czcigodny Księże Proboszczu:

W braterskiej wspólnocie kapłańskiej w Chrystusie Jezusie.

Z LumenPax (www.lumenpax.org) pragniemy bezpłatnie przekazać do dyspozycji duszpasterzy 'Liturgiczny Pakiet Parafialny'.

Pakiet obejmuje:
1. Plakaty z dedykowanym kodem QR do gablot parafialnych i przedsionków kościołów.
2. Bezpośrednie linki parafialne do ogłoszeń i gazetek parafialnych.
3. Wolny od reklam dostęp do rozważanego Różańca Świętego, rachunku sumienia i Martyrologium.

Korzystanie z narzędzi jest w 100% bezpłatne i anonimowe dla wiernych.

Wystarczy odpowiedzieć na tę wiadomość, aby otrzymać pakiet dla swojej parafii.

Polecając Waszą posługę kapłańską opiece Matki Bożej,
Sekretariat ds. Duszpasterstwa Kapłańskiego
LumenPax · Cyfrowy Ołtarz Liturgiczny`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Polaco]`
    },
    de: {
      title: "Muster D: Kostenloses Pastoral-Paket für Bistümer und Pfarreien",
      subject: "Priesterliches Pastoral-Paket — Plakate mit heiligem QR-Code von LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Exzellenz Herr Bischof / Hochwürdiger Herr Pfarrer:

In geschwisterlicher Einheit und priesterlicher Hochachtung in Christus.

LumenPax (www.lumenpax.org) stellt Ihren Geistlichen und Pfarrgemeinden das 'Liturgische Pastoral-Paket' kostenfrei zur Verfügung.

Dieses Hilfsmittel umfasst:
1. Würdevolle Plakate mit QR-Code für Schaukästen und Kircheneingänge.
2. Direkte Links für Pfarrbriefe und kirchliche Gemeindegruppen.
3. Freien, werbefreien Zugang zum Rosenkranzgebet, zur Gewissenserforschung und zum Martyrologium.

Es entstehen keinerlei Gebühren und die Anonymität der Gläubigen ist vollständig geschützt.

Antworten Sie einfach auf diese E-Mail, um das Material für Ihre Pfarrei zu erhalten.

Im Gebet für die Fruchtbarkeit Ihres priesterlichen Dienstes,
Sekretariat für Klerus und Diözesanseelsorge
LumenPax · Digitales Liturgisches Heiligtum`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Alemán]`
    },
    tl: {
      title: "Modelo D: Libreng Pastoral Kit para sa mga Pari at Diyosesis",
      subject: "Parihang Pastoral Kit — Sagradong QR Code Poster para sa Parokya — LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Kagalang-galang na Obispo / Minamahal na Kura Paroko:

Sa kapatirang pakikiisa kay Kristo Hesus.

Mula sa LumenPax (www.lumenpax.org), inihahandog namin sa inyong parokya ang 'Pastoral Kit' nang 100% libre.

Kabilang dito ang:
1. Malilinaw na poster na may sagradong QR code para sa bulletin board ng simbahan.
2. Direktang link para sa mga pabatid at grupo sa parokya.
3. Malayang paggamit ng Banal na Rosaryo, Pagsusuri ng Budhi at Martirolohyo Romano.

Walang anumang bayad at protektado ang pribadong pagkatao ng mga mananampalataya.

Sumagot lamang sa liham na ito upang maipadala namin ang kopya para sa inyong pamayanan.

Kaisa sa panalangin para sa inyong banal na ministeryo,
Kalihiman para sa Kaparian at Diyosesis
LumenPax · Dambanang Liturhiko`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Tagalo]`
    },
    ml: {
      title: "മാതൃക D: വൈദികർക്കും രൂപതകൾക്കുമുള്ള സൗജന്യ പാസ്റ്ററൽ കിറ്റ്",
      subject: "ഇടവകകൾക്കായുള്ള സൗജന്യ പാസ്റ്ററൽ കിറ്റ് — LumenPax QR കോഡ് പോസ്റ്റർ",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `ബഹുമാനപ്പെട്ട പിതാവേ / പ്രിയപ്പെട്ട വികാരിയച്ചാ:

ഈശോമിശിഹായിൽ സ്നേഹവന്ദനം.

നിങ്ങളുടെ ഇടവകകൾക്കായി ലുമെൻപാക്സ് (www.lumenpax.org) സൗജന്യ 'പാസ്റ്ററൽ കിറ്റ്' സമർപ്പിക്കുന്നു.

ഇതിൽ ഉൾപ്പെടുന്നവ:
1. പള്ളികളിൽ പതിക്കാൻ അനുയോജ്യമായ ലിറ്റർജിക്കൽ ക്യു.ആർ കോഡ് അടങ്ങിയ പോസ്റ്ററുകൾ.
2. ഇടവക ബുള്ളറ്റിനുകളിലും വാട്സാപ്പ് ഗ്രൂപ്പുകളിലും നൽകാനുള്ള ലിങ്ക്.
3. ജപമാല ധ്യാനം, കുമ്പസാരത്തിനായുള്ള മനസ്സാക്ഷി പരിശോധന എന്നിവയിലേക്കുള്ള സൗജന്യ പ്രവേശനം.

ഇതിന് യാതൊരു ഫീസുമില്ല, വിശ്വാസികളുടെ വ്യക്തിവിവരങ്ങൾ ശേഖരിക്കുന്നുമില്ല.

നിങ്ങളുടെ ഇടവകയ്ക്കുള്ള കിറ്റ് ലഭിക്കാൻ ഈ ഇമെയിലിന് മറുപടി നൽകുക.

അങ്ങയുടെ പൗരോഹിത്യ ശുശ്രൂഷകൾക്കായി പ്രാർത്ഥിച്ചുകൊണ്ട്,
വൈദിക-രൂപതാ സഖ്യ വിഭാഗം
LumenPax · ഡിജിറ്റൽ അൾത്താര`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Malayalam]`
    },
    id: {
      title: "Model D: Kit Pastoral Gratis untuk Romo Paroki & Keuskupan",
      subject: "Kit Pastoral Imamat Gratis — Poster QR Code Liturgis bagi Paroki — LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Yang Mulia Bapa Uskup / Romo Paroki yang Terkasih:

Dalam persaudaraan dan persekutuan imamat di dalam Kristus.

LumenPax (www.lumenpax.org) mempersembahkan 'Kit Pastoral Liturgis' yang 100% gratis bagi para imam dan paroki Anda.

Kit ini menyediakan:
1. Poster sakral beresolusi tinggi dengan QR Code khusus untuk papan pengumuman gereja.
2. Tautan paroki untuk warta paroki dan komunikasi umat.
3. Akses bebas iklan untuk Doa Rosario, Pemeriksaan Batin Sakramen Tobat, dan Martirologi.

Tanpa pungutan biaya dan sepenuhnya menjamin kerahasiaan data umat.

Cukup balas surel ini untuk menerima materi paroki Anda.

Menyertai pelayanan imamat Anda dalam doa,
Sekretariat Pelayanan Klerus dan Keuskupan
LumenPax · Altar Liturgis Digital`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Indonesio]`
    },
    vi: {
      title: "Mẫu D: Bộ Tài Liệu Mục Vụ Miễn Phí Cho Giáo Xứ",
      subject: "Bộ Tài Liệu Mục Vụ Giáo Xứ — Áp Phích Mã QR Phụng Vụ LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Kính gửi Đức Cha / Cha Xứ Kính Mến:

Trong tâm tình hiệp thông linh mục trong Đức Kitô Giêsu.

LumenPax (www.lumenpax.org) xin kính gửi đến quý Cha và giáo xứ 'Bộ Tài Liệu Mục Vụ' hoàn toàn miễn phí.

Bộ tài liệu gồm có:
1. Áp phích phụng vụ độ nét cao có mã QR riêng để dán tại bảng tin và tiền đường nhà thờ.
2. Đường dẫn giáo xứ để đăng trên bản tin và nhóm liên lạc cộng đoàn.
3. Truy cập miễn phí Kinh Mân Côi, Bản Xét Mình Xưng Tội và Hạnh Các Thánh.

Chúng con không thu bất kỳ khoản phí nào và tôn trọng tuyệt đối sự ẩn danh của giáo dân.

Xin quý Cha vui lòng phản hồi thư này để nhận tài liệu cho giáo xứ.

Nguyện xin Mẹ Maria cầu bầu cho sứ vụ linh mục của quý Cha,
Ban Thư Ký Giáo Sĩ và Giáo Phận
LumenPax · Bàn Thờ Kỹ Thuật Số`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Vietnamita]`
    },
    ko: {
      title: "양식 D: 본당 및 교구를 위한 사목 QR 키트 무상 제공",
      subject: "본당 사목 QR 키트 무상 제공 — 본당 게시판용 전례 포스터 LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `존경하는 주교님 / 주임 신부님 귀하:

그리스도 예수 안에서 형제적 사랑과 일치의 인사를 드립니다.

LumenPax (www.lumenpax.org)에서 귀 교구 및 본당을 위하여 100% 무상 '사목 전례 키트'를 제공해 드립니다.

본 키트의 구성:
1. 본당 게시판 및 성당 입구 부착용 고화질 성화 전례 QR 코드 포스터.
2. 주보 및 본당 공지사항에 기재 가능한 본당 전용 링크.
3. 묵주기도, 고해성사를 위한 성찰표, 로마 순교록 전면 무료 제공.

어떠한 비용 청구도 없으며 신자들의 개인정보는 절대 수집하지 않습니다.

본 이메일에 회신해 주시면 본당 맞춤 키트를 발송해 드리겠습니다.

신부님의 거룩한 사제직에 주님의 은총이 가득하시길 기도하며,
성직자 및 교구 사목 지원처
LumenPax · 디지털 제대`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Coreano]`
    },
    sw: {
      title: "Mfano D: Vifaa vya Kichungaji vya Bure kwa Parokia na Majimbo",
      subject: "Vifaa vya Kichungaji kwa Parokia — Mabango ya QR Code ya Liturujia LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Mhashamu Askofu / Padre Paroko Mpendwa:

Katika ushirika wa kikuhani katika Kristo Yesu.

Kutoka LumenPax (www.lumenpax.org), tunatoa 'Vifaa vya Kichungaji' bure kwa ajili ya parokia zenu.

Vifaa hivi vinajumuisha:
1. Mabango rasmi yenye QR Code kwa ajili ya mbao za matangazo kanisani.
2. Viungo vya mtandao kwa ajili ya matangazo ya parokia.
3. Sala za Rozari Takatifu, Uchunguzi wa Dhamiri na Kalenda ya Watakatifu bila malipo.

Hakuna ada yoyote na usiri wa waamini unalindwa kikamilifu.

Tafadhali jibu barua pepe hii ili upate vifaa vya parokia yako.

Tukiwaombea neema katika utume wenu wa kipadre,
Sekretarieti ya Mapadre na Majimbo
LumenPax · Madhabahu ya Kidijitali`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Suajili]`
    },
    hr: {
      title: "Model D: Besplatni Pastoralni Kit za Župe i Biskupije",
      subject: "Besplatni Župni Pastoralni Paket — Plakati s Liturgijskim QR Kodom LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Preuzvišeni Oče Biskupe / Poštovani Župniče:

U bratskom svećeničkom zajedništvu u Kristu Gospodinu.

Iz LumenPaxa (www.lumenpax.org) stavljamo na raspolaganje vašim župama 100% besplatan 'Pastoralni Liturgijski Paket'.

Paket sadrži:
1. Plakate visoke rezolucije s liturgijskim QR kodom za župne oglasne ploče.
2. Izravne župne poveznice za župne listiće i obavijesti vjernicima.
3. Otvoren pristup Svetoj Krunici, ispitu savjesti i Rimskom Martirologiju.

Nema nikakvih naknada, a privatnost župljana je u potpunosti zaštićena.

Odgovorite na ovu poruku kako bismo vam izdali paket za vašu zajednicu.

Moleći zagovor Blažene Djevice Marije za vaše svećeničko služenje,
Tajništvo za Kler i Biskupijski Pastoral
LumenPax · Digitalni Oltar`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Croata]`
    },
    ht: {
      title: "Modèl D: Twous Pastoral Gratis pou Pawas ak Diyosèz",
      subject: "Twous Pastoral Prèt yo Gratis — Afich ak Kòd QR Litijik LumenPax",
      subjectEs: "Entrega de Kit Pastoral Sacerdotal Gratuito — Afiches con Código QR Sagrado LumenPax",
      body: `Monseyè Evèk / Chè Monpè Kire:

Nan inyon fratènèl nan Jezikri.

Depi LumenPax (www.lumenpax.org), nou mete a dispozisyon pawas nou yo 'Twous Pastoral Litijik' la 100% gratis.

Resous sa a gen ladan l:
1. Bèl afich klè ak Kòd QR pou afiche nan baryè ak galri legliz la.
2. Lyen pawas pou pataje nan bilten ak gwoup WhatsApp fidèl yo.
3. Aksè gratis nan Chaplè Sen medite, Egzamen Konsyans pou Konfesyon ak Kalandriye Sen yo.

Nou pa mande okenn kòb epi lavi prive fidèl yo pwoteje nèt.

Jis reponn imèl sa a pou nou ka voye materyèl pawas nou an.

N ap lapriyè Manman Mari pou travay prèt nou an bay anpil fwi,
Sekretarya pou Prèt ak Diyosèz
LumenPax · Lotèl Dijital`,
      bodyEs: `Excelentísimo Señor Obispo / Estimado Párroco: En comunión eclesial... [Kit Pastoral QR en Criollo Haitiano]`
    }
  }
};

// ============================================================================
// MODO 2: CONTESTADOR Y SEGUIMIENTO BILINGÜE (4 RESPUESTAS EN 15 IDIOMAS)
// ============================================================================

export const MODO2_RESPONSES: Record<
  Modo2ResponseStrategy,
  Record<SupportedLocale, TranslatedTemplate>
> = {
  // --------------------------------------------------------------------------
  // RESPUESTA 1: Agradecer interés y agendar demostración formativa
  // --------------------------------------------------------------------------
  demo: {
    es: {
      title: "Respuesta 1: Agradecer interés y agendar demostración",
      subject: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Estimados hermanos en Cristo:

Paz y bien.

Agradecemos sinceramente su atenta comunicación e interés en conocer las herramientas formativas de LumenPax (www.lumenpax.org).

Nos complacerá enormemente coordinar un breve encuentro virtual (de 15 minutos) para mostrarles la experiencia litúrgica del altar, el conmutador del Rosario en Latín y el modo en que su comunidad puede aprovechar estos recursos sin costo.

Quedamos atentos a los días y horarios que les resulten más convenientes.

Fraternalmente en Cristo y Santa María,
Secretaría de Coordinación Eclesial · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien. Agradecemos su atenta comunicación... [Agendar Demo]`
    },
    en: {
      title: "Response 1: Gratitude & Schedule Pastoral Demo",
      subject: "Re: Fraternal gratitude and scheduling your pastoral walkthrough — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Dear Brothers and Sisters in Christ:

Peace and all good.

We sincerely appreciate your thoughtful message and interest in the spiritual aids of LumenPax (www.lumenpax.org).

We would be delighted to schedule a brief 15-minute digital walkthrough to present the sanctuary features, the Latin Rosary toggle, and how your community may freely utilize these aids.

Please let us know your preferred dates and times.

Fraternally in Christ and Our Lady,
Ecclesiastical Coordination Secretariat · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien. Agradecemos su mensaje... [Agendar Demo en Inglés]`
    },
    pt: {
      title: "Resposta 1: Agradecer interesse e agendar demonstração",
      subject: "Re: Agradecimento fraterno e demonstração pastoral — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Estimados irmãos em Cristo:

Paz e bem.

Agradecemos sinceramente a vossa mensagem e o vosso interesse nas ferramentas formativas de LumenPax (www.lumenpax.org).

Teremos muita alegria em realizar um breve encontro virtual (15 minutos) para demonstrar a navegação do altar, o Terço em Latim e a sua aplicação prática na vossa comunidade.

Aguardamos as vossas preferências de datas e horários.

Fraternalmente em Cristo e na Virgem Maria,
Secretaria de Coordenação Eclesial · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Portugués]`
    },
    it: {
      title: "Risposta 1: Ringraziamento e programmazione demo",
      subject: "Re: Ringraziamento fraterno e coordinamento incontro pastorale — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Carissimi fratelli in Cristo:

Pace e bene nel Signore.

Vi ringraziamo di cuore per la vostra fraterna risposta e per l'interesse verso i sussidi liturgici di LumenPax (www.lumenpax.org).

Saremo felici di concordare un breve collegamento virtuale di 15 minuti per illustrarvi le funzioni del santuario e l'uso pastorale per la vostra realtà.

Restiamo in attesa delle date e degli orari a voi più graditi.

Devotamente in Cristo e Maria,
Segreteria di Coordinamento Ecclesiale · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Italiano]`
    },
    fr: {
      title: "Réponse 1 : Remerciement et planification d'une démonstration",
      subject: "Re : Remerciement fraternel et présentation pastorale — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Chers Frères et Sœurs dans le Christ :

Paix et bien.

Nous vous remercions sincèrement pour votre aimable message et votre intérêt pour LumenPax (www.lumenpax.org).

C'est avec joie que nous vous proposons une brève rencontre virtuelle de 15 minutes pour vous présenter l'autel liturgique, le Rosaire latin et sa mise en œuvre fraternelle.

Faites-nous part des créneaux horaires qui vous conviendraient le mieux.

Fraternellement dans le Christ et Notre-Dame,
Secrétariat de Coordination Écclésiale · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Francés]`
    },
    pl: {
      title: "Odpowiedź 1: Podziękowanie i umówienie prezentacji",
      subject: "Re: Braterskie podziękowanie i koordynacja prezentacji — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Drodzy Bracia w Chrystusie:

Pokój i Dobro.

Serdecznie dziękujemy za odpowiedź i zainteresowanie narzędziami liturgicznymi LumenPax (www.lumenpax.org).

Z wielką radością spotkamy się na krótkiej, 15-minutowej prezentacji online, aby przedstawić funkcje sanktuarium i możliwości darmowego wdrożenia w Waszej wspólnocie.

Prosimy o wskazanie dogodnych terminów.

Z modlitwą w Chrystusie i Maryi,
Sekretariat ds. Koordynacji Kościelnej · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Polaco]`
    },
    de: {
      title: "Antwort 1: Dank und Terminvereinbarung",
      subject: "Re: Geschwisterlicher Dank und Abstimmung einer Präsentation — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Liebe Geschwister in Christus:

Friede und Heil im Herrn.

Wir danken Ihnen herzlich für Ihre Antwort und Ihr Interesse an den liturgischen Hilfen von LumenPax (www.lumenpax.org).

Gerne laden wir Sie zu einer kurzen 15-minütigen virtuellen Vorstellung ein, um Ihnen die Funktionen unseres digitalen Heiligtums vorzuführen.

Teilen Sie uns gerne Ihre bevorzugten Terminvorschläge mit.

Im Herrn und Seiner heiligsten Mutter verbunden,
Sekretariat für kirchliche Koordination · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Alemán]`
    },
    tl: {
      title: "Tugon 1: Pasasalamat at Pag-iskedyul ng Pagpapakilala",
      subject: "Re: Taos-pusong pasasalamat at ugnayan para sa oryentasyon — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Mahal naming mga kapatid kay Kristo:

Kapayapaan at kabutihan.

Maraming salamat sa inyong liham at pagnanais na matutunan ang mga kagamitan sa panalangin ng LumenPax (www.lumenpax.org).

Ikinagagalak naming mag-iskedyul ng maikling 15-minutong pagpupulong online upang maipakita ang altar, ang Rosaryo sa Latin at ang mga biyaya nito para sa inyong komunidad.

Mangyaring sabihin sa amin ang inyong maginhawang araw at oras.

Kaisa kay Kristo at Mahal na Birheng Maria,
Kalihiman ng Ugnayang Eclesyal · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Tagalo]`
    },
    ml: {
      title: "മറുപടി 1: നന്ദിയും ഡെമോ ക്രമീകരണവും",
      subject: "Re: സ്നേഹപൂർവ്വമായ നന്ദിയും ലുമെൻപാക്സ് ഡെമോയും",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `ഈശോമിശിഹായിൽ പ്രിയ സഹോദരങ്ങളേ:

സ്നേഹവും സമാധാനവും.

ലുമെൻപാക്സിന്റെ (www.lumenpax.org) പ്രാർത്ഥനാ ശുശ്രൂഷയിൽ താല്പര്യം അറിയിച്ചതിന് ഹൃദയം നിറഞ്ഞ നന്ദി.

ഞങ്ങളുടെ ഡിജിറ്റൽ അൾത്താരയുടെ സൗകര്യങ്ങൾ പരിചയപ്പെടുത്താനായി 15 മിനിറ്റുള്ള ഒരു ഓൺലൈൻ മീറ്റിംഗ് നടത്താൻ ഞങ്ങൾ സന്നദ്ധരാണ്.

നിങ്ങൾക്ക് സൗകര്യപ്രദമായ ദിവസവും സമയവും ദയവായി അറിയിക്കുക.

ക്രിസ്തുവിൽ സ്നേഹത്തോടെ,
സഭാ കോർഡിനേഷൻ വിഭാഗം · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Malayalam]`
    },
    id: {
      title: "Tanggapan 1: Terima Kasih & Penjadwalan Pertemuan",
      subject: "Re: Terima kasih persaudaraan dan jadwal koordinasi pastoral — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Saudara-saudari terkasih dalam Kristus:

Salam damai dan kasih.

Terima kasih atas pesan dan ketertarikan Anda pada sarana doa liturgis LumenPax (www.lumenpax.org).

Kami akan sangat bersukacita menjadwalkan pertemuan virtual singkat selama 15 menit untuk memperlihatkan fitur-fitur altar dan cara pemanfaatannya bagi komunitas Anda.

Mohon beritahukan hari dan waktu yang paling sesuai bagi Anda.

Dalam kasih Kristus dan Bunda Maria,
Sekretariat Koordinasi Gerejawi · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Indonesio]`
    },
    vi: {
      title: "Hồi Đáp 1: Tri Ân & Sắp Xếp Buổi Giới Thiệu Mục Vụ",
      subject: "Re: Lòng tri ân huynh đệ và sắp xếp buổi giới thiệu mục vụ — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Kính gửi quý anh chị em trong Chúa Kitô:

Bình an trong Chúa.

Chúng con chân thành cảm ơn thư phản hồi và sự quan tâm của quý vị đối với LumenPax (www.lumenpax.org).

Chúng con rất ước ao được sắp xếp một buổi gặp gỡ trực tuyến ngắn 15 phút để giới thiệu các công cụ phụng vụ và cách áp dụng cho cộng đoàn của quý vị.

Xin vui lòng chia sẻ thời gian thuận tiện nhất của quý vị.

Trong tình hiệp thông Chúa Kitô và Mẹ Maria,
Ban Thư Ký Phối Hợp Mục Vụ · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Vietnamita]`
    },
    ko: {
      title: "회신 1: 관심 감사 및 사목 소개 일정 조율",
      subject: "Re: 따뜻한 감사와 사목 도구 시연 일정 안내 — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `그리스도 안의 형제자매 여러분:

주님의 평화를 빕니다.

LumenPax (www.lumenpax.org)의 전례 도구에 관심을 보내주심에 깊이 감사드립니다.

디지털 제대의 기능과 공동체 활용 방법을 15분 정도 간단히 온라인으로 소개해 드리고자 합니다.

편하신 날짜와 시간대를 회신해 주시면 감사하겠습니다.

그리스도와 성모 마리아의 은총 안에서,
교회 협력 사무국 · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Coreano]`
    },
    sw: {
      title: "Jibu 1: Shukrani na Kupanga Maonyesho ya Kichungaji",
      subject: "Re: Shukrani za kidugu na ratiba ya maonyesho ya kichungaji — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Wapendwa ndugu katika Kristo:

Amani na wema.

Tunashukuru sana kwa barua yenu na shauku ya kujua zana za sala za LumenPax (www.lumenpax.org).

Tutafurahi kupanga mkutano mfupi wa mtandaoni (dakika 15) kuwaonyesha jinsi ya kutumia madhabahu haya bila malipo.

Tafadhali tujulishe siku na muda unaofaa kwenu.

Wenu katika Kristo na Bikira Maria,
Sekretarieti ya Uratibu wa Kanisa · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Suajili]`
    },
    hr: {
      title: "Odgovor 1: Zahvala i dogovor prezentacije",
      subject: "Re: Bratska zahvala i dogovor pastoralne prezentacije — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Draga braćo u Kristu:

Mir i dobro.

Od srca zahvaljujemo na Vašoj poruci i interesu za liturgijske alate LumenPaxa (www.lumenpax.org).

Bilo bi nam drago dogovoriti kratki online susret od 15 minuta kako bismo Vam prikazali mogućnosti oltara i besplatnog korištenja u Vašoj zajednici.

Javite nam koji Vam termini najviše odgovaraju.

U Kristu i Blaženoj Djevici Mariji,
Tajništvo za Crkvenu Koordinaciju · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Croata]`
    },
    ht: {
      title: "Repons 1: Remèsiman ak Planifikasyon Demonstrasyon",
      subject: "Re: Mèsi anpil ak kowòdinasyon demonstrasyon pastoral la — LumenPax",
      subjectEs: "Re: Agradecimiento fraterno y coordinación de demostración pastoral — LumenPax",
      body: `Chè frè ak sè nan Kris la:

Lapè ak benediksyon.

Nou di nou mèsi ak tout kè nou pou mesaj nou an ak enterè nou genyen nan zouti lapriyè LumenPax yo (www.lumenpax.org).

Nou t ap kontan rankontre nou sou entènèt pou 15 minit pou n montre nou kijan pou n sèvi ak lotèl la gratis nan kominote nou an.

Tanpri fè nou konnen ki jou ak ki lè ki pi bon pou nou.

Fratènèlman nan Kris la ak Manman Mari,
Sekretarya Kowòdinasyon Legliz · LumenPax`,
      bodyEs: `Estimados hermanos en Cristo: Paz y bien... [Agendar Demo en Criollo Haitiano]`
    }
  },

  // --------------------------------------------------------------------------
  // RESPUESTA 2: Confirmar alta en el programa de Mecenazgo
  // --------------------------------------------------------------------------
  confirm_mecenazgo: {
    es: {
      title: "Respuesta 2: Confirmar alta en el programa de Mecenazgo",
      subject: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Estimada comunidad:

Paz y bendición en el Señor.

Nos alegra profundamente confirmar que su institución ha sido inscrita en el registro oficial del Programa de Mecenazgo de LumenPax (www.lumenpax.org).

A partir de este momento:
1. Su comunidad queda postulada en la vitrina eclesial para asignación de benefactores católicos.
2. Cuentan con acceso pleno y gratuito a todos los recursos litúrgicos y catequéticos.
3. Se incluyen las intenciones de su obra en la oración diaria ante nuestro Altar.

Les mantendremos informados de cada avance en la asignación de mecenas.

Unidos en el Corazón de Jesús y María,
Dirección de Mecenazgo Institucional · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación de Alta en Mecenazgo]`
    },
    en: {
      title: "Response 2: Confirm Enrollment in Sponsorship Program",
      subject: "Re: Confirmation of Enrollment in the Institutional Sponsorship Program — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Dear Community:

Peace and blessing in our Lord.

We are delighted to confirm that your institution has been officially registered in the LumenPax Sponsorship Directory (www.lumenpax.org).

Effective immediately:
1. Your institution is placed in our registry to receive Catholic patronage.
2. You enjoy full and unrestricted access to all sanctuary devotional tools.
3. Your community's intentions are included in daily prayers at the Altar.

We will keep you closely informed as benefactors are matched to your needs.

United in the Hearts of Jesus and Mary,
Office of Institutional Sponsorship · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación de Alta en Mecenazgo en Inglés]`
    },
    pt: {
      title: "Resposta 2: Confirmar integração no programa de Mecenato",
      subject: "Re: Confirmação de Adesão ao Programa de Mecenato Fraterno — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Estimada comunidade:

Paz e bênção no Senhor.

Alegra-nos confirmar que a vossa instituição foi formalmente integrada no Programa de Mecenato de LumenPax (www.lumenpax.org).

Desde já, a vossa comunidade beneficia de acesso total aos recursos litúrgicos e entra na nossa vitrina para apadrinhamento fraterno.

Unidos nos Sagrados Corações de Jesus e Maria,
Direção de Mecenato Institucional · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Portugués]`
    },
    it: {
      title: "Risposta 2: Conferma iscrizione al Mecenatismo",
      subject: "Re: Conferma di Inclusione nel Programma di Mecenatismo Ecclesiale — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Carissima comunità:

Pace e benedizione nel Signore.

Siamo lieti di confermare l'avvenuta inclusione della vostra opera nel registro ufficiale del Mecenatismo di LumenPax (www.lumenpax.org).

La vostra istituzione è ora collegata alla nostra rete di fedeli e benefattori per un sostegno duraturo.

Uniti nei Cuori di Gesù e Maria,
Direzione del Mecenatismo Istituzionale · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Italiano]`
    },
    fr: {
      title: "Réponse 2 : Confirmation d'admission au Mécénat",
      subject: "Re : Confirmation d'Intégration au Programme de Mécénat Fraternel — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Chère Communauté :

Paix et grâce dans le Christ.

Nous avons la joie de vous confirmer l'inscription officielle de votre institution au Répertoire de Mécénat de LumenPax (www.lumenpax.org).

Votre communauté bénéficie dès à présent de toutes nos ressources et de l'intercession de nos prières quotidiennes.

Unis dans les Cœurs de Jésus et Marie,
Direction du Mécénat Institutionnel · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Francés]`
    },
    pl: {
      title: "Odpowiedź 2: Potwierdzenie przyjęcia do Mecenatu",
      subject: "Re: Potwierdzenie Włączenia do Programu Braterskiego Mecenatu — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Drodzy Przyjaciele:

Pokój i Boże błogosławieństwo.

Z radością potwierdzamy przyjęcie Waszej instytucji do oficjalnego rejestru Mecenatu LumenPax (www.lumenpax.org).

Wasza placówka zyskuje pełny dostęp do narzędzi modlitewnych oraz oczekuje na przypisanie dobroczyńcy.

W jedności Serc Jezusa i Maryi,
Dyrekcja Mecenatu Instytucjonalnego · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Polaco]`
    },
    de: {
      title: "Antwort 2: Bestätigung der Aufnahme ins Förderprogramm",
      subject: "Re: Aufnahme in das institutionelle Förderprogramm — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Liebe Gemeinschaft:

Friede und Segen unseres Herrn.

Wir freuen uns, Ihnen die offizielle Aufnahme Ihrer Einrichtung in das Förderverzeichnis von LumenPax (www.lumenpax.org) zu bestätigen.

Sie genießen vollen Zugang zu allen Gebetshilfen und sind in unser Fürbittengebet eingeschlossen.

Verbunden in den Herzen Jesu und Mariens,
Leitung der Kirchlichen Förderung · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Alemán]`
    },
    tl: {
      title: "Tugon 2: Pagpapatunay ng Pagsali sa Kapatirang Pagtulong",
      subject: "Re: Pagpapatibay ng Pagkakasali sa Programang Kapatiran — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Minamahal naming pamayanan:

Kapayapaan at biyaya ng Panginoon.

Ikinagagalak naming ipahayag na opisyal nang naitala ang inyong institusyon sa Talaan ng Kapatirang Pagtulong ng LumenPax (www.lumenpax.org).

Lubos na libre at bukas ang lahat ng aming mga banal na debosyon para sa inyong mga kasapi.

Kaisa sa Puso ni Hesus at Maria,
Pamunuan ng Kapatirang Pagtulong · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Tagalo]`
    },
    ml: {
      title: "മറുപടി 2: സ്പോൺസർഷിപ്പ് സ്ഥിരീകരണം",
      subject: "Re: ലുമെൻപാക്സ് സഹായ പദ്ധതിയിലേക്കുള്ള സ്വാഗതം",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `പ്രിയ സമൂഹമേ:

കർത്താവിൽ സമാധാനവും അനുഗ്രഹങ്ങളും.

ലുമെൻപാക്സിന്റെ (www.lumenpax.org) ഔദ്യോഗിക സ്പോൺസർഷിപ്പ് ഡയറക്ടറിയിൽ നിങ്ങളുടെ സ്ഥാപനത്തെ ചേർത്ത വിവരം സന്തോഷത്തോടെ അറിയിക്കുന്നു.

ഈ നിമിഷം മുതൽ ഞങ്ങളുടെ എല്ലാ ആത്മീയ വിഭവങ്ങളും സൗജന്യമായി നിങ്ങൾക്ക് ലഭ്യമാണ്.

യേശുവിന്റെയും മറിയത്തിന്റെയും തിരുഹൃദയങ്ങളിൽ ഒന്നായി,
ഇൻസ്റ്റിറ്റ്യൂഷണൽ സ്പോൺസർഷിപ്പ് വിഭാഗം · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Malayalam]`
    },
    id: {
      title: "Tanggapan 2: Konfirmasi Keikutsertaan Kemitraan",
      subject: "Re: Konfirmasi Pendaftaran Program Kemitraan Persaudaraan — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Komunitas yang Terkasih:

Damai dan berkat Tuhan menyertai Anda.

Kami dengan sukacita mengonfirmasi pendaftaran resmi institusi Anda dalam Direktori Kemitraan LumenPax (www.lumenpax.org).

Komunitas Anda kini menikmati akses penuh tanpa biaya dan didukung dalam doa harian kami.

Bersatu dalam Hati Kudus Yesus dan Maria,
Direksi Kemitraan Institusional · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Indonesio]`
    },
    vi: {
      title: "Hồi Đáp 2: Xác Nhận Gia Nhập Chương Trình Bảo Trợ",
      subject: "Re: Xác Nhận Tham Gia Chương Trình Bảo Trợ Giáo Hội — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Kính gửi Quý Cộng Đoàn:

Bình an và phúc lành của Chúa ở cùng quý vị.

Chúng con rất vui mừng xác nhận cơ sở của quý vị đã được ghi danh vào Danh Mục Bảo Trợ của LumenPax (www.lumenpax.org).

Từ nay cộng đoàn được hưởng trọn vẹn các tài liệu phụng vụ và lời cầu nguyện mỗi ngày nơi Bàn Thờ.

Hiệp nhất trong Thánh Tâm Chúa Giêsu và Mẹ Maria,
Ban Giám Đốc Bảo Trợ Giáo Hội · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Vietnamita]`
    },
    ko: {
      title: "회신 2: 결연 후원 프로그램 등록 승인 확인",
      subject: "Re: LumenPax 형제적 결연 후원 프로그램 정식 등록 확인",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `친애하는 공동체 여러분:

주님의 은총과 축복을 빕니다.

귀 기관이 LumenPax (www.lumenpax.org) 공식 결연 후원 명부에 정식 등록되었음을 기쁘게 알려드립니다.

지금부터 모든 영성 도구를 제한 없이 무상으로 사용하실 수 있으며, 매일의 제대 기도 안에서 함께 기억됩니다.

예수 성심과 마리아 티 없으신 성심 안에서 일치하며,
제도적 결연 후원국 · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Coreano]`
    },
    sw: {
      title: "Jibu 2: Kuthibitisha Kujiunga na Mpango wa Ufadhili",
      subject: "Re: Uthibitisho wa Kujiunga na Mpango wa Ufadhili wa Kidugu — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Jumuiya Mpendwa:

Amani na baraka za Bwana ziwe nanyi.

Tunayo furaha kuthibitisha kuwa taasisi yenu imesajiliwa rasmi katika Mpango wa Ufadhili wa LumenPax (www.lumenpax.org).

Jumuiya yenu sasa inapata bure huduma zote za sala na kukumbukwa katika sala za kila siku.

Katika Mioyo Mitakatifu ya Yesu na Bikira Maria,
Uongozi wa Ufadhili wa Taasisi · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Suajili]`
    },
    hr: {
      title: "Odgovor 2: Potvrda uključivanja u program mecenata",
      subject: "Re: Potvrda Uključenja u Program Institucionalnog Mecenata — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Poštovana zajednico:

Mir i Božji blagoslov.

S radošću potvrđujemo da je Vaša ustanova upisana u službeni registar Mecenata LumenPaxa (www.lumenpax.org).

Od ovoga trenutka imate puni besplatni pristup svim molitvenim sadržajima i uključeni ste u naše svakodnevne molitve.

Ujedinjeni u Presvetim Srcima Isusa i Marije,
Uprava Institucionalnog Mecenata · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Croata]`
    },
    ht: {
      title: "Repons 2: Konfime Enskripsyon nan Pwogram Mesenat la",
      subject: "Re: Konfimasyon Enskripsyon nan Pwogram Mesenat Fratènèl la — LumenPax",
      subjectEs: "Re: Confirmación de Incorporación al Programa de Mecenazgo Fraterno — LumenPax",
      body: `Chè Kominote:

Lapè ak benediksyon Bondye avèk nou.

Nou kontan anpil konfime ke enstitisyon nou an anrejistre ofisyèlman nan Pwogram Mesenat LumenPax la (www.lumenpax.org).

Kominote nou an jwenn aksè lib nan tout lapriyè yo epi nou nan entansyon lapriyè nou chak jou.

Nan Kè Jezi ak Mari,
Direksyon Mesenat Enstitisyonèl · LumenPax`,
      bodyEs: `Estimada comunidad: Paz y bendición... [Confirmación en Criollo Haitiano]`
    }
  },

  // --------------------------------------------------------------------------
  // RESPUESTA 3: Resolver dudas sobre privacidad Zero-Knowledge y Sostenimiento
  // --------------------------------------------------------------------------
  privacy_beta: {
    es: {
      title: "Respuesta 3: Privacidad Zero-Knowledge y Sostenimiento Abierto",
      subject: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Estimados hermanos:

Paz y bien.

Con mucho gusto respondemos a sus consultas respecto a la arquitectura de seguridad y el modelo de sostenimiento de LumenPax (www.lumenpax.org):

1. Privacidad Zero-Knowledge: LumenPax no solicita contraseñas, correos ni datos personales a los fieles para rezar. La restauración de preferencias se realiza mediante llaves criptográficas anónimas (LUMEN-XXXX, PARROQ-XXXX, LP-XXXX) almacenadas localmente. Nadie puede rastrear las intenciones de oración de su comunidad.
2. Santuario Abierto y Sostenimiento Voluntario: La oración diaria, el cirio de 7 días, el Santo Rosario, el Devocionario y el Martirologio son siempre gratuitos y libres de publicidad. Para familias que desean herramientas adicionales (Audio Coral Offline, Arte Sacro 300 DPI o Salas Privadas de Vigilia) existen modalidades opcionales transparentes (Kit de Vigilia $4,99 pago único o Custodio Familiar $7,99/mes o $69/año), mientras el Ministerio Pastoral Parroquial permanece gratuito.

Cualquier pregunta técnica o pastoral complementaria, quedamos enteramente a su disposición.

Fraternalmente en Cristo,
Comité de Ética Digital y Seguridad Pastoral · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad y Sostenimiento]`
    },
    en: {
      title: "Response 3: Zero-Knowledge Privacy & Open Sanctuary Model",
      subject: "Re: Clarification on Zero-Knowledge Privacy and Open Sanctuary Model — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Dear Brothers and Sisters:

Peace and all good.

We gladly address your questions regarding the data architecture and sustainability model of LumenPax (www.lumenpax.org):

1. Zero-Knowledge Privacy: LumenPax never collects passwords, emails, or personal identities from users to pray. Device preferences and anonymous keys (LUMEN-XXXX, PARROQ-XXXX, LP-XXXX) reside strictly on the user's local device. Prayer intentions remain entirely private.
2. Open Sanctuary & Voluntary Stewardship: Daily prayer, 7-day candles, the Holy Rosary, the Devotional, and the Martyrology are always free and ad-free. Families seeking extra tools (Offline Choral Audio, 300 DPI Sacred Art, or Private Vigil Rooms) may opt into transparent voluntary support (Family Vigil Kit $4.99 one-time or Family Custodian $7.99/mo or $69/yr), while the Parish Pastoral Ministry remains free.

Please let us know if your pastoral or technical team requires any further details.

Faithfully in Christ,
Committee for Digital Ethics & Pastoral Security · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Inglés]`
    },
    pt: {
      title: "Resposta 3: Privacidade Zero-Knowledge e Santuário Aberto",
      subject: "Re: Esclarecimento sobre Privacidade Zero-Knowledge e Sustentação — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Estimados irmãos:

Paz e bem.

Esclarecemos com satisfação as vossas dúvidas:
1. Privacidade Absoluta: LumenPax não recolhe dados pessoais nem palavras-passe. O anonimato das orações é total mediante chaves locais sem registo.
2. Santuário Aberto: A oração diária, velas de 7 dias e o Santo Terço são sempre gratuitos e sem publicidade. O apoio voluntário (Kit de Vigília $4,99 pagamento único ou Custódio Familiar $7,99/mês ou $69/ano) é opcional, e o acesso pastoral paroquial é gratuito.

À vossa inteira disposição,
Comité de Ética Digital e Segurança Pastoral · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Portugués]`
    },
    it: {
      title: "Risposta 3: Riservatezza Zero-Knowledge e Santuario Aperto",
      subject: "Re: Chiarimento sulla Riservatezza Zero-Knowledge e Sostenimento — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Carissimi:

Pace e bene nel Signore.

Rispondiamo volentieri alle vostre richieste:
1. Zero-Knowledge: Nessun dato personale o indirizzo email viene richiesto per pregare. L'anonimato delle intenzioni è tutelato per progettazione tramite chiavi anonime locali.
2. Santuario Aperto: La preghiera quotidiana, i ceri di 7 giorni e il Santo Rosario sono sempre gratuiti e senza pubblicità. Le modalità di sostegno volontario (Kit di Veglia $4,99 o Custode Familiare $7,99/mese) sono facoltative; il Ministero Pastorale resta gratuito.

Sempre al vostro servizio,
Comitato di Etica Digitale e Sicurezza Pastorale · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Italiano]`
    },
    fr: {
      title: "Réponse 3 : Confidentialité Zero-Knowledge et Sanctuaire Ouvert",
      subject: "Re : Précisions sur la Confidentialité Zero-Knowledge et le Soutien — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Chers Frères et Sœurs :

Paix et salut dans le Christ.

Voici les clarifications demandées :
1. Confidentialité Zero-Knowledge : Aucun mot de passe ni identifiant personnel n'est requis pour prier. Les intentions des fidèles demeurent inviolables grâce aux clés locales anonymes.
2. Sanctuaire Ouvert : La prière quotidienne, les cierges de 7 jours et le Rosaire sont toujours gratuits et sans publicité. Le soutien volontaire (Kit de Veillée 4,99 $ ou Gardien Familial 7,99 $/mois) est optionnel, et le Ministère Pastoral Paroissial est gratuit.

Fraternellement dévoués,
Comité d'Éthique Numérique et de Sécurité Pastorale · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Francés]`
    },
    pl: {
      title: "Odpowiedź 3: Prywatność Zero-Knowledge i Otwarte Sanktuarium",
      subject: "Re: Wyjaśnienie w Sprawie Prywatności Zero-Knowledge i Utrzymania — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Drodzy Przyjaciele:

Pokój i Dobro.

Chętnie wyjaśniamy kwestie bezpieczeństwa:
1. Pełna Anonimowość (Zero-Knowledge): Nie gromadzimy haseł ani danych osobowych. Intencje modlitewne pozostają nienaruszalną tajemnicą na urządzeniu wiernego.
2. Otwarte Sanktuarium: Podstawowa modlitwa, 7-dniowe świece i Różaniec są zawsze bezpłatne i bez reklam. Dobrowolne wsparcie (Pakiet Czuwania $4,99 lub Opiekun Rodzinny $7,99/mies.) jest opcjonalne, a dostęp duszpasterski dla parafii pozostaje darmowy.

Zawsze do Waszej dyspozycji,
Komisja Etyki Cyfrowej i Bezpieczeństwa Duszpasterskiego · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Polaco]`
    },
    de: {
      title: "Antwort 3: Zero-Knowledge-Datenschutz und Offenes Heiligtum",
      subject: "Re: Klarstellung zu Zero-Knowledge-Datenschutz und Unterstützung — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Liebe Geschwister:

Friede und Heil im Herrn.

Gerne beantworten wir Ihre Fragen:
1. Zero-Knowledge-Datenschutz: Es werden weder E-Mail-Adressen noch Passwörter verlangt. Gebetsanliegen bleiben dank lokaler anonymer Schlüssel vollkommen vertraulich.
2. Offenes Heiligtum: Das tägliche Gebet, 7-Tage-Kerzen und der Rosenkranz sind dauerhaft kostenlos und werbefrei. Freiwillige Unterstützung (Vigil-Paket $4,99 einmalig oder Familienhüter $7,99/Monat) ist optional; das Pfarr-Kit bleibt kostenfrei.

Mit brüderlichen Grüßen,
Komitee für digitale Ethik und Seelsorge-Sicherheit · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Alemán]`
    },
    tl: {
      title: "Tugon 3: Kaligtasan ng Datos (Zero-Knowledge) at Bukas na Santuwaryo",
      subject: "Re: Paglilinaw ukol sa Lihim na Datos (Zero-Knowledge) at Pagtustos — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Minamahal naming kapatid:

Kapayapaan at kabutihan.

Ikinagagalak naming linawin ang inyong mga katanungan:
1. Zero-Knowledge Privacy: Hindi kami humihingi ng email o password upang manalangin. Ligtas at lihim ang lahat ng panalangin sa inyong lokal na aparato.
2. Bukas na Santuwaryo: Ang araw-araw na panalangin, 7-araw na kandila, at Rosaryo ay laging libre at walang ads. Ang kusang-loob na pagtulong (Vigil Kit $4.99 o Family Custodian $7.99/buwan) ay opsyonal lamang, at libre ang suportang pastoral para sa mga parokya.

Sumasainyo kay Kristo,
Lupon ng Etika at Seguridad Pastoral · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Tagalo]`
    },
    ml: {
      title: "മറുപടി 3: സമ്പൂർണ്ണ സ്വകാര്യതയും തുറന്ന സങ്കേതവും",
      subject: "Re: ഡാറ്റാ സ്വകാര്യതയെയും പിന്തുണാ മാതൃകയെയും കുറിച്ചുള്ള വിവരങ്ങൾ",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `പ്രിയ സുഹൃത്തുക്കളേ:

സ്നേഹവും സമാധാനവും.

നിങ്ങളുടെ സംശയങ്ങൾക്കുള്ള മറുപടി:
1. സമ്പൂർണ്ണ സ്വകാര്യത (Zero-Knowledge): പാസ്‌വേഡോ ഇമെയിലോ ആവശ്യമില്ലാതെ തികച്ചും അജ്ഞാതമായി പ്രാർത്ഥിക്കാം.
2. തുറന്ന സങ്കേതം: ദൈനംദിന പ്രാർത്ഥനയും 7 ദിവസത്തെ തിരിയും ജപമാലയും എന്നും സൗജന്യവും പരസ്യരഹിതവുമാണ്. സ്വമേധയായുള്ള പിന്തുണ (വിജിൽ കിറ്റ് $4.99 അല്ലെങ്കിൽ ഫാമിലി കസ്റ്റോഡിയൻ $7.99/മാസം) ഐച്ഛികമാണ്; ഇടവകകൾക്കുള്ള സേവനം സൗജന്യമാണ്.

സ്നേഹപൂർവ്വം,
ഡിജിറ്റൽ എത്തിക്‌സ് കമ്മറ്റി · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Malayalam]`
    },
    id: {
      title: "Tanggapan 3: Privasi Zero-Knowledge & Santuari Terbuka",
      subject: "Re: Penjelasan Mengenai Privasi Zero-Knowledge & Model Dukungan — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Saudara-saudari terkasih:

Salam damai.

Berikut penjelasan mengenai komitmen kami:
1. Privasi Zero-Knowledge: Tidak ada pengumpulan email atau kata sandi. Doa dan niat umat sepenuhnya rahasia di perangkat pengguna.
2. Santuari Terbuka: Doa harian, lilin 7 hari, dan Rosario selalu gratis tanpa iklan. Dukungan sukarela (Kit Vigili $4,99 atau Penjaga Keluarga $7,99/bulan) bersifat opsional, dan layanan pastoral paroki tetap gratis.

Dalam kasih persaudaraan,
Komite Etika Digital & Keamanan Pastoral · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Indonesio]`
    },
    vi: {
      title: "Hồi Đáp 3: Bảo Mật Zero-Knowledge & Đền Thánh Mở",
      subject: "Re: Giải Đáp Về Bảo Mật Zero-Knowledge và Mô Hình Đồng Hành — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Kính gửi quý anh chị em:

Bình an trong Chúa Kitô.

Chúng con xin giải đáp các thắc mắc của quý vị:
1. Bảo Mật Zero-Knowledge: Không cần mật khẩu hay email cá nhân để cầu nguyện. Ý nguyện của giáo dân hoàn toàn được giữ kín trên thiết bị cá nhân.
2. Đền Thánh Mở: Kinh nguyện hằng ngày, nến 7 ngày và Kinh Mân Côi luôn miễn phí và không quảng cáo. Các gói đồng hành tự nguyện (Bộ Canh Thức $4,99 hoặc Bảo Trợ Gia Đình $7,99/tháng) là tùy chọn, và bộ mục vụ giáo xứ luôn miễn phí.

Trân trọng trong Chúa,
Ủy Ban Đạo Đức Kỹ Thuật Số & Mục Vụ · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Vietnamita]`
    },
    ko: {
      title: "회신 3: 영지식(Zero-Knowledge) 개인정보 보호 및 열린 성소 안내",
      subject: "Re: 영지식(Zero-Knowledge) 개인정보 보호 및 운영 정책 안내 — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `친애하는 형제자매 여러분:

주님의 평화를 빕니다.

보안 및 운영 정책에 대해 명확히 답변드립니다:
1. 영지식(Zero-Knowledge) 원칙: 기도하기 위해 비밀번호나 이메일을 요구하지 않으며 기도 지향은 절대 추적되지 않습니다.
2. 열린 성소 운영: 매일의 기도, 7일 초, 묵주기도는 언제나 무료·무광고로 개방됩니다. 자발적 후원(철야 키트 $4.99 또는 패밀리 커스토디언 $7.99/월)은 선택 사항이며 본당 사목 지원은 무상으로 제공됩니다.

그리스도 안에서,
디지털 윤리 및 사목 보안 위원회 · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Coreano]`
    },
    sw: {
      title: "Jibu 3: Usalama wa Zero-Knowledge na Patakatifu Wazi",
      subject: "Re: Ufafanuzi kuhusu Usalama wa Zero-Knowledge na Uendelevu — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Wapendwa ndugu:

Amani na wema.

Tunajibu maswali yenu kwa furaha:
1. Usiri wa Zero-Knowledge: Hatukusanyi barua pepe wala nywila. Maombi yenu yanabaki kuwa siri kabisa kwenye kifaa chenu.
2. Patakatifu Wazi: Sala ya kila siku, mishumaa ya siku 7 na Rozari ni bure daima bila matangazo. Mchango wa hiari (Kifurushi cha Mkesha $4.99 au Mlezi wa Familia $7.99/mwezi) ni hiari, na huduma ya kichungaji kwa parokia ni bure.

Wenu katika Kristo,
Kamati ya Maadili ya Kidijitali na Usalama wa Kichungaji · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Suajili]`
    },
    hr: {
      title: "Odgovor 3: Zero-Knowledge Privatnost i Otvoreno Svetište",
      subject: "Re: Pojašnjenje o Zero-Knowledge Privatnosti i Podršci — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Dragi prijatelji:

Mir i dobro.

Rado pojašnjavamo sigurnosni okvir:
1. Zero-Knowledge Privatnost: Ne prikupljamo lozinke ni osobne podatke. Molitvene nakane ostaju u potpunosti zaštićene na uređaju vjernika.
2. Otvoreno Svetište: Svakodnevna molitva, 7-dnevne svijeće i Krunica zauvijek su besplatni i bez reklama. Dobrovoljna podrška (Komplet za Bdijenje $4,99 ili Obiteljski Čuvar $7,99/mj) je neobavezna, a župni pastoralni pristup ostaje besplatan.

Srdačno u Kristu,
Odbor za Digitalnu Etiku i Pastoralnu Sigurnost · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Croata]`
    },
    ht: {
      title: "Repons 3: Sekirite Zero-Knowledge ak Sanktwa Ouvri",
      subject: "Re: Esplikasyon sou Sekirite Zero-Knowledge ak Modèl Soutni — LumenPax",
      subjectEs: "Re: Aclaratoria sobre Privacidad Absoluta (Zero-Knowledge) y Modelo Abierto — LumenPax",
      body: `Chè frè ak sè:

Lapè ak benediksyon.

Nou kontan reponn kesyon nou yo:
1. Sekirite Zero-Knowledge: Nou pa mande modpas ni imèl pèsonèl. Lapriyè fidèl yo rete an sekirite total sou aparèy pa yo.
2. Sanktwa Ouvri: Lapriyè chak jou, bouji 7 jou ak Chaplè a toujou gratis san reklam. Soutni volontè (Twous Vèy $4,99 oswa Gadyen Fanmi $7,99/mwa) opsyonèl, epi sèvis pastoral pawas la rete gratis.

Fratènèlman nan Kris la,
Komite Etik Dijital ak Sekirite Pastoral · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Aclaratoria de Privacidad en Criollo Haitiano]`
    }
  },

  // --------------------------------------------------------------------------
  // RESPUESTA 4: Enviar Kit QR Parroquial y carteleras
  // --------------------------------------------------------------------------
  parish_kit: {
    es: {
      title: "Respuesta 4: Enviar Kit QR Parroquial y carteleras",
      subject: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Estimado Párroco y Equipo Pastoral:

Paz y bendición en el Señor.

Nos es muy grato hacerles entrega de los elementos que componen el Kit Pastoral Parroquial de LumenPax:

1. Enlace Oficial de Acceso Comunitario:
https://www.lumenpax.org/es?ref=pastoral

2. Cartelera Imprimible con Código QR Sagrado:
Adjuntamos las indicaciones de impresión en formato A4 / A3 para colocar en las carteleras del templo y salones parroquiales.

3. Texto Breve para el Boletín Parroquial o WhatsApp:
'Querida comunidad: Ponemos a su disposición LumenPax (www.lumenpax.org), un altar litúrgico digital gratuito para acompañar su oración diaria con el Santo Rosario, oraciones del Catecismo y examen de conciencia para la Confesión.'

Cualquier apoyo adicional en el diseño de materiales, estamos a su disposición.

En fraternal unión de oraciones,
Secretaría de Asistencia Parroquial · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR Parroquial]`
    },
    en: {
      title: "Response 4: Delivery of Parish QR Kit & Graphics",
      subject: "Re: Official Parish Pastoral Kit & Liturgical QR Materials — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Dear Parish Priest and Parish Ministry Team:

Peace and grace in our Lord.

We are delighted to deliver the materials for your parish community:

1. Official Parish Link:
https://www.lumenpax.org/en?ref=pastoral

2. Printable Holy QR Poster:
Printable noticeboard templates (A4/Letter) for your church vestibule and gathering space.

3. Announcement for Parish Bulletin or Message Groups:
'Dear Parishioners: We invite you to pray with LumenPax (www.lumenpax.org), a free, ad-free digital sanctuary with the meditated Rosary, Catechism prayers, and guided Confession aids.'

Please let us know if you need custom formats or further assistance.

United in fraternal prayer,
Office of Parish Pastoral Support · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Inglés]`
    },
    pt: {
      title: "Resposta 4: Envio do Kit QR Paroquial e cartazes",
      subject: "Re: Envio do Kit Gráfico e Hiperligação Pastoral Oficial — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Estimado Pároco e Equipa Pastoral:

Paz e bem no Senhor.

Enviamos os recursos para a vossa paróquia:
1. Hiperligação oficial: https://www.lumenpax.org/pt?ref=pastoral
2. Cartaz para impressão com Código QR sagrado para o átrio da igreja.
3. Texto para o boletim paroquial e grupos de WhatsApp.

Fraternalmente ao vosso dispor,
Secretariado de Apoio Paroquial · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Portugués]`
    },
    it: {
      title: "Risposta 4: Invio Kit QR Parrocchiale e locandine",
      subject: "Re: Consegna Materiale Grafico e Link Pastorale Parrocchiale — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Reverendo Parroco ed Équipe Pastorale:

Pace e bene nel Signore Gesù.

Con gioia vi trasmettiamo il Kit Pastorale Parrocchiale:
1. Link parrocchiale: https://www.lumenpax.org/it?ref=pastoral
2. Locandina stampabile con QR Code per la bacheca della chiesa.
3. Breve avviso per il bollettino della messa.

Sempre al vostro servizio fraterno,
Segreteria di Assistenza Parrocchiale · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Italiano]`
    },
    fr: {
      title: "Réponse 4 : Remise du Kit QR Paroissial et affiches",
      subject: "Re : Remise du Kit Pastoral et Affiches à Code QR — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Cher Père et Équipe Pastorale :

Paix et bénédiction dans le Christ.

Nous avons le plaisir de vous transmettre le Kit Pastoral :
1. Lien communautaire : https://www.lumenpax.org/fr?ref=pastoral
2. Affiche à imprimer avec Code QR sacré pour le porche de l'église.
3. Texte court pour la feuille paroissiale hebdomadaire.

Dévoués à votre service apostolique,
Secrétariat d'Assistance Paroissiale · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Francés]`
    },
    pl: {
      title: "Odpowiedź 4: Przesłanie Pakietu QR dla Parafii i plakatów",
      subject: "Re: Przekazanie Materiałów Graficznych i Linku Parafialnego — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Czcigodny Księże Proboszczu:

Pokój i Dobro w Panu.

Z radością przekazujemy Parafialny Pakiet Duszpasterski:
1. Oficjalny link: https://www.lumenpax.org/pl?ref=pastoral
2. Plakat z kodem QR do wydruku do kruchty kościelnej.
3. Tekst do ogłoszeń parafialnych i grup modlitewnych.

W braterskiej łączności modlitewnej,
Sekretariat Pomocy Parafialnej · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Polaco]`
    },
    de: {
      title: "Antwort 4: Zusendung des Pfarr-QR-Kits und Plakate",
      subject: "Re: Bereitstellung von Pfarr-Materialien und offiziellem Link — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Sehr geehrter Herr Pfarrer und Seelsorgeteam:

Friede und Heil im Herrn.

Gerne überreichen wir Ihnen das pastorale Pfarrei-Paket:
1. Pfarreilink: https://www.lumenpax.org/de?ref=pastoral
2. Druckvorlage des liturgischen QR-Code-Plakats für Ihren Aushang.
3. Ankündigungstext für Pfarrbriefe und Gemeindegruppen.

In geschwisterlicher Verbundenheit,
Sekretariat für Pfarreiseelsorge · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Alemán]`
    },
    tl: {
      title: "Tugon 4: Pagpapadala ng Pastoral Kit at Poster ng QR Code",
      subject: "Re: Pormal na Pahatid ng Sagradong QR Code para sa Parokya — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Minamahal na Kura Paroko at Sambayanan:

Kapayapaan at pagpapala ng Panginoon.

Buong galak naming ipinagkakaloob ang Pastoral Kit:
1. Opisyal na link: https://www.lumenpax.org/tl?ref=pastoral
2. Poster na may banal na QR Code para sa pinto ng simbahan.
3. Maikling paunawa para sa misa at anunsyo sa parokya.

Kaisa sa pananalangin,
Kalihiman ng Paglilingkod sa Parokya · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Tagalo]`
    },
    ml: {
      title: "മറുപടി 4: ഇടവക ക്യു.ആർ കിറ്റും പോസ്റ്ററുകളും",
      subject: "Re: ഔദ്യോഗിക ഇടവക പാസ്റ്ററൽ കിറ്റും ക്യു.ആർ കോഡും",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `പ്രിയപ്പെട്ട വികാരിയച്ചാ:

ഈശോമിശിഹായിൽ സ്നേഹവന്ദനം.

നിങ്ങളുടെ ഇടവകയ്ക്കായുള്ള പാസ്റ്ററൽ കിറ്റ് ഇതാ സമർപ്പിക്കുന്നു:
1. ലിങ്ക്: https://www.lumenpax.org/ml?ref=pastoral
2. പള്ളിയുടെ നോട്ടീസ് ബോർഡിൽ പതിക്കാനുള്ള ക്യു.ആർ കോഡ് പോസ്റ്റർ.
3. ഇടവക ബുള്ളറ്റിനിൽ പ്രസിദ്ധീകരിക്കാനുള്ള വിവരണം.

പ്രാർത്ഥനാപൂർവ്വം,
ഇടവക ശുശ്രൂഷാ വിഭാഗം · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Malayalam]`
    },
    id: {
      title: "Tanggapan 4: Pengiriman Kit QR Paroki & Poster",
      subject: "Re: Pengiriman Materi Liturgis & Tautan Resmi Paroki — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Romo Paroki dan Dewan Pastoral yang Terhormat:

Salam damai dalam Kristus.

Dengan sukacita kami mengirimkan Kit Pastoral Paroki:
1. Tautan paroki: https://www.lumenpax.org/id?ref=pastoral
2. Poster cetak ber-QR Code untuk papan pengumuman gereja.
3. Teks singkat untuk warta mingguan umat.

Dalam persekutuan doa,
Sekretariat Pendampingan Paroki · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Indonesio]`
    },
    vi: {
      title: "Hồi Đáp 4: Gửi Bộ Mã QR Giáo Xứ & Áp Phích",
      subject: "Re: Trao Gửi Bộ Tài Liệu Phụng Vụ Giáo Xứ — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Kính gửi Cha Xứ và Hội Đồng Mục Vụ:

Bình an trong Chúa Kitô.

Chúng con xin gửi Bộ Tài Liệu Giáo Xứ:
1. Đường dẫn phụng vụ: https://www.lumenpax.org/vi?ref=pastoral
2. Tệp in áp phích mã QR dán tại tiền đường thánh đường.
3. Đoạn thông báo ngắn dành cho bản tin giáo xứ.

Kính chúc quý Cha và giáo xứ an lành,
Ban Hỗ Trợ Giáo Xứ · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bendición... [Envío de Kit QR en Vietnamita]`
    },
    ko: {
      title: "회신 4: 본당 QR 키트 및 포스터 전달",
      subject: "Re: 본당 공식 사목 키트 및 전례 QR 자료 전달 — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `친애하는 본당 신부님 및 사목회 귀하:

주님의 은총과 평화를 빕니다.

본당을 위한 전례 사목 키트를 전달해 드립니다:
1. 본당 공식 링크: https://www.lumenpax.org/ko?ref=pastoral
2. 성당 입구 및 게시판 부착용 인쇄 포스터 (QR 코드 포함).
3. 주보 및 공지사항용 안내 문구.

기도 안에서 함께하며,
본당 사목 지원처 · LumenPax`,
      bodyEs: `Estimados hermanos: Paz y bien... [Envío de Kit QR en Coreano]`
    },
    sw: {
      title: "Jibu 4: Kutuma Vifaa vya QR vya Parokia na Mabango",
      subject: "Re: Utoaji wa Vifaa vya Kichungaji vya Parokia — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Mheshimiwa Padre na Halmashauri ya Parokia:

Amani ya Kristo iwe nanyi.

Tunayo furaha kuwakabidhi vifaa vya parokia:
1. Kiungo cha mtandao: https://www.lumenpax.org/sw?ref=pastoral
2. Bango la kuchapisha lenye QR code kwa ajili ya kanisa lenu.
3. Tangazo fupi kwa ajili ya gazeti la parokia.

Katika umoja wa sala,
Kitengo cha Msaada wa Parokia · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bien... [Envío de Kit QR en Suajili]`
    },
    hr: {
      title: "Odgovor 4: Slanje Župnog QR Kita i plakata",
      subject: "Re: Dostava Liturgijskih Plakata i Župne Poveznice — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Poštovani župniče i pastoralno vijeće:

Mir i dobro u Gospodinu.

S radošću vam dostavljamo Župni Pastoralni Paket:
1. Župna poveznica: https://www.lumenpax.org/hr?ref=pastoral
2. Plakat za ispis s liturgijskim QR kodom za oglasnu ploču crkve.
3. Tekst za župni listić i obavijesti vjernicima.

U bratskom zajedništvu molitve,
Tajništvo za Župnu Pomoć · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bien... [Envío de Kit QR en Croata]`
    },
    ht: {
      title: "Repons 4: Livrezon Twous QR Pawas la ak afich yo",
      subject: "Re: Livrezon Materyèl Litijik ak Lyen Pawas la — LumenPax",
      subjectEs: "Re: Entrega de Material Gráfico y Enlace Pastoral Oficial — LumenPax",
      body: `Monpè Kire ak Konsèy Pastoral la:

Lapè ak favè Bondye avèk nou.

Nou kontan remèt nou materyèl pawas la:
1. Lyen pawas la: https://www.lumenpax.org/ht?ref=pastoral
2. Bèl afich pou enprime ak Kòd QR pou afiche nan legliz la.
3. Ti tèks pou bay nan anons ak bilten pawas la.

Nan inyon lapriyè fradèl,
Sekretarya pou Ede Pawas yo · LumenPax`,
      bodyEs: `Estimado Párroco: Paz y bien... [Envío de Kit QR en Criollo Haitiano]`
    }
  }
};

/**
 * Función Generadora Inteligente de Correspondencia Bilingüe en 15 Idiomas
 */
// ============================================================================
// BLOQUE DE REGALO PASTORAL INSTITUCIONAL (15 IDIOMAS)
// Widget Litúrgico <iframe> + Generador de Cartelera QR Parroquial
// ============================================================================

export const PASTORAL_GIFT_BLOCK: Record<SupportedLocale, { text: string; textEs: string }> = {
  es: {
    text: `\n\n--- 🎁 Regalo Litúrgico para su Institución o Parroquia ---\n• Widget gratuito para su web: https://www.lumenpax.org/es/embed/altar\n• Generador de cartelera con Código QR para el templo: https://www.lumenpax.org/es/parroquias\n• Altar litúrgico oficial: https://www.lumenpax.org/es`,
    textEs: `\n\n--- 🎁 Regalo Litúrgico para su Institución o Parroquia ---\n• Widget gratuito para su web: https://www.lumenpax.org/es/embed/altar\n• Generador de cartelera con Código QR para el templo: https://www.lumenpax.org/es/parroquias\n• Altar litúrgico oficial: https://www.lumenpax.org/es`,
  },
  en: {
    text: `\n\n--- 🎁 Liturgical Gift for your Community or School ---\n• Free embeddable widget for your website: https://www.lumenpax.org/en/embed/altar\n• Printable QR noticeboard poster generator: https://www.lumenpax.org/en/parroquias\n• Official digital altar: https://www.lumenpax.org/en`,
    textEs: `\n\n--- 🎁 Regalo Litúrgico para su Institución o Parroquia ---\n• Widget gratuito para su web: https://www.lumenpax.org/en/embed/altar\n• Generador de cartelera con Código QR para el templo: https://www.lumenpax.org/en/parroquias\n• Altar litúrgico oficial: https://www.lumenpax.org/en`,
  },
  pt: {
    text: `\n\n--- 🎁 Presente Litúrgico para a sua Paróquia ou Instituição ---\n• Widget gratuito para o seu site: https://www.lumenpax.org/pt/embed/altar\n• Gerador de cartaz com Código QR para a igreja: https://www.lumenpax.org/pt/parroquias\n• Altar litúrgico oficial: https://www.lumenpax.org/pt`,
    textEs: `\n\n--- 🎁 Presente Litúrgico (tradução em português): Widget e Cartaz QR adicionados.`,
  },
  it: {
    text: `\n\n--- 🎁 Dono Liturgico per la vostra Parrocchia o Scuola ---\n• Widget gratuito per il vostro sito web: https://www.lumenpax.org/it/embed/altar\n• Generatore di locandine con QR Code per la chiesa: https://www.lumenpax.org/it/parroquias\n• Altare liturgico ufficiale: https://www.lumenpax.org/it`,
    textEs: `\n\n--- 🎁 Dono Liturgico (traduzione in italiano): Widget e Locandina QR.`,
  },
  fr: {
    text: `\n\n--- 🎁 Cadeau Liturgique pour votre Communauté ---\n• Widget gratuit pour votre site internet : https://www.lumenpax.org/fr/embed/altar\n• Générateur d'affiches avec QR Code pour l'église : https://www.lumenpax.org/fr/parroquias\n• Sanctuaire liturgique officiel : https://www.lumenpax.org/fr`,
    textEs: `\n\n--- 🎁 Cadeau Liturgique (traduction en français): Widget et Affiche QR.`,
  },
  pl: {
    text: `\n\n--- 🎁 Dar Liturgiczny dla Waszej Parafii i Szkoły ---\n• Darmowy widżet na stronę internetową: https://www.lumenpax.org/pl/embed/altar\n• Generator plakatów z kodem QR do gabloty parafialnej: https://www.lumenpax.org/pl/parroquias\n• Oficjalny ołtarz liturgiczny: https://www.lumenpax.org/pl`,
    textEs: `\n\n--- 🎁 Dar Liturgiczny (tłumaczenie po polsku): Widżet i Plakat QR.`,
  },
  de: {
    text: `\n\n--- 🎁 Liturgisches Geschenk für Ihre Pfarrei oder Schule ---\n• Kostenloses Widget für Ihre Internetseite: https://www.lumenpax.org/de/embed/altar\n• QR-Code Aushang-Generator für den Kircheneingang: https://www.lumenpax.org/de/parroquias\n• Offizieller digitaler Altar: https://www.lumenpax.org/de`,
    textEs: `\n\n--- 🎁 Liturgisches Geschenk (deutsche Übersetzung): Widget und QR-Aushang.`,
  },
  tl: {
    text: `\n\n--- 🎁 Liturhikong Regalo para sa Inyong Pamayanan ---\n• Libreng widget para sa inyong website: https://www.lumenpax.org/tl/embed/altar\n• Generator ng poster na may QR Code para sa simbahan: https://www.lumenpax.org/tl/parroquias\n• Opisyal na altar: https://www.lumenpax.org/tl`,
    textEs: `\n\n--- 🎁 Liturhikong Regalo (Tagalog): Widget at Poster QR.`,
  },
  ml: {
    text: `\n\n--- 🎁 നിങ്ങളുടെ ഇടവകയ്ക്കായുള്ള സഭാ ഉപഹാരം ---\n• വെബ്സൈറ്റിനായുള്ള സൗജന്യ വിഡ്ജറ്റ്: https://www.lumenpax.org/ml/embed/altar\n• പള്ളി നോട്ടീസ് ബോർഡിനായുള്ള ക്യുആർ പോസ്റ്റർ: https://www.lumenpax.org/ml/parroquias\n• ഔദ്യോഗിക ബലിപീഠം: https://www.lumenpax.org/ml`,
    textEs: `\n\n--- 🎁 സഭാ ഉപഹാരം (Malayalam): Widget & QR Poster.`,
  },
  id: {
    text: `\n\n--- 🎁 Hadiah Liturgis untuk Paroki atau Komunitas Anda ---\n• Widget gratis untuk situs web Anda: https://www.lumenpax.org/id/embed/altar\n• Generator poster dengan Kode QR untuk gereja: https://www.lumenpax.org/id/parroquias\n• Altar liturgis resmi: https://www.lumenpax.org/id`,
    textEs: `\n\n--- 🎁 Hadiah Liturgis (Bahasa Indonesia): Widget & Poster QR.`,
  },
  vi: {
    text: `\n\n--- 🎁 Món Quà Phụng Vụ Dành Cho Giáo Xứ ---\n• Tiện ích nhúng miễn phí cho trang web: https://www.lumenpax.org/vi/embed/altar\n• Trình tạo áp phích có mã QR cho nhà thờ: https://www.lumenpax.org/vi/parroquias\n• Bàn thờ phụng vụ chính thức: https://www.lumenpax.org/vi`,
    textEs: `\n\n--- 🎁 Món Quà Phụng Vụ (Tiếng Việt): Widget & Áp phích QR.`,
  },
  ko: {
    text: `\n\n--- 🎁 본당 및 교육기관을 위한 전례 선물 ---\n• 홈페이지용 무료 임베드 위젯: https://www.lumenpax.org/ko/embed/altar\n• 성당 게시판용 QR 코드 포스터 생성기: https://www.lumenpax.org/ko/parroquias\n• 공식 디지털 전례 제대: https://www.lumenpax.org/ko`,
    textEs: `\n\n--- 🎁 전례 선물 (한국어): 위젯 및 QR 포스터 링크 추가됨.`,
  },
  sw: {
    text: `\n\n--- 🎁 Zawadi ya Kiliturujia kwa Parokia Yenu ---\n• Widget ya bure kwa tovuti yenu: https://www.lumenpax.org/sw/embed/altar\n• Mtengenezaji wa bango lenye QR Code kwa ajili ya kanisa: https://www.lumenpax.org/sw/parroquias\n• Madhabahu rasmi ya kidijitali: https://www.lumenpax.org/sw`,
    textEs: `\n\n--- 🎁 Zawadi ya Kiliturujia (Kiswahili): Widget & Bango la QR.`,
  },
  hr: {
    text: `\n\n--- 🎁 Liturgijski Dar za Vašu Župu ili Školu ---\n• Besplatni widget za vašu web stranicu: https://www.lumenpax.org/hr/embed/altar\n• Izrada plakata s QR kodom za crkvu: https://www.lumenpax.org/hr/parroquias\n• Službeni liturgijski oltar: https://www.lumenpax.org/hr`,
    textEs: `\n\n--- 🎁 Liturgijski Dar (Hrvatski): Widget i Župni QR Plakat.`,
  },
  ht: {
    text: `\n\n--- 🎁 Kado Litijik pou Pawas oswa Kominote w la ---\n• Widget gratis pou sit entènèt ou: https://www.lumenpax.org/ht/embed/altar\n• Dèlko afich ak Kòd QR pou legliz la: https://www.lumenpax.org/ht/parroquias\n• Lotèl litijik ofisyèl: https://www.lumenpax.org/ht`,
    textEs: `\n\n--- 🎁 Kado Litijik (Kreyòl Ayisyen): Widget ak Afich QR.`,
  },
};

export function generateCorrespondenceEmail(params: {
  mode: EmailMode;
  templateId?: Modo1TemplateId;
  strategy?: Modo2ResponseStrategy;
  lang: SupportedLocale;
  institutionName?: string;
  contactName?: string;
  customNote?: string;
  incomingEmail?: string;
}): {
  subject: string;
  subjectEs: string;
  body: string;
  bodyEs: string;
} {
  const {
    mode,
    templateId = "seminary",
    strategy = "demo",
    lang,
    institutionName,
    contactName,
    customNote,
    incomingEmail,
  } = params;

  let template: TranslatedTemplate;

  if (mode === "modo1_prospeccion") {
    const group = MODO1_TEMPLATES[templateId] || MODO1_TEMPLATES.seminary;
    template = group[lang] || group.es;
  } else {
    const group = MODO2_RESPONSES[strategy] || MODO2_RESPONSES.demo;
    template = group[lang] || group.es;
  }

  let finalBody = template.body;
  let finalBodyEs = template.bodyEs;

  // Personalización con datos de la institución si existen
  if (institutionName) {
    // Si hay nombre de contacto o institución, encabezado formalizado
    const greetingReplacement = contactName
      ? `${contactName} (${institutionName})`
      : institutionName;
    finalBody = finalBody.replace(
      /^(Reverendo|Estimad|Dear|Chers|Sehr geehrt|Czcigodny|Kagalang|ബഹുമാനപ്പെട്ട|Romo|Kính gửi|존경하는|Padre|Poštovani|Monpè).*/m,
      (match) => `${match} — [${greetingReplacement}]`
    );
  }

  // Si hay nota personalizada en Modo 2 o Modo 1
  if (customNote && customNote.trim().length > 0) {
    finalBody += `\n\nNota personalizada de secretaría:\n"${customNote.trim()}"`;
    finalBodyEs += `\n\nNota personalizada de secretaría:\n"${customNote.trim()}"`;
  }

  // Si hay correo citado en Modo 2
  if (mode === "modo2_contestador" && incomingEmail && incomingEmail.trim().length > 0) {
    const quotePreview = incomingEmail
      .trim()
      .split("\n")
      .slice(0, 5)
      .map((line) => `> ${line}`)
      .join("\n");
    finalBody += `\n\n--- En referencia a su comunicación previa ---\n${quotePreview}`;
    finalBodyEs += `\n\n--- En referencia a su comunicación previa ---\n${quotePreview}`;
  }

  // Inclusión automática del Regalo Pastoral Institucional (Widget iframe + Cartelera QR Parroquial)
  const pastoralGift = PASTORAL_GIFT_BLOCK[lang] || PASTORAL_GIFT_BLOCK.es;
  finalBody += pastoralGift.text;
  finalBodyEs += pastoralGift.textEs;

  return {
    subject: template.subject,
    subjectEs: template.subjectEs,
    body: finalBody,
    bodyEs: finalBodyEs,
  };
}
