"use client";

import React, { useState } from "react";
import { Info, HeartHandshake, Globe2, Sparkles, ShieldCheck } from "lucide-react";

interface VoluntaryContributionBetaSectionProps {
  country?: string;
  locale?: string;
}

interface I18nVoluntaryText {
  beta_notice_title: string;
  beta_notice_desc: string;
  badge_fraternal: string;
  badge_preview: string;
  title: string;
  description: string;
  no_barriers_title: string;
  no_barriers_text1: string;
  custodian_badge: string;
  no_barriers_text2: string;
  mode_label: string;
  mode_unique: string;
  mode_recurring: string;
  frequency_label: string;
  freq_monthly: string;
  freq_quarterly: string;
  freq_semiannual: string;
  freq_annual: string;
  country_label: string;
  amount_label: string;
  amount_placeholder: string;
  amount_subtext: string;
  btn_disabled: string;
  countries: Record<string, string>;
}

const I18N_VOLUNTARY: Record<string, I18nVoluntaryText> = {
  es: {
    beta_notice_title: "AVISO DE VERSIÓN BETA",
    beta_notice_desc: "LumenPax se encuentra actualmente en Versión Beta 3.1. Durante esta etapa de pruebas y consolidación, todas las herramientas del santuario son de acceso 100% libre y el módulo de recepción de donaciones permanece cerrado temporalmente hasta el lanzamiento de nuestra primera versión estable (Versión 1.0).",
    badge_fraternal: "Sostenimiento Fraterno",
    badge_preview: "Vista Previa • Versión 1.0",
    title: "Sostenimiento y Aportes Voluntarios",
    description: "Este santuario es libre y abierto para todos. Si deseas ayudar a sostenerlo, puedes hacer un aporte voluntario —pequeño o grande, según tus posibilidades de hoy— en la frecuencia que te resulte más cómoda. Cada gesto mantiene encendida esta obra en el mundo.",
    no_barriers_title: "Sin barreras ni privilegios funcionales:",
    no_barriers_text1: "El aporte voluntario no otorga beneficios funcionales adicionales (todo el mundo recibe las mismas funciones del santuario de forma universal), sino únicamente un",
    custodian_badge: "Reconocimiento Simbólico de Custodio",
    no_barriers_text2: "(insignia de gratitud en tu altar y memoria litúrgica fraterna).",
    mode_label: "Modalidad del Aporte",
    mode_unique: "Aporte Único",
    mode_recurring: "Aporte Recurrente",
    frequency_label: "Frecuencia Recurrente",
    freq_monthly: "Mensual",
    freq_quarterly: "Trimestral",
    freq_semiannual: "Semestral",
    freq_annual: "Anual",
    country_label: "País del Aporte (Moneda y Métodos de Pago)",
    amount_label: "Monto Voluntario Libre",
    amount_placeholder: "Ingresa el monto que desees aportar con libertad de espíritu",
    amount_subtext: "No existen montos mínimos sugeridos ni tarifas. Cada ofrenda es recibida con igual bendición y gratitud litúrgica.",
    btn_disabled: "Recepción de Donaciones Cerrada en Versión Beta — Disponible en Versión 1.0",
    countries: {
      ES: "España",
      US: "Estados Unidos / Internacional",
      MX: "México",
      CO: "Colombia",
      AR: "Argentina",
      CL: "Chile",
      PE: "Perú",
      BR: "Brasil",
      IT: "Italia",
      FR: "Francia",
      PL: "Polonia",
      DE: "Alemania",
      VE: "Venezuela",
      OTHER: "Otro País (Internacional)",
    },
  },
  en: {
    beta_notice_title: "BETA VERSION NOTICE",
    beta_notice_desc: "LumenPax is currently in Beta 3.1. During this stage of testing and consolidation, all sanctuary tools are 100% free to access, and the donation module remains temporarily closed until the launch of our first stable release (Version 1.0).",
    badge_fraternal: "Fraternal Sustenance",
    badge_preview: "Preview • Version 1.0",
    title: "Sustenance and Voluntary Contributions",
    description: "This sanctuary is free and open to everyone. If you wish to help sustain it, you may make a voluntary contribution—small or large, according to your means today—at whatever frequency suits you best. Every gesture keeps this work alight throughout the world.",
    no_barriers_title: "No barriers or functional privileges:",
    no_barriers_text1: "Voluntary contributions do not grant additional functional benefits (everyone universally receives the exact same sanctuary features), but solely a",
    custodian_badge: "Symbolic Custodian Recognition",
    no_barriers_text2: "(badge of gratitude at your altar and fraternal liturgical remembrance).",
    mode_label: "Contribution Mode",
    mode_unique: "One-Time Contribution",
    mode_recurring: "Recurring Contribution",
    frequency_label: "Recurring Frequency",
    freq_monthly: "Monthly",
    freq_quarterly: "Quarterly",
    freq_semiannual: "Semi-Annual",
    freq_annual: "Annual",
    country_label: "Country of Contribution (Currency & Payment Methods)",
    amount_label: "Free Voluntary Amount",
    amount_placeholder: "Enter the amount you wish to contribute in freedom of spirit",
    amount_subtext: "There are no suggested minimum amounts or fees. Every offering is received with equal blessing and liturgical gratitude.",
    btn_disabled: "Donation Reception Closed in Beta — Available in Version 1.0",
    countries: {
      ES: "Spain",
      US: "United States / International",
      MX: "Mexico",
      CO: "Colombia",
      AR: "Argentina",
      CL: "Chile",
      PE: "Peru",
      BR: "Brazil",
      IT: "Italy",
      FR: "France",
      PL: "Poland",
      DE: "Germany",
      VE: "Venezuela",
      OTHER: "Other Country (International)",
    },
  },
  pt: {
    beta_notice_title: "AVISO DA VERSÃO BETA",
    beta_notice_desc: "O LumenPax encontra-se atualmente em Versão Beta 3.1. Durante esta etapa de testes e consolidação, todas as ferramentas do santuário são 100% gratuitas e o módulo de doações permanece temporariamente fechado até o lançamento da nossa primeira versão estável (Versão 1.0).",
    badge_fraternal: "Sustento Fraterno",
    badge_preview: "Prévia • Versão 1.0",
    title: "Sustento e Contribuições Voluntárias",
    description: "Este santuário é livre e aberto a todos. Se deseja ajudar a sustentá-lo, pode fazer uma contribuição voluntária — pequena ou grande, de acordo com as suas possibilidades de hoje — na frequência mais confortável. Cada gesto mantém viva esta obra no mundo.",
    no_barriers_title: "Sem barreiras nem privilégios funcionais:",
    no_barriers_text1: "A contribuição voluntária não concede benefícios funcionais adicionais (todos recebem as mesmas funcionalidades do santuário universalmente), mas apenas um",
    custodian_badge: "Reconhecimento Simbólico de Custódio",
    no_barriers_text2: "(insígnia de gratidão em seu altar e memória litúrgica fraterna).",
    mode_label: "Modalidade da Contribuição",
    mode_unique: "Contribuição Única",
    mode_recurring: "Contribuição Recorrente",
    frequency_label: "Frequência Recorrente",
    freq_monthly: "Mensal",
    freq_quarterly: "Trimestral",
    freq_semiannual: "Semestral",
    freq_annual: "Anual",
    country_label: "País da Contribuição (Moeda e Formas de Pagamento)",
    amount_label: "Valor Voluntário Livre",
    amount_placeholder: "Digite o valor que deseja contribuir com liberdade de espírito",
    amount_subtext: "Não existem valores mínimos sugeridos nem taxas. Cada oferta é acolhida com a mesma bênção e gratidão litúrgica.",
    btn_disabled: "Recebimento de Doações Fechado na Versão Beta — Disponível na Versão 1.0",
    countries: {
      ES: "Espanha",
      US: "Estados Unidos / Internacional",
      MX: "México",
      CO: "Colômbia",
      AR: "Argentina",
      CL: "Chile",
      PE: "Peru",
      BR: "Brasil",
      IT: "Itália",
      FR: "França",
      PL: "Polônia",
      DE: "Alemanha",
      VE: "Venezuela",
      OTHER: "Outro País (Internacional)",
    },
  },
  it: {
    beta_notice_title: "AVVISO VERSIONE BETA",
    beta_notice_desc: "LumenPax è attualmente in Versione Beta 3.1. Durante questa fase di prova e consolidamento, tutti gli strumenti del santuario sono accessibili al 100% gratuitamente e il modulo delle donazioni rimane temporaneamente chiuso fino al rilascio della nostra prima versione stabile (Versione 1.0).",
    badge_fraternal: "Sostentamento Fraterno",
    badge_preview: "Anteprima • Versione 1.0",
    title: "Sostentamento e Donazioni Volontarie",
    description: "Questo santuario è libero e aperto a tutti. Se desideri contribuire a sostenerlo, puoi fare un'offerta volontaria — piccola o grande, secondo le tue attuali possibilità — con la frequenza che preferisci. Ogni gesto mantiene accesa quest'opera nel mondo.",
    no_barriers_title: "Senza barriere né privilegi funzionali:",
    no_barriers_text1: "L'offerta volontaria non concede benefici funzionali aggiuntivi (tutti ricevono le stesse funzioni del santuario in modo universale), bensì unicamente un",
    custodian_badge: "Riconoscimento Simbolico di Custode",
    no_barriers_text2: "(distintivo di gratitudine nel tuo altare e memoria liturgica fraterna).",
    mode_label: "Modalità dell'Offerta",
    mode_unique: "Offerta Singola",
    mode_recurring: "Offerta Ricorrente",
    frequency_label: "Frequenza Ricorrente",
    freq_monthly: "Mensile",
    freq_quarterly: "Trimestrale",
    freq_semiannual: "Semestrale",
    freq_annual: "Annuale",
    country_label: "Paese dell'Offerta (Valuta e Metodi di Pagamento)",
    amount_label: "Importo Volontario Libero",
    amount_placeholder: "Inserisci l'importo che desideri donare con libertà di spirito",
    amount_subtext: "Non vi sono importi minimi suggeriti né tariffe. Ogni offerta è accolta con eguale benedizione e gratitudine liturgica.",
    btn_disabled: "Ricezione Donazioni Chiusa in Versione Beta — Disponibile nella Versione 1.0",
    countries: {
      ES: "Spagna",
      US: "Stati Uniti / Internazionale",
      MX: "Messico",
      CO: "Colombia",
      AR: "Argentina",
      CL: "Cile",
      PE: "Perù",
      BR: "Brasile",
      IT: "Italia",
      FR: "Francia",
      PL: "Polonia",
      DE: "Germania",
      VE: "Venezuela",
      OTHER: "Altro Paese (Internazionale)",
    },
  },
  fr: {
    beta_notice_title: "AVIS DE VERSION BÊTA",
    beta_notice_desc: "LumenPax est actuellement en Version Bêta 3.1. Durant cette période d'essais et de consolidation, tous les outils du sanctuaire sont accessibles à 100% gratuitement et le module de dons reste temporairement fermé jusqu'au lancement de notre première version stable (Version 1.0).",
    badge_fraternal: "Soutien Fraternel",
    badge_preview: "Aperçu • Version 1.0",
    title: "Soutien et Contributions Volontaires",
    description: "Ce sanctuaire est libre et ouvert à tous. Si vous souhaitez participer à son maintien, vous pouvez faire une contribution volontaire — modeste ou généreuse, selon vos moyens — à la fréquence de votre choix. Chaque geste permet de maintenir cette œuvre allumée dans le monde.",
    no_barriers_title: "Sans barrières ni privilèges fonctionnels :",
    no_barriers_text1: "La contribution volontaire n'accorde aucun privilège fonctionnel supplémentaire (chacun bénéficie universellement des mêmes outils du sanctuaire), mais uniquement une",
    custodian_badge: "Reconnaissance Symbolique de Gardien",
    no_barriers_text2: "(insigne de gratitude sur votre autel et mémoire liturgique fraternelle).",
    mode_label: "Mode de Contribution",
    mode_unique: "Don Ponctuel",
    mode_recurring: "Don Récurrent",
    frequency_label: "Fréquence Récurrente",
    freq_monthly: "Mensuel",
    freq_quarterly: "Trimestriel",
    freq_semiannual: "Semestriel",
    freq_annual: "Annuel",
    country_label: "Pays de Contribution (Devise et Moyens de Paiement)",
    amount_label: "Montant Libre Volontaire",
    amount_placeholder: "Indiquez le montant que vous désirez offrir en toute liberté de cœur",
    amount_subtext: "Il n'y a aucun montant minimum suggéré ni tarif. Chaque offrande est reçue avec une égale bénédiction et gratitude liturgique.",
    btn_disabled: "Réception des Dons Fermée en Version Bêta — Disponible en Version 1.0",
    countries: {
      ES: "Espagne",
      US: "États-Unis / International",
      MX: "Mexique",
      CO: "Colombie",
      AR: "Argentine",
      CL: "Chili",
      PE: "Pérou",
      BR: "Brésil",
      IT: "Italie",
      FR: "France",
      PL: "Pologne",
      DE: "Allemagne",
      VE: "Venezuela",
      OTHER: "Autre Pays (International)",
    },
  },
  pl: {
    beta_notice_title: "OGŁOSZENIE O WERSJI BETA",
    beta_notice_desc: "LumenPax znajduje się obecnie w Wersji Beta 3.1. W tym okresie testów i konsolidacji wszystkie narzędzia sanktuarium są w 100% bezpłatne, a moduł przyjmowania darowizn pozostaje tymczasowo zamknięty aż do wydania naszej pierwszej stabilnej wersji (Wersja 1.0).",
    badge_fraternal: "Wsparcie Braterskie",
    badge_preview: "Zapowiedź • Wersja 1.0",
    title: "Utrzymanie i Dobrowolne Ofiary",
    description: "To sanktuarium jest bezpłatne i otwarte dla każdego. Jeśli pragniesz pomóc w jego utrzymaniu, możesz złożyć dobrowolną ofiarę — małą lub wielką, według obecnych możliwości — z dogodną dla Ciebie częstotliwością. Każdy gest podtrzymuje to dzieło na świecie.",
    no_barriers_title: "Bez barier ani przywilejów funkcyjnych:",
    no_barriers_text1: "Dobrowolna ofiara nie daje dodatkowych korzyści funkcjonalnych (każdy otrzymuje dokładnie te same funkcje sanktuarium w sposób powszechny), a jedynie",
    custodian_badge: "Symboliczne Uznanie Kustosza",
    no_barriers_text2: "(odznaka wdzięczności na Twoim ołtarzu i braterska pamięć liturgiczna).",
    mode_label: "Forma Ofiary",
    mode_unique: "Ofiara Jednorazowa",
    mode_recurring: "Ofiara Cykliczna",
    frequency_label: "Częstotliwość Cykliczna",
    freq_monthly: "Miesięcznie",
    freq_quarterly: "Kwartalnie",
    freq_semiannual: "Półrocznie",
    freq_annual: "Rocznie",
    country_label: "Kraj Ofiary (Waluta i Metody Płatności)",
    amount_label: "Dobrowolna Kwota Ofiary",
    amount_placeholder: "Wpisz kwotę, jaką pragniesz ofiarować w wolności ducha",
    amount_subtext: "Nie ma sugerowanych kwot minimalnych ani opłat. Każda ofiara jest przyjmowana z jednakowym błogosławieństwem i liturgiczną wdzięcznością.",
    btn_disabled: "Przyjmowanie Darowizn Zamknięte w Wersji Beta — Dostępne w Wersji 1.0",
    countries: {
      ES: "Hiszpania",
      US: "Stany Zjednoczone / Międzynarodowe",
      MX: "Meksyk",
      CO: "Kolumbia",
      AR: "Argentyna",
      CL: "Chile",
      PE: "Peru",
      BR: "Brazylia",
      IT: "Włochy",
      FR: "Francja",
      PL: "Polska",
      DE: "Niemcy",
      VE: "Wenezuela",
      OTHER: "Inny Kraj (Międzynarodowy)",
    },
  },
  de: {
    beta_notice_title: "HINWEIS ZUR BETA-VERSION",
    beta_notice_desc: "LumenPax befindet sich derzeit in der Beta-Version 3.1. Während dieser Phase der Erprobung und Festigung sind alle Werkzeuge des Heiligtums zu 100 % frei zugänglich, und das Spendenmodul bleibt bis zur Veröffentlichung unserer ersten stabilen Fassung (Version 1.0) vorübergehend geschlossen.",
    badge_fraternal: "Brüderliche Unterstützung",
    badge_preview: "Vorschau • Version 1.0",
    title: "Unterstützung und Freiwillige Beiträge",
    description: "Dieses Heiligtum steht allen frei und offen zur Verfügung. Wenn Sie helfen möchten, es zu tragen, können Sie einen freiwilligen Beitrag leisten – ob klein oder groß, nach Ihren heutigen Möglichkeiten – in der Ihnen angenehmen Häufigkeit. Jede Gabe hält dieses Werk in der Welt lebendig.",
    no_barriers_title: "Ohne Barrieren oder Funktionsprivilegien:",
    no_barriers_text1: "Der freiwillige Beitrag gewährt keine zusätzlichen funktionalen Vorteile (alle erhalten die gleichen Funktionen des Heiligtums in universeller Weise), sondern einzig eine",
    custodian_badge: "Symbolische Anerkennung als Hüter",
    no_barriers_text2: "(Zeichen der Dankbarkeit auf Ihrem Altar und brüderliches liturgisches Gedenken).",
    mode_label: "Beitragsart",
    mode_unique: "Einmaliger Beitrag",
    mode_recurring: "Wiederkehrender Beitrag",
    frequency_label: "Wiederholungsintervall",
    freq_monthly: "Monatlich",
    freq_quarterly: "Vierteljährlich",
    freq_semiannual: "Halbjährlich",
    freq_annual: "Jährlich",
    country_label: "Land des Beitrags (Währung & Zahlungsmethoden)",
    amount_label: "Freier Freiwilliger Betrag",
    amount_placeholder: "Geben Sie den Betrag ein, den Sie aus freiem Herzen spenden möchten",
    amount_subtext: "Es gibt keine empfohlenen Mindestbeträge oder Gebühren. Jede Gabe wird mit gleichem Segen und liturgischer Dankbarkeit empfangen.",
    btn_disabled: "Spendenannahme in der Beta-Version geschlossen – Verfügbar in Version 1.0",
    countries: {
      ES: "Spanien",
      US: "Vereinigte Staaten / International",
      MX: "Mexiko",
      CO: "Kolumbien",
      AR: "Argentinien",
      CL: "Chile",
      PE: "Peru",
      BR: "Brasilien",
      IT: "Italien",
      FR: "Frankreich",
      PL: "Polen",
      DE: "Deutschland",
      VE: "Venezuela",
      OTHER: "Anderes Land (International)",
    },
  },
  tl: {
    beta_notice_title: "PAUNAWA UKOL SA BERSYONG BETA",
    beta_notice_desc: "Kasalukuyang nasa Bersyon Beta 3.1 ang LumenPax. Sa yugtong ito ng pagsubok at pagpapatatag, ang lahat ng kagamitan sa santuwaryo ay 100% libreng magagamit at ang modyul sa pagtanggap ng donasyon ay pansamantalang nakasara hanggang sa paglulunsad ng aming unang matatag na bersyon (Bersyon 1.0).",
    badge_fraternal: "Kapatirang Pagtustos",
    badge_preview: "Paunang Tingin • Bersyon 1.0",
    title: "Pagtustos at mga Kusang-loob na Abuloy",
    description: "Ang santuwaryong ito ay libre at bukas para sa lahat. Kung nais mong tumulong sa pagpapanatili nito, maaari kang mag-alay ng kusang-loob na abuloy — maliit man o malaki, ayon sa iyong kakayahan ngayon — sa dalas na pinakamaginhawa sa iyo. Bawat handog ay nagpapanatili sa liwanag ng gawaing ito sa daigdig.",
    no_barriers_title: "Walang hadlang o natatanging pribilehiyo:",
    no_barriers_text1: "Ang kusang-loob na abuloy ay hindi nagbibigay ng karagdagang pribilehiyong teknikal (ang lahat ay pantay-pantay na tumatanggap ng mga kagamitan ng santuwaryo), kundi tanging isang",
    custodian_badge: "Simbolikong Pagkilala bilang Tagapangalaga",
    no_barriers_text2: "(sagisag ng pasasalamat sa iyong dambana at kapatirang pag-alaalang liturhiko).",
    mode_label: "Paraan ng Pag-aabuloy",
    mode_unique: "Isahang Abuloy",
    mode_recurring: "Paulit-ulit na Abuloy",
    frequency_label: "Dalas ng Paulit-ulit",
    freq_monthly: "Buwanan",
    freq_quarterly: "Kada Tatlong Buwan",
    freq_semiannual: "Kada Anim na Buwan",
    freq_annual: "Taunan",
    country_label: "Bansa ng Abuloy (Salapi at Paraan ng Pagbabayad)",
    amount_label: "Malayang Kusang-loob na Halaga",
    amount_placeholder: "Ilagay ang halagang nais mong ialay nang buong laya sa espiritu",
    amount_subtext: "Walang iminumungkahing pinakamababang halaga o bayarin. Bawat handog ay tinatanggap nang may pantay na pagpapala at pasasalamat.",
    btn_disabled: "Sarado ang Pagtanggap ng Donasyon sa Bersyong Beta — Magiging Bukas sa Bersyon 1.0",
    countries: {
      ES: "Espanya",
      US: "Estados Unidos / Pandaigdigan",
      MX: "Mehiko",
      CO: "Colombia",
      AR: "Arhentina",
      CL: "Chile",
      PE: "Peru",
      BR: "Brasil",
      IT: "Italya",
      FR: "Pransiya",
      PL: "Polonya",
      DE: "Alemanya",
      VE: "Venezuela",
      OTHER: "Ibang Bansa (Pandaigdigan)",
    },
  },
  ko: {
    beta_notice_title: "베타 버전 안내",
    beta_notice_desc: "LumenPax는 현재 베타 3.1 버전으로 운영되고 있습니다. 이 시험 및 안정화 기간 동안 성소의 모든 기능은 100% 무료로 개방되며, 첫 정식 안정 버전(버전 1.0) 출시 전까지 후원금 접수 모듈은 일시적으로 닫혀 있습니다.",
    badge_fraternal: "형제적 후원",
    badge_preview: "미리보기 • 버전 1.0",
    title: "후원 및 자발적 봉헌",
    description: "이 성소는 모든 이에게 온전히 열려 있는 무료 공간입니다. 성소를 지켜나가는 데 함께하고자 하신다면, 오늘 형편에 따라 작든 크든 편하신 주기로 자발적 봉헌을 하실 수 있습니다. 여러분의 정성은 이 거룩한 사명을 온 세상에 환히 밝혀줍니다.",
    no_barriers_title: "기능적 장벽이나 특권 없음:",
    no_barriers_text1: "자발적 봉헌은 추가적인 기능적 특권을 부여하지 않으며(모든 이가 동일하게 성소의 모든 기능을 보편적으로 누립니다), 오직",
    custodian_badge: "수호자 상징적 감사패",
    no_barriers_text2: "(제단에 표시되는 감사의 휘장 및 형제적 전례 기억).",
    mode_label: "봉헌 방식",
    mode_unique: "일회성 봉헌",
    mode_recurring: "정기 봉헌",
    frequency_label: "정기 납입 주기",
    freq_monthly: "매월",
    freq_quarterly: "분기별",
    freq_semiannual: "반기별",
    freq_annual: "연간",
    country_label: "봉헌 국가 (통화 및 결제 수단)",
    amount_label: "자유 봉헌 금액",
    amount_placeholder: "자유로운 마음으로 봉헌하고자 하시는 금액을 입력해 주세요",
    amount_subtext: "최소 권장 금액이나 정해진 수수료가 없습니다. 모든 봉헌은 동일한 축복과 전례적 감사로 받아들여집니다.",
    btn_disabled: "베타 버전에서는 후원금 접수가 닫혀 있습니다 — 버전 1.0에서 제공 예정",
    countries: {
      ES: "스페인",
      US: "미국 / 국제",
      MX: "멕시코",
      CO: "콜롬비아",
      AR: "아르헨티나",
      CL: "칠레",
      PE: "페루",
      BR: "브라질",
      IT: "이탈리아",
      FR: "프랑스",
      PL: "폴란드",
      DE: "독일",
      VE: "베네수엘라",
      OTHER: "기타 국가 (국제)",
    },
  },
  vi: {
    beta_notice_title: "THÔNG BÁO PHIÊN BẢN BETA",
    beta_notice_desc: "LumenPax hiện đang trong Phiên bản Beta 3.1. Trong giai đoạn kiểm nghiệm và củng cố này, mọi công cụ của thánh đường đều hoàn toàn miễn phí 100% và cổng tiếp nhận đóng góp tạm thời đóng cho đến khi phát hành phiên bản ổn định đầu tiên (Phiên bản 1.0).",
    badge_fraternal: "Nâng đỡ Huynh đệ",
    badge_preview: "Bản xem trước • Phiên bản 1.0",
    title: "Nâng đỡ và Đóng góp Tự nguyện",
    description: "Thánh đường này hoàn toàn mở rộng và miễn phí cho mọi người. Nếu quý vị muốn chung tay duy trì, quý vị có thể đóng góp tự nguyện — dù nhỏ hay lớn, tùy theo khả năng hôm nay — theo định kỳ thuận tiện nhất. Mỗi cử chỉ đều giữ cho ngọn lửa của sứ vụ này luôn rực sáng trên thế giới.",
    no_barriers_title: "Không rào cản hay đặc quyền tính năng:",
    no_barriers_text1: "Khoản đóng góp tự nguyện không đem lại bất kỳ đặc quyền tính năng nào (mọi người đều đón nhận các chức năng như nhau một cách phổ quát), mà chỉ là một",
    custodian_badge: "Sự Ghi nhận Tượng trưng Người Quản Thủ",
    no_barriers_text2: "(huy hiệu tri ân trên bàn thờ và sự ghi nhớ phụng vụ huynh đệ của quý vị).",
    mode_label: "Hình thức Đóng góp",
    mode_unique: "Đóng góp Một lần",
    mode_recurring: "Đóng góp Định kỳ",
    frequency_label: "Tần suất Định kỳ",
    freq_monthly: "Hàng tháng",
    freq_quarterly: "Hàng quý",
    freq_semiannual: "Nửa năm",
    freq_annual: "Hàng năm",
    country_label: "Quốc gia Đóng góp (Tiền tệ & Phương thức Thanh toán)",
    amount_label: "Số tiền Đóng góp Tự nguyện Tự do",
    amount_placeholder: "Nhập số tiền quý vị ước ao đóng góp với tinh thần tự do",
    amount_subtext: "Không có mức tối thiểu hay mức phí quy định. Mọi lễ vật dâng hiến đều được đón nhận với cùng một phép lành và lòng tri ân phụng vụ.",
    btn_disabled: "Cổng Đóng góp Tạm đóng trong Phiên bản Beta — Sẽ Mở ở Phiên bản 1.0",
    countries: {
      ES: "Tây Ban Nha",
      US: "Hoa Kỳ / Quốc tế",
      MX: "Mexico",
      CO: "Colombia",
      AR: "Argentina",
      CL: "Chile",
      PE: "Peru",
      BR: "Brazil",
      IT: "Ý",
      FR: "Pháp",
      PL: "Ba Lan",
      DE: "Đức",
      VE: "Venezuela",
      OTHER: "Quốc gia khác (Quốc tế)",
    },
  },
  ml: {
    beta_notice_title: "ബീറ്റാ പതിപ്പ് അറിയിപ്പ്",
    beta_notice_desc: "ലുമെൻപാക്സ് (LumenPax) ഇപ്പോൾ ബീറ്റാ 3.1 പതിപ്പിലാണ്. ഈ പരീക്ഷണ ഘട്ടത്തിൽ സങ്കേതത്തിലെ എല്ലാ ഉപകരണങ്ങളും 100% സൗജന്യമായി ലഭ്യമാണ്; ഞങ്ങളുടെ ആദ്യ സ്ഥിരതയുള്ള പതിപ്പ് (പതിപ്പ് 1.0) പുറത്തിറങ്ങുന്നതുവരെ സംഭാവന സ്വീകരണ ഘടകം താൽക്കാലികമായി അടച്ചിരിക്കും.",
    badge_fraternal: "സാഹോദര്യ പിന്തുണ",
    badge_preview: "പ്രിവ്യൂ • പതിപ്പ് 1.0",
    title: "പിന്തുണയും സന്നദ്ധ സംഭാവനകളും",
    description: "ഈ സങ്കേതം എല്ലാവർക്കുമായി സൗജന്യവും തുറന്നതുമാണ്. ഇത് നിലനിർത്താൻ സഹായിക്കാൻ നിങ്ങൾ ആഗ്രഹിക്കുന്നുവെങ്കിൽ, നിങ്ങളുടെ ഇന്നത്തെ കഴിവിനനുസരിച്ച് ചെറുതോ വലുതോ ആയ സന്നദ്ധ സംഭാവന നൽകാം. ഓരോ സമർപ്പണവും ഈ ശുശ്രൂഷയെ ലോകത്തിൽ പ്രകാശിപ്പിച്ചു നിർത്തുന്നു.",
    no_barriers_title: "പ്രവർത്തനപരമായ തടസ്സങ്ങളോ പ്രത്യേക ആനുകൂല്യങ്ങളോ ഇല്ല:",
    no_barriers_text1: "സന്നദ്ധ സംഭാവന യാതൊരു അധിക പ്രവർത്തന ആനുകൂല്യങ്ങളും നൽകുന്നില്ല (എല്ലാവർക്കും സങ്കേതത്തിന്റെ എല്ലാ സവിശേഷതകളും തുല്യമായി ലഭിക്കുന്നു), മറിച്ച് ഒരു",
    custodian_badge: "സൂക്ഷിപ്പുകാരന്റെ പ്രതീകാത്മക അംഗീകാരം",
    no_barriers_text2: "(നിങ്ങളുടെ അൾത്താരയിലെ നന്ദിയുടെ അടയാളവും സഹോദര പ്രാർത്ഥനാ സ്മരണയും).",
    mode_label: "സംഭാവനാ രീതി",
    mode_unique: "ഒറ്റത്തവണ സംഭാവന",
    mode_recurring: "ആവർത്തിച്ചുള്ള സംഭാവന",
    frequency_label: "ആവർത്തന ആവൃത്തി",
    freq_monthly: "പ്രതിമാസം",
    freq_quarterly: "ത്രൈമാസികം",
    freq_semiannual: "അർദ്ധവാർഷികം",
    freq_annual: "വാർഷികം",
    country_label: "സംഭാവന നൽകുന്ന രാജ്യം (കറൻസിയും പേയ്‌മെന്റ് രീതികളും)",
    amount_label: "സന്നദ്ധ സംഭാവനാ തുക",
    amount_placeholder: "നിങ്ങൾ സംഭാവന ചെയ്യാൻ ആഗ്രഹിക്കുന്ന തുക ഇവിടെ രേഖപ്പെടുത്തുക",
    amount_subtext: "നിർദ്ദേശിച്ച ഏറ്റവും കുറഞ്ഞ തുകയോ ഫീസോ ഇല്ല. ഓരോ സമർപ്പണവും തുല്യമായ അനുഗ്രഹത്തോടും കൃതജ്ഞതയോടും കൂടി സ്വീകരിക്കപ്പെടുന്നു.",
    btn_disabled: "ബീറ്റാ പതിപ്പിൽ സംഭാവന സ്വീകരണം നിർത്തിവച്ചിരിക്കുന്നു — പതിപ്പ് 1.0-ൽ ലഭ്യമാകും",
    countries: {
      ES: "സ്പെയിൻ",
      US: "യുണൈറ്റഡ് സ്റ്റേറ്റ്സ് / അന്താരാഷ്ട്രം",
      MX: "മെക്സിക്കോ",
      CO: "കൊളംബിയ",
      AR: "അർജന്റീന",
      CL: "ചിലി",
      PE: "പെറു",
      BR: "ബ്രസീൽ",
      IT: "ഇറ്റലി",
      FR: "ഫ്രാൻസ്",
      PL: "പോളണ്ട്",
      DE: "ജർമ്മനി",
      VE: "വെനസ്വേല",
      OTHER: "മറ്റു രാജ്യം (അന്താരാഷ്ട്രം)",
    },
  },
  id: {
    beta_notice_title: "PEMBERITAHUAN VERSI BETA",
    beta_notice_desc: "LumenPax saat ini berada dalam Versi Beta 3.1. Selama tahap pengujian dan konsolidasi ini, semua sarana tempat suci dapat diakses 100% gratis dan modul penerimaan donasi ditutup sementara hingga peluncuran versi stabil pertama kami (Versi 1.0).",
    badge_fraternal: "Penyokong Persaudaraan",
    badge_preview: "Pratinjau • Versi 1.0",
    title: "Dukungan dan Persembahan Sukarela",
    description: "Tempat suci ini terbuka dan bebas bagi semua orang. Jika Anda tergerak untuk membantu memeliharanya, Anda dapat memberikan persembahan sukarela — kecil maupun besar, sesuai kemampuan Anda hari ini — dengan frekuensi yang paling nyaman bagi Anda. Setiap persembahan menjaga karya ini tetap menyala di dunia.",
    no_barriers_title: "Tanpa batasan maupun hak istimewa fungsi:",
    no_barriers_text1: "Persembahan sukarela tidak memberikan manfaat fungsi tambahan (setiap orang menikmati fitur tempat suci secara universal dan setara), melainkan hanya",
    custodian_badge: "Pengakuan Simbolis Penjaga",
    no_barriers_text2: "(lencana ucapan syukur di altar Anda dan kenangan liturgi persaudaraan).",
    mode_label: "Bentuk Persembahan",
    mode_unique: "Persembahan Sekali",
    mode_recurring: "Persembahan Berkala",
    frequency_label: "Frekuensi Berkala",
    freq_monthly: "Bulanan",
    freq_quarterly: "Tiga Bulanan",
    freq_semiannual: "Enam Bulanan",
    freq_annual: "Tahunan",
    country_label: "Negara Asal Persembahan (Mata Uang & Metode Pembayaran)",
    amount_label: "Jumlah Persembahan Sukarela Bebas",
    amount_placeholder: "Masukkan jumlah yang ingin Anda persembahkan dengan kebebasan hati",
    amount_subtext: "Tidak ada jumlah minimum yang disarankan atau tarif. Setiap persembahan diterima dengan berkat dan rasa syukur liturgis yang sama.",
    btn_disabled: "Penerimaan Donasi Ditutup dalam Versi Beta — Tersedia pada Versi 1.0",
    countries: {
      ES: "Spanyol",
      US: "Amerika Serikat / Internasional",
      MX: "Meksiko",
      CO: "Kolombia",
      AR: "Argentina",
      CL: "Chili",
      PE: "Peru",
      BR: "Brasil",
      IT: "Italia",
      FR: "Prancis",
      PL: "Polandia",
      DE: "Jerman",
      VE: "Venezuela",
      OTHER: "Negara Lain (Internasional)",
    },
  },
  sw: {
    beta_notice_title: "ILANI YA TOLEO LA BETA",
    beta_notice_desc: "LumenPax kwa sasa ipo katika Toleo la Beta 3.1. Katika kipindi hiki cha majaribio na uimarishaji, zana zote za patakatifu zinapatikana bure 100% na sehemu ya kupokea michango imefungwa kwa muda hadi uzinduzi wa toleo letu la kwanza thabiti (Toleo 1.0).",
    badge_fraternal: "Utegemezi wa Kidugu",
    badge_preview: "Hakiki • Toleo 1.0",
    title: "Utegemezi na Michango ya Hiari",
    description: "Patakatifu hapa ni bure na wazi kwa kila mtu. Ukipenda kusaidia kupaendeleza, unaweza kutoa mchango wa hiari — mdogo au mkubwa, kulingana na uwezo wako wa leo — kwa marudio yanayokufaa zaidi. Kila sadaka inalinda kazi hii iendelee kung'aa ulimwenguni.",
    no_barriers_title: "Bila vizuizi wala upendeleo wa kiutendaji:",
    no_barriers_text1: "Mchango wa hiari hautoi faida za ziada za kiutendaji (kila mtu anapata huduma zilezile za patakatifu kwa usawa wote), bali tu",
    custodian_badge: "Utambuzi wa Kishirika wa Mlinzi",
    no_barriers_text2: "(beji ya shukrani kwenye madhabahu yako na kumbukumbu ya kiliturujia ya kidugu).",
    mode_label: "Njia ya Mchango",
    mode_unique: "Mchango wa Mara Moja",
    mode_recurring: "Mchango wa Mara kwa Mara",
    frequency_label: "Marudio ya Mara kwa Mara",
    freq_monthly: "Kila Mwezi",
    freq_quarterly: "Kila Miezi 3",
    freq_semiannual: "Kila Miezi 6",
    freq_annual: "Kila Mwaka",
    country_label: "Nchi ya Mchango (Sarafu na Njia za Malipo)",
    amount_label: "Kiasi cha Hiari Huria",
    amount_placeholder: "Ingiza kiasi unachotamani kutoa kwa hiari ya moyo",
    amount_subtext: "Hakuna kiasi cha chini kilichopendekezwa au tozo. Kila sadaka inapokelewa kwa baraka sawa na shukrani za kiliturujia.",
    btn_disabled: "Upokeaji wa Michango Umefungwa katika Toleo la Beta — Utapatikana katika Toleo 1.0",
    countries: {
      ES: "Hispania",
      US: "Marekani / Kimataifa",
      MX: "Meksiko",
      CO: "Kolombia",
      AR: "Ajentina",
      CL: "Chile",
      PE: "Peru",
      BR: "Brazili",
      IT: "Italia",
      FR: "Ufaransa",
      PL: "Polandi",
      DE: "Ujerumani",
      VE: "Venezuela",
      OTHER: "Nchi Nyingine (Kimataifa)",
    },
  },
  hr: {
    beta_notice_title: "OBAVIJEST O BETA VERZIJI",
    beta_notice_desc: "LumenPax se trenutno nalazi u Beta Verziji 3.1. Tijekom ove faze ispitivanja i konsolidacije, svi alati svetišta su 100% besplatno dostupni, a modul za primanje donacija ostaje privremeno zatvoren do objave naše prve stabilne verzije (Verzija 1.0).",
    badge_fraternal: "Bratsko Uzdržavanje",
    badge_preview: "Pretpregled • Verzija 1.0",
    title: "Uzdržavanje i Dobrovoljni Prilozi",
    description: "Ovo svetište je slobodno i otvoreno za svakoga. Ako želite pomoći u njegovu uzdržavanju, možete dati dobrovoljni prilog — malen ili velik, prema vašim današnjim mogućnostima — u učestalosti koja vam najviše odgovara. Svaki dar održava ovo djelo živim u svijetu.",
    no_barriers_title: "Bez prepreka i funkcionalnih povlastica:",
    no_barriers_text1: "Dobrovoljni prilog ne daje dodatne funkcionalne povlastice (svatko univerzalno prima iste funkcije svetišta), već isključivo",
    custodian_badge: "Simbolično Priznanje Čuvara",
    no_barriers_text2: "(oznaka zahvalnosti na vašem oltaru i bratski liturgijski spomen).",
    mode_label: "Oblik Priloga",
    mode_unique: "Jednokratni Prilog",
    mode_recurring: "Ponavljajući Prilog",
    frequency_label: "Učestalost Ponavljanja",
    freq_monthly: "Mjesečno",
    freq_quarterly: "Tromjesečno",
    freq_semiannual: "Polugodišnje",
    freq_annual: "Godišnje",
    country_label: "Zemlja Priloga (Valuta i Načini Plaćanja)",
    amount_label: "Slobodan Dobrovoljni Iznos",
    amount_placeholder: "Unesite iznos koji želite priložiti u slobodi duha",
    amount_subtext: "Nema preporučenih minimalnih iznosa niti naknada. Svaki se dar prima s jednakim blagoslovom i liturgijskom zahvalnošću.",
    btn_disabled: "Primanje Donacija Zatvoreno u Beta Verziji — Dostupno u Verziji 1.0",
    countries: {
      ES: "Španjolska",
      US: "Sjedinjene Države / Međunarodno",
      MX: "Meksiko",
      CO: "Kolumbija",
      AR: "Argentina",
      CL: "Čile",
      PE: "Peru",
      BR: "Brazil",
      IT: "Italija",
      FR: "Francuska",
      PL: "Poljska",
      DE: "Njemačka",
      VE: "Venezuela",
      OTHER: "Druga Zemlja (Međunarodno)",
    },
  },
  ht: {
    beta_notice_title: "AVÈTISMAN VÈSYON BETA",
    beta_notice_desc: "LumenPax kounye a nan Vèsyon Beta 3.1. Pandan peryòd tès ak ranfòsman sa a, tout zouti sanktyè a aksesib 100% gratis epi modil donasyon an rete tanporèman fèmen jiskaske premye vèsyon stab nou an (Vèsyon 1.0) fin soti.",
    badge_fraternal: "Soutyen Fratènèl",
    badge_preview: "Aperçu • Vèsyon 1.0",
    title: "Soutyen ak Kontribisyon Volontè",
    description: "Sanktyè sa a gratis epi ouvè pou tout moun. Si w vle ede kenbe l, ou ka fè yon kontribisyon volontè — piti oswa gwo, selon mwayen w jodi a — nan frekans ki pi konvnab pou ou. Chak jès kenbe bèl zèv sa a vivan nan mond lan.",
    no_barriers_title: "San baryè ni privilèj fonksyonèl:",
    no_barriers_text1: "Kontribisyon volontè a pa bay okenn avantaj fonksyonèl anplis (tout moun resevwa menm fonksyon sanktyè a toutbon), men sèlman yon",
    custodian_badge: "Rekonesans Senbolik Gadyen",
    no_barriers_text2: "(ensiy rekonesans sou lotèl ou ak souvni litijik fratènèl).",
    mode_label: "Modalite Kontribisyon an",
    mode_unique: "Kontribisyon Yon Sèl Fwa",
    mode_recurring: "Kontribisyon Peryodik",
    frequency_label: "Frekans Peryodik",
    freq_monthly: "Chak Mwa",
    freq_quarterly: "Chak 3 Mwa",
    freq_semiannual: "Chak 6 Mwa",
    freq_annual: "Chak Ane",
    country_label: "Peyi Kontribisyon (Lajan ak Metòd Peman)",
    amount_label: "Montan Volontè Lib",
    amount_placeholder: "Antre montan ou ta renmen bay la avèk tout libète kè w",
    amount_subtext: "Pa gen okenn montan minimòm rekòmande ni frè. Chak ofrann resevwa ak menm benediksyon ak rekonesans litijik la.",
    btn_disabled: "Resepsyon Donasyon Fèmen nan Vèsyon Beta — Ap Disponib nan Vèsyon 1.0",
    countries: {
      ES: "Espay",
      US: "Etazini / Entènasyonal",
      MX: "Meksik",
      CO: "Kolonbi",
      AR: "Ajantin",
      CL: "Chili",
      PE: "Pewou",
      BR: "Brezil",
      IT: "Itali",
      FR: "Lafrans",
      PL: "Poloy",
      DE: "Almay",
      VE: "Venezyela",
      OTHER: "Lòt Peyi (Entènasyonal)",
    },
  },
};

