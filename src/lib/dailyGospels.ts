// ============================================================================
// LUMENPAX — EVANGELIO DEL DÍA (LECCIONARIO OFICIAL DE LA IGLESIA CATÓLICA)
// Versículo oficial con cita canónica en los 8 idiomas de paridad
// ============================================================================

export interface DailyGospelVerse {
  citation: string;
  book: Record<string, string>;
  verse: Record<string, string>;
}

// Repositorio de Versículos del Evangelio según el Leccionario Romano
// Incluye citas canónicas oficiales para fechas del año litúrgico
export const DAILY_GOSPELS_CALENDAR: Record<string, DailyGospelVerse> = {
  // 10-31: Sábado de la 30ª semana del Tiempo Ordinario (San Lucas 14, 1. 7-11)
  '10-31': {
    citation: 'Lc 14, 1. 7-11',
    book: {
      es: 'Evangelio según San Lucas',
      en: 'Gospel according to Saint Luke',
      pt: 'Evangelho segundo São Lucas',
      it: 'Vangelo secondo San Luca',
      fr: 'Évangile selon saint Luc',
      pl: 'Ewangelia według św. Łukasza',
      de: 'Evangelium nach Lukas',
      tl: 'Ebanghelyo ayon kay San Lucas',
    },
    verse: {
      es: 'Porque todo el que se enaltece será humillado, y el que se humilla será enaltecido.',
      en: 'For everyone who exalts himself will be humbled, and he who humbles himself will be exalted.',
      pt: 'Porque todo o que se exalta será humilhado, e o que se humilha será exaltado.',
      it: 'Perché chiunque si esalta sarà umiliato, e chi si umilia sarà esaltato.',
      fr: 'Car tout homme qui s\'élève sera abaissé, mais celui qui s\'abaisse sera élevé.',
      pl: 'Każdy bowiem, kto się wywyższa, będzie poniżony, a kto się uniża, będzie wywyższony.',
      de: 'Denn wer sich selbst erhöht, wird erniedrigt werden, und wer sich selbst erniedrigt, wird erhöht werden.',
      tl: 'Sapagkat ang bawat nagtataas ng kanyang sarili ay ibababa, at ang nagpapakumbaba ay itataas.',
    },
  },
  // 11-01: Solemnidad de Todos los Santos (San Mateo 5, 1-12a)
  '11-01': {
    citation: 'Mt 5, 1-12a',
    book: {
      es: 'Evangelio según San Mateo',
      en: 'Gospel according to Saint Matthew',
      pt: 'Evangelho segundo São Mateus',
      it: 'Vangelo secondo San Matteo',
      fr: 'Évangile selon saint Matthieu',
      pl: 'Ewangelia według św. Mateusza',
      de: 'Evangelium nach Matthäus',
      tl: 'Ebanghelyo ayon kay San Mateo',
    },
    verse: {
      es: 'Bienaventurados los limpios de corazón, porque ellos verán a Dios. Alegraos y regocijaos, porque vuestra recompensa será grande en los cielos.',
      en: 'Blessed are the clean of heart, for they shall see God. Rejoice and be glad, for your reward will be great in heaven.',
      pt: 'Bem-aventurados os puros de coração, porque verão a Deus. Alegrai-vos e exultai, porque é grande a vossa recompensa nos céus.',
      it: 'Beati i puri di cuore, perché vedranno Dio. Rallegratevi ed esultate, perché grande è la vostra ricompensa nei cieli.',
      fr: 'Heureux les cœurs purs, car ils verront Dieu ! Réjouissez-vous, soyez dans l\'allégresse, car votre récompense est grande dans les cieux !',
      pl: 'Błogosławieni czystego serca, albowiem oni Boga oglądać będą. Cieszcie się i radujcie, albowiem wielka jest wasza nagroda w niebie.',
      de: 'Selig, die ein reines Herz haben; denn sie werden Gott schauen. Freut euch und jubelt: Euer Lohn im Himmel ist groß.',
      tl: 'Mapapalad ang mga may malinis na puso, sapagkat makikita nila ang Diyos. Magalak kayo at magsaya, sapagkat malaki ang inyong gantimpala sa langit.',
    },
  },
  // 11-02: Conmemoración de Todos los Fieles Difuntos (San Juan 6, 37-40)
  '11-02': {
    citation: 'Jn 6, 37-40',
    book: {
      es: 'Evangelio según San Juan',
      en: 'Gospel according to Saint John',
      pt: 'Evangelho segundo São João',
      it: 'Vangelo secondo San Giovanni',
      fr: 'Évangile selon saint Jean',
      pl: 'Ewangelia według św. Jana',
      de: 'Evangelium nach Johannes',
      tl: 'Ebanghelyo ayon kay San Juan',
    },
    verse: {
      es: 'Todo lo que el Padre me da vendrá a mí, y al que venga a mí no lo echaré fuera. Esta es la voluntad del que me ha enviado: que yo no pierda nada de lo que me ha dado, sino que lo resucite en el último día.',
      en: 'Everything that the Father gives me will come to me, and I will not reject anyone who comes to me. This is the will of the one who sent me, that I should not lose anything of what he gave me, but raise it on the last day.',
      pt: 'Todo aquele que o Pai me dá virá a mim, e o que vem a mim de maneira nenhuma o lançarei fora. Esta é a vontade daquele que me enviou: que eu não perca nenhum de todos os que me deu, mas o ressuscite no último dia.',
      it: 'Tutto ciò che il Padre mi dà, verrà a me: colui che viene a me, non lo caccerò fuori. E questa è la volontà di colui che mi ha mandato: che io non perda nulla di quanto egli mi ha dato, ma che lo risusciti nell\'ultimo giorno.',
      fr: 'Tous ceux que le Père me donne viendront à moi, et celui qui vient à moi, je ne vais pas le jeter dehors. Or, telle est la volonté de celui qui m\'a envoyé : que je ne perde aucun de ceux qu\'il m\'a donnés, mais que je les ressuscite au dernier jour.',
      pl: 'Wszystko, co Mi daje Ojciec, do Mnie przyjdzie, a tego, który do Mnie przychodzi, precz nie odrzucę. To jest bowiem wolą Tego, który Mnie posłał, abym nic nie stracił z tego wszystkiego, co Mi dał, ale żebym to wskrzesił w dniu ostatecznym.',
      de: 'Alles, was der Vater mir gibt, wird zu mir kommen, und wer zu mir kommt, den werde ich nicht abweisen. Denn das ist der Wille dessen, der mich gesandt hat: dass ich keinen von denen verliere, die er mir gegeben hat, sondern dass ich sie auferwecke am Letzten Tag.',
      tl: 'Lahat ng ibinibigay sa akin ng Ama ay lalapit sa akin, at ang lumalapit sa akin ay hinding-hindi ko itataboy. Ito ang kalooban ng nagsugo sa akin: na huwag kong maiwala ang anuman sa ibinigay niya sa akin, kundi muli ko itong buhayin sa huling araw.',
    },
  },
  // 11-03: San Martín de Porres (San Lucas 14, 12-14)
  '11-03': {
    citation: 'Lc 14, 12-14',
    book: {
      es: 'Evangelio según San Lucas',
      en: 'Gospel according to Saint Luke',
      pt: 'Evangelho segundo São Lucas',
      it: 'Vangelo secondo San Luca',
      fr: 'Évangile selon saint Luc',
      pl: 'Ewangelia według św. Łukasza',
      de: 'Evangelium nach Lukas',
      tl: 'Ebanghelyo ayon kay San Lucas',
    },
    verse: {
      es: 'Cuando des un banquete, invita a los pobres, a los lisiados, a los cojos y a los ciegos; y serás bienaventurado, porque ellos no tienen con qué recompensarte.',
      en: 'When you hold a banquet, invite the poor, the crippled, the lame, the blind; blessed indeed will you be because of their inability to repay you.',
      pt: 'Quando deres um banquete, convida os pobres, os aleijados, os coxos e os cegos; e serás bem-aventurado, porque eles não têm com que te recompensar.',
      it: 'Quando offri un banchetto, invita poveri, storpi, zoppi, ciechi; e sarai beato perché non hanno da ricambiarti.',
      fr: 'Quand tu donnes une réception, invite des pauvres, des estropiés, des boiteux, des aveugles ; et tu seras heureux, parce qu\'ils n\'ont rien à te donner en retour.',
      pl: 'Lecz kiedy urządzasz przyjęcie, zaproś ubogich, ułomnych, chromych i niewidomych. A będziesz szczęśliwy, ponieważ nie mają czym tobie się odwdzięczyć.',
      de: 'Wenn du ein Essen gibst, lade Arme, Krüppel, Lahme und Blinde ein! Du wirst selig sein, denn sie haben nichts, um es dir zu vergelten.',
      tl: 'Kapag naghanda ka ng piging, anyayahan mo ang mga dukha, mga lumpo, mga pilay, at mga bulag; at magiging mapalad ka, sapagkat wala silang maibabayad sa iyo.',
    },
  },
};

