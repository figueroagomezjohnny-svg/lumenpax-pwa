"use client";

import React, { useState } from "react";
import {
  X,
  Shield,
  Crown,
  Check,
  Flame,
  Church,
  Headphones,
  Smartphone,
} from "lucide-react";

interface SanctuaryGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
}

type Block1IconKey = "altar" | "candle" | "audio" | "install";

interface GuideContent {
  title: string;
  subtitle: string;
  closeAriaLabel: string;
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
      icon: Block1IconKey;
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

const BLOCK1_ICONS: Record<Block1IconKey, React.ComponentType<{ size?: number; className?: string }>> = {
  altar: Church,
  candle: Flame,
  audio: Headphones,
  install: Smartphone,
};

const GUIDE_TRANSLATIONS: Record<string, GuideContent> = {
  es: {
    title: "Guía del Santuario y Beneficios",
    subtitle: "Cómo habitar tu Altar Personal y comprender los dones de LumenPax",
    closeAriaLabel: "Cerrar guía",
    tabs: {
      altar: "1. Habitar el Altar",
      free: "2. Santuario Abierto",
      custody: "3. Modelo Dual",
    },
    block1: {
      title: "Cómo habitar tu Altar",
      items: [
        {
          title: "Hornacinas del Altar",
          desc: "Toca la imagen del Santo Patrono o de la Advocación Mariana para elegir tus intercesores personales en cualquier momento.",
          icon: "altar",
        },
        {
          title: "El Cirio de Oración",
          desc: "Mantén presionado 2 segundos para encender tu luz consagrada a una intención en silencio y reverencia.",
          icon: "candle",
        },
        {
          title: "Audio con Pantalla Apagada",
          desc: "Al rezar con Audio Coral, puedes apagar o bloquear la pantalla de tu teléfono para ahorrar batería y evitar distracciones.",
          icon: "audio",
        },
        {
          title: "Instalar en tu Pantalla de Inicio",
          desc: "Instala LumenPax desde el menú de tu navegador (PWA) para entrar en 1 segundo a pantalla completa, sin barras de dirección.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Santuario Abierto 100% Libre",
      tag: "Para todos los fieles • Sin cuentas ni publicidad",
      desc: "LumenPax no tiene barreras comerciales, anuncios ni muros de pago para la oración esencial. Todo fiel católico tiene acceso irrestricto a:",
      features: [
        "Altar personalizable con Santo Patrono y Advocación Mariana",
        "Cirio de Oración encendido durante 7 días",
        "Santo Rosario y Coronilla de la Divina Misericordia táctiles con Modo Guía paso a paso",
        "Novenas litúrgicas completas sin límite",
        "Santoral con más de 220 devociones y oraciones oficiales",
        "Descarga de Estampas Devocionales (2:3) y Estado del Día (9:16)",
        "Registro de intenciones personales guardadas con estricta privacidad",
      ],
      note: "Sin crear contraseñas ni ceder tu correo electrónico. Tu devoción pertenece a Dios.",
    },
    block3: {
      title: "Nuevo Modelo Dual y Sostenimiento",
      tag: "Santuario Abierto + Dos Caminos Fraternos",
      features: [
        "Kit de Vigilia y Memorial Familiar ($4,99 pago único, 30 días): Sala Privada de Vigilia para hasta 25 seres queridos sin registro, Recordatorios Litúrgicos Imprimibles a 300 DPI con QR y Memorial de Gratitud conservados de por vida + 30 días de Audio Coral Offline.",
        "Custodio Familiar ($7,99/mes o $69/año): Audio Coral + Offline ilimitado, Lámpara Votiva Continua, hasta 3 intenciones simultáneas, Arte Sacro 300 DPI, 10 Llaves Fraternas sin registro para familiares y Salas de Vigilia ilimitadas.",
      ],
      clarificationTitle: "Principio del Santuario Abierto:",
      clarificationText: "La oración esencial en LumenPax permanece 100% libre, sin cuentas ni anuncios. El Kit de Vigilia ($4,99) y la custodia de Custodio Familiar ($7,99/mes o $69/año) permiten acompañar vigilias familiares y sostener los altares digitales en todo el mundo, incluidas comunidades en zonas de crisis.",
    },
    closeBtn: "Entendido, volver a la oración",
  },
  en: {
    title: "Sanctuary Guide & Benefits",
    subtitle: "How to dwell in your Personal Altar and understand the gifts of LumenPax",
    closeAriaLabel: "Close guide",
    tabs: {
      altar: "1. Dwelling at the Altar",
      free: "2. Open Sanctuary",
      custody: "3. Dual Model",
    },
    block1: {
      title: "How to dwell in your Personal Altar",
      items: [
        {
          title: "Altar Niches",
          desc: "Tap the image of the Patron Saint or Marian Devotion to choose your personal intercessors at any time.",
          icon: "altar",
        },
        {
          title: "The Prayer Candle",
          desc: "Hold down for 2 seconds to light your consecrated flame dedicated to a silent intention with reverence.",
          icon: "candle",
        },
        {
          title: "Screen-Off Audio",
          desc: "When praying with Choral Audio, you can lock your phone screen to save battery and avoid digital distractions.",
          icon: "audio",
        },
        {
          title: "Install to Home Screen",
          desc: "Install LumenPax from your browser menu (PWA) to enter in 1 second in immersive full-screen without address bars.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "100% Free Open Sanctuary",
      tag: "For all faithful • No accounts, no ads",
      desc: "LumenPax has no commercial walls, advertisements, or paywalls for essential prayer. Every Catholic faithful enjoys unrestricted access to:",
      features: [
        "Personalizable Altar with Patron Saint and Marian Devotion",
        "Prayer Candle active for 7 days",
        "Tactile Holy Rosary & Divine Mercy Chaplet with step-by-step Guide Mode",
        "Full liturgical Novenas without limits",
        "Saints Catalog with over 220 devotions and official prayers",
        "Holy Card downloads (2:3) and Daily Status cards (9:16)",
        "Personal intentions kept in strict on-device privacy",
      ],
      note: "No passwords required, no email collected. Your devotion belongs to God.",
    },
    block3: {
      title: "New Dual Model & Stewardship",
      tag: "Open Sanctuary + Two Fraternal Paths",
      features: [
        "Vigil & Family Memorial Kit ($4.99 one-time, 30 days): Private Vigil Room for up to 25 loved ones with no sign-up, 300 DPI printable liturgical keepsakes with QR, and a Gratitude Memorial preserved for life + 30 days of Offline Choral Audio.",
        "Family Custodian ($7.99/mo or $69/yr): Unlimited Choral Audio + Offline access, Continuous Votive Lamp, up to 3 simultaneous intentions, 300 DPI Sacred Art, 10 Fraternal Keys with no sign-up for family members, and unlimited Vigil Rooms.",
      ],
      clarificationTitle: "Open Sanctuary Principle:",
      clarificationText: "Essential prayer on LumenPax remains 100% free without accounts or ads. The Vigil Kit ($4.99) and Family Custodian stewardship ($7.99/mo or $69/yr) empower family prayer vigils and sustain digital altars worldwide, including communities in crisis zones.",
    },
    closeBtn: "Understood, return to prayer",
  },
  pt: {
    title: "Guia do Santuário e Benefícios",
    subtitle: "Como habitar o seu Altar Pessoal e compreender as graças do LumenPax",
    closeAriaLabel: "Fechar guia",
    tabs: {
      altar: "1. Habitar o Altar",
      free: "2. Santuário Aberto",
      custody: "3. Modelo Dual",
    },
    block1: {
      title: "Como habitar o seu Altar Pessoal",
      items: [
        {
          title: "Nichos do Altar",
          desc: "Toque na imagem do Santo Padroeiro ou da Devoção Mariana para escolher os seus intercessores pessoais a qualquer momento.",
          icon: "altar",
        },
        {
          title: "O Círio de Oração",
          desc: "Mantenha pressionado por 2 segundos para acender a sua luz consagrada a uma intenção em silêncio e reverência.",
          icon: "candle",
        },
        {
          title: "Áudio com Ecrã Desligado",
          desc: "Ao orar com Áudio Coral, pode bloquear o telemóvel para poupar bateria e evitar distrações.",
          icon: "audio",
        },
        {
          title: "Instalar no Ecrã Principal",
          desc: "Instale o LumenPax pelo navegador (PWA) para entrar em 1 segundo em ecrã total sem barras de navegação.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Santuário Aberto 100% Livre",
      tag: "Para todos os fiéis • Sem anúncios nem contas",
      desc: "O LumenPax não possui barreiras comerciais nem publicidade. Todo fiel tem livre acesso a:",
      features: [
        "Altar personalizável com Padroeiro e Devoção Mariana",
        "Círio de Oração aceso por 7 dias",
        "Santo Rosário e Terço da Misericórdia com Modo Guia",
        "Novenas litúrgicas completas sem limites",
        "Santoral com mais de 220 devoções e orações oficiais",
        "Descarregamento de Estampas (2:3) e Status do Dia (9:16)",
        "Registo de intenções pessoais com máxima privacidade",
      ],
      note: "Sem necessidade de emails ou senhas. A sua oração pertence a Deus.",
    },
    block3: {
      title: "Novo Modelo Dual e Sustentação",
      tag: "Santuário Aberto + Dois Caminhos Fraternos",
      features: [
        "Kit de Vigília e Memorial Familiar ($4,99 pagamento único, 30 dias): Sala Privada de Vigília para até 25 entes queridos sem registo, Lembranças Litúrgicas Imprimíveis em 300 DPI com QR e Memorial de Gratidão preservados para toda a vida + 30 dias de Áudio Coral Offline.",
        "Custódio Familiar ($7,99/mês ou $69/ano): Áudio Coral + Offline ilimitado, Lâmpada Votiva Contínua, até 3 intenções simultâneas, Arte Sacra 300 DPI, 10 Chaves Fraternas sem registo para familiares e Salas de Vigília ilimitadas.",
      ],
      clarificationTitle: "Princípio do Santuário Aberto:",
      clarificationText: "A oração essencial no LumenPax permanece 100% gratuita, sem contas nem anúncios. O Kit de Vigília ($4,99) e o plano Custódio Familiar ($7,99/mês ou $69/ano) sustentam os altares digitais no mundo inteiro, incluindo comunidades em zonas de crise.",
    },
    closeBtn: "Compreendido, voltar à oração",
  },
  it: {
    title: "Guida del Santuario e Benefici",
    subtitle: "Come abitare il tuo Altare Personale e comprendere i doni di LumenPax",
    closeAriaLabel: "Chiudi guida",
    tabs: {
      altar: "1. Abitare l'Altare",
      free: "2. Santuario Aperto",
      custody: "3. Modello Duale",
    },
    block1: {
      title: "Come abitare il tuo Altare",
      items: [
        {
          title: "Nicchie dell'Altare",
          desc: "Tocca l'immagine del Santo Patrono o dell'Avvocazione Mariana per scegliere i tuoi intercessori personali in qualsiasi momento.",
          icon: "altar",
        },
        {
          title: "Il Cero di Preghiera",
          desc: "Tieni premuto per 2 secondi per accendere la tua luce dedicata a un'intenzione in silenzio e devozione.",
          icon: "candle",
        },
        {
          title: "Audio a Schermo Spento",
          desc: "Pregando con l'Audio Corale, puoi bloccare lo schermo del telefono per risparmiare batteria ed evitare distrazioni.",
          icon: "audio",
        },
        {
          title: "Installa sulla Schermata Home",
          desc: "Installa LumenPax dal menu del browser (PWA) per entrare in 1 secondo a schermo intero senza barre d'indirizzo.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Santuario Aperto 100% Libero",
      tag: "Per tutti i fedeli • Senza annunci né registrazioni",
      desc: "LumenPax non ha barriere commerciali né pubblicità. Ogni fedele cattolico ha pieno accesso a:",
      features: [
        "Altare personalizzabile con Santo Patrono e Madonna",
        "Cero di Preghiera acceso per 7 giorni",
        "Santo Rosario e Coroncina della Divina Misericordia con Modo Guida",
        "Novenari completi senza limiti",
        "Santorale con oltre 220 devozioni e orazioni ufficiali",
        "Download di Immaginette (2:3) e Stati del Giorno (9:16)",
        "Intenzioni personali custodite con rigorosa privacy",
      ],
      note: "Senza password né cessione di email. La tua devozione appartiene a Dio.",
    },
    block3: {
      title: "Nuovo Modello Duale e Sostegno",
      tag: "Santuario Aperto + Due Percorsi Fraterni",
      features: [
        "Kit Veglia e Memoriale Familiare ($4,99 una tantum, 30 giorni): Sala Privata di Veglia per fino a 25 persone care senza registrazione, Ricordini Liturgici Stampabili a 300 DPI con QR e Memoriale di Gratitudine conservati per sempre + 30 giorni di Audio Corale Offline.",
        "Custode Familiare ($7,99/mese o $69/anno): Audio Corale + Offline illimitato, Lampada Votiva Continua, fino a 3 intenzioni simultanee, Arte Sacra 300 DPI, 10 Chiavi Fraterne senza registrazione per i familiari e Sale di Veglia illimitate.",
      ],
      clarificationTitle: "Principio del Santuario Aperto:",
      clarificationText: "La preghiera essenziale su LumenPax resta 100% gratuita, senza account né pubblicità. Il Kit Veglia ($4,99) e la custodia di Custode Familiare ($7,99/mese o $69/anno) sostengono gli altari digitali nel mondo e le comunità in zone di crisi.",
    },
    closeBtn: "Ho capito, torna alla preghiera",
  },
  fr: {
    title: "Guide du Sanctuaire et Bienfaits",
    subtitle: "Comment habiter votre Autel Personnel et comprendre les dons de LumenPax",
    closeAriaLabel: "Fermer le guide",
    tabs: {
      altar: "1. Habiter l'Autel",
      free: "2. Sanctuaire Ouvert",
      custody: "3. Modèle Dual",
    },
    block1: {
      title: "Comment habiter votre Autel Personnel",
      items: [
        {
          title: "Niches de l'Autel",
          desc: "Touchez l'image du Saint Patron ou de la Vierge Marie pour choisir vos intercesseurs personnels à tout moment.",
          icon: "altar",
        },
        {
          title: "Le Cierge de Prière",
          desc: "Maintenez appuyé pendant 2 secondes pour allumer votre lumière consacrée à une intention en silence.",
          icon: "candle",
        },
        {
          title: "Audio avec Écran Éteint",
          desc: "En priant avec l'Audio Choral, vous pouvez verrouiller votre téléphone pour économiser la batterie sans distraction.",
          icon: "audio",
        },
        {
          title: "Installer sur l'Écran d'Accueil",
          desc: "Installez LumenPax depuis le menu de votre navigateur (PWA) pour y accéder en 1 seconde en plein écran.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Sanctuaire Ouvert 100% Libre",
      tag: "Pour tous les fidèles • Sans publicité ni compte",
      desc: "LumenPax ne comporte aucun obstacle commercial ni publicité. Chaque fidèle bénéficie d'un accès sans restriction à :",
      features: [
        "Autel personnalisable avec Saint Patron et Vierge Marie",
        "Cierge de Prière allumé pendant 7 jours",
        "Saint Rosaire et Chapelet de la Miséricorde avec Mode Guide",
        "Neuvaines complètes sans aucune limite",
        "Sanctoral de plus de 220 dévotions et prières officielles",
        "Téléchargement d'Images Pieuses (2:3) et Statuts du Jour (9:16)",
        "Intentions personnelles conservées en toute confidentialité",
      ],
      note: "Aucun mot de passe ni adresse courriel requis. Votre prière appartient à Dieu.",
    },
    block3: {
      title: "Nouveau Modèle Dual et Soutien",
      tag: "Sanctuaire Ouvert + Deux Voies Fraternelles",
      features: [
        "Kit Veillée et Mémorial Familial ($4,99 paiement unique, 30 jours) : Salle Privée de Veillée jusqu'à 25 proches sans inscription, Souvenirs Liturgiques Imprimables à 300 DPI avec QR et Mémorial de Gratitude conservés à vie + 30 jours d'Audio Choral Hors Ligne.",
        "Gardien Familial ($7,99/mois ou $69/an) : Audio Choral + Hors Ligne illimité, Lampe Votive Continue, jusqu'à 3 intentions simultanées, Art Sacré 300 DPI, 10 Clés Fraternelles sans inscription pour la famille et Salles de Veillée illimitées.",
      ],
      clarificationTitle: "Principe du Sanctuaire Ouvert :",
      clarificationText: "La prière essentielle sur LumenPax reste 100% libre, sans compte ni publicité. Le Kit Veillée ($4,99) et le soutien Gardien Familial ($7,99/mois ou $69/an) financent les autels numériques dans le monde entier, y compris dans les zones de crise.",
    },
    closeBtn: "Bien compris, retourner à la prière",
  },
  pl: {
    title: "Przewodnik po Sanktuarium i Łaski",
    subtitle: "Jak modlić się przy Ołtarzu Osobistym i poznawać dary LumenPax",
    closeAriaLabel: "Zamknij przewodnik",
    tabs: {
      altar: "1. Ołtarz Osobisty",
      free: "2. Otwarte Sanktuarium",
      custody: "3. Model Dualny",
    },
    block1: {
      title: "Jak modlić się przy Ołtarzu",
      items: [
        {
          title: "Wnęki Ołtarza",
          desc: "Dotknij wizerunku Świętego Patrona lub Matki Bożej, aby wybrać orędowników w modlitwie w dowolnym momencie.",
          icon: "altar",
        },
        {
          title: "Świeca Modlitewna",
          desc: "Przytrzymaj przez 2 sekundy, aby w milczeniu i skupieniu zapalić światło poświęcone intencji.",
          icon: "candle",
        },
        {
          title: "Dźwięk przy Wyłączonym Ekranie",
          desc: "Modląc się z Chórem, możesz zablokować telefon, aby oszczędzać baterię i unikać rozproszeń.",
          icon: "audio",
        },
        {
          title: "Dodaj do Ekranu Głównego",
          desc: "Zainstaluj LumenPax z przeglądarki (PWA), aby uruchamiać aplikację w 1 sekundę na pełnym ekranie.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Otwarte Sanktuarium 100% Wolne",
      tag: "Dla wszystkich wiernych • Bez reklam i logowania",
      desc: "LumenPax nie zawiera żadnych barier komercyjnych ani reklam. Każdy wierny ma pełny dostęp do:",
      features: [
        "Ołtarz z Patronem i wizerunkiem Matki Bożej",
        "Świeca Modlitewna płonąca przez 7 dni",
        "Różaniec i Koronka do Miłosierdzia Bożego z Trybem Przewodnika",
        "Kompletne Nowenny bez ograniczeń",
        "Kalendarz Świętych z ponad 220 nabożeństwami",
        "Pobieranie obrazków (2:3) i statusów dnia (9:16)",
        "Osobiste intencje chronione pełną prywatnością",
      ],
      note: "Bez haseł i bez podawania adresu e-mail. Twoja modlitwa należy do Boga.",
    },
    block3: {
      title: "Nowy Model Dualny i Wsparcie",
      tag: "Otwarte Sanktuarium + Dwie Drogi Braterskie",
      features: [
        "Zestaw Czuwania i Pamięci Rodzinnej ($4,99 jednorazowo, 30 dni): Prywatna Sala Czuwania dla maksymalnie 25 bliskich bez rejestracji, Pamiątki Liturgiczne do druku 300 DPI z QR oraz Memoriał Wdzięczności zachowany na zawsze + 30 dni Chóralnego Audio Offline.",
        "Kustosz Rodzinny ($7,99/mies. lub $69/rok): Nielimitowane Audio Chóralne + Offline, Nieustanna Lampka Wotywna, do 3 intencji jednocześnie, Sztuka Sakralna 300 DPI, 10 Kluczy Braterskich bez rejestracji dla rodziny oraz nielimitowane Sale Czuwania.",
      ],
      clarificationTitle: "Zasada Otwartego Sanktuarium:",
      clarificationText: "Podstawowa modlitwa w LumenPax pozostaje w 100% wolna, bez kont i reklam. Zestaw Czuwania ($4,99) oraz Kustosz Rodzinny ($7,99/mies. lub $69/rok) wspierają wspólne czuwania i utrzymują cyfrowe ołtarze na całym świecie, także w strefach kryzysu.",
    },
    closeBtn: "Rozumiem, wracam do modlitwy",
  },
  de: {
    title: "Leitfaden für das Heiligtum & Gaben",
    subtitle: "Wie Sie an Ihrem persönlichen Altar verweilen und LumenPax nutzen",
    closeAriaLabel: "Leitfaden schließen",
    tabs: {
      altar: "1. Am Altar verweilen",
      free: "2. Offenes Heiligtum",
      custody: "3. Duales Modell",
    },
    block1: {
      title: "Wie Sie an Ihrem Altar verweilen",
      items: [
        {
          title: "Altarnischen",
          desc: "Tippen Sie auf das Bild des Schutzpatrons oder der Gottesmutter, um jederzeit Fürsprecher zu wählen.",
          icon: "altar",
        },
        {
          title: "Die Gebetskerze",
          desc: "Halten Sie 2 Sekunden lang gedrückt, um in Stille und Ehrfurcht ein Licht für ein Anliegen zu entzünden.",
          icon: "candle",
        },
        {
          title: "Audio bei ausgeschaltetem Bildschirm",
          desc: "Beim Chorgebet können Sie das Telefon sperren, um Akku zu sparen und Ablenkungen zu vermeiden.",
          icon: "audio",
        },
        {
          title: "Zum Startbildschirm hinzufügen",
          desc: "Installieren Sie LumenPax über das Browsermenü (PWA) für sekundenschnellen Vollbildzugriff.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "100% Freies Offenes Heiligtum",
      tag: "Für alle Gläubigen • Ohne Werbung und Konten",
      desc: "LumenPax hat keine kommerziellen Hürden. Jeder Gläubige hat freien Zugang zu:",
      features: [
        "Personalisierbarer Altar mit Patron und Marienbild",
        "Gebetskerze, die 7 Tage lang brennt",
        "Heiliger Rosenkranz & Barmherzigkeitsrosenkranz mit Schritt-für-Schritt-Führung",
        "Vollständige Novenen ohne Begrenzung",
        "Heiligenkalender mit über 220 Andachten und Gebeten",
        "Download von Andachtsbildern (2:3) und Tagesstatus-Karten (9:16)",
        "Persönliche Gebetsanliegen mit strengem Datenschutz",
      ],
      note: "Keine Passwörter, keine E-Mails. Ihre Andacht gehört Gott allein.",
    },
    block3: {
      title: "Neues Duales Modell & Fürsorge",
      tag: "Offenes Heiligtum + Zwei Brüderliche Wege",
      features: [
        "Wach- & Familiengedenk-Kit ($4,99 einmalig, 30 Tage): Privater Gebetswach-Raum für bis zu 25 Angehörige ohne Registrierung, druckbare liturgische Andenken in 300 DPI mit QR und lebenslang bewahrtes Dankes-Memorial + 30 Tage Offline-Choraudio.",
        "Familien-Kustos ($7,99/Monat oder $69/Jahr): Unbegrenztes Choraudio + Offline-Modus, Stetes Votivlicht, bis zu 3 gleichzeitige Anliegen, Sakrale Kunst in 300 DPI, 10 Brüderliche Schlüssel ohne Registrierung für Verwandte und unbegrenzte Wach-Räume.",
      ],
      clarificationTitle: "Prinzip des Offenen Heiligtums:",
      clarificationText:
        "Das wesentliche Gebet in LumenPax bleibt zu 100 % kostenfrei, ohne Konten und ohne Werbung. Das Wach-Kit ($4,99) und der Familien-Kustos ($7,99/Monat oder $69/Jahr) tragen die globale Infrastruktur und halten Altäre in Krisenregionen offen.",
    },
    closeBtn: "Verstanden, zurück zum Gebet",
  },
  tl: {
    title: "Gabay sa Santuwaryo at mga Biyaya",
    subtitle: "Paano manahan sa iyong Personal na Altar at unawain ang mga kaloob ng LumenPax",
    closeAriaLabel: "Isara ang gabay",
    tabs: {
      altar: "1. Pananahan sa Altar",
      free: "2. Bukas na Santuwaryo",
      custody: "3. Dual na Modelo",
    },
    block1: {
      title: "Paano manahan sa iyong Altar",
      items: [
        {
          title: "Mga Nitsyo ng Altar",
          desc: "Pindutin ang larawan ng Santong Patron o Mahal na Birhen upang pumili ng iyong mga tagapamagitan.",
          icon: "altar",
        },
        {
          title: "Kandila ng Panalangin",
          desc: "Pindutin nang matagal ng 2 segundo upang magsindi ng banal na ilaw para sa iyong intensyon sa katahimikan.",
          icon: "candle",
        },
        {
          title: "Audio habang Patay ang Screen",
          desc: "Sa pagdarasal kasama ang Choral Audio, maaari mong i-lock ang screen ng telepono upang makatipid ng baterya.",
          icon: "audio",
        },
        {
          title: "I-install sa Home Screen",
          desc: "I-install ang LumenPax mula sa browser (PWA) upang makapasok sa 1 segundo nang walang address bar.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "100% Bukas at Libreng Santuwaryo",
      tag: "Para sa lahat ng mananampalataya • Walang patalastas o account",
      desc: "Walang bayad o anunsyo ang LumenPax. Ang bawat Katoliko ay may malayang pagpasok sa:",
      features: [
        "Maaaring baguhing Altar na may Patron at Mahal na Birhen",
        "Kandilang nagniningas sa loob ng 7 araw",
        "Banal na Rosaryo at Koronilya na may Gabay bawat hakbang",
        "Kumpletong mga Nobena na walang limitasyon",
        "Kalendaryo ng mga Santo na may higit sa 220 debosyon",
        "Pag-download ng mga Larawang Debosyonal (2:3) at Status (9:16)",
        "Mga pansariling intensyon na protektado ang lihim",
      ],
      note: "Walang password o hinihinging email. Ang iyong debosyon ay para sa Diyos.",
    },
    block3: {
      title: "Bagong Dual na Modelo at Pagkalinga",
      tag: "Bukas na Santuwaryo + Dalawang Kapatirang Landas",
      features: [
        "Kit ng Vigil at Pamilyang Alaala ($4.99 isang beses, 30 araw): Pribadong Silid ng Vigil para sa hanggang 25 mahal sa buhay nang walang rehistrasyon, 300 DPI na napi-print na alaala na may QR, at Memorial ng Pasasalamat na iingatan habambuhay + 30 araw na Offline Choral Audio.",
        "Kustodyo ng Pamilya ($7.99/buwan o $69/taon): Walang-limitasyong Choral Audio + Offline, Patuloy na Lamparang Votiva, hanggang 3 sabayang intensyon, 300 DPI Sacred Art, 10 Kapatirang Susi na walang rehistrasyon para sa pamilya, at walang-limitasyong Silid ng Vigil.",
      ],
      clarificationTitle: "Prinsipyo ng Bukas na Santuwaryo:",
      clarificationText: "Ang mahalagang panalangin sa LumenPax ay nananatiling 100% libre, walang account at walang patalastas. Ang Kit ng Vigil ($4.99) at Kustodyo ng Pamilya ($7.99/buwan o $69/taon) ay tumutulong magpanatili ng mga dambana sa buong mundo.",
    },
    closeBtn: "Naiintindihan, bumalik sa panalangin",
  },
  ko: {
    title: "성소 안내 및 은총의 도구",
    subtitle: "개인 제단에 머물며 LumenPax의 영적 선물을 활용하는 방법",
    closeAriaLabel: "안내 닫기",
    tabs: {
      altar: "1. 제단 활용하기",
      free: "2. 열린 성소",
      custody: "3. 이중 모델",
    },
    block1: {
      title: "개인 제단 활용 안내",
      items: [
        {
          title: "제단 성화 감실",
          desc: "수호성인 또는 성모님 성화를 눌러 함께 기도할 천상의 전구자를 선택하세요.",
          icon: "altar",
        },
        {
          title: "기도의 봉헌 초",
          desc: "초를 2초간 길게 누르면 침묵 속에 당신의 기도 지향으로 봉헌 불꽃이 켜집니다.",
          icon: "candle",
        },
        {
          title: "연속 성가 오디오",
          desc: "합창 오디오와 함께 묵주기도나 시편을 바치며 깊은 관상에 머물 수 있습니다.",
          icon: "audio",
        },
        {
          title: "홈 화면에 앱 설치",
          desc: "브라우저에서 LumenPax(PWA)를 설치하면 주소창 없이 1초 만에 바로 입장할 수 있습니다.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "100% 무료 열린 성소",
      tag: "모든 신자를 위하여 • 광고 및 회원가입 없음",
      desc: "LumenPax는 기도에 가격을 매기지 않으며 광고를 표시하지 않습니다. 모든 신자는 다음 도구를 평생 무료로 누릴 수 있습니다:",
      features: [
        "수호성인과 성모님을 모신 맞춤형 개인 제단",
        "7일간 타오르는 봉헌 초",
        "단계별 묵상과 함께하는 거룩한 묵주기도 및 자비의 묵주기도",
        "제한 없는 전체 9일 기도",
        "220여 성인 축일표 및 전례력",
        "성화 카드(2:3) 및 오늘의 말씀 카드(9:16) 다운로드",
        "철저한 프라이버시 기반 개인 기도 지향 보호",
      ],
      note: "이메일이나 비밀번호를 요구하지 않습니다. 당신의 기도는 오직 하느님과 당신의 것입니다.",
    },
    block3: {
      title: "새로운 이중 모델 및 후원",
      tag: "열린 성소 + 두 가지 형제애 경로",
      features: [
        "가족 철야 및 추모 키트 ($4.99 일회성 결제, 30일): 가입 없이 최대 25명의 사랑하는 이들을 초대하는 비공개 철야 기도방, QR 코드가 포함된 300 DPI 인쇄용 전례 기념 카드, 평생 보존되는 감사 추모록 + 30일간 오프라인 합창 오디오.",
        "가족 수호자 ($7.99/월 또는 $69/년): 무제한 합창 오디오 + 오프라인 모드, 꺼지지 않는 봉헌 등불, 최대 3개 동시 기도 지향, 300 DPI 성화 아트, 가족을 위한 무가입 형제 열쇠 10개 및 무제한 철야 기도방.",
      ],
      clarificationTitle: "열린 성소 원칙:",
      clarificationText: "LumenPax의 핵심 기도는 계정과 광고 없이 100% 무료로 유지됩니다. 철야 및 추모 키트($4.99)와 가족 수호자($7.99/월 또는 $69/년)는 전 세계와 위기 지역의 디지털 제단을 지탱합니다.",
    },
    closeBtn: "확인, 기도로 돌아가기",
  },
  vi: {
    title: "Hướng Dẫn Đền Thánh & Các Hoa Trái",
    subtitle: "Cách sống bên Bàn Thờ Cá Nhân và đón nhận các ân huệ thiêng liêng của LumenPax",
    closeAriaLabel: "Đóng hướng dẫn",
    tabs: {
      altar: "1. Sống Bên Bàn Thờ",
      free: "2. Đền Thánh Mở",
      custody: "3. Mô Hình Kép",
    },
    block1: {
      title: "Cách sử dụng Bàn Thờ của bạn",
      items: [
        {
          title: "Khám Thờ Trên Bàn Thờ",
          desc: "Chạm vào ảnh Thánh Quan Thầy hoặc Đức Mẹ để chọn các Đấng Bảo Trợ đồng hành cùng bạn.",
          icon: "altar",
        },
        {
          title: "Nến Cầu Nguyện",
          desc: "Nhấn giữ 2 giây để thắp sáng ngọn lửa thiêng cho ý nguyện của bạn trong thinh lặng.",
          icon: "candle",
        },
        {
          title: "Âm Thanh Thánh Ca",
          desc: "Cầu nguyện cùng âm thanh hợp xướng giúp bạn dễ dàng lắng đọng tâm hồn.",
          icon: "audio",
        },
        {
          title: "Cài Đặt Vào Màn Hình Chính",
          desc: "Cài đặt LumenPax từ trình duyệt (PWA) để mở ngay trong 1 giây không vướng thanh địa chỉ.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Đền Thánh Mở Miễn Phí 100%",
      tag: "Dành cho mọi tín hữu • Không quảng cáo, không tài khoản",
      desc: "LumenPax không bao giờ thu phí cầu nguyện và không chứa quảng cáo. Mọi tín hữu đều được sử dụng miễn phí:",
      features: [
        "Bàn Thờ cá nhân hóa với Thánh Quan Thầy và Đức Mẹ",
        "Nến khấn cháy sáng suốt 7 ngày",
        "Kinh Mân Côi và Chuỗi Lòng Thương Xót hướng dẫn từng bước",
        "Toàn bộ các Tuần Cửu Nhật không giới hạn",
        "Lịch Các Thánh với hơn 220 tước hiệu và tiểu sử",
        "Tải ảnh thánh (2:3) và thẻ trạng thái ngày (9:16)",
        "Ý nguyện cá nhân bảo mật tuyệt đối trên thiết bị",
      ],
      note: "Không yêu cầu mật khẩu hay email. Đời sống cầu nguyện thuộc về riêng bạn và Thiên Chúa.",
    },
    block3: {
      title: "Mô Hình Kép Mới & Nâng Đỡ",
      tag: "Đền Thánh Mở + Hai Con Đường Huynh Đệ",
      features: [
        "Bộ Canh Thức & Tưởng Niệm Gia Đình ($4,99 một lần, 30 ngày): Phòng Canh Thức Riêng cho tối đa 25 người thân không cần đăng ký, Thiệp Kỷ Niệm Phụng Vụ in ấn 300 DPI kèm mã QR và Sổ Tri Ân lưu giữ trọn đời + 30 ngày Âm Thanh Hợp Xướng Ngoại Tuyến.",
        "Người Bảo Trợ Gia Đình ($7,99/tháng hoặc $69/năm): Âm Thanh Hợp Xướng + Ngoại Tuyến không giới hạn, Đèn Chầu Liên Lỉ, tối đa 3 ý chỉ cùng lúc, Nghệ Thuật Thánh 300 DPI, 10 Chìa Khóa Huynh Đệ không cần đăng ký cho người thân và Phòng Canh Thức không giới hạn.",
      ],
      clarificationTitle: "Nguyên tắc Đền Thánh Mở:",
      clarificationText: "Việc cầu nguyện cốt lõi trên LumenPax luôn miễn phí 100%, không tài khoản và không quảng cáo. Bộ Canh Thức ($4,99) và Người Bảo Trợ Gia Đình ($7,99/tháng hoặc $69/năm) giúp duy trì các bàn thờ số trên toàn thế giới, kể cả vùng khủng hoảng.",
    },
    closeBtn: "Đã hiểu, quay lại cầu nguyện",
  },
  ml: {
    title: "സങ്കേത സഹായിയും അനുഗ്രഹങ്ങളും",
    subtitle: "നിങ്ങളുടെ വ്യക്തിഗത അൾത്താരയിൽ പ്രാർത്ഥിക്കാനും LumenPax-ന്റെ ദാനങ്ങൾ മനസ്സിലാക്കാനും",
    closeAriaLabel: "സഹായി അടയ്ക്കുക",
    tabs: {
      altar: "1. അൾത്താര പരിചയം",
      free: "2. തുറന്ന സങ്കേതം",
      custody: "3. ഇരട്ട മാതൃക",
    },
    block1: {
      title: "നിങ്ങളുടെ അൾത്താര എങ്ങനെ ഉപയോഗിക്കാം",
      items: [
        {
          title: "അൾത്താരയിലെ തിരുസ്വരൂപങ്ങൾ",
          desc: "നിങ്ങളുടെ മധ്യസ്ഥ വിശുദ്ധനെയോ പരിശുദ്ധ അമ്മയെയോ തിരഞ്ഞെടുക്കാൻ ചിത്രത്തിൽ തൊടുക.",
          icon: "altar",
        },
        {
          title: "പ്രാർത്ഥനാ മെഴുകുതിരി",
          desc: "നിങ്ങളുടെ നിയോഗത്തിനായി മെഴുകുതിരി തെളിയിക്കാൻ 2 സെക്കൻഡ് അമർത്തിപ്പിടിക്കുക.",
          icon: "candle",
        },
        {
          title: "കോറൽ ഓഡിയോ പ്രാർത്ഥന",
          desc: "കോറൽ ഓഡിയോയോടൊപ്പം ജപമാലയും സങ്കീർത്തനങ്ങളും ഭക്തിപൂർവ്വം ചൊല്ലാം.",
          icon: "audio",
        },
        {
          title: "ഹോം സ്ക്രീനിൽ ഇൻസ്റ്റാൾ ചെയ്യുക",
          desc: "ബ്രൗസർ ബാറുകളില്ലാതെ വേഗത്തിൽ തുറക്കാൻ LumenPax ഹോം സ്ക്രീനിൽ ചേർക്കുക.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "100% സൗജന്യ തുറന്ന സങ്കേതം",
      tag: "എല്ലാ വിശ്വാസികൾക്കും • പരസ്യങ്ങളോ അക്കൗണ്ടുകളോ ഇല്ല",
      desc: "LumenPax പ്രാർത്ഥനയ്ക്ക് വിലയിടുകയോ പരസ്യങ്ങൾ കാണിക്കുകയോ ചെയ്യുന്നില്ല. എല്ലാ വിശ്വാസികൾക്കും സൗജന്യമായി ലഭ്യമായവ:",
      features: [
        "മധ്യസ്ഥ വിശുദ്ധനും മാതാവുമുള്ള വ്യക്തിഗത അൾത്താര",
        "7 ദിവസം ജ്വലിക്കുന്ന നേർച്ചമെഴുകുതിരി",
        "പരിശുദ്ധ ജപമാലയും കരുണയുടെ ജപമാലയും",
        "പരിധികളില്ലാതെ പൂർണ്ണമായ നൊവേനകൾ",
        "220-ലധികം വിശുദ്ധരുടെ തിരുനാൾ കലണ്ടർ",
        "ഭക്തി ചിത്രങ്ങളും (2:3) ദിവസത്തെ സ്റ്റാറ്റസ് കാർഡുകളും (9:16)",
        "പൂർണ്ണ സ്വകാര്യതയുള്ള വ്യക്തിഗത നിയോഗങ്ങൾ",
      ],
      note: "പാസ്‌വേഡുകളോ ഇമെയിലുകളോ ആവശ്യമില്ല. നിങ്ങളുടെ ഭക്തി ദൈവത്തിനുള്ളതാണ്.",
    },
    block3: {
      title: "പുതിയ ഇരട്ട മാതൃകയും സംരക്ഷണവും",
      tag: "തുറന്ന സങ്കേതം + രണ്ട് സാഹോദര്യ വഴികൾ",
      features: [
        "വിജിൽ & കുടുംബ സ്മാരക കിറ്റ് ($4.99 ഒറ്റത്തവണ, 30 ദിവസം): രജിസ്ട്രേഷൻ ഇല്ലാതെ 25 പ്രിയപ്പെട്ടവർക്കായി സ്വകാര്യ വിജിൽ മുറി, QR ഉള്ള 300 DPI പ്രിന്റ് ചെയ്യാവുന്ന ഓർമ്മക്കുറിപ്പുകൾ, ആജീവനാന്ത കൃതജ്ഞതാ സ്മാരകം + 30 ദിവസത്തെ ഓഫ്‌ലൈൻ കോറൽ ഓഡിയോ.",
        "കുടുംബ കസ്റ്റോഡിയൻ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം): പരിധിയില്ലാത്ത കോറൽ ഓഡിയോ + ഓഫ്‌ലൈൻ, അണയാത്ത വിളക്ക്, ഒരേസമയം 3 നിയോഗങ്ങൾ വരെ, 300 DPI വിശുദ്ധ ചിത്രങ്ങൾ, കുടുംബാംഗങ്ങൾക്ക് രജിസ്ട്രേഷൻ ഇല്ലാത്ത 10 സാഹോദര്യ കീകൾ, പരിധിയില്ലാത്ത വിജിൽ മുറികൾ.",
      ],
      clarificationTitle: "തുറന്ന സങ്കേത തത്ത്വം:",
      clarificationText: "LumenPax-ലെ അടിസ്ഥാന പ്രാർത്ഥന അക്കൗണ്ടുകളോ പരസ്യങ്ങളോ ഇല്ലാതെ 100% സൗജന്യമായി തുടരുന്നു. വിജിൽ കിറ്റും ($4.99) കുടുംബ കസ്റ്റോഡിയനും ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം) ലോകമെമ്പാടുമുള്ള അൾത്താരകളെ താങ്ങിനിർത്തുന്നു.",
    },
    closeBtn: "മനസ്സിലായി, പ്രാർത്ഥനയിലേക്ക് മടങ്ങുക",
  },
  id: {
    title: "Panduan Tempat Suci & Buah-Buah Rohani",
    subtitle: "Cara menghidupi Altar Pribadi Anda dan memahami karunia LumenPax",
    closeAriaLabel: "Tutup panduan",
    tabs: {
      altar: "1. Menghidupi Altar",
      free: "2. Santuari Terbuka",
      custody: "3. Model Ganda",
    },
    block1: {
      title: "Cara menghidupi Altar Anda",
      items: [
        {
          title: "Relung Altar",
          desc: "Ketuk gambar Santo Pelindung atau Bunda Maria untuk memilih pendoa syafaat Anda.",
          icon: "altar",
        },
        {
          title: "Lilin Doa",
          desc: "Tekan dan tahan selama 2 detik untuk menyalakan api suci bagi intensi Anda dalam keheningan.",
          icon: "candle",
        },
        {
          title: "Audio Paduan Suara",
          desc: "Berdoa bersama Audio Paduan Suara membantu Anda masuk dalam keheningan kontemplatif.",
          icon: "audio",
        },
        {
          title: "Instal di Layar Utama",
          desc: "Instal LumenPax dari browser (PWA) untuk masuk dalam 1 detik tanpa bilah alamat.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Santuari Terbuka 100% Gratis",
      tag: "Bagi seluruh umat beriman • Tanpa iklan atau akun",
      desc: "LumenPax tidak pernah memungut biaya untuk doa dan bebas iklan. Setiap umat Katolik memiliki akses bebas ke:",
      features: [
        "Altar Pribadi dengan Santo Pelindung dan Devosi Maria",
        "Lilin nazar yang menyala selama 7 hari",
        "Rosario Suci dan Koronka Kerahiman Ilahi langkah demi langkah",
        "Novena lengkap tanpa batas",
        "Kalender Orang Kudus dengan lebih dari 220 devosi",
        "Unduhan Gambar Devosional (2:3) dan Status Harian (9:16)",
        "Intensi pribadi dengan perlindungan privasi penuh",
      ],
      note: "Tanpa kata sandi atau email. Devosi Anda adalah milik Anda dan Tuhan.",
    },
    block3: {
      title: "Model Ganda Baru & Pemeliharaan",
      tag: "Santuari Terbuka + Dua Jalan Persaudaraan",
      features: [
        "Kit Vigili & Memorial Keluarga ($4,99 sekali bayar, 30 hari): Ruang Vigili Pribadi hingga 25 orang terkasih tanpa pendaftaran, Kartu Kenangan Liturgis 300 DPI siap cetak dengan QR, serta Memorial Syukur yang terjaga seumur hidup + 30 hari Audio Paduan Suara Offline.",
        "Penjaga Keluarga ($7,99/bulan atau $69/tahun): Audio Paduan Suara + Offline tak terbatas, Pelita Nazar Berkelanjutan, hingga 3 intensi bersamaan, Seni Sakral 300 DPI, 10 Kunci Persaudaraan tanpa pendaftaran untuk keluarga, serta Ruang Vigili tak terbatas.",
      ],
      clarificationTitle: "Prinsip Santuari Terbuka:",
      clarificationText: "Doa utama di LumenPax tetap 100% gratis tanpa akun maupun iklan. Kit Vigili ($4,99) dan Penjaga Keluarga ($7,99/bulan atau $69/tahun) menopang altar digital di seluruh dunia, termasuk di wilayah krisis.",
    },
    closeBtn: "Mengerti, kembali berdoa",
  },
  sw: {
    title: "Mwongozo wa Patakatifu na Matunda ya Kiroho",
    subtitle: "Jinsi ya kuishi katika Altare yako Binafsi na kuelewa zawadi za LumenPax",
    closeAriaLabel: "Funga mwongozo",
    tabs: {
      altar: "1. Kuishi Altareni",
      free: "2. Patakatifu Wazi",
      custody: "3. Muundo Pacha",
    },
    block1: {
      title: "Jinsi ya kutumia Altare yako",
      items: [
        {
          title: "Picha za Altare",
          desc: "Gusa picha ya Mtakatifu Msimamizi au Bikira Maria ili kuchagua waombezi wako.",
          icon: "altar",
        },
        {
          title: "Mshumaa wa Sala",
          desc: "Bonyeza na ushikilie kwa sekunde 2 ili kuwasha moto mtakatifu kwa ajili ya nia yako kimyakimya.",
          icon: "candle",
        },
        {
          title: "Sauti ya Kwaya",
          desc: "Kusali pamoja na Sauti ya Kwaya kunakusaidia kuingia katika tafakuri ya kina.",
          icon: "audio",
        },
        {
          title: "Sakinisha kwenye Skrini ya Mwanzo",
          desc: "Sakinisha LumenPax kutoka kwenye kivinjari (PWA) ili kuingia kwa sekunde 1 bila upau wa kivinjari.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Patakatifu Wazi 100% Bure",
      tag: "Kwa waamini wote • Bila matangazo wala akaunti",
      desc: "LumenPax haitozi malipo kwa ajili ya sala wala haina matangazo. Kila Mkatoliki ana ufikiaji huru wa:",
      features: [
        "Altare inayoweza kubinafsishwa yenye Mtakatifu Msimamizi na Bikira Maria",
        "Mshumaa wa nadhiri unaowaka kwa siku 7",
        "Rozari Takatifu na Taji ya Huruma ya Mungu hatua kwa hatua",
        "Novena kamili bila mipaka",
        "Kalenda ya Watakatifu yenye ibada zaidi ya 220",
        "Kupakua Picha za Ibada (2:3) na Hali ya Siku (9:16)",
        "Nia binafsi zenye ulinzi wa faragha kamili",
      ],
      note: "Hakuna nywila wala barua pepe inayohitajika. Ibada yako ni kati yako na Mungu.",
    },
    block3: {
      title: "Muundo Pacha Mpya na Ulinzi",
      tag: "Patakatifu Wazi + Njia Mbili za Kidugu",
      features: [
        "Kifurushi cha Kesha na Kumbukumbu ya Familia ($4.99 malipo ya mara moja, siku 30): Chumba cha Faragha cha Kesha kwa hadi wapendwa 25 bila usajili, Kadi za Kiliturujia za Kuchapisha za 300 DPI zenye QR na Kumbukumbu ya Shukrani zinazohifadhiwa maisha yote + siku 30 za Sauti ya Kwaya Nje ya Mtandao.",
        "Mlezi wa Familia ($7.99/mwezi au $69/mwaka): Sauti ya Kwaya + Nje ya Mtandao bila kikomo, Taa ya Nadhiri Endelevu, hadi nia 3 kwa wakati mmoja, Sanaa Takatifu ya 300 DPI, Funguo 10 za Kidugu bila usajili kwa familia na Vyumba vya Kesha visivyo na kikomo.",
      ],
      clarificationTitle: "Kanuni ya Patakatifu Wazi:",
      clarificationText: "Sala ya msingi katika LumenPax inabaki kuwa bure 100% bila akaunti wala matangazo. Kifurushi cha Kesha ($4.99) na Mlezi wa Familia ($7.99/mwezi au $69/mwaka) husaidia kudumisha madhabahu duniani kote.",
    },
    closeBtn: "Nimeelewa, rudi kwenye sala",
  },
  hr: {
    title: "Vodič kroz Svetište i Duhovni Plodovi",
    subtitle: "Kako živjeti svoj Osobni Oltar i razumjeti darove LumenPaxa",
    closeAriaLabel: "Zatvori vodič",
    tabs: {
      altar: "1. Život uz Oltar",
      free: "2. Otvoreno Svetište",
      custody: "3. Dualni Model",
    },
    block1: {
      title: "Kako koristiti svoj Oltar",
      items: [
        {
          title: "Oltarne Niše",
          desc: "Dodirnite sliku Sveca Zaštitnika ili Majke Božje kako biste odabrali svoje nebeske zagovornike.",
          icon: "altar",
        },
        {
          title: "Molitvena Svijeća",
          desc: "Pritisnite i držite 2 sekunde kako biste u tišini upalili posvećeni plamen za svoju nakanu.",
          icon: "candle",
        },
        {
          title: "Zborski Audio",
          desc: "Molitva uz zborski audio pomaže vam uroniti u duboku kontemplativnu sabranost.",
          icon: "audio",
        },
        {
          title: "Instaliraj na Početni Zaslon",
          desc: "Instalirajte LumenPax iz preglednika (PWA) za ulazak u 1 sekundi bez adresne trake.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "100% Besplatno Otvoreno Svetište",
      tag: "Za sve vjernike • Bez oglasa i računa",
      desc: "LumenPax ne naplaćuje molitvu i ne prikazuje oglase. Svaki vjernik ima trajan pristup:",
      features: [
        "Prilagodljivom Oltaru sa Svecem Zaštitnikom i Marijanskom pobožnošću",
        "Zavjetnoj svijeći koja gori 7 dana",
        "Svetoj Krunici i Krunici Božjeg Milosrđa korak po korak",
        "Potpunim devetnicama bez ograničenja",
        "Kalendaru svetaca s više od 220 pobožnosti",
        "Preuzimanju pobožnih sličica (2:3) i statusa dana (9:16)",
        "Osobnim nakanama zaštićenim potpunom privatnošću",
      ],
      note: "Bez lozinki i e-pošte. Vaša pobožnost pripada vama i Bogu.",
    },
    block3: {
      title: "Novi Dualni Model i Skrb",
      tag: "Otvoreno Svetište + Dva Bratska Puta",
      features: [
        "Paket za Bdjenje i Obiteljski Spomen ($4,99 jednokratno, 30 dana): Privatna Dvorana za Bdjenje do 25 bližnjih bez registracije, Liturgijske Uspomene za ispis u 300 DPI s QR kodom i Spomen Zahvalnosti sačuvan zauvijek + 30 dana Izvanmrežnog Zborskog Audija.",
        "Obiteljski Čuvar ($7,99/mj. ili $69/god.): Neograničen Zborski Audio + Izvanmrežni rad, Trajna Zavjetna Svjetiljka, do 3 istodobne nakane, Sveta Umjetnost 300 DPI, 10 Bratskih Ključeva bez registracije za obitelj i neograničene Dvorane za Bdjenje.",
      ],
      clarificationTitle: "Načelo Otvorenog Svetišta:",
      clarificationText: "Osnovna molitva u LumenPaxu ostaje 100 % besplatna, bez računa i bez oglasa. Paket za Bdjenje ($4,99) i Obiteljski Čuvar ($7,99/mj. ili $69/god.) održavaju digitalne oltare diljem svijeta, uključujući krizna područja.",
    },
    closeBtn: "Razumijem, povratak na molitvu",
  },
  ht: {
    title: "Gid Sanktyè a ak Fwi Espirityèl yo",
    subtitle: "Kijan pou viv Lotèl Pèsonèl ou epi konprann kado LumenPax yo",
    closeAriaLabel: "Fèmen gid la",
    tabs: {
      altar: "1. Viv sou Lotèl la",
      free: "2. Sanktyè Ouvè",
      custody: "3. Modèl Doub",
    },
    block1: {
      title: "Kijan pou itilize Lotèl ou a",
      items: [
        {
          title: "Nich Lotèl yo",
          desc: "Peze imaj Sen Patwon an oswa Manman Mari pou chwazi entèsesè ou yo.",
          icon: "altar",
        },
        {
          title: "Balèn Lapriyè",
          desc: "Peze epi kenbe pandan 2 segonn pou limen yon flanm sakre pou entansyon w an silans.",
          icon: "candle",
        },
        {
          title: "Odyo Koral",
          desc: "Priye ak Odyo Koral ede w antre nan yon rekèyman kontanplatif pwofon.",
          icon: "audio",
        },
        {
          title: "Enstale sou Ekran Akèy",
          desc: "Enstale LumenPax depi navigatè a (PWA) pou antre nan 1 segonn san ba adrès.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Sanktyè Ouvè 100% Gratis",
      tag: "Pou tout fidèl • San piblisite ni kont",
      desc: "LumenPax pa janm mande lajan pou priye e li pa gen piblisite. Chak katolik gen aksè lib ak:",
      features: [
        "Lotèl pèsonalize ak Sen Patwon ak Manman Mari",
        "Balèn votif ki limen pandan 7 jou",
        "Sen Wozè ak Chaplè Mizèrikòd Divin etap pa etap",
        "Tout Novèn yo konplè san limit",
        "Kalandriye Sen yo ak plis pase 220 devosyon",
        "Telechajman Imaj Devosyonèl (2:3) ak Estati Jounen an (9:16)",
        "Entansyon pèsonèl ak pwoteksyon konfidansyalite total",
      ],
      note: "San modpas ni imèl. Devosyon ou se pou ou ak Bondye.",
    },
    block3: {
      title: "Nouvo Modèl Doub ak Soutyen",
      tag: "Sanktyè Ouvè + De Chemen Fratènèl",
      features: [
        "Twous Veye ak Memoryal Fanmi ($4,99 yon sèl fwa, 30 jou): Sal Veye Prive pou jiska 25 moun ou renmen san enskripsyon, Kat Souvni Litijik pou Enprime 300 DPI ak QR ak Memoryal Rekonesans konsève pou tout lavi + 30 jou Odyo Koral San Entènèt.",
        "Gadyen Fanmi ($7,99/mwa oswa $69/ane): Odyo Koral + San Entènèt san limit, Lanp Votif Kontinyèl, jiska 3 entansyon an menm tan, Ar Sakre 300 DPI, 10 Kle Fratènèl san enskripsyon pou fanmi ak Sal Veye san limit.",
      ],
      clarificationTitle: "Prensip Sanktyè Ouvè a:",
      clarificationText: "Lapriyè esansyèl sou LumenPax rete 100% gratis san kont ni piblisite. Twous Veye a ($4,99) ak Gadyen Fanmi ($7,99/mwa oswa $69/ane) soutni lotèl dijital yo atravè lemonn.",
    },
    closeBtn: "Konprann, retounen nan lapriyè",
  },
  la: {
    title: "Dux Sanctuarii et Beneficia",
    subtitle: "Quomodo in Altari tuo Personali habites et dona LumenPax intellegas",
    closeAriaLabel: "Claude ducem",
    tabs: {
      altar: "1. Habitare Altare",
      free: "2. Sanctuarium Apertum",
      custody: "3. Exemplar Duplex",
    },
    block1: {
      title: "Quomodo Altare tuum habites",
      items: [
        {
          title: "Aediculae Altaris",
          desc: "Tange imaginem Sancti Patroni vel Beatae Virginis Mariae ut intercessores tuos quovis tempore eligas.",
          icon: "altar",
        },
        {
          title: "Cereus Orationis",
          desc: "Preme per duo secunda ut flammam sacram pro intentione tua in silentio et reverentia accendas.",
          icon: "candle",
        },
        {
          title: "Audio Velato Velo",
          desc: "Cum Audio Chorali oras, scrinium telephoni claudere potes ad vim servandam et distractiones vitandas.",
          icon: "audio",
        },
        {
          title: "Installa in Primo Scrinio",
          desc: "LumenPax ex navigatro (PWA) installa ut uno secundo pleno scrinio intres.",
          icon: "install",
        },
      ],
    },
    block2: {
      title: "Sanctuarium Apertum 100% Liberum",
      tag: "Omnibus fidelibus • Sine rationibus aut nuntiis",
      desc: "LumenPax nullas obices mercatorias aut nuntios pro oratione essentiali habet. Quisque fidelis liberum aditum habet ad:",
      features: [
        "Altare aptabile cum Sancto Patrono et Devotione Mariana",
        "Cereum Orationis per septem dies ardentem",
        "Sanctum Rosarium et Coronam Divinae Misericordiae cum Duce gradatim",
        "Novenas liturgicas integras sine limite",
        "Calendarium Sanctorum cum plus quam 220 devotionibus",
        "Imagines Devotionis (2:3) et Status Diei (9:16) depromendos",
        "Intentiones personales stricta secreta servatas",
      ],
      note: "Sine tesseris aut inscriptione electronica. Devotio tua Deo pertinet.",
    },
    block3: {
      title: "Novum Exemplar Duplex et Tutela",
      tag: "Sanctuarium Apertum + Duae Viae Fraternae",
      features: [
        "Instrumentum Vigiliae et Memorialis Familiaris ($4,99 semel, 30 dies): Aula Privata Vigiliae pro usque ad 25 caris sine inscriptione, Chartae Liturgicae Imprimendae ad 300 DPI cum signo QR et Memoriale Gratitudinis in perpetuum servata + 30 dies Audii Choralis Sine Rete.",
        "Custos Familiaris ($7,99/mense vel $69/anno): Audio Chorale + Sine Rete sine limite, Lampas Votiva Continua, usque ad 3 intentiones simul, Ars Sacra 300 DPI, 10 Claves Fraternae sine inscriptione pro familiaribus et Aulae Vigiliae sine limite.",
      ],
      clarificationTitle: "Principium Sanctuarii Aperti:",
      clarificationText: "Oratio essentialis in LumenPax semper 100% libera manet sine rationibus aut nuntiis. Instrumentum Vigiliae ($4,99) et Custos Familiaris ($7,99/mense vel $69/anno) altaria digitalia toto orbe sustinent, etiam in locis discriminis.",
    },
    closeBtn: "Intellexi, ad orationem redi",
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
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sanctuary-guide-title"
    >
      {/* Backdrop click to dismiss */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card / Bottom Sheet Container */}
      <div className="relative z-10 w-full sm:max-w-xl md:max-w-2xl bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border-t sm:border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden overscroll-contain flex flex-col max-h-[90dvh] sm:max-h-[85dvh] animate-in slide-in-from-bottom-6 duration-200">
        {/* Cabecera Litúrgica */}
        <div className="px-5 pt-5 pb-3 border-b border-[#D6CFC2] dark:border-zinc-800 flex items-start justify-between gap-3 w-full shrink-0 bg-[#F3EFE6]/60 dark:bg-[#18181B]">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37] shrink-0" />
              <h2
                id="sanctuary-guide-title"
                className="font-serif font-bold text-base sm:text-lg text-[#78530D] dark:text-[#E5C158] tracking-tight"
              >
                {content.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] font-sans leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={content.closeAriaLabel}
          >
            <X size={18} />
          </button>
        </div>

        {/* Selector de Pestañas / Bloques */}
        <div className="grid grid-cols-3 gap-1 p-2 bg-[#F3EFE6] dark:bg-[#27272A] border-b border-[#D6CFC2] dark:border-zinc-700 shrink-0 text-center">
          <button
            type="button"
            onClick={() => setActiveTab("altar")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center lining-nums tabular-nums ${
              activeTab === "altar"
                ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
            }`}
          >
            {content.tabs.altar}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("free")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center lining-nums tabular-nums ${
              activeTab === "free"
                ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
            }`}
          >
            {content.tabs.free}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("custody")}
            className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center lining-nums tabular-nums ${
              activeTab === "custody"
                ? "bg-[#D4AF37] text-[#111113] font-bold shadow-sm"
                : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
            }`}
          >
            {content.tabs.custody}
          </button>
        </div>

        {/* Contenido scrolleable del Bloque Activo */}
        <div className="p-5 pb-24 sm:p-6 sm:pb-24 overflow-y-auto overscroll-contain space-y-4 flex-1 text-left text-sm">
          {/* BLOQUE 1: CÓMO HABITAR TU ALTAR */}
          {activeTab === "altar" && (
            <div className="space-y-3.5 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] flex items-center gap-2">
                <Church size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>{content.block1.title}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {content.block1.items.map((item, i) => {
                  const IconComp = BLOCK1_ICONS[item.icon] || Church;
                  return (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] space-y-1.5 shadow-xs"
                    >
                      <div className="flex items-center gap-2 text-base">
                        <div className="w-7 h-7 rounded-lg bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/25 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                          <IconComp size={15} className="text-[#78530D] dark:text-[#D4AF37]" />
                        </div>
                        <h4 className="font-serif font-bold text-sm text-[#78530D] dark:text-[#E5C158]">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] font-sans leading-relaxed lining-nums tabular-nums">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* BLOQUE 2: SANTUARIO ABIERTO 100% LIBRE */}
          {activeTab === "free" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] flex items-center gap-2 lining-nums tabular-nums">
                  <Flame size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{content.block2.title}</span>
                </h3>
                <span className="text-xs uppercase font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-tight">
                  {content.block2.tag}
                </span>
              </div>

              <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed font-sans">
                {content.block2.desc}
              </p>

              <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] space-y-2.5 shadow-xs">
                {content.block2.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums"
                  >
                    <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-1">
                      <Check size={10} className="text-[#78530D] dark:text-[#E5C158]" strokeWidth={3} />
                    </div>
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] italic text-center font-serif leading-relaxed">
                {content.block2.note}
              </p>
            </div>
          )}

          {/* BLOQUE 3: MODELO DUAL Y SOSTENIMIENTO */}
          {activeTab === "custody" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] flex items-center gap-2">
                  <Shield size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{content.block3.title}</span>
                </h3>
                <span className="text-xs uppercase font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-tight">
                  {content.block3.tag}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] space-y-3 shadow-xs">
                {content.block3.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                      <Crown size={11} className="text-[#78530D] dark:text-[#E5C158]" />
                    </div>
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Principio del Santuario Abierto */}
              <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border-2 border-[#78530D]/35 dark:border-[#D4AF37]/40 space-y-1.5 shadow-sm">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                  {content.block3.clarificationTitle}
                </h4>
                <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] font-sans leading-relaxed lining-nums tabular-nums">
                  {content.block3.clarificationText}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Pie del Modal */}
        <div className="p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#D6CFC2] dark:border-zinc-800 shrink-0 bg-[#F3EFE6]/60 dark:bg-[#18181B] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-serif font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm active:scale-95 text-center"
          >
            {content.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