const COUNTRY_BASE_CONFIG: { code: string; defaultLabel: string; currency: string; symbol: string }[] = [
  { code: "ES", defaultLabel: "España", currency: "EUR", symbol: "€" },
  { code: "US", defaultLabel: "Estados Unidos / Internacional", currency: "USD", symbol: "$" },
  { code: "MX", defaultLabel: "México", currency: "MXN", symbol: "$" },
  { code: "CO", defaultLabel: "Colombia", currency: "COP", symbol: "$" },
  { code: "AR", defaultLabel: "Argentina", currency: "ARS", symbol: "$" },
  { code: "CL", defaultLabel: "Chile", currency: "CLP", symbol: "$" },
  { code: "PE", defaultLabel: "Perú", currency: "PEN", symbol: "S/" },
  { code: "BR", defaultLabel: "Brasil", currency: "BRL", symbol: "R$" },
  { code: "IT", defaultLabel: "Italia", currency: "EUR", symbol: "€" },
  { code: "FR", defaultLabel: "Francia", currency: "EUR", symbol: "€" },
  { code: "PL", defaultLabel: "Polonia", currency: "PLN", symbol: "zł" },
  { code: "DE", defaultLabel: "Alemania", currency: "EUR", symbol: "€" },
  { code: "VE", defaultLabel: "Venezuela", currency: "USD", symbol: "$" },
  { code: "OTHER", defaultLabel: "Otro País (Internacional)", currency: "USD", symbol: "$" },
];