// Citas canónicas y versículos de reserva organizados por ciclo litúrgico / días de la semana
const FALLBACK_WEEKDAY_GOSPELS: DailyGospelVerse[] = [
  // Domingo (Mt 28, 20)
  {
    citation: 'Mt 28, 20',
    book: {
      es: 'Evangelio según San Mateo',
      en: 'Gospel according to Saint Matthew',
      pt: 'Evangelho segundo São Mateus',
      it: 'Vangelo secondo San Matteo',
      fr: 'Évangile selon saint Matthieu',
      pl: 'Ewangelia według św. Mateusza',
      de: 'Evangelium nach Matthäus',
      tl: 'Ebanghelyo ayon kay San Mateo',
    },
    verse: {
      es: 'Y sabed que yo estoy con vosotros todos los días, hasta el fin del mundo.',
      en: 'And behold, I am with you always, until the end of the age.',
      pt: 'E eis que eu estou convosco todos os dias, até a consumação dos séculos.',
      it: 'Ed ecco, io sono con voi tutti i giorni, fino alla fine del mondo.',
      fr: 'Et moi, je suis avec vous tous les jours jusqu\'à la fin du monde.',
      pl: 'A oto Ja jestem z wami przez wszystkie dni, aż do skończenia świata.',
      de: 'Und siehe, ich bin mit euch alle Tage bis zum Ende der Welt.',
      tl: 'At tandaan ninyo: ako ay kasama ninyo sa lahat ng mga araw, hanggang sa katapusan ng sanlibutan.',
    },
  },
  // Lunes (Jn 14, 6)
  {
    citation: 'Jn 14, 6',
    book: {
      es: 'Evangelio según San Juan',
      en: 'Gospel according to Saint John',
      pt: 'Evangelho segundo São João',
      it: 'Vangelo secondo San Giovanni',
      fr: 'Évangile selon saint Jean',
      pl: 'Ewangelia według św. Jana',
      de: 'Evangelium nach Johannes',
      tl: 'Ebanghelyo ayon kay San Juan',
    },
    verse: {
      es: 'Yo soy el camino, la verdad y la vida; nadie viene al Padre sino por mí.',
      en: 'I am the way and the truth and the life. No one comes to the Father except through me.',
      pt: 'Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai senão por mim.',
      it: 'Io sono la via, la verità e la vita. Nessuno viene al Padre se non per mezzo di me.',
      fr: 'Moi, je suis le Chemin, la Vérité et la Vie ; personne ne va vers le Père sans passer par moi.',
      pl: 'Ja jestem drogą i prawdą, i życiem. Nikt nie przychodzi do Ojca inaczej jak tylko przeze Mnie.',
      de: 'Ich bin der Weg und die Wahrheit und das Leben; niemand kommt zum Vater außer durch mich.',
      tl: 'Ako ang daan, ang katotohanan, at ang buhay; walang makararating sa Ama kundi sa pamamagitan ko.',
    },
  },
  // Martes (Jn 8, 12)
  {
    citation: 'Jn 8, 12',
    book: {
      es: 'Evangelio según San Juan',
      en: 'Gospel according to Saint John',
      pt: 'Evangelho segundo São João',
      it: 'Vangelo secondo San Giovanni',
      fr: 'Évangile selon saint Jean',
      pl: 'Ewangelia według św. Jana',
      de: 'Evangelium nach Johannes',
      tl: 'Ebanghelyo ayon kay San Juan',
    },
    verse: {
      es: 'Yo soy la luz del mundo; el que me sigue no andará en tinieblas, sino que tendrá la luz de la vida.',
      en: 'I am the light of the world. Whoever follows me will not walk in darkness, but will have the light of life.',
      pt: 'Eu sou a luz do mundo; quem me segue não andará em trevas, mas terá a luz da vida.',
      it: 'Io sono la luce del mondo; chi segue me, non camminerà nelle tenebre, ma avrà la luce della vita.',
      fr: 'Moi, je suis la lumière du monde. Celui qui me suit ne marchera pas dans les ténèbres, il aura la lumière de la vie.',
      pl: 'Ja jestem światłością świata. Kto idzie za Mną, nie będzie chodził w ciemności, lecz będzie miał światło życia.',
      de: 'Ich bin das Licht der Welt. Wer mir nachfolgt, wird nicht in der Finsternis umhergehen, sondern wird das Licht des Lebens haben.',
      tl: 'Ako ang ilaw ng sanlibutan; ang sumusunod sa akin ay hindi lalakad sa kadiliman, kundi magkakaroon ng ilaw ng buhay.',
    },
  },
  // Miércoles (Mt 11, 28)
  {
    citation: 'Mt 11, 28',
    book: {
      es: 'Evangelio según San Mateo',
      en: 'Gospel according to Saint Matthew',
      pt: 'Evangelho segundo São Mateo',
      it: 'Vangelo secondo San Matteo',
      fr: 'Évangile selon saint Matthieu',
      pl: 'Ewangelia według św. Mateusza',
      de: 'Evangelium nach Matthäus',
      tl: 'Ebanghelyo ayon kay San Mateo',
    },
    verse: {
      es: 'Venid a mí todos los que estáis fatigados y agobiados, y yo os aliviaré.',
      en: 'Come to me, all you who labor and are burdened, and I will give you rest.',
      pt: 'Vinde a mim todos vós que estais cansados e sobrecarregados, e eu vos darei descanso.',
      it: 'Venite a me, voi tutti che siete stanchi e oppressi, e io vi darò ristoro.',
      fr: 'Venez à moi, vous tous qui peinez sous le poids du fardeau, et moi, je vous procurerai le repos.',
      pl: 'Przyjdźcie do Mnie wszyscy, którzy utrudzeni i obciążeni jesteście, a Ja wam dam ukojenie.',
      de: 'Kommt alle zu mir, die ihr mühselig und beladen seid! Ich will euch erquicken.',
      tl: 'Lumapit kayo sa akin, kayong lahat na napapagal at nabibigatan, at kayo ay aking pagpapahingahin.',
    },
  },
  // Jueves (Jn 15, 5)
  {
    citation: 'Jn 15, 5',
    book: {
      es: 'Evangelio según San Juan',
      en: 'Gospel according to Saint John',
      pt: 'Evangelho segundo São João',
      it: 'Vangelo secondo San Giovanni',
      fr: 'Évangile selon saint Jean',
      pl: 'Ewangelia według św. Jana',
      de: 'Evangelium nach Johannes',
      tl: 'Ebanghelyo ayon kay San Juan',
    },
    verse: {
      es: 'Yo soy la vid, vosotros los sarmientos; el que permanece en mí y yo en él, ese da mucho fruto; porque separados de mí nada podéis hacer.',
      en: 'I am the vine, you are the branches. Whoever remains in me and I in him will bear much fruit, because without me you can do nothing.',
      pt: 'Eu sou a videira, vós as varas; quem está em mim, e eu nele, esse dá muito fruto; porque sem mim nada podeis fazer.',
      it: 'Io sono la vite, voi i tralci. Chi rimane in me, e io in lui, fa molto frutto, perché senza di me non potete far nulla.',
      fr: 'Moi, je suis la vigne, et vous, les sarments. Celui qui demeure en moi et en qui je demeure, celui-là porte beaucoup de fruit ; car, en dehors de moi, vous ne pouvez rien faire.',
      pl: 'Ja jestem krzewem winnym, wy - latoroślami. Kto trwa we Mnie, a Ja w nim, ten przynosi owoc obfity, ponieważ beze Mnie nic nie możecie uczynić.',
      de: 'Ich bin der Weinstock, ihr seid die Reben. Wer in mir bleibt und in wem ich bleibe, der bringt reiche Frucht; denn getrennt von mir könnt ihr nichts vollbringen.',
      tl: 'Ako ang puno ng ubas, kayo ang mga sanga. Ang nananatili sa akin at ako sa kanya ay nagbubunga ng marami; sapagkat kung hiwalay sa akin ay wala kayong magagawa.',
    },
  },
  // Viernes (Mt 16, 24)
  {
    citation: 'Mt 16, 24',
    book: {
      es: 'Evangelio según San Mateo',
      en: 'Gospel according to Saint Matthew',
      pt: 'Evangelho segundo São Mateus',
      it: 'Vangelo secondo San Matteo',
      fr: 'Évangile selon saint Matthieu',
      pl: 'Ewangelia według św. Mateusza',
      de: 'Evangelium nach Matthäus',
      tl: 'Ebanghelyo ayon kay San Mateo',
    },
    verse: {
      es: 'Si alguno quiere venir en pos de mí, niéguese a sí mismo, tome su cruz y sígame.',
      en: 'Whoever wishes to come after me must deny himself, take up his cross, and follow me.',
      pt: 'Se alguém quer vir após mim, negue-se a si mesmo, tome a sua cruz e siga-me.',
      it: 'Se qualcuno vuol venire dietro a me, rinneghi se stesso, prenda la sua croce e mi segua.',
      fr: 'Si quelqu\'un veut marcher à ma suite, qu\'il renonce à lui-même, qu\'il prenne sa croix et qu\'il me suive.',
      pl: 'Jeśli kto chce pójść za Mną, niech się zaprze samego siebie, niech weźmie krzyż swój i niech Mnie naśladuje.',
      de: 'Wenn einer hinter mir hergehen will, verleugne er sich selbst, nehme sein Kreuz auf sich und folge mir nach.',
      tl: 'Kung ang sinuman ay ibig sumunod sa akin, itakwil niya ang kanyang sarili, pasanin ang kanyang krus, at sumunod sa akin.',
    },
  },
  // Sábado (Lc 14, 11)
  {
    citation: 'Lc 14, 11',
    book: {
      es: 'Evangelio según San Lucas',
      en: 'Gospel according to Saint Luke',
      pt: 'Evangelho segundo São Lucas',
      it: 'Vangelo secondo San Luca',
      fr: 'Évangile selon saint Luc',
      pl: 'Ewangelia według św. Łukasza',
      de: 'Evangelium nach Lukas',
      tl: 'Ebanghelyo ayon kay San Lucas',
    },
    verse: {
      es: 'Porque todo el que se enaltece será humillado, y el que se humilla será enaltecido.',
      en: 'For everyone who exalts himself will be humbled, and he who humbles himself will be exalted.',
      pt: 'Porque todo o que se exalta será humilhado, e o que se humilha será exaltado.',
      it: 'Perché chiunque si esalta sarà umiliato, e chi si umilia sarà esaltato.',
      fr: 'Car tout homme qui s\'élève sera abaissé, mais celui qui s\'abaisse sera élevé.',
      pl: 'Każdy bowiem, kto się wywyższa, będzie poniżony, a kto się uniża, będzie wywyższony.',
      de: 'Denn wer sich selbst erhöht, wird erniedrigt werden, und wer sich selbst erniedrigt, wird erhöht werden.',
      tl: 'Sapagkat ang bawat nagtataas ng kanyang sarili ay ibababa, at ang nagpapakumbaba ay itataas.',
    },
  },
];

