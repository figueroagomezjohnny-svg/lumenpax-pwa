// ============================================================================
// LUMENPAX — EVANGELIO DEL DÍA (LECCIONARIO OFICIAL DE LA IGLESIA CATÓLICA)
// Versículo oficial con cita canónica en los 15 idiomas de paridad
// ============================================================================

export interface DailyGospelVerse {
  citation: string;
  book: Record<string, string>;
  verse: Record<string, string>;
}

const GOSPEL_BOOKS = {
  matthew: {
    es: 'Evangelio según San Mateo',
    en: 'Gospel according to Saint Matthew',
    pt: 'Evangelho segundo São Mateus',
    it: 'Vangelo secondo San Matteo',
    fr: 'Évangile selon saint Matthieu',
    pl: 'Ewangelia według św. Mateusza',
    de: 'Evangelium nach Matthäus',
    tl: 'Ebanghelyo ayon kay San Mateo',
    ko: '마태오 복음서',
    vi: 'Phúc Âm theo thánh Mát-thêu',
    ml: 'വിശുദ്ധ മത്തായിയുടെ സുവിശേഷം',
    id: 'Injil menurut Santo Matius',
    sw: 'Injili kulingana na Mtakatifu Mathayo',
    hr: 'Evanđelje po Mateju',
    ht: 'Levanjil dapre Sen Matye',
    la: 'Evangelium secundum Matthaeum',
  },
  luke: {
    es: 'Evangelio según San Lucas',
    en: 'Gospel according to Saint Luke',
    pt: 'Evangelho segundo São Lucas',
    it: 'Vangelo secondo San Luca',
    fr: 'Évangile selon saint Luc',
    pl: 'Ewangelia według św. Łukasza',
    de: 'Evangelium nach Lukas',
    tl: 'Ebanghelyo ayon kay San Lucas',
    ko: '루카 복음서',
    vi: 'Phúc Âm theo thánh Lu-ca',
    ml: 'വിശുദ്ധ ലൂക്കോസിന്റെ സുവിശേഷം',
    id: 'Injil menurut Santo Lukas',
    sw: 'Injili kulingana na Mtakatifu Luka',
    hr: 'Evanđelje po Luki',
    ht: 'Levanjil dapre Sen Lik',
    la: 'Evangelium secundum Lucam',
  },
  john: {
    es: 'Evangelio según San Juan',
    en: 'Gospel according to Saint John',
    pt: 'Evangelho segundo São João',
    it: 'Vangelo secondo San Giovanni',
    fr: 'Évangile selon saint Jean',
    pl: 'Ewangelia według św. Jana',
    de: 'Evangelium nach Johannes',
    tl: 'Ebanghelyo ayon kay San Juan',
    ko: '요한 복음서',
    vi: 'Phúc Âm theo thánh Gio-an',
    ml: 'വിശുദ്ധ യോഹന്നാന്റെ സുവിശേഷം',
    id: 'Injil menurut Santo Yohanes',
    sw: 'Injili kulingana na Mtakatifu Yohana',
    hr: 'Evanđelje po Ivanu',
    ht: 'Levanjil dapre Sen Jan',
    la: 'Evangelium secundum Ioannem',
  },
};

