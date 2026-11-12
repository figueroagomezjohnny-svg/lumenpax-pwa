"use client";

import React, { useState } from "react";
import { X, Shield, Crown, Check, Flame } from "lucide-react";

interface SanctuaryGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
}

interface GuideContent {
  title: string;
  subtitle: string;
  tabs: {
    altar: string;
    free: string;
    custody: string;
  };
  block1: {
    title: string;
    items: {
      title: string;
      desc: string;
      icon: string;
    }[];
  };
  block2: {
    title: string;
    tag: string;
    desc: string;
    features: string[];
    note: string;
  };
  block3: {
    title: string;
    tag: string;
    features: string[];
    clarificationTitle: string;
    clarificationText: string;
  };
  closeBtn: string;
}

const GUIDE_TRANSLATIONS: Record<string, GuideContent> = {
  es: {
    title: "Guía del Santuario y Beneficios",
    subtitle: "Cómo habitar tu Altar Personal y comprender los dones de LumenPax",
    tabs: {
      altar: "1. Habitar el Altar",
      free: "2. Acceso Libre",
      custody: "3. Custodia & Llaves",
    },
    block1: {
      title: "Cómo habitar tu Altar",
      items: [
        {
          title: "Hornacinas del Altar",
          desc: "Toca la imagen del Santo Patrono o de la Advocación Mariana para elegir tus intercesores personales en cualquier momento.",
          icon: "🕊️",
        },
        {
          title: "El Cirio de Oración",
          desc: "Mantén presionado 2 segundos para encender tu luz consagrada a una intención en silencio y reverencia.",
          icon: "🕯️",
        },
        {
          title: "Audio con Pantalla Apagada",
          desc: "Al rezar con Audio Coral, puedes apagar o bloquear la pantalla de tu teléfono para ahorrar batería y evitar distracciones.",
          icon: "🎧",
        },
        {
          title: "Instalar en tu Pantalla de Inicio",
          desc: "Instala LumenPax desde el menú de tu navegador (PWA) para entrar en 1 segundo a pantalla completa, sin barras de dirección.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Acceso 100% Libre y Permanente",
      tag: "Para todos los fieles • Sin cuentas ni publicidad",
      desc: "LumenPax no tiene barreras comerciales, anuncios ni muros de pago para la oración esencial. Todo fiel católico tiene acceso irrestricto a:",
      features: [
        "Altar personalizable con Santo Patrono y Advocación Mariana",
        "Cirio de Oración encendido durante 7 días",
        "Santo Rosario y Coronilla de la Divina Misericordia táctiles con Modo Guía paso a paso",
        "Novenas litúrgicas completas sin límite",
        "Santoral con más de 220 devociones y oraciones oficiales",
        "Descarga de Estampas Devocionales (2:3) y Fondos de Altar (9:16)",
        "Registro de intenciones personales guardadas con estricta privacidad",
      ],
      note: "Sin crear contraseñas ni ceder tu correo electrónico. Tu devoción pertenece a Dios.",
    },
    block3: {
      title: "Sostenimiento Voluntario e Invitaciones Fraternas",
      tag: "Sostenimiento Fraterno & Comunión Familiar",
      features: [
        "Audio Coral continuo con pantalla activa (Rosario, Catecismo y Salmos)",
        "Lámpara Votiva continua en el Altar",
        "Devocionario del Alba y Ocaso (rutinas litúrgicas de Mañana y Noche)",
        "Círculos Cerrados de Oración compartidos para intenciones familiares",
        "Modo Sin Conexión (Offline) para rezar en monasterios o en viaje",
        "Descargas exclusivas: Fondo Móvil HD Lockscreen (1080×2400) y Estampas Litúrgicas",
      ],
      clarificationTitle: "Aclaratoria Institucional de la Iniciativa:",
      clarificationText: "LumenPax se encuentra en Versión Beta 3.1. El 100% de las funciones del santuario son de acceso libre y universal. El módulo de donaciones permanece cerrado hasta la Versión 1.0. Cualquier usuario puede generar invitaciones fraternas ilimitadas para familiares y comunidad sin costo ni obligación.",
    },
    closeBtn: "Entendido, volver a la oración",
  },
  en: {
    title: "Sanctuary Guide & Benefits",
    subtitle: "How to dwell in your Personal Altar and understand the gifts of LumenPax",
    tabs: {
      altar: "1. Dwelling at the Altar",
      free: "2. Free Access",
      custody: "3. Custodians & Keys",
    },
    block1: {
      title: "How to dwell in your Personal Altar",
      items: [
        {
          title: "Altar Niches",
          desc: "Tap the image of the Patron Saint or Marian Devotion to choose your personal intercessors at any time.",
          icon: "🕊️",
        },
        {
          title: "The Prayer Candle",
          desc: "Hold down for 2 seconds to light your consecrated flame dedicated to a silent intention with reverence.",
          icon: "🕯️",
        },
        {
          title: "Screen-Off Audio",
          desc: "When praying with Choral Audio, you can lock your phone screen to save battery and avoid digital distractions.",
          icon: "🎧",
        },
        {
          title: "Install to Home Screen",
          desc: "Install LumenPax from your browser menu (PWA) to enter in 1 second in immersive full-screen without address bars.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "100% Free & Permanent Access",
      tag: "For all faithful • No accounts, no ads",
      desc: "LumenPax has no commercial walls, advertisements, or paywalls for essential prayer. Every Catholic faithful enjoys unrestricted access to:",
      features: [
        "Personalizable Altar with Patron Saint and Marian Devotion",
        "Prayer Candle active for 7 days",
        "Tactile Holy Rosary & Divine Mercy Chaplet with step-by-step Guide Mode",
        "Full liturgical Novenas without limits",
        "Saints Catalog with over 220 devotions and official prayers",
        "Holy Card downloads (2:3) and Altar Wallpapers (9:16)",
        "Personal intentions kept in strict on-device privacy",
      ],
      note: "No passwords required, no email collected. Your devotion belongs to God.",
    },
    block3: {
      title: "Voluntary Stewardship & Fraternal Invitations",
      tag: "Fraternal Stewardship & Family Communion",
      features: [
        "Continuous active-screen Choral Audio (Rosary, Catechism, and Psalms)",
        "Perpetual Votive Lamp on the Altar",
        "Morning & Evening Devotional prayer routines",
        "Private Closed Prayer Circles shared with family",
        "Offline Mode for monasteries, flights, and retreats",
        "Exclusive downloads: HD Lockscreen Wallpaper (1080×2400) & Liturgical Cards",
      ],
      clarificationTitle: "Institutional Clarification of the Stewardship Initiative:",
      clarificationText: "LumenPax is currently in Beta 3.1 Version. 100% of sanctuary tools are completely free and universal. The donation module remains closed until Version 1.0. Any user can generate unlimited fraternal invitations for family and community at no cost.",
    },
    closeBtn: "Understood, return to prayer",
  },
  pt: {
    title: "Guia do Santuário e Benefícios",
    subtitle: "Como habitar o seu Altar Pessoal e compreender as graças do LumenPax",
    tabs: {
      altar: "1. Habitar o Altar",
      free: "2. Acesso Gratuito",
      custody: "3. Custódia e Chaves",
    },
    block1: {
      title: "Como habitar o seu Altar Pessoal",
      items: [
        {
          title: "Nichos do Altar",
          desc: "Toque na imagem do Santo Padroeiro ou da Devoção Mariana para escolher os seus intercessores pessoais a qualquer momento.",
          icon: "🕊️",
        },
        {
          title: "O Círio de Oração",
          desc: "Mantenha pressionado por 2 segundos para acender a sua luz consagrada a uma intenção em silêncio e reverência.",
          icon: "🕯️",
        },
        {
          title: "Áudio com Ecrã Desligado",
          desc: "Ao orar com Áudio Coral, pode bloquear o telemóvel para poupar bateria e evitar distrações.",
          icon: "🎧",
        },
        {
          title: "Instalar no Ecrã Principal",
          desc: "Instale o LumenPax pelo navegador (PWA) para entrar em 1 segundo em ecrã total sem barras de navegação.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Acesso 100% Livre e Permanente",
      tag: "Para todos os fiéis • Sem anúncios nem contas",
      desc: "O LumenPax não possui barreiras comerciais nem publicidade. Todo fiel tem livre acesso a:",
      features: [
        "Altar personalizável com Padroeiro e Devoção Mariana",
        "Círio de Oração aceso por 7 dias",
        "Santo Rosário e Terço da Misericórdia com Modo Guia",
        "Novenas litúrgicas completas sem limites",
        "Santoral com mais de 220 devoções e orações oficiais",
        "Descarregamento de Estampas (2:3) e Fundos (9:16)",
        "Registo de intenções pessoais com máxima privacidade",
      ],
      note: "Sem necessidade de emails ou senhas. A sua oração pertence a Deus.",
    },
    block3: {
      title: "Sustento Voluntário e Convites Fraternos",
      tag: "Sustento Fraterno e Comunhão Familiar",
      features: [
        "Áudio Coral contínuo com tela ativa (Rosário, Catecismo e Salmos)",
        "Lâmpada Votiva contínua no Altar",
        "Devocionário da Manhã e Noite",
        "Círculos Fechados de Oração para partilhar com a família",
        "Modo Offline para oração em retiro",
        "Descarregamentos exclusivos: Fundo HD Lockscreen (1080×2400) e Estampas Litúrgicas",
      ],
      clarificationTitle: "Esclarecimento Institucional da Iniciativa:",
      clarificationText: "LumenPax está em Versão Beta 3.1. 100% das ferramentas do santuário são livres e de acesso universal. O módulo de doações permanece fechado até a Versão 1.0. Qualquer fiel pode compartilhar convites fraternos ilimitados sem custos.",
    },
    closeBtn: "Compreendido, voltar à oração",
  },
  it: {
    title: "Guida del Santuario e Benefici",
    subtitle: "Come abitare il tuo Altare Personale e comprendere i doni di LumenPax",
    tabs: {
      altar: "1. Abitare l'Altare",
      free: "2. Accesso Libero",
      custody: "3. Custodia e Chiavi",
    },
    block1: {
      title: "Come abitare il tuo Altare",
      items: [
        {
          title: "Nicchie dell'Altare",
          desc: "Tocca l'immagine del Santo Patrono o dell'Avvocazione Mariana per scegliere i tuoi intercessori personali in qualsiasi momento.",
          icon: "🕊️",
        },
        {
          title: "Il Cero di Preghiera",
          desc: "Tieni premuto per 2 secondi per accendere la tua luce dedicata a un'intenzione in silenzio e devozione.",
          icon: "🕯️",
        },
        {
          title: "Audio a Schermo Spento",
          desc: "Pregando con l'Audio Corale, puoi bloccare lo schermo del telefono per risparmiare batteria ed evitare distrazioni.",
          icon: "🎧",
        },
        {
          title: "Installa sulla Schermata Home",
          desc: "Installa LumenPax dal menu del browser (PWA) per entrare in 1 secondo a schermo intero senza barre d'indirizzo.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Accesso 100% Libero e Permanente",
      tag: "Per tutti i fedeli • Senza annunci né registrazioni",
      desc: "LumenPax non ha barriere commerciali né pubblicità. Ogni fedele cattolico ha pieno accesso a:",
      features: [
        "Altare personalizzabile con Santo Patrono e Madonna",
        "Cero di Preghiera acceso per 7 giorni",
        "Santo Rosario e Coroncina della Divina Misericordia con Modo Guida",
        "Novenari completi senza limiti",
        "Santorale con oltre 220 devozioni e orazioni ufficiali",
        "Download di Immaginette (2:3) e Sfondi dell'Altare (9:16)",
        "Intenzioni personali custodite con rigorosa privacy",
      ],
      note: "Senza password né cessione di email. La tua devozione appartiene a Dio.",
    },
    block3: {
      title: "Sostegno Volontario e Inviti Fraterni",
      tag: "Sostegno Fraterno e Comunione Familiare",
      features: [
        "Audio Corale continuo in sottofondo (Rosario, Catechismo e Salmi)",
        "Lampada Votiva continua sull'Altare",
        "Devozionario dell'Alba e del Tramonto (Mattina e Sera)",
        "Circoli Chiusi di Preghiera per la famiglia",
        "Modalità Offline per pregare ovunque",
        "Download esclusivi: Sfondo HD Lockscreen (1080×2400) e Stampe Liturgiche",
      ],
      clarificationTitle: "Chiarimento Istituzionale dell'Iniziativa:",
      clarificationText: "LumenPax si trova in Versione Beta 3.1. Il 100% delle funzioni del santuario è gratuito e universale. Il modulo donazioni rimane chiuso fino alla Versione 1.0. Chiunque può condividere inviti fraterni illimitati senza costi.",
    },
    closeBtn: "Ho capito, torna alla preghiera",
  },
  fr: {
    title: "Guide du Sanctuaire et Bienfaits",
    subtitle: "Comment habiter votre Autel Personnel et comprendre les dons de LumenPax",
    tabs: {
      altar: "1. Habiter l'Autel",
      free: "2. Accès Libre",
      custody: "3. Gardiens et Clés",
    },
    block1: {
      title: "Comment habiter votre Autel Personnel",
      items: [
        {
          title: "Niches de l'Autel",
          desc: "Touchez l'image du Saint Patron ou de la Vierge Marie pour choisir vos intercesseurs personnels à tout moment.",
          icon: "🕊️",
        },
        {
          title: "Le Cierge de Prière",
          desc: "Maintenez appuyé pendant 2 secondes pour allumer votre lumière consacrée à une intention en silence.",
          icon: "🕯️",
        },
        {
          title: "Audio avec Écran Éteint",
          desc: "En priant avec l'Audio Choral, vous pouvez verrouiller votre téléphone pour économiser la batterie sans distraction.",
          icon: "🎧",
        },
        {
          title: "Installer sur l'Écran d'Accueil",
          desc: "Installez LumenPax depuis le menu de votre navigateur (PWA) pour y accéder en 1 seconde en plein écran.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Accès 100% Libre et Permanent",
      tag: "Pour tous les fidèles • Sans publicité ni compte",
      desc: "LumenPax ne comporte aucun obstacle commercial ni publicité. Chaque fidèle bénéficie d'un accès sans restriction à :",
      features: [
        "Autel personnalisable avec Saint Patron et Vierge Marie",
        "Cierge de Prière allumé pendant 7 jours",
        "Saint Rosaire et Chapelet de la Miséricorde avec Mode Guide",
        "Neuvaines complètes sans aucune limite",
        "Sanctoral de plus de 220 dévotions et prières officielles",
        "Téléchargement d'Images Pieuses (2:3) et Fonds d'Autel (9:16)",
        "Intentions personnelles conservées en toute confidentialité",
      ],
      note: "Aucun mot de passe ni adresse courriel requis. Votre prière appartient à Dieu.",
    },
    block3: {
      title: "Gardiens (10 $/mois), Clés et Pays en Crise",
      tag: "Soutien Fraternel et Communion Familiale",
      features: [
        "Audio Choral continu en arrière-plan (Chapelet, Catéchisme et Psaumes)",
        "Lampe Votive continue sur l'Autel",
        "Dévotionnaire du Matin et du Soir",
        "Cercles Fermés de Prière partagés en famille",
        "Mode Hors Ligne pour prier en voyage ou en retraite",
        "Téléchargements exclusifs : Fond HD Lockscreen (1080×2400) et Estampes Liturgiques",
      ],
      clarificationTitle: "Précision Institutionnelle de l'Initiative :",
      clarificationText: "LumenPax est en Version Bêta 3.1. 100% des outils du sanctuaire sont gratuits et universels. Le module de don reste fermé jusqu'à la Version 1.0. Tout fidèle peut partager des invitations fraternelles illimitées sans aucun coût.",
    },
    closeBtn: "Bien compris, retourner à la prière",
  },
  pl: {
    title: "Przewodnik po Sanktuarium i Łaski",
    subtitle: "Jak modlić się przy Ołtarzu Osobistym i poznawać dary LumenPax",
    tabs: {
      altar: "1. Ołtarz Osobisty",
      free: "2. Dostęp Wolny",
      custody: "3. Kustosze i Klucze",
    },
    block1: {
      title: "Jak modlić się przy Ołtarzu",
      items: [
        {
          title: "Wnęki Ołtarza",
          desc: "Dotknij wizerunku Świętego Patrona lub Matki Bożej, aby wybrać orędowników w modlitwie w dowolnym momencie.",
          icon: "🕊️",
        },
        {
          title: "Świeca Modlitewna",
          desc: "Przytrzymaj przez 2 sekundy, aby w milczeniu i skupieniu zapalić światło poświęcone intencji.",
          icon: "🕯️",
        },
        {
          title: "Dźwięk przy Wyłączonym Ekranie",
          desc: "Modląc się z Chórem, możesz zablokować telefon, aby oszczędzać baterię i unikać rozproszeń.",
          icon: "🎧",
        },
        {
          title: "Dodaj do Ekranu Głównego",
          desc: "Zainstaluj LumenPax z przeglądarki (PWA), aby uruchamiać aplikację w 1 sekundę na pełnym ekranie.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Dostęp 100% Wolny i Trwały",
      tag: "Dla wszystkich wiernych • Bez reklam i logowania",
      desc: "LumenPax nie zawiera żadnych barier komercyjnych ani reklam. Każdy wierny ma pełny dostęp do:",
      features: [
        "Ołtarz z Patronem i wizerunkiem Matki Bożej",
        "Świeca Modlitewna płonąca przez 7 dni",
        "Różaniec i Koronka do Miłosierdzia Bożego z Trybem Przewodnika",
        "Kompletne Nowenny bez ograniczeń",
        "Kalendarz Świętych z ponad 220 nabożeństwami",
        "Pobieranie obrazków (2:3) i tapet ołtarzowych (9:16)",
        "Osobiste intencje chronione pełną prywatnością",
      ],
      note: "Bez haseł i bez podawania adresu e-mail. Twoja modlitwa należy do Boga.",
    },
    block3: {
      title: "Dobrowolne Wsparcie i Braterskie Zaproszenia",
      tag: "Wsparcie Braterskie i Wspólnota Rodzinna",
      features: [
        "Śpiew chóralny w tle (Różaniec, Katechizm i Psalmy)",
        "Wieczna lampka wotywna na Ołtarzu",
        "Modlitewnik Poranny i Wieczorny",
        "Prywatne Kręgi Modlitewne dla rodziny",
        "Tryb Offline bez dostępu do sieci",
        "Ekskluzywne tapety HD Lockscreen (1080×2400) i grafiki liturgiczne",
      ],
      clarificationTitle: "Wyjaśnienie Instytucjonalne Inicjatywy:",
      clarificationText: "LumenPax znajduje się w Wersji Beta. 100% narzędzi sanktuarium jest bezpłatnych i uniwersalnych. Moduł darowizn pozostaje zamknięty do Wersji 1.0. Każdy użytkownik może dzielić się nielimitowanymi zaproszeniami braterskimi bez opłat.",
    },
    closeBtn: "Rozumiem, wracam do modlitwy",
  },
  de: {
    title: "Leitfaden für das Heiligtum & Gaben",
    subtitle: "Wie Sie an Ihrem persönlichen Altar verweilen und LumenPax nutzen",
    tabs: {
      altar: "1. Am Altar verweilen",
      free: "2. Freier Zugang",
      custody: "3. Kustoden & Schlüssel",
    },
    block1: {
      title: "Wie Sie an Ihrem Altar verweilen",
      items: [
        {
          title: "Altarnischen",
          desc: "Tippen Sie auf das Bild des Schutzpatrons oder der Gottesmutter, um jederzeit Fürsprecher zu wählen.",
          icon: "🕊️",
        },
        {
          title: "Die Gebetskerze",
          desc: "Halten Sie 2 Sekunden lang gedrückt, um in Stille und Ehrfurcht ein Licht für ein Anliegen zu entzünden.",
          icon: "🕯️",
        },
        {
          title: "Audio bei ausgeschaltetem Bildschirm",
          desc: "Beim Chorgebet können Sie das Telefon sperren, um Akku zu sparen und Ablenkungen zu vermeiden.",
          icon: "🎧",
        },
        {
          title: "Zum Startbildschirm hinzufügen",
          desc: "Installieren Sie LumenPax über das Browsermenü (PWA) für sekundenschnellen Vollbildzugriff.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "100% Freier und dauerhafter Zugang",
      tag: "Für alle Gläubigen • Ohne Werbung und Konten",
      desc: "LumenPax hat keine kommerziellen Hürden. Jeder Gläubige hat freien Zugang zu:",
      features: [
        "Personalisierbarer Altar mit Patron und Marienbild",
        "Gebetskerze, die 7 Tage lang brennt",
        "Heiliger Rosenkranz & Barmherzigkeitsrosenkranz mit Schritt-für-Schritt-Führung",
        "Vollständige Novenen ohne Begrenzung",
        "Heiligenkalender mit über 220 Andachten und Gebeten",
        "Download von Andachtsbildern (2:3) und Altarbildern (9:16)",
        "Persönliche Gebetsanliegen mit strengem Datenschutz",
      ],
      note: "Keine Passwörter, keine E-Mails. Ihre Andacht gehört Gott allein.",
    },
    block3: {
      title: "Freiwillige Förderung und Brüderliche Einladungen",
      tag: "Brüderliche Unterstützung & Familiengebete",
      features: [
        "Kontinuierlicher Chorgesang im Hintergrund (Rosenkranz, Katechismus, Psalmen)",
        "Ewiges Votivlicht auf dem Altar",
        "Morgen- und Abendgebete im Andachtsbuch",
        "Geschlossene Gebetskreise für die Familie",
        "Offline-Modus für Reisen und Exerzitien",
        "Exklusive HD-Sperrbildschirme (1080×2400) & liturgische Andachtsbilder",
      ],
      clarificationTitle: "Institutionelle Klarstellung der Initiative:",
      clarificationText:
        "LumenPax befindet sich derzeit in der Beta-Phase 3.1. 100 % der Heiligtums-Funktionen sind offen und weltweit kostenlos. Das Unterstützungsmodul bleibt bis Version 1.0 geschlossen. Jeder Gläubige kann unbegrenzt brüderliche Einladungen kostenfrei teilen.",
    },
    closeBtn: "Verstanden, zurück zum Gebet",
  },
  tl: {
    title: "Gabay sa Santuwaryo at mga Biyaya",
    subtitle: "Paano manahan sa iyong Personal na Altar at unawain ang mga kaloob ng LumenPax",
    tabs: {
      altar: "1. Pananahan sa Altar",
      free: "2. Libreng Pagpasok",
      custody: "3. Mga Custodio at Susi",
    },
    block1: {
      title: "Paano manahan sa iyong Altar",
      items: [
        {
          title: "Mga Nitsyo ng Altar",
          desc: "Pindutin ang larawan ng Santong Patron o Mahal na Birhen upang pumili ng iyong mga tagapamagitan.",
          icon: "🕊️",
        },
        {
          title: "Kandila ng Panalangin",
          desc: "Pindutin nang matagal ng 2 segundo upang magsindi ng banal na ilaw para sa iyong intensyon sa katahimikan.",
          icon: "🕯️",
        },
        {
          title: "Audio habang Patay ang Screen",
          desc: "Sa pagdarasal kasama ang Choral Audio, maaari mong i-lock ang screen ng telepono upang makatipid ng baterya.",
          icon: "🎧",
        },
        {
          title: "I-install sa Home Screen",
          desc: "I-install ang LumenPax mula sa browser (PWA) upang makapasok sa 1 segundo nang walang address bar.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "100% Libre at Patuloy na Pagpasok",
      tag: "Para sa lahat ng mananampalataya • Walang patalastas o account",
      desc: "Walang bayad o anunsyo ang LumenPax. Ang bawat Katoliko ay may malayang pagpasok sa:",
      features: [
        "Maaaring baguhing Altar na may Patron at Mahal na Birhen",
        "Kandilang nagniningas sa loob ng 7 araw",
        "Banal na Rosaryo at Koronilya na may Gabay bawat hakbang",
        "Kumpletong mga Nobena na walang limitasyon",
        "Kalendaryo ng mga Santo na may higit sa 220 debosyon",
        "Pag-download ng mga Larawang Debosyonal (2:3) at Wallpaper (9:16)",
        "Mga pansariling intensyon na protektado ang lihim",
      ],
      note: "Walang password o hinihinging email. Ang iyong debosyon ay para sa Diyos.",
    },
    block3: {
      title: "Kusang-loob na Suporta at Kapatirang Paanyaya",
      tag: "Kapatirang Pagtulong at Pananalangin ng Pamilya",
      features: [
        "Tuluy-tuloy na Choral Audio na may aktibong screen (Rosaryo, Katekismo at Salmo)",
        "Walang-humpay na Lamparang Votiva sa Altar",
        "Aklat-Debosyonal sa Umaga at Gabi",
        "Lihim na Lupon ng Panalangin para sa pamilya",
        "Offline Mode para sa pagdarasal kahit saan",
        "Eksklusibong HD Lockscreen Wallpaper (1080×2400) at Liturgical Art",
      ],
      clarificationTitle: "Paglilinaw:",
      clarificationText: "Ang LumenPax ay nasa Bersyon Beta 3.1. 100% ng mga gamit sa dambana ay libre at unibersal. Ang modyul ng donasyon ay sarado hanggang sa Bersyon 1.0. Ang bawat deboto ay maaaring magbahagi ng walang-limitasyong mga paanyaya nang walang bayad.",
    },
    closeBtn: "Naiintindihan, bumalik sa panalangin",
  },
  ko: {
    title: "성소 안내 및 은총의 도구",
    subtitle: "개인 제단에 머물며 LumenPax의 영적 선물을 활용하는 방법",
    tabs: {
      altar: "1. 제단 활용하기",
      free: "2. 평생 무료 개방",
      custody: "3. 수호자 및 열쇠",
    },
    block1: {
      title: "개인 제단 활용 안내",
      items: [
        {
          title: "제단 성화 감실",
          desc: "수호성인 또는 성모님 성화를 눌러 함께 기도할 천상의 전구자를 선택하세요.",
          icon: "🕊️",
        },
        {
          title: "기도의 봉헌 초",
          desc: "초를 2초간 길게 누르면 침묵 속에 당신의 기도 지향으로 봉헌 불꽃이 켜집니다.",
          icon: "🕯️",
        },
        {
          title: "연속 성가 오디오",
          desc: "합창 오디오와 함께 묵주기도나 시편을 바치며 깊은 관상에 머물 수 있습니다.",
          icon: "🎧",
        },
        {
          title: "홈 화면에 앱 설치",
          desc: "브라우저에서 LumenPax(PWA)를 설치하면 주소창 없이 1초 만에 바로 입장할 수 있습니다.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "100% 영구 무료 개방",
      tag: "모든 신자를 위하여 • 광고 및 회원가입 없음",
      desc: "LumenPax는 기도에 가격을 매기지 않으며 광고를 표시하지 않습니다. 모든 신자는 다음 도구를 평생 무료로 누릴 수 있습니다:",
      features: [
        "수호성인과 성모님을 모신 맞춤형 개인 제단",
        "7일간 타오르는 봉헌 초",
        "단계별 묵상과 함께하는 거룩한 묵주기도 및 자비의 묵주기도",
        "제한 없는 전체 9일 기도",
        "220여 성인 축일표 및 전례력",
        "성화 카드(2:3) 및 배경화면(9:16) 다운로드",
        "제로 지식(Zero-Knowledge) 기반 개인 기도 지향 보호",
      ],
      note: "이메일이나 비밀번호를 요구하지 않습니다. 당신의 기도는 오직 하느님과 당신의 것입니다.",
    },
    block3: {
      title: "자발적 후원 및 형제적 초대",
      tag: "형제적 나눔 및 가족 기도 공동체",
      features: [
        "화면 켜짐 상태의 연속 성가 오디오 (묵주기도, 교리서 기도문, 시편)",
        "제단의 끊임없는 영원한 등불",
        "아침·저녁 매일 기도서",
        "가족과 공동체를 위한 비공개 기도 모임",
        "인터넷 연결 없이 기도하는 오프라인 모드",
        "고화질 성화 배경화면(1080×2400) 및 스마트워치 워치페이cia",
      ],
      clarificationTitle: "안내:",
      clarificationText: "LumenPax는 현재 창립 베타 버전으로 운영 중입니다. 성소의 모든(100%) 기능은 전 세계 누구에게나 무료로 개방되어 있습니다.",
    },
    closeBtn: "확인, 기도로 돌아가기",
  },
  vi: {
    title: "Hướng Dẫn Đền Thánh & Các Hoa Trái",
    subtitle: "Cách sống bên Bàn Thờ Cá Nhân và đón nhận các ân huệ thiêng liêng của LumenPax",
    tabs: {
      altar: "1. Sống Bên Bàn Thờ",
      free: "2. Truy Cập Miễn Phí",
      custody: "3. Người Bảo Trợ & Chìa Khóa",
    },
    block1: {
      title: "Cách sử dụng Bàn Thờ của bạn",
      items: [
        {
          title: "Khám Thờ Trên Bàn Thờ",
          desc: "Chạm vào ảnh Thánh Quan Thầy hoặc Đức Mẹ để chọn các Đấng Bảo Trợ đồng hành cùng bạn.",
          icon: "🕊️",
        },
        {
          title: "Nến Cầu Nguyện",
          desc: "Nhấn giữ 2 giây để thắp sáng ngọn lửa thiêng cho ý nguyện của bạn trong thinh lặng.",
          icon: "🕯️",
        },
        {
          title: "Âm Thanh Thánh Ca",
          desc: "Cầu nguyện cùng âm thanh hợp xướng giúp bạn dễ dàng lắng đọng tâm hồn.",
          icon: "🎧",
        },
        {
          title: "Cài Đặt Vào Màn Hình Chính",
          desc: "Cài đặt LumenPax từ trình duyệt (PWA) để mở ngay trong 1 giây không vướng thanh địa chỉ.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Truy Cập Miễn Phí 100% & Vĩnh Viễn",
      tag: "Dành cho mọi tín hữu • Không quảng cáo, không tài khoản",
      desc: "LumenPax không bao giờ thu phí cầu nguyện và không chứa quảng cáo. Mọi tín hữu đều được sử dụng miễn phí:",
      features: [
        "Bàn Thờ cá nhân hóa với Thánh Quan Thầy và Đức Mẹ",
        "Nến khấn cháy sáng suốt 7 ngày",
        "Kinh Mân Côi và Chuỗi Lòng Thương Xót hướng dẫn từng bước",
        "Toàn bộ các Tuần Cửu Nhật không giới hạn",
        "Lịch Các Thánh với hơn 220 tước hiệu và tiểu sử",
        "Tải ảnh thánh (2:3) và hình nền điện thoại (9:16)",
        "Ý nguyện cá nhân bảo mật tuyệt đối (Zero-Knowledge)",
      ],
      note: "Không yêu cầu mật khẩu hay email. Đời sống cầu nguyện thuộc về riêng bạn và Thiên Chúa.",
    },
    block3: {
      title: "Đồng Hành Tự Nguyện & Lời Mời Huynh Đệ",
      tag: "Bác Ái Huynh Đệ & Cầu Nguyện Gia Đình",
      features: [
        "Âm thanh Thánh ca liên tục (Kinh Mân Côi, Kinh Giáo Lý & Thánh Vịnh)",
        "Đèn Chầu Vĩnh Cửu trên Bàn Thờ",
        "Sổ Tay Kinh Sáng & Kinh Tối hằng ngày",
        "Vòng Cầu Nguyện Khép Kín cho gia đình",
        "Chế độ Ngoại tuyến để cầu nguyện mọi nơi",
        "Hình nền HD (1080×2400) & Mặt đồng hồ AMOLED",
      ],
      clarificationTitle: "Làm rõ:",
      clarificationText: "LumenPax đang trong Phiên bản Beta 3.1. 100% công cụ trong đền thánh đều mở miễn phí cho mọi tín hữu trên toàn thế giới.",
    },
    closeBtn: "Đã hiểu, quay lại cầu nguyện",
  },
  ml: {
    title: "സങ്കേത സഹായിയും അനുഗ്രഹങ്ങളും",
    subtitle: "നിങ്ങളുടെ വ്യക്തിഗത അൾത്താരയിൽ പ്രാർത്ഥിക്കാനും LumenPax-ന്റെ ദാനങ്ങൾ മനസ്സിലാക്കാനും",
    tabs: {
      altar: "1. അൾത്താര പരിചയം",
      free: "2. സൗജന്യ പ്രവേശനം",
      custody: "3. കസ്റ്റോഡിയന്മാരും കീകളും",
    },
    block1: {
      title: "നിങ്ങളുടെ അൾത്താര എങ്ങനെ ഉപയോഗിക്കാം",
      items: [
        {
          title: "അൾത്താരയിലെ തിരുസ്വരൂപങ്ങൾ",
          desc: "നിങ്ങളുടെ മധ്യസ്ഥ വിശുദ്ധനെയോ പരിശുദ്ധ അമ്മയെയോ തിരഞ്ഞെടുക്കാൻ ചിത്രത്തിൽ തൊടുക.",
          icon: "🕊️",
        },
        {
          title: "പ്രാർത്ഥനാ മെഴുകുതിരി",
          desc: "നിങ്ങളുടെ നിയോഗത്തിനായി മെഴുകുതിരി തെളിയിക്കാൻ 2 സെക്കൻഡ് അമർത്തിപ്പിടിക്കുക.",
          icon: "🕯️",
        },
        {
          title: "കോറൽ ഓഡിയോ പ്രാർത്ഥന",
          desc: "കോറൽ ഓഡിയോയോടൊപ്പം ജപമാലയും സങ്കീർത്തനങ്ങളും ഭക്തിപൂർവ്വം ചൊല്ലാം.",
          icon: "🎧",
        },
        {
          title: "ഹോം സ്ക്രീനിൽ ഇൻസ്റ്റാൾ ചെയ്യുക",
          desc: "ബ്രൗസർ ബാറുകളില്ലാതെ വേഗത്തിൽ തുറക്കാൻ LumenPax ഹോം സ്ക്രീനിൽ ചേർക്കുക.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "100% സൗജന്യവും സ്ഥിരവുമായ പ്രവേശനം",
      tag: "എല്ലാ വിശ്വാസികൾക്കും • പരസ്യങ്ങളോ അക്കൗണ്ടുകളോ ഇല്ല",
      desc: "LumenPax പ്രാർത്ഥനയ്ക്ക് വിലയിടുകയോ പരസ്യങ്ങൾ കാണിക്കുകയോ ചെയ്യുന്നില്ല. എല്ലാ വിശ്വാസികൾക്കും സൗജന്യമായി ലഭ്യമായവ:",
      features: [
        "മധ്യസ്ഥ വിശുദ്ധനും മാതാവുമുള്ള വ്യക്തിഗത അൾത്താര",
        "7 ദിവസം ജ്വലിക്കുന്ന നേർച്ചമെഴുകുതിരി",
        "പരിശുദ്ധ ജപമാലയും കരുണയുടെ ജപമാലയും",
        "പരിധികളില്ലാതെ പൂർണ്ണമായ നൊവേനകൾ",
        "220-ലധികം വിശുദ്ധരുടെ തിരുനാൾ കലണ്ടർ",
        "ഭക്തി ചിത്രങ്ങളും (2:3) വാൾപേപ്പറുകളും (9:16) ഡൗൺലോഡ് ചെയ്യാം",
        "സീറോ-നോളജ് സ്വകാര്യതയുള്ള വ്യക്തിഗത നിയോഗങ്ങൾ",
      ],
      note: "പാസ്‌വേഡുകളോ ഇമെയിലുകളോ ആവശ്യമില്ല. നിങ്ങളുടെ ഭക്തി ദൈവത്തിനുള്ളതാണ്.",
    },
    block3: {
      title: "സ്വമേധയാലുള്ള പിന്തുണയും സാഹോദര്യ ക്ഷണവും",
      tag: "സാഹോദര്യ കാരുണ്യവും കുടുംബ പ്രാർത്ഥനയും",
      features: [
        "തുടർച്ചയായ കോറൽ ഓഡിയോ (ജപമാല, മതബോധന പ്രാർത്ഥനകൾ, സങ്കീർത്തനങ്ങൾ)",
        "അൾത്താരയിലെ കെടാവിളക്ക്",
        "പ്രഭാത, സന്ധ്യാ പ്രാർത്ഥനാഗ്രന്ഥം",
        "കുടുംബങ്ങൾക്കായുള്ള സ്വകാര്യ പ്രാർത്ഥനാ വലയങ്ങൾ",
        "എവിടെയിരുന്നും പ്രാർത്ഥിക്കാൻ ഓഫ്‌ലൈൻ മോഡ്",
        "പ്രത്യേക HD വാൾപേപ്പറുകളും (1080×2400) സ്മാർട്ട് വാച്ച് ഫെയ്‌സും",
      ],
      clarificationTitle: "വ്യക്തത:",
      clarificationText: "LumenPax ഇപ്പോൾ ഫൗണ്ടേഷണൽ ബീറ്റാ പതിപ്പിലാണ്. സങ്കേതത്തിലെ 100% സൗകര്യങ്ങളും എല്ലാവർക്കും പൂർണ്ണമായും സൗജന്യമാണ്.",
    },
    closeBtn: "മനസ്സിലായി, പ്രാർത്ഥനയിലേക്ക് മടങ്ങുക",
  },
  id: {
    title: "Panduan Tempat Suci & Buah-Buah Rohani",
    subtitle: "Cara menghidupi Altar Pribadi Anda dan memahami karunia LumenPax",
    tabs: {
      altar: "1. Menghidupi Altar",
      free: "2. Akses Gratis",
      custody: "3. Penjaga & Kunci",
    },
    block1: {
      title: "Cara menghidupi Altar Anda",
      items: [
        {
          title: "Relung Altar",
          desc: "Ketuk gambar Santo Pelindung atau Bunda Maria untuk memilih pendoa syafaat Anda.",
          icon: "🕊️",
        },
        {
          title: "Lilin Doa",
          desc: "Tekan dan tahan selama 2 detik untuk menyalakan api suci bagi intensi Anda dalam keheningan.",
          icon: "🕯️",
        },
        {
          title: "Audio Paduan Suara",
          desc: "Berdoa bersama Audio Paduan Suara membantu Anda masuk dalam keheningan kontemplatif.",
          icon: "🎧",
        },
        {
          title: "Instal di Layar Utama",
          desc: "Instal LumenPax dari browser (PWA) untuk masuk dalam 1 detik tanpa bilah alamat.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Akses 100% Gratis & Selamanya",
      tag: "Bagi seluruh umat beriman • Tanpa iklan atau akun",
      desc: "LumenPax tidak pernah memungut biaya untuk doa dan bebas iklan. Setiap umat Katolik memiliki akses bebas ke:",
      features: [
        "Altar Pribadi dengan Santo Pelindung dan Devosi Maria",
        "Lilin nazar yang menyala selama 7 hari",
        "Rosario Suci dan Koronka Kerahiman Ilahi langkah demi langkah",
        "Novena lengkap tanpa batas",
        "Kalender Orang Kudus dengan lebih dari 220 devosi",
        "Unduhan Gambar Devosional (2:3) dan Wallpaper (9:16)",
        "Intensi pribadi dengan perlindungan privasi Zero-Knowledge",
      ],
      note: "Tanpa kata sandi atau email. Devosi Anda adalah milik Anda dan Tuhan.",
    },
    block3: {
      title: "Dukungan Sukarela & Undangan Persaudaraan",
      tag: "Kasih Persaudaraan & Doa Keluarga",
      features: [
        "Audio Paduan Suara berkelanjutan dengan layar aktif (Rosario, Katekismus & Mazmur)",
        "Pelita Nazar Abadi di Altar",
        "Buku Doa Pagi & Malam",
        "Lingkaran Doa Tertutup untuk keluarga",
        "Mode Offline untuk berdoa di mana saja",
        "Wallpaper HD Eksklusif (1080×2400) & Wajah Jam Tangan Pintar AMOLED",
      ],
      clarificationTitle: "Penjelasan:",
      clarificationText: "LumenPax berada dalam Versi Beta 3.1. 100% sarana di tempat suci ini terbuka gratis bagi seluruh umat beriman di dunia.",
    },
    closeBtn: "Mengerti, kembali berdoa",
  },
  sw: {
    title: "Mwongozo wa Patakatifu na Matunda ya Kiroho",
    subtitle: "Jinsi ya kuishi katika Altare yako Binafsi na kuelewa zawadi za LumenPax",
    tabs: {
      altar: "1. Kuishi Altareni",
      free: "2. Ufikiaji Bure",
      custody: "3. Walinzi na Funguo",
    },
    block1: {
      title: "Jinsi ya kutumia Altare yako",
      items: [
        {
          title: "Picha za Altare",
          desc: "Gusa picha ya Mtakatifu Msimamizi au Bikira Maria ili kuchagua waombezi wako.",
          icon: "🕊️",
        },
        {
          title: "Mshumaa wa Sala",
          desc: "Bonyeza na ushikilie kwa sekunde 2 ili kuwasha moto mtakatifu kwa ajili ya nia yako kimyakimya.",
          icon: "🕯️",
        },
        {
          title: "Sauti ya Kwaya",
          desc: "Kusali pamoja na Sauti ya Kwaya kunakusaidia kuingia katika tafakuri ya kina.",
          icon: "🎧",
        },
        {
          title: "Sakinisha kwenye Skrini ya Mwanzo",
          desc: "Sakinisha LumenPax kutoka kwenye kivinjari (PWA) ili kuingia kwa sekunde 1 bila upau wa kivinjari.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Ufikiaji wa Bure 100% na wa Kudumu",
      tag: "Kwa waamini wote • Bila matangazo wala akaunti",
      desc: "LumenPax haitozi malipo kwa ajili ya sala wala haina matangazo. Kila Mkatoliki ana ufikiaji huru wa:",
      features: [
        "Altare inayoweza kubinafsishwa yenye Mtakatifu Msimamizi na Bikira Maria",
        "Mshumaa wa nadhiri unaowaka kwa siku 7",
        "Rozari Takatifu na Taji ya Huruma ya Mungu hatua kwa hatua",
        "Novena kamili bila mipaka",
        "Kalenda ya Watakatifu yenye ibada zaidi ya 220",
        "Kupakua Picha za Ibada (2:3) na Mandhari ya Simu (9:16)",
        "Nia binafsi zenye ulinzi wa faragha wa Zero-Knowledge",
      ],
      note: "Hakuna nywila wala barua pepe inayohitajika. Ibada yako ni kati yako na Mungu.",
    },
    block3: {
      title: "Utegemezi wa Hiari na Mwaliko wa Kidugu",
      tag: "Upendo wa Kidugu na Sala ya Familia",
      features: [
        "Sauti ya Kwaya endelevu (Rozari, Katekisimu na Zaburi)",
        "Taa ya Kudumu kwenye Altare",
        "Kitabu cha Sala za Asubuhi na Usiku",
        "Midara Iliyofungwa ya Sala kwa ajili ya familia",
        "Hali ya Nje ya Mtandao kwa ajili ya kusali popote",
        "Mandhari ya HD (1080×2400) na Uso wa Saa Janja wa AMOLED",
      ],
      clarificationTitle: "Ufafanuzi:",
      clarificationText: "LumenPax iko katika Toleo la Beta 3.1. 100% ya vifaa vya patakatifu ni bure na wazi kwa waamini wote duniani.",
    },
    closeBtn: "Nimeelewa, rudi kwenye sala",
  },
  hr: {
    title: "Vodič kroz Svetište i Duhovni Plodovi",
    subtitle: "Kako živjeti svoj Osobni Oltar i razumjeti darove LumenPaxa",
    tabs: {
      altar: "1. Život uz Oltar",
      free: "2. Slobodan Pristup",
      custody: "3. Čuvari i Ključevi",
    },
    block1: {
      title: "Kako koristiti svoj Oltar",
      items: [
        {
          title: "Oltarne Niše",
          desc: "Dodirnite sliku Sveca Zaštitnika ili Majke Božje kako biste odabrali svoje nebeske zagovornike.",
          icon: "🕊️",
        },
        {
          title: "Molitvena Svijeća",
          desc: "Pritisnite i držite 2 sekunde kako biste u tišini upalili posvećeni plamen za svoju nakanu.",
          icon: "🕯️",
        },
        {
          title: "Zborski Audio",
          desc: "Molitva uz zborski audio pomaže vam uroniti u duboku kontemplativnu sabranost.",
          icon: "🎧",
        },
        {
          title: "Instaliraj na Početni Zaslon",
          desc: "Instalirajte LumenPax iz preglednika (PWA) za ulazak u 1 sekundi bez adresne trake.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "100% Besplatan i Trajan Pristup",
      tag: "Za sve vjernike • Bez oglasa i računa",
      desc: "LumenPax ne naplaćuje molitvu i ne prikazuje oglase. Svaki vjernik ima trajan pristup:",
      features: [
        "Prilagodljivom Oltaru sa Svecem Zaštitnikom i Marijanskom pobožnošću",
        "Zavjetnoj svijeći koja gori 7 dana",
        "Svetoj Krunici i Krunici Božjeg Milosrđa korak po korak",
        "Potpunim devetnicama bez ograničenja",
        "Kalendaru svetaca s više od 220 pobožnosti",
        "Preuzimanju pobožnih sličica (2:3) i pozadina (9:16)",
        "Osobnim nakanama zaštićenim Zero-Knowledge privatnošću",
      ],
      note: "Bez lozinki i e-pošte. Vaša pobožnost pripada vama i Bogu.",
    },
    block3: {
      title: "Dobrovoljna Podrška i Bratski Poziv",
      tag: "Bratska Ljubav i Obiteljska Molitva",
      features: [
        "Neprekidni zborski audio uz aktivan zaslon (Krunica, Katekizam i Psalmi)",
        "Vječna zavjetna svjetiljka na Oltaru",
        "Jutarnji i večernji molitvenik",
        "Zatvoreni molitveni krugovi za obitelj",
        "Izvanmrežni način rada za molitvu bilo gdje",
        "Ekskluzivne HD pozadine (1080×2400) i AMOLED brojčanik za pametni sat",
      ],
      clarificationTitle: "Pojašnjenje:",
      clarificationText: "LumenPax je u Beta Verziji 3.1. 100 % alata u svetištu je besplatno i univerzalno dostupno svim vjernicima.",
    },
    closeBtn: "Razumijem, povratak na molitvu",
  },
  ht: {
    title: "Gid Sanktyè a ak Fwi Espirityèl yo",
    subtitle: "Kijan pou viv Lotèl Pèsonèl ou epi konprann kado LumenPax yo",
    tabs: {
      altar: "1. Viv sou Lotèl la",
      free: "2. Aksè Gratis",
      custody: "3. Gadyen ak Kle",
    },
    block1: {
      title: "Kijan pou itilize Lotèl ou a",
      items: [
        {
          title: "Nich Lotèl yo",
          desc: "Peze imaj Sen Patwon an oswa Manman Mari pou chwazi entèsesè ou yo.",
          icon: "🕊️",
        },
        {
          title: "Balèn Lapriyè",
          desc: "Peze epi kenbe pandan 2 segonn pou limen yon flanm sakre pou entansyon w an silans.",
          icon: "🕯️",
        },
        {
          title: "Odyo Koral",
          desc: "Priye ak Odyo Koral ede w antre nan yon rekèyman kontanplatif pwofon.",
          icon: "🎧",
        },
        {
          title: "Enstale sou Ekran Akèy",
          desc: "Enstale LumenPax depi navigatè a (PWA) pou antre nan 1 segonn san ba adrès.",
          icon: "📱",
        },
      ],
    },
    block2: {
      title: "Aksè 100% Gratis ak Pèmanan",
      tag: "Pou tout fidèl • San piblisite ni kont",
      desc: "LumenPax pa janm mande lajan pou priye e li pa gen piblisite. Chak katolik gen aksè lib ak:",
      features: [
        "Lotèl pèsonalize ak Sen Patwon ak Manman Mari",
        "Balèn votif ki limen pandan 7 jou",
        "Sen Wozè ak Chaplè Mizèrikòd Divin etap pa etap",
        "Tout Novèn yo konplè san limit",
        "Kalandriye Sen yo ak plis pase 220 devosyon",
        "Telechajman Imaj Devosyonèl (2:3) ak Fon Ekran (9:16)",
        "Entansyon pèsonèl ak pwoteksyon konfidansyalite Zero-Knowledge",
      ],
      note: "San modpas ni imèl. Devosyon ou se pou ou ak Bondye.",
    },
    block3: {
      title: "Soutyen Volontè ak Envitasyon Fratènèl",
      tag: "Charite Fratènèl ak Priyè Fanmi",
      features: [
        "Odyo Koral kontinyèl ak ekran aktif (Wozè, Katechis ak Sòm)",
        "Lanp Votif Pèpetyèl sou Lotèl la",
        "Devosyonè Maten ak Aswè",
        "Sèk Lapriyè Fèmen pou fanmi",
        "Mòd San Entènèt pou priye tout kote",
        "Fon Ekran HD Eksklizif (1080×2400) ak Kadran Mont AMOLED",
      ],
      clarificationTitle: "Klarifikasyon:",
      clarificationText: "LumenPax nan Vèsyon Beta 3.1 li. 100% zouti nan sanktyè a gratis epi aksesib pou tout moun.",
    },
    closeBtn: "Konprann, retounen nan lapriyè",
  },
};

export default function SanctuaryGuideModal({
  isOpen,
  onClose,
  locale = "es",
}: SanctuaryGuideModalProps) {
  const [activeTab, setActiveTab] = useState<"altar" | "free" | "custody">("altar");

  if (!isOpen) return null;

  const content = GUIDE_TRANSLATIONS[locale] || GUIDE_TRANSLATIONS.es;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sanctuary-guide-title"
    >
      {/* Backdrop click to dismiss */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card / Bottom Sheet Container */}
      <div className="relative z-10 w-full sm:max-w-xl md:max-w-2xl bg-[#FDFBF7] dark:bg-[#121214] text-[#1C1917] dark:text-[#F4F4F5] border-t sm:border border-[#D4AF37]/40 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-in slide-in-from-bottom-6 duration-200">
        {/* Cabecera Litúrgica */}
        <div className="px-5 pt-5 pb-3 border-b border-[#E5DFD3] dark:border-white/10 flex items-start justify-between gap-4 shrink-0 bg-[#F3EFE6]/50 dark:bg-[#18181B]/50">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
              <h2
                id="sanctuary-guide-title"
                className="font-serif font-bold text-base sm:text-lg text-[#78540B] dark:text-[#D4AF37] tracking-tight"
              >
                {content.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar guía"
          >
            <X size={18} />
          </button>
        </div>

        {/* Selector de Pestañas / Bloques */}
        <div className="grid grid-cols-3 gap-1 p-2 bg-[#EAE4D7] dark:bg-[#18181B] border-b border-[#E5DFD3] dark:border-white/5 shrink-0 text-center">
          <button
            type="button"
            onClick={() => setActiveTab("altar")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center ${
              activeTab === "altar"
                ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white"
            }`}
          >
            {content.tabs.altar}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("free")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center ${
              activeTab === "free"
                ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white"
            }`}
          >
            {content.tabs.free}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("custody")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center ${
              activeTab === "custody"
                ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white"
            }`}
          >
            {content.tabs.custody}
          </button>
        </div>

        {/* Contenido scrolleable del Bloque Activo */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 text-left text-sm">
          {/* BLOQUE 1: CÓMO HABITAR TU ALTAR */}
          {activeTab === "altar" && (
            <div className="space-y-3.5 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] flex items-center gap-2">
                <span>🕊️</span>
                <span>{content.block1.title}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {content.block1.items.map((item, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#78530D]/25 dark:border-[#D4AF37]/25 space-y-1.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-base">
                      <span>{item.icon}</span>
                      <h4 className="font-serif font-bold text-sm text-[#78530D] dark:text-[#E5C158]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#111113] dark:text-[#E4E4E7] font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOQUE 2: ACCESO 100% LIBRE Y PERMANENTE */}
          {activeTab === "free" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] flex items-center gap-2">
                  <Flame size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{content.block2.title}</span>
                </h3>
                <span className="text-xs uppercase font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-tight">
                  {content.block2.tag}
                </span>
              </div>

              <p className="text-sm text-[#111113] dark:text-[#E4E4E7] leading-relaxed font-sans">
                {content.block2.desc}
              </p>

              <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#78530D]/25 dark:border-[#D4AF37]/25 space-y-2.5 shadow-xs">
                {content.block2.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#111113] dark:text-[#F4F4F5]">
                    <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-1">
                      <Check size={10} className="text-[#78530D] dark:text-[#E5C158]" strokeWidth={3} />
                    </div>
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] italic text-center font-serif leading-relaxed">
                {content.block2.note}
              </p>
            </div>
          )}

          {/* BLOQUE 3: CUSTODIA, LLAVES Y SOSTENIMIENTO */}
          {activeTab === "custody" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] flex items-center gap-2">
                  <Shield size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                  <span>{content.block3.title}</span>
                </h3>
                <span className="text-xs uppercase font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-tight">
                  {content.block3.tag}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#78530D]/25 dark:border-[#D4AF37]/25 space-y-2.5 shadow-xs">
                {content.block3.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#111113] dark:text-[#F4F4F5]">
                    <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-1">
                      <Crown size={10} className="text-[#78530D] dark:text-[#E5C158]" />
                    </div>
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Aclaratoria Clave Canónica */}
              <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border-2 border-[#78530D]/35 dark:border-[#D4AF37]/40 space-y-1.5 shadow-sm">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                  {content.block3.clarificationTitle}
                </h4>
                <p className="text-xs sm:text-sm text-[#111113] dark:text-[#E4E4E7] font-sans leading-relaxed">
                  {content.block3.clarificationText}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Pie del Modal */}
        <div className="p-4 border-t border-[#E5DFD3] dark:border-white/10 shrink-0 bg-[#F3EFE6]/40 dark:bg-[#18181B]/40 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 font-serif font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm active:scale-95 text-center"
          >
            {content.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
