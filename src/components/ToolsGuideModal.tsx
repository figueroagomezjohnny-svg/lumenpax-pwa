"use client";

import { 
  X, 
  Church, 
  Flame, 
  CalendarClock, 
  Users, 
  Shield, 
  BookOpen, 
  Check, 
  Volume2
} from "lucide-react";
import RosaryIcon from "@/components/RosaryIcon";
import { useScrollLock } from "@/lib/scrollLock";

interface ToolsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
}

const GUIDE_TEXTS: Record<string, {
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
}> = {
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
        description: "Presidido por la Cruz pascual de Cristo, este tríptico evoca la cantería sacra contemporánea. A su izquierda acoge a tu Santo Patrono como intercesor diario, y a su derecha a la Santísima Virgen María en su advocación predilecta."
      },
      {
        category: "Comunión Votiva",
        title: "El Cirio de Oración (Lámpara Continua)",
        description: "Signo vivo de fe y oración. Al encenderlo, tu ofrenda se une en comunión espiritual a miles de cirios encendidos por hermanos en todo el mundo, sin algoritmos ni publicidad invasiva."
      },
      {
        category: "Devoción Canónica",
        title: "El Santo Rosario Meditado",
        description: "Secuencia canónica de misterios (Gozosos, Dolorosos, Gloriosos y Luminosos) con collar visual estático, iluminación de cuentas doradas, respuesta háptica, acompañamiento coral y conmutador litúrgico en latín."
      },
      {
        category: "Tiempo de Gracia",
        title: "El Novenario de Intercesión",
        description: "Nueve días continuos de oración perseverante por una causa de salud, familia o necesidad urgente, con recordatorios discretos que te asisten en la perseverancia cotidiana."
      },
      {
        category: "Oración Diaria",
        title: "Devocionario Personal (Alba y Ocaso)",
        description: "Lectura inmersiva en letra grande para consagrar la mañana al despertar y dar gracias antes del descanso nocturno, con acceso íntegro a las 12 Oraciones Fundamentales del Catecismo de la Iglesia Católica.",
        hasAudio: true
      },
      {
        category: "Caridad Viva",
        title: "Muro de Comunidad e Intercesión",
        description: "Espacio fraterno donde encomendar tus peticiones o unirte con un toque en cadena de oración a las causas de otros hermanos, compartiendo enlaces universales de intercesión."
      },
      {
        category: "Sostenimiento Sagrado",
        title: "Custodia & Fondo Fraterno",
        description: "Compromiso de sostenimiento anónimo que prescinde de cuentas y correos, compartiendo llaves con familiares y sosteniendo de forma gratuita el altar de comunidades en zonas de guerra y crisis humanitaria."
      }
    ]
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
        description: "Anchored by the Easter Cross of Christ, this triptych evokes contemporary sacred masonry. On the left it welcomes your Patron Saint as a daily intercessor, and on the right the Blessed Virgin Mary under your cherished devotion."
      },
      {
        category: "Votive Communion",
        title: "The Prayer Candle (Continuous Lamp)",
        description: "A living sign of faith and prayer. When lit, your offering joins in spiritual communion with thousands of candles lit by brothers and sisters worldwide, free from algorithms and invasive ads."
      },
      {
        category: "Canonical Devotion",
        title: "The Contemplative Holy Rosary",
        description: "Canonical sequence of mysteries (Joyful, Sorrowful, Glorious, and Luminous) featuring a static visual bead ring, sequential gold illumination, haptic response, choral accompaniment, and liturgical Latin toggle."
      },
      {
        category: "Season of Grace",
        title: "The Intercessory Novena",
        description: "Nine continuous days of persevering prayer for health, family, or urgent needs, accompanied by discrete device reminders to foster daily perseverance."
      },
      {
        category: "Daily Prayer",
        title: "Personal Devotional (Dawn & Dusk)",
        description: "Immersive large-font reading mode to consecrate the morning upon waking and give thanks before night rest, with full access to the 12 Fundamental Prayers of the Catechism of the Catholic Church.",
        hasAudio: true
      },
      {
        category: "Living Charity",
        title: "Community & Intercession Wall",
        description: "A fraternal space to entrust your intentions or join with a single touch in a chain of prayer for others, sharing universal intercession links."
      },
      {
        category: "Sacred Stewardship",
        title: "Custody & Fraternal Fund",
        description: "An anonymous stewardship model free from emails and accounts, sharing keys with family and freely sustaining the altars of communities in war and humanitarian crisis zones."
      }
    ]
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
        description: "Presidido pela Cruz pascal de Cristo, este tríptico acolhe seu Santo Padroeiro à esquerda e a Santíssima Virgem Maria à direita sob a sua invocação predileta."
      },
      {
        category: "Comunhão Votiva",
        title: "A Vela de Oração (Lâmpada Contínua)",
        description: "Sinal vivo de fé e oração. Sua luz se une em comunhão a milhares de velas acesas no mundo, livre de algoritmos e anúncios."
      },
      {
        category: "Devoção Canônica",
        title: "O Santo Rosário Meditado",
        description: "Mistérios canônicos com anel visual estático, contas douradas, resposta tátil, áudio coral contínuo com tela ativa e alternador litúrgico em latim."
      },
      {
        category: "Tempo de Graça",
        title: "A Novena de Intercessão",
        description: "Nove dias contínuos de oração perseverante com lembretes discretos para saúde, família ou causas urgentes."
      },
      {
        category: "Oração Diária",
        title: "Devocionário Pessoal (Alba e Ocaso)",
        description: "Modo de leitura com letras grandes para a manhã e a noite, incluindo as 12 Orações Fundamentais do Catecismo da Igreja Católica.",
        hasAudio: true
      },
      {
        category: "Caridade Viva",
        title: "Muro Comunitário de Intercessão",
        description: "Espaço fraterno para encomendar preces e unir-se com um toque à oração de outros irmãos com links universais."
      },
      {
        category: "Sustentação Sagrada",
        title: "Custódia & Fundo Fraterno",
        description: "Sustentação anônima sem cadastros que compartilha chaves familiares e mantém altares em zonas de guerra e crise humanitária."
      }
    ]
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
        description: "Presieduto dalla Croce pasquale di Cristo, accoglie il tuo Santo Patrono a sinistra e la Beata Vergine Maria a destra."
      },
      {
        category: "Comunione Votiva",
        title: "Il Cero di Preghiera (Lampada Continua)",
        description: "Segno vivente di fede unito in comunione spirituale a migliaia di ceri nel mondo, senza algoritmi né pubblicità."
      },
      {
        category: "Devozione Canonica",
        title: "Il Santo Rosario Meditato",
        description: "Misteri canonici con anello visivo statico, illuminazione dorata, risposta aptica, audio corale e commutatore in latino."
      },
      {
        category: "Tempo di Grazia",
        title: "La Novena di Intercessione",
        description: "Nove giorni consecutivi di preghiera perseverante con promemoria discreti sul tuo dispositivo."
      },
      {
        category: "Preghiera Quotidiana",
        title: "Devozionario Personale (Alba e Tramonto)",
        description: "Lettura immersiva a caratteri grandi con le 12 Preghiere Fondamentali del Catechismo della Chiesa Cattolica.",
        hasAudio: true
      },
      {
        category: "Carità Vivente",
        title: "Bacheca di Comunità e Intercessione",
        description: "Spazio fraterno per affidare intenzioni e unirsi in preghiera con un solo tocco a beneficio di altri fratelli."
      },
      {
        category: "Sostegno Sacro",
        title: "Custodia & Fondo Fraterno",
        description: "Sostegno anonimo senza registrazione che condivide chiavi e sostiene altari in zone di guerra e crisi umanitaria."
      }
    ]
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
        description: "Présidé par la Croix pascale du Christ, ce triptyque accueille votre Saint Patron à gauche et la Très Sainte Vierge Marie à droite."
      },
      {
        category: "Communion Votive",
        title: "Le Cierge de Prière (Lampe Continue)",
        description: "Signe vivant de foi et de prière uni en communion spirituelle à des milliers de cierges dans le monde entier."
      },
      {
        category: "Dévotion Canonique",
        title: "Le Saint Rosaire Médité",
        description: "Mystères canoniques avec collier visuel fixe, grains dorés, retour haptique, audio choral et bascule liturgique en latin."
      },
      {
        category: "Temps de Grâce",
        title: "La Neuvaine d'Intercession",
        description: "Neuf jours consécutifs de prière persévérante avec rappels discrets pour vos intentions urgentes."
      },
      {
        category: "Prière Quotidienne",
        title: "Dévotionnaire Personnel (Aube et Crépuscule)",
        description: "Lecture immersive en grands caractères comprenant les 12 Prières Fondamentales du Catéchisme de l'Église Catholique.",
        hasAudio: true
      },
      {
        category: "Charité Vivante",
        title: "Mur Communautaire d'Intercession",
        description: "Espace fraternel pour confier des intentions et rejoindre en un geste une chaîne de prière fraternelle."
      },
      {
        category: "Soutien Sacré",
        title: "Custodie & Fonds Fraternel",
        description: "Soutien anonyme sans compte ni courriel pour partager des clés et soutenir des autels en zones de crise."
      }
    ]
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
        description: "Ołtarz z paschalnym Krzyżem Chrystusa, goszczący po lewej Świętego Patrona, a po prawej Matkę Bożą."
      },
      {
        category: "Komunia Wotywna",
        title: "Znicz Modlitewny (Niegasnąca Lampka)",
        description: "Żywy znak modlitwy i wiary łączący w duchowej komunii tysiące płomieni na świecie, wolny od algorytmów i reklam."
      },
      {
        category: "Dewocja Kanoniczna",
        title: "Rozważany Święty Różaniec",
        description: "Sekwencja tajemnic ze statycznym wieńcem, złotym podświetleniem, wibracją, podkładem chóralnym i łaciną."
      },
      {
        category: "Czas Łaski",
        title: "Nowenna Wstawiennicza",
        description: "Dziewięć dni nieustannej modlitwy z dyskretnymi powiadomieniami wspierającymi wierność modlitwie."
      },
      {
        category: "Codzienna Modlitwa",
        title: "Osobisty Modlitewnik (Świt i Zmierzch)",
        description: "Tryb czytania dużą czcionką z 12 Podstawowymi Modlitwami Katechizmu Kościoła Katolickiego."
      },
      {
        category: "Żywa Miłość",
        title: "Ściana Wspólnoty i Wstawiennictwa",
        description: "Braterska przestrzeń do powierzania intencji i dołączania jednym dotknięciem do łańcucha modlitewnego."
      },
      {
        category: "Święte Podtrzymanie",
        title: "Kustodia & Fundusz Braterski",
        description: "Anonimowe wsparcie bez e-maili i kont, dzielące się kluczami i podtrzymujące ołtarze w strefach wojen."
      }
    ]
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
        description: "Geprägt durch das Osterkreuz Christi, empfängt es links deinen Schutzpatron und rechts die selige Jungfrau Maria."
      },
      {
        category: "Votiv-Gemeinschaft",
        title: "Die Gebetskerze (Stetes Licht)",
        description: "Lebendiges Zeichen des Gebets, vereint in geistlicher Gemeinschaft mit tausenden Kerzen weltweit, ohne Algorithmen oder Werbung."
      },
      {
        category: "Kanonische Andacht",
        title: "Der Betrachtete Heilige Rosenkranz",
        description: "Kanonische Folge der Geheimnisse mit statischem Perlenring, goldener Beleuchtung, haptischer Rückmeldung und Chorbegleitung."
      },
      {
        category: "Gnadenzeit",
        title: "Die Fürbitt-Novene",
        description: "Neun aufeinanderfolgende Tage beharrlichen Gebets für Familie, Gesundheit oder drängende Anliegen."
      },
      {
        category: "Tägliches Gebet",
        title: "Persönliches Gebetbuch (Morgen und Abend)",
        description: "Großschrift-Lesemodus mit den 12 Grundgebeten des Katechismus der Katholischen Kirche."
      },
      {
        category: "Lebendige Nächstenliebe",
        title: "Gemeinschafts- und Fürbittwand",
        description: "Geschwisterlicher Raum, um Anliegen anzuvertrauen und sich mit einer Berührung Gebetsketten anzuschließen."
      },
      {
        category: "Heilige Fürsorge",
        title: "Kustodie & Brüderlicher Hilfsfonds",
        description: "Anonyme Unterstützung ohne Registrierung, die Altäre in Krisen- und Kriegsgebieten weltweit aufrechterhält."
      }
    ]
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
        description: "Pinangungunahan ng Krus ni Kristo, tinatanggap sa kaliwa ang iyong Santong Patron at sa kanan ang Mahal na Birheng Maria."
      },
      {
        category: "Banal na Pakikiisa",
        title: "Ang Kandila ng Panalangin (Patuloy na Ilaw)",
        description: "Buhay na tanda ng pananampalataya na kaisa ng libu-libong kandila sa buong mundo, malaya sa mga anunsyo at algorithm."
      },
      {
        category: "Kanonikal na Debosyon",
        title: "Ang Banal na Rosaryo sa Pagninilay",
        description: "Kanonikal na pagkakasunod-sunod ng mga misteryo na may gintong ilaw ng mga butil, haptic feedback, at kasamang koro."
      },
      {
        category: "Panahon ng Biyaya",
        title: "Ang Nobena ng Pamamagitan",
        description: "Siyam na araw ng matiyagang panalangin para sa kalusugan, pamilya, o mahalagang pangangailangan."
      },
      {
        category: "Pang-araw-araw na Panalangin",
        title: "Personal na Aklat-Dasalan (Umaga at Gabi)",
        description: "Malaking titik na pagbasa kasama ang 12 Pangunahing Panalangin ng Katesismo ng Simbahang Katolika."
      },
      {
        category: "Buhay na Kawanggawa",
        title: "Dingding ng Komunidad at Pamamagitan",
        description: "Kapatirang espasyo upang magtagubilin ng mga panalangin at makiisa sa isang pindot sa iba pang mga kapatid."
      },
      {
        category: "Banal na Pagkalinga",
        title: "Kustodiya at Kapatirang Pondo",
        description: "Hindi nagpapakilalang tulong na walang account o email na nagpapanatili ng mga dambana sa mga lugar ng krisis at digmaan."
      }
    ]
  }
};

