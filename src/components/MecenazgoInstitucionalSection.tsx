"use client";

import React, { useState, useEffect } from "react";
import { Handshake, Mail, Check, Copy, Building2, GraduationCap, Church, Users, HeartHandshake } from "lucide-react";
import { getPublicSponsorshipInstitutionsAction, type InstitutionalCrmRecord } from "@/app/[locale]/admin/actions";

interface MecenazgoInstitucionalSectionProps {
  locale?: string;
}

interface I18nMecenazgoText {
  badge: string;
  tagline: string;
  title: string;
  description: string;
  select_label: string;
  showcase_count: (count: number) => string;
  option_general: string;
  detail_purpose: string;
  detail_country: string;
  detail_lang: string;
  detail_contact: string;
  modality_label: string;
  btn_sponsor_specific: (name: string) => string;
  btn_sponsor_general: string;
  btn_copy: string;
  btn_copied: string;
  footer_notice: string;
  institution_types: {
    seminary: string;
    university: string;
    school: string;
    diocese: string;
    movement: string;
    default: string;
  };
  categories: {
    seminario: { label: string; description: string };
    colegio: { label: string; description: string };
    pastoral: { label: string; description: string };
    inscribir: { label: string; description: string };
  };
  email: {
    subject_specific: (name: string, country: string) => string;
    subject_general: (category: string) => string;
    body_specific: (params: { institution: string; type: string; country: string; flag: string; lang: string; notes?: string }) => string;
    body_general: (params: { category: string; lang: string }) => string;
  };
}