export default function VoluntaryContributionBetaSection({
  country = "ES",
  locale = "es",
}: VoluntaryContributionBetaSectionProps) {
  const t = I18N_VOLUNTARY[locale] || I18N_VOLUNTARY.es;

  const [contributionMode, setContributionMode] = useState<"unique" | "recurring">("unique");
  const [recurringFrequency, setRecurringFrequency] = useState<"mensual" | "trimestral" | "semestral" | "anual">("mensual");

  const initialCountry = COUNTRY_BASE_CONFIG.find(c => c.code.toUpperCase() === country.toUpperCase())?.code || "US";
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(initialCountry);
  const [customAmount, setCustomAmount] = useState<string>("");

  const activeCountry = COUNTRY_BASE_CONFIG.find(c => c.code === selectedCountryCode) || COUNTRY_BASE_CONFIG[1];

  const getCountryLabel = (code: string, fallback: string) => {
    return t.countries[code] || fallback;
  };

  const frequencyButtons: { id: "mensual" | "trimestral" | "semestral" | "anual"; label: string }[] = [
    { id: "mensual", label: t.freq_monthly },
    { id: "trimestral", label: t.freq_quarterly },
    { id: "semestral", label: t.freq_semiannual },
    { id: "anual", label: t.freq_annual },
  ];

  return (
    <div className="space-y-6">
      {/* 1. AVISO PROMINENTE DE VERSIÓN BETA FUNDACIONAL */}
      <div className="p-5 sm:p-6 rounded-2xl border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#FDFBF7] dark:bg-[#18181B] shadow-sm space-y-2.5 transition-colors">
        <div className="flex items-center gap-2.5 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base sm:text-lg">
          <Info size={22} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
          <span className="tracking-wide break-words">{t.beta_notice_title}</span>
        </div>
        <p className="text-sm sm:text-base text-[#111113] dark:text-[#E4E4E7] leading-relaxed font-serif">
          {t.beta_notice_desc}
        </p>
      </div>

      {/* 2. PRESENTACIÓN DEL MODELO DE APORTES VOLUNTARIOS (VISTA PREVIA BETA) */}
      <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/50 dark:border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden space-y-6 transition-colors">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#78530D] dark:via-[#D4AF37] to-transparent opacity-80" />

        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/35 dark:border-[#D4AF37]/35 inline-flex items-center gap-1.5 leading-snug break-words">
            <HeartHandshake size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
            {t.badge_fraternal}
          </span>
          <span className="text-xs sm:text-sm font-mono text-[#3F3F46] dark:text-[#E4E4E7]">
            {t.badge_preview}
          </span>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-3 break-words">
            {t.title}
          </h2>
          <p className="text-base text-[#111113] dark:text-[#E4E4E7] leading-relaxed font-serif">
            {t.description}
          </p>
        </div>

        {/* Aclaración institucional sobre el Reconocimiento Simbólico */}
        <div className="p-4 sm:p-4.5 rounded-xl bg-white/75 dark:bg-[#202024]/75 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-start gap-3">
          <Sparkles size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
          <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
            <strong className="text-[#111113] dark:text-[#F4F4F5] font-semibold">{t.no_barriers_title} </strong>
            {t.no_barriers_text1}{" "}
            <span className="text-[#78530D] dark:text-[#E5C158] font-semibold">{t.custodian_badge}</span>{" "}
            {t.no_barriers_text2}
          </p>
        </div>

        {/* ESTRUCTURA DEL FORMULARIO EN MODO VISTA PREVIA */}
        <div className="p-5 sm:p-6 rounded-xl bg-white/75 dark:bg-[#121214]/75 border border-[#D6CFC2] dark:border-[#27272A] space-y-5">
          {/* A. Selector de Modalidad */}
          <div className="space-y-2">
            <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] block">
              {t.mode_label}
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-black/5 dark:bg-black/30 rounded-xl border border-black/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setContributionMode("unique")}
                className={`py-2.5 px-3 rounded-lg text-sm font-semibold transition-all cursor-pointer text-center ${
                  contributionMode === "unique"
                    ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                    : "text-[#111113] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158]"
                }`}
              >
                {t.mode_unique}
              </button>
              <button
                type="button"
                onClick={() => setContributionMode("recurring")}
                className={`py-2.5 px-3 rounded-lg text-sm font-semibold transition-all cursor-pointer text-center ${
                  contributionMode === "recurring"
                    ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                    : "text-[#111113] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158]"
                }`}
              >
                {t.mode_recurring}
              </button>
            </div>
          </div>

          {/* Sub-selector de Frecuencia Recurrente */}
          {contributionMode === "recurring" && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
              <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] block">
                {t.frequency_label}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {frequencyButtons.map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setRecurringFrequency(btn.id)}
                    className={`py-2 px-2.5 rounded-lg text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all border cursor-pointer text-center ${
                      recurringFrequency === btn.id
                        ? "bg-[#D4AF37]/20 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] font-bold"
                        : "bg-transparent border-black/15 dark:border-white/15 text-[#3F3F46] dark:text-[#E4E4E7] hover:border-black/30 dark:hover:border-white/30"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* B. Selector de País y Moneda de Referencia */}
          <div className="space-y-2">
            <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] flex items-center gap-1.5">
              <Globe2 size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>{t.country_label}</span>
            </label>
            <select
              value={selectedCountryCode}
              onChange={(e) => setSelectedCountryCode(e.target.value)}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1c1f] text-sm text-[#111113] dark:text-[#F4F4F5] font-sans focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] cursor-pointer"
            >
              {COUNTRY_BASE_CONFIG.map((c) => (
                <option key={c.code} value={c.code}>
                  {getCountryLabel(c.code, c.defaultLabel)} ({c.currency} — {c.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* C. Campo numérico de Monto Libre (Vacío, sin cifras sugeridas) */}
          <div className="space-y-2">
            <label className="text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] block">
              {t.amount_label} ({activeCountry.currency})
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                {activeCountry.symbol}
              </span>
              <input
                type="number"
                min="1"
                step="any"
                placeholder={t.amount_placeholder}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1c1f] text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5] placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]"
              />
            </div>
            <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans leading-relaxed">
              {t.amount_subtext}
            </p>
          </div>

          {/* D. Botón de acción bloqueado/deshabilitado en estado Beta */}
          <div className="pt-2">
            <button
              type="button"
              disabled
              className="w-full py-3.5 px-4 rounded-xl border border-[#78530D]/50 dark:border-[#D4AF37]/50 bg-[#EAE4D7] dark:bg-[#27272A] text-[#3F3F46] dark:text-[#E4E4E7] text-sm font-serif font-bold uppercase tracking-wider cursor-not-allowed opacity-90 shadow-sm inline-flex items-center justify-center gap-2 text-center"
            >
              <ShieldCheck size={16} className="text-[#3F3F46] dark:text-[#E4E4E7] shrink-0" />
              <span>{t.btn_disabled}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
