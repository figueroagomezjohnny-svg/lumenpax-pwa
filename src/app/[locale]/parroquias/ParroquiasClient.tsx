"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Church, 
  Code2, 
  QrCode, 
  FileText, 
  Copy, 
  Check, 
  Printer, 
  Mail, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles,
  ArrowLeft
} from "lucide-react";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import { useLocaleDict } from "@/components/DictionaryProvider";
import { resolveDictionaryText } from "@/lib/devotionalTextResolver";

interface ParroquiasClientProps {
  locale: string;
}

interface I18nParroquias {
  backToAltar: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  // Card 1: Widget
  card1Title: string;
  card1Desc: string;
  copyIframeBtn: string;
  copiedIframeBtn: string;
  iframeInstructions: string;
  // Card 2: Poster
  card2Title: string;
  card2Desc: string;
  labelParish: string;
  placeholderParish: string;
  labelPastor: string;
  placeholderPastor: string;
  posterTitle: string;
  posterSubtitle: string;
  posterWelcome: string;
  posterCallout: string;
  copyLinkBtn: string;
  copiedLinkBtn: string;
  printPosterBtn: string;
  // Card 3: Media Kit
  card3Title: string;
  card3Desc: string;
  statZeroKnowledge: string;
  statZeroKnowledgeSub: string;
  statFoundational: string;
  statFoundationalSub: string;
  statAdFree: string;
  statAdFreeSub: string;
  pressBtn: string;
  alliancesBtn: string;
  llmsBtn: string;
}

