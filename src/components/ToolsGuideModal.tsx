"use client";

import {
  X,
  Church,
  Flame,
  CalendarClock,
  Users,
  HeartHandshake,
  ScrollText,
  Shield,
  BookOpen,
  Check,
  Volume2,
} from "lucide-react";
import RosaryIcon from "@/components/RosaryIcon";
import { useScrollLock } from "@/lib/scrollLock";

interface ToolsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
}

const GUIDE_TEXTS: Record<
  string,
  {
    badge: string;
    title: string;
    subtitle: string;
    closeBtn: string;
    actionBtn: string;
    audioBadge: string;
    tools: Array<{
      title: string;
      description: string;
      category: string;
      hasAudio?: boolean;
    }>;
  }
> = {
  es: {
    badge: "Guía y Sentido del Santuario · LumenPax",
    title: "Recursos de Oración y su Sentido Sacro",
    subtitle: "El origen litúrgico y espiritual de cada elemento presente en tu santuario",
    closeBtn: "Cerrar",
    actionBtn: "Entrar en Oración",
    audioBadge: "Audio litúrgico disponible",
    tools: [
      {
        category: "Centro Litúrgico",
        title: "El Altar y el Tríptico Sagrado",
        description:
          "Presidido por la Cruz pascual de Cristo, este tríptico evoca la cantería sacra contemporánea. A su izquierda acoge a tu Santo Patrono como intercesor diario, y a su derecha a la Santísima Virgen María en su advocación predilecta.",
      },
      {
        category: "Comunión Votiva",
        title: "El Cirio de Oración (Lámpara Continua)",
        description:
          "Signo vivo de fe y oración. Al encenderlo, tu ofrenda se une en comunión espiritual a miles de cirios encendidos por hermanos en todo el mundo, sin algoritmos ni publicidad invasiva.",
      },
      {
        category: "Devoción Canónica",
        title: "El Santo Rosario Meditado",
        description:
          "Secuencia canónica de misterios (Gozosos, Dolorosos, Gloriosos y Luminosos) con collar visual estático, iluminación de cuentas doradas, respuesta háptica, acompañamiento coral y conmutador litúrgico en latín.",
      },
      {
        category: "Tiempo de Gracia",
        title: "El Novenario de Intercesión",
        description:
          "Nueve días continuos de oración perseverante por una causa de salud, familia o necesidad urgente, con recordatorios discretos que te asisten en la perseverancia cotidiana.",
      },
      {
        category: "Oración Diaria",
        title: "Devocionario Personal (Alba y Ocaso)",
        description:
          "Lectura inmersiva en letra grande para consagrar la mañana al despertar y dar gracias antes del descanso nocturno, con acceso íntegro a las 12 Oraciones Fundamentales del Catecismo de la Iglesia Católica.",
        hasAudio: true,
      },
      {
        category: "Caridad Viva",
        title: "Muro de Comunidad e Intercesión",
        description:
          "Espacio fraterno donde encomendar tus peticiones o unirte con un toque en cadena de oración a las causas de otros hermanos, compartiendo enlaces universales de intercesión.",
      },
      {
        category: "Comunión Fraterna",
        title: "Capilla Íntima de Oración",
        description:
          "Círculo cerrado y confidencial de intercesión donde congregar a tus seres queridos o comunidad ante una necesidad urgente. Permite encender cirios conjuntos y acompañarse en oración continua de forma 100% privada, sin cuentas ni registro de datos.",
      },
      {
        category: "Vigilia & Memorial",
        title: "Kit de Vigilia y Memorial Familiar ($4,99 pago único, 30 días)",
        description:
          "Sala Privada de Vigilia para hasta 25 seres queridos sin registro, Recordatorios Litúrgicos Imprimibles a 300 DPI con QR y Memorial de Gratitud conservados de por vida + 30 días de Audio Coral Offline.",
      },
      {
        category: "Sostenimiento Sagrado",
        title: "Custodio Familiar ($7,99/mes o $69/año)",
        description:
          "Audio Coral + Offline ilimitado, Lámpara Votiva Continua, hasta 3 intenciones simultáneas, Arte Sacro 300 DPI, 10 Llaves Fraternas sin registro para familiares y Salas de Vigilia ilimitadas.",
      },
    ],
  },
  en: {
    badge: "Sanctuary Guide & Meaning · LumenPax",
    title: "Sacred Elements of Prayer & Their Meaning",
    subtitle: "The liturgical and spiritual purpose of each element in your sanctuary",
    closeBtn: "Close",
    actionBtn: "Enter into Prayer",
    audioBadge: "Liturgical audio available",
    tools: [
      {
        category: "Liturgical Core",
        title: "The Altar & Sacred Triptych",
        description:
          "Anchored by the Easter Cross of Christ, this triptych evokes contemporary sacred masonry. On the left it welcomes your Patron Saint as a daily intercessor, and on the right the Blessed Virgin Mary under your cherished devotion.",
      },
      {
        category: "Votive Communion",
        title: "The Prayer Candle (Continuous Lamp)",
        description:
          "A living sign of faith and prayer. When lit, your offering joins in spiritual communion with thousands of candles lit by brothers and sisters worldwide, free from algorithms and invasive ads.",
      },
      {
        category: "Devotion of the Church",
        title: "The Contemplative Holy Rosary",
        description:
          "Canonical sequence of mysteries (Joyful, Sorrowful, Glorious, and Luminous) featuring a static visual bead ring, sequential gold illumination, haptic response, choral accompaniment, and liturgical Latin toggle.",
      },
      {
        category: "Season of Grace",
        title: "The Intercessory Novena",
        description:
          "Nine continuous days of persevering prayer for health, family, or urgent needs, accompanied by discrete device reminders to foster daily perseverance.",
      },
      {
        category: "Daily Prayer",
        title: "Personal Devotional (Dawn & Dusk)",
        description:
          "Immersive large-font reading mode to consecrate the morning upon waking and give thanks before night rest, with full access to the 12 Fundamental Prayers of the Catechism of the Catholic Church.",
        hasAudio: true,
      },
      {
        category: "Living Charity",
        title: "Community & Intercession Wall",
        description:
          "A fraternal space to entrust your intentions or join with a single touch in a chain of prayer for others, sharing universal intercession links.",
      },
      {
        category: "Fraternal Communion",
        title: "Intimate Prayer Chapel",
        description:
          "A private, confidential intercession circle to gather loved ones or community for an urgent cause. Light candles together and unite in continuous prayer 100% privately, without accounts or data registration.",
      },
      {
        category: "Vigil & Memorial",
        title: "Vigil & Family Memorial Kit ($4.99 one-time, 30 days)",
        description:
          "Private Vigil Room for up to 25 loved ones with no sign-up, 300 DPI printable liturgical keepsakes with QR, and a Gratitude Memorial preserved for life + 30 days of Offline Choral Audio.",
      },
      {
        category: "Sacred Stewardship",
        title: "Family Custodian ($7.99/mo or $69/yr)",
        description:
          "Unlimited Choral Audio + Offline access, Continuous Votive Lamp, up to 3 simultaneous intentions, 300 DPI Sacred Art, 10 Fraternal Keys with no sign-up for family members, and unlimited Vigil Rooms.",
      },
    ],
  },
  pt: {
    badge: "Guia do Santuário e seu Sentido · LumenPax",
    title: "Recursos de Oração e seu Sentido Sagrado",
    subtitle: "O propósito litúrgico e espiritual de cada elemento em seu santuário",
    closeBtn: "Fechar",
    actionBtn: "Entrar em Oração",
    audioBadge: "Áudio litúrgico disponível",
    tools: [
      {
        category: "Centro Litúrgico",
        title: "O Altar e o Tríptico Sagrado",
        description:
          "Presidido pela Cruz pascal de Cristo, este tríptico acolhe seu Santo Padroeiro à esquerda e a Santíssima Virgem Maria à direita sob a sua invocação predileta.",
      },
      {
        category: "Comunhão Votiva",
        title: "A Vela de Oração (Lâmpada Contínua)",
        description:
          "Sinal vivo de fé e oração. Sua luz se une em comunhão a milhares de velas acesas no mundo, livre de algoritmos e anúncios.",
      },
      {
        category: "Devoção Canônica",
        title: "O Santo Rosário Meditado",
        description:
          "Mistérios canônicos com anel visual estático, contas douradas, resposta tátil, áudio coral contínuo com tela ativa e alternador litúrgico em latim.",
      },
      {
        category: "Tempo de Graça",
        title: "A Novena de Intercessão",
        description:
          "Nove dias contínuos de oração perseverante com lembretes discretos para saúde, família ou causas urgentes.",
      },
      {
        category: "Oração Diária",
        title: "Devocionário Pessoal (Alba e Ocaso)",
        description:
          "Modo de leitura com letras grandes para a manhã e a noite, incluindo as 12 Orações Fundamentais do Catecismo da Igreja Católica.",
        hasAudio: true,
      },
      {
        category: "Caridade Viva",
        title: "Muro Comunitário de Intercessão",
        description:
          "Espaço fraterno para encomendar preces e unir-se com um toque à oração de outros irmãos com links universais.",
      },
      {
        category: "Comunhão Fraterna",
        title: "Capela Íntima de Oração",
        description:
          "Círculo fechado e confidencial de intercessão para reunir entes queridos ou sua comunidade diante de uma necessidade urgente. Permite acender velas conjuntas e permanecer em oração contínua 100% privada, sem contas nem registo de dados.",
      },
      {
        category: "Vigília e Memorial",
        title: "Kit de Vigília e Memorial Familiar ($4,99 pagamento único, 30 dias)",
        description:
          "Sala Privada de Vigília para até 25 entes queridos sem registo, Lembranças Litúrgicas Imprimíveis em 300 DPI com QR e Memorial de Gratidão preservados para toda a vida + 30 dias de Áudio Coral Offline.",
      },
      {
        category: "Sustentação Sagrada",
        title: "Custódio Familiar ($7,99/mês ou $69/ano)",
        description:
          "Áudio Coral + Offline ilimitado, Lâmpada Votiva Contínua, até 3 intenções simultâneas, Arte Sacra 300 DPI, 10 Chaves Fraternas sem registo para familiares e Salas de Vigília ilimitadas.",
      },
    ],
  },
  it: {
    badge: "Guida del Santuario e Senso Sacro · LumenPax",
    title: "Risorse di Preghiera e loro Senso Sacro",
    subtitle: "L'origine liturgica e spirituale di ogni elemento del tuo santuario",
    closeBtn: "Chiudi",
    actionBtn: "Entrare in Preghiera",
    audioBadge: "Audio liturgico disponibile",
    tools: [
      {
        category: "Centro Liturgico",
        title: "L'Altare e il Trittico Sacro",
        description:
          "Presieduto dalla Croce pasquale di Cristo, accoglie il tuo Santo Patrono a sinistra e la Beata Vergine Maria a destra.",
      },
      {
        category: "Comunione Votiva",
        title: "Il Cero di Preghiera (Lampada Continua)",
        description:
          "Segno vivente di fede unito in comunione spirituale a migliaia di ceri nel mondo, senza algoritmi né pubblicità.",
      },
      {
        category: "Devozione Ecclesiale",
        title: "Il Santo Rosario Meditato",
        description:
          "Misteri canonici con anello visivo statico, illuminazione dorata, risposta aptica, audio corale e commutatore in latino.",
      },
      {
        category: "Tempo di Grazia",
        title: "La Novena di Intercessione",
        description:
          "Nove giorni consecutivi di preghiera perseverante con promemoria discreti sul tuo dispositivo.",
      },
      {
        category: "Preghiera Quotidiana",
        title: "Devozionario Personale (Alba e Tramonto)",
        description:
          "Lettura immersiva a caratteri grandi con le 12 Preghiere Fondamentali del Catechismo della Chiesa Cattolica.",
        hasAudio: true,
      },
      {
        category: "Carità Vivente",
        title: "Bacheca di Comunità e Intercessione",
        description:
          "Spazio fraterno per affidare intenzioni e unirsi in preghiera con un solo tocco a beneficio di altri fratelli.",
      },
      {
        category: "Comunione Fraterna",
        title: "Cappella Intima di Preghiera",
        description:
          "Cerchia privata e confidenziale di intercessione per riunire i propri cari o la comunità per un'intenzione urgente. Permette di accendere candele insieme e pregare continuamente in modo 100% riservato, senza account né registrazione dati.",
      },
      {
        category: "Veglia e Memoriale",
        title: "Kit Veglia e Memoriale Familiare ($4,99 una tantum, 30 giorni)",
        description:
          "Sala Privata di Veglia per fino a 25 persone care senza registrazione, Ricordini Liturgici Stampabili a 300 DPI con QR e Memoriale di Gratitudine conservati per sempre + 30 giorni di Audio Corale Offline.",
      },
      {
        category: "Sostegno Sacro",
        title: "Custode Familiare ($7,99/mese o $69/anno)",
        description:
          "Audio Corale + Offline illimitato, Lampada Votiva Continua, fino a 3 intenzioni simultanee, Arte Sacra 300 DPI, 10 Chiavi Fraterne senza registrazione per i familiari e Sale di Veglia illimitate.",
      },
    ],
  },
  fr: {
    badge: "Guide du Sanctuaire et Sens Sacré · LumenPax",
    title: "Ressources de Prière et leur Sens Sacré",
    subtitle: "La vocation liturgique et spirituelle de chaque élément de votre sanctuaire",
    closeBtn: "Fermer",
    actionBtn: "Entrer en Prière",
    audioBadge: "Audio liturgique disponible",
    tools: [
      {
        category: "Cœur Liturgique",
        title: "L'Autel et le Triptyque Sacré",
        description:
          "Présidé par la Croix pascale du Christ, ce triptyque accueille votre Saint Patron à gauche et la Très Sainte Vierge Marie à droite.",
      },
      {
        category: "Communion Votive",
        title: "Le Cierge de Prière (Lampe Continue)",
        description:
          "Signe vivant de foi et de prière uni en communion spirituelle à des milliers de cierges dans le monde entier.",
      },
      {
        category: "Dévotion Canonique",
        title: "Le Saint Rosaire Médité",
        description:
          "Mystères canoniques avec collier visuel fixe, grains dorés, retour haptique, audio choral et bascule liturgique en latin.",
      },
      {
        category: "Temps de Grâce",
        title: "La Neuvaine d'Intercession",
        description:
          "Neuf jours consécutifs de prière persévérante avec rappels discrets pour vos intentions urgentes.",
      },
      {
        category: "Prière Quotidienne",
        title: "Dévotionnaire Personnel (Aube et Crépuscule)",
        description:
          "Lecture immersive en grands caractères comprenant les 12 Prières Fondamentales du Catéchisme de l'Église Catholique.",
        hasAudio: true,
      },
      {
        category: "Charité Vivante",
        title: "Mur Communautaire d'Intercession",
        description:
          "Espace fraternel pour confier des intentions et rejoindre en un geste une chaîne de prière fraternelle.",
      },
      {
        category: "Communion Fraternelle",
        title: "Chapelle Intime de Prière",
        description:
          "Cercle privé et confidentiel d'intercession pour réunir proches et communauté autour d'une intention urgente. Permet d'allumer des cierges conjoints et de prier sans interruption, 100% privé sans compte ni collecte de données.",
      },
      {
        category: "Veillée et Mémorial",
        title: "Kit Veillée et Mémorial Familial ($4,99 paiement unique, 30 jours)",
        description:
          "Salle Privée de Veillée jusqu'à 25 proches sans inscription, Souvenirs Liturgiques Imprimables à 300 DPI avec QR et Mémorial de Gratitude conservés à vie + 30 jours d'Audio Choral Hors Ligne.",
      },
      {
        category: "Soutien Sacré",
        title: "Gardien Familial ($7,99/mois ou $69/an)",
        description:
          "Audio Choral + Hors Ligne illimité, Lampe Votive Continue, jusqu'à 3 intentions simultanées, Art Sacré 300 DPI, 10 Clés Fraternelles sans inscription pour la famille et Salles de Veillée illimitées.",
      },
    ],
  },
  pl: {
    badge: "Przewodnik i Sens Sanktuarium · LumenPax",
    title: "Duchowe Znaki Modlitwy i ich Święty Sens",
    subtitle: "Liturgiczne i duchowe znaczenie każdego elementu Twojego sanktuarium",
    closeBtn: "Zamknij",
    actionBtn: "Wejdź w Modlitwę",
    audioBadge: "Dostępny dźwięk liturgiczny",
    tools: [
      {
        category: "Serce Liturgiczne",
        title: "Ołtarz i Święty Tryptyk",
        description:
          "Ołtarz z paschalnym Krzyżem Chrystusa, goszczący po lewej Świętego Patrona, a po prawej Matkę Bożą.",
      },
      {
        category: "Komunia Wotywna",
        title: "Znicz Modlitewny (Niegasnąca Lampka)",
        description:
          "Żywy znak modlitwy i wiary łączący w duchowej komunii tysiące płomieni na świecie, wolny od algorytmów i reklam.",
      },
      {
        category: "Nabożeństwo Kościoła",
        title: "Rozważany Święty Różaniec",
        description:
          "Sekwencja tajemnic ze statycznym wieńcem, złotym podświetleniem, wibracją, podkładem chóralnym i łaciną.",
      },
      {
        category: "Czas Łaski",
        title: "Nowenna Wstawiennicza",
        description:
          "Dziewięć dni nieustannej modlitwy z dyskretnymi powiadomieniami wspierającymi wierność modlitwie.",
      },
      {
        category: "Codzienna Modlitwa",
        title: "Osobisty Modlitewnik (Świt i Zmierzch)",
        description:
          "Tryb czytania dużą czcionką z 12 Podstawowymi Modlitwami Katechizmu Kościoła Katolickiego.",
        hasAudio: true,
      },
      {
        category: "Żywa Miłość",
        title: "Ściana Wspólnoty i Wstawiennictwa",
        description:
          "Braterska przestrzeń do powierzania intencji i dołączania jednym dotknięciem do łańcucha modlitewnego.",
      },
      {
        category: "Wspólnota Braterska",
        title: "Kameralna Kaplica Modlitwy",
        description:
          "Zamknięty, poufny krąg wstawienniczy gromadzący bliskich lub wspólnotę wokół pilnej intencji. Umożliwia wspólne zapalanie świec i trwanie w modlitwie w 100% prywatnie, bez kont i rejestracji danych.",
      },
      {
        category: "Czuwanie i Memoriał",
        title: "Zestaw Czuwania i Pamięci Rodzinnej ($4,99 jednorazowo, 30 dni)",
        description:
          "Prywatna Sala Czuwania dla maksymalnie 25 bliskich bez rejestracji, Pamiątki Liturgiczne do druku 300 DPI z QR oraz Memoriał Wdzięczności zachowany na zawsze + 30 dni Chóralnego Audio Offline.",
      },
      {
        category: "Święte Podtrzymanie",
        title: "Kustosz Rodzinny ($7,99/mies. lub $69/rok)",
        description:
          "Nielimitowane Audio Chóralne + Offline, Nieustanna Lampka Wotywna, do 3 intencji jednocześnie, Sztuka Sakralna 300 DPI, 10 Kluczy Braterskich bez rejestracji dla rodziny oraz nielimitowane Sale Czuwania.",
      },
    ],
  },
  de: {
    badge: "Leitfaden und Sinn des Heiligtums · LumenPax",
    title: "Elemente des Gebets und ihr heiliger Sinn",
    subtitle: "Der liturgische und geistliche Sinn jedes Elements in deinem Heiligtum",
    closeBtn: "Schließen",
    actionBtn: "Ins Gebet eintreten",
    audioBadge: "Liturgisches Audio verfügbar",
    tools: [
      {
        category: "Liturgische Mitte",
        title: "Der Altar und das Heilige Triptychon",
        description:
          "Geprägt durch das Osterkreuz Christi, empfängt es links deinen Schutzpatron und rechts die selige Jungfrau Maria.",
      },
      {
        category: "Votiv-Gemeinschaft",
        title: "Die Gebetskerze (Stetes Licht)",
        description:
          "Lebendiges Zeichen des Gebets, vereint in geistlicher Gemeinschaft mit tausenden Kerzen weltweit, ohne Algorithmen oder Werbung.",
      },
      {
        category: "Kanonische Andacht",
        title: "Der Betrachtete Heilige Rosenkranz",
        description:
          "Kanonische Folge der Geheimnisse mit statischem Perlenring, goldener Beleuchtung, haptischer Rückmeldung und Chorbegleitung.",
      },
      {
        category: "Gnadenzeit",
        title: "Die Fürbitt-Novene",
        description:
          "Neun aufeinanderfolgende Tage beharrlichen Gebets für Familie, Gesundheit oder drängende Anliegen.",
      },
      {
        category: "Tägliches Gebet",
        title: "Persönliches Gebetbuch (Morgen und Abend)",
        description:
          "Großschrift-Lesemodus mit den 12 Grundgebeten des Katechismus der Katholischen Kirche.",
        hasAudio: true,
      },
      {
        category: "Lebendige Nächstenliebe",
        title: "Gemeinschafts- und Fürbittwand",
        description:
          "Geschwisterlicher Raum, um Anliegen anzuvertrauen und sich mit einer Berührung Gebetsketten anzuschließen.",
      },
      {
        category: "Brüderliche Gemeinschaft",
        title: "Stille Gebetskapelle",
        description:
          "Ein vertraulicher, privater Fürbittekreis, um Angehörige und Freunde für ein dringendes Anliegen zu versammeln. Ermöglicht das gemeinsame Entzünden von Kerzen und anhaltendes Gebet – 100% privat, ohne Konten und ohne Datenregistrierung.",
      },
      {
        category: "Wache & Gedenken",
        title: "Wach- & Familiengedenk-Kit ($4,99 einmalig, 30 Tage)",
        description:
          "Privater Gebetswach-Raum für bis zu 25 Angehörige ohne Registrierung, druckbare liturgische Andenken in 300 DPI mit QR und ein lebenslang bewahrtes Dankes-Memorial + 30 Tage Offline-Choraudio.",
      },
      {
        category: "Heilige Fürsorge",
        title: "Familien-Kustos ($7,99/Monat oder $69/Jahr)",
        description:
          "Unbegrenztes Choraudio + Offline-Modus, Stetes Votivlicht, bis zu 3 gleichzeitige Anliegen, Sakrale Kunst in 300 DPI, 10 Brüderliche Schlüssel ohne Registrierung für Verwandte und unbegrenzte Wach-Räume.",
      },
    ],
  },
  tl: {
    badge: "Gabay at Banal na Kahulugan · LumenPax",
    title: "Mga Banal na Bahagi ng Panalangin",
    subtitle: "Ang liturhikal at espiritwal na layunin ng bawat bahagi sa iyong santuwaryo",
    closeBtn: "Isara",
    actionBtn: "Pumasok sa Panalangin",
    audioBadge: "Mayroong liturhikal na audio",
    tools: [
      {
        category: "Liturhikal na Sentro",
        title: "Ang Dambana at Banal na Triptiko",
        description:
          "Pinangungunahan ng Krus ni Kristo, tinatanggap sa kaliwa ang iyong Santong Patron at sa kanan ang Mahal na Birheng Maria.",
      },
      {
        category: "Banal na Pakikiisa",
        title: "Ang Kandila ng Panalangin (Patuloy na Ilaw)",
        description:
          "Buhay na tanda ng pananampalataya na kaisa ng libu-libong kandila sa buong mundo, malaya sa mga anunsyo at algorithm.",
      },
      {
        category: "Kanonikal na Debosyon",
        title: "Ang Banal na Rosaryo sa Pagninilay",
        description:
          "Kanonikal na pagkakasunod-sunod ng mga misteryo na may gintong ilaw ng mga butil, haptic feedback, at kasamang koro.",
      },
      {
        category: "Panahon ng Biyaya",
        title: "Ang Nobena ng Pamamagitan",
        description:
          "Siyam na araw ng matiyagang panalangin para sa kalusugan, pamilya, o mahalagang pangangailangan.",
      },
      {
        category: "Pang-araw-araw na Panalangin",
        title: "Personal na Aklat-Dasalan (Umaga at Gabi)",
        description:
          "Malaking titik na pagbasa kasama ang 12 Pangunahing Panalangin ng Katesismo ng Simbahang Katolika.",
        hasAudio: true,
      },
      {
        category: "Buhay na Kawanggawa",
        title: "Dingding ng Komunidad at Pamamagitan",
        description:
          "Kapatirang espasyo upang magtagubilin ng mga panalangin at makiisa sa isang pindot sa iba pang mga kapatid.",
      },
      {
        category: "Kapatirang Pakikipag-isa",
        title: "Munting Kapilya ng Panalangin",
        description:
          "Isang pribado at kumpidensyal na pangkat ng pamamagitan upang tipunin ang mga mahal sa buhay o pamayanan para sa isang agarang pangangailangan. Magsindi ng magkakasamang kandila nang 100% pribado, walang rehistrasyon o account.",
      },
      {
        category: "Vigil at Alaala",
        title: "Kit ng Vigil at Pamilyang Alaala ($4.99 isang beses, 30 araw)",
        description:
          "Pribadong Silid ng Vigil para sa hanggang 25 mahal sa buhay nang walang rehistrasyon, 300 DPI na napi-print na alaala na may QR, at Memorial ng Pasasalamat na iingatan habambuhay + 30 araw na Offline Choral Audio.",
      },
      {
        category: "Banal na Pagkalinga",
        title: "Kustodyo ng Pamilya ($7.99/buwan o $69/taon)",
        description:
          "Walang-limitasyong Choral Audio + Offline, Patuloy na Lamparang Votiva, hanggang 3 sabayang intensyon, 300 DPI Sacred Art, 10 Kapatirang Susi na walang rehistrasyon para sa pamilya, at walang-limitasyong Silid ng Vigil.",
      },
    ],
  },
  ml: {
    badge: "സങ്കേത മാർഗ്ഗരേഖ · LumenPax",
    title: "പ്രാർത്ഥനാ ഘടകങ്ങളും അവയുടെ വിശുദ്ധ അർത്ഥവും",
    subtitle: "നിങ്ങളുടെ അൾത്താരയിലെ ഓരോ ഘടകത്തിന്റെയും ആത്മീയ പ്രാധാന്യം",
    closeBtn: "അടയ്ക്കുക",
    actionBtn: "പ്രാർത്ഥനയിലേക്ക് പ്രവേശിക്കുക",
    audioBadge: "ലിറ്റർജിക്കൽ ഓഡിയോ ലഭ്യമാണ്",
    tools: [
      {
        category: "ലിറ്റർജിക്കൽ കേന്ദ്രം",
        title: "അൾത്താരയും വിശുദ്ധ ത്രിത്വ രൂപരേഖയും",
        description:
          "ക്രിസ്തുവിന്റെ ഉയർത്തെഴുന്നേൽപ്പിന്റെ കുരിശിൻ കീഴിൽ നിങ്ങളുടെ മധ്യസ്ഥ വിശുദ്ധരെയും പരിശുദ്ധ കന്യകാമറിയത്തെയും പ്രതിഷ്ഠിക്കുന്നു.",
      },
      {
        category: "പ്രതിഷ്ഠാ കൂട്ടായ്മ",
        title: "പ്രാർത്ഥനാ മെഴുകുതിരി (അണയാത്ത ദീപം)",
        description:
          "വിശ്വാസത്തിന്റെ ജീവിക്കുന്ന അടയാളം, ലോകമെമ്പാടുമുള്ള സഹോദരങ്ങളുടെ മെഴുകുതിരികളുമായി ആത്മീയ ഐക്യത്തിൽ ഒന്നിക്കുന്നു.",
      },
      {
        category: "സഭാ ഭക്തി",
        title: "വിശുദ്ധ ജപമാല ധ്യാനം",
        description:
          "സ്വർണ്ണ മണികളും ഹൃദ്യമായ പ്രതികരണവുമായി വിചിന്തനത്തോടെയുള്ള ജപമാല പ്രാർത്ഥന.",
      },
      {
        category: "കൃപയുടെ സമയം",
        title: "മധ്യസ്ഥ നൊവേന",
        description:
          "ആരോഗ്യം, കുടുംബം അല്ലെങ്കിൽ അത്യാവശ്യ കാര്യങ്ങൾക്കായി ഒൻപത് ദിവസത്തെ തുടർച്ചയായ പ്രാർത്ഥന.",
      },
      {
        category: "പ്രതിദിന പ്രാർത്ഥന",
        title: "വ്യക്തിഗത ഭക്തിപുസ്തകം (പ്രഭാതവും സന്ധ്യയും)",
        description:
          "കത്തോലിക്കാ മതബോധനത്തിന്റെ 12 അടിസ്ഥാന പ്രാർത്ഥനകൾ ഉൾക്കൊള്ളുന്ന വായന.",
        hasAudio: true,
      },
      {
        category: "ജീവിക്കുന്ന സ്നേഹം",
        title: "സഹോദര കൂട്ടായ്മാ മതിൽ",
        description:
          "പ്രാർത്ഥനാ നിയോഗങ്ങൾ സമർപ്പിക്കാനും മറ്റുള്ളവരുമായി ഐക്യപ്പെടാനുമുള്ള സ്ഥലം.",
      },
      {
        category: "സാഹോദര്യ കൂട്ടായ്മ",
        title: "സന്ധ്യാ നമസ്കാരം പ്രാർത്ഥനാ കൂട്ടായ്മ",
        description:
          "അടിയന്തിര നിയോഗങ്ങൾക്കായി പ്രിയപ്പെട്ടവരെയും സമൂഹത്തെയും ഒരുമിച്ച് കൂട്ടുന്ന രഹസ്യ പ്രാർത്ഥനാ കൂട്ടായ്മ. അക്കൗണ്ടോ വിവര ശേഖരണമോ ഇല്ലാതെ 100% സ്വകാര്യമായി തിരി തെളിയിച്ച് തുടർച്ചയായി പ്രാർത്ഥിക്കാം.",
      },
      {
        category: "ജാഗരണവും സ്മാരകവും",
        title: "വിജിൽ & കുടുംബ സ്മാരക കിറ്റ് ($4.99 ഒറ്റത്തവണ, 30 ദിവസം)",
        description:
          "രജിസ്ട്രേഷൻ ഇല്ലാതെ 25 പ്രിയപ്പെട്ടവർക്കായി സ്വകാര്യ വിജിൽ മുറി, QR ഉള്ള 300 DPI പ്രിന്റ് ചെയ്യാവുന്ന ഓർമ്മക്കുറിപ്പുകൾ, ആജീവനാന്ത കൃതജ്ഞതാ സ്മാരകം + 30 ദിവസത്തെ ഓഫ്‌ലൈൻ കോറൽ ഓഡിയോ.",
      },
      {
        category: "വിശുദ്ധ സംരക്ഷണം",
        title: "കുടുംബ കസ്റ്റോഡിയൻ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം)",
        description:
          "പരിധിയില്ലാത്ത കോറൽ ഓഡിയോ + ഓഫ്‌ലൈൻ, അണയാത്ത വിളക്ക്, ഒരേസമയം 3 നിയോഗങ്ങൾ വരെ, 300 DPI വിശുദ്ധ ചിത്രങ്ങൾ, കുടുംബാംഗങ്ങൾക്ക് രജിസ്ട്രേഷൻ ഇല്ലാത്ത 10 സാഹോദര്യ കീകൾ, പരിധിയില്ലാത്ത വിജിൽ മുറികൾ.",
      },
    ],
  },
  id: {
    badge: "Panduan Santuari · LumenPax",
    title: "Unsur Doa Kudus dan Maknanya",
    subtitle: "Tujuan liturgis dan rohani dari setiap elemen di santuari Anda",
    closeBtn: "Tutup",
    actionBtn: "Masuk ke dalam Doa",
    audioBadge: "Audio liturgis tersedia",
    tools: [
      {
        category: "Pusat Liturgi",
        title: "Altar dan Triptik Kudus",
        description:
          "Dipimpin oleh Salib Kristus, menyambut Santo Pelindung dan Santa Perawan Maria sebagai perantara doa harian.",
      },
      {
        category: "Persekutuan Votif",
        title: "Lilin Doa (Pelita Tak Kunjung Padam)",
        description:
          "Tanda iman yang hidup, bersatu secara rohani dengan ribuan lilin umat di seluruh dunia.",
      },
      {
        category: "Devosi Gereja",
        title: "Doa Rosario Suci Renungan",
        description:
          "Urutan misteri kanonik dengan butiran emas, umpan balik haptik, dan iringan paduan suara.",
      },
      {
        category: "Waktu Rahmat",
        title: "Novena Permohonan",
        description:
          "Sembilan hari doa bertekun bagi keluarga, kesehatan, atau intensi mendesak.",
      },
      {
        category: "Doa Harian",
        title: "Buku Doa Pribadi (Fajar & Senja)",
        description:
          "Mode membaca huruf besar dengan 12 Doa Pokok Katekismus Gereja Katolik.",
        hasAudio: true,
      },
      {
        category: "Kasih yang Hidup",
        title: "Tembok Komunitas dan Syafaat",
        description:
          "Ruang persaudaraan untuk menitipkan permohonan dan bersatu dalam rantai doa.",
      },
      {
        category: "Persekutuan Persaudaraan",
        title: "Kapel Hening Doa",
        description:
          "Lingkaran syafaat tertutup dan rahasia untuk mengumpulkan orang-orang terkasih atau komunitas demi ujud mendesak. Menyalakan lilin bersama dalam doa berkelanjutan secara 100% pribadi, tanpa akun maupun pendataan.",
      },
      {
        category: "Vigili & Memorial",
        title: "Kit Vigili & Memorial Keluarga ($4,99 sekali bayar, 30 hari)",
        description:
          "Ruang Vigili Pribadi hingga 25 orang terkasih tanpa pendaftaran, Kartu Kenangan Liturgis 300 DPI siap cetak dengan QR, serta Memorial Syukur yang terjaga seumur hidup + 30 hari Audio Paduan Suara Offline.",
      },
      {
        category: "Pemeliharaan Suci",
        title: "Penjaga Keluarga ($7,99/bulan atau $69/tahun)",
        description:
          "Audio Paduan Suara + Offline tak terbatas, Pelita Nazar Berkelanjutan, hingga 3 intensi bersamaan, Seni Sakral 300 DPI, 10 Kunci Persaudaraan tanpa pendaftaran untuk keluarga, serta Ruang Vigili tak terbatas.",
      },
    ],
  },
  vi: {
    badge: "Hướng Dẫn Nơi Thánh · LumenPax",
    title: "Các Yếu Tố Cầu Nguyện Thánh & Ý Nghĩa",
    subtitle: "Mục đích phụng vụ và thiêng liêng của từng thành phần trong nơi cầu nguyện",
    closeBtn: "Đóng",
    actionBtn: "Bước Vào Cầu Nguyện",
    audioBadge: "Có âm thanh phụng vụ",
    tools: [
      {
        category: "Trung Tâm Phụng Vụ",
        title: "Bàn Thờ & Triptych Thánh",
        description:
          "Dưới bóng Thánh Giá Phục Sinh của Chúa Kitô, đón tiếp Thánh Bổn Mạng và Đức Mẹ chở che.",
      },
      {
        category: "Hiệp Thông Tận Hiến",
        title: "Nến Cầu Nguyện (Đèn Cháy Liên Lỉ)",
        description:
          "Dấu chỉ đức tin sống động, hiệp thông thiêng liêng cùng hàng ngàn tín hữu khắp thế giới.",
      },
      {
        category: "Lòng Sùng Kính",
        title: "Kinh Mân Côi Suy Niệm",
        description:
          "Mầu nhiệm Mân Côi trọn vẹn với chuỗi hạt sáng ngời, âm thanh cộng đoàn sốt sắng.",
      },
      {
        category: "Mùa Hồng Ân",
        title: "Tuần Cửu Nhật Cầu Bầu",
        description:
          "Chín ngày cầu nguyện kiên trì cho gia đình, sức khỏe và các nhu cầu khẩn cấp.",
      },
      {
        category: "Kinh Nguyện Hằng Ngày",
        title: "Sách Kinh Cá Nhân (Bình Minh & Hoàng Hôn)",
        description:
          "Chữ lớn trang trọng với 12 Kinh Cốt Lõi của Giáo Lý Hội Thánh Công Giáo.",
        hasAudio: true,
      },
      {
        category: "Bác Ái Sống Động",
        title: "Bức Tường Hiệp Lời Cầu Nguyện",
        description:
          "Nơi huynh đệ phó thác nguyện ước và liên kết với nhau trong một lời cầu.",
      },
      {
        category: "Hiệp Thông Huynh Đệ",
        title: "Nguyện Đường Thân Mật Cầu Nguyện",
        description:
          "Vòng tròn cầu thay riêng tư và bảo mật để quy tụ người thân hoặc cộng đoàn trước một ý chỉ khẩn cấp. Cùng thắp nến hiệp lời cầu nguyện liên lỉ hoàn toàn riêng tư 100%, không cần tài khoản hay đăng ký dữ liệu.",
      },
      {
        category: "Canh Thức & Tưởng Niệm",
        title: "Bộ Canh Thức & Tưởng Niệm Gia Đình ($4,99 một lần, 30 ngày)",
        description:
          "Phòng Canh Thức Riêng cho tối đa 25 người thân không cần đăng ký, Thiệp Kỷ Niệm Phụng Vụ in ấn 300 DPI kèm mã QR và Sổ Tri Ân lưu giữ trọn đời + 30 ngày Âm Thanh Hợp Xướng Ngoại Tuyến.",
      },
      {
        category: "Canh Giữ Thánh Thiện",
        title: "Người Bảo Trợ Gia Đình ($7,99/tháng hoặc $69/năm)",
        description:
          "Âm Thanh Hợp Xướng + Ngoại Tuyến không giới hạn, Đèn Chầu Liên Lỉ, tối đa 3 ý chỉ cùng lúc, Nghệ Thuật Thánh 300 DPI, 10 Chìa Khóa Huynh Đệ không cần đăng ký cho người thân và Phòng Canh Thức không giới hạn.",
      },
    ],
  },
  ko: {
    badge: "성소 안내와 거룩한 의미 · LumenPax",
    title: "기도의 거룩한 표징과 영적 의미",
    subtitle: "당신의 기도 공간에 자리한 각 요소의 전례적 및 영성적 의미",
    closeBtn: "닫기",
    actionBtn: "기도에 들어가기",
    audioBadge: "전례 오디오 지원",
    tools: [
      {
        category: "전례의 중심",
        title: "제대와 거룩한 삼분화",
        description:
          "그리스도의 부활 십자가 아래 수호성인과 성모 마리아를 일상의 전구자로 모십니다.",
      },
      {
        category: "봉헌의 일치",
        title: "기도 촛불 (꺼지지 않는 등불)",
        description:
          "살아있는 신앙의 표징으로 전 세계 형제자매들의 기도와 영적으로 하나가 됩니다.",
      },
      {
        category: "교회의 신심",
        title: "묵상 성 묵주기도",
        description: "황금빛 묵주알과 묵상 구절, 합창 반주와 함께 바치는 거룩한 묵주기도.",
      },
      {
        category: "은총의 때",
        title: "전구의 9일 기도",
        description:
          "가족과 건강, 절박한 지향을 위하여 9일 동안 꾸준히 바치는 항구한 기도.",
      },
      {
        category: "매일의 기도",
        title: "개인 기도서 (아침과 저녁)",
        description: "가톨릭교회 교리서의 12대 기본 기도문이 담긴 큰 글씨 묵상 기도.",
        hasAudio: true,
      },
      {
        category: "살아있는 사랑",
        title: "공동체 지향과 중보의 벽",
        description: "기도 지향을 봉헌하고 전 세계 교우들과 함께 손 모으는 은총의 나눔터.",
      },
      {
        category: "형제적 친교",
        title: "작은 기도방",
        description:
          "긴급한 지향을 위해 사랑하는 이들이나 공동체가 함께 모이는 비공개 기도 모임입니다. 회원 가입이나 개인정보 등록 없이 100% 프라이빗하게 함께 촛불을 밝히고 지속적인 기도로 연대할 수 있습니다.",
      },
      {
        category: "철야와 추모",
        title: "가족 철야 및 추모 키트 ($4.99 일회성 결제, 30일)",
        description:
          "가입 없이 최대 25명의 사랑하는 이들을 초대하는 비공개 철야 기도방, QR 코드가 포함된 300 DPI 인쇄용 전례 기념 카드, 평생 보존되는 감사 추모록 + 30일간 오프라인 합창 오디오.",
      },
      {
        category: "거룩한 수호",
        title: "가족 수호자 ($7.99/월 또는 $69/년)",
        description:
          "무제한 합창 오디오 + 오프라인 모드, 꺼지지 않는 봉헌 등불, 최대 3개 동시 기도 지향, 300 DPI 성화 아트, 가족을 위한 무가입 형제 열쇠 10개 및 무제한 철야 기도방.",
      },
    ],
  },
  sw: {
    badge: "Mwongozo wa Patakatifu · LumenPax",
    title: "Vipengele Vitakatifu vya Sala na Maana Yake",
    subtitle: "Madhumuni ya kiliturujia na kiroho ya kila sehemu ya madhabahu yako",
    closeBtn: "Funga",
    actionBtn: "Ingia Katika Sala",
    audioBadge: "Sauti ya kiliturujia ipo",
    tools: [
      {
        category: "Kituo cha Liturujia",
        title: "Madhabahu na Picha Takatifu",
        description:
          "Chini ya Msalaba wa Kristo, inakaribisha Mtakatifu Msimamizi na Bikira Maria kama waombezi wako.",
      },
      {
        category: "Ushirika wa Sadaka",
        title: "Mshumaa wa Sala (Taa Inayowaka Daima)",
        description:
          "Ishara hai ya imani inayoungana kiroho na maelfu ya mishumaa kote ulimwenguni.",
      },
      {
        category: "Ibada ya Kanisa",
        title: "Rozari Takatifu ya Tafakari",
        description: "Matendo ya Rozari Takatifu yenye sauti ya kwaya na tafakari za kina.",
      },
      {
        category: "Wakati wa Neema",
        title: "Novena ya Maombezi",
        description:
          "Siku tisa mfululizo za sala ya udumifu kwa afya, familia na mahitaji mbalimbali.",
      },
      {
        category: "Sala ya Kila Siku",
        title: "Kitabu cha Sala Binafsi (Asubuhi na Jioni)",
        description: "Sala 12 za Msingi za Katekisimu ya Kanisa Katoliki kwa maandishi makubwa.",
        hasAudio: true,
      },
      {
        category: "Upendo Hai",
        title: "Ukuta wa Jumuiya na Maombezi",
        description: "Nafasi ya kidugu ya kukabidhi nia na kuungana na sala za wengine.",
      },
      {
        category: "Ushirika wa Kidugu",
        title: "Jumuiya ya Sala",
        description:
          "Mzunguko wa faragha wa maombezi wa kukusanya wapendwa au jumuiya kwa ajili ya nia ya dharura. Washa mishumaa pamoja na kusali daima bila akaunti wala usajili wa taarifa, kwa faragha ya 100%.",
      },
      {
        category: "Kesha na Kumbukumbu",
        title: "Kifurushi cha Kesha na Kumbukumbu ya Familia ($4.99 malipo ya mara moja, siku 30)",
        description:
          "Chumba cha Faragha cha Kesha kwa hadi wapendwa 25 bila usajili, Kadi za Kiliturujia za Kuchapisha za 300 DPI zenye QR na Kumbukumbu ya Shukrani zinazohifadhiwa maisha yote + siku 30 za Sauti ya Kwaya Nje ya Mtandao.",
      },
      {
        category: "Ulinzi Mtakatifu",
        title: "Mlezi wa Familia ($7.99/mwezi au $69/mwaka)",
        description:
          "Sauti ya Kwaya + Nje ya Mtandao bila kikomo, Taa ya Nadhiri Endelevu, hadi nia 3 kwa wakati mmoja, Sanaa Takatifu ya 300 DPI, Funguo 10 za Kidugu bila usajili kwa familia na Vyumba vya Kesha visivyo na kikomo.",
      },
    ],
  },
  hr: {
    badge: "Vodič i Smisao Svetišta · LumenPax",
    title: "Sveti Znakovi Molitve i Njihov Smisao",
    subtitle: "Liturgijska i duhovna svrha svakog elementa u vašem svetištu",
    closeBtn: "Zatvori",
    actionBtn: "Uđi u Molitvu",
    audioBadge: "Liturgijski audio dostupan",
    tools: [
      {
        category: "Liturgijsko Središte",
        title: "Oltar i Sveti Triptih",
        description:
          "Pod Kristovim uskrsnim križem ugošćuje vašeg Sveca Zaštitnika i Blaženu Djevicu Mariju.",
      },
      {
        category: "Zavjetno Zajedništvo",
        title: "Molitvena Svijeća (Vječno Svjetlo)",
        description:
          "Živi znak vjere u duhovnom zajedništvu s tisućama svijeća vjernika diljem svijeta.",
      },
      {
        category: "Pobožnost Crkve",
        title: "Razmatrana Sveta Krunica",
        description:
          "Kanonski niz otajstava sa zlatnim zrncima i kornim liturgijskim pjevanjem.",
      },
      {
        category: "Vrijeme Milosti",
        title: "Devetnica Zagovora",
        description: "Devet dana ustrajne molitve za obitelj, zdravlje ili posebne potrebe.",
      },
      {
        category: "Svakodnevna Molitva",
        title: "Osobni Molitvenik (Zora i Sumrak)",
        description: "Pregledan krupni tekst s 12 Temeljnih Molitava Katekizma Katoličke Crkve.",
        hasAudio: true,
      },
      {
        category: "Živa Ljubav",
        title: "Zid Zajednice i Zagovora",
        description: "Bratski prostor za povjeravanje nakana i povezivanje u lancu molitve.",
      },
      {
        category: "Bratsko Zajedništvo",
        title: "Uža Molitvena Kapela",
        description:
          "Privatni i povjerljivi krug zagovora za okupljanje bližnjih ili zajednice oko hitne nakane. Omogućuje zajedničko paljenje svijeća i trajnu molitvu, 100% privatno, bez računa i prikupljanja podataka.",
      },
      {
        category: "Bdjenje i Spomen",
        title: "Paket za Bdjenje i Obiteljski Spomen ($4,99 jednokratno, 30 dana)",
        description:
          "Privatna Dvorana za Bdjenje do 25 bližnjih bez registracije, Liturgijske Uspomene za ispis u 300 DPI s QR kodom i Spomen Zahvalnosti sačuvan zauvijek + 30 dana Izvanmrežnog Zborskog Audija.",
      },
      {
        category: "Sveta Skrb",
        title: "Obiteljski Čuvar ($7,99/mj. ili $69/god.)",
        description:
          "Neograničen Zborski Audio + Izvanmrežni rad, Trajna Zavjetna Svjetiljka, do 3 istodobne nakane, Sveta Umjetnost 300 DPI, 10 Bratskih Ključeva bez registracije za obitelj i neograničene Dvorane za Bdjenje.",
      },
    ],
  },
  ht: {
    badge: "Gid ak Sans Santuè a · LumenPax",
    title: "Eleman Sakre Lapriyè ak Sans Yo",
    subtitle: "Objektif litijik ak espirityèl chak eleman nan lotèl ou a",
    closeBtn: "Fèmen",
    actionBtn: "Antre nan Lapriyè",
    audioBadge: "Odyo litijik disponib",
    tools: [
      {
        category: "Sant Litijik",
        title: "Lotèl ak Triptik Sakre a",
        description:
          "Anba Lakwa Pak Kris la, li akeyi Sen Patwon ou ak Manman Mari kòm entèsesè chak jou.",
      },
      {
        category: "Kominon Votif",
        title: "Bout Chandel Lapriyè (Limyè Kontinye)",
        description:
          "Yon siy vivan lafwa ki ini espirityèlman avèk milye chandel kwayan atravè mond lan.",
      },
      {
        category: "Devosyon Legliz la",
        title: "Chaplè Sen Medite",
        description: "Misteri chaplè yo ak grenn an lò, koral litijik ak tèks an kreyòl ak laten.",
      },
      {
        category: "Tan Gras",
        title: "Nevenn Entèsesyon",
        description: "Nèf jou lapriyè san rete pou fanmi, lasante oswa bezwen ijan.",
      },
      {
        category: "Lapriyè Chak Jou",
        title: "Liv Priyè Pèsonèl (Maten ak Aswè)",
        description: "Gwo lèt klè avèk 12 Priyè Fondamantal Katechis Legliz Katolik la.",
        hasAudio: true,
      },
      {
        category: "Karite Vivan",
        title: "Mi Kominote ak Entèsesyon",
        description: "Espas fratènèl pou depoze entansyon ou epi lapriyè ansanm ak frè ak sè yo.",
      },
      {
        category: "Kominyon Fratènèl",
        title: "Chapèl Entim Lapriyè",
        description:
          "Yon sèk lapriyè prive e konfidansyèl pou rasanble moun ou renmen yo oswa kominote a pou yon bezwen ijan. Limen balèn ansanm nan lapriyè san rete, 100% prive san kont ak san anrejistreman done.",
      },
      {
        category: "Veye ak Memoryal",
        title: "Twous Veye ak Memoryal Fanmi ($4,99 yon sèl fwa, 30 jou)",
        description:
          "Sal Veye Prive pou jiska 25 moun ou renmen san enskripsyon, Kat Souvni Litijik pou Enprime 300 DPI ak QR ak Memoryal Rekonesans konsève pou tout lavi + 30 jou Odyo Koral San Entènèt.",
      },
      {
        category: "Pwoteksyon Sakre",
        title: "Gadyen Fanmi ($7,99/mwa oswa $69/ane)",
        description:
          "Odyo Koral + San Entènèt san limit, Lanp Votif Kontinyèl, jiska 3 entansyon an menm tan, Ar Sakre 300 DPI, 10 Kle Fratènèl san enskripsyon pou fanmi ak Sal Veye san limit.",
      },
    ],
  },
  la: {
    badge: "Dux et Sensus Sanctuarii · LumenPax",
    title: "Instrumenta Orationis et Sensus Sacer",
    subtitle: "Origo liturgica et spiritualis uniuscuiusque elementi in altari tuo",
    closeBtn: "Claude",
    actionBtn: "Intra in Orationem",
    audioBadge: "Audio liturgicum praesto est",
    tools: [
      {
        category: "Centrum Liturgicum",
        title: "Altare et Triptychon Sacrum",
        description:
          "Cruce paschali Christi praeside, a sinistris Sanctum Patronum tuum ut intercessorem cotidianum, a dextris autem Beatissimam Virginem Mariam sub titulo dilecto excipit.",
      },
      {
        category: "Communio Votiva",
        title: "Cereus Orationis (Lampas Continua)",
        description:
          "Signum vivum fidei et orationis. Cum accenditur, oblatio tua cum milibus cereorum per totum orbem accensorum sine nuntiis aut algorithmo coniungitur.",
      },
      {
        category: "Devotio Canonica",
        title: "Sanctum Rosarium Meditatum",
        description:
          "Series canonica mysteriorum (Gaudii, Doloris, Gloriae et Lucis) cum corona visuali, granis aureis, responsione haptica et cantu chorali.",
      },
      {
        category: "Tempus Gratiae",
        title: "Novena Intercessionis",
        description:
          "Novem dies continui orationis perseverantis pro valetudine, familia vel necessitate urgente cum admonitionibus discretis.",
      },
      {
        category: "Oratio Cotidiana",
        title: "Enchiridion Personale (Aurora et Vespera)",
        description:
          "Lectio amplis litteris ad mane consecrandum et vespere gratias agendas, cum XII Orationibus Fundamentalibus Catechismi Catholici.",
        hasAudio: true,
      },
      {
        category: "Caritas Viva",
        title: "Murus Communitatis et Intercessionis",
        description:
          "Spatium fraternum ubi intentiones commendas vel uno tactu catenae orationis fratrum te coniungis.",
      },
      {
        category: "Communio Fraterna",
        title: "Sacellum Intimum Orationis",
        description:
          "Circulus privatus et secretus intercessionis ad caros vel communitatem in necessitate urgente congregandos, centum per centum privatus sine rationibus aut datorum scriptura.",
      },
      {
        category: "Vigilia et Memoriale",
        title: "Instrumentum Vigiliae et Memorialis Familiaris ($4,99 semel, 30 dies)",
        description:
          "Aula Privata Vigiliae pro usque ad 25 caris sine inscriptione, Chartae Liturgicae Imprimendae ad 300 DPI cum signo QR et Memoriale Gratitudinis in perpetuum servata + 30 dies Audii Choralis Sine Rete.",
      },
      {
        category: "Tutela Sacra",
        title: "Custos Familiaris ($7,99/mense vel $69/anno)",
        description:
          "Audio Chorale + Sine Rete sine limite, Lampas Votiva Continua, usque ad 3 intentiones simul, Ars Sacra 300 DPI, 10 Claves Fraternae sine inscriptione pro familiaribus et Aulae Vigiliae sine limite.",
      },
    ],
  },
};