// Repositorio de Versículos del Evangelio según el Leccionario Romano
// Incluye citas canónicas oficiales para fechas del año litúrgico
export const DAILY_GOSPELS_CALENDAR: Record<string, DailyGospelVerse> = {
  // 10-31: Sábado de la 30ª semana del Tiempo Ordinario (San Lucas 14, 1. 7-11)
  '10-31': {
    citation: 'Lc 14, 1. 7-11',
    book: GOSPEL_BOOKS.luke,
    verse: {
      es: 'Porque todo el que se enaltece será humillado, y el que se humilla será enaltecido.',
      en: 'For everyone who exalts himself will be humbled, and he who humbles himself will be exalted.',
      pt: 'Porque todo o que se exalta será humilhado, e o que se humilha será exaltado.',
      it: 'Perché chiunque si esalta sarà umiliato, e chi si umilia sarà esaltato.',
      fr: 'Car tout homme qui s\'élève sera abaissé, mais celui qui s\'abaisse sera élevé.',
      pl: 'Każdy bowiem, kto się wywyższa, będzie poniżony, a kto się uniża, będzie wywyższony.',
      de: 'Denn wer sich selbst erhöht, wird erniedrigt werden, und wer sich selbst erniedrigt, wird erhöht werden.',
      tl: 'Sapagkat ang bawat nagtataas ng kanyang sarili ay ibababa, at ang nagpapakumbaba ay itataas.',
      ko: '누구든지 자신을 높이는 이는 낮아지고 자신을 낮추는 이는 높아질 것이다.',
      vi: 'Vì phàm ai tôn mình lên sẽ bị hạ xuống, và ai hạ mình xuống sẽ được tôn lên.',
      ml: 'തന്നെത്താൻ ഉയർത്തുന്ന ഏവനും താഴ്ത്തപ്പെടും; തന്നെത്താൻ താഴ്ത്തുന്നവൻ ഉയർത്തപ്പെടും.',
      id: 'Sebab barangsiapa meninggikan diri, ia akan direndahkan dan barangsiapa merendahkan diri, ia akan ditinggikan.',
      sw: 'Kwa maana kila anayejikweza atashushwa, na anayejishusha atakwezwa.',
      hr: 'Jer svaki koji se uzvisuje, bit će ponižen, a koji se ponizuje, bit će uzvišen.',
      ht: 'Paske tout moun ki vle leve tèt yo, y\'a bese yo; men moun ki bese tèt yo, y\'a leve yo.',
      la: 'Quia omnis, qui se exaltat, humiliabitur; et, qui se humiliat, exaltabitur.',
    },
  },
  // 11-01: Solemnidad de Todos los Santos (San Mateo 5, 1-12a)
  '11-01': {
    citation: 'Mt 5, 1-12a',
    book: GOSPEL_BOOKS.matthew,
    verse: {
      es: 'Bienaventurados los limpios de corazón, porque ellos verán a Dios. Alegraos y regocijaos, porque vuestra recompensa será grande en los cielos.',
      en: 'Blessed are the clean of heart, for they shall see God. Rejoice and be glad, for your reward will be great in heaven.',
      pt: 'Bem-aventurados os puros de coração, porque verão a Deus. Alegrai-vos e exultai, porque é grande a vossa recompensa nos céus.',
      it: 'Beati i puri di cuore, perché vedranno Dio. Rallegratevi ed esultate, perché grande è la vostra ricompensa nei cieli.',
      fr: 'Heureux les cœurs purs, car ils verront Dieu ! Réjouissez-vous, soyez dans l\'allégresse, car votre récompense est grande dans les cieux !',
      pl: 'Błogosławieni czystego serca, albowiem oni Boga oglądać będą. Cieszcie się i radujcie, albowiem wielka jest wasza nagroda w niebie.',
      de: 'Selig, die ein reines Herz haben; denn sie werden Gott schauen. Freut euch und jubelt: Euer Lohn im Himmel ist groß.',
      tl: 'Mapapalad ang mga may malinis na puso, sapagkat makikita nila ang Diyos. Magalak kayo at magsaya, sapagkat malaki ang inyong gantimpala sa langit.',
      ko: '마음이 깨끗한 사람들은 행복하다, 그들은 하느님을 볼 것이다. 기뻐하고 즐거워하여라. 너희가 하늘에서 받을 상이 크다.',
      vi: 'Phúc thay ai có tâm hồn trong sạch, vì họ sẽ được nhìn ngắm Thiên Chúa. Hãy vui mừng hớn hở, vì phần thưởng của anh em trên trời thật lớn lao.',
      ml: 'ഹൃദയശുദ്ധിയുള്ളവർ ഭാഗ്യവാന്മാർ; അവർ ദൈവത്തെ കാണും. നിങ്ങൾ ആനന്ദിച്ച് ആഹ്ലാദിക്കുവിൻ; സ്വർഗ്ഗത്തിൽ നിങ്ങളുടെ പ്രതിഫലം വലുതായിരിക്കും.',
      id: 'Berbahagialah orang yang suci hatinya, karena mereka akan melihat Allah. Bersukacita dan bergembiralah, karena upahmu besar di surga.',
      sw: 'Heri wenye moyo safi, maana watamwona Mungu. Furahini na kushangilia, kwa kuwa tuzo yenu ni kubwa mbinguni.',
      hr: 'Blago onima čista srca, jer će Boga gledati! Radujte se i kličite, jer velika je plaća vaša na nebesima.',
      ht: 'Benediksyon pou moun ki gen kè yo pwòp, paske y\'a wè Bondye. Fè kè nou kontan, fè fèt, paske yon gwo rekonpans ap tann nou nan syèl la.',
      la: 'Beati mundo corde, quoniam ipsi Deum videbunt. Gaudete et exsultate, quoniam merces vestra copiosa est in caelis.',
    },
  },
  // 11-02: Conmemoración de Todos los Fieles Difuntos (San Juan 6, 37-40)
  '11-02': {
    citation: 'Jn 6, 37-40',
    book: GOSPEL_BOOKS.john,
    verse: {
      es: 'Todo lo que el Padre me da vendrá a mí, y al que venga a mí no lo echaré fuera. Esta es la voluntad del que me ha enviado: que yo no pierda nada de lo que me ha dado, sino que lo resucite en el último día.',
      en: 'Everything that the Father gives me will come to me, and I will not reject anyone who comes to me. This is the will of the one who sent me, that I should not lose anything of what he gave me, but raise it on the last day.',
      pt: 'Todo aquele que o Pai me dá virá a mim, e o que vem a mim de maneira nenhuma o lançarei fora. Esta é a vontade daquele que me enviou: que eu não perca nenhum de todos os que me deu, mas o ressuscite no último dia.',
      it: 'Tutto ciò che il Padre mi dà, verrà a me: colui che viene a me, non lo caccerò fuori. E questa è la volontà di colui che mi ha mandato: che io non perda nulla di quanto egli mi ha dato, ma che lo risusciti nell\'ultimo giorno.',
      fr: 'Tous ceux que le Père me donne viendront à moi, et celui qui vient à moi, je ne vais pas le jeter dehors. Or, telle est la volonté de celui qui m\'a envoyé : que je ne perde aucun de ceux qu\'il m\'a donnés, mais que je les ressuscite au dernier jour.',
      pl: 'Wszystko, co Mi daje Ojciec, do Mnie przyjdzie, a tego, który do Mnie przychodzi, precz nie odrzucę. To jest bowiem wolą Tego, który Mnie posłał, abym nic nie stracił z tego wszystkiego, co Mi dał, ale żebym to wskrzesił w dniu ostatecznym.',
      de: 'Alles, was der Vater mir gibt, wird zu mir kommen, und wer zu mir kommt, den werde ich nicht abweisen. Denn das ist der Wille dessen, der mich gesandt hat: dass ich keinen von denen verliere, die er mir gegeben hat, sondern dass ich sie auferwecke am Letzten Tag.',
      tl: 'Lahat ng ibinibigay sa akin ng Ama ay lalapit sa akin, at ang lumalapit sa akin ay hinding-hindi ko itataboy. Ito ang kalooban ng nagsugo sa akin: na huwag kong maiwala ang anuman sa ibinigay niya sa akin, kundi muli ko itong buhayin sa huling araw.',
      ko: '아버지께서 나에게 주시는 사람은 모두 나에게 올 것이고, 나에게 오는 사람을 나는 결코 내치지 않을 것이다. 나를 보내신 분의 뜻은, 그분께서 나에게 주신 사람을 하나도 잃지 않고 마지막 날에 다시 살리는 것이다.',
      vi: 'Tất cả những người Chúa Cha ban cho tôi đều sẽ đến với tôi, và ai đến với tôi, tôi sẽ không loại trừ. Ý muốn của Đấng đã sai tôi là tôi không để mất ai trong những kẻ Người đã ban cho tôi, nhưng sẽ cho họ sống lại vào ngày sau hết.',
      ml: 'പിതാവ് എനിക്ക് നൽകുന്നവരെല്ലാം എന്റെ അടുക്കൽ വരും; എന്റെ അടുക്കൽ വരുന്നവനെ ഞാൻ ഒരിക്കലും പുറന്തള്ളുകയില്ല. എന്നെ അയച്ചവന്റെ ഇഷ്ടം, അവൻ എനിക്ക് തന്നതിൽ ഒന്നും നഷ്ടപ്പെടാതെ അന്ത്യദിനത്തിൽ അതിനെ ഉയിർപ്പിക്കുക എന്നതാണ്.',
      id: 'Semua yang diberikan Bapa kepada-Ku akan datang kepada-Ku, dan barangsiapa datang kepada-Ku, tidak akan Kubuang. Sebab inilah kehendak Dia yang telah mengutus Aku, yaitu supaya dari semua yang telah diberikan-Nya kepada-Ku jangan ada yang hilang, tetapi supaya Kubangkitkan pada akhir zaman.',
      sw: 'Wote anipao Baba watakuja kwangu, wala yeyote ajaye kwangu sitamtupa kamwe. Na mapenzi yake aliyenituma ni kwamba nisimpoteze hata mmoja kati ya wale alionipa, bali nimfufue siku ya mwisho.',
      hr: 'Sve što mi daje Otac, doći će k meni, i onoga tko dođe k meni, neću izbaciti. A ovo je volja onoga koji me posla: da ne izgubim ništa od onoga što mi je dao, nego da to uskrisim u posljednji dan.',
      ht: 'Tout moun Papa a ban mwen, y\'ap vin jwenn mwen. Mwen p\'ap janm mete moun ki vin jwenn mwen yo deyò. Men volonte moun ki voye m\' lan: se pou m\' pa pèdi pèsonn nan moun li ban mwen yo, men se pou m\' resisite yo nan dènye jou a.',
      la: 'Omne, quod dat mihi Pater, ad me veniet; et eum, qui venit ad me, non eiciam foras. Haec est autem voluntas eius, qui misit me, ut omne, quod dedit mihi, non perdam ex eo, sed resuscitem illud in novissimo die.',
    },
  },
  // 11-03: San Martín de Porres (San Lucas 14, 12-14)
  '11-03': {
    citation: 'Lc 14, 12-14',
    book: GOSPEL_BOOKS.luke,
    verse: {
      es: 'Cuando des un banquete, invita a los pobres, a los lisiados, a los cojos y a los ciegos; y serás bienaventurado, porque ellos no tienen con qué recompensarte.',
      en: 'When you hold a banquet, invite the poor, the crippled, the lame, the blind; blessed indeed will you be because of their inability to repay you.',
      pt: 'Quando deres um banquete, convida os pobres, os aleijados, os coxos e os cegos; e serás bem-aventurado, porque eles não têm com que te recompensar.',
      it: 'Quando offri un banchetto, invita poveri, storpi, zoppi, ciechi; e sarai beato perché non hanno da ricambiarti.',
      fr: 'Quand tu donnes une réception, invite des pauvres, des estropiés, des boiteux, des aveugles ; et tu seras heureux, parce qu\'ils n\'ont rien à te donner en retour.',
      pl: 'Lecz kiedy urządzasz przyjęcie, zaproś ubogich, ułomnych, chromych i niewidomych. A będziesz szczęśliwy, ponieważ nie mają czym tobie się odwdzięczyć.',
      de: 'Wenn du ein Essen gibst, lade Arme, Krüppel, Lahme und Blinde ein! Du wirst selig sein, denn sie haben nichts, um es dir zu vergelten.',
      tl: 'Kapag naghanda ka ng piging, anyayahan mo ang mga dukha, mga lumpo, mga pilay, at mga bulag; at magiging mapalad ka, sapagkat wala silang maibabayad sa iyo.',
      ko: '잔치를 베풀 때에는 가난한 이들, 지체장애인들, 다리저는 이들, 눈먼 이들을 초대하여라. 그러면 행복할 것이다. 그들이 너에게 보답할 수 없기 때문이다.',
      vi: 'Khi đãi tiệc, hãy mời những người nghèo khó, tàn tật, què quặt, đui mù; và bạn sẽ có phúc, vì họ không có gì để đền đáp bạn.',
      ml: 'വിരുന്ന് ഒരുക്കുമ്പോൾ ദരിദ്രരെയും അംഗവൈകല്യമുള്ളവരെയും മുടന്തരെയും അന്ധരെയും ക്ഷണിക്കുക; അപ്പോൾ നീ ഭാഗ്യവാനായിരിക്കും, കാരണം നിനക്ക് പ്രതിഫലം നൽകാൻ അവരുടെ പക്കൽ ഒന്നുമില്ല.',
      id: 'Apabila engkau mengadakan perjamuan, undanglah orang-orang miskin, orang-orang cacat, orang-orang lumpuh dan orang-orang buta. Maka engkau akan berbahagia, karena mereka tidak mempunyai apa-apa untuk membalasnya kepadamu.',
      sw: 'Unapofanya karamu, waalike maskini, vilema, viwete, na vipofu; nawe utakuwa mwenye heri, kwa kuwa hawana cha kukulipa.',
      hr: 'Kada priređuješ gozbu, pozovi siromahe, sakate, hrome, slijepe. I blago tebi jer oni nemaju čime uzvratiti!',
      ht: 'Lè w\'ap fè yon fèt, envite pòv yo, enfim yo, bwete yo, avèg yo; konsa wa beni, paske yo p\'ap ka rann ou sa.',
      la: 'Cum facis convivium, voca pauperes, debiles, claudos, caecos; et beatus eris, quia non habent retribuere tibi.',
    },
  },
};