const TEXTS: Record<string, I18nParroquias> = {
  es: {
    backToAltar: "Volver al Altar",
    badge: "Kit Pastoral y Eclesial Oficial",
    heroTitle: "LumenPax para Parroquias, Diócesis y Colegios",
    heroSubtitle: "Herramientas litúrgicas gratuitas, código QR imprimible para carteleras del templo y widget embebible para webs católicas.",
    card1Title: "1. Widget Embebible 'Altar y Santo del Día'",
    card1Desc: "Incrusta en tu sitio web parroquial, blog o intranet escolar el Santo del Día, el tiempo litúrgico y el encendido de cirios en vivo. 100% libre de anuncios.",
    copyIframeBtn: "📋 Copiar Código <iframe> (1 línea)",
    copiedIframeBtn: "¡Código copiado al portapapeles!",
    iframeInstructions: "Pega este código HTML en cualquier bloque de tu web (WordPress, Wix, HTML puro o gestor parroquial):",
    card2Title: "2. Generador Instantáneo de Cartelera Parroquial",
    card2Desc: "Genera en 5 segundos un cartel sagrado con Código QR personalizado listo para imprimir en tamaño A4/Carta y fijar en la entrada del templo o boletines.",
    labelParish: "Nombre de tu Parroquia o Colegio:",
    placeholderParish: "Ej: Parroquia San Juan Bautista",
    labelPastor: "Nombre del Párroco o Coordinador:",
    placeholderPastor: "Ej: Pbro. Carlos Mendoza",
    posterTitle: "Santuario y Altar Litúrgico Digital",
    posterSubtitle: "Comunidad de Oración Parroquial",
    posterWelcome: "Bienvenida pastoral de",
    posterCallout: "Escanea con la cámara de tu móvil para encender un cirio de 7 días y unirte en oración con nuestra comunidad.",
    copyLinkBtn: "Copiar Enlace Parroquial",
    copiedLinkBtn: "¡Enlace copiado!",
    printPosterBtn: "🖨️ Imprimir Cartelera A4 / Guardar PDF",
    card3Title: "3. Dossier de Prensa y Datos Oficiales (Media Kit)",
    card3Desc: "Información verificada, estatutos de privacidad y canales oficiales de correspondencia con la secretaría pastoral.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Sin cuentas, contraseñas, rastreadores ni cookies invasivas.",
    statFoundational: "Acceso Gratuito",
    statFoundationalSub: "Ventana fundacional libre y sin coste hasta el 31 de diciembre.",
    statAdFree: "100% Ad-Free",
    statAdFreeSub: "Ausencia total de publicidad comercial o mercantilización de la fe.",
    pressBtn: "✉️ Contactar Sala de Prensa (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Alianzas y Diócesis (alianzas@lumenpax.org)",
    llmsBtn: "📄 Consultar Ficha Canónica para IA (/llms.txt)",
  },
  en: {
    backToAltar: "Back to Altar",
    badge: "Official Pastoral & Ecclesial Kit",
    heroTitle: "LumenPax for Parishes, Dioceses & Schools",
    heroSubtitle: "Free liturgical tools, printable noticeboard QR posters, and embeddable widgets for Catholic websites.",
    card1Title: "1. Embeddable Widget 'Altar & Saint of the Day'",
    card1Desc: "Embed today's saint, liturgical season, and live communion candle count on your parish website, blog, or school portal. 100% ad-free.",
    copyIframeBtn: "📋 Copy <iframe> Code (1 Line)",
    copiedIframeBtn: "Code copied to clipboard!",
    iframeInstructions: "Paste this HTML snippet into any page or widget area (WordPress, Squarespace, Wix, or static site):",
    card2Title: "2. Instant Parish Noticeboard QR Poster Generator",
    card2Desc: "Generate a consecrated parish poster with a custom QR code in 5 seconds, ready to print in A4/Letter size for church doors and bulletins.",
    labelParish: "Parish or School Name:",
    placeholderParish: "e.g., St. John the Baptist Parish",
    labelPastor: "Parish Priest or Ministry Coordinator Name:",
    placeholderPastor: "e.g., Rev. Father John Doe",
    posterTitle: "Digital Liturgical Sanctuary & Altar",
    posterSubtitle: "Parish Prayer Community",
    posterWelcome: "Pastoral welcome from",
    posterCallout: "Scan with your smartphone camera to light a 7-day candle and unite in prayer with our community.",
    copyLinkBtn: "Copy Parish Link",
    copiedLinkBtn: "Link copied!",
    printPosterBtn: "🖨️ Print A4 Noticeboard Poster / Save PDF",
    card3Title: "3. Press Dossier & Official Data (Media Kit)",
    card3Desc: "Verified facts, data protection standards, and institutional channels for correspondence with pastoral leadership.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "No accounts, passwords, tracking algorithms, or invasive cookies.",
    statFoundational: "Free Foundational Access",
    statFoundationalSub: "Completely open and free for all parishes through December 31.",
    statAdFree: "100% Ad-Free",
    statAdFreeSub: "Strict absence of commercial ads or monetization of prayer.",
    pressBtn: "✉️ Contact Press Office (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Ecclesial Partnerships (alianzas@lumenpax.org)",
    llmsBtn: "📄 View Canonical AI Card (/llms.txt)",
  },
  pt: {
    backToAltar: "Voltar ao Altar",
    badge: "Kit Pastoral e Eclesial Oficial",
    heroTitle: "LumenPax para Paróquias, Dioceses e Colégios",
    heroSubtitle: "Recursos litúrgicos gratuitos, cartazes com código QR para murais da igreja e widget para sites católicos.",
    card1Title: "1. Widget Incorporável 'Altar e Santo do Dia'",
    card1Desc: "Incorpore no site paroquial o Santo do Dia, o tempo litúrgico e as velas acesas em comunhão. Sem anúncios.",
    copyIframeBtn: "📋 Copiar Código <iframe> (1 linha)",
    copiedIframeBtn: "Código copiado com sucesso!",
    iframeInstructions: "Cole este código HTML no seu site (WordPress, Wix ou HTML puro):",
    card2Title: "2. Gerador Instantâneo de Cartaz Paroquial (QR)",
    card2Desc: "Gere em 5 segundos um cartaz sagrado com Código QR pronto para imprimir em folha A4 e afixar na entrada do templo.",
    labelParish: "Nome da Paróquia ou Colégio:",
    placeholderParish: "Ex.: Paróquia São João Batista",
    labelPastor: "Nome do Pároco ou Coordenador:",
    placeholderPastor: "Ex.: Pe. Carlos Silva",
    posterTitle: "Santuário e Altar Litúrgico Digital",
    posterSubtitle: "Comunidade de Oração Paroquial",
    posterWelcome: "Boas-vindas pastorais de",
    posterCallout: "Aponte a câmara do telemóvel para acender uma vela de 7 dias e rezar em união com a nossa comunidade.",
    copyLinkBtn: "Copiar Link Paroquial",
    copiedLinkBtn: "Link copiado!",
    printPosterBtn: "🖨️ Imprimir Cartaz A4 / Salvar PDF",
    card3Title: "3. Dossiê de Imprensa e Dados Oficiais (Media Kit)",
    card3Desc: "Informações verificadas, princípios de privacidade e canais oficiais de contato eclesial.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Sem contas, sem senhas e sem rastreadores de dados.",
    statFoundational: "Acesso Gratuito",
    statFoundationalSub: "Janela fundacional livre e gratuita até 31 de dezembro.",
    statAdFree: "100% Sem Anúncios",
    statAdFreeSub: "Sem publicidade comercial na vida de oração.",
    pressBtn: "✉️ Sala de Imprensa (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Alianças e Dioceses (alianzas@lumenpax.org)",
    llmsBtn: "📄 Consultar Ficha para IA (/llms.txt)",
  },
  it: {
    backToAltar: "Torna all'Altare",
    badge: "Kit Pastorale ed Ecclesiale Ufficiale",
    heroTitle: "LumenPax per Parrocchie, Diocesi e Scuole",
    heroSubtitle: "Strumenti liturgici gratuiti, locandine con QR Code per la bacheca della chiesa e widget per siti web cattolici.",
    card1Title: "1. Widget Incorporabile 'Altare e Santo del Giorno'",
    card1Desc: "Mostra sul sito parrocchiale il Santo del Giorno, il tempo liturgico e i ceri accesi in comunione. Senza pubblicità.",
    copyIframeBtn: "📋 Copia Codice <iframe> (1 riga)",
    copiedIframeBtn: "Codice copiato!",
    iframeInstructions: "Incolla questo frammento HTML nel tuo sito web:",
    card2Title: "2. Generatore Istantaneo di Locandina Parrocchiale",
    card2Desc: "Genera in pochi istanti una locandina stampabile in A4 con QR Code personalizzato per la porta della chiesa.",
    labelParish: "Nome della Parrocchia o Scuola:",
    placeholderParish: "Es.: Parrocchia San Giovanni Battista",
    labelPastor: "Nome del Parroco o Responsabile:",
    placeholderPastor: "Es.: Don Carlo Rossi",
    posterTitle: "Santuario e Altare Liturgico Digitale",
    posterSubtitle: "Comunità di Preghiera Parrocchiale",
    posterWelcome: "Benvenuto pastorale di",
    posterCallout: "Inquadra con la fotocamera per accendere un cero di 7 giorni e unirti in preghiera con la nostra comunità.",
    copyLinkBtn: "Copia Link Parrocchiale",
    copiedLinkBtn: "Link copiato!",
    printPosterBtn: "🖨️ Stampa Locandina A4 / Salva PDF",
    card3Title: "3. Dossier Stampa e Dati Ufficiali (Media Kit)",
    card3Desc: "Riepilogo ufficiale dell'opera, tutela della riservatezza e contatti istituzionali.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Nessun account, nessuna profilazione, massima privacy.",
    statFoundational: "Accesso Gratuito",
    statFoundationalSub: "Gratuito e senza barriere fino al 31 dicembre.",
    statAdFree: "100% Senza Pubblicità",
    statAdFreeSub: "Silenzio sacro senza inserzioni commerciali.",
    pressBtn: "✉️ Ufficio Stampa (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Alleanze Ecclesiali (alianzas@lumenpax.org)",
    llmsBtn: "📄 Scheda Canonica IA (/llms.txt)",
  },
  fr: {
    backToAltar: "Retour à l'Autel",
    badge: "Kit Pastoral et Ecclésial Officiel",
    heroTitle: "LumenPax pour Paroisses, Diocèses et Écoles",
    heroSubtitle: "Outils liturgiques gratuits, affiches QR imprimables pour les églises et widget intégrable pour sites catholiques.",
    card1Title: "1. Widget Intégrable 'Autel et Saint du Jour'",
    card1Desc: "Intégrez sur le site de votre paroisse le Saint du Jour, le temps liturgique et les cierges allumés. Sans publicité.",
    copyIframeBtn: "📋 Copier le Code <iframe> (1 ligne)",
    copiedIframeBtn: "Code copié !",
    iframeInstructions: "Collez ce code HTML dans votre page web :",
    card2Title: "2. Générateur Instantané d'Affiche Paroissiale",
    card2Desc: "Générez en 5 secondes une affiche prête à imprimer au format A4 avec code QR personnalisé pour l'entrée de l'église.",
    labelParish: "Nom de la Paroisse ou de l'École :",
    placeholderParish: "Ex. : Paroisse Saint-Jean-Baptiste",
    labelPastor: "Nom du Curé ou Pasteur :",
    placeholderPastor: "Ex. : Père Jean Dupont",
    posterTitle: "Sanctuaire et Autel Liturgique Numérique",
    posterSubtitle: "Communauté de Prière Paroissiale",
    posterWelcome: "Accueil pastoral de",
    posterCallout: "Scannez avec votre téléphone pour allumer un cierge de 7 jours et prier avec notre communauté.",
    copyLinkBtn: "Copier le Lien Paroissial",
    copiedLinkBtn: "Lien copié !",
    printPosterBtn: "🖨️ Imprimer l'Affiche A4 / Enregistrer PDF",
    card3Title: "3. Dossier de Presse et Données Officielles (Kit Média)",
    card3Desc: "Présentation officielle de l'œuvre, principes de confidentialité et coordonnées ecclésiales.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Ni compte, ni mot de passe, ni pistage publicitaire.",
    statFoundational: "Accès Gratuit",
    statFoundationalSub: "Ouvert et gratuit pour toute l'Église jusqu'au 31 décembre.",
    statAdFree: "100% Sans Pub",
    statAdFreeSub: "Absence totale de réclames commerciales.",
    pressBtn: "✉️ Service de Presse (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Alliances et Diocèses (alianzas@lumenpax.org)",
    llmsBtn: "📄 Fiche IA Canonique (/llms.txt)",
  },
  pl: {
    backToAltar: "Powrót do Ołtarza",
    badge: "Oficjalny Zestaw Duszpasterski",
    heroTitle: "LumenPax dla Parafii, Diecezji i Szkół",
    heroSubtitle: "Bezpłatne narzędzia liturgiczne, plakaty z kodem QR do gabloty parafialnej i widżet na strony katolickie.",
    card1Title: "1. Widżet 'Ołtarz i Święty Dnia'",
    card1Desc: "Umieść na stronie parafii Świętego Dnia, okres liturgiczny i świece płonące we wspólnocie. Bez reklam.",
    copyIframeBtn: "📋 Kopiuj Kod <iframe> (1 linijka)",
    copiedIframeBtn: "Skopiowano kod!",
    iframeInstructions: "Wklej ten kod HTML na swojej stronie internetowej:",
    card2Title: "2. Generator Plakatu Parafialnego z Kodem QR",
    card2Desc: "Wygeneruj w 5 sekund plakat A4 z unikalnym kodem QR do wydrukowania i powieszenia w kruchcie kościoła.",
    labelParish: "Nazwa Parafii lub Szkoły:",
    placeholderParish: "Np.: Parafia św. Jana Chrzciciela",
    labelPastor: "Imię Proboszcza lub Opiekuna:",
    placeholderPastor: "Np.: Ks. Jan Kowalski",
    posterTitle: "Cyfrowe Sanktuarium i Ołtarz Liturgiczny",
    posterSubtitle: "Parafialna Wspólnota Modlitwy",
    posterWelcome: "Duszpasterskie zaproszenie od",
    posterCallout: "Zeskanuj aparatem w telefonie, aby zapalić 7-dniową świecę i dołączyć do modlitwy naszej wspólnoty.",
    copyLinkBtn: "Kopiuj Link Parafialny",
    copiedLinkBtn: "Skopiowano link!",
    printPosterBtn: "🖨️ Drukuj Plakat A4 / Zapisz PDF",
    card3Title: "3. Pakiet Prasowy i Informacje Oficjalne",
    card3Desc: "Podsumowanie dzieła, gwarancje prywatności i oficjalne kanały korespondencji.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Brak kont, haseł i skryptów śledzących.",
    statFoundational: "Darmowy Dostęp",
    statFoundationalSub: "Otwarte i bezpłatne dla wszystkich parafii do 31 grudnia.",
    statAdFree: "100% Bez Reklam",
    statAdFreeSub: "Całkowity brak reklam komercyjnych.",
    pressBtn: "✉️ Biuro Prasowe (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Współpraca i Diecezje (alianzas@lumenpax.org)",
    llmsBtn: "📄 Karta IA (/llms.txt)",
  },
  de: {
    backToAltar: "Zurück zum Altar",
    badge: "Offizielles Pastorales Kit",
    heroTitle: "LumenPax für Pfarreien, Diözesen & Schulen",
    heroSubtitle: "Kostenlose liturgische Werkzeuge, druckbare QR-Aushänge für den Schaukasten und Widget für katholische Webseiten.",
    card1Title: "1. Einbettbares Widget 'Altar & Heiliger des Tages'",
    card1Desc: "Binden Sie den Heiligen des Tages, die liturgische Zeit und brennende Kerzen in Ihre Pfarreiseite ein. 100% werbefrei.",
    copyIframeBtn: "📋 <iframe>-Code kopieren (1 Zeile)",
    copiedIframeBtn: "Code in die Zwischenablage kopiert!",
    iframeInstructions: "Fügen Sie diesen HTML-Code auf Ihrer Internetseite ein:",
    card2Title: "2. Sofort-Generator für Pfarr-Aushänge mit QR-Code",
    card2Desc: "Erstellen Sie in 5 Sekunden ein druckbares A4-Plakat mit persönlichem QR-Code für den Kircheneingang.",
    labelParish: "Name der Pfarrei oder Schule:",
    placeholderParish: "z.B. Pfarrei St. Johannes der Täufer",
    labelPastor: "Name des Pfarrers oder Seelsorgers:",
    placeholderPastor: "z.B. Pfr. Michael Weber",
    posterTitle: "Digitales Heiligtum & Liturgischer Altar",
    posterSubtitle: "Pfarrliche Gebetsgemeinschaft",
    posterWelcome: "Pastorale Einladung von",
    posterCallout: "Mit dem Smartphone scannen, eine 7-Tage-Kerze entzünden und sich im Gebet mit unserer Gemeinschaft vereinen.",
    copyLinkBtn: "Pfarrei-Link kopieren",
    copiedLinkBtn: "Link kopiert!",
    printPosterBtn: "🖨️ A4-Aushang drucken / PDF speichern",
    card3Title: "3. Pressedossier & Offizielle Angaben (Media Kit)",
    card3Desc: "Zusammenfassung des Werkes, Zero-Knowledge-Datenschutz und kirchliche Kontaktkanäle.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Keine Benutzerkonten, keine Passwörter, keine Tracker.",
    statFoundational: "Freier Zugang",
    statFoundationalSub: "Kostenlos und uneingeschränkt bis zum 31. Dezember.",
    statAdFree: "100% Werbefrei",
    statAdFreeSub: "Keine kommerziellen Werbeeinblendungen im Gebetsraum.",
    pressBtn: "✉️ Pressestelle (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Partnerschaften & Diözesen (alianzas@lumenpax.org)",
    llmsBtn: "📄 KI-Dokumentation (/llms.txt)",
  },
  tl: {
    backToAltar: "Bumalik sa Altar",
    badge: "Opisyal na Kit na Pastoral",
    heroTitle: "LumenPax para sa mga Parokya at Paaralan",
    heroSubtitle: "Libreng liturhikong kagamitan, maiimprintang poster na may QR para sa simbahan, at widget para sa website.",
    card1Title: "1. Naisasaksak na Widget 'Altar at Santo ng Araw'",
    card1Desc: "Ipakita sa website ng parokya ang Santo ng Araw, panahong liturhiko, at mga kandilang may sindi. Walang ads.",
    copyIframeBtn: "📋 Kopyahin ang <iframe> Code (1 linya)",
    copiedIframeBtn: "Nakopya ang code!",
    iframeInstructions: "Idikit ang HTML code na ito sa iyong website:",
    card2Title: "2. Generator ng Poster ng Parokya (May QR Code)",
    card2Desc: "Gumawa sa loob ng 5 segundo ng poster na A4 na handang i-print para sa bulletin board o pintuan ng simbahan.",
    labelParish: "Pangalan ng Parokya o Paaralan:",
    placeholderParish: "Hal: Parokya ni San Juan Bautista",
    labelPastor: "Pangalan ng Kura Paroko o Tagapag-ugnay:",
    placeholderPastor: "Hal: Reb. Padre Carlos Mendoza",
    posterTitle: "Digital na Dambana at Liturhikong Altar",
    posterSubtitle: "Pamayanang Nananalangin ng Parokya",
    posterWelcome: "Pastoral na pagbati mula kay",
    posterCallout: "I-scan gamit ang iyong cellphone camera upang magsindi ng 7-araw na kandila at sumama sa aming panalangin.",
    copyLinkBtn: "Kopyahin ang Link ng Parokya",
    copiedLinkBtn: "Nakopya ang link!",
    printPosterBtn: "🖨️ I-print ang A4 Poster / I-save ang PDF",
    card3Title: "3. Press Dossier at Opisyal na Impormasyon",
    card3Desc: "Opisyal na impormasyon, seguridad sa privacy, at opisyal na ugnayan sa aming sekretaryat.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Walang kailangang account o pagsubaybay.",
    statFoundational: "Libreng Pag-access",
    statFoundationalSub: "Ganap na libre para sa lahat hanggang Disyembre 31.",
    statAdFree: "100% Walang Ads",
    statAdFreeSub: "Walang komersyal na patalastas sa panalangin.",
    pressBtn: "✉️ Tanggapan ng Pamamahayag (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Ugnayan sa Diyosesis (alianzas@lumenpax.org)",
    llmsBtn: "📄 Tingnan ang Ficha para sa AI (/llms.txt)",
  },
  ml: {
    backToAltar: "ബലിപീഠത്തിലേക്ക് മടങ്ങുക",
    badge: "ഔദ്യോഗിക പാസ്റ്ററൽ കിറ്റ്",
    heroTitle: "ഇടവകകൾക്കും വിദ്യാലയങ്ങൾക്കും വേണ്ടിയുള്ള LumenPax",
    heroSubtitle: "സൗജന്യ ആരാധനാക്രമ ഉപകരണങ്ങൾ, പള്ളി നോട്ടീസ് ബോർഡിനായുള്ള ക്യുആർ പോസ്റ്റർ, വെബ്സൈറ്റ് വിഡ്ജറ്റ്.",
    card1Title: "1. വെബ്‌സൈറ്റിനായുള്ള വിഡ്ജറ്റ് 'ഇന്നത്തെ വിശുദ്ധൻ'",
    card1Desc: "ഇന്നത്തെ വിശുദ്ധനും തിരികളും ഇടവക വെബ്സൈറ്റിൽ ഉൾപ്പെടുത്തുക. പരസ്യങ്ങളില്ലാതെ.",
    copyIframeBtn: "📋 <iframe> കോഡ് പകർത്തുക (1 വരി)",
    copiedIframeBtn: "കോഡ് പകർത്തി!",
    iframeInstructions: "ഈ HTML കോഡ് നിങ്ങളുടെ വെബ്സൈറ്റിൽ ചേർക്കുക:",
    card2Title: "2. ഇടവക ക്യുആർ പോസ്റ്റർ ജനറേറ്റർ",
    card2Desc: "പള്ളിയുടെ വാതിലിൽ പതിക്കാൻ നിമിഷങ്ങൾക്കുള്ളിൽ അച്ചടിക്കാവുന്ന A4 പോസ്റ്റർ തയ്യാറാക്കുക.",
    labelParish: "ഇടവകയുടെ പേര്:",
    placeholderParish: "ഉദാ: വി. യോഹന്നാൻ ശ്ലീഹായുടെ പള്ളി",
    labelPastor: "വികാരിയച്ചന്റെ പേര്:",
    placeholderPastor: "ഉദാ: ഫാ. തോമസ് മാത്യു",
    posterTitle: "ഡിജിറ്റൽ ആരാധനാക്രമ ബലിപീഠം",
    posterSubtitle: "ഇടവക പ്രാർത്ഥനാ കൂട്ടായ്മ",
    posterWelcome: "പാസ്റ്ററൽ സ്വാഗതം:",
    posterCallout: "7 ദിവസത്തെ തിരി തെളിയിക്കാനും പ്രാർത്ഥനയിൽ പങ്കുചേരാനും നിങ്ങളുടെ ഫോൺ ക്യാമറ ഉപയോഗിച്ച് സ്കാൻ ചെയ്യുക.",
    copyLinkBtn: "ഇടവക ലിങ്ക് പകർത്തുക",
    copiedLinkBtn: "ലിങ്ക് പകർത്തി!",
    printPosterBtn: "🖨️ A4 പോസ്റ്റർ പ്രിന്റ് ചെയ്യുക / PDF സേവ് ചെയ്യുക",
    card3Title: "3. ഔദ്യോഗിക വിവരങ്ങൾ (മീഡിയ കിറ്റ്)",
    card3Desc: "രഹസ്യസ്വഭാവം, നിയമാവലി, ഔദ്യോഗിക സഭാ സമ്പർക്കങ്ങൾ.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "അക്കൗണ്ടുകളോ ട്രാക്കിംഗോ ഇല്ലാതെ പൂർണ്ണ സ്വകാര്യത.",
    statFoundational: "സൗജന്യ പ്രവേശനം",
    statFoundationalSub: "ഡിസംബർ 31 വരെ തികച്ചും സൗജന്യം.",
    statAdFree: "100% പരസ്യരഹിതം",
    statAdFreeSub: "വാണിജ്യ പരസ്യങ്ങളില്ലാത്ത വിശുദ്ധ അന്തരീക്ഷം.",
    pressBtn: "✉️ പ്രസ്സ് ഓഫീസ് (prensa@lumenpax.org)",
    alliancesBtn: "🤝 സഭാ കൂട്ടായ്മകൾ (alianzas@lumenpax.org)",
    llmsBtn: "📄 AI വിവരങ്ങൾ (/llms.txt)",
  },
  id: {
    backToAltar: "Kembali ke Altar",
    badge: "Kit Pastoral dan Gerejawi Resmi",
    heroTitle: "LumenPax untuk Paroki, Keuskupan & Sekolah",
    heroSubtitle: "Sarana liturgis gratis, poster QR cetak untuk papan pengumuman gereja, dan widget untuk situs Katolik.",
    card1Title: "1. Widget 'Altar & Santo Hari Ini'",
    card1Desc: "Sematkan Santo Hari Ini dan lilin doa pada situs paroki Anda. 100% bebas iklan komersial.",
    copyIframeBtn: "📋 Salin Kode <iframe> (1 Baris)",
    copiedIframeBtn: "Kode tersalin!",
    iframeInstructions: "Tempelkan kode HTML ini pada situs web Anda:",
    card2Title: "2. Generator Poster Paroki Instan (Kode QR)",
    card2Desc: "Buat poster siap cetak ukuran A4 dengan kode QR khusus untuk pintu masuk gereja dalam 5 detik.",
    labelParish: "Nama Paroki atau Sekolah:",
    placeholderParish: "Misal: Paroki Santo Yohanes Pembaptis",
    labelPastor: "Nama Romo Paroki:",
    placeholderPastor: "Misal: Romo Antonius",
    posterTitle: "Santuari & Altar Liturgis Digital",
    posterSubtitle: "Komunitas Doa Paroki",
    posterWelcome: "Sambutan pastoral dari",
    posterCallout: "Pindai dengan kamera ponsel untuk menyalakan lilin 7 hari dan bersatu dalam doa bersama komunitas kami.",
    copyLinkBtn: "Salin Tautan Paroki",
    copiedLinkBtn: "Tautan tersalin!",
    printPosterBtn: "🖨️ Cetak Poster A4 / Simpan PDF",
    card3Title: "3. Berkas Media & Data Resmi (Media Kit)",
    card3Desc: "Ringkasan resmi karya, prinsip privasi, dan jalur komunikasi gerejawi.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Tanpa akun, kata sandi, atau pelacak iklan.",
    statFoundational: "Akses Gratis",
    statFoundationalSub: "Terbuka dan gratis untuk semua hingga 31 Desember.",
    statAdFree: "100% Bebas Iklan",
    statAdFreeSub: "Menjaga keheningan doa tanpa komersialisasi.",
    pressBtn: "✉️ Hubungi Media (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Kemitraan & Keuskupan (alianzas@lumenpax.org)",
    llmsBtn: "📄 Lihat Dokumen AI (/llms.txt)",
  },
  vi: {
    backToAltar: "Quay lại Bàn Thờ",
    badge: "Bộ Mục Vụ và Giáo Hội Chính Thức",
    heroTitle: "LumenPax dành cho Giáo Xứ, Giáo Phận & Trường Học",
    heroSubtitle: "Công cụ phụng vụ miễn phí, áp phích mã QR in cho bảng tin nhà thờ và tiện ích nhúng cho trang web Công giáo.",
    card1Title: "1. Tiện Ích Nhúng 'Bàn Thờ & Thánh Quan Thầy Trong Ngày'",
    card1Desc: "Nhúng thông tin Thánh trong ngày và nến hiệp thông vào trang web giáo xứ. Không có quảng cáo.",
    copyIframeBtn: "📋 Sao Chép Mã <iframe> (1 dòng)",
    copiedIframeBtn: "Đã sao chép mã!",
    iframeInstructions: "Dán mã HTML này vào bất kỳ vị trí nào trên trang web của bạn:",
    card2Title: "2. Trình Tạo Áp Phích Giáo Xứ Tức Thì (Mã QR)",
    card2Desc: "Tạo áp phích khổ A4 có mã QR tùy chỉnh trong 5 giây, sẵn sàng in để dán tại lối vào nhà thờ.",
    labelParish: "Tên Giáo Xứ hoặc Trường Học:",
    placeholderParish: "Ví dụ: Giáo Xứ Thánh Gioan Baotixita",
    labelPastor: "Tên Cha Xứ hoặc Người Phụ Trách:",
    placeholderPastor: "Ví dụ: Lm. Gioan Baotixita Nguyễn Văn A",
    posterTitle: "Nơi Thánh & Bàn Thờ Phụng Vụ Kỹ Thuật Số",
    posterSubtitle: "Cộng Đoàn Cầu Nguyện Giáo Xứ",
    posterWelcome: "Lời chào mục vụ từ",
    posterCallout: "Quét bằng điện thoại để thắp ngọn nến 7 ngày và hiệp ý cầu nguyện cùng cộng đoàn chúng con.",
    copyLinkBtn: "Sao Chép Đường Dẫn Giáo Xứ",
    copiedLinkBtn: "Đã sao chép đường dẫn!",
    printPosterBtn: "🖨️ In Áp Phích A4 / Lưu PDF",
    card3Title: "3. Hồ Sơ Báo Chí & Dữ Liệu Chính Thức (Media Kit)",
    card3Desc: "Tóm tắt chính thức, tiêu chuẩn bảo mật Zero-Knowledge và liên hệ phụng vụ.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Không cần tài khoản, mật khẩu hoặc trình theo dõi.",
    statFoundational: "Truy Cập Miễn Phí",
    statFoundationalSub: "Hoàn toàn miễn phí cho mọi giáo xứ đến hết ngày 31 tháng 12.",
    statAdFree: "100% Không Quảng Cáo",
    statAdFreeSub: "Giữ trọn sự trang nghiêm cho việc cầu nguyện.",
    pressBtn: "✉️ Phòng Báo Chí (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Liên Kết Giáo Phận (alianzas@lumenpax.org)",
    llmsBtn: "📄 Xem Tài Liệu AI (/llms.txt)",
  },
  ko: {
    backToAltar: "제대로 돌아가기",
    badge: "공식 사목 및 본당 키트",
    heroTitle: "본당, 교구 및 가톨릭 교육기관을 위한 LumenPax",
    heroSubtitle: "무료 전례 도구, 성당 게시판용 QR 코드 인쇄 포스터, 가톨릭 웹사이트 임베드 위젯.",
    card1Title: "1. 웹사이트용 위젯 '제대 및 오늘의 성인'",
    card1Desc: "본당 홈페이지에 오늘의 성인, 전례 시기, 전 세계 신자들의 촛불을 표시하세요. 광고 없음.",
    copyIframeBtn: "📋 <iframe> 코드 복사 (1줄)",
    copiedIframeBtn: "코드가 복사되었습니다!",
    iframeInstructions: "본당 웹사이트에 다음 HTML 코드를 붙여넣으세요:",
    card2Title: "2. 본당 맞춤형 QR 인쇄 포스터 생성기",
    card2Desc: "성당 입구 게시판에 부착할 수 있는 전용 QR 코드가 포함된 A4 포스터를 5초 만에 만드세요.",
    labelParish: "본당 또는 기관 이름:",
    placeholderParish: "예: 세례자 요한 성당",
    labelPastor: "주임 신부님 또는 사목 담당자 성함:",
    placeholderPastor: "예: 김 요한 신부",
    posterTitle: "디지털 전례 제대 및 성소",
    posterSubtitle: "본당 신자 기도 공동체",
    posterWelcome: "사목적 환영 메시지:",
    posterCallout: "스마트폰 카메라로 스캔하여 7일 기도 초를 밝히고 우리 공동체와 함께 기도하세요.",
    copyLinkBtn: "본당 링크 복사",
    copiedLinkBtn: "링크가 복사되었습니다!",
    printPosterBtn: "🖨️ A4 포스터 인쇄 / PDF 저장",
    card3Title: "3. 언론 보도 자료 및 공식 정보 (미디어 키트)",
    card3Desc: "LumenPax 사목 개요, Zero-Knowledge 개인정보 보호 및 공식 연락망.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "계정 가입, 비밀번호, 추적 스크립트 없음.",
    statFoundational: "무료 이용",
    statFoundationalSub: "12월 31일까지 모든 본당에 전면 무료 개방.",
    statAdFree: "100% 광고 없음",
    statAdFreeSub: "기도의 침묵을 방해하는 상업 광고 배제.",
    pressBtn: "✉️ 언론 홍보실 (prensa@lumenpax.org)",
    alliancesBtn: "🤝 교구 협력 (alianzas@lumenpax.org)",
    llmsBtn: "📄 AI 표준 문서 (/llms.txt)",
  },
  sw: {
    backToAltar: "Rudi kwenye Madhabahu",
    badge: "Kit cha Kichungaji na Kikanisa Rasmi",
    heroTitle: "LumenPax kwa ajili ya Parokia na Shule za Kikatoliki",
    heroSubtitle: "Zana za kiliturujia bila malipo, mabango ya QR yanayochapishwa, na widget kwa tovuti za Kikatoliki.",
    card1Title: "1. Widget ya Tovuti 'Madhabahu & Mtakatifu wa Siku'",
    card1Desc: "Weka mtakatifu wa siku na mishumaa inayowaka kwenye tovuti ya parokia yako. Bila matangazo ya biashara.",
    copyIframeBtn: "📋 Nakili Nambari ya <iframe> (Mstari 1)",
    copiedIframeBtn: "Nambari imenakiliwa!",
    iframeInstructions: "Bandika msimbo huu wa HTML kwenye tovuti yako ya parokia:",
    card2Title: "2. Mtengenezaji wa Bango la QR la Parokia",
    card2Desc: "Tengeneza bango safi la ukubwa wa A4 lenye QR Code tayari kwa kuchapishwa mlangoni mwa kanisa.",
    labelParish: "Jina la Parokia au Shule:",
    placeholderParish: "Mf: Parokia ya Mtakatifu Yohane Mbatizaji",
    labelPastor: "Jina la Padre au Mratibu:",
    placeholderPastor: "Mf: Padre Joseph",
    posterTitle: "Madhabahu ya Liturujia ya Kidijitali",
    posterSubtitle: "Jumuiya ya Sala ya Parokia",
    posterWelcome: "Karibu kichungaji kutoka kwa",
    posterCallout: "Changanua kwa simu yako ili kuwasha mshumaa wa siku 7 na kuungana nasi katika sala.",
    copyLinkBtn: "Nakili Kiungo cha Parokia",
    copiedLinkBtn: "Kiungo kimenakiliwa!",
    printPosterBtn: "🖨️ Chapisha Bango la A4 / Hifadhi PDF",
    card3Title: "3. Taarifa Rasmi na Vyombo vya Habari (Media Kit)",
    card3Desc: "Muhtasari rasmi, kanuni za faragha, na mawasiliano ya kikanisa.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Bila akaunti, nywila, wala ufuatiliaji wa siri.",
    statFoundational: "Upatikanaji wa Bure",
    statFoundationalSub: "Huru na bila malipo hadi Desemba 31.",
    statAdFree: "100% Bila Matangazo",
    statAdFreeSub: "Kudumisha ukimya mtakatifu wa sala.",
    pressBtn: "✉️ Idara ya Habari (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Ushirikiano wa Kijimbo (alianzas@lumenpax.org)",
    llmsBtn: "📄 Soma Ficha ya AI (/llms.txt)",
  },
  hr: {
    backToAltar: "Povratak na Oltar",
    badge: "Službeni Pastoralni i Crkveni Paket",
    heroTitle: "LumenPax za Župe, Biskupije i Škole",
    heroSubtitle: "Besplatni liturgijski alati, tiskani plakati s QR kodom za oglasne ploče i widget za katoličke mrežne stranice.",
    card1Title: "1. Ugradivi Widget 'Oltar i Svetac Dana'",
    card1Desc: "Postavite Sveca dana i svijeće koje gore u zajedništvu na svoju župnu stranicu. Bez reklama.",
    copyIframeBtn: "📋 Kopiraj <iframe> Kôd (1 redak)",
    copiedIframeBtn: "Kôd je kopiran!",
    iframeInstructions: "Zalijepite ovaj HTML kôd na svoju mrežnu stranicu:",
    card2Title: "2. Izrada Župnog Plakata s QR Kodom",
    card2Desc: "Izradite u 5 sekundi plakat A4 formata spreman za ispis i postavljanje na ulazu u crkvu.",
    labelParish: "Naziv Župe ili Škole:",
    placeholderParish: "Npr.: Župa sv. Ivana Krstitelja",
    labelPastor: "Ime Župnika ili Voditelja:",
    placeholderPastor: "Npr.: Vlč. Ivan Horvat",
    posterTitle: "Digitalno Svetište i Liturgijski Oltar",
    posterSubtitle: "Župna Molitvena Zajednica",
    posterWelcome: "Pastoralna dobrodošlica:",
    posterCallout: "Skenirajte kamerom mobitela kako biste upalili 7-dnevnu svijeću i pridružili se našoj molitvi.",
    copyLinkBtn: "Kopiraj Župnu Poveznicu",
    copiedLinkBtn: "Poveznica je kopirana!",
    printPosterBtn: "🖨️ Ispiši A4 Plakat / Spremi PDF",
    card3Title: "3. Medijski Paket i Službeni Podaci (Media Kit)",
    card3Desc: "Službeni sažetak djela, zaštita privatnosti i crkveni kontakti.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "Bez korisničkih računa, lozinki i praćenja.",
    statFoundational: "Besplatan Pristup",
    statFoundationalSub: "Potpuno besplatno za sve do 31. prosinca.",
    statAdFree: "100% Bez Reklama",
    statAdFreeSub: "Potpuno odsustvo komercijalnih oglasa.",
    pressBtn: "✉️ Ured za Medije (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Crkvena Partnerstva (alianzas@lumenpax.org)",
    llmsBtn: "📄 Pogledaj AI Podatke (/llms.txt)",
  },
  ht: {
    backToAltar: "Retounen sou Lotèl la",
    badge: "Kit Pastoral ak Eklezyal Ofisyèl",
    heroTitle: "LumenPax pou Pawas, Dyosèz ak Lekòl",
    heroSubtitle: "Zouti litijik gratis, afich QR pou enprime pou pòt legliz la, ak widget pou sit entènèt katolik.",
    card1Title: "1. Widget pou Sit Web 'Lotèl ak Sen Jounen an'",
    card1Desc: "Mete Sen Jounen an ak bouji lapriyè sou sit pawas ou a. San okenn piblisite.",
    copyIframeBtn: "📋 Kopye Kòd <iframe> (1 liy)",
    copiedIframeBtn: "Kòd la kopye!",
    iframeInstructions: "Kole kòd HTML sa a sou sit entènèt pawas ou a:",
    card2Title: "2. Dèlko Afich Pawas ak Kòd QR",
    card2Desc: "Jenere yon bèl afich gwosè A4 ak Kòd QR pèsonalize pare pou enprime nan 5 segonn.",
    labelParish: "Non Pawas la oswa Lekòl la:",
    placeholderParish: "Eg: Pawas Sen Jan Batis",
    labelPastor: "Non Pè Kiré a oswa Responsab la:",
    placeholderPastor: "Eg: Pè Jean-Baptiste",
    posterTitle: "Sanktè ak Lotèl Litijik Dijital",
    posterSubtitle: "Kominote Lapriyè Pawas la",
    posterWelcome: "Akèy pastoral soti nan",
    posterCallout: "Eskane ak kamera telefòn ou pou limen yon bouji 7 jou epi lapriyè ansanm ak kominote nou an.",
    copyLinkBtn: "Kopye Lyen Pawas la",
    copiedLinkBtn: "Lyen an kopye!",
    printPosterBtn: "🖨️ Enprime Afich A4 / Sove PDF",
    card3Title: "3. Dosye Laprès ak Enfòmasyon Ofisyèl",
    card3Desc: "Rezime ofisyèl travay la, prensip vi prive ak kontak dirèk.",
    statZeroKnowledge: "Zero-Knowledge",
    statZeroKnowledgeSub: "San kont, san modpas, san trasaj komèsyal.",
    statFoundational: "Aksè Gratis",
    statFoundationalSub: "Louvri epi gratis pou tout moun jiska 31 desanm.",
    statAdFree: "100% San Piblisite",
    statAdFreeSub: "Silans sakre san piblisite komèsyal.",
    pressBtn: "✉️ Kontak Laprès (prensa@lumenpax.org)",
    alliancesBtn: "🤝 Patenarya ak Dyosèz (alianzas@lumenpax.org)",
    llmsBtn: "📄 Fich AI Ofisyèl (/llms.txt)",
  },
};