const I18N_MECENAZGO: Record<string, I18nMecenazgoText> = {
  es: {
    badge: "Alianzas Eclesiales y Formativas",
    tagline: "Seminarios • Colegios • Pastorales",
    title: "Mecenazgo y Apadrinamiento de Instituciones Católicas",
    description: "El Mecenazgo es una vía directa mediante la cual bienhechores, familias, empresas o fundaciones pueden apadrinar la presencia e implementación formativa de LumenPax en Seminarios, Universidades Católicas, Colegios, Parroquias y Movimientos Juveniles.",
    select_label: "Elegir Institución a Apadrinar (Vitrina Oficial)",
    showcase_count: (n) => `${n} instituciones postuladas en vitrina`,
    option_general: "✦ Modalidad General (Elegir por tipo de obra o postular nueva institución)",
    detail_purpose: "Propósito pastoral:",
    detail_country: "País:",
    detail_lang: "Idioma oficial:",
    detail_contact: "Contacto:",
    modality_label: "Modalidad de Apadrinamiento o Inscripción",
    btn_sponsor_specific: (name) => `Apadrinar a ${name}`,
    btn_sponsor_general: "Solicitar Información o Postular Mecenazgo",
    btn_copy: "Copiar Correo de Solicitud",
    btn_copied: "Solicitud Copiada",
    footer_notice: "Atención directa con nuestro equipo eclesial a través de alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Seminario Mayor / Menor",
      university: "Universidad Católica",
      school: "Colegio / Escuela Católica",
      diocese: "Diócesis / Parroquia",
      movement: "Movimiento Apostólico",
      default: "Institución Católica",
    },
    categories: {
      seminario: {
        label: "Apadrinar un Seminario (Formación de futuros sacerdotes)",
        description: "Apoya la formación espiritual, teológica y humana de futuros sacerdotes en seminarios diocesanos y religiosos mediante el acceso universal y formativo de LumenPax.",
      },
      colegio: {
        label: "Apadrinar un Colegio o Escuela Católica",
        description: "Dota a estudiantes, docentes y familias de una escuela católica de un santuario formativo diario para cultivar la oración, la catequesis y la devoción eucarística y mariana.",
      },
      pastoral: {
        label: "Apadrinar una Pastoral Universitaria o Grupo Juvenil",
        description: "Fortalece la misión evangelizadora de jóvenes universitarios, grupos juveniles y movimientos de apostolado con herramientas litúrgicas contemporáneas y comunitarias.",
      },
      inscribir: {
        label: "Inscribir a nuestra Institución para recibir u organizar Mecenazgo",
        description: "Postula a tu seminario, parroquia, colegio o diócesis para recibir patrocinio fraterno o para coordinar una alianza pastoral directa con la obra de LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Solicitud de Apadrinamiento — ${n} (${c})`,
      subject_general: (cat) => `Solicitud de Mecenazgo Institucional — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Paz y bien, equipo de Alianzas y Mecenazgo LumenPax:\n\nDeseo postularme como bienhechor / mecenas para apadrinar la siguiente institución católica:\n\n• Institución: ${institution}\n• Tipo: ${type}\n• País: ${country} ${flag}\n• Idioma de correspondencia: ${lang}\n${notes ? `• Propósito pastoral: ${notes}\n` : ""}Quedo a la espera de las vías de formalización y asignación fraterna para activar este patrocinio en su comunidad.`,
      body_general: ({ category, lang }) =>
        `Paz y bien, equipo de Alianzas LumenPax:\n\nDeseo solicitar información y postular mecenazgo institucional para la obra de LumenPax.\n\n• Modalidad de interés: ${category}\n• Idioma de correspondencia: ${lang}\n\nQuedo a la espera de los lineamientos formativos y las vías de implementación fraterna.`,
    },
  },
  en: {
    badge: "Ecclesial & Formative Alliances",
    tagline: "Seminaries • Schools • Ministries",
    title: "Patronage & Sponsorship of Catholic Institutions",
    description: "Institutional Patronage is a direct pathway through which benefactors, families, organizations, or foundations sponsor LumenPax's spiritual and educational presence across Seminaries, Catholic Universities, Schools, Parishes, and Youth Ministries.",
    select_label: "Choose Institution to Sponsor (Official Showcase)",
    showcase_count: (n) => `${n} institutions listed in showcase`,
    option_general: "✦ General Sponsorship (Select by ministry type or apply for a new institution)",
    detail_purpose: "Pastoral purpose:",
    detail_country: "Country:",
    detail_lang: "Official language:",
    detail_contact: "Contact:",
    modality_label: "Sponsorship or Registration Modality",
    btn_sponsor_specific: (name) => `Sponsor ${name}`,
    btn_sponsor_general: "Request Information or Apply for Patronage",
    btn_copy: "Copy Request Email",
    btn_copied: "Request Copied",
    footer_notice: "Direct ecclesial coordination with our team at alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Major / Minor Seminary",
      university: "Catholic University",
      school: "Catholic School / College",
      diocese: "Diocese / Parish",
      movement: "Apostolic Movement",
      default: "Catholic Institution",
    },
    categories: {
      seminario: {
        label: "Sponsor a Seminary (Formation of future priests)",
        description: "Support the spiritual, theological, and human formation of future priests in diocesan and religious seminaries through universal and formative access to LumenPax.",
      },
      colegio: {
        label: "Sponsor a Catholic School or College",
        description: "Equip students, teachers, and families with a daily formative sanctuary to cultivate prayer, catechesis, and Eucharistic and Marian devotion.",
      },
      pastoral: {
        label: "Sponsor a University Ministry or Youth Group",
        description: "Strengthen the evangelizing mission of college students, youth groups, and apostolic movements with contemporary communal liturgical tools.",
      },
      inscribir: {
        label: "Register our Institution to Receive or Organize Patronage",
        description: "Enroll your seminary, parish, school, or diocese to receive fraternal patronage or establish a direct pastoral partnership with LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Sponsorship Application — ${n} (${c})`,
      subject_general: (cat) => `Institutional Patronage Inquiry — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Peace and all good, LumenPax Alliances & Patronage Team:\n\nI wish to apply as a benefactor/patron to sponsor the following Catholic institution:\n\n• Institution: ${institution}\n• Type: ${type}\n• Country: ${country} ${flag}\n• Language of correspondence: ${lang}\n${notes ? `• Pastoral purpose: ${notes}\n` : ""}I look forward to the formalization steps and fraternal allocation to activate this sponsorship in their community.`,
      body_general: ({ category, lang }) =>
        `Peace and all good, LumenPax Alliances Team:\n\nI wish to request information and apply for institutional patronage with LumenPax.\n\n• Area of interest: ${category}\n• Language of correspondence: ${lang}\n\nI look forward to receiving the formative guidelines and fraternal implementation steps.`,
    },
  },
  pt: {
    badge: "Alianças Eclesiais e Formativas",
    tagline: "Seminários • Colégios • Pastorais",
    title: "Mecenato e Apadrinhamento de Instituições Católicas",
    description: "O Mecenato é uma via direta pela qual benfeitores, famílias, empresas ou fundações podem apadrinhar a presença e implementação formativa do LumenPax em Seminários, Universidades Católicas, Colégios, Paróquias e Movimentos Juvenis.",
    select_label: "Escolher Instituição a Apadrinhar (Vitrine Oficial)",
    showcase_count: (n) => `${n} instituições inscritas na vitrine`,
    option_general: "✦ Modalidade Geral (Escolher por tipo de obra ou inscrever nova instituição)",
    detail_purpose: "Propósito pastoral:",
    detail_country: "País:",
    detail_lang: "Idioma oficial:",
    detail_contact: "Contato:",
    modality_label: "Modalidade de Apadrinhamento ou Inscrição",
    btn_sponsor_specific: (name) => `Apadrinhar ${name}`,
    btn_sponsor_general: "Solicitar Informações ou Inscrever Mecenato",
    btn_copy: "Copiar E-mail de Solicitação",
    btn_copied: "Solicitação Copiada",
    footer_notice: "Atendimento direto com nossa equipe eclesial em alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Seminário Maior / Menor",
      university: "Universidade Católica",
      school: "Colégio / Escola Católica",
      diocese: "Diocese / Paróquia",
      movement: "Movimento Apostólico",
      default: "Instituição Católica",
    },
    categories: {
      seminario: {
        label: "Apadrinhar um Seminário (Formação de futuros sacerdotes)",
        description: "Apoie a formação espiritual, teológica e humana de futuros sacerdotes em seminários diocesanos e religiosos mediante o acesso universal do LumenPax.",
      },
      colegio: {
        label: "Apadrinhar um Colégio ou Escola Católica",
        description: "Proporcione a alunos, professores e famílias de uma escola católica um santuário formativo diário para cultivar a oração e a devoção eucarística e mariana.",
      },
      pastoral: {
        label: "Apadrinhar uma Pastoral Universitária ou Grupo Juvenil",
        description: "Fortaleça a missão evangelizadora de jovens universitários e grupos juvenis com ferramentas litúrgicas contemporâneas e comunitárias.",
      },
      inscribir: {
        label: "Inscrever nossa Instituição para receber Mecenato",
        description: "Cadastre seu seminário, paróquia, colégio ou diocese para receber patrocínio fraterno ou coordenar uma aliança pastoral com o LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Pedido de Apadrinhamento — ${n} (${c})`,
      subject_general: (cat) => `Solicitação de Mecenato Institucional — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Paz e bem, equipe de Alianças e Mecenato LumenPax:\n\nDesejo postular-me como benfeitor/mecenas para apadrinhar a seguinte instituição católica:\n\n• Instituição: ${institution}\n• Tipo: ${type}\n• País: ${country} ${flag}\n• Idioma de correspondência: ${lang}\n${notes ? `• Propósito pastoral: ${notes}\n` : ""}Aguardo as orientações de formalização e destinação fraterna para ativar este patrocínio.`,
      body_general: ({ category, lang }) =>
        `Paz e bem, equipe de Alianças LumenPax:\n\nDesejo solicitar informações e propor mecenato institucional para a obra do LumenPax.\n\n• Modalidade de interesse: ${category}\n• Idioma de correspondência: ${lang}\n\nAguardo as diretrizes formativas e passos fraternos de implementação.`,
    },
  },
  it: {
    badge: "Alleanze Ecclesiali e Formative",
    tagline: "Seminari • Scuole • Pastorali",
    title: "Mecenatismo e Adozione di Istituzioni Cattoliche",
    description: "Il Mecenatismo è una via diretta attraverso la quale benefattori, famiglie, aziende o fondazioni possono sostenere la presenza e l'opera formativa di LumenPax in Seminari, Università Cattoliche, Scuole, Parrocchie e Movimenti Giovanili.",
    select_label: "Scegli l'Istituzione da Adottare (Vetrina Ufficiale)",
    showcase_count: (n) => `${n} istituzioni candidate in vetrina`,
    option_general: "✦ Modalità Generale (Scegli per tipologia o proponi una nuova istituzione)",
    detail_purpose: "Scopo pastorale:",
    detail_country: "Paese:",
    detail_lang: "Lingua ufficiale:",
    detail_contact: "Contatto:",
    modality_label: "Modalità di Adozione o Iscrizione",
    btn_sponsor_specific: (name) => `Adotta ${name}`,
    btn_sponsor_general: "Richiedi Informazioni o Proponi Mecenatismo",
    btn_copy: "Copia Email di Richiesta",
    btn_copied: "Richiesta Copiata",
    footer_notice: "Assistenza diretta con la nostra segreteria ecclesiale all'indirizzo alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Seminario Maggiore / Minore",
      university: "Università Cattolica",
      school: "Collegio / Scuola Cattolica",
      diocese: "Diocesi / Parrocchia",
      movement: "Movimento Apostolico",
      default: "Istituzione Cattolica",
    },
    categories: {
      seminario: {
        label: "Adotta un Seminario (Formazione dei futuri sacerdoti)",
        description: "Sostieni la formazione spirituale, teologica e umana dei futuri sacerdoti nei seminari diocesani e religiosi mediante l'accesso formativo a LumenPax.",
      },
      colegio: {
        label: "Adotta una Scuola Cattolica",
        description: "Dota studenti, docenti e famiglie di un santuario formativo quotidiano per coltivare la preghiera, la catechesi e la devozione eucaristica e mariana.",
      },
      pastoral: {
        label: "Adotta una Pastorale Universitaria o Gruppo Giovanile",
        description: "Rafforza la missione evangelizzatrice di studenti universitari e gruppi giovanili con strumenti liturgici moderni e comunitari.",
      },
      inscribir: {
        label: "Iscrivi la nostra Istituzione per ricevere Mecenatismo",
        description: "Candida il tuo seminario, parrocchia o scuola per ricevere sostegno fraterno o per avviare una collaborazione pastorale con LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Richiesta di Adozione Spirituale — ${n} (${c})`,
      subject_general: (cat) => `Richiesta di Mecenatismo Istituzionale — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Pace e bene, team di Alleanze e Mecenatismo LumenPax:\n\nDesidero candidarmi come benefattore per adottare la seguente istituzione cattolica:\n\n• Istituzione: ${institution}\n• Tipo: ${type}\n• Paese: ${country} ${flag}\n• Lingua di corrispondenza: ${lang}\n${notes ? `• Scopo pastorale: ${notes}\n` : ""}Resto in attesa dei dettagli per l'attivazione fraterna di questo patrocinio.`,
      body_general: ({ category, lang }) =>
        `Pace e bene, team di Alleanze LumenPax:\n\nDesidero richiedere informazioni sul mecenatismo istituzionale per l'opera di LumenPax.\n\n• Ambito di interesse: ${category}\n• Lingua di corrispondenza: ${lang}\n\nResto in attesa delle linee guida formative.`,
    },
  },
  fr: {
    badge: "Alliances Ecclésiales et Formatives",
    tagline: "Séminaires • Écoles • Pastorales",
    title: "Mécénat et Parrainage d'Institutions Catholiques",
    description: "Le Mécénat est une voie directe par laquelle bienfaiteurs, familles, entreprises ou fondations peuvent parrainer le déploiement spirituel et pédagogique de LumenPax dans les Séminaires, Universités catholiques, Écoles, Paroisses et Mouvements de jeunesse.",
    select_label: "Choisir l'Institution à Parrainer (Vitrine Officielle)",
    showcase_count: (n) => `${n} institutions présentées en vitrine`,
    option_general: "✦ Modalité Générale (Choisir par catégorie d'œuvre ou inscrire une institution)",
    detail_purpose: "Objectif pastoral :",
    detail_country: "Pays :",
    detail_lang: "Langue officielle :",
    detail_contact: "Contact :",
    modality_label: "Modalité de Parrainage ou d'Inscription",
    btn_sponsor_specific: (name) => `Parrainer ${name}`,
    btn_sponsor_general: "Demander des Renseignements ou Déposer une Candidature",
    btn_copy: "Copier le Courriel de Demande",
    btn_copied: "Demande Copiée",
    footer_notice: "Contact direct avec notre secrétariat ecclésial à alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Grand / Petit Séminaire",
      university: "Université Catholique",
      school: "Collège / École Catholique",
      diocese: "Diocèse / Paroisse",
      movement: "Mouvement Apostolique",
      default: "Institution Catholique",
    },
    categories: {
      seminario: {
        label: "Parrainer un Séminaire (Formation des futurs prêtres)",
        description: "Soutenez la formation spirituelle, théologique et humaine des futurs prêtres dans les séminaires diocésains et religieux grâce aux outils formateurs de LumenPax.",
      },
      colegio: {
        label: "Parrainer un Établissement Scolaire Catholique",
        description: "Offrez aux élèves, enseignants et familles un sanctuaire quotidien de formation pour nourrir la prière et la dévotion eucharistique et mariale.",
      },
      pastoral: {
        label: "Parrainer une Aumônerie Universitaire ou un Groupe de Jeunes",
        description: "Renforcez la mission d'évangélisation auprès des jeunes étudiants et mouvements apostoliques avec des supports liturgiques contemporains.",
      },
      inscribir: {
        label: "Inscrire notre Institution pour recevoir un Parrainage",
        description: "Proposez votre séminaire, paroisse ou école pour bénéficier d'un parrainage fraternel ou établir une alliance avec LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Demande de Parrainage — ${n} (${c})`,
      subject_general: (cat) => `Demande de Mécénat Institutionnel — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Paix et bien, équipe Partenariats et Mécénat LumenPax :\n\nJe souhaite me proposer comme bienfaiteur/mécène pour parrainer l'institution catholique suivante :\n\n• Institution : ${institution}\n• Type : ${type}\n• Pays : ${country} ${flag}\n• Langue de correspondance : ${lang}\n${notes ? `• Objectif pastoral : ${notes}\n` : ""}Je reste à votre disposition pour les démarches fraternelles d'attribution.`,
      body_general: ({ category, lang }) =>
        `Paix et bien, équipe Partenariats LumenPax :\n\nJe souhaite solliciter des informations sur le mécénat institutionnel avec LumenPax.\n\n• Domaine d'intérêt : ${category}\n• Langue de correspondance : ${lang}\n\nJ'attends avec intérêt vos directives pastorales.`,
    },
  },
  pl: {
    badge: "Przymierza Kościelne i Formacyjne",
    tagline: "Seminaria • Szkoły • Duszpasterstwa",
    title: "Mecenat i Patronat nad Instytucjami Katolickimi",
    description: "Mecenat to bezpośrednia droga, dzięki której darczyńcy, rodziny, firmy lub fundacje mogą wspierać obecność i formację duchową LumenPax w Seminariach Duchownych, Uniwersytetach Katolickich, Szkołach, Parafiach i Ruchach Młodzieżowych.",
    select_label: "Wybierz Instytucję do Objęcia Patronatem (Oficjalna Prezentacja)",
    showcase_count: (n) => `${n} instytucji zgłoszonych w wykazie`,
    option_general: "✦ Tryb Ogólny (Wybierz według typu posługi lub zgłoś nową instytucję)",
    detail_purpose: "Cel duszpasterski:",
    detail_country: "Kraj:",
    detail_lang: "Język urzędowy:",
    detail_contact: "Kontakt:",
    modality_label: "Forma Patronatu lub Zgłoszenia",
    btn_sponsor_specific: (name) => `Obejmij patronatem ${name}`,
    btn_sponsor_general: "Zapytaj o Informacje lub Zgłoś Mecenat",
    btn_copy: "Kopiuj Treść Wiadomości",
    btn_copied: "Zgłoszenie Skopiowane",
    footer_notice: "Bezpośredni kontakt z naszym zespołem kościelnym pod adresem alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Wyższe / Niższe Seminarium Duchowne",
      university: "Uniwersytet Katolicki",
      school: "Szkoła Katolicka / Kolegium",
      diocese: "Diecezja / Parafia",
      movement: "Ruch Apostolski",
      default: "Instytucja Katolicka",
    },
    categories: {
      seminario: {
        label: "Patronat nad Seminarium (Formacja przyszłych kapłanów)",
        description: "Wspieraj formację duchową, teologiczną i ludzką przyszłych kapłanów w seminariach diecezjalnych i zakonnych poprzez powszechny dostęp do LumenPax.",
      },
      colegio: {
        label: "Patronat nad Szkołą Katolicką",
        description: "Zapewnij uczniom, nauczycielom i rodzinom codzienne sanktuarium formacji modlitewnej oraz nabożeństwa eucharystycznego i maryjnego.",
      },
      pastoral: {
        label: "Patronat nad Duszpasterstwem Akademickim lub Młodzieżowym",
        description: "Wzmacniaj ewangelizację młodzieży akademickiej i ruchów apostolskich dzięki nowoczesnym narzędziom liturgicznym.",
      },
      inscribir: {
        label: "Zgłoś naszą Instytucję do Objęcia Mecenatem",
        description: "Zgłoś seminarium, parafię lub szkołę, aby otrzymać braterskie wsparcie lub nawiązać partnerstwo z LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Zgłoszenie Patronatu — ${n} (${c})`,
      subject_general: (cat) => `Zapytanie o Mecenat Instytucjonalny — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Pokój i dobro, Zespole Partnerstw i Mecenatu LumenPax:\n\nPragnę zgłosić się jako dobroczyńca/mecenas, aby objąć patronatem następującą instytucję katolicką:\n\n• Instytucja: ${institution}\n• Typ: ${type}\n• Kraj: ${country} ${flag}\n• Język korespondencji: ${lang}\n${notes ? `• Cel duszpasterski: ${notes}\n` : ""}Oczekuję na informacje formalne i braterskie przekazanie wsparcia.`,
      body_general: ({ category, lang }) =>
        `Pokój i dobro, Zespole Partnerstw LumenPax:\n\nPragnę poprosić o informacje dotyczące mecenatu instytucjonalnego dla dzieła LumenPax.\n\n• Obszar zainteresowania: ${category}\n• Język korespondencji: ${lang}\n\nOczekuję na wytyczne formacyjne.`,
    },
  },
  de: {
    badge: "Kirchliche & Formative Allianzen",
    tagline: "Priesterseminare • Schulen • Pastorale",
    title: "Mäzenatentum & Patenschaft für Katholische Institutionen",
    description: "Das Mäzenatentum ist ein direkter Weg, über den Wohltäter, Familien, Unternehmen oder Stiftungen die spirituelle und bildende Präsenz von LumenPax in Priesterseminaren, Katholischen Universitäten, Schulen, Pfarreien und Jugendbewegungen unterstützen können.",
    select_label: "Institution für Patenschaft Auswählen (Offizielle Übersicht)",
    showcase_count: (n) => `${n} Institutionen in der Übersicht`,
    option_general: "✦ Allgemeine Patenschaft (Nach Arbeitsbereich auswählen oder neue Institution vorschlagen)",
    detail_purpose: "Pastoraler Zweck:",
    detail_country: "Land:",
    detail_lang: "Offizielle Sprache:",
    detail_contact: "Kontakt:",
    modality_label: "Art der Patenschaft oder Registrierung",
    btn_sponsor_specific: (name) => `Patenschaft für ${name} übernehmen`,
    btn_sponsor_general: "Informationen Anfordern oder Mäzenatentum Beantragen",
    btn_copy: "Anfrage-E-Mail Kopieren",
    btn_copied: "Anfrage Kopiert",
    footer_notice: "Direkter Kontakt zu unserem kirchlichen Team unter alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Priesterseminar (Großes / Kleines)",
      university: "Katholische Universität",
      school: "Katholische Schule / Gymnasium",
      diocese: "Diözese / Pfarrei",
      movement: "Apostolische Bewegung",
      default: "Katholische Institution",
    },
    categories: {
      seminario: {
        label: "Patenschaft für ein Priesterseminar (Ausbildung künftiger Priester)",
        description: "Unterstützen Sie die geistliche, theologische und menschliche Formung angehender Priester in Diözesan- und Ordensseminaren durch LumenPax.",
      },
      colegio: {
        label: "Patenschaft für eine Katholische Schule",
        description: "Bieten Sie Schülern, Lehrern und Familien ein tägliches geistliches Heiligtum zur Vertiefung von Gebet und Glaubensleben.",
      },
      pastoral: {
        label: "Patenschaft für Hochschulseelsorge oder Jugendgruppe",
        description: "Stärken Sie den missionarischen Auftrag von Studierenden und Jugendbewegungen durch zeitgemäße liturgische Werkzeuge.",
      },
      inscribir: {
        label: "Eigene Institution für Mäzenatentum Anmelden",
        description: "Melden Sie Ihr Seminar, Ihre Pfarrei oder Schule an, um brüderliche Förderung zu erhalten oder eine Partnerschaft aufzubauen.",
      },
    },
    email: {
      subject_specific: (n, c) => `Patenschaftsanfrage — ${n} (${c})`,
      subject_general: (cat) => `Anfrage zu Kirchlichem Mäzenatentum — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Friede und Heil, Team für Allianzen und Mäzenatentum bei LumenPax:\n\nIch möchte mich als Förderer/Mäzen für die folgende katholische Institution bewerben:\n\n• Institution: ${institution}\n• Typ: ${type}\n• Land: ${country} ${flag}\n• Korrespondenzsprache: ${lang}\n${notes ? `• Pastoraler Zweck: ${notes}\n` : ""}Ich freue mich auf die weiteren formalen Schritte.`,
      body_general: ({ category, lang }) =>
        `Friede und Heil, LumenPax Allianzen-Team:\n\nIch bitte um Informationen zum institutionellen Mäzenatentum für das Werk von LumenPax.\n\n• Interessengebiet: ${category}\n• Korrespondenzsprache: ${lang}\n\nIch freue mich auf die Richtlinien zur Umsetzung.`,
    },
  },
  tl: {
    badge: "Simbahang Ugnayan at Paghuhubog",
    tagline: "Mga Seminaryo • Paaralan • Pastoral",
    title: "Pagtangkilik at Pag-ampon sa mga Institusyong Katoliko",
    description: "Ang Pagtangkilik ay isang direktang paraan kung saan ang mga tagapagpala, pamilya, kumpanya o pundasyon ay maaaring umampon sa espirituwal at formative na presensya ng LumenPax sa mga Seminaryo, Pamantasang Katoliko, Paaralan, Parokya, at Samahang Pangkabataan.",
    select_label: "Pumili ng Institusyong Aampunin (Opisyal na Talaan)",
    showcase_count: (n) => `${n} mga institusyong nakatala`,
    option_general: "✦ Pangkalahatang Paraan (Pumili ayon sa uri ng apostolado o magpatala ng bago)",
    detail_purpose: "Layuning pastoral:",
    detail_country: "Bansa:",
    detail_lang: "Opisyal na wika:",
    detail_contact: "Ugnayan:",
    modality_label: "Paraan ng Pag-ampon o Pagpapatala",
    btn_sponsor_specific: (name) => `Amponin ang ${name}`,
    btn_sponsor_general: "Humingi ng Impormasyon o Mag-alok ng Pagtangkilik",
    btn_copy: "Kopyahin ang Liham ng Kahilingan",
    btn_copied: "Nakopya ang Kahilingan",
    footer_notice: "Direktang ugnayan sa aming pangkat pansimbahan sa alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Mataas / Mababang Seminaryo",
      university: "Pamantasang Katoliko",
      school: "Paaralang Katoliko",
      diocese: "Diyosesis / Parokya",
      movement: "Kilusang Apostoliko",
      default: "Institusyong Katoliko",
    },
    categories: {
      seminario: {
        label: "Amponin ang isang Seminaryo (Paghuhubog ng mga paring hinaharap)",
        description: "Suportahan ang espirituwal at teolohikong paghubog ng mga seminarista sa pamamagitan ng LumenPax.",
      },
      colegio: {
        label: "Amponin ang isang Katolikong Paaralan",
        description: "Magkaloob sa mga mag-aaral at guro ng pang-araw-araw na santuwaryo ng panalangin at debosyon.",
      },
      pastoral: {
        label: "Amponin ang Pastoral sa Pamantasan o Samahang Kabataan",
        description: "Palakasin ang ebanghelisasyon ng kabataan sa tulong ng mga makabagong kagamitang liturhiko.",
      },
      inscribir: {
        label: "Ipatala ang aming Institusyon para sa Pagtangkilik",
        description: "Ipatala ang iyong seminaryo, parokya, o paaralan upang tumanggap ng kapatirang tulong mula sa LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Kahilingan sa Pag-ampon — ${n} (${c})`,
      subject_general: (cat) => `Kahilingan sa Pagtangkilik Pansimbahan — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Kapayapaan at kabutihan, Pangkat ng Ugnayan ng LumenPax:\n\nNais kong mag-alok bilang tagapagpala upang amponin ang sumusunod na institusyong Katoliko:\n\n• Institusyon: ${institution}\n• Uri: ${type}\n• Bansa: ${country} ${flag}\n• Wika ng komunikasyon: ${lang}\n${notes ? `• Layuning pastoral: ${notes}\n` : ""}Hinihintay ko po ang mga hakbang upang maisakatuparan ito.`,
      body_general: ({ category, lang }) =>
        `Kapayapaan at kabutihan, Pangkat ng LumenPax:\n\nNais ko pong humingi ng impormasyon ukol sa pagtangkilik sa LumenPax.\n\n• Bahaging nais tulungan: ${category}\n• Wika ng komunikasyon: ${lang}\n\nMaraming salamat po.`,
    },
  },
  ko: {
    badge: "교회 및 양성 협력 연대",
    tagline: "신학교 • 학교 • 사목회",
    title: "가톨릭 기관 후원 및 결연 지원",
    description: "기관 후원은 은인, 가정, 기업 또는 재단이 신학교, 가톨릭 대학교, 학교, 본당 및 청년 사목 단체에 LumenPax의 영성 및 교육 도구를 지원하고 결연을 맺을 수 있는 직접적인 통로입니다.",
    select_label: "결연 후원 대상 기관 선택 (공식 쇼케이스)",
    showcase_count: (n) => `${n}개 등록 기관 안내 중`,
    option_general: "✦ 일반 후원 방식 (사목 분야별 선택 또는 신규 기관 등록 신청)",
    detail_purpose: "사목 목적:",
    detail_country: "국가:",
    detail_lang: "공용어:",
    detail_contact: "연락처:",
    modality_label: "후원 또는 등록 방식",
    btn_sponsor_specific: (name) => `${name} 후원 결연 신청`,
    btn_sponsor_general: "정보 요청 및 기관 후원 신청",
    btn_copy: "신청 이메일 복사",
    btn_copied: "신청 내용 복사됨",
    footer_notice: "alianzas@lumenpax.org을 통해 교회 전담팀과 직접 소통하실 수 있습니다.",
    institution_types: {
      seminary: "대신학교 / 소신학교",
      university: "가톨릭 대학교",
      school: "가톨릭 초·중·고교",
      diocese: "교구 / 본당",
      movement: "사도직 운동 단체",
      default: "가톨릭 기관",
    },
    categories: {
      seminario: {
        label: "신학교 후원 결연 (미래 사제 양성)",
        description: "LumenPax의 보편적 영성 도구를 통해 교구 및 수도회 신학교 예비 사제들의 영적, 학문적 성장을 지원합니다.",
      },
      colegio: {
        label: "가톨릭 학교 결연 지원",
        description: "가톨릭 학교 학생, 교직원, 학부모에게 성체와 성모 신심을 기르는 일일 기도 성소를 제공합니다.",
      },
      pastoral: {
        label: "대학 사목회 및 청년 단체 지원",
        description: "현대적인 공동체 전례 도구로 가톨릭 대학생과 청년 사도직의 복음화 사명을 든든히 뒷받침합니다.",
      },
      inscribir: {
        label: "후원을 받기 위한 본 기관 등록 신청",
        description: "형제적 후원을 받거나 LumenPax와 직접 사목 협력을 맺고자 하는 신학교, 본당, 학교를 등록합니다.",
      },
    },
    email: {
      subject_specific: (n, c) => `결연 후원 신청 — ${n} (${c})`,
      subject_general: (cat) => `기관 후원 문의 — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `평화와 선, LumenPax 교회 협력 및 후원팀 귀하:\n\n다음 가톨릭 기관을 후원 결연하기를 희망합니다:\n\n• 기관명: ${institution}\n• 유형: ${type}\n• 국가: ${country} ${flag}\n• 서신 교환 언어: ${lang}\n${notes ? `• 사목 목적: ${notes}\n` : ""}형제적 후원 결연 절차 안내를 기다립니다.`,
      body_general: ({ category, lang }) =>
        `평화와 선, LumenPax 협력팀 귀하:\n\nLumenPax 사목 지원 및 기관 후원 관련 안내를 요청합니다.\n\n• 관심 분야: ${category}\n• 서신 교환 언어: ${lang}\n\n감사합니다.`,
    },
  },
  vi: {
    badge: "Liên minh Giáo hội & Đào tạo",
    tagline: "Chủng viện • Trường học • Mục vụ",
    title: "Bảo trợ & Đỡ đầu các Tổ chức Công giáo",
    description: "Bảo trợ là con đường trực tiếp để quý ân nhân, gia đình, doanh nghiệp hoặc các quỹ có thể đỡ đầu cho sự hiện diện và đào tạo tâm linh của LumenPax tại các Chủng viện, Đại học Công giáo, Trường học, Giáo xứ và Phong trào Giới trẻ.",
    select_label: "Chọn Tổ chức để Đỡ đầu (Danh mục Chính thức)",
    showcase_count: (n) => `${n} tổ chức đang chờ bảo trợ`,
    option_general: "✦ Phương thức Chung (Chọn theo loại sứ vụ hoặc đăng ký tổ chức mới)",
    detail_purpose: "Mục đích mục vụ:",
    detail_country: "Quốc gia:",
    detail_lang: "Ngôn ngữ chính thức:",
    detail_contact: "Liên hệ:",
    modality_label: "Hình thức Đỡ đầu hoặc Đăng ký",
    btn_sponsor_specific: (name) => `Đỡ đầu cho ${name}`,
    btn_sponsor_general: "Yêu cầu Thông tin hoặc Đăng ký Bảo trợ",
    btn_copy: "Sao chép Thư Yêu cầu",
    btn_copied: "Đã sao chép Thư",
    footer_notice: "Liên hệ trực tiếp với ban mục vụ giáo hội tại alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Đại / Tiểu Chủng viện",
      university: "Đại học Công giáo",
      school: "Trường Công giáo",
      diocese: "Giáo phận / Giáo xứ",
      movement: "Phong trào Tông đồ",
      default: "Tổ chức Công giáo",
    },
    categories: {
      seminario: {
        label: "Đỡ đầu Chủng viện (Đào tạo linh mục tương lai)",
        description: "Hỗ trợ đào tạo thiêng liêng, thần học và nhân bản cho các chủng sinh qua công cụ của LumenPax.",
      },
      colegio: {
        label: "Đỡ đầu Trường học Công giáo",
        description: "Cung cấp cho học sinh, giáo viên và phụ huynh thánh đường cầu nguyện hằng ngày và bồi dưỡng đức tin.",
      },
      pastoral: {
        label: "Đỡ đầu Mục vụ Sinh viên hoặc Giới trẻ",
        description: "Củng cố sứ vụ loan báo Tin Mừng của sinh viên và giới trẻ với các công cụ phụng vụ cộng đoàn.",
      },
      inscribir: {
        label: "Đăng ký Tổ chức để Nhận Bảo trợ",
        description: "Đăng ký chủng viện, giáo xứ hoặc trường học để nhận bảo trợ huynh đệ từ LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Đơn Đăng ký Đỡ đầu — ${n} (${c})`,
      subject_general: (cat) => `Yêu cầu Bảo trợ Tổ chức — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Bình an và Thiện hảo, Kính gửi Ban Bảo trợ LumenPax:\n\nTôi muốn đăng ký làm ân nhân đỡ đầu cho tổ chức Công giáo sau:\n\n• Tổ chức: ${institution}\n• Loại hình: ${type}\n• Quốc gia: ${country} ${flag}\n• Ngôn ngữ thư từ: ${lang}\n${notes ? `• Mục đích mục vụ: ${notes}\n` : ""}Tôi rất mong nhận được các hướng dẫn tiếp theo.`,
      body_general: ({ category, lang }) =>
        `Bình an và Thiện hảo, Kính gửi Ban Liên minh LumenPax:\n\nTôi muốn xin thông tin về việc bảo trợ tổ chức cho LumenPax.\n\n• Lĩnh vực quan tâm: ${category}\n• Ngôn ngữ thư từ: ${lang}\n\nXin chân thành cảm ơn.`,
    },
  },
  ml: {
    badge: "സഭാപരവും പരിശീലനപരവുമായ സഖ്യങ്ങൾ",
    tagline: "സെമിനാരികൾ • സ്കൂളുകൾ • പാസ്റ്ററൽ",
    title: "കത്തോലിക്കാ സ്ഥാപനങ്ങളുടെ രക്ഷാകർതൃത്വവും സ്പോൺസർഷിപ്പും",
    description: "സെമിനാരികൾ, കത്തോലിക്കാ സർവ്വകലാശാലകൾ, സ്കൂളുകൾ, ഇടവകകൾ, യുവജന പ്രസ്ഥാനങ്ങൾ എന്നിവയിൽ ലുമെൻപാക്സിന്റെ ആത്മീയവും പരിശീലനപരവുമായ സാന്നിധ്യത്തെ സ്പോൺസർ ചെയ്യാൻ ഉപകാരികൾക്കും കുടുംബങ്ങൾക്കും സംഘടനകൾക്കും ഉള്ള ഒരു നേരിട്ടുള്ള മാർഗ്ഗമാണ് രക്ഷാകർതൃത്വം.",
    select_label: "സ്പോൺസർ ചെയ്യാനുള്ള സ്ഥാപനം തിരഞ്ഞെടുക്കുക (ഔദ്യോഗിക പട്ടിക)",
    showcase_count: (n) => `${n} സ്ഥാപനങ്ങൾ പട്ടികയിലുണ്ട്`,
    option_general: "✦ പൊതുവായ രീതി (ശുശ്രൂഷാ തരം തിരിച്ച് തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ പുതിയത് രജിസ്റ്റർ ചെയ്യുക)",
    detail_purpose: "പാസ്റ്ററൽ ഉദ്ദേശ്യം:",
    detail_country: "രാജ്യം:",
    detail_lang: "ഔദ്യോഗിക ഭാഷ:",
    detail_contact: "ബന്ധപ്പെടുക:",
    modality_label: "സ്പോൺസർഷിപ്പ് അല്ലെങ്കിൽ രജിസ്ട്രേഷൻ രീതി",
    btn_sponsor_specific: (name) => `${name} സ്പോൺസർ ചെയ്യുക`,
    btn_sponsor_general: "വിവരങ്ങൾ ചോദിക്കുക അല്ലെങ്കിൽ സ്പോൺസർഷിപ്പ് അപേക്ഷിക്കുക",
    btn_copy: "അപേക്ഷാ ഇമെയിൽ പകർത്തുക",
    btn_copied: "അപേക്ഷ പകർത്തി",
    footer_notice: "alianzas@lumenpax.org വഴി ഞങ്ങളുടെ സഭാ ടീമുമായി നേരിട്ട് ബന്ധപ്പെടാം.",
    institution_types: {
      seminary: "മേജർ / മൈനർ സെമിനാരി",
      university: "കത്തോലിക്കാ സർവകലാശാല",
      school: "കത്തോലിക്കാ സ്കൂൾ",
      diocese: "രൂപത / ഇടവക",
      movement: "അപ്പസ്തോലിക പ്രസ്ഥാനം",
      default: "കത്തോലിക്കാ സ്ഥാപനം",
    },
    categories: {
      seminario: {
        label: "ഒരു സെമിനാരിയെ സ്പോൺസർ ചെയ്യുക (ഭാവി വൈദികരുടെ പരിശീലനം)",
        description: "ലുമെൻപാക്സ് വഴി രൂപതാ, സന്യാസ സെമിനാരികളിലെ വൈദിക വിദ്യാർത്ഥികളുടെ ആത്മീയ രൂപീകരണത്തെ പിന്തുണയ്ക്കുക.",
      },
      colegio: {
        label: "കത്തോലിക്കാ സ്കൂളിനെ സ്പോൺസർ ചെയ്യുക",
        description: "വിദ്യാർത്ഥികൾക്കും അധ്യാപകർക്കും കുടുംബങ്ങൾക്കും പ്രതിദിന പ്രാർത്ഥനാ സങ്കേതം ഒരുക്കുക.",
      },
      pastoral: {
        label: "യൂണിവേഴ്സിറ്റി പാസ്റ്ററൽ അല്ലെങ്കിൽ യുവജന ഗ്രൂപ്പിനെ സ്പോൺസർ ചെയ്യുക",
        description: "ആധുനിക ആരാധനാക്രമ ഉപകരണങ്ങളാൽ യുവജനങ്ങളുടെ സുവിശേഷവൽക്കരണ ദൗത്യത്തെ ശക്തിപ്പെടുത്തുക.",
      },
      inscribir: {
        label: "ഞങ്ങളുടെ സ്ഥാപനത്തെ സ്പോൺസർഷിപ്പിനായി രജിസ്റ്റർ ചെയ്യുക",
        description: "സഹോദര്യ പിന്തുണ ലഭിക്കുന്നതിനായി നിങ്ങളുടെ സെമിനാരിയോ ഇടവകയോ സ്കൂളോ രജിസ്റ്റർ ചെയ്യുക.",
      },
    },
    email: {
      subject_specific: (n, c) => `സ്പോൺസർഷിപ്പ് അപേക്ഷ — ${n} (${c})`,
      subject_general: (cat) => `സ്ഥാപന സ്പോൺസർഷിപ്പ് അന്വേഷണം — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `സമാധാനവും നന്മയും, ലുമെൻപാക്സ് സഖ്യ ടീം:\n\nതാഴെ പറയുന്ന കത്തോലിക്കാ സ്ഥാപനത്തെ സ്പോൺസർ ചെയ്യാൻ ഞാൻ ആഗ്രഹിക്കുന്നു:\n\n• സ്ഥാപനം: ${institution}\n• തരം: ${type}\n• രാജ്യം: ${country} ${flag}\n• കത്തിടപാടുകളുടെ ഭാഷ: ${lang}\n${notes ? `• പാസ്റ്ററൽ ഉദ്ദേശ്യം: ${notes}\n` : ""}തുടർനടപടികൾക്കായി കാത്തിരിക്കുന്നു.`,
      body_general: ({ category, lang }) =>
        `സമാധാനവും നന്മയും, ലുമെൻപാക്സ് ടീം:\n\nസ്ഥാപന സ്പോൺസർഷിപ്പിനെക്കുറിച്ചുള്ള വിവരങ്ങൾ അഭ്യർത്ഥിക്കുന്നു.\n\n• താല്പര്യമുള്ള മേഖല: ${category}\n• ഭാഷ: ${lang}\n\nനന്ദി.`,
    },
  },
  id: {
    badge: "Kemitraan Gerejawi & Pembinaan",
    tagline: "Seminari • Sekolah • Pelayanan Pastoral",
    title: "Kedermawanan & Adopsi Lembaga Katolik",
    description: "Kedermawanan adalah sarana langsung bagi para penderma, keluarga, perusahaan, atau yayasan untuk mensponsori kehadiran dan pembinaan LumenPax di Seminari, Universitas Katolik, Sekolah, Paroki, dan Gerakan Kaum Muda.",
    select_label: "Pilih Lembaga untuk Disponsori (Etalase Resmi)",
    showcase_count: (n) => `${n} lembaga terdaftar di etalase`,
    option_general: "✦ Jalur Umum (Pilih berdasarkan jenis karya atau daftarkan lembaga baru)",
    detail_purpose: "Tujuan pastoral:",
    detail_country: "Negara:",
    detail_lang: "Bahasa resmi:",
    detail_contact: "Kontak:",
    modality_label: "Bentuk Adopsi atau Pendaftaran",
    btn_sponsor_specific: (name) => `Sponsori ${name}`,
    btn_sponsor_general: "Minta Informasi atau Ajukan Kedermawanan",
    btn_copy: "Salin Surel Pengajuan",
    btn_copied: "Pengajuan Disalin",
    footer_notice: "Layanan langsung bersama tim gerejawi kami melalui alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Seminari Tinggi / Menengah",
      university: "Universitas Katolik",
      school: "Sekolah / Kolese Katolik",
      diocese: "Keuskupan / Paroki",
      movement: "Gerakan Kerasulan",
      default: "Lembaga Katolik",
    },
    categories: {
      seminario: {
        label: "Sponsori Seminari (Pembinaan calon imam masa depan)",
        description: "Dukung pembinaan rohani, teologis, dan insani calon imam di seminari melalui akses universal LumenPax.",
      },
      colegio: {
        label: "Sponsori Sekolah Katolik",
        description: "Lengkapi siswa, guru, dan keluarga dengan tempat suci pembinaan harian untuk menumbuhkan doa dan devosi.",
      },
      pastoral: {
        label: "Sponsori Pastoral Mahasiswa atau Kelompok Remaja",
        description: "Perkuat perutusan penginjilan kaum muda dengan sarana liturgi komunitas yang kontemporer.",
      },
      inscribir: {
        label: "Daftarkan Lembaga Kami untuk Menerima Sponsor",
        description: "Daftarkan seminari, paroki, atau sekolah Anda untuk menerima dukungan persaudaraan dari LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Permohonan Adopsi / Sponsor — ${n} (${c})`,
      subject_general: (cat) => `Permohonan Kemitraan Lembaga — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Salam damai dan kebaikan, Tim Kemitraan LumenPax:\n\nSaya ingin mendaftar sebagai penderma untuk mensponsori lembaga Katolik berikut:\n\n• Lembaga: ${institution}\n• Jenis: ${type}\n• Negara: ${country} ${flag}\n• Bahasa korespondensi: ${lang}\n${notes ? `• Tujuan pastoral: ${notes}\n` : ""}Saya menunggu petunjuk selanjutnya.`,
      body_general: ({ category, lang }) =>
        `Salam damai dan kebaikan, Tim LumenPax:\n\nSaya ingin meminta informasi terkait kemitraan kelembagaan bersama LumenPax.\n\n• Bidang minat: ${category}\n• Bahasa korespondensi: ${lang}\n\nTerima kasih.`,
    },
  },
  sw: {
    badge: "Ushirikiano wa Kikanisa na Kimafunzo",
    tagline: "Seminari • Shule • Huduma za Kichungaji",
    title: "Ufadhili na Ulinzi wa Taasisi za Kikatoliki",
    description: "Ufadhili ni njia ya moja kwa moja ambapo wafadhili, familia, mashirika au wakfu wanaweza kusaidia uwepo na malezi ya LumenPax katika Seminari, Vyuo Vikuu vya Kikatoliki, Shule, Parokia na Harakati za Vijana.",
    select_label: "Chagua Taasisi ya Kufadhili (Orodha Rasmi)",
    showcase_count: (n) => `Taasisi ${n} zimeorodheshwa`,
    option_general: "✦ Njia ya Jumla (Chagua kwa aina ya utume au sajili taasisi mpya)",
    detail_purpose: "Madhumuni ya kichungaji:",
    detail_country: "Nchi:",
    detail_lang: "Lugha rasmi:",
    detail_contact: "Mawasiliano:",
    modality_label: "Aina ya Ufadhili au Usajili",
    btn_sponsor_specific: (name) => `Fadhili ${name}`,
    btn_sponsor_general: "Omba Maelezo au Wasilisha Ufadhili",
    btn_copy: "Nakili Barua Pepe ya Maombi",
    btn_copied: "Maombi Yamenakiliwa",
    footer_notice: "Mawasiliano ya moja kwa moja na timu yetu ya kikanisa kupitia alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Seminari Kuu / Ndogo",
      university: "Chuo Kikuu cha Kikatoliki",
      school: "Shule ya Kikatoliki",
      diocese: "Jimbo / Parokia",
      movement: "Harakati ya Kitume",
      default: "Taasisi ya Kikatoliki",
    },
    categories: {
      seminario: {
        label: "Fadhili Seminari (Malezi ya mapadre wa baadaye)",
        description: "Saidia malezi ya kiroho, kiteolojia na kibinadamu ya waseminari kupitia zana za LumenPax.",
      },
      colegio: {
        label: "Fadhili Shule ya Kikatoliki",
        description: "Wape wanafunzi, walimu na familia mahali patakatifu pa kila siku pa kukuza sala na ibada.",
      },
      pastoral: {
        label: "Fadhili Utume wa Chuo au Kikundi cha Vijana",
        description: "Imarisha utume wa uinjilishaji wa vijana kwa kutumia zana za kisasa za kiliturujia.",
      },
      inscribir: {
        label: "Sajili Taasisi Yetu ili Kupokea Ufadhili",
        description: "Sajili seminari, parokia au shule yako ili kupokea ufadhili wa kidugu kutoka LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Maombi ya Ufadhili — ${n} (${c})`,
      subject_general: (cat) => `Maombi ya Ufadhili wa Kitaasisi — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Amani na wema, Timu ya Ushirikiano ya LumenPax:\n\nNinapenda kuomba kuwa mfadhili wa taasisi ifuatayo ya Kikatoliki:\n\n• Taasisi: ${institution}\n• Aina: ${type}\n• Nchi: ${country} ${flag}\n• Lugha ya mawasiliano: ${lang}\n${notes ? `• Madhumuni ya kichungaji: ${notes}\n` : ""}Nasubiri maelekezo ya kidugu ili kuendelea.`,
      body_general: ({ category, lang }) =>
        `Amani na wema, Timu ya LumenPax:\n\nNingependa kupokea maelezo kuhusu ufadhili wa kitaasisi kwa ajili ya LumenPax.\n\n• Eneo la nia: ${category}\n• Lugha ya mawasiliano: ${lang}\n\nAhsante sana.`,
    },
  },
  hr: {
    badge: "Crkvena i Formacijska Savezništva",
    tagline: "Sjemeništa • Škole • Pastorali",
    title: "Mecenatstvo i Pokroviteljstvo Katoličkih Ustanova",
    description: "Mecenatstvo je izravan put kroz koji dobročinitelji, obitelji, tvrtke ili zaklade mogu sponzorirati prisutnost i formacijsku primjenu LumenPaxa u Sjemeništima, Katoličkim Sveučilištima, Školama, Župama i Pokretima Mladih.",
    select_label: "Odaberite Ustanovu za Pokroviteljstvo (Službeni Popis)",
    showcase_count: (n) => `${n} ustanova na popisu`,
    option_general: "✦ Opći Način (Odaberite prema vrsti apostolata ili prijavite novu ustanovu)",
    detail_purpose: "Pastoralna svrha:",
    detail_country: "Zemlja:",
    detail_lang: "Službeni jezik:",
    detail_contact: "Kontakt:",
    modality_label: "Način Pokroviteljstva ili Prijave",
    btn_sponsor_specific: (name) => `Postanite pokrovitelj za ${name}`,
    btn_sponsor_general: "Zatražite Informacije ili Prijavite Mecenatstvo",
    btn_copy: "Kopiraj E-poštu Zahtjeva",
    btn_copied: "Zahtjev Kopiran",
    footer_notice: "Izravna crkvena koordinacija s našim timom na alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Bogoslovno / Malo Sjemenište",
      university: "Katoličko Sveučilište",
      school: "Katolička Škola / Gimnazija",
      diocese: "Biskupija / Župa",
      movement: "Apostolski Pokret",
      default: "Katolička Ustanova",
    },
    categories: {
      seminario: {
        label: "Pokroviteljstvo nad Sjemeništem (Formacija budućih svećenika)",
        description: "Podržite duhovnu, teološku i ljudsku formaciju budućih svećenika u sjemeništima putem LumenPaxa.",
      },
      colegio: {
        label: "Pokroviteljstvo nad Katoličkom Školom",
        description: "Pružite učenicima, nastavnicima i obiteljima svakodnevno formacijsko svetište za molitvu i pobožnost.",
      },
      pastoral: {
        label: "Pokroviteljstvo nad Sveučilišnim Pastoralom ili Mladih",
        description: "Ojačajte evangelizacijsko poslanje mladih suvremenim zajedničkim liturgijskim alatima.",
      },
      inscribir: {
        label: "Prijavite našu Ustanovu za Primanje Pokroviteljstva",
        description: "Prijavite svoje sjemenište, župu ili školu za primanje bratske potpore od LumenPaxa.",
      },
    },
    email: {
      subject_specific: (n, c) => `Zahtjev za Pokroviteljstvo — ${n} (${c})`,
      subject_general: (cat) => `Upit za Institucionalno Mecenatstvo — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Mir i dobro, Tim za Savezništva i Mecenatstvo LumenPax:\n\nŽelim se prijaviti kao dobročinitelj/pokrovitelj za sljedeću katoličku ustanovu:\n\n• Ustanova: ${institution}\n• Vrsta: ${type}\n• Zemlja: ${country} ${flag}\n• Jezik komunikacije: ${lang}\n${notes ? `• Pastoralna svrha: ${notes}\n` : ""}Radujem se daljnjim koracima.`,
      body_general: ({ category, lang }) =>
        `Mir i dobro, Tim LumenPax:\n\nŽelim zatražiti informacije o institucionalnom mecenatstvu za djelo LumenPaxa.\n\n• Područje interesa: ${category}\n• Jezik komunikacije: ${lang}\n\nHvala vam.`,
    },
  },
  ht: {
    badge: "Alyans Eklezyal ak Fòmasyon",
    tagline: "Seminè • Lekòl • Pastoral",
    title: "Mesena ak Patwonaj Enstitisyon Katolik yo",
    description: "Mesena a se yon chemen dirèk kote byenfetè, fanmi, antrepriz oswa fondasyon ka patwone prezans ak fòmasyon espirityèl LumenPax nan Seminè, Inivèsite Katolik, Lekòl, Pawas ak Mouvman Jèn yo.",
    select_label: "Chwazi Enstitisyon pou Patwone (Vitrin Ofisyèl)",
    showcase_count: (n) => `${n} enstitisyon enskri nan vitrin nan`,
    option_general: "✦ Modalite Jeneral (Chwazi pa kategori oswa enskri yon nouvo enstitisyon)",
    detail_purpose: "Objektif pastoral:",
    detail_country: "Peyi:",
    detail_lang: "Lang ofisyèl:",
    detail_contact: "Kontak:",
    modality_label: "Modalite Patwonaj oswa Enskripsyon",
    btn_sponsor_specific: (name) => `Patwone ${name}`,
    btn_sponsor_general: "Mande Enfòmasyon oswa Aplike pou Mesena",
    btn_copy: "Kopye Imèl Demann lan",
    btn_copied: "Demann Kopye",
    footer_notice: "Kontak dirèk avèk ekip eklezyal nou an nan alianzas@lumenpax.org.",
    institution_types: {
      seminary: "Gran / Ti Seminè",
      university: "Inivèsite Katolik",
      school: "Lekòl / Kolèj Katolik",
      diocese: "Dyosèz / Pawas",
      movement: "Mouvman Apostolik",
      default: "Enstitisyon Katolik",
    },
    categories: {
      seminario: {
        label: "Patwone yon Seminè (Fòmasyon pwochen prèt yo)",
        description: "Soutni fòmasyon espirityèl ak imen etidyan seminè yo grasa zouti fòmatè LumenPax.",
      },
      colegio: {
        label: "Patwone yon Lekòl Katolik",
        description: "Bay elèv, pwofesè ak fanmi yo yon sanktyè chak jou pou nouri lapriyè ak devosyon.",
      },
      pastoral: {
        label: "Patwone yon Pastoral Inivèsitè oswa Gwoup Jèn",
        description: "Ranfòse misyon evanjelizasyon jèn yo avèk zouti litijik modèn.",
      },
      inscribir: {
        label: "Enskri Enstitisyon nou an pou Resevwa Mesena",
        description: "Enskri seminè, pawas oswa lekòl ou a pou resevwa patwonaj fratènèl avèk LumenPax.",
      },
    },
    email: {
      subject_specific: (n, c) => `Demann Patwonaj — ${n} (${c})`,
      subject_general: (cat) => `Demann Mesena Enstitisyonèl — ${cat}`,
      body_specific: ({ institution, type, country, flag, lang, notes }) =>
        `Lapè ak tout byen, Ekip Alyans ak Mesena LumenPax:\n\nMwen ta renmen aplike kòm byenfetè pou patwone enstitisyon katolik sa a:\n\n• Enstitisyon: ${institution}\n• Kalite: ${type}\n• Peyi: ${country} ${flag}\n• Lang korespondans: ${lang}\n${notes ? `• Objektif pastoral: ${notes}\n` : ""}M ap tann enstriksyon fratènèl yo.`,
      body_general: ({ category, lang }) =>
        `Lapè ak tout byen, Ekip LumenPax:\n\nMwen ta renmen mande enfòmasyon sou mesena enstitisyonèl pou zèv LumenPax.\n\n• Domèn enterè: ${category}\n• Lang korespondans: ${lang}\n\nMèsi anpil.`,
    },
  },
};

