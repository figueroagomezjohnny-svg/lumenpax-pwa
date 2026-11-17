"use client";

import React, { useState, useEffect, useRef, use, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ChevronLeft, ArrowRight, Flame, Bell } from 'lucide-react';
import { trackNovenaStart } from '@/app/actions';
import ReminderConsentModal from '@/components/ReminderConsentModal';
import { CatholicScriptureBanner } from '@/components/CatholicScriptureBanner';
import { useDevotionalState } from '@/hooks/useDevotionalState';
import {
  CANONICAL_NOVENA_SAINTS,
  getLocalizedNovenaSaintName,
  sanitizeIntentionTitle,
  sanitizeNovenaTitle,
} from '@/lib/devotionalState';
import { safeGetItem } from '@/lib/safeStorage';
import { todayLocalISO } from '@/lib/candleRitual';

const SAINT_KEYS = [
  "Virgen del Carmen",
  "San Judas Tadeo",
  "San Benito Abad",
  "San Miguel Arcángel",
  "Virgen de Guadalupe"
] as const;

type SaintKey = typeof SAINT_KEYS[number];

interface NovenaLocaleData {
  altar: string;
  title: string;
  dayOf9: (day: number) => string;
  offeredFor: string;
  step1Label: string;
  step2Label: string;
  modeSoloTitle: string;
  modeSoloDesc: string;
  modeRosaryTitle: string;
  modeRosaryDesc: string;
  reminderBtn: string;
  startBtn: (day: number) => string;
  novenaPrefix: string;
  intentionLabel: string;
  prayerBody: (saint: string, day: number) => string;
  dayMeditations: string[];
  amen: string;
  markCompletedBtn: (day: number) => string;
  dayCompletedTitle: (day: number) => string;
  dayCompletedNextDesc: (nextDay: number) => string;
  novenaFinishedDesc: string;
  backToAltarBtn: string;
  saints: Record<SaintKey, string>;
}