// Citas canónicas y versículos de reserva organizados por ciclo litúrgico / días de la semana
export const FALLBACK_WEEKDAY_GOSPELS: DailyGospelVerse[] = [
  // Domingo (Mt 28, 20)
  {
    citation: 'Mt 28, 20',
    book: GOSPEL_BOOKS.matthew,
    verse: {
      es: 'Y sabed que yo estoy con vosotros todos los días, hasta el fin del mundo.',
      en: 'And behold, I am with you always, until the end of the age.',
      pt: 'E eis que eu estou convosco todos os dias, até a consumação dos séculos.',
      it: 'Ed ecco, io sono con voi tutti i giorni, fino alla fine del mondo.',
      fr: 'Et moi, je suis avec vous tous les jours jusqu\'à la fin du monde.',
      pl: 'A oto Ja jestem z wami przez wszystkie dni, aż do skończenia świata.',
      de: 'Und siehe, ich bin mit euch alle Tage bis zum Ende der Welt.',
      tl: 'At tandaan ninyo: ako ay kasama ninyo sa lahat ng mga araw, hanggang sa katapusan ng sanlibutan.',
      ko: '보라, 내가 세상 끝 날까지 언제나 너희와 함께 있겠다.',
      vi: 'Và đây, Thầy ở cùng anh em mọi ngày cho đến tận thế.',
      ml: 'യുഗാന്തം വരെ എന്നും ഞാൻ നിങ്ങളോടുകൂടെ ഉണ്ടായിരിക്കും.',
      id: 'Dan ketahuilah, Aku menyertai kamu senantiasa sampai kepada akhir zaman.',
      sw: 'Na tazama, mimi nipo pamoja nanyi siku zote, hata mwisho wa nyakati.',
      hr: 'I evo, ja sam s vama u sve dane do svršetka svijeta.',
      ht: 'Epi sonje sa: mwen la avèk nou chak jou, jouk sa kaba.',
      la: 'Et ecce ego vobiscum sum omnibus diebus usque ad consummationem saeculi.',
    },
  },
  // Lunes (Jn 14, 6)
  {
    citation: 'Jn 14, 6',
    book: GOSPEL_BOOKS.john,
    verse: {
      es: 'Yo soy el camino, la verdad y la vida; nadie viene al Padre sino por mí.',
      en: 'I am the way and the truth and the life. No one comes to the Father except through me.',
      pt: 'Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai senão por mim.',
      it: 'Io sono la via, la verità e la vita. Nessuno viene al Padre se non per mezzo di me.',
      fr: 'Moi, je suis le Chemin, la Vérité et la Vie ; personne ne va vers le Père sans passer par moi.',
      pl: 'Ja jestem drogą i prawdą, i życiem. Nikt nie przychodzi do Ojca inaczej jak tylko przeze Mnie.',
      de: 'Ich bin der Weg und die Wahrheit und das Leben; niemand kommt zum Vater außer durch mich.',
      tl: 'Ako ang daan, ang katotohanan, at ang buhay; walang makararating sa Ama kundi sa pamamagitan ko.',
      ko: '나는 길이요 진리요 생명이다. 나를 통하지 않고서는 아무도 아버지께 갈 수 없다.',
      vi: 'Thầy là đường, là sự thật và là sự sống; không ai đến được với Chúa Cha mà không qua Thầy.',
      ml: 'ഞാനാണ് വഴിയും സത്യവും ജീവനും; എന്നിലൂടെയല്ലാതെ ആരും പിതാവിന്റെ അടുക്കലേക്ക് വരുന്നില്ല.',
      id: 'Akulah jalan dan kebenaran dan hidup. Tidak ada seorang pun yang datang kepada Bapa, kalau tidak melalui Aku.',
      sw: 'Mimi ndimi njia, na kweli, na uzima; mtu haji kwa Baba ila kwa njia ya mimi.',
      hr: 'Ja sam Put i Istina i Život: nitko ne dolazi Ocu osim po meni.',
      ht: 'Mwen se chemen an, verite a ak lavi a; pèsonn pa ka vin jwenn Papa a si li pa pase nan mwen.',
      la: 'Ego sum via et veritas et vita; nemo venit ad Patrem nisi per me.',
    },
  },
  // Martes (Jn 8, 12)
  {
    citation: 'Jn 8, 12',
    book: GOSPEL_BOOKS.john,
    verse: {
      es: 'Yo soy la luz del mundo; el que me sigue no andará en tinieblas, sino que tendrá la luz de la vida.',
      en: 'I am the light of the world. Whoever follows me will not walk in darkness, but will have the light of life.',
      pt: 'Eu sou a luz do mundo; quem me segue não andará em trevas, mas terá a luz da vida.',
      it: 'Io sono la luce del mondo; chi segue me, non camminerà nelle tenebre, ma avrà la luce della vita.',
      fr: 'Moi, je suis la lumière du monde. Celui qui me suit ne marchera pas dans les ténèbres, il aura la lumière de la vie.',
      pl: 'Ja jestem światłością świata. Kto idzie za Mną, nie będzie chodził w ciemności, lecz będzie miał światło życia.',
      de: 'Ich bin das Licht der Welt. Wer mir nachfolgt, wird nicht in der Finsternis umhergehen, sondern wird das Licht des Lebens haben.',
      tl: 'Ako ang ilaw ng sanlibutan; ang sumusunod sa akin ay hindi lalakad sa kadiliman, kundi magkakaroon ng ilaw ng buhay.',
      ko: '나는 세상의 빛이다. 나를 따르는 이는 어둠 속을 걷지 않고 생명의 빛을 얻을 것이다.',
      vi: 'Tôi là ánh sáng thế gian. Ai theo tôi sẽ không phải đi trong bóng tối, nhưng sẽ nhận được ánh sáng ban sự sống.',
      ml: 'ഞാൻ ലോകത്തിന്റെ വെളിച്ചമാണ്; എന്നെ അനുഗമിക്കുന്നവൻ ഇരുളിൽ നടക്കുകയില്ല, അവന് ജീവന്റെ വെളിച്ചം ഉണ്ടായിരിക്കും.',
      id: 'Akulah terang dunia; barangsiapa mengikut Aku, ia tidak akan berjalan dalam kegelapan, melainkan ia akan mempunyai terang hidup.',
      sw: 'Mimi ndimi nuru ya ulimwengu; yeye anifuataye hatakwenda gizani kamwe, bali atakuwa na nuru ya uzima.',
      hr: 'Ja sam svjetlost svijeta; tko ide za mnom, neće hoditi u tami, nego će imati svjetlost života.',
      ht: 'Mwen se limyè lemonn; moun ki swiv mwen p\'ap janm mache nan fènwa, men l\'a gen limyè ki bay lavi a.',
      la: 'Ego sum lux mundi; qui sequitur me, non ambulabit in tenebris, sed habebit lucem vitae.',
    },
  },
  // Miércoles (Mt 11, 28)
  {
    citation: 'Mt 11, 28',
    book: GOSPEL_BOOKS.matthew,
    verse: {
      es: 'Venid a mí todos los que estáis fatigados y agobiados, y yo os aliviaré.',
      en: 'Come to me, all you who labor and are burdened, and I will give you rest.',
      pt: 'Vinde a mim todos vós que estais cansados e sobrecarregados, e eu vos darei descanso.',
      it: 'Venite a me, voi tutti che siete stanchi e oppressi, e io vi darò ristoro.',
      fr: 'Venez à moi, vous tous qui peinez sous le poids du fardeau, et moi, je vous procurerai le repos.',
      pl: 'Przyjdźcie do Mnie wszyscy, którzy utrudzeni i obciążeni jesteście, a Ja wam dam ukojenie.',
      de: 'Kommt alle zu mir, die ihr mühselig und beladen seid! Ich will euch erquicken.',
      tl: 'Lumapit kayo sa akin, kayong lahat na napapagal at nabibigatan, at kayo ay aking pagpapahingahin.',
      ko: '고생하며 무거운 짐을 진 너희는 모두 나에게 오너라. 내가 너희에게 안식을 주겠다.',
      vi: 'Tất cả những ai đang vất vả mang gánh nặng nề, hãy đến cùng tôi, tôi sẽ cho nghỉ ngơi bồi dưỡng.',
      ml: 'ഭാരം ചുമക്കുന്നവരും അധ്വാനിക്കുന്നവരുമായ ഏവരും എന്റെ അടുക്കൽ വരുവിൻ; ഞാൻ നിങ്ങളെ ആശ്വസിപ്പിക്കാം.',
      id: 'Marilah kepada-Ku, semua yang letih lesu dan berbeban berat, Aku akan memberi kelegaan kepadamu.',
      sw: 'Njooni kwangu, ninyi nyote mnaosumbuka na kulemewa na mizigo, nami nitawapumzisha.',
      hr: 'Dođite k meni svi koji ste izmoreni i opterećeni i ja ću vas odmoriti.',
      ht: 'Vini jwenn mwen, nou tout ki bouke pote chay lou, m\'a ba nou repo.',
      la: 'Venite ad me, omnes qui laboratis et onerati estis, et ego reficiam vos.',
    },
  },
  // Jueves (Jn 15, 5)
  {
    citation: 'Jn 15, 5',
    book: GOSPEL_BOOKS.john,
    verse: {
      es: 'Yo soy la vid, vosotros los sarmientos; el que permanece en mí y yo en él, ese da mucho fruto; porque separados de mí nada podéis hacer.',
      en: 'I am the vine, you are the branches. Whoever remains in me and I in him will bear much fruit, because without me you can do nothing.',
      pt: 'Eu sou a videira, vós as varas; quem está em mim, e eu nele, esse dá muito fruto; porque sem mim nada podeis fazer.',
      it: 'Io sono la vite, voi i tralci. Chi rimane in me, e io in lui, fa molto frutto, perché senza di me non potete far nulla.',
      fr: 'Moi, je suis la vigne, et vous, les sarments. Celui qui demeure en moi et en qui je demeure, celui-là porte beaucoup de fruit ; car, en dehors de moi, vous ne pouvez rien faire.',
      pl: 'Ja jestem krzewem winnym, wy - latoroślami. Kto trwa we Mnie, a Ja w nim, ten przynosi owoc obfity, ponieważ beze Mnie nic nie możecie uczynić.',
      de: 'Ich bin der Weinstock, ihr seid die Reben. Wer in mir bleibt und in wem ich bleibe, der bringt reiche Frucht; denn getrennt von mir könnt ihr nichts vollbringen.',
      tl: 'Ako ang puno ng ubas, kayo ang mga sanga. Ang nananatili sa akin at ako sa kanya ay nagbubunga ng marami; sapagkat kung hiwalay sa akin ay wala kayong magagawa.',
      ko: '나는 포도나무요 너희는 가지다. 내 안에 머무르고 나도 그 안에 머무르는 사람은 많은 열매를 맺는다. 너희는 나 없이 아무것도 하지 못한다.',
      vi: 'Thầy là cây nho, anh em là cành. Ai ở lại trong Thầy và Thầy ở lại trong người ấy, thì người ấy sinh nhiều hoa trái, vì không có Thầy, anh em chẳng làm gì được.',
      ml: 'ഞാൻ മുന്തിരിച്ചെടിയും നിങ്ങൾ ശാഖകളുമാണ്; ആര് എന്നിലും ഞാൻ അവനിലും വസിക്കുന്നുവോ അവൻ സമൃദ്ധമായി ഫലം പുറപ്പെടുവിക്കും; എന്നെക്കൂടാതെ നിങ്ങൾക്ക് ഒന്നും ചെയ്യാൻ കഴിയില്ല.',
      id: 'Akulah pokok anggur dan kamulah ranting-rantingnya. Barangsiapa tinggal di dalam Aku dan Aku di dalam dia, ia berbuah banyak, sebab di luar Aku kamu tidak dapat berbuat apa-apa.',
      sw: 'Mimi ni mzabibu, nanyi ni matawi; akaaye ndani yangu nami ndani yake, huyo huzaa matunda mengi; maana pasipo mimi ninyi hamwezi kufanya neno lo lote.',
      hr: 'Ja sam trs, vi loze. Tko ostaje u meni i ja u njemu, taj donosi mnogo roda. Uistinu, bez mene ne možete učiniti ništa.',
      ht: 'Mwen se pye rezen an, nou se branch yo. Moun ki rete nan mwen, epi mwen nan li, se li k\'ap donnen anpil; paske san mwen, nou pa ka fè anyen.',
      la: 'Ego sum vitis, vos palmites. Qui manet in me, et ego in eo, hic fert fructum multum, quia sine me nihil potestis facere.',
    },
  },
  // Viernes (Mt 16, 24)
  {
    citation: 'Mt 16, 24',
    book: GOSPEL_BOOKS.matthew,
    verse: {
      es: 'Si alguno quiere venir en pos de mí, niéguese a sí mismo, tome su cruz y sígame.',
      en: 'Whoever wishes to come after me must deny himself, take up his cross, and follow me.',
      pt: 'Se alguém quer vir após mim, negue-se a si mesmo, tome a sua cruz e siga-me.',
      it: 'Se qualcuno vuol venire dietro a me, rinneghi se stesso, prenda la sua croce e mi segua.',
      fr: 'Si quelqu\'un veut marcher à ma suite, qu\'il renonce à lui-même, qu\'il prenne sa croix et qu\'il me suive.',
      pl: 'Jeśli kto chce pójść za Mną, niech się zaprze samego siebie, niech weźmie krzyż swój i niech Mnie naśladuje.',
      de: 'Wenn einer hinter mir hergehen will, verleugne er sich selbst, nehme sein Kreuz auf sich und folge mir nach.',
      tl: 'Kung ang sinuman ay ibig sumunod sa akin, itakwil niya ang kanyang sarili, pasanin ang kanyang krus, at sumunod sa akin.',
      ko: '누구든지 내 뒤를 따라오려면, 자신을 버리고 제 십자가를 지고 나를 따라야 한다.',
      vi: 'Ai muốn theo Thầy, phải từ bỏ chính mình, vác thập giá mình mà theo.',
      ml: 'ആരെങ്കിലും എന്നെ അനുഗമിക്കാൻ ആഗ്രഹിക്കുന്നെങ്കിൽ അവൻ തന്നെത്തന്നെ ഉപേക്ഷിച്ച് തന്റെ കുരിശുമെടുത്ത് എന്നെ അനുഗമിക്കട്ടെ.',
      id: 'Setiap orang yang mau mengikut Aku, ia harus menyangkal dirinya, memikul salibnya dan mengikut Aku.',
      sw: 'Mtu ye yote akitaka kunifuata, na ajikane mwenyewe, ajitwike msalaba wake, anifuate.',
      hr: 'Hoće li tko za mnom, neka se odrekne samoga sebe, neka uzme svoj križ i neka ide za mnom.',
      ht: 'Si yon moun vle vin disip mwen, se pou l\' bliye tèt li, se pou l\' chaje kwa l\' sou zepòl li, epi swiv mwen.',
      la: 'Si quis vult post me venire, abneget semetipsum et tollat crucem suam et sequatur me.',
    },
  },
  // Sábado (Lc 14, 11)
  {
    citation: 'Lc 14, 11',
    book: GOSPEL_BOOKS.luke,
    verse: {
      es: 'Porque todo el que se enaltece será humillado, y el que se humilla será enaltecido.',
      en: 'For everyone who exalts himself will be humbled, and he who humbles himself will be exalted.',
      pt: 'Porque todo o que se exalta será humilhado, e o que se humilha será exaltado.',
      it: 'Perché chiunque si esalta sarà umiliato, e chi si umilia sarà esaltato.',
      fr: 'Car tout homme qui s\'élève sera abaissé, mais celui qui s\'abaisse sera élevé.',
      pl: 'Każdy bowiem, kto się wywyższa, będzie poniżony, a kto się uniża, będzie wywyższony.',
      de: 'Denn wer sich selbst erhöht, wird erniedrigt werden, und wer sich selbst erniedrigt, wird erhöht werden.',
      tl: 'Sapagkat ang bawat nagtataas ng kanyang sarili ay ibababa, at ang nagpapakumbaba ay itataas.',
      ko: '누구든지 자신을 높이는 이는 낮아지고 자신을 낮추는 이는 높아질 것이다.',
      vi: 'Vì phàm ai tôn mình lên sẽ bị hạ xuống, và ai hạ mình xuống sẽ được tôn lên.',
      ml: 'തന്നെത്താൻ ഉയർത്തുന്ന ഏവനും താഴ്ത്തപ്പെടും; തന്നെത്താൻ താഴ്ത്തുന്നവൻ ഉയർത്തപ്പെടും.',
      id: 'Sebab barangsiapa meninggikan diri, ia akan direndahkan dan barangsiapa merendahkan diri, ia akan ditinggikan.',
      sw: 'Kwa maana kila anayejikweza atashushwa, na anayejishusha atakwezwa.',
      hr: 'Jer svaki koji se uzvisuje, bit će ponižen, a koji se ponizuje, bit će uzvišen.',
      ht: 'Paske tout moun ki vle leve tèt yo, y\'a bese yo; men moun ki bese tèt yo, y\'a leve yo.',
      la: 'Quia omnis, qui se exaltat, humiliabitur; et, qui se humiliat, exaltabitur.',
    },
  },
];

