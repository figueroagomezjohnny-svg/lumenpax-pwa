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
      title: "Custodios ($10/mes), Llaves y Países en Crisis",
      tag: "Sostenimiento Fraterno & Comunión Familiar",
      features: [
        "Audio Coral continuo con pantalla activa (Rosario, Catecismo y Salmos)",
        "Lámpara Votiva continua en el Altar",
        "Devocionario del Alba y Ocaso (rutinas litúrgicas de Mañana y Noche)",
        "Círculos Cerrados de Oración compartidos para intenciones familiares",
        "Modo Sin Conexión (Offline) para rezar en monasterios o en viaje",
        "Descargas exclusivas: Fondo Móvil HD (1080×2400) y Esfera AMOLED Smartwatch",
      ],
      clarificationTitle: "Aclaratoria Canónica del Modelo de Custodia:",
      clarificationText:
        "El Custodio Titular ($10 USD / mes) recibe 15 llaves familiares para regalar a sus seres queridos y sostiene el Fondo Fraterno. Los sacerdotes reciben 50 llaves parroquiales gratuitas. Quienes reciben una llave o viven en países bajo emergencia humanitaria disfrutan de todos estos beneficios de forma personal (max_keys = 0), preservando la gratuidad del Evangelio.",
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
      title: "Custodians ($10/mo), Received Keys & Crisis Nations",
      tag: "Fraternal Stewardship & Family Communion",
      features: [
        "Continuous active-screen Choral Audio (Rosary, Catechism, and Psalms)",
        "Perpetual Votive Lamp on the Altar",
        "Morning & Evening Devotional prayer routines",
        "Private Closed Prayer Circles shared with family",
        "Offline Mode for monasteries, flights, and retreats",
        "Exclusive downloads: HD Lockscreen Wallpaper (1080×2400) & AMOLED Smartwatch Face",
      ],
      clarificationTitle: "Canonical Clarification of the Custody Model:",
      clarificationText:
        "The Titular Custodian ($10 USD / mo) receives 15 family keys to gift to loved ones and sustains the Worldwide Fraternal Fund. Priests receive 50 complimentary parish keys. Those who receive a key or live in nations under crisis receive all these blessings personally (max_keys = 0), keeping the Gospel free.",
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
      title: "Custódios ($10/mês), Chaves e Países em Crise",
      tag: "Sustento Fraterno e Comunhão Familiar",
      features: [
        "Áudio Coral contínuo com tela ativa (Rosário, Catecismo e Salmos)",
        "Lâmpada Votiva contínua no Altar",
        "Devocionário da Manhã e Noite",
        "Círculos Fechados de Oração para partilhar com a família",
        "Modo Offline para oração em retiro",
        "Descarregamentos exclusivos: Fundo HD (1080×2400) e Smartwatch AMOLED",
      ],
      clarificationTitle: "Esclarecimento Canónico:",
      clarificationText:
        "O Custódio Titular ($10/mês) recebe 15 chaves para presentear a sua família e sustenta o Fundo Fraterno. Os sacerdotes recebem 50 chaves paroquiais gratuitas. Quem recebe uma chave usufrui de todos os benefícios de forma pessoal (max_keys = 0).",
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
      title: "Custodi ($10/mese), Chiavi e Paesi in Crisi",
      tag: "Sostegno Fraterno e Comunione Familiare",
      features: [
        "Audio Corale continuo in sottofondo (Rosario, Catechismo e Salmi)",
        "Lampada Votiva continua sull'Altare",
        "Devozionario dell'Alba e del Tramonto (Mattina e Sera)",
        "Circoli Chiusi di Preghiera per la famiglia",
        "Modalità Offline per pregare ovunque",
        "Download esclusivi: Sfondo HD (1080×2400) e Smartwatch AMOLED",
      ],
      clarificationTitle: "Chiarimento Canonico:",
      clarificationText:
        "Il Custode Titolare ($10/mese) riceve 15 chiavi familiari per i propri cari e sostiene il Fondo Fraterno. I sacerdoti ricevono 50 chiavi parrocchiali gratuite. Chi riceve una chiave usufruisce di tutti i benefici personalmente (max_keys = 0).",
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
        "Téléchargements exclusifs : Fond HD (1080×2400) et Cadran Smartwatch AMOLED",
      ],
      clarificationTitle: "Précision Canonique :",
      clarificationText:
        "Le Gardien Titulaire (10 $/mois) reçoit 15 clés pour ses proches et soutient le Fonds Fraternel. Les prêtres reçoivent 50 clés paroissiales gratuites. Les bénéficiaires d'une clé profitent de tous les bienfaits à titre personnel (max_keys = 0).",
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
      title: "Kustosze ($10/mies.), Klucze i Kraje w Kryzysie",
      tag: "Wsparcie Braterskie i Wspólnota Rodzinna",
      features: [
        "Śpiew chóralny w tle (Różaniec, Katechizm i Psalmy)",
        "Wieczna lampka wotywna na Ołtarzu",
        "Modlitewnik Poranny i Wieczorny",
        "Prywatne Kręgi Modlitewne dla rodziny",
        "Tryb Offline bez dostępu do sieci",
        "Ekskluzywne tapety HD (1080×2400) i tarcza Smartwatch AMOLED",
      ],
      clarificationTitle: "Wyjaśnienie Kanoniczne:",
      clarificationText:
        "Kustosz Tytularny ($10/mies.) otrzymuje 15 kluczy dla rodziny i wspiera Fundusz Braterski. Kapłani otrzymują 50 darmowych kluczy parafialnych. Osoby otrzymujące klucz korzystają ze wszystkich funkcji osobiście (max_keys = 0).",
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
      title: "Kustoden ($10/Monat), Schlüssel & Krisenländer",
      tag: "Brüderliche Unterstützung & Familiengebete",
      features: [
        "Kontinuierlicher Chorgesang im Hintergrund (Rosenkranz, Katechismus, Psalmen)",
        "Ewiges Votivlicht auf dem Altar",
        "Morgen- und Abendgebete im Andachtsbuch",
        "Geschlossene Gebetskreise für die Familie",
        "Offline-Modus für Reisen und Exerzitien",
        "Exklusive HD-Sperrbildschirme (1080×2400) & AMOLED Smartwatch-Zifferblätter",
      ],
      clarificationTitle: "Kanonische Klarstellung:",
      clarificationText:
        "Der Kustos ($10/Monat) erhält 15 Familienschlüssel und unterstützt den Brüderlichen Hilfsfonds. Priester erhalten 50 Pfarrschlüssel kostenfrei. Schlüssel-Empfänger genießen alle Vorzüge persönlich (max_keys = 0).",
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
      title: "Mga Custodio ($10/buwan), mga Susi at Bansang may Krisis",
      tag: "Kapatirang Pagtulong at Pananalangin ng Pamilya",
      features: [
        "Tuluy-tuloy na Choral Audio na may aktibong screen (Rosaryo, Katekismo at Salmo)",
        "Walang-humpay na Lamparang Votiva sa Altar",
        "Aklat-Debosyonal sa Umaga at Gabi",
        "Lihim na Lupon ng Panalangin para sa pamilya",
        "Offline Mode para sa pagdarasal kahit saan",
        "Eksklusibong HD Wallpaper (1080×2400) at AMOLED Smartwatch Face",
      ],
      clarificationTitle: "Paglilinaw:",
      clarificationText:
        "Ang Titular Custodian ($10/buwan) ay tumatanggap ng 15 susi para sa pamilya at sumusuporta sa Fraternal Fund. Ang mga pari ay tumatanggap ng 50 susi nang libre. Ang mga tumatanggap ng susi ay nagtatamasa ng lahat ng biyayang ito nang personal (max_keys = 0).",
    },
    closeBtn: "Naiintindihan, bumalik sa panalangin",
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
            <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans">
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
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "altar"
                ? "bg-[#D4AF37] text-zinc-950 font-bold shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            {content.tabs.altar}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("free")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "free"
                ? "bg-[#D4AF37] text-zinc-950 font-bold shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            {content.tabs.free}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("custody")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "custody"
                ? "bg-[#D4AF37] text-zinc-950 font-bold shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            {content.tabs.custody}
          </button>
        </div>

        {/* Contenido scrolleable del Bloque Activo */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 text-left text-xs sm:text-sm">
          {/* BLOQUE 1: CÓMO HABITAR TU ALTAR */}
          {activeTab === "altar" && (
            <div className="space-y-3.5 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#78540B] dark:text-[#D4AF37] flex items-center gap-2">
                <span>🕊️</span>
                <span>{content.block1.title}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {content.block1.items.map((item, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#D4AF37]/25 space-y-1.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-base">
                      <span>{item.icon}</span>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-[#78540B] dark:text-[#D4AF37]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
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
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#78540B] dark:text-[#D4AF37] flex items-center gap-2">
                  <Flame size={16} className="text-[#D4AF37] shrink-0" />
                  <span>{content.block2.title}</span>
                </h3>
                <span className="text-[10px] uppercase font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-none">
                  {content.block2.tag}
                </span>
              </div>

              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">
                {content.block2.desc}
              </p>

              <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#D4AF37]/25 space-y-2.5 shadow-xs">
                {content.block2.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-800 dark:text-zinc-200">
                    <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} className="text-[#78540B] dark:text-[#D4AF37]" strokeWidth={3} />
                    </div>
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 italic text-center font-serif">
                {content.block2.note}
              </p>
            </div>
          )}

          {/* BLOQUE 3: CUSTODIA, LLAVES Y SOSTENIMIENTO */}
          {activeTab === "custody" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#78540B] dark:text-[#D4AF37] flex items-center gap-2">
                  <Shield size={16} className="text-[#D4AF37]" />
                  <span>{content.block3.title}</span>
                </h3>
                <span className="text-[10px] uppercase font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-none">
                  {content.block3.tag}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A]/70 border border-[#D4AF37]/25 space-y-2.5 shadow-xs">
                {content.block3.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-800 dark:text-zinc-200">
                    <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                      <Crown size={10} className="text-[#78540B] dark:text-[#D4AF37]" />
                    </div>
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Aclaratoria Clave Canónica */}
              <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border-2 border-[#D4AF37]/40 space-y-1.5 shadow-sm">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37]">
                  {content.block3.clarificationTitle}
                </h4>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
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