export const NOVENA_I18N: Record<string, NovenaLocaleData> = {
  es: {
    altar: "Altar",
    title: "Santo Novenario",
    dayOf9: (d) => `Día ${d} de 9`,
    offeredFor: "Ofrecido por:",
    step1Label: "1. Santo o Advocación Mariana",
    step2Label: "2. ¿Cómo deseas orar cada día?",
    modeSoloTitle: "Solo Oración de la Novena",
    modeSoloDesc: "Lectura directa de las meditaciones y gozos de cada día (aprox. 5 min).",
    modeRosaryTitle: "Santo Rosario Oficial + Novena",
    modeRosaryDesc: "Reza en el collar 3D interactivo con audio coral continuo, y culmina con la oración del día.",
    reminderBtn: "Activar recordatorio diario de novena",
    startBtn: (d) => `Iniciar Día ${d} de 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Intención de la Novena:",
    prayerBody: (saint, day) => `Oh Señor Dios Todopoderoso, por intercesión de ${saint}, que en este día ${day} del novenario nos recuerdas la virtud de la perseverancia, la fe viva y la entrega confiada a tu Divina Voluntad. Concede a tu siervo la gracia de elevar el corazón y alcanzar fortaleza en esta necesidad que con devoción te encomendamos.`,
    dayMeditations: [
      "Día 1 — Llamados a la Fe: Señor, abre nuestros ojos interiores para reconocer tu presencia amorosa en medio de nuestras pruebas y danos una fe firme que no vacile.",
      "Día 2 — La Humildad del Corazón: Concédenos un corazón manso y humilde como el tuyo, capaz de escuchar tu voz en el silencio y acoger tu gracia sin reservas.",
      "Día 3 — Confianza en la Providencia: Depositamos en tus manos nuestras inquietudes, sabiendo que ni un solo cabello cae sin el permiso de nuestro Padre celestial.",
      "Día 4 — Fortaleza en la Tribulación: Que tu Santo Espíritu sostenga nuestra debilidad y transforme cada cruz cotidiana en camino de redención y esperanza.",
      "Día 5 — Caridad Ardiente: Enciende en nuestra alma el fuego de tu amor para servir al prójimo con generosidad, compasión y misericordia sincera.",
      "Día 6 — Pureza de Intención: Purifica nuestros pensamientos y deseos para que busquemos primero el Reino de Dios y su justicia en todas nuestras obras.",
      "Día 7 — Perseverancia en la Oración: Enséñanos a orar sin desfallecer, manteniendo encendida la lámpara de la vigilancia y la gratitud constante.",
      "Día 8 — Paz Interior y Reconciliación: Derrama tu paz sobre nuestras familias y corazones, sanando toda herida y renovando nuestro espíritu en el perdón.",
      "Día 9 — Consagración y Acción de Gracias: Al culminar este santo novenario, te consagramos nuestra vida y damos gracias anticipadas por tu paternal respuesta."
    ],
    amen: "Amén.",
    markCompletedBtn: (d) => `Marcar Día ${d} Completado`,
    dayCompletedTitle: (d) => `¡Día ${d} Completado!`,
    dayCompletedNextDesc: (next) => `Que la paz de esta oración te acompañe en este día. Vuelve mañana para continuar con el Día ${next}.`,
    novenaFinishedDesc: "¡Has culminado los 9 días del Santo Novenario! Que el Señor escuche tu súplica.",
    backToAltarBtn: "Volver al Altar",
    saints: {
      "Virgen del Carmen": "Virgen del Carmen",
      "San Judas Tadeo": "San Judas Tadeo",
      "San Benito Abad": "San Benito Abad",
      "San Miguel Arcángel": "San Miguel Arcángel",
      "Virgen de Guadalupe": "Virgen de Guadalupe"
    }
  },
  en: {
    altar: "Altar",
    title: "Holy Novena",
    dayOf9: (d) => `Day ${d} of 9`,
    offeredFor: "Offered for:",
    step1Label: "1. Saint or Marian Devotion",
    step2Label: "2. How do you wish to pray each day?",
    modeSoloTitle: "Novena Prayer Only",
    modeSoloDesc: "Direct reading of the daily meditations and prayers (approx. 5 min).",
    modeRosaryTitle: "Official Holy Rosary + Novena",
    modeRosaryDesc: "Pray on the interactive 3D rosary with continuous choral audio, ending with the daily prayer.",
    reminderBtn: "Enable daily novena reminder",
    startBtn: (d) => `Start Day ${d} of 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Novena Intention:",
    prayerBody: (saint, day) => `O Almighty Lord God, through the intercession of ${saint}, who on this Day ${day} of the novena reminds us of the virtue of perseverance, living faith, and trusting surrender to Your Divine Will: grant Your servant the grace to lift up the heart and find strength in this need that we devoutly entrust to You.`,
    dayMeditations: [
      "Day 1 — Called to Faith: Lord, open the eyes of our heart to recognize Your loving presence amidst our trials and grant us an unshakable faith.",
      "Day 2 — Humility of Heart: Grant us a meek and humble heart like Yours, ready to hear Your voice in silence and welcome Your grace wholeheartedly.",
      "Day 3 — Trust in Divine Providence: We place our anxieties into Your hands, knowing that our Heavenly Father watches over every step of our lives.",
      "Day 4 — Strength in Tribulation: May Your Holy Spirit uphold our weakness and turn every daily cross into a path of redemption and living hope.",
      "Day 5 — Ardent Charity: Kindle within our souls the fire of Your love to serve our neighbor with generosity, compassion, and sincere mercy.",
      "Day 6 — Purity of Intention: Purify our thoughts and desires so that we may seek first the Kingdom of God and His righteousness in all we do.",
      "Day 7 — Perseverance in Prayer: Teach us to pray always without losing heart, keeping the lamp of vigilance and gratitude ever burning.",
      "Day 8 — Inner Peace and Reconciliation: Pour out Your peace upon our families and hearts, healing every wound and renewing our spirit in forgiveness.",
      "Day 9 — Consecration and Thanksgiving: As we conclude this holy novena, we consecrate our lives to You and give thanks in advance for Your fatherly answer."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Mark Day ${d} Completed`,
    dayCompletedTitle: (d) => `Day ${d} Completed!`,
    dayCompletedNextDesc: (next) => `May the peace of this prayer accompany you today. Return tomorrow to continue with Day ${next}.`,
    novenaFinishedDesc: "You have completed all 9 days of the Holy Novena! May the Lord hear your supplication.",
    backToAltarBtn: "Back to Altar",
    saints: {
      "Virgen del Carmen": "Our Lady of Mount Carmel",
      "San Judas Tadeo": "Saint Jude Thaddeus",
      "San Benito Abad": "Saint Benedict of Nursia",
      "San Miguel Arcángel": "Saint Michael the Archangel",
      "Virgen de Guadalupe": "Our Lady of Guadalupe"
    }
  },
  pt: {
    altar: "Altar",
    title: "Santo Novenário",
    dayOf9: (d) => `Dia ${d} de 9`,
    offeredFor: "Oferecido por:",
    step1Label: "1. Santo ou Devoção Mariana",
    step2Label: "2. Como desejas rezar a cada dia?",
    modeSoloTitle: "Apenas Oração da Novena",
    modeSoloDesc: "Leitura direta das meditações e orações de cada dia (aprox. 5 min).",
    modeRosaryTitle: "Santo Rosário Oficial + Novena",
    modeRosaryDesc: "Reze no terço 3D interativo com áudio coral contínuo e culmine com a oração do dia.",
    reminderBtn: "Ativar lembrete diário da novena",
    startBtn: (d) => `Iniciar Dia ${d} de 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Intenção da Novena:",
    prayerBody: (saint, day) => `Ó Senhor Deus Todo-Poderoso, pela intercessão de ${saint}, que neste dia ${day} do novenário nos recordas a virtude da perseverança, a fé viva e a entrega confiante à Tua Divina Vontade. Concede ao Teu servo a graça de elevar o coração e alcançar fortaleza nesta necessidade que com devoção Te confiamos.`,
    dayMeditations: [
      "Dia 1 — Chamados à Fé: Senhor, abre os olhos do nosso coração para reconhecer a Tua presença amorosa nas provações e dá-nos uma fé firme.",
      "Dia 2 — Humildade de Coração: Concede-nos um coração manso e humilde como o Teu, capaz de escutar a Tua voz no silêncio e acolher a Tua graça.",
      "Dia 3 — Confiança na Providência: Depositamos em Tuas mãos as nossas inquietações, sabendo que o nosso Pai celeste cuida de cada passo da nossa vida.",
      "Dia 4 — Fortaleza na Tribulação: Que o Teu Espírito Santo sustente a nossa fraqueza e transforme cada cruz diária em caminho de redenção e esperança.",
      "Dia 5 — Caridade Ardente: Acende em nossa alma o fogo do Teu amor para servir ao próximo com generosidade, compaixão e misericórdia sincera.",
      "Dia 6 — Pureza de Intenção: Purifica os nossos pensamentos e desejos para buscarmos primeiro o Reino de Deus e a Sua justiça em todas as obras.",
      "Dia 7 — Perseverança na Oração: Ensina-nos a rezar sem desfalecer, mantendo acesa a lâmpada da vigilância e da gratidão constante.",
      "Dia 8 — Paz Interior e Reconciliação: Derrama a Tua paz sobre as nossas famílias e corações, curando toda ferida e renovando o nosso espírito no perdão.",
      "Dia 9 — Consagração e Ação de Graças: Ao culminar este santo novenário, consagramos-Te a nossa vida e damos graças pela Tua resposta paternal."
    ],
    amen: "Amém.",
    markCompletedBtn: (d) => `Marcar Dia ${d} Concluído`,
    dayCompletedTitle: (d) => `Dia ${d} Concluído!`,
    dayCompletedNextDesc: (next) => `Que a paz desta oração te acompanhe hoje. Volta amanhã para continuar com o Dia ${next}.`,
    novenaFinishedDesc: "Concluíste os 9 dias do Santo Novenário! Que o Senhor escute a tua súplica.",
    backToAltarBtn: "Voltar ao Altar",
    saints: {
      "Virgen del Carmen": "Nossa Senhora do Carmo",
      "San Judas Tadeo": "São Judas Tadeu",
      "San Benito Abad": "São Bento Abade",
      "San Miguel Arcángel": "São Miguel Arcanjo",
      "Virgen de Guadalupe": "Nossa Senhora de Guadalupe"
    }
  },
  it: {
    altar: "Altare",
    title: "Santa Novena",
    dayOf9: (d) => `Giorno ${d} di 9`,
    offeredFor: "Offerto per:",
    step1Label: "1. Santo o Devozione Mariana",
    step2Label: "2. Come desideri pregare ogni giorno?",
    modeSoloTitle: "Solo Preghiera della Novena",
    modeSoloDesc: "Lettura diretta delle meditazioni e preghiere di ogni giorno (circa 5 min).",
    modeRosaryTitle: "Santo Rosario Ufficiale + Novena",
    modeRosaryDesc: "Prega sulla corona 3D interattiva con audio corale continuo e concludi con la preghiera del giorno.",
    reminderBtn: "Attiva promemoria giornaliero della novena",
    startBtn: (d) => `Inizia Giorno ${d} di 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Intenzione della Novena:",
    prayerBody: (saint, day) => `O Signore Dio Onnipotente, per intercessione di ${saint}, che in questo giorno ${day} della novena ci ricordi la virtù della perseveranza, la fede viva e l'abbandono fiducioso alla Tua Divina Volontà, concedi al Tuo servo la grazia di elevare il cuore e ottenere fortezza in questa necessità che con devozione Ti affidiamo.`,
    dayMeditations: [
      "Giorno 1 — Chiamati alla Fede: Signore, apri i nostri occhi interiori per riconoscere la Tua presenza amorosa nelle prove e donaci una fede salda.",
      "Giorno 2 — L'Umiltà del Cuore: Donaci un cuore mite e umile come il Tuo, capace di ascoltare la Tua voce nel silenzio e accogliere la Tua grazia.",
      "Giorno 3 — Fiducia nella Provvidenza: Deponiamo nelle Tue mani le nostre inquietudini, sapendo che il Padre celeste veglia su ogni nostro passo.",
      "Giorno 4 — Fortezza nella Tribolazione: Il Tuo Santo Spirito sostenga la nostra debolezza e trasformi ogni croce quotidiana in via di redenzione e speranza.",
      "Giorno 5 — Carità Ardente: Accendi nella nostra anima il fuoco del Tuo amore per servire il prossimo con generosità, compassione e sincera misericordia.",
      "Giorno 6 — Purezza d'Intenzione: Purifica i nostri pensieri e desideri affinché cerchiamo anzitutto il Regno di Dio e la Sua giustizia in ogni opera.",
      "Giorno 7 — Perseveranza nella Preghiera: Insegnaci a pregare senza stancarci, mantenendo accesa la lampada della vigilanza e della gratitudine.",
      "Giorno 8 — Pace Interiore e Riconciliazione: Effondi la Tua pace sulle nostre famiglie e sui nostri cuori, guarendo ogni ferita nel perdono.",
      "Giorno 9 — Consacrazione e Ringraziamento: Al termine di questa santa novena, Ti consacriamo la nostra vita e Ti rendiamo grazie per la Tua paterna risposta."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Segna Giorno ${d} Completato`,
    dayCompletedTitle: (d) => `Giorno ${d} Completato!`,
    dayCompletedNextDesc: (next) => `Che la pace di questa preghiera ti accompagni oggi. Torna domani per continuare con il Giorno ${next}.`,
    novenaFinishedDesc: "Hai completato i 9 giorni della Santa Novena! Che il Signore ascolti la tua supplica.",
    backToAltarBtn: "Torna all'Altare",
    saints: {
      "Virgen del Carmen": "Beata Vergine del Carmelo",
      "San Judas Tadeo": "San Giuda Taddeo",
      "San Benito Abad": "San Benedetto Abate",
      "San Miguel Arcángel": "San Michele Arcangelo",
      "Virgen de Guadalupe": "Nostra Signora di Guadalupe"
    }
  },
  fr: {
    altar: "Autel",
    title: "Sainte Neuvaine",
    dayOf9: (d) => `Jour ${d} sur 9`,
    offeredFor: "Offert pour :",
    step1Label: "1. Saint ou Dévotion Mariale",
    step2Label: "2. Comment souhaitez-vous prier chaque jour ?",
    modeSoloTitle: "Prière de la Neuvaine uniquement",
    modeSoloDesc: "Lecture directe des méditations et prières quotidiennes (env. 5 min).",
    modeRosaryTitle: "Saint Rosaire Officiel + Neuvaine",
    modeRosaryDesc: "Priez sur le chapelet 3D interactif avec audio choral continu, et terminez par la prière du jour.",
    reminderBtn: "Activer le rappel quotidien de la neuvaine",
    startBtn: (d) => `Commencer le Jour ${d} sur 9`,
    novenaPrefix: "Neuvaine",
    intentionLabel: "Intention de la Neuvaine :",
    prayerBody: (saint, day) => `Ô Seigneur Dieu Tout-Puissant, par l'intercession de ${saint}, qui en ce jour ${day} de la neuvaine nous rappelles la vertu de persévérance, la foi vive et l'abandon confiant à Ta Divine Volonté, accorde à Ton serviteur la grâce d'élever son cœur et d'obtenir la force dans cette nécessité que nous Te confions avec dévotion.`,
    dayMeditations: [
      "Jour 1 — Appelés à la Foi : Seigneur, ouvre les yeux de notre cœur pour reconnaître Ta présence aimante dans nos épreuves et donne-nous une foi ferme.",
      "Jour 2 — L'Humilité du Cœur : Accorde-nous un cœur doux et humble comme le Tien, capable d'écouter Ta voix dans le silence et d'accueillir Ta grâce.",
      "Jour 3 — Confiance en la Providence : Nous déposons entre Tes mains nos inquiétudes, sachant que notre Père céleste veille sur chacun de nos pas.",
      "Jour 4 — Force dans la Tribulation : Que Ton Esprit Saint soutienne notre faiblesse et transforme chaque croix quotidienne en chemin d'espérance.",
      "Jour 5 — Charité Ardente : Allume en notre âme le feu de Ton amour pour servir notre prochain avec générosité, compassion et miséricorde sincère.",
      "Jour 6 — Pureté d'Intention : Purifie nos pensées et nos désirs afin que nous cherchions d'abord le Royaume de Dieu et Sa justice en toute œuvre.",
      "Jour 7 — Persévérance dans la Prière : Apprends-nous à prier sans jamais nous lasser, en gardant allumée la lampe de la vigilance et de la gratitude.",
      "Jour 8 — Paix Intérieure et Réconciliation : Répands Ta paix sur nos familles et nos cœurs, guérissant toute blessure et renouvelant notre esprit dans le pardon.",
      "Jour 9 — Consécration et Action de Grâces : Au terme de cette sainte neuvaine, nous Te consacrons notre vie et Te remercions pour Ta réponse paternelle."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Marquer le Jour ${d} Terminé`,
    dayCompletedTitle: (d) => `Jour ${d} Terminé !`,
    dayCompletedNextDesc: (next) => `Que la paix de cette prière vous accompagne aujourd'hui. Revenez demain pour continuer avec le Jour ${next}.`,
    novenaFinishedDesc: "Vous avez accompli les 9 jours de la Sainte Neuvaine ! Que le Seigneur exauce votre supplication.",
    backToAltarBtn: "Retour à l'Autel",
    saints: {
      "Virgen del Carmen": "Notre-Dame du Mont-Carmel",
      "San Judas Tadeo": "Saint Jude Thaddée",
      "San Benito Abad": "Saint Benoît de Nursie",
      "San Miguel Arcángel": "Saint Michel Archange",
      "Virgen de Guadalupe": "Notre-Dame de Guadalupe"
    }
  },
  pl: {
    altar: "Ołtarz",
    title: "Święta Nowenna",
    dayOf9: (d) => `Dzień ${d} z 9`,
    offeredFor: "Ofiarowane za:",
    step1Label: "1. Święty lub Wezwanie Maryjne",
    step2Label: "2. Jak chcesz modlić się każdego dnia?",
    modeSoloTitle: "Tylko Modlitwa Nowenny",
    modeSoloDesc: "Bezpośrednie czytanie rozważań i modlitw na każdy dzień (ok. 5 min).",
    modeRosaryTitle: "Oficjalny Różaniec Święty + Nowenna",
    modeRosaryDesc: "Módl się na interaktywnym różańcu 3D z dźwiękiem chóralnym i zakończ modlitwą dnia.",
    reminderBtn: "Włącz codzienne przypomnienie o nowennie",
    startBtn: (d) => `Rozpocznij Dzień ${d} z 9`,
    novenaPrefix: "Nowenna",
    intentionLabel: "Intencja Nowenny:",
    prayerBody: (saint, day) => `O Panie Boże Wszechmogący, za wstawiennictwem ${saint}, który w tym ${day}. dniu nowenny przypominasz nam o cnocie wytrwałości, żywej wierze i ufnym powierzeniu się Twojej Boskiej Woli, udziel swemu słudze łaski wzniesienia serca i uzyskania męstwa w tej potrzebie, którą Ci z pobożnością powierzamy.`,
    dayMeditations: [
      "Dzień 1 — Powołani do Wiary: Panie, otwórz oczy naszego serca, abyśmy rozpoznali Twoją kochającą obecność wśród prób i obdarz nas niezachwianą wiarą.",
      "Dzień 2 — Pokora Serca: Udziel nam serca cichego i pokornego jak Twoje, zdolnego słuchać Twego głosu w ciszy i przyjąć Twoją łaskę.",
      "Dzień 3 — Ufność w Opatrzność: Składamy w Twoje ręce nasze troski, wiedząc, że nasz Ojciec niebieski czuwa nad każdym krokiem naszego życia.",
      "Dzień 4 — Męstwo w Utrapieniu: Niech Twój Duch Święty wspiera naszą słabość i przemienia każdy codzienny krzyż w drogę odkupienia i nadziei.",
      "Dzień 5 — Żarliwa Miłość: Rozpal w naszej duszy ogień Twojej miłości, abyśmy służyli bliźniemu z wielkodusznością, współczuciem i szczerym miłosierdziem.",
      "Dzień 6 — Czystość Intencji: Oczyść nasze myśli i pragnienia, abyśmy szukali najpierw Królestwa Bożego i Jego sprawiedliwości we wszystkich dziełach.",
      "Dzień 7 — Wytrwałość w Modlitwie: Naucz nas modlić się nieustannie i bez zniechęcenia, podtrzymując płomień czujności i wdzięczności.",
      "Dzień 8 — Pokój Wewnętrzny i Pojednanie: Wylej swój pokój na nasze rodziny i serca, lecząc wszelkie rany i odnawiając naszego ducha w przebaczeniu.",
      "Dzień 9 — Poświęcenie i Dziękczynienie: Kończąc tę świętą nowennę, poświęcamy Ci nasze życie i dziękujemy za Twoją ojcowską odpowiedź."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Oznacz Dzień ${d} jako Ukończony`,
    dayCompletedTitle: (d) => `Dzień ${d} Ukończony!`,
    dayCompletedNextDesc: (next) => `Niech pokój tej modlitwy towarzyszy ci dzisiaj. Wróć jutro, aby kontynuować Dzień ${next}.`,
    novenaFinishedDesc: "Ukończyłeś 9 dni Świętej Nowenny! Niech Pan wysłucha twojego błagania.",
    backToAltarBtn: "Powrót do Ołtarza",
    saints: {
      "Virgen del Carmen": "Matka Boża Szkaplerzna (z Góry Karmel)",
      "San Judas Tadeo": "Święty Juda Tadeusz",
      "San Benito Abad": "Święty Benedykt Opat",
      "San Miguel Arcángel": "Święty Michał Archanioł",
      "Virgen de Guadalupe": "Matka Boża z Guadalupe"
    }
  },
  de: {
    altar: "Altar",
    title: "Heilige Novene",
    dayOf9: (d) => `Tag ${d} von 9`,
    offeredFor: "Aufgeopfert für:",
    step1Label: "1. Heiliger oder Marienverehrung",
    step2Label: "2. Wie möchtest du jeden Tag beten?",
    modeSoloTitle: "Nur Novenengebet",
    modeSoloDesc: "Direkte Lesung der täglichen Betrachtungen und Gebete (ca. 5 Min.).",
    modeRosaryTitle: "Offizieller Heiliger Rosenkranz + Novene",
    modeRosaryDesc: "Bete am interaktiven 3D-Rosenkranz mit durchgehendem Chorgesang und schließe mit dem Tagesgebet.",
    reminderBtn: "Tägliche Novenen-Erinnerung aktivieren",
    startBtn: (d) => `Tag ${d} von 9 beginnen`,
    novenaPrefix: "Novene",
    intentionLabel: "Anliegen der Novene:",
    prayerBody: (saint, day) => `O allmächtiger Herr und Gott, auf die Fürsprache von ${saint}, der uns an diesem ${day}. Tag der Novene an die Tugend der Beharrlichkeit, des lebendigen Glaubens und der vertrauensvollen Hingabe an Deinen Göttlichen Willen erinnert: Gewähre Deinem Diener die Gnade, das Herz zu erheben und Kraft in diesem Anliegen zu finden, das wir Dir voll Andacht anvertrauen.`,
    dayMeditations: [
      "Tag 1 — Berufung zum Glauben: Herr, öffne die Augen unseres Herzens, um Deine liebende Gegenwart in unseren Prüfungen zu erkennen, und schenke uns festen Glauben.",
      "Tag 2 — Demut des Herzens: Schenke uns ein sanftmütiges und demütiges Herz wie das Deine, das Deine Stimme in der Stille hört und Deine Gnade annimmt.",
      "Tag 3 — Vertrauen auf die Vorsehung: Wir legen unsere Sorgen in Deine Hände im Wissen, dass unser himmlischer Vater über jeden unserer Schritte wacht.",
      "Tag 4 — Stärke in der Bedrängnis: Dein Heiliger Geist stütze unsere Schwachheit und verwandle jedes tägliche Kreuz in einen Weg der Erlösung und Hoffnung.",
      "Tag 5 — Brennende Nächstenliebe: Entzünde in unserer Seele das Feuer Deiner Liebe, damit wir dem Nächsten großherzig und barmherzig dienen.",
      "Tag 6 — Reinheit der Absicht: Reinige unsere Gedanken und Wünsche, damit wir zuerst das Reich Gottes und Seine Gerechtigkeit in allem suchen.",
      "Tag 7 — Ausdauer im Gebet: Lehre uns, beharrlich und ohne Mutlosigkeit zu beten und die Lampe der Wachsamkeit und Dankbarkeit brennend zu halten.",
      "Tag 8 — Innerer Friede und Versöhnung: Gieße Deinen Frieden über unsere Familien und Herzen aus, heile jede Wunde und erneuere unseren Geist in der Vergebung.",
      "Tag 9 — Weihe und Danksagung: Am Ende dieser heiligen Novene weihen wir Dir unser Leben und danken Dir im Voraus für Deine väterliche Erhörung."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Tag ${d} als abgeschlossen markieren`,
    dayCompletedTitle: (d) => `Tag ${d} abgeschlossen!`,
    dayCompletedNextDesc: (next) => `Möge der Friede dieses Gebets dich heute begleiten. Kehre morgen zurück, um mit Tag ${next} fortzufahren.`,
    novenaFinishedDesc: "Du hast alle 9 Tage der Heiligen Novene vollendet! Möge der Herr dein Flehen erhören.",
    backToAltarBtn: "Zurück zum Altar",
    saints: {
      "Virgen del Carmen": "Unsere Liebe Frau vom Berge Karmel",
      "San Judas Tadeo": "Heiliger Judas Thaddäus",
      "San Benito Abad": "Heiliger Benedikt von Nursia",
      "San Miguel Arcángel": "Heiliger Erzengel Michael",
      "Virgen de Guadalupe": "Unsere Liebe Frau von Guadalupe"
    }
  },
  tl: {
    altar: "Altar",
    title: "Banal na Nobena",
    dayOf9: (d) => `Araw ${d} ng 9`,
    offeredFor: "Iniaalay para sa:",
    step1Label: "1. Santo o Debosyon kay Maria",
    step2Label: "2. Paano mo nais manalangin bawat araw?",
    modeSoloTitle: "Panalangin ng Nobena Lamang",
    modeSoloDesc: "Direktang pagbasa ng mga pagninilay at panalangin sa bawat araw (humigit-kumulang 5 min).",
    modeRosaryTitle: "Opisyal na Santo Rosaryo + Nobena",
    modeRosaryDesc: "Manalangin sa interactive 3D rosaryo na may tuloy-tuloy na koro, at magtapos sa panalangin ng araw.",
    reminderBtn: "I-enable ang araw-araw na paalala sa nobena",
    startBtn: (d) => `Simulan ang Araw ${d} ng 9`,
    novenaPrefix: "Nobena",
    intentionLabel: "Intensyon ng Nobena:",
    prayerBody: (saint, day) => `O Panginoong Diyos na Makapangyarihan sa lahat, sa pamamagitan ng pamamagitan ni ${saint}, na sa ika-${day} na araw ng nobenang ito ay nagpapaalala sa amin ng birtud ng pagtitiyaga, buhay na pananampalataya at pagtitiwala sa Iyong Banal na Kalooban: ipagkaloob Mo sa Iyong lingkod ang biyayang itaas ang puso at magkamit ng lakas sa pangangailangang ito na buong debosyon naming ipinagkakatiwala sa Iyo.`,
    dayMeditations: [
      "Araw 1 — Tinawag sa Pananampalataya: Panginoon, buksan Mo ang mga mata ng aming puso upang makilala ang Iyong mapagmahal na presensya sa gitna ng mga pagsubok.",
      "Araw 2 — Kababaang-loob ng Puso: Pagkalooban Mo kami ng pusong maamo at mababang-loob tulad ng sa Iyo, na handang makinig sa Iyong tinig sa katahimikan.",
      "Araw 3 — Pagtitiwala sa Mapagkalingang Diyos: Inilalagak namin sa Iyong mga kamay ang aming mga alalahanin, batid na binabantayan ng Ama ang bawat hakbang namin.",
      "Araw 4 — Katatagan sa Pagsubok: Nawa'y alalayan ng Iyong Banal na Espiritu ang aming kahinaan at gawing daan ng pag-asa ang bawat krus sa araw-araw.",
      "Araw 5 — Nag-aalab na Pag-ibig: Papag-alabin Mo sa aming kaluluwa ang apoy ng Iyong pag-ibig upang mapaglingkuran ang kapwa nang may habag at malasakit.",
      "Araw 6 — Kalinisan ng Hangarin: Linisin Mo ang aming mga kaisipan at ninanais upang unahin namin ang Kaharian ng Diyos at ang Kanyang katuwiran.",
      "Araw 7 — Pagtitiyaga sa Panalangin: Turuan Mo kaming manalangin nang walang humpay, na pinananatiling nakasindi ang ilawan ng pasasalamat.",
      "Araw 8 — Kapayapaang Panloob at Pagkakasundo: Ibuhos Mo ang Iyong kapayapaan sa aming mga pamilya at puso, at hilumin ang bawat sugat sa pagpapatawad.",
      "Araw 9 — Pag-aalay at Pasasalamat: Sa pagtatapos ng banal na nobenang ito, iniaalay namin sa Iyo ang aming buhay at nagpapasalamat sa Iyong tugon."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Markahan ang Araw ${d} na Tapos Na`,
    dayCompletedTitle: (d) => `Tapos na ang Araw ${d}!`,
    dayCompletedNextDesc: (next) => `Nawa'y samahan ka ng kapayapaan ng panalanging ito ngayong araw. Bumalik bukas para sa Araw ${next}.`,
    novenaFinishedDesc: "Natapos mo na ang 9 na araw ng Banal na Nobena! Nawa'y dinggin ng Panginoon ang iyong kahilingan.",
    backToAltarBtn: "Bumalik sa Altar",
    saints: {
      "Virgen del Carmen": "Birhen ng Bundok Carmelo",
      "San Judas Tadeo": "San Judas Tadeo",
      "San Benito Abad": "San Benito Abad",
      "San Miguel Arcángel": "San Miguel Arkanghel",
      "Virgen de Guadalupe": "Birhen ng Guadalupe"
    }
  },
  ko: {
    altar: "제대",
    title: "거룩한 9일 기도",
    dayOf9: (d) => `9일 중 제${d}일`,
    offeredFor: "지향:",
    step1Label: "1. 성인 또는 성모님 호칭 선택",
    step2Label: "2. 매일 어떻게 기도하시겠습니까?",
    modeSoloTitle: "9일 기도문만 바치기",
    modeSoloDesc: "매일의 묵상과 기도문을 직접 읽으며 기도합니다 (약 5분 소요).",
    modeRosaryTitle: "공식 거룩한 묵주기도 + 9일 기도",
    modeRosaryDesc: "연속 성가 오디오와 함께 3D 입체 묵주로 기도한 후 오늘의 9일 기도로 마무리합니다.",
    reminderBtn: "매일 9일 기도 알림 켜기",
    startBtn: (d) => `제${d}일 기도 시작하기 (총 9일)`,
    novenaPrefix: "9일 기도",
    intentionLabel: "9일 기도 지향:",
    prayerBody: (saint, day) => `전능하신 주 하느님, ${saint}의 전구를 통하여 이 9일 기도의 제${day}일에 저희에게 인내의 덕과 살아 있는 믿음, 그리고 당신의 거룩하신 뜻에 대한 의탁을 일깨워 주시나이다. 정성껏 맡겨 드리는 이 간절한 필요 안에서 당신 종이 마음을 드높이고 굳센 힘을 얻도록 은총을 베풀어 주소서.`,
    dayMeditations: [
      "제1일 — 믿음으로의 부르심: 주님, 시련 속에서도 당신의 사랑 어린 현존을 알아보도록 저희 마음의 눈을 열어 주시고 흔들리지 않는 믿음을 주소서.",
      "제2일 — 마음의 겸손: 침묵 속에서 당신의 음성을 듣고 온전히 은총을 받아들일 수 있도록 당신처럼 온유하고 겸손한 마음을 주소서.",
      "제3일 — 섭리에 대한 신뢰: 하늘에 계신 아버지께서 저희 삶의 모든 걸음을 돌보심을 믿으며 저희의 근심을 당신 손에 맡겨 드립니다.",
      "제4일 — 환난 속의 굳셈: 당신의 성령께서 저희의 나약함을 붙들어 주시고 일상의 십자가를 구원과 희망의 길로 변화시켜 주소서.",
      "제5일 — 타오르는 사랑: 저희 영혼에 당신 사랑의 불을 지피시어 관대함과 연민, 진실한 자비로 이웃을 섬기게 하소서.",
      "제6일 — 지향의 순수함: 저희의 생각과 열망을 정화하시어 모든 일에서 먼저 하느님의 나라와 그분의 의로움을 찾게 하소서.",
      "제7일 — 기도의 항구함: 낙심하지 않고 끊임없이 기도하게 하시며 깨어 있음과 감사의 등불을 늘 밝혀 두게 하소서.",
      "제8일 — 내적 평화와 화해: 저희 가정과 마음 위에 당신의 평화를 부어 주시어 모든 상처를 치유하시고 용서 안에서 영을 새롭게 하소서.",
      "제9일 — 봉헌과 감사: 이 거룩한 9일 기도를 마치며 저희 삶을 당신께 봉헌하고 아버지의 자애로운 응답에 미리 감사드립니다."
    ],
    amen: "아멘.",
    markCompletedBtn: (d) => `제${d}일 완료 표시`,
    dayCompletedTitle: (d) => `제${d}일 기도 완료!`,
    dayCompletedNextDesc: (next) => `오늘 이 기도의 평화가 함께하기를 빕니다. 내일 다시 오셔서 제${next}일 기도를 이어가세요.`,
    novenaFinishedDesc: "거룩한 9일 기도를 모두 완수하셨습니다! 주님께서 당신의 간구를 들어주시기를 빕니다.",
    backToAltarBtn: "제대로 돌아가기",
    saints: {
      "Virgen del Carmen": "갈멜 산의 성모 마리아",
      "San Judas Tadeo": "성 유다 타대오 사도",
      "San Benito Abad": "성 베네딕토 아빠스",
      "San Miguel Arcángel": "성 미카엘 대천사",
      "Virgen de Guadalupe": "과달루페의 성모 마리아"
    }
  },
  vi: {
    altar: "Bàn Thờ",
    title: "Tuần Cửu Nhật Thánh",
    dayOf9: (d) => `Ngày ${d} / 9`,
    offeredFor: "Dâng theo ý chỉ:",
    step1Label: "1. Chọn Thánh hoặc Tước Hiệu Đức Mẹ",
    step2Label: "2. Bạn muốn cầu nguyện mỗi ngày như thế nào?",
    modeSoloTitle: "Chỉ đọc Kinh Tuần Cửu Nhật",
    modeSoloDesc: "Đọc trực tiếp các bài suy niệm và lời nguyện mỗi ngày (khoảng 5 phút).",
    modeRosaryTitle: "Kinh Mân Côi Chính Thức + Tuần Cửu Nhật",
    modeRosaryDesc: "Lần hạt trên chuỗi 3D tương tác với âm thanh hợp xướng liên tục, và kết thúc bằng lời nguyện trong ngày.",
    reminderBtn: "Bật lời nhắc Tuần Cửu Nhật hằng ngày",
    startBtn: (d) => `Bắt đầu Ngày ${d} / 9`,
    novenaPrefix: "Tuần Cửu Nhật",
    intentionLabel: "Ý chỉ Tuần Cửu Nhật:",
    prayerBody: (saint, day) => `Lạy Chúa là Thiên Chúa Toàn Năng, nhờ lời chuyển cầu của ${saint}, trong ngày thứ ${day} của Tuần Cửu Nhật này, Chúa nhắc nhở chúng con về nhân đức kiên vững, đức tin sống động và sự phó thác tin tưởng vào Thánh Ý Chúa. Xin ban cho tôi tớ Chúa ơn nâng tâm hồn lên và tìm được sức mạnh trong nhu cầu mà chúng con thành kính dâng lên Chúa.`,
    dayMeditations: [
      "Ngày 1 — Được Mời Gọi Sống Đức Tin: Lạy Chúa, xin mở mắt tâm hồn chúng con để nhận ra sự hiện diện yêu thương của Chúa giữa những thử thách.",
      "Ngày 2 — Khiêm Nhường Trong Tâm Hồn: Xin ban cho chúng con một trái tim hiền lành và khiêm nhường như Chúa, biết lắng nghe tiếng Chúa trong thinh lặng.",
      "Ngày 3 — Tín Thác Vào Chúa Quan Phòng: Chúng con đặt mọi âu lo vào tay Chúa, vì biết rằng Cha trên trời luôn dõi theo từng bước đường đời của chúng con.",
      "Ngày 4 — Sức Mạnh Trong Gian Truân: Xin Chúa Thánh Thần nâng đỡ sự yếu đuối của chúng con và biến mỗi thập giá hằng ngày thành con đường hy vọng.",
      "Ngày 5 — Đức Ái Nhiệt Thành: Xin thắp lên trong linh hồn chúng con ngọn lửa tình yêu Chúa để phục vụ tha nhân với lòng quảng đại và thương xót.",
      "Ngày 6 — Ý Ngay Lành Thanh Khiết: Xin thanh luyện tư tưởng và ước muốn của chúng con để chúng con luôn tìm kiếm Nước Thiên Chúa và sự công chính trước hết.",
      "Ngày 7 — Kiên Trì Trong Cầu Nguyện: Xin dạy chúng con cầu nguyện luôn mãi không sờn lòng, giữ ngọn đèn tỉnh thức và lòng biết ơn luôn cháy sáng.",
      "Ngày 8 — Bình An Nội Tâm và Hòa Giải: Xin tuôn đổ bình an của Chúa trên gia đình và tâm hồn chúng con, chữa lành mọi vết thương trong ơn tha thứ.",
      "Ngày 9 — Dâng Hiến và Tạ Ơn: Khi hoàn tất Tuần Cửu Nhật thánh này, chúng con xin dâng hiến cuộc đời cho Chúa và tạ ơn vì lời đáp trả từ mẫu của Ngài."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Đánh dấu Hoàn thành Ngày ${d}`,
    dayCompletedTitle: (d) => `Đã hoàn thành Ngày ${d}!`,
    dayCompletedNextDesc: (next) => `Nguyện xin bình an của lời cầu nguyện này ở cùng bạn hôm nay. Hãy quay lại vào ngày mai để tiếp tục Ngày ${next}.`,
    novenaFinishedDesc: "Bạn đã hoàn thành trọn vẹn 9 ngày Tuần Cửu Nhật Thánh! Nguyện xin Chúa nhậm lời khẩn cầu của bạn.",
    backToAltarBtn: "Trở về Bàn Thờ",
    saints: {
      "Virgen del Carmen": "Đức Mẹ Núi Cát Minh (Carmêlô)",
      "San Judas Tadeo": "Thánh Giuđa Tađêô Tông Đồ",
      "San Benito Abad": "Thánh Biển Đức Viện Phụ",
      "San Miguel Arcángel": "Tổng Lãnh Thiên Thần Micae",
      "Virgen de Guadalupe": "Đức Mẹ Guadalupe"
    }
  },
  ml: {
    altar: "ബലിപീഠം",
    title: "വിശുദ്ധ നൊവേന",
    dayOf9: (d) => `9-ൽ ${d}-ാം ദിവസം`,
    offeredFor: "സമർപ്പിക്കുന്ന നിയോഗം:",
    step1Label: "1. വിശുദ്ധനെയോ മരിയൻ വണക്കത്തെയോ തിരഞ്ഞെടുക്കുക",
    step2Label: "2. ഓരോ ദിവസവും എങ്ങനെ പ്രാർത്ഥിക്കാൻ ആഗ്രഹിക്കുന്നു?",
    modeSoloTitle: "നൊവേന പ്രാർത്ഥന മാത്രം",
    modeSoloDesc: "ദൈനംദിന ധ്യാനങ്ങളുടെയും പ്രാർത്ഥനകളുടെയും നേരിട്ടുള്ള വായന (ഏകദേശം 5 മിനിറ്റ്).",
    modeRosaryTitle: "ഔദ്യോഗിക വിശുദ്ധ ജപമാല + നൊവേന",
    modeRosaryDesc: "കോറൽ ഓഡിയോയോടുകൂടിയ 3D ജപമാലയിൽ പ്രാർത്ഥിക്കുകയും ദിവസത്തെ നൊവേന പ്രാർത്ഥനയോടെ സമാപിക്കുകയും ചെയ്യുക.",
    reminderBtn: "ദൈനംദിന നൊവേന ഓർമ്മപ്പെടുത്തൽ സജീവമാക്കുക",
    startBtn: (d) => `${d}-ാം ദിവസം ആരംഭിക്കുക (ആകെ 9)`,
    novenaPrefix: "നൊവേന",
    intentionLabel: "നൊവേന നിയോഗം:",
    prayerBody: (saint, day) => `സർവ്വശക്തനായ കർത്താവായ ദൈവമേ, നൊവേനയുടെ ഈ ${day}-ാം ദിവസത്തിൽ സ്ഥിരതയുടെയും സജീവ വിശ്വാസത്തിന്റെയും അങ്ങയുടെ ദിവ്യഹിതത്തിലുള്ള ശരണപ്പെടലിന്റെയും പുണ്യം ഞങ്ങളെ ഓർമ്മിപ്പിക്കുന്ന ${saint}-ന്റെ മാധ്യസ്ഥ്യത്താൽ, ഭക്തിയോടെ ഞങ്ങൾ സമർപ്പിക്കുന്ന ഈ ആവശ്യത്തിൽ ഹൃദയം ഉയർത്താനും ശക്തി പ്രാപിക്കാനും അങ്ങയുടെ ദാസന് കൃപ നൽകണമേ.`,
    dayMeditations: [
      "1-ാം ദിവസം — വിശ്വാസത്തിലേക്കുള്ള വിളി: കർത്താവേ, പരീക്ഷണങ്ങളുടെ നടുവിലും അങ്ങയുടെ സ്നേഹസാന്നിധ്യം തിരിച്ചറിയാൻ ഞങ്ങളുടെ ആന്തരിക കണ്ണുകൾ തുറക്കണമേ.",
      "2-ാം ദിവസം — ഹൃദയവിനയം: നിശബ്ദതയിൽ അങ്ങയുടെ സ്വരം കേൾക്കാനും കൃപ സ്വീകരിക്കാനും അങ്ങയെപ്പോലെ ശാന്തവും എളിമയുള്ളതുമായ ഹൃദയം ഞങ്ങൾക്ക് നൽകണമേ.",
      "3-ാം ദിവസം — ദൈവപരിപാലനയിലുള്ള ആശ്രയം: സ്വർഗ്ഗസ്ഥനായ പിതാവ് ഞങ്ങളുടെ ഓരോ ചുവടും കാക്കുന്നുവെന്നറിഞ്ഞ് ഞങ്ങളുടെ ഭാരങ്ങൾ അങ്ങയുടെ കരങ്ങളിൽ ഭരമേൽപ്പിക്കുന്നു.",
      "4-ാം ദിവസം — ക്ലേശങ്ങളിൽ ആത്മബലം: അങ്ങയുടെ പരിശുദ്ധാത്മാവ് ഞങ്ങളുടെ ബലഹീനതയെ താങ്ങുകയും ഓരോ കുരിശിനെയും പ്രത്യാശയുടെ പാതയാക്കി മാറ്റുകയും ചെയ്യട്ടെ.",
      "5-ാം ദിവസം — ജ്വലിക്കുന്ന പരസ്നേഹം: ഔദാര്യത്തോടും കരുണയോടും കൂടെ സഹോദരങ്ങളെ സേവിക്കാൻ അങ്ങയുടെ സ്നേഹത്തിന്റെ അഗ്നി ഞങ്ങളുടെ ആത്മാവിൽ ജ്വലിപ്പിക്കണമേ.",
      "6-ാം ദിവസം — നിയോഗശുദ്ധി: എല്ലാ പ്രവൃത്തികളിലും ദൈവരാജ്യവും അവിടുത്തെ നീതിയും ആദ്യം അന്വേഷിക്കുന്നതിനായി ഞങ്ങളുടെ ചിന്തകളെ ശുദ്ധീകരിക്കണമേ.",
      "7-ാം ദിവസം — പ്രാർത്ഥനയിലെ സ്ഥിരത: മടുപ്പുകൂടാതെ പ്രാർത്ഥിക്കാനും ജാഗ്രതയുടെയും കൃതജ്ഞതയുടെയും ദീപം കെടാതെ സൂക്ഷിക്കാനും ഞങ്ങളെ പഠിപ്പിക്കണമേ.",
      "8-ാം ദിവസം — ആന്തരിക സമാധാനവും അനുരഞ്ജനവും: ഞങ്ങളുടെ കുടുംബങ്ങളിലും ഹൃദയങ്ങളിലും സമാധാനം ചൊരിയുകയും ക്ഷമയിലൂടെ മുറിവുകൾ ഉണക്കുകയും ചെയ്യണമേ.",
      "9-ാം ദിവസം — സമർപ്പണവും കൃതജ്ഞതയും: ഈ വിശുദ്ധ നൊവേന പൂർത്തിയാക്കുമ്പോൾ ഞങ്ങളുടെ ജീവിതം അങ്ങേയ്ക്ക് സമർപ്പിക്കുകയും അങ്ങയുടെ ഉത്തരത്തിനായി നന്ദി പറയുകയും ചെയ്യുന്നു."
    ],
    amen: "ആമേൻ.",
    markCompletedBtn: (d) => `${d}-ാം ദിവസം പൂർത്തിയായതായി രേഖപ്പെടുത്തുക`,
    dayCompletedTitle: (d) => `${d}-ാം ദിവസം പൂർത്തിയായി!`,
    dayCompletedNextDesc: (next) => `ഈ പ്രാർത്ഥനയുടെ സമാധാനം ഇന്ന് നിങ്ങളോടുകൂടെ ഉണ്ടായിരിക്കട്ടെ. ${next}-ാം ദിവസം തുടരാൻ നാളെ വീണ്ടും വരിക.`,
    novenaFinishedDesc: "വിശുദ്ധ നൊവേനയുടെ 9 ദിവസവും നിങ്ങൾ പൂർത്തിയാക്കിയിരിക്കുന്നു! കർത്താവ് നിങ്ങളുടെ പ്രാർത്ഥന കേൾക്കുമാറാകട്ടെ.",
    backToAltarBtn: "ബലിപീഠത്തിലേക്ക് മടങ്ങുക",
    saints: {
      "Virgen del Carmen": "കർമ്മല മാതാവ്",
      "San Judas Tadeo": "വിശുദ്ധ യൂദാസ് തദേവൂസ്",
      "San Benito Abad": "വിശുദ്ധ ബെനഡിക്ട് ആബട്ട്",
      "San Miguel Arcángel": "വിശുദ്ധ മിഖായേൽ പ്രധാനദൂതൻ",
      "Virgen de Guadalupe": "ഗ്വാഡലൂപ്പെ മാതാവ്"
    }
  },
  id: {
    altar: "Altar",
    title: "Novena Suci",
    dayOf9: (d) => `Hari ke-${d} dari 9`,
    offeredFor: "Dipersembahkan untuk:",
    step1Label: "1. Santo/Santa atau Devosi Maria",
    step2Label: "2. Bagaimana Anda ingin berdoa setiap hari?",
    modeSoloTitle: "Hanya Doa Novena",
    modeSoloDesc: "Pembacaan langsung renungan dan doa harian (sekitar 5 menit).",
    modeRosaryTitle: "Rosario Suci Resmi + Novena",
    modeRosaryDesc: "Berdoa dengan rosario 3D interaktif dan audio paduan suara berkelanjutan, diakhiri dengan doa harian.",
    reminderBtn: "Aktifkan pengingat novena harian",
    startBtn: (d) => `Mulai Hari ke-${d} dari 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Intensi Novena:",
    prayerBody: (saint, day) => `Ya Tuhan Allah Yang Mahakuasa, melalui perantaraan ${saint}, yang pada hari ke-${day} novena ini mengingatkan kami akan keutamaan ketekunan, iman yang hidup, dan penyerahan penuh percaya pada Kehendak Ilahi-Mu: anugerahkanlah kepada hamba-Mu rahmat untuk mengangkat hati dan memperoleh kekuatan dalam kebutuhan yang dengan penuh bakti kami percayakan kepada-Mu.`,
    dayMeditations: [
      "Hari 1 — Dipanggil kepada Iman: Tuhan, bukalah mata batin kami untuk mengenali kehadiran-Mu yang penuh kasih di tengah pencobaan dan berilah kami iman yang teguh.",
      "Hari 2 — Kerendahan Hati: Anugerahkanlah kepada kami hati yang lemah lembut dan rendah hati seperti hati-Mu, yang mampu mendengarkan suara-Mu dalam keheningan.",
      "Hari 3 — Percaya pada Penyelenggaraan Ilahi: Kami menyerahkan segala kekhawatiran kami ke dalam tangan-Mu, karena Bapa surgawi menjaga setiap langkah kami.",
      "Hari 4 — Ketabahan dalam Kesesakan: Semoga Roh Kudus-Mu menopang kelemahan kami dan mengubah setiap salib harian menjadi jalan penebusan dan harapan.",
      "Hari 5 — Kasih yang Berkobar: Nyalakanlah dalam jiwa kami api kasih-Mu untuk melayani sesama dengan kemurahan hati, belas kasih, dan kerahiman sejati.",
      "Hari 6 — Kemurnian Niat: Murnikanlah pikiran dan keinginan kami agar kami senantiasa mencari Kerajaan Allah dan kebenaran-Nya terlebih dahulu.",
      "Hari 7 — Ketekunan dalam Doa: Ajarilah kami berdoa tanpa jemu, sambil menjaga pelita kewaspadaan dan rasa syukur tetap menyala.",
      "Hari 8 — Damai Batin dan Rekonsiliasi: Curahkanlah damai-Mu atas keluarga dan hati kami, sembuhkanlah setiap luka dan baruilah roh kami dalam pengampunan.",
      "Hari 9 — Konsekrasi dan Syukur: Saat mengakhiri novena suci ini, kami mempersembahkan hidup kami kepada-Mu dan bersyukur atas jawaban kebapaan-Mu."
    ],
    amen: "Amin.",
    markCompletedBtn: (d) => `Tandai Hari ke-${d} Selesai`,
    dayCompletedTitle: (d) => `Hari ke-${d} Selesai!`,
    dayCompletedNextDesc: (next) => `Semoga damai doa ini menyertai Anda hari ini. Kembalilah besok untuk melanjutkan Hari ke-${next}.`,
    novenaFinishedDesc: "Anda telah menyelesaikan 9 hari Novena Suci! Semoga Tuhan mendengarkan permohonan Anda.",
    backToAltarBtn: "Kembali ke Altar",
    saints: {
      "Virgen del Carmen": "Bunda Maria dari Gunung Karmel",
      "San Judas Tadeo": "Santo Yudas Tadeus",
      "San Benito Abad": "Santo Benediktus Abas",
      "San Miguel Arcángel": "Santo Mikhael Malaikat Agung",
      "Virgen de Guadalupe": "Bunda Maria dari Guadalupe"
    }
  },
  sw: {
    altar: "Altare",
    title: "Novena Takatifu",
    dayOf9: (d) => `Siku ya ${d} kati ya 9`,
    offeredFor: "Inatolewa kwa ajili ya:",
    step1Label: "1. Mtakatifu au Ibada kwa Bikira Maria",
    step2Label: "2. Ungependa kusali vipi kila siku?",
    modeSoloTitle: "Sala ya Novena Pekee",
    modeSoloDesc: "Usomaji wa moja kwa moja wa tafakari na sala za kila siku (takriban dak. 5).",
    modeRosaryTitle: "Rozari Takatifu Rasmi + Novena",
    modeRosaryDesc: "Sali kwenye rozari shirikishi ya 3D yenye sauti ya kwaya mfululizo, na umalizie na sala ya siku.",
    reminderBtn: "Washa kikumbusho cha kila siku cha novena",
    startBtn: (d) => `Anza Siku ya ${d} kati ya 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Nia ya Novena:",
    prayerBody: (saint, day) => `Ee Bwana Mungu Mwenyezi, kwa maombezi ya ${saint}, ambaye katika siku hii ya ${day} ya novena unatukumbusha fadhila ya uvumilivu, imani hai na kujikabidhi kwa matumaini katika Mapenzi Yako Matakatifu: mjalie mtumishi Wako neema ya kuinua moyo na kupata nguvu katika hitaji hili tunaloliweka mikononi Mwako kwa ibada.`,
    dayMeditations: [
      "Siku ya 1 — Kuitwa katika Imani: Bwana, fungua macho ya mioyo yetu ili kutambua uwepo Wako wa upendo katikati ya majaribu na utupe imani thabiti.",
      "Siku ya 2 — Unyenyekevu wa Moyo: Tujalie moyo mpole na mnyenyekevu kama Wako, unaoweza kusikiliza sauti Yako katika ukimya na kupokea neema Yako.",
      "Siku ya 3 — Matumaini katika Maongozi ya Mungu: Tunaweka mahangaiko yetu mikononi Mwako, tukijua kwamba Baba yetu wa mbinguni analinda kila hatua yetu.",
      "Siku ya 4 — Nguvu katika Dhiki: Roho Wako Mtakatifu autegemeze udhaifu wetu naugeuze kila msalaba wa kila siku kuwa njia ya ukombozi na matumaini.",
      "Siku ya 5 — Upendo Unaowaka: Washa ndani ya roho zetu moto wa upendo Wako ili kuwatumikia jirani kwa ukarimu, huruma na rehema ya kweli.",
      "Siku ya 6 — Usafi wa Nia: Takasa mawazo na matamanio yetu ili tuutafute kwanza Ufalme wa Mungu na haki Yake katika matendo yetu yote.",
      "Siku ya 7 — Kudumu katika Sala: Tufundishe kusali bila kuchoka, tukiiweka taa yaukesha na shukrani ikiwaka daima.",
      "Siku ya 8 — Amani ya Ndani na Upatanisho: Mimina amani Yako juu ya familia zetu na mioyo yetu, ukiponya kila jeraha na kufanya upya roho zetu katika msamaha.",
      "Siku ya 9 — Kujiweka Wakfu na Shukrani: Tunapohitimisha novena hii takatifu, tunakutolea maisha yetu na kukushukuru kwa jibu Lako la kibaba."
    ],
    amen: "Amina.",
    markCompletedBtn: (d) => `Weka Alama Siku ya ${d} Imekamilika`,
    dayCompletedTitle: (d) => `Siku ya ${d} Imekamilika!`,
    dayCompletedNextDesc: (next) => `Amani ya sala hii iwe nawe leo. Rudi kesho ili kuendelea na Siku ya ${next}.`,
    novenaFinishedDesc: "Umekamilisha siku 9 za Novena Takatifu! Bwana asikie dua yako.",
    backToAltarBtn: "Rudi Altareni",
    saints: {
      "Virgen del Carmen": "Bikira Maria wa Mlima Karmeli",
      "San Judas Tadeo": "Mtakatifu Yuda Thadeo",
      "San Benito Abad": "Mtakatifu Benedikto Abate",
      "San Miguel Arcángel": "Mtakatifu Mikaeli Malaika Mkuu",
      "Virgen de Guadalupe": "Bikira Maria wa Guadalupe"
    }
  },
  hr: {
    altar: "Oltar",
    title: "Sveta Devetnica",
    dayOf9: (d) => `${d}. dan od 9`,
    offeredFor: "Prikazano za:",
    step1Label: "1. Svetac ili Marijanska pobožnost",
    step2Label: "2. Kako želiš moliti svaki dan?",
    modeSoloTitle: "Samo molitva devetnice",
    modeSoloDesc: "Izravno čitanje dnevnih razmatranja i molitvi (oko 5 min).",
    modeRosaryTitle: "Službena Sveta Krunica + Devetnica",
    modeRosaryDesc: "Moli na interaktivnoj 3D krunici uz neprekidno zborsko pjevanje i završi dnevnom molitvom.",
    reminderBtn: "Uključi dnevni podsjetnik za devetnicu",
    startBtn: (d) => `Započni ${d}. dan od 9`,
    novenaPrefix: "Devetnica",
    intentionLabel: "Nakana devetnice:",
    prayerBody: (saint, day) => `O Gospodine Bože Svemogući, po zagovoru ${saint}, koji nas u ovom ${day}. danu devetnice podsjećaš na krepost ustrajnosti, žive vjere i pouzdanog predanja Tvojoj Božanskoj Volji: udijeli svome sluzi milost da uzdigne srce i zadobije snagu u ovoj potrebi koju Ti s pobožnošću povjeravamo.`,
    dayMeditations: [
      "1. dan — Pozvani na vjeru: Gospodine, otvori oči našega srca da prepoznamo Tvoju ljubaznu prisutnost usred kušnji i daruj nam čvrstu vjeru.",
      "2. dan — Poniznost srca: Udijeli nam krotko i ponizno srce poput Tvoga, sposobno čuti Tvoj glas u tišini i primiti Tvoju milost.",
      "3. dan — Pouzdanje u Providnost: Polažemo u Tvoje ruke svoje brige, znajući da naš nebeski Otac bdije nad svakim korakom našega života.",
      "4. dan — Jakost u nevolji: Neka Tvoj Sveti Duh podupre našu slabost i preobrazi svaki svakodnevni križ u put otkupljenja i nade.",
      "5. dan — Žarka ljubav: Zapali u našoj duši oganj svoje ljubavi da služimo bližnjemu velikodušno, suosjećajno i iskreno milosrdno.",
      "6. dan — Čistoća nakane: Očisti naše misli i želje kako bismo u svim djelima najprije tražili Kraljevstvo Božje i Njegovu pravednost.",
      "7. dan — Ustrajnost u molitvi: Nauči nas moliti bez malaksanja, držeći upaljenu svjetiljku budnosti i trajne zahvalnosti.",
      "8. dan — Unutarnji mir i pomirenje: Izlij svoj mir na naše obitelji i srca, liječeći svaku ranu i obnavljajući naš duh u oproštenju.",
      "9. dan — Posveta i zahvalnica: Privodeći kraju ovu svetu devetnicu, posvećujemo Ti svoj život i unaprijed zahvaljujemo na Tvom očinskom odgovoru."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Označi ${d}. dan završenim`,
    dayCompletedTitle: (d) => `${d}. dan završen!`,
    dayCompletedNextDesc: (next) => `Neka te mir ove molitve prati danas. Vrati se sutra kako bi nastavio s ${next}. danom.`,
    novenaFinishedDesc: "Završio si svih 9 dana Svete Devetnice! Neka Gospodin usliši tvoju prošnju.",
    backToAltarBtn: "Povratak na Oltar",
    saints: {
      "Virgen del Carmen": "Gospa Karmelska",
      "San Judas Tadeo": "Sveti Juda Tadej",
      "San Benito Abad": "Sveti Benedikt Opat",
      "San Miguel Arcángel": "Sveti Mihael Arkanđeo",
      "Virgen de Guadalupe": "Gospa Guadalupska"
    }
  },
  ht: {
    altar: "Lotèl",
    title: "Nevenn Sen",
    dayOf9: (d) => `Jou ${d} sou 9`,
    offeredFor: "Ofri pou:",
    step1Label: "1. Sen oswa Devosyon pou Lavyèj Mari",
    step2Label: "2. Kijan ou vle priye chak jou?",
    modeSoloTitle: "Lapriyè Nevenn nan Sèlman",
    modeSoloDesc: "Lekti dirèk meditasyon ak lapriyè chak jou yo (anviwon 5 min).",
    modeRosaryTitle: "Wozè Sen Ofisyèl + Nevenn",
    modeRosaryDesc: "Priye sou chaplè 3D entèaktif la ak odyo koral kontinyèl, epi fini ak lapriyè jou a.",
    reminderBtn: "Aktive rapèl chak jou pou nevenn nan",
    startBtn: (d) => `Kòmanse Jou ${d} sou 9`,
    novenaPrefix: "Nevenn",
    intentionLabel: "Entansyon Nevenn nan:",
    prayerBody: (saint, day) => `O Seyè Bondye Toupisan, pa entèsesyon ${saint}, ki nan jou ${day} nevenn sa a fè nou sonje vèti pèseverans, lafwa vivan ak abandon ak konfyans nan Volonte Divin Ou: akòde sèvitè Ou a gras pou l leve kè l epi jwenn fòs nan bezwen sa a nou konfye Ou avèk devosyon.`,
    dayMeditations: [
      "Jou 1 — Rele nan Lafwa: Seyè, louvri je kè nou pou nou rekonèt prezans plen lanmou Ou nan mitan eprèv nou yo epi ban nou yon lafwa solid.",
      "Jou 2 — Imilite Kè: Ban nou yon kè dou epi ki gen imilite tankou pa Ou la, ki kapab koute vwa Ou nan silans epi akeyi gras Ou.",
      "Jou 3 — Konfyans nan Pwovidans: Nou mete enkyetid nou yo nan men Ou, paske nou konnen Papa nou ki nan syèl la ap veye sou chak pa nan lavi nou.",
      "Jou 4 — Fòs nan Tribilasyon: Se pou Sentespri Ou soutni feblès nou epi transfòme chak kwa chak jou an yon chemen delivrans ak esperans.",
      "Jou 5 — Charite k ap Boule: Limen nan nanm nou dife lanmou Ou pou nou sèvi pwochen nou ak jenerozite, konpasyon ak mizèrikòd sensè.",
      "Jou 6 — Pite Entansyon: Pirifye panse nou ak dezi nou pou nou chèche dabò Wayòm Bondye a ak jistis Li nan tout zèv nou yo.",
      "Jou 7 — Pèseverans nan Lapriyè: Aprann nou priye san nou pa janm dekouraje, pandan n ap kenbe lanp vijilans ak rekonesans lan toujou limen.",
      "Jou 8 — Lapè Enteryè ak Rekonsilyasyon: Vide lapè Ou sou fanmi nou ak kè nou, geri tout blesi epi renouvle lespri nou nan padon.",
      "Jou 9 — Konsekrasyon ak Aksyon de Gras: Lè n ap fini nevenn sen sa a, nou konsakre lavi nou ba Ou epi nou di Ou mèsi davans pou repons papa Ou."
    ],
    amen: "Amèn.",
    markCompletedBtn: (d) => `Make Jou ${d} Fini`,
    dayCompletedTitle: (d) => `Jou ${d} Fini!`,
    dayCompletedNextDesc: (next) => `Se pou lapè lapriyè sa a akonpaye ou jodi a. Retounen demen pou kontinye ak Jou ${next}.`,
    novenaFinishedDesc: "Ou fini tout 9 jou Nevenn Sen an! Se pou Seyè a tande siplikasyon ou an.",
    backToAltarBtn: "Retounen sou Lotèl la",
    saints: {
      "Virgen del Carmen": "Lavyèj Mòn Kamèl",
      "San Judas Tadeo": "Sen Jid Tade",
      "San Benito Abad": "Sen Benwa Abe",
      "San Miguel Arcángel": "Sen Michèl Akanj",
      "Virgen de Guadalupe": "Lavyèj Gwadaloup"
    }
  },
  la: {
    altar: "Altare",
    title: "Sancta Novena",
    dayOf9: (d) => `Dies ${d} ex 9`,
    offeredFor: "Oblatum pro:",
    step1Label: "1. Sanctus vel Devotio Mariana",
    step2Label: "2. Quomodo singulis diebus orare vis?",
    modeSoloTitle: "Sola Oratio Novenae",
    modeSoloDesc: "Lectio directa meditationum et precum quotidianarum (circiter 5 min).",
    modeRosaryTitle: "Sanctum Rosarium Officiale + Novena",
    modeRosaryDesc: "Ora in corona 3D interactiva cum cantu chorali continuo, et oratione diei conclude.",
    reminderBtn: "Commonitionem quotidianam novenae activare",
    startBtn: (d) => `Inchoare Diem ${d} ex 9`,
    novenaPrefix: "Novena",
    intentionLabel: "Intentio Novenae:",
    prayerBody: (saint, day) => `O Domine Deus Omnipotens, per intercessionem ${saint}, qui hoc die ${day} novenae nobis virtutem perseverantiae, fidei vivae ac fidentis deditionis Divinae Voluntati Tuae commemoras: concede servo Tuo gratiam elevandi cor et fortitudinem obtinendi in hac necessitate quam cum devotione Tibi commendamus.`,
    dayMeditations: [
      "Dies 1 — Vocati ad Fidem: Domine, aperi oculos cordis nostri ut praesentiam Tuam amantem in mediis probationibus agnoscamus, et da nobis fidem firmam.",
      "Dies 2 — Humilitas Cordis: Concede nobis cor mite et humile sicut Tuum, capax audiendi vocem Tuam in silentio et gratiam Tuam sine mora excipiendi.",
      "Dies 3 — Fiducia in Providentia: In manus Tuas sollicitudines nostras deponimus, scientes Patrem caelestem super omnem gressum nostrum vigilare.",
      "Dies 4 — Fortitudo in Tribulatione: Spiritus Sanctus Tuus infirmitatem nostram sustineat et omnem crucem quotidianam in viam redemptionis ac spei convertat.",
      "Dies 5 — Caritas Ardens: Accende in anima nostra ignem amoris Tui ut proximo cum liberalitate, compassione et sincera misericordia serviamus.",
      "Dies 6 — Puritas Intentionis: Purifica cogitationes et desideria nostra ut in omnibus operibus primum quaeramus Regnum Dei et iustitiam Eius.",
      "Dies 7 — Perseverantia in Oratione: Doce nos sine intermissione orare, lampadem vigilantiae et gratiarum actionis semper ardentem servantes.",
      "Dies 8 — Pax Interior et Reconciliatio: Effunde pacem Tuam super familias et corda nostra, omne vulnus sanans et spiritum nostrum in venia renovans.",
      "Dies 9 — Consecratio et Gratiarum Actio: Hoc sancto novenario absoluto, vitam nostram Tibi consecramus et pro paterna responsione Tua gratias agimus."
    ],
    amen: "Amen.",
    markCompletedBtn: (d) => `Diem ${d} Completum Signare`,
    dayCompletedTitle: (d) => `Dies ${d} Completus!`,
    dayCompletedNextDesc: (next) => `Pax huius orationis hodie tecum sit. Cras redi ut cum Die ${next} pergas.`,
    novenaFinishedDesc: "Omnes 9 dies Sanctae Novenae complevisti! Exaudiat Dominus supplicationem tuam.",
    backToAltarBtn: "Ad Altare Redire",
    saints: {
      "Virgen del Carmen": "Beata Virgo Maria de Monte Carmelo",
      "San Judas Tadeo": "Sanctus Iudas Thaddaeus",
      "San Benito Abad": "Sanctus Benedictus Abbas",
      "San Miguel Arcángel": "Sanctus Michael Archangelus",
      "Virgen de Guadalupe": "Domina Nostra de Guadalupe"
    }
  }
};

function buildNovenaUrl(patch: Record<string, string | null>): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(patch)) {
    if (v === null || v === '') {
      params.delete(k);
    } else {
      params.set(k, v);
    }
  }
  const qs = params.toString();
  return `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
}

export default function NovenaPage(props: { params: Promise<{ locale: string }> }) {
  const params = use(props.params);
  const displayLocale = params.locale;
  const router = useRouter();
  const t = NOVENA_I18N[displayLocale] || NOVENA_I18N.en;
  const { activeNovena, startNovena, completeNovenaDay, clearRosary } = useDevotionalState();

  // Flujo: 'setup' -> 'prayer' -> 'completed'
  // El Rosario se delega integralmente a /[locale]/rezo para evitar duplicidad de código
  const [flowState, setFlowState] = useState<'setup' | 'prayer' | 'completed'>('setup');

  // Setup config
  const [selectedSaint, setSelectedSaint] = useState<SaintKey>(SAINT_KEYS[0]);
  const [novenaMode, setNovenaMode] = useState<'solo' | 'rosario'>('solo');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const hasHydratedRef = useRef(false);
  const pushedKeysRef = useRef<Set<string>>(new Set());

  const pushUrlSync = useCallback((key: string, patch: Record<string, string | null>) => {
    if (typeof window === 'undefined') return;
    const nextUrl = buildNovenaUrl(patch);
    pushedKeysRef.current.add(key);
    window.history.pushState({ lumenpaxUrlSync: key }, '', nextUrl);
  }, []);

  const replaceUrlSync = useCallback((patch: Record<string, string | null>, preserveState: boolean = true) => {
    if (typeof window === 'undefined') return;
    const nextUrl = buildNovenaUrl(patch);
    const nextState = preserveState ? window.history.state : null;
    window.history.replaceState(nextState, '', nextUrl);
  }, []);

  const closeUrlSync = useCallback((key: string, cleanPatch: Record<string, string | null>, applyLocalClose: () => void) => {
    if (
      typeof window !== 'undefined' &&
      pushedKeysRef.current.has(key) &&
      window.history.state?.lumenpaxUrlSync === key
    ) {
      pushedKeysRef.current.delete(key);
      applyLocalClose();
      window.history.back();
      return;
    }
    pushedKeysRef.current.delete(key);
    if (typeof window !== 'undefined') {
      const nextUrl = buildNovenaUrl(cleanPatch);
      const nextState = window.history.state?.lumenpaxUrlSync ? window.history.state : null;
      window.history.replaceState(nextState, '', nextUrl);
    }
    applyLocalClose();
  }, []);

  const syncFromWindowLocation = useCallback((isInitialMount: boolean) => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const stepParam = urlParams.get('step');
      const saintParam = urlParams.get('saint');
      const modeParam = urlParams.get('mode');
      const reminderParam = urlParams.get('reminder') === '1';

      setShowReminderModal(reminderParam);

      if (modeParam === 'solo' || modeParam === 'rosario') {
        setNovenaMode(modeParam);
      } else if (isInitialMount && activeNovena) {
        setNovenaMode(activeNovena.mode === 'rosary_plus_novena' ? 'rosario' : 'solo');
      }

      if (saintParam) {
        const matchedKey = SAINT_KEYS.find(
          (k) => k === saintParam || k.toLowerCase() === saintParam.toLowerCase()
        );
        if (matchedKey) {
          setSelectedSaint(matchedKey);
        }
      } else if (isInitialMount && activeNovena) {
        const matchedSaint = CANONICAL_NOVENA_SAINTS.find((s) => s.id === activeNovena.saintId);
        if (matchedSaint && (SAINT_KEYS as readonly string[]).includes(matchedSaint.id)) {
          setSelectedSaint(matchedSaint.id as SaintKey);
        }
      }

      if (isInitialMount) {
        if (activeNovena) {
          const clampedDay = Math.min(9, Math.max(1, activeNovena.currentDay || 1));
          setCurrentDay(clampedDay);
          const cleanIntention = sanitizeIntentionTitle(activeNovena.intentionTitle || '');
          setActiveIntention(cleanIntention || null);
        } else {
          const novenaIntention = safeGetItem('lumenpax_active_novena_intention');
          if (novenaIntention) {
            const cleanIntention = sanitizeIntentionTitle(novenaIntention);
            if (cleanIntention) {
              setActiveIntention(cleanIntention);
            }
          }
        }
      }

      if (stepParam === 'completed') {
        setFlowState('completed');
      } else if (stepParam === 'prayer') {
        setFlowState('prayer');
      } else if (stepParam === 'setup') {
        setFlowState('setup');
      } else if (isInitialMount && activeNovena) {
        setFlowState('prayer');
      } else if (!isInitialMount) {
        setFlowState('setup');
      }
    } catch {
      // Ignorar fallos de acceso en navegación privada
    }
  }, [activeNovena]);

  useEffect(() => {
    if (hasHydratedRef.current) return;
    hasHydratedRef.current = true;
    queueMicrotask(() => syncFromWindowLocation(true));
  }, [syncFromWindowLocation]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      syncFromWindowLocation(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [syncFromWindowLocation]);

  const handleSelectSaint = (saint: SaintKey) => {
    setSelectedSaint(saint);
    replaceUrlSync({ saint });
  };

  const handleSelectNovenaMode = (mode: 'solo' | 'rosario') => {
    setNovenaMode(mode);
    replaceUrlSync({ mode });
  };

  const handleOpenReminderModal = () => {
    setShowReminderModal(true);
    pushUrlSync('reminder', { reminder: '1' });
  };

  const handleCloseReminderModal = () => {
    closeUrlSync('reminder', { reminder: null }, () => setShowReminderModal(false));
  };

  const isCompletedToday = Boolean(activeNovena && activeNovena.lastPrayedDate === todayLocalISO());
  const lastCompletedDay = activeNovena?.completedDays?.length
    ? activeNovena.completedDays[activeNovena.completedDays.length - 1]
    : Math.max(1, currentDay - 1);
  const displayPrayerDay = isCompletedToday ? lastCompletedDay : currentDay;

  const localizedSaintName = getLocalizedNovenaSaintName(selectedSaint, displayLocale) || t.saints[selectedSaint] || selectedSaint;
  const sanitizedReminderTitle = sanitizeNovenaTitle(localizedSaintName, displayLocale);
  const dayMeditationText = t.dayMeditations[Math.max(0, Math.min(8, displayPrayerDay - 1))];

  const handleStart = () => {
    startNovena({
      saintId: selectedSaint,
      saintName: localizedSaintName,
      intentionTitle: activeIntention || '',
      mode: novenaMode === 'rosario' ? 'rosary_plus_novena' : 'prayer_only',
    });

    // Petición silenciosa al Server Action para métricas cookieless
    trackNovenaStart(novenaMode).catch(() => {});

    if (novenaMode === 'rosario') {
      // Limpiar cualquier rosario anterior para iniciar limpio el ciclo Novena + Rosario
      clearRosary();
      // Redirección unificada al motor litúrgico oficial del Rosario en LumenPax
      router.push(`/${displayLocale}/rezo?mode=novena&from=novena&day=1&saint=${encodeURIComponent(localizedSaintName)}`);
    } else {
      setCurrentDay(1);
      setFlowState('prayer');
      pushUrlSync('prayer', {
        step: 'prayer',
        saint: selectedSaint,
        mode: 'solo',
        reminder: null,
      });
    }
  };

  // ---------------------------------------------
  // RENDERIZADO POR ESTADOS
  // ---------------------------------------------
  if (flowState === 'setup') {
    return (
      <main className="min-h-screen flex flex-col font-sans bg-background text-text-main p-4 sm:p-6 pb-28 max-w-xl mx-auto w-full transition-colors duration-300">
        <header className="mb-6 pt-2 flex items-center justify-between border-b border-black/10 dark:border-white/5 pb-4">
          <Link 
            href={`/${displayLocale}`}
            className="inline-flex items-center justify-center text-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-[#1a1a1c] hover:bg-black/10 dark:hover:bg-[#27272a] border border-black/10 dark:border-white/10 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft size={18} className="text-[#78530D] dark:text-[#D4AF37]" />
            <span className="text-sm font-semibold">{t.altar}</span>
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-base sm:text-lg font-serif text-[#78530D] dark:text-[#E5C158] tracking-wider uppercase font-bold text-center break-words">
              {t.title}
            </h1>
            <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-mono lining-nums tabular-nums">{t.dayOf9(currentDay)}</span>
          </div>
          <div className="w-10"></div>
        </header>

        <CatholicScriptureBanner verseId="hch1_14" locale={displayLocale} className="mb-5" />

        {activeIntention && (
          <div className="mb-6 bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-[#78530D] dark:text-[#E5C158] px-4 py-3 rounded-2xl text-sm font-medium flex items-center gap-2 shadow-sm break-words">
            <Flame size={16} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
            <span>{t.offeredFor} <strong>{activeIntention}</strong></span>
          </div>
        )}

        <div className="space-y-6 flex-1">
          {/* Selector de Santo */}
          <div className="space-y-2">
            <label htmlFor="novena-saint-select" className="text-sm uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] font-bold block">{t.step1Label}</label>
            <div className="relative group bg-[#F3EFE6] dark:bg-[#1a1a1c] rounded-2xl border border-black/10 dark:border-white/10">
              <select 
                id="novena-saint-select"
                value={selectedSaint}
                onChange={(e) => handleSelectSaint(e.target.value as SaintKey)}
                className="bg-transparent text-[#111113] dark:text-[#F4F4F5] border-none outline-none cursor-pointer appearance-none px-4 py-4 pr-10 text-base font-serif w-full rounded-2xl focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158]"
              >
                {SAINT_KEYS.map(s => <option key={s} value={s} className="bg-[#FDFBF7] dark:bg-[#121214] text-[#111113] dark:text-[#F4F4F5]">{t.saints[s]}</option>)}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#78530D] dark:text-[#D4AF37]" aria-hidden="true">
                <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Opciones de Oración */}
          <div className="space-y-2">
            <span id="novena-mode-label" className="text-sm uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] font-bold block">{t.step2Label}</span>
            <div role="radiogroup" aria-labelledby="novena-mode-label" className="grid grid-cols-1 gap-3">
              <button
                type="button"
                role="radio"
                aria-checked={novenaMode === 'solo'}
                onClick={() => handleSelectNovenaMode('solo')}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] ${novenaMode === 'solo' ? 'bg-[#D4AF37]/15 border-[#78530D] dark:border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'bg-[#F3EFE6] dark:bg-[#1a1a1c] border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25'}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className={`font-serif text-base font-bold break-words ${novenaMode === 'solo' ? 'text-[#78530D] dark:text-[#E5C158]' : 'text-[#111113] dark:text-[#F4F4F5]'}`}>{t.modeSoloTitle}</h3>
                  {novenaMode === 'solo' && <div className="w-4 h-4 rounded-full bg-[#D4AF37] flex items-center justify-center shrink-0" aria-hidden="true"><div className="w-1.5 h-1.5 bg-[#FDFBF7] dark:bg-[#121214] rounded-full"></div></div>}
                </div>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">{t.modeSoloDesc}</p>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={novenaMode === 'rosario'}
                onClick={() => handleSelectNovenaMode('rosario')}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] ${novenaMode === 'rosario' ? 'bg-[#D4AF37]/15 border-[#78530D] dark:border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'bg-[#F3EFE6] dark:bg-[#1a1a1c] border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25'}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className={`font-serif text-base font-bold break-words ${novenaMode === 'rosario' ? 'text-[#78530D] dark:text-[#E5C158]' : 'text-[#111113] dark:text-[#F4F4F5]'}`}>{t.modeRosaryTitle}</h3>
                  {novenaMode === 'rosario' && <div className="w-4 h-4 rounded-full bg-[#D4AF37] flex items-center justify-center shrink-0" aria-hidden="true"><div className="w-1.5 h-1.5 bg-[#FDFBF7] dark:bg-[#121214] rounded-full"></div></div>}
                </div>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">{t.modeRosaryDesc}</p>
              </button>
            </div>
          </div>
        </div>

        {/* Botón: Activar recordatorio en la app */}
        <button 
          type="button"
          onClick={handleOpenReminderModal}
          className="mt-6 w-full inline-flex items-center justify-center text-center gap-2 py-3 px-4 rounded-xl border border-black/15 dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] bg-black/5 dark:bg-white/5 transition-all cursor-pointer active:scale-98 shadow-sm break-words"
        >
          <Bell size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
          <span>{t.reminderBtn}</span>
        </button>

        <button 
          onClick={handleStart}
          className="mt-4 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] px-6 py-4 rounded-2xl font-bold uppercase tracking-wider text-sm active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] w-full inline-flex justify-center items-center text-center gap-2 min-h-[52px] cursor-pointer"
        >
          <span className="lining-nums tabular-nums">{t.startBtn(currentDay)}</span>
          <ArrowRight size={18} strokeWidth={2.5} className="shrink-0" />
        </button>

        {showReminderModal && (
          <ReminderConsentModal
            isOpen={showReminderModal}
            onClose={handleCloseReminderModal}
            type="novena"
            title={sanitizedReminderTitle}
            intention={activeIntention || undefined}
            locale={displayLocale}
          />
        )}
      </main>
    );
  }

  if (flowState === 'prayer') {
    return (
      <main className="min-h-screen flex flex-col font-sans bg-background text-text-main p-4 sm:p-6 lg:p-8 pb-36 relative max-w-4xl mx-auto w-full transition-colors duration-300">
        <header className="mb-6 pt-2 flex justify-between items-center border-b border-black/10 dark:border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <Link 
              href={`/${displayLocale}`}
              className="inline-flex items-center justify-center text-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-[#1a1a1c] hover:bg-black/10 dark:hover:bg-[#27272a] border border-black/10 dark:border-white/10 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white transition-all shadow-sm active:scale-95 shrink-0"
            >
              <ChevronLeft size={18} className="text-[#78530D] dark:text-[#D4AF37]" />
              <span className="text-sm font-semibold">{t.altar}</span>
            </Link>
            <div className="min-w-0">
              <span className="text-sm font-bold text-[#3F3F46] dark:text-[#E4E4E7] tracking-wider uppercase block lining-nums tabular-nums">{t.dayOf9(displayPrayerDay)}</span>
              <h2 className="text-lg sm:text-xl font-serif text-[#78530D] dark:text-[#E5C158] font-bold leading-tight break-words">{localizedSaintName}</h2>
            </div>
          </div>
        </header>

        <CatholicScriptureBanner verseId="hch1_14" locale={displayLocale} className="mb-5" />

        {isCompletedToday && (
          <div className="mb-5 bg-emerald-500/10 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 px-4 py-3.5 rounded-2xl text-sm flex items-start gap-3 shadow-sm">
            <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-serif font-bold lining-nums tabular-nums">{t.dayCompletedTitle(lastCompletedDay)}</p>
              <p className="font-serif italic leading-relaxed lining-nums tabular-nums">
                {lastCompletedDay < 9 ? t.dayCompletedNextDesc(currentDay) : t.novenaFinishedDesc}
              </p>
            </div>
          </div>
        )}

        {activeIntention && (
          <div className="mb-5 bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-[#78530D] dark:text-[#E5C158] px-4 py-3 rounded-2xl text-sm font-medium flex items-center gap-2 shadow-sm break-words">
            <Flame size={16} className="shrink-0 text-[#78530D] dark:text-[#D4AF37]" />
            <span>{t.intentionLabel} <strong>{activeIntention}</strong></span>
          </div>
        )}

        <div className="flex-1 w-full space-y-4">
          <div className="prose prose-zinc dark:prose-invert prose-p:font-serif prose-p:text-lg sm:prose-p:text-xl prose-p:leading-relaxed prose-p:text-[#111113] dark:prose-p:text-[#F4F4F5] lining-nums tabular-nums">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#78530D] dark:first-letter:text-[#D4AF37] first-letter:mr-3 first-letter:float-left leading-relaxed">
              {t.prayerBody(localizedSaintName, displayPrayerDay)}
            </p>
            <p className="mt-4 leading-relaxed">
              {dayMeditationText}
            </p>
            <p className="italic text-[#3F3F46] dark:text-[#E4E4E7] text-center mt-8">
              {t.amen}
            </p>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 w-full p-4 sm:p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-background via-background/95 to-transparent dark:from-[#121214] dark:via-[#121214]/95 dark:to-transparent flex justify-center z-40">
          {isCompletedToday ? (
            <Link
              href={`/${displayLocale}`}
              className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.35)] inline-flex items-center justify-center text-center gap-2 min-h-[52px]"
            >
              <ChevronLeft size={18} className="shrink-0" />
              <span>{t.backToAltarBtn}</span>
            </Link>
          ) : (
            <button 
              onClick={() => {
                completeNovenaDay(currentDay);
                setFlowState('completed');
                replaceUrlSync({
                  step: 'completed',
                  saint: selectedSaint,
                  mode: novenaMode,
                  reminder: null,
                });
              }}
              className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.35)] inline-flex items-center justify-center text-center gap-2 min-h-[52px] cursor-pointer"
            >
              <CheckCircle2 size={18} className="shrink-0" />
              <span className="lining-nums tabular-nums">{t.markCompletedBtn(currentDay)}</span>
            </button>
          )}
        </div>
      </main>
    );
  }

  if (flowState === 'completed') {
    const completedDisplayDay = isCompletedToday ? lastCompletedDay : currentDay;
    return (
      <main className="min-h-screen flex flex-col items-center justify-center font-sans bg-background text-text-main p-6 relative transition-colors duration-300">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="z-10 flex flex-col items-center text-center animate-in zoom-in duration-500 max-w-sm w-full">
          <div className="w-20 h-20 bg-[#D4AF37]/15 rounded-full flex items-center justify-center mb-6 border border-[#78530D]/30 dark:border-[#D4AF37]/30">
            <CheckCircle2 size={38} className="text-[#78530D] dark:text-[#D4AF37]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif text-[#78530D] dark:text-[#E5C158] mb-2 font-bold break-words lining-nums tabular-nums">{t.dayCompletedTitle(completedDisplayDay)}</h1>
          <p className="text-[#3F3F46] dark:text-[#E4E4E7] font-serif italic text-base sm:text-lg mb-8 leading-relaxed break-words lining-nums tabular-nums">
            {completedDisplayDay < 9
              ? t.dayCompletedNextDesc(completedDisplayDay + 1)
              : t.novenaFinishedDesc}
          </p>

          <div className="flex flex-col gap-3 w-full">
            <Link 
              href={`/${displayLocale}`}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg text-center active:scale-95 transition-all inline-flex items-center justify-center gap-2 min-h-[50px]"
            >
              <ChevronLeft size={18} className="shrink-0" />
              <span>{t.backToAltarBtn}</span>
            </Link>
          </div>
        </div>

        {/* Modal de Consentimiento de Recordatorios */}
        {showReminderModal && (
          <ReminderConsentModal
            isOpen={showReminderModal}
            onClose={handleCloseReminderModal}
            type="novena"
            title={sanitizedReminderTitle}
            intention={activeIntention || undefined}
            locale={displayLocale}
          />
        )}
      </main>
    );
  }

  return (
    <>
      {showReminderModal && (
        <ReminderConsentModal
          isOpen={showReminderModal}
          onClose={handleCloseReminderModal}
          type="novena"
          title={sanitizedReminderTitle}
          intention={activeIntention || undefined}
          locale={displayLocale}
        />
      )}
    </>
  );
}