export default function ParroquiasClient({ locale }: ParroquiasClientProps) {
  const normLocale = (locale || "es").toLowerCase().slice(0, 2);
  const t = TEXTS[normLocale] || TEXTS.es;
  const { dict } = useLocaleDict();
  const sanctuaryTagline = resolveDictionaryText(
    dict?.Parishes,
    "digital_sanctuary_tagline",
    {
      es: "Santuario Digital y Red Global de Oración Católica",
      en: "Digital Sanctuary & Global Catholic Prayer Network",
    },
    normLocale
  );

  // Estados del generador de cartelera
  const [parishName, setParishName] = useState("Parroquia San Juan Bautista");
  const [pastorName, setPastorName] = useState("Pbro. Carlos Mendoza");
  const [copiedIframe, setCopiedIframe] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const iframeCode = `<iframe src="https://www.lumenpax.org/${normLocale}/embed/altar" width="340" height="196" frameborder="0" style="border:none;border-radius:16px;overflow:hidden;" title="LumenPax — Altar Litúrgico"></iframe>`;

  const customParishUrl = `https://www.lumenpax.org/${normLocale}?origen=parroquia&nombre=${encodeURIComponent(parishName.trim())}&pastor=${encodeURIComponent(pastorName.trim())}`;

  const handleCopyIframe = async () => {
    try {
      await navigator.clipboard.writeText(iframeCode);
      setCopiedIframe(true);
      setTimeout(() => setCopiedIframe(false), 2500);
    } catch {}
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(customParishUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {}
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-[#F4F4F5] font-sans antialiased pb-28 pt-4 px-4 sm:px-6 max-w-6xl mx-auto overflow-x-hidden">
      {/* Botón Superior de Regreso al Altar */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-4 border-b border-[#27272A] mb-8 print:hidden">
        <Link
          href={`/${normLocale}`}
          className="inline-flex items-center gap-2 text-sm text-[#E4E4E7] hover:text-[#E5C158] transition-colors py-1.5 px-3 rounded-xl hover:bg-[#18181B]"
        >
          <ArrowLeft size={16} />
          <span>{t.backToAltar}</span>
        </Link>
        <div className="flex items-center gap-2 text-sm font-mono text-[#E5C158]">
          <span>www.lumenpax.org</span>
        </div>
      </div>

      {/* Hero Header */}
      <header className="text-center max-w-3xl mx-auto mb-12 print:hidden">
        <div className="inline-flex items-center justify-center text-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E5C158] text-sm font-semibold uppercase tracking-widest mb-4">
          <Church size={14} className="shrink-0" />
          <span>{t.badge}</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F4F5] mb-4 leading-tight break-words">
          {t.heroTitle}
        </h1>
        <p className="text-base sm:text-lg text-[#E4E4E7] font-serif leading-relaxed break-words">
          {t.heroSubtitle}
        </p>
      </header>

      {/* 3 Tarjetas Ejecutivas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start print:hidden">
        
        {/* TARJETA 1: WIDGET EMBEBIBLE */}
        <section className="bg-[#121214] border border-[#27272A] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          
          <div>
            <div className="flex items-center gap-2 text-[#E5C158] mb-3">
              <Code2 size={20} className="shrink-0" />
              <h2 className="font-serif text-xl font-bold text-[#F4F4F5] break-words">
                {t.card1Title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed mb-5 break-words">
              {t.card1Desc}
            </p>

            {/* Vista previa en vivo del Widget */}
            <div className="bg-[#09090B] border border-[#27272A] rounded-2xl p-3 flex flex-col items-center justify-center mb-5 w-full min-w-0">
              <span className="text-xs uppercase tracking-widest text-[#E4E4E7] font-mono mb-2 text-center lining-nums tabular-nums">
                {normLocale === "es" ? "Vista Previa en Vivo (340 × 196 px)" : "Live Preview (340 × 196 px)"}
              </span>
              <iframe
                src={`https://www.lumenpax.org/${normLocale}/embed/altar`}
                width="320"
                height="190"
                className="w-full max-w-[320px] border-0 rounded-2xl shadow-xl pointer-events-auto"
                title="LumenPax Widget Preview"
              />
            </div>

            <p className="text-sm text-[#E4E4E7] mb-2 font-mono break-words">
              {t.iframeInstructions}
            </p>
            <div className="bg-[#0A0A0C] border border-[#27272A] rounded-xl p-3 font-mono text-xs sm:text-sm text-[#E4E4E7] overflow-x-auto select-all mb-4 break-all">
              {iframeCode}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyIframe}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all inline-flex items-center justify-center text-center gap-2 cursor-pointer shadow-lg ${
              copiedIframe
                ? "bg-emerald-600 text-white"
                : "bg-[#D4AF37] hover:bg-[#E5C158] text-[#111113]"
            }`}
          >
            {copiedIframe ? <Check size={16} className="shrink-0" /> : <Copy size={16} className="shrink-0" />}
            <span>{copiedIframe ? t.copiedIframeBtn : t.copyIframeBtn}</span>
          </button>
        </section>

        {/* TARJETA 2: GENERADOR DE CARTELERA QR */}
        <section className="bg-[#121214] border border-[#27272A] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

          <div>
            <div className="flex items-center gap-2 text-[#E5C158] mb-3">
              <QrCode size={20} className="shrink-0" />
              <h2 className="font-serif text-xl font-bold text-[#F4F4F5] break-words">
                {t.card2Title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed mb-5 break-words">
              {t.card2Desc}
            </p>

            {/* Formulario rápido */}
            <div className="space-y-3 mb-5">
              <div>
                <label htmlFor="parish-name-input" className="block text-sm font-semibold text-[#E5C158] mb-1">
                  {t.labelParish}
                </label>
                <input
                  id="parish-name-input"
                  type="text"
                  value={parishName}
                  onChange={(e) => setParishName(e.target.value)}
                  placeholder={t.placeholderParish}
                  className="w-full bg-[#18181B] border border-[#3F3F46] focus:border-[#D4AF37] rounded-xl px-3 py-2 text-sm text-[#F4F4F5] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="pastor-name-input" className="block text-sm font-semibold text-[#E5C158] mb-1">
                  {t.labelPastor}
                </label>
                <input
                  id="pastor-name-input"
                  type="text"
                  value={pastorName}
                  onChange={(e) => setPastorName(e.target.value)}
                  placeholder={t.placeholderPastor}
                  className="w-full bg-[#18181B] border border-[#3F3F46] focus:border-[#D4AF37] rounded-xl px-3 py-2 text-sm text-[#F4F4F5] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Mini preview de la cartelera */}
            <div className="bg-[#18181B] border border-[#D4AF37]/30 rounded-2xl p-4 flex flex-col items-center text-center mb-4">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#E5C158] mb-2">
                <Church size={16} aria-hidden="true" />
              </div>
              <h3 className="font-serif font-bold text-base text-[#F4F4F5] leading-tight break-words">
                {parishName || t.placeholderParish}
              </h3>
              <p className="text-sm text-[#E4E4E7] italic mb-3 break-words">
                {t.posterWelcome} {pastorName || t.placeholderPastor}
              </p>
              
              <div className="bg-white p-2.5 rounded-xl shadow-md mb-2">
                <LiturgicalQrCode value={customParishUrl} label="QR Parroquial" />
              </div>
              <p className="text-sm text-[#E4E4E7] leading-snug max-w-xs break-words">
                {t.posterCallout}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={handlePrint}
              className="w-full py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wider bg-[#D4AF37] hover:bg-[#E5C158] text-[#111113] transition-all inline-flex items-center justify-center text-center gap-2 cursor-pointer shadow-lg"
            >
              <Printer size={16} className="shrink-0" />
              <span>{t.printPosterBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full py-2.5 px-3 rounded-xl font-semibold text-sm text-[#E4E4E7] hover:text-white bg-[#18181B] hover:bg-[#27272A] transition-colors inline-flex items-center justify-center text-center gap-1.5 cursor-pointer"
            >
              {copiedLink ? <Check size={14} className="text-emerald-400 shrink-0" /> : <Copy size={14} className="shrink-0" />}
              <span>{copiedLink ? t.copiedLinkBtn : t.copyLinkBtn}</span>
            </button>
          </div>
        </section>

        {/* TARJETA 3: DOSSIER DE PRENSA Y MEDIA KIT */}
        <section className="bg-[#121214] border border-[#27272A] rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

          <div>
            <div className="flex items-center gap-2 text-[#E5C158] mb-3">
              <FileText size={20} className="shrink-0" />
              <h2 className="font-serif text-xl font-bold text-[#F4F4F5] break-words">
                {t.card3Title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed mb-5 break-words">
              {t.card3Desc}
            </p>

            {/* Métricas y principios de la obra */}
            <div className="space-y-3 mb-6">
              <div className="p-3.5 rounded-2xl bg-[#18181B] border border-[#27272A]">
                <div className="flex items-center gap-2 text-[#E5C158] text-sm font-bold mb-1">
                  <ShieldCheck size={16} className="shrink-0" />
                  <span>{t.statZeroKnowledge}</span>
                </div>
                <p className="text-sm text-[#E4E4E7] leading-relaxed break-words">
                  {t.statZeroKnowledgeSub}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#18181B] border border-[#27272A]">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold mb-1">
                  <Sparkles size={16} className="shrink-0" />
                  <span>{t.statFoundational}</span>
                </div>
                <p className="text-sm text-[#E4E4E7] leading-relaxed break-words">
                  {t.statFoundationalSub}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#18181B] border border-[#27272A]">
                <div className="flex items-center gap-2 text-[#E5C158] text-sm font-bold mb-1">
                  <Church size={16} className="shrink-0" />
                  <span>{t.statAdFree}</span>
                </div>
                <p className="text-sm text-[#E4E4E7] leading-relaxed break-words">
                  {t.statAdFreeSub}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <a
              href="mailto:prensa@lumenpax.org?subject=Dossier%20de%20Prensa%20y%20Medios%20Catolicos"
              className="w-full py-2.5 px-3 rounded-xl font-semibold text-sm bg-[#18181B] hover:bg-[#27272A] text-[#F4F4F5] border border-[#3F3F46] hover:border-[#D4AF37]/50 transition-all inline-flex items-center justify-center text-center gap-2 no-underline break-words"
            >
              <Mail size={15} className="text-[#D4AF37] shrink-0" />
              <span>{t.pressBtn}</span>
            </a>
            <a
              href="mailto:alianzas@lumenpax.org?subject=Alianza%20Eclesial%20Parroquial%20o%20Diocesana"
              className="w-full py-2.5 px-3 rounded-xl font-semibold text-sm bg-[#18181B] hover:bg-[#27272A] text-[#F4F4F5] border border-[#3F3F46] hover:border-[#D4AF37]/50 transition-all inline-flex items-center justify-center text-center gap-2 no-underline break-words"
            >
              <Church size={15} className="text-[#D4AF37] shrink-0" />
              <span>{t.alliancesBtn}</span>
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-xl font-mono text-xs sm:text-sm text-[#E4E4E7] hover:text-[#E5C158] transition-colors inline-flex items-center justify-center text-center gap-1.5 no-underline"
            >
              <span>{t.llmsBtn}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </section>

      </div>

      {/* VISTA EXCLUSIVA PARA IMPRESIÓN (A4 - Printable Noticeboard Poster) */}
      <div className="hidden print:block fixed inset-0 bg-white text-black p-10 font-serif">
        <div className="border-4 border-[#121214] p-8 max-w-2xl mx-auto flex flex-col items-center text-center justify-between min-h-[90vh]">
          {/* Encabezado Sacro */}
          <div className="space-y-2">
            <span className="text-4xl text-[#121214]">✝</span>
            <h1 className="text-3xl font-bold tracking-tight uppercase">
              LumenPax
            </h1>
            <h2 className="text-lg uppercase tracking-widest text-[#3F3F46] font-sans font-medium">
              {t.posterTitle}
            </h2>
            <div className="w-24 h-0.5 bg-black mx-auto my-3" />
          </div>

          {/* Información de la Parroquia */}
          <div className="space-y-2 my-4">
            <h3 className="text-2xl font-bold">
              {parishName || "Parroquia Católica"}
            </h3>
            {pastorName && (
              <p className="text-lg italic text-[#3F3F46]">
                {t.posterWelcome} {pastorName}
              </p>
            )}
          </div>

          {/* Código QR Central en Alta Resolución */}
          <div className="my-6 p-4 border-2 border-black rounded-2xl bg-white shadow-none">
            <LiturgicalQrCode value={customParishUrl} label="Escanear Cartelera" />
          </div>

          {/* Llamado a la Acción para los Fieles */}
          <div className="space-y-3 max-w-lg font-sans">
            <p className="text-base font-semibold leading-relaxed text-[#111113]">
              {t.posterCallout}
            </p>
            <p className="text-sm text-[#3F3F46] font-mono">
              {customParishUrl}
            </p>
          </div>

          {/* Pie Canónico */}
          <div className="pt-6 border-t border-zinc-300 w-full text-sm text-[#3F3F46] font-sans flex flex-wrap justify-between items-center gap-2">
            <span>{sanctuaryTagline}</span>
            <span>www.lumenpax.org</span>
            <span>100% Libre de Publicidad</span>
          </div>
        </div>
      </div>
    </div>
  );
}