const ICONS = [
  Church,
  Flame,
  RosaryIcon,
  CalendarClock,
  BookOpen,
  Users,
  HeartHandshake,
  ScrollText,
  Shield,
];

export default function ToolsGuideModal({
  isOpen,
  onClose,
  locale = "es",
}: ToolsGuideModalProps) {
  useScrollLock(isOpen);

  if (!isOpen) return null;

  const t = GUIDE_TEXTS[locale] || GUIDE_TEXTS.es;

  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tools-guide-title"
    >
      <div className="relative w-full max-w-xl bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl shadow-2xl flex flex-col max-h-[90dvh] overflow-hidden overscroll-contain animate-in zoom-in-95 duration-200">
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-3 w-full px-5 sm:px-6 py-4 border-b border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/60 dark:bg-[#18181B] shrink-0">
          <div className="min-w-0 pr-2">
            <span className="text-xs uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-tight mb-1">
              {t.badge}
            </span>
            <h2
              id="tools-guide-title"
              className="text-base sm:text-lg font-serif font-bold text-[#111113] dark:text-[#F4F4F5] leading-tight"
            >
              {t.title}
            </h2>
            <p className="text-xs sm:text-sm font-sans text-[#4A463F] dark:text-[#D4D4D8] mt-0.5 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={t.closeBtn}
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Lista de Herramientas y Recursos Sacros */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 pb-24 sm:p-6 sm:pb-24 space-y-3.5 bg-[#FDFBF7] dark:bg-[#18181B]">
          {t.tools.map((item, idx) => {
            const IconComponent = ICONS[idx] || BookOpen;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 hover:border-[#78530D]/40 dark:hover:border-[#D4AF37]/40 transition-colors space-y-2 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/25 dark:border-[#D4AF37]/35 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                      <IconComponent size={17} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                        {item.title}
                      </h3>
                      <span className="text-xs font-sans uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] font-semibold">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-sans leading-relaxed lining-nums tabular-nums">
                  {item.description}
                </p>

                {item.hasAudio && (
                  <div className="inline-flex items-center justify-center text-center gap-1.5 mt-1 px-2.5 py-1 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/10 border border-[#78530D]/20 dark:border-[#D4AF37]/25 text-xs font-sans font-medium text-[#78530D] dark:text-[#E5C158]">
                    <Volume2 size={12} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                    <span>{t.audioBadge}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pie con botón de cierre solemne */}
        <div className="p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/60 dark:bg-[#18181B] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-3.5 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-md flex items-center justify-center gap-2"
          >
            <Check size={16} strokeWidth={2.5} />
            <span>{t.actionBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