const ICONS = [
  Church,
  Flame,
  RosaryIcon,
  CalendarClock,
  BookOpen,
  Users,
  Shield
];

export default function ToolsGuideModal({
  isOpen,
  onClose,
  locale = 'es'
}: ToolsGuideModalProps) {
  useScrollLock(isOpen);

  if (!isOpen) return null;

  const t = GUIDE_TEXTS[locale] || GUIDE_TEXTS.es;

  return (
    <div 
      className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tools-guide-title"
    >
      <div className="relative w-full max-w-xl bg-[#FAF7F0] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/40 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.35)] dark:shadow-[0_0_50px_rgba(212,175,55,0.22)] flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Cabecera */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E5DFD3] dark:border-white/10 bg-[#F3EFE6] dark:bg-[#1f1f23]">
          <div className="min-w-0 pr-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#78540B]/10 dark:bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78540B]/25 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-none mb-1">
              {t.badge}
            </span>
            <h2 id="tools-guide-title" className="text-base sm:text-lg font-serif font-bold text-[#1C1917] dark:text-[#F4F4F5] leading-tight">
              {t.title}
            </h2>
            <p className="text-[11px] font-sans text-zinc-600 dark:text-zinc-400 mt-0.5 leading-snug">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] flex items-center justify-center transition-colors cursor-pointer shrink-0 border border-black/10 dark:border-white/10 shadow-xs"
            aria-label={t.closeBtn}
          >
            <X size={18} />
          </button>
        </div>

        {/* Lista de Herramientas y Recursos Sacros */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5 bg-[#FAF7F0] dark:bg-[#18181B]">
          {t.tools.map((item, idx) => {
            const IconComponent = ICONS[idx] || BookOpen;
            return (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-[#F3EFE6] dark:bg-white/5 border border-[#D6CFC2] dark:border-white/10 hover:border-[#78530D]/40 dark:hover:border-[#D4AF37]/40 transition-colors space-y-2 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#78540B]/10 dark:bg-[#D4AF37]/15 border border-[#78540B]/25 dark:border-[#D4AF37]/35 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37] shrink-0">
                      <IconComponent size={17} className="text-[#78540B] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </h3>
                      <span className="text-[10px] font-sans uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] font-semibold">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                  {item.description}
                </p>

                {item.hasAudio && (
                  <div className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 rounded-full bg-[#78540B]/10 dark:bg-[#D4AF37]/10 border border-[#78540B]/20 dark:border-[#D4AF37]/25 text-[10px] sm:text-[11px] font-sans font-medium text-[#78540B] dark:text-[#D4AF37]">
                    <Volume2 size={12} className="text-[#78540B] dark:text-[#D4AF37] shrink-0" />
                    <span>{t.audioBadge}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pie con botón de cierre solemne */}
        <div className="p-4 sm:p-5 border-t border-[#E5DFD3] dark:border-white/10 bg-[#F3EFE6] dark:bg-[#1f1f23]/80">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-md flex items-center justify-center gap-2"
          >
            <Check size={16} strokeWidth={2.5} />
            <span>{t.actionBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