/**
 * Obtiene el versículo canónico del Evangelio del Día según la fecha del usuario
 * @param date Fecha local del usuario o string ISO / MM-DD
 * @param locale Uno de los 15 idiomas oficiales (fallback a 'es')
 */
export function getDailyGospel(date: Date | string = new Date(), locale: string = 'es'): {
  citation: string;
  book: string;
  verse: string;
} {
  let mmDd = '';
  let dayOfWeek = 0;

  if (typeof date === 'string') {
    const trimmed = date.trim();
    if (/^\d{2}-\d{2}$/.test(trimmed)) {
      mmDd = trimmed;
      dayOfWeek = new Date().getDay();
    } else {
      const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
      if (isoMatch) {
        const y = parseInt(isoMatch[1], 10);
        const m = parseInt(isoMatch[2], 10);
        const d = parseInt(isoMatch[3], 10);
        mmDd = `${isoMatch[2]}-${isoMatch[3]}`;
        dayOfWeek = new Date(y, m - 1, d, 12, 0, 0).getDay();
      } else {
        const parsed = new Date(trimmed);
        if (!isNaN(parsed.getTime())) {
          const mm = String(parsed.getMonth() + 1).padStart(2, '0');
          const dd = String(parsed.getDate()).padStart(2, '0');
          mmDd = `${mm}-${dd}`;
          dayOfWeek = parsed.getDay();
        }
      }
    }
  } else if (date instanceof Date && !isNaN(date.getTime())) {
    const useUtc = date.getUTCHours() === 12 && date.getUTCMinutes() === 0 && date.getUTCSeconds() === 0;
    const mm = String((useUtc ? date.getUTCMonth() : date.getMonth()) + 1).padStart(2, '0');
    const dd = String(useUtc ? date.getUTCDate() : date.getDate()).padStart(2, '0');
    mmDd = `${mm}-${dd}`;
    dayOfWeek = useUtc ? date.getUTCDay() : date.getDay();
  }

  const match = DAILY_GOSPELS_CALENDAR[mmDd] || FALLBACK_WEEKDAY_GOSPELS[dayOfWeek] || FALLBACK_WEEKDAY_GOSPELS[0];
  const normalizedLocale = locale.toLowerCase().split('-')[0];
  const langKey = match.verse[normalizedLocale] ? normalizedLocale : 'en';

  return {
    citation: match.citation,
    book: match.book[langKey] || match.book.en,
    verse: match.verse[langKey] || match.verse.en,
  };
}