/**
 * Obtiene el versículo canónico del Evangelio del Día según la fecha del usuario
 * @param date Fecha local del usuario o string ISO / MM-DD
 * @param locale Uno de los 8 idiomas oficiales (fallback a 'es')
 */
export function getDailyGospel(date: Date | string = new Date(), locale: string = 'es'): {
  citation: string;
  book: string;
  verse: string;
} {
  let mmDd = '';
  let dayOfWeek = 0;

  if (typeof date === 'string') {
    if (date.length === 5 && date.includes('-')) {
      mmDd = date;
    } else {
      const parsed = new Date(date);
      if (!isNaN(parsed.getTime())) {
        const mm = String(parsed.getMonth() + 1).padStart(2, '0');
        const dd = String(parsed.getDate()).padStart(2, '0');
        mmDd = `${mm}-${dd}`;
        dayOfWeek = parsed.getDay();
      }
    }
  } else if (date instanceof Date && !isNaN(date.getTime())) {
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    mmDd = `${mm}-${dd}`;
    dayOfWeek = date.getDay();
  }

  const match = DAILY_GOSPELS_CALENDAR[mmDd] || FALLBACK_WEEKDAY_GOSPELS[dayOfWeek] || FALLBACK_WEEKDAY_GOSPELS[0];
  const langKey = match.verse[locale] ? locale : 'es';

  return {
    citation: match.citation,
    book: match.book[langKey] || match.book.es,
    verse: match.verse[langKey] || match.verse.es,
  };
}