// 4 Opciones base por defecto mientras la tabla se va poblando desde /admin
const DEFAULT_PUBLIC_INSTITUTIONS: InstitutionalCrmRecord[] = [
  {
    id: "base-sem-bogota",
    institution_name: "Seminario Mayor San José de Bogotá",
    institution_type: "seminary",
    country_code: "CO",
    language_code: "es",
    contact_role: "Rectoría / Formación Espiritual",
    contact_name: "Mons. Carlos H. Gómez",
    contact_email: "rectoria@seminariobogota.org",
    website_url: "https://seminariobogota.org",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Disponible para apadrinamiento pastoral. 45 seminaristas en formación sacerdotal.",
    created_at: new Date().toISOString()
  },
  {
    id: "base-univ-pucp",
    institution_name: "Pontificia Universidad Católica del Perú (PUCP)",
    institution_type: "university",
    country_code: "PE",
    language_code: "es",
    contact_role: "Dirección de Pastoral Universitaria",
    contact_name: "Pbro. Martín Ramos",
    contact_email: "pastoral@pucp.edu.pe",
    website_url: "https://www.pucp.edu.pe",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Capellanía estudiantil y formación de jóvenes en comunidad universitaria.",
    created_at: new Date().toISOString()
  },
  {
    id: "base-sem-kottayam",
    institution_name: "St. Thomas Syro-Malabar Major Seminary (Kottayam)",
    institution_type: "seminary",
    country_code: "IN",
    language_code: "ml",
    contact_role: "Spiritual Director",
    contact_name: "Fr. George K.",
    contact_email: "vocation@stthomasseminary.in",
    website_url: "https://stthomasseminary.in",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Comunidad de rito litúrgico Siro-Malabar en Kerala. Búsqueda de mecenas para ayudas de oración digital en Malayalam.",
    created_at: new Date().toISOString()
  },
  {
    id: "base-col-haiti",
    institution_name: "Collège Saint-Ignace de Loyola (Port-au-Prince)",
    institution_type: "school",
    country_code: "HT",
    language_code: "ht",
    contact_role: "Direction Pastorale et Éducative",
    contact_name: "P. Jean-Baptiste Pierre, S.J.",
    contact_email: "direction@saintignace-haiti.edu",
    website_url: "https://saintignace-haiti.edu",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Comunidad educativa en zona vulnerable. Requiere apadrinamiento formativo para 400 alumnos y docentes.",
    created_at: new Date().toISOString()
  }
];

function getFlagEmoji(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return "🌐";
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export default function MecenazgoInstitucionalSection({
  locale = "es",
}: MecenazgoInstitucionalSectionProps) {
  const t = I18N_MECENAZGO[locale] || I18N_MECENAZGO.es;

  const [selectedCategory, setSelectedCategory] = useState<string>("seminario");
  const [publicInstitutions, setPublicInstitutions] = useState<InstitutionalCrmRecord[]>(DEFAULT_PUBLIC_INSTITUTIONS);
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>("general");
  const [copied, setCopied] = useState<boolean>(false);

  const getInstitutionTypeLabel = (type: string): string => {
    switch (type) {
      case "seminary":
        return t.institution_types.seminary;
      case "university":
        return t.institution_types.university;
      case "school":
        return t.institution_types.school;
      case "diocese":
        return t.institution_types.diocese;
      case "movement":
        return t.institution_types.movement;
      default:
        return t.institution_types.default;
    }
  };

  const categoriesList = [
    {
      id: "seminario",
      label: t.categories.seminario.label,
      description: t.categories.seminario.description,
      icon: Church,
    },
    {
      id: "colegio",
      label: t.categories.colegio.label,
      description: t.categories.colegio.description,
      icon: GraduationCap,
    },
    {
      id: "pastoral",
      label: t.categories.pastoral.label,
      description: t.categories.pastoral.description,
      icon: Users,
    },
    {
      id: "inscribir",
      label: t.categories.inscribir.label,
      description: t.categories.inscribir.description,
      icon: Building2,
    },
  ];

  // Cargar instituciones públicas para apadrinar desde Server Action
  useEffect(() => {
    let isMounted = true;
    getPublicSponsorshipInstitutionsAction()
      .then((res) => {
        if (isMounted && res.success && res.data && res.data.length > 0) {
          const ids = new Set(res.data.map((d) => d.id));
          const merged = [...res.data];
          for (const def of DEFAULT_PUBLIC_INSTITUTIONS) {
            if (!ids.has(def.id) && !merged.some((m) => m.institution_name === def.institution_name)) {
              merged.push(def);
            }
          }
          setPublicInstitutions(merged);
        }
      })
      .catch(() => {
        // En caso de fallo o desconexión, se mantienen las 4 opciones base
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const selectedInstObj = publicInstitutions.find((i) => i.id === selectedInstitutionId);
  const activeCategoryObj = categoriesList.find((c) => c.id === selectedCategory) || categoriesList[0];
  const isSpecificInstitution = Boolean(selectedInstObj && selectedInstitutionId !== "general");

  const emailSubject = isSpecificInstitution
    ? t.email.subject_specific(selectedInstObj?.institution_name || "", selectedInstObj?.country_code || "")
    : t.email.subject_general(activeCategoryObj.label);

  const emailBody = isSpecificInstitution
    ? t.email.body_specific({
        institution: selectedInstObj?.institution_name || "",
        type: getInstitutionTypeLabel(selectedInstObj?.institution_type || ""),
        country: selectedInstObj?.country_code || "",
        flag: getFlagEmoji(selectedInstObj?.country_code || ""),
        lang: selectedInstObj?.language_code?.toUpperCase() || locale.toUpperCase(),
        notes: selectedInstObj?.notes || undefined,
      })
    : t.email.body_general({
        category: activeCategoryObj.label,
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
    <section className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

      {/* Cabecera */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/35 inline-flex items-center gap-1.5 leading-none">
          <Handshake size={14} className="text-[#D4AF37]" />
          {t.badge}
        </span>
        <span className="text-xs font-serif italic text-zinc-500 dark:text-zinc-400">
          {t.tagline}
        </span>
      </div>

      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2 flex items-center gap-2">
          <span>{t.title}</span>
        </h2>
        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed font-serif">
          {t.description}
        </p>
      </div>

      {/* SELECTOR PÚBLICO: ELEGIR INSTITUCIÓN A APADRINAR */}
      <div className="p-5 sm:p-6 rounded-xl bg-white/70 dark:bg-[#121214]/70 border border-[#D6CFC2] dark:border-[#27272A] space-y-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
              <HeartHandshake size={14} className="text-[#D4AF37]" />
              {t.select_label}
            </label>
            <span className="text-[11px] text-[#78540B] dark:text-[#D4AF37] font-medium">
              {t.showcase_count(publicInstitutions.length)}
            </span>
          </div>

          <select
            value={selectedInstitutionId}
            onChange={(e) => setSelectedInstitutionId(e.target.value)}
            className="w-full bg-white dark:bg-[#18181B] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 font-medium outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all cursor-pointer shadow-xs"
          >
            <option value="general">
              {t.option_general}
            </option>
            {publicInstitutions.map((inst) => (
              <option key={inst.id} value={inst.id}>
                {getFlagEmoji(inst.country_code)} {inst.institution_name} ({getInstitutionTypeLabel(inst.institution_type)} · {inst.country_code})
              </option>
            ))}
          </select>
        </div>

        {/* Tarjeta de Detalle si se selecciona una institución específica */}
        {isSpecificInstitution && selectedInstObj && (
          <div className="p-4 rounded-xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/5 border border-[#D4AF37]/35 space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getFlagEmoji(selectedInstObj.country_code)}</span>
                <span className="font-serif font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
                  {selectedInstObj.institution_name}
                </span>
              </div>
              <span className="text-[11px] font-mono font-semibold bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                {getInstitutionTypeLabel(selectedInstObj.institution_type)}
              </span>
            </div>

            {selectedInstObj.notes && (
              <p className="text-xs text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                <strong className="text-zinc-900 dark:text-zinc-100">{t.detail_purpose} </strong>
                {selectedInstObj.notes}
              </p>
            )}

            <div className="flex items-center gap-4 text-[11px] text-zinc-500 dark:text-zinc-400 font-sans pt-1">
              <span>{t.detail_country} <strong className="text-zinc-700 dark:text-zinc-300">{selectedInstObj.country_code}</strong></span>
              <span>{t.detail_lang} <strong className="text-zinc-700 dark:text-zinc-300 uppercase">{selectedInstObj.language_code}</strong></span>
              {selectedInstObj.contact_role && (
                <span>{t.detail_contact} <strong className="text-zinc-700 dark:text-zinc-300">{selectedInstObj.contact_role}</strong></span>
              )}
            </div>
          </div>
        )}

        {/* Selector de Categoría (si está en modalidad general) */}
        {!isSpecificInstitution && (
          <div className="space-y-2 pt-1">
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
              {t.modality_label}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {categoriesList.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#D4AF37]/20 border-[#D4AF37] text-zinc-950 dark:text-zinc-50 shadow-xs"
                        : "bg-white/50 dark:bg-[#18181B]/50 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50"
                    }`}
                  >
                    <Icon
                      size={20}
                      className={`shrink-0 mt-0.5 ${
                        isSelected ? "text-[#78540B] dark:text-[#D4AF37]" : "text-zinc-400"
                      }`}
                    />
                    <div className="space-y-1">
                      <span className="text-xs sm:text-sm font-semibold leading-snug block">
                        {cat.label}
                      </span>
                      <span className="text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed block font-sans">
                        {cat.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Botones de Acción */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={mailtoUrl}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <Mail size={16} />
            <span>
              {isSpecificInstitution
                ? t.btn_sponsor_specific(selectedInstObj?.institution_name || "")
                : t.btn_sponsor_general}
            </span>
          </a>

          <button
            type="button"
            onClick={handleCopyRequest}
            className="py-3 px-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            <span>{copied ? t.btn_copied : t.btn_copy}</span>
          </button>
        </div>

        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans text-center">
          {t.footer_notice}
        </p>
      </div>
    </section>
  );
}
