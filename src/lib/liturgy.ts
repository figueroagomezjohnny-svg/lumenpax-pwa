import { unstable_cache } from 'next/cache';

export type LiturgicalColor = 'green' | 'purple' | 'red' | 'white' | 'rose';

export interface LiturgicalColorData {
  key: LiturgicalColor;
  name: Record<string, string>;
  latinName: string;
  theologicalMeaning: Record<string, string>;
  spiritualAdvice: Record<string, string>;
  hex: string;
  rgbBase: string;
  haloRgba: string;
  haloClass: string;
  borderClass: string;
  textClass: string;
  bgClass: string;
}

export interface DailyLiturgy {
  date: string;
  formattedDate: string;
  weekdayName: string;
  season: string;
  seasonName: string;
  seasonWeek?: number;
  celebrationTitle: string;
  celebrationRank?: string;
  cycle?: string;
  color: LiturgicalColor;
  rawColor: string;
  hex: string;
  rgbBase: string;
  haloRgba: string;
  haloClass: string;
  borderClass: string;
  textClass: string;
  bgClass: string;
  colorName: Record<string, string>;
  latinColorName: string;
  theologicalMeaning: Record<string, string>;
  spiritualAdvice: Record<string, string>;
  optionalCelebrationTitle?: string;
}

export const LITURGICAL_COLORS: Record<LiturgicalColor, LiturgicalColorData> = {
  green: {
    key: 'green',
    latinName: 'Viridis',
    name: {
      es: 'Verde (Tiempo Ordinario)',
      en: 'Green (Ordinary Time)',
      pt: 'Verde (Tempo Comum)',
      it: 'Verde (Tempo Ordinario)',
      fr: 'Vert (Temps Ordinaire)',
      pl: 'Zielony (Okres Zwykły)',
      de: 'Grün (Zeit im Jahreskreis)',
      tl: 'Luntian (Karaniwang Panahon)',
      ko: '녹색 (연중 시기)',
      vi: 'Xanh lá (Mùa Thường Niên)',
      ml: 'പച്ച (ആണ്ടുവട്ടക്കാലം)',
      id: 'Hijau (Masa Biasa)',
      sw: 'Kijani (Kipindi cha Kawaida)',
      hr: 'Zelena (Vrijeme kroz godinu)',
      ht: 'Vèt (Tan Òdinè)',
      la: 'Viridis (Tempus per Annum)'
    },
    theologicalMeaning: {
      es: 'El verde es el color litúrgico de la esperanza, el crecimiento interior y la perseverancia en el seguimiento a Cristo. La Iglesia lo viste durante las semanas del Tiempo Ordinario, acompañando la fecundidad de la fe en la vida diaria.',
      en: 'Green is the liturgical color of hope, spiritual growth, and perseverance in following Christ. The Church wears it during Ordinary Time, nurturing faith in everyday life.',
      pt: 'O verde é a cor da esperança, do crescimento espiritual e da perseverança no seguimento de Cristo durante o Tempo Comum.',
      it: 'Il verde è il colore liturgico della speranza, della crescita interiore e della perseveranza nel seguire Cristo durante il Tempo Ordinario.',
      fr: 'Le vert est la couleur de l\'espérance, de la croissance spirituelle et de la fidélité quotidienne pendant le Temps Ordinaire.',
      pl: 'Zieleń jest kolorem nadziei, duchowego wzrostu i wytrwałości w naśladowaniu Chrystusa w Okresie Zwykłym.',
      de: 'Grün ist die liturgische Farbe der Hoffnung, des geistlichen Wachstums und der Ausdauer in der Nachfolge Christi während der Zeit im Jahreskreis.',
      tl: 'Ang luntian ay ang kulay liturhiko ng pag-asa, espirituwal na paglago, at katatagan sa pagsunod kay Kristo sa Karaniwang Panahon.',
      ko: '녹색은 연중 시기 동안 그리스도를 따르는 희망과 영적 성장, 그리고 인내를 상징하는 전례색입니다.',
      vi: 'Màu xanh lá là màu phụng vụ của niềm hy vọng, sự trưởng thành tâm linh và lòng kiên trì theo Chúa Kitô trong Mùa Thường Niên.',
      ml: 'ആണ്ടുവട്ടക്കാലത്ത് ക്രിസ്തുവിനെ അനുഗമിക്കുന്നതിലെ പ്രത്യാശയുടെയും ആത്മീയ വളർച്ചയുടെയും സ്ഥിരതയുടെയും ആരാധനാക്രമ നിറമാണ് പച്ച.',
      id: 'Hijau adalah warna liturgi harapan, pertumbuhan rohani, dan ketekunan dalam mengikuti Kristus selama Masa Biasa.',
      sw: 'Kijani ni rangi ya kiliturujia ya matumaini, ukuaji wa kiroho, na uvumilivu katika kumfuata Kristo wakati wa Kipindi cha Kawaida.',
      hr: 'Zelena je liturgijska boja nade, duhovnog rasta i ustrajnosti u nasljedovanju Krista tijekom Vremena kroz godinu.',
      ht: 'Vèt se koulè litijik espwa, kwasans espirityèl ak pèseverans nan swiv Kris la pandan Tan Òdinè a.',
      la: 'Color spei et vitae christianae in Tempore per Annum.'
    },
    spiritualAdvice: {
      es: 'Ofrece hoy tu jornada cotidiana con alegría y paciencia, dejando que la gracia de Dios santifique cada una de tus acciones.',
      en: 'Offer your daily routine with joy and patience, allowing God\'s grace to sanctify every small task.',
      pt: 'Ofereça o seu dia com alegria e paciência, permitindo que a graça de Deus santifique cada ação.',
      it: 'Offri la tua giornata quotidiana con gioia e pazienza, lasciando che la grazia santifichi ogni opera.',
      fr: 'Offrez votre journée avec joie et patience, laissant la grâce divine sanctifier chaque instant.',
      pl: 'Ofiaruj dzisiejszy dzień z radością i cierpliwością, uświęcając codzienne obowiązki.',
      de: 'Opfere deinen Alltag heute mit Freude und Geduld auf und lass Gottes Gnade jedes deiner Werke heiligen.',
      tl: 'Ialay ang iyong pang-araw-araw na gawain nang may kagalakan at tiyaga, upang pabanalin ng biyaya ng Diyos ang bawat kilos mo.',
      ko: '하느님의 은총이 모든 작은 일을 거룩하게 하도록 기쁨과 인내로 오늘의 일상을 봉헌하십시오.',
      vi: 'Hãy dâng ngày sống thường nhật của bạn với niềm vui và sự kiên nhẫn, để ân sủng Chúa thánh hóa từng việc làm nhỏ bé.',
      ml: 'നിങ്ങളുടെ ദൈനംദിന പ്രവൃത്തികളെ സന്തോഷത്തോടും ക്ഷമയോടും കൂടെ സമർപ്പിക്കുക, ദൈവകൃപ ഓരോ പ്രവൃത്തിയെയും വിശുദ്ധീകരിക്കട്ടെ.',
      id: 'Persembahkan rutinitas harian Anda dengan sukacita dan kesabaran, biarkan rahmat Tuhan menguduskan setiap tindakan Anda.',
      sw: 'Toa shughuli zako za kila siku kwa furaha na subira, ukiruhusu neema ya Mungu itakase kila tendo lako.',
      hr: 'Prikazuj svoju svakodnevicu s radošću i strpljivošću, dopuštajući Božjoj milosti da posveti svako tvoje djelo.',
      ht: 'Ofri jounen w jodi a ak kè kontan ak pasyans, kite gras Bondye sanktifye chak aksyon w yo.',
      la: 'Omnia opera tua Domino hodie humiliter offer.'
    },
    hex: '#1D5A3A',
    rgbBase: '29, 90, 58',
    haloRgba: 'rgba(29, 90, 58, 0.35)',
    haloClass: 'from-[#1D5A3A]/25 to-transparent',
    borderClass: 'border-[#1D5A3A]/40',
    textClass: 'text-[#1D5A3A] dark:text-[#34D399]',
    bgClass: 'bg-[#1D5A3A]'
  },
  purple: {
    key: 'purple',
    latinName: 'Violaceus',
    name: {
      es: 'Morado (Adviento y Cuaresma)',
      en: 'Purple (Advent & Lent)',
      pt: 'Roxo (Advento e Quaresma)',
      it: 'Viola (Avvento e Quaresima)',
      fr: 'Violet (Avent et Carême)',
      pl: 'Fioletowy (Adwent i Wielki Post)',
      de: 'Violett (Advent und Fastenzeit)',
      tl: 'Lila (Adbiyento at Kuwaresma)',
      ko: '자색 (대림절과 사순절)',
      vi: 'Tím (Mùa Vọng và Mùa Chay)',
      ml: 'വയലറ്റ് (ആഗമനകാലവും തപസ്സുകാലവും)',
      id: 'Ungu (Adven dan Prapaskah)',
      sw: 'Zambarau (Majilio na Kwaresima)',
      hr: 'Ljubičasta (Došašće i Korizma)',
      ht: 'Mòv (Avan ak Karèm)',
      la: 'Violaceus (Adventus et Quadragesima)'
    },
    theologicalMeaning: {
      es: 'El morado simboliza la penitencia, el recogimiento interior, la humildad y la conversión sincera. Se viste durante el Adviento (espera vigilante del Salvador) y la Cuaresma (camino de purificación hacia la Pascua).',
      en: 'Purple signifies penance, watchful waiting, humility, and heartfelt conversion. It marks the holy seasons of Advent and Lent.',
      pt: 'O roxo simboliza a penitência, o recolhimento, a humildade e a conversão do coração no Advento e na Quaresma.',
      it: 'Il viola simboleggia la penitenza, il raccoglimento, l\'umiltà e la conversione sincera in Avvento e Quaresima.',
      fr: 'Le violet symbolise la pénitence, le recueillement intérieur, l\'humilité et la conversion spirituelle en Avent et Carême.',
      pl: 'Fiolet symbolizuje pokutę, skupienie, pokorę i szczere nawrócenie w Adwencie i Wielkim Poście.',
      de: 'Violett symbolisiert Buße, innere Einkehr, Demut und aufrichtige Umkehr in den heiligen Zeiten des Advents und der Fastenzeit.',
      tl: 'Ang lila ay sumasagisag sa pagsisisi, panloob na pagninilay, kababaang-loob, at tapat na pagbabalik-loob sa panahon ng Adbiyento at Kuwaresma.',
      ko: '자색은 참회와 내적 성찰, 겸손과 진심 어린 회개를 상징하며 대림절과 사순절의 거룩한 시기를 나타냅니다.',
      vi: 'Màu tím tượng trưng cho sự thống hối, tĩnh tâm nội tâm, khiêm nhường và hoán cải chân thành trong Mùa Vọng và Mùa Chay.',
      ml: 'വയലറ്റ് നിറം അനുതാപം, ആന്തരിക ഏകാഗ്രത, എളിമ, ആത്മാർത്ഥമായ മാനസാന്തരം എന്നിവയെ സൂചിപ്പിക്കുന്നു. ആഗമനകാലത്തും തപസ്സുകാലത്തും ഇത് ധരിക്കുന്നു.',
      id: 'Ungu melambangkan pertobatan, keheningan batin, kerendahan hati, dan pembaruan hidup selama masa suci Adven dan Prapaskah.',
      sw: 'Zambarau inaashiria toba, utulivu wa ndani, unyenyekevu, na uongofu wa moyo wakati wa vipindi vitakatifu vya Majilio na Kwaresima.',
      hr: 'Ljubičasta simbolizira pokoru, unutarnju sabranost, poniznost i iskreno obraćenje u svetim vremenima Došašća i Korizme.',
      ht: 'Mòv senbolize penitans, rekèyman enteryè, imilite ak konvèsyon sensè pandan tan sakre Avan ak Karèm yo.',
      la: 'Color paenitentiae, humilitatis et conversionis cordis.'
    },
    spiritualAdvice: {
      es: 'Dedica hoy unos momentos de silencio y oración para abrir tu corazón a la infinita misericordia del Señor.',
      en: 'Spend a moment in quiet prayer and reflection, welcoming God\'s infinite mercy.',
      pt: 'Dedique momentos de silêncio e oração para acolher a misericórdia do Senhor.',
      it: 'Dedica oggi del tempo al silenzio e alla preghiera per accogliere la misericordia divina.',
      fr: 'Prenez un moment de silence et de prière pour accueillir la miséricorde du Seigneur.',
      pl: 'Poświęć dziś chwilę na cichą modlitwę i otwórz serce na Boże miłosierdzie.',
      de: 'Nimm dir heute einen Moment der Stille und des Gebets, um dein Herz für Gottes unendliche Barmherzigkeit zu öffnen.',
      tl: 'Maglaan ng ilang sandali sa katahimikan at panalangin upang buksan ang iyong puso sa walang-hanggang awa ng Panginoon.',
      ko: '오늘 잠시 침묵과 기도 안에서 주님의 무한하신 자비에 마음을 여십시오.',
      vi: 'Hãy dành những giây phút thinh lặng và cầu nguyện hôm nay để mở lòng đón nhận lòng thương xót vô biên của Chúa.',
      ml: 'കർത്താവിന്റെ അനന്തമായ കരുണയിലേക്ക് നിങ്ങളുടെ ഹൃദയം തുറക്കാൻ ഇന്ന് അല്പനേരം നിശബ്ദതയിലും പ്രാർത്ഥനയിലും ചെലവഴിക്കുക.',
      id: 'Luangkan waktu sejenak dalam keheningan dan doa hari ini untuk membuka hati Anda terhadap kerahiman Tuhan yang tak terbatas.',
      sw: 'Tumia muda mfupi katika ukimya na sala leo ili kufungua moyo wako kwa huruma isiyo na kikomo ya Bwana.',
      hr: 'Posveti danas nekoliko trenutaka tišini i molitvi kako bi otvorio svoje srce beskrajnom Božjem milosrđu.',
      ht: 'Pran yon ti moman silans ak lapriyè jodi a pou w ouvri kè w bay mizèrikòd san limit Seyè a.',
      la: 'In silentio et oratione cor tuum Domino aperi.'
    },
    hex: '#582A6E',
    rgbBase: '88, 42, 110',
    haloRgba: 'rgba(88, 42, 110, 0.35)',
    haloClass: 'from-[#582A6E]/25 to-transparent',
    borderClass: 'border-[#582A6E]/40',
    textClass: 'text-[#582A6E] dark:text-[#C084FC]',
    bgClass: 'bg-[#582A6E]'
  },
  red: {
    key: 'red',
    latinName: 'Ruber',
    name: {
      es: 'Rojo (Pasión, Pentecostés y Mártires)',
      en: 'Red (Passion, Pentecost & Martyrs)',
      pt: 'Vermelho (Paixão, Pentecostes e Mártires)',
      it: 'Rosso (Passione, Pentecoste e Martiri)',
      fr: 'Rouge (Passion, Pentecôte et Martyrs)',
      pl: 'Czerwony (Męka Pańska, Zesłanie Ducha Św. i Męczennicy)',
      de: 'Rot (Passion, Pfingsten und Märtyrer)',
      tl: 'Pula (Pasyon, Pentekostes at mga Martir)',
      ko: '적색 (수난, 성령 강림과 순교자)',
      vi: 'Đỏ (Cuộc Thương Khó, Lễ Hiện Xuống và Các Thánh Tử Đạo)',
      ml: 'ചുവപ്പ് (പീഡാനുഭവം, പെന്തക്കോസ്ത്, രക്തസാക്ഷികൾ)',
      id: 'Merah (Sengsara, Pentakosta & Para Martir)',
      sw: 'Nyekundu (Mateso, Pentekoste na Mashahidi)',
      hr: 'Crvena (Muka Gospodnja, Duhovi i Mučenici)',
      ht: 'Wouj (Pasyon, Lapannkòt ak Mati yo)',
      la: 'Ruber (Passio, Pentecoste et Martyres)'
    },
    theologicalMeaning: {
      es: 'El rojo evoca el fuego ardiente del Espíritu Santo, la Sangre redentora de Jesucristo en su Pasión y el supremo testimonio de los mártires que entregaron su vida por el Evangelio.',
      en: 'Red signifies the fire of the Holy Spirit, the sacrificial Blood of Christ in His Passion, and the courageous witness of holy martyrs.',
      pt: 'O vermelho evoca o fogo do Espírito Santo, o Sangue redentor de Cristo e o testemunho dos mártires.',
      it: 'Il rosso evoca il fuoco dello Spirito Santo, il Sangue redentore di Cristo e la testimonianza dei martiri.',
      fr: 'Le rouge évoque le feu de l\'Esprit Saint, le Sang rédempteur du Christ et le martyre des témoins de la foi.',
      pl: 'Czerwień symbolizuje ogień Ducha Świętego, krew Chrystusa i męczeńskie świadectwo wiary.',
      de: 'Rot erinnert an das Feuer des Heiligen Geistes, das erlösende Blut Christi in seiner Passion und das mutige Glaubenszeugnis der Märtyrer.',
      tl: 'Ang pula ay nagpapahiwatig ng apoy ng Espiritu Santo, ng mapanubos na Dugo ni Kristo sa Kanyang Pasyon, at ng matapang na patotoo ng mga martir.',
      ko: '적색은 성령의 타오르는 불꽃, 수난에서 흘리신 그리스도의 구원의 피, 그리고 복음을 위해 목숨을 바친 순교자들의 용감한 증언을 상징합니다.',
      vi: 'Màu đỏ gợi lên ngọn lửa của Chúa Thánh Thần, Máu cứu chuộc của Chúa Kitô trong Cuộc Thương Khó và chứng tá anh dũng của các thánh tử đạo.',
      ml: 'ചുവപ്പ് നിറം പരിശുദ്ധാത്മാവിന്റെ അഗ്നിയെയും, ക്രിസ്തുവിന്റെ രക്ഷാകരമായ രക്തത്തെയും, രക്തസാക്ഷികളുടെ ധീരമായ സാക്ഷ്യത്തെയും സൂചിപ്പിക്കുന്നു.',
      id: 'Merah melambangkan api Roh Kudus, Darah penebusan Kristus dalam Sengsara-Nya, dan kesaksian gagah berani para martir kudus.',
      sw: 'Nyekundu inaashiria moto wa Roho Mtakatifu, Damu ya ukombozi ya Kristo katika Mateso yake, na ushuhuda jasiri wa mashahidi watakatifu.',
      hr: 'Crvena boja doziva u pamet oganj Duha Svetoga, otkupiteljsku Krv Kristovu u Njegovoj Muci i hrabro svjedočanstvo svetih mučenika.',
      ht: 'Wouj raple dife Sentespri a, San Jezikri ki sove nou nan Pasyon l lan, ak temwayaj kouraj mati yo ki te bay lavi yo pou Levanjil la.',
      la: 'Color ignis Spiritus Sancti, Sanguinis Christi et testimonii martyrum.'
    },
    spiritualAdvice: {
      es: 'Pide hoy los dones del Espíritu Santo para dar testimonio valiente y lleno de caridad en tu familia y comunidad.',
      en: 'Ask the Holy Spirit for fortitude and charity to give joyful witness to your Catholic faith.',
      pt: 'Peça a força do Espírito Santo para testemunhar com coragem e amor a sua fé.',
      it: 'Chiedi allo Spirito Santo la grazia del coraggio e della carità per testimoniare la tua fede.',
      fr: 'Demandez à l\'Esprit Saint la force et la charité nécessaires pour témoigner de votre foi.',
      pl: 'Proś Ducha Świętego o męstwo i miłość w odważnym wyznawaniu wiary.',
      de: 'Bitte heute den Heiligen Geist um Starkmut und Liebe, um deinen Glauben mutig zu bezeugen.',
      tl: 'Hilingin sa Espiritu Santo ang katatagan at pag-ibig upang buong tapang na maipahayag ang iyong pananampalataya.',
      ko: '가정과 공동체 안에서 용기 있고 사랑 넘치는 신앙의 증인이 되도록 오늘 성령의 은사를 청하십시오.',
      vi: 'Hãy xin ơn Chúa Thánh Thần ban sức mạnh và lòng bác ái để làm chứng cho đức tin cách can đảm trong gia đình và cộng đoàn.',
      ml: 'നിങ്ങളുടെ കുടുംബത്തിലും സമൂഹത്തിലും ധീരതയോടും സ്നേഹത്തോടും കൂടെ വിശ്വാസത്തിന് സാക്ഷ്യം വഹിക്കാൻ പരിശുദ്ധാത്മാവിന്റെ ദാനങ്ങൾക്കായി പ്രാർത്ഥിക്കുക.',
      id: 'Mohonlah karunia Roh Kudus hari ini untuk memberikan kesaksian iman yang berani dan penuh kasih di tengah keluarga dan masyarakat.',
      sw: 'Mwombe Roho Mtakatifu ujasiri na upendo ili kutoa ushuhuda wa furaha wa imani yako Katoliki.',
      hr: 'Zamoli danas Duha Svetoga za snagu i ljubav kako bi hrabro svjedočio svoju vjeru u obitelji i zajednici.',
      ht: 'Mande Sentespri a fòs ak charite jodi a pou w ka bay yon temwayaj kouraj ak lanmou nan fanmi w ak nan kominote w.',
      la: 'Veni Sancte Spiritus, reple corda fidelium tuorum.'
    },
    hex: '#8B1E1E',
    rgbBase: '139, 30, 30',
    haloRgba: 'rgba(139, 30, 30, 0.35)',
    haloClass: 'from-[#8B1E1E]/25 to-transparent',
    borderClass: 'border-[#8B1E1E]/40',
    textClass: 'text-[#8B1E1E] dark:text-[#F87171]',
    bgClass: 'bg-[#8B1E1E]'
  },
  white: {
    key: 'white',
    latinName: 'Albus / Aureus',
    name: {
      es: 'Blanco / Oro (Pascua, Navidad y Solemnidades)',
      en: 'White / Gold (Easter, Christmas & Solemnities)',
      pt: 'Branco / Dourado (Páscoa, Natal e Solenidades)',
      it: 'Bianco / Oro (Pasqua, Natale e Solennità)',
      fr: 'Blanc / Or (Pâques, Noël et Solennités)',
      pl: 'Biały / Złoty (Wielkanoc, Boże Narodzenie i Uroczystości)',
      de: 'Weiß / Gold (Ostern, Weihnachten und Hochfeste)',
      tl: 'Puti / Ginto (Pasko ng Pagkabuhay, Pasko at mga Dakilang Kapistahan)',
      ko: '백색 / 금색 (부활절, 성탄절과 대축일)',
      vi: 'Trắng / Vàng (Phục Sinh, Giáng Sinh và Các Lễ Trọng)',
      ml: 'വെള്ള / സ്വർണ്ണനിറം (ഉയിർപ്പുതിരുനാൾ, ക്രിസ്മസ്, തിരുനാളുകൾ)',
      id: 'Putih / Emas (Paskah, Natal & Hari Raya)',
      sw: 'Nyeupe / Dhahabu (Pasaka, Krismasi na Sherehe)',
      hr: 'Bijela / Zlatna (Uskrs, Božić i Svetkovine)',
      ht: 'Blan / Lò (Pak, Nwèl ak Solanite yo)',
      la: 'Albus / Aureus (Pascha, Nativitas et Sollemnitates)'
    },
    theologicalMeaning: {
      es: 'El blanco y dorado simboliza la gloria de la Resurrección, la luz inmarcesible de Dios, la pureza virginal y el gozo de la victoria sobre el pecado. Se viste en Navidad, Pascua y fiestas de la Virgen María.',
      en: 'White and gold signifies the light of the Resurrection, celestial glory, virginal purity, and joyful triumph over sin. It is worn in Christmas, Easter, and Marian feasts.',
      pt: 'O branco e dourado simboliza a glória da Ressurreição, a pureza divina e a alegria da vitória sobre o pecado.',
      it: 'Il bianco e l\'oro simboleggiano la luce della Risurrezione, la purezza verginale e la vittoria di Cristo sulla morte.',
      fr: 'Le blanc et l\'or symbolisent la lumière de la Résurrection, la gloire divine et la pureté virginale.',
      pl: 'Biel i złoto to symbole chwały Zmartwychwstania, światłości Bożej, czystości i radości paschalnej.',
      de: 'Weiß und Gold symbolisieren das Licht der Auferstehung, die göttliche Herrlichkeit, die Reinheit und die österliche Freude über den Sieg Christi.',
      tl: 'Ang puti at ginto ay sumasagisag sa liwanag ng Muling Pagkabuhay, kaluwalhatian ng langit, kadalisayan, at tagumpay laban sa kasalanan.',
      ko: '백색과 금색은 부활의 빛과 천상의 영광, 동정적 순결, 그리고 죄에 대한 승리의 기쁨을 상징하며 성탄절과 부활절, 성모님 축일에 입습니다.',
      vi: 'Màu trắng và vàng tượng trưng cho ánh sáng Phục Sinh, vinh quang thiên quốc, sự thanh khiết trinh nguyên và niềm vui chiến thắng tội lỗi.',
      ml: 'വെള്ളയും സ്വർണ്ണനിറവും ഉത്ഥാനത്തിന്റെ പ്രകാശത്തെയും സ്വർഗ്ഗീയ മഹത്വത്തെയും കന്യാശുദ്ധിയെയും പാപത്തിന്മേലുള്ള വിജയത്തെയും സൂചിപ്പിക്കുന്നു.',
      id: 'Putih dan emas melambangkan cahaya Kebangkitan, kemuliaan surgawi, kemurnian, dan sukacita kemenangan atas dosa pada masa Natal, Paskah, dan pesta Maria.',
      sw: 'Nyeupe na dhahabu zinaashiria mwanga wa Ufufuko, utukufu wa mbinguni, usafi, na furaha ya ushindi dhidi ya dhambi.',
      hr: 'Bijela i zlatna simboliziraju svjetlost Uskrsnuća, nebesku slavu, djevičansku čistoću i radosnu pobjedu nad grijehom.',
      ht: 'Blan ak lò senbolize limyè Rezirèksyon an, glwa selès la, pite vijinal ak kè kontan viktwa sou peche a.',
      la: 'Color luminis Resurrectionis, gloriae caelestis et laetitiae paschalis.'
    },
    spiritualAdvice: {
      es: 'Renueva tu alegría y dale gracias al Señor por el don de la salvación y la maternal intercesión de la Virgen María.',
      en: 'Renew your joy and offer thanksgiving to the Lord for the gift of redemption and Our Lady\'s intercession.',
      pt: 'Renove a sua alegria pascal e dê graças a Deus pela redenção e pela intercessão de Nossa Senhora.',
      it: 'Rinnova la tua gioia e ringrazia il Signore per la salvezza e l\'intercessione di Maria Santissima.',
      fr: 'Rendez grâce au Seigneur pour le don du salut et la protection maternelle de la Sainte Vierge.',
      pl: 'Dziękuj Panu za dar zbawienia i macierzyńską opiekę Matki Bożej.',
      de: 'Erneuere deine Freude und danke dem Herrn für das Geschenk der Erlösung und die mütterliche Fürsprache Mariens.',
      tl: 'Panariwain ang iyong kagalakan at magpasalamat sa Panginoon sa kaloob na kaligtasan at sa pamamagitan ng Mahal na Birheng Maria.',
      ko: '구원의 선물과 성모 마리아의 모성적 전구에 감사드리며 기쁨을 새롭게 하십시오.',
      vi: 'Hãy đổi mới niềm vui và dâng lời tạ ơn Chúa vì hồng ân cứu độ cùng sự chuyển cầu từ mẫu của Đức Trinh Nữ Maria.',
      ml: 'രക്ഷയുടെ ദാനത്തിനും പരിശുദ്ധ കന്യാമറിയത്തിന്റെ മാതൃസഹായത്തിനും കർത്താവിന് നന്ദി പറഞ്ഞുകൊണ്ട് നിങ്ങളുടെ ആനന്ദം നവീകരിക്കുക.',
      id: 'Perbaruilah sukacita Anda dan panjatkan syukur kepada Tuhan atas anugerah keselamatan serta perantaraan keibuan Bunda Maria.',
      sw: 'Fanya upya furaha yako na umshukuru Bwana kwa zawadi ya ukombozi na maombezi ya kimama ya Bikira Maria.',
      hr: 'Obnovi svoju radost i zahvali Gospodinu na daru spasenja i majčinskom zagovoru Blažene Djevice Marije.',
      ht: 'Renouvle kè kontan w epi di Seyè a mèsi pou kado delivrans lan ak entèsesyon manman nou Vyèj Mari.',
      la: 'Gratias agamus Domino Deo nostro in sancta laetitia.'
    },
    hex: '#D4AF37',
    rgbBase: '212, 175, 55',
    haloRgba: 'rgba(212, 175, 55, 0.35)',
    haloClass: 'from-[#D4AF37]/25 to-transparent',
    borderClass: 'border-[#D4AF37]/40',
    textClass: 'text-[#78540B] dark:text-[#D4AF37]',
    bgClass: 'bg-[#D4AF37]'
  },
  rose: {
    key: 'rose',
    latinName: 'Rosaceus',
    name: {
      es: 'Rosa (Gaudete y Laetare)',
      en: 'Rose (Gaudete & Laetare)',
      pt: 'Rosa (Gaudete e Laetare)',
      it: 'Rosa (Gaudete e Laetare)',
      fr: 'Rose (Gaudete et Laetare)',
      pl: 'Różowy (Gaudete i Laetare)',
      de: 'Rosa (Gaudete und Laetare)',
      tl: 'Rosas (Gaudete at Laetare)',
      ko: '장미색 (가우데테와 레타레 주일)',
      vi: 'Hồng (Chúa Nhật Gaudete và Laetare)',
      ml: 'റോസ് (ഗൗദേത്തെ, ലെത്താരെ ഞായറുകൾ)',
      id: 'Merah Muda (Minggu Gaudete & Laetare)',
      sw: 'Waridi (Dominika za Gaudete na Laetare)',
      hr: 'Ružičasta (Gaudete i Laetare)',
      ht: 'Woz (Dimanch Gaudete ak Laetare)',
      la: 'Rosaceus (Gaudete et Laetare)'
    },
    theologicalMeaning: {
      es: 'El rosa expresa una alegría mitigada y un respiro de gozo en medio de la penitencia. Se viste exclusivamente en el III Domingo de Adviento (Gaudete) y el IV Domingo de Cuaresma (Laetare), anunciando que la fiesta está cerca.',
      en: 'Rose expresses joyful anticipation within penitential seasons, reserved for Gaudete Sunday (Advent III) and Laetare Sunday (Lent IV).',
      pt: 'O rosa expressa alegria antecipada em meio à penitência, nos domingos Gaudete e Laetare.',
      it: 'Il rosa esprime la gioia anticipata durante i tempi penitenziali, nelle domeniche Gaudete e Laetare.',
      fr: 'Le rose exprime la joie anticipée au cœur du temps pénitentiel (dimanches Gaudete et Laetare).',
      pl: 'Róż wyraża radosne wytchnienie w pokucie w niedziele Gaudete i Laetare.',
      de: 'Rosa drückt die Vorfreude inmitten der Bußzeiten am 3. Adventssonntag (Gaudete) und am 4. Fastensonntag (Laetare) aus.',
      tl: 'Ang rosas ay nagpapahayag ng masayang pag-asam sa gitna ng penitensya sa Linggo ng Gaudete at Linggo ng Laetare.',
      ko: '장미색은 참회 시기 중 기쁨의 기다림을 나타내며, 대림 제3주일(가우데테)과 사순 제4주일(레타레)에 입습니다.',
      vi: 'Màu hồng diễn tả niềm vui báo trước giữa mùa thống hối, dành riêng cho Chúa Nhật III Mùa Vọng (Gaudete) và Chúa Nhật IV Mùa Chay (Laetare).',
      ml: 'പശ്ചാത്താപ കാലയളവിലെ ആനന്ദകരമായ പ്രതീക്ഷയെ റോസ് നിറം സൂചിപ്പിക്കുന്നു; ആഗമനകാലത്തിലെ മൂന്നാം ഞായറാഴ്ചയും (Gaudete) തപസ്സുകാലത്തിലെ നാലാം ഞായറാഴ്ചയും (Laetare) ഇത് ധരിക്കുന്നു.',
      id: 'Merah muda mengungkapkan sukacita penantian di tengah masa pertobatan pada Minggu Adven III (Gaudete) dan Minggu Prapaskah IV (Laetare).',
      sw: 'Waridi inaonyesha furaha ya matarajio katikati ya vipindi vya toba, katika Dominika ya Gaudete na Dominika ya Laetare.',
      hr: 'Ružičasta izražava radosno iščekivanje usred pokorničkih vremena na nedjelju Gaudete i nedjelju Laetare.',
      ht: 'Woz eksprime kè kontan ak espwa nan mitan tan penitans lan, nan Dimanch Gaudete ak Dimanch Laetare.',
      la: 'Color laetitiae anticipatae in temporibus paenitentialibus.'
    },
    spiritualAdvice: {
      es: 'Alégrate en el Señor, pues la luz de su salvación está muy cerca de nosotros.',
      en: 'Rejoice in the Lord always, for the light of His salvation is drawing near.',
      pt: 'Alegre-se no Senhor, pois a salvação está próxima.',
      it: 'Rallegrati nel Signore, perché la salvezza è vicina.',
      fr: 'Réjouissez-vous dans le Seigneur, car son salut est proche.',
      pl: 'Raduj się w Panu, albowiem Zbawiciel jest blisko.',
      de: 'Freue dich im Herrn, denn das Licht seines Heils ist uns nahe.',
      tl: 'Magalak sa Panginoon, sapagkat malapit na ang liwanag ng Kanyang kaligtasan.',
      ko: '주님 안에서 항상 기뻐하십시오. 구원의 빛이 가까이 왔습니다.',
      vi: 'Hãy vui luôn trong Chúa, vì ánh sáng cứu độ của Người đã gần kề.',
      ml: 'കർത്താവിൽ എപ്പോഴും സന്തോഷിക്കുവിൻ, എന്തെന്നാൽ അവിടുത്തെ രക്ഷയുടെ പ്രകാശം അടുത്തിരിക്കുന്നു.',
      id: 'Bersukacitalah senantiasa dalam Tuhan, sebab terang keselamatan-Nya sudah dekat.',
      sw: 'Furahini katika Bwana siku zote, kwa maana mwanga wa wokovu wake umekaribia.',
      hr: 'Radujte se u Gospodinu uvijek, jer je blizu svjetlost Njegova spasenja.',
      ht: 'Fè kè nou kontan nan Seyè a toujou, paske limyè delivrans li a byen pre nou.',
      la: 'Gaudete in Domino semper: iterum dico, gaudete.'
    },
    hex: '#9E4770',
    rgbBase: '158, 71, 112',
    haloRgba: 'rgba(158, 71, 112, 0.35)',
    haloClass: 'from-[#9E4770]/25 to-transparent',
    borderClass: 'border-[#9E4770]/40',
    textClass: 'text-[#9E4770] dark:text-[#F472B6]',
    bgClass: 'bg-[#9E4770]'
  }
};

const SEASONS_MAP: Record<string, Record<string, string>> = {
  ordinary: {
    es: 'Tiempo Ordinario',
    en: 'Ordinary Time',
    pt: 'Tempo Comum',
    it: 'Tempo Ordinario',
    fr: 'Temps Ordinaire',
    pl: 'Okres Zwykły',
    de: 'Zeit im Jahreskreis',
    tl: 'Karaniwang Panahon',
    ko: '연중 시기',
    vi: 'Mùa Thường Niên',
    ml: 'ആണ്ടുവട്ടക്കാലം',
    id: 'Masa Biasa',
    sw: 'Kipindi cha Kawaida',
    hr: 'Vrijeme kroz godinu',
    ht: 'Tan Òdinè',
    la: 'Tempus per Annum'
  },
  advent: {
    es: 'Adviento',
    en: 'Advent',
    pt: 'Advento',
    it: 'Avvento',
    fr: 'Avent',
    pl: 'Adwent',
    de: 'Advent',
    tl: 'Adbiyento',
    ko: '대림 시기',
    vi: 'Mùa Vọng',
    ml: 'ആഗമനകാലം',
    id: 'Masa Adven',
    sw: 'Kipindi cha Majilio',
    hr: 'Došašće',
    ht: 'Tan Avan',
    la: 'Tempus Adventus'
  },
  christmas: {
    es: 'Tiempo de Navidad',
    en: 'Christmas Season',
    pt: 'Tempo do Natal',
    it: 'Tempo di Natale',
    fr: 'Temps de Noël',
    pl: 'Okres Narodzenia Pańskiego',
    de: 'Weihnachtszeit',
    tl: 'Panahon ng Pasko',
    ko: '성탄 시기',
    vi: 'Mùa Giáng Sinh',
    ml: 'ക്രിസ്മസ് കാലം',
    id: 'Masa Natal',
    sw: 'Kipindi cha Krismasi',
    hr: 'Božićno vrijeme',
    ht: 'Tan Nwèl',
    la: 'Tempus Nativitatis'
  },
  lent: {
    es: 'Cuaresma',
    en: 'Lent',
    pt: 'Quaresma',
    it: 'Quaresima',
    fr: 'Carême',
    pl: 'Wielki Post',
    de: 'Fastenzeit',
    tl: 'Kuwaresma',
    ko: '사순 시기',
    vi: 'Mùa Chay',
    ml: 'തപസ്സുകാലം',
    id: 'Masa Prapaskah',
    sw: 'Kipindi cha Kwaresima',
    hr: 'Korizma',
    ht: 'Tan Karèm',
    la: 'Tempus Quadragesimae'
  },
  easter: {
    es: 'Tiempo Pascual',
    en: 'Easter Season',
    pt: 'Tempo Pascal',
    it: 'Tempo di Pasqua',
    fr: 'Temps Pascal',
    pl: 'Okres Wielkanocny',
    de: 'Osterzeit',
    tl: 'Panahon ng Pasko ng Pagkabuhay',
    ko: '부활 시기',
    vi: 'Mùa Phục Sinh',
    ml: 'പെസഹാക്കാലം',
    id: 'Masa Paskah',
    sw: 'Kipindi cha Pasaka',
    hr: 'Vazmeno vrijeme',
    ht: 'Tan Pak',
    la: 'Tempus Paschale'
  }
};

const RANK_NAMES: Record<string, Record<string, string>> = {
  sunday: {
    es: 'Domingo',
    en: 'Sunday',
    pt: 'Domingo',
    it: 'Domenica',
    fr: 'Dimanche',
    pl: 'Niedziela',
    de: 'Sonntag',
    tl: 'Linggo',
    ko: '주일',
    vi: 'Chúa Nhật',
    ml: 'ഞായറാഴ്ച',
    id: 'Hari Minggu',
    sw: 'Dominika',
    hr: 'Nedjelja',
    ht: 'Dimanch',
    la: 'Dominica'
  },
  solemnity: {
    es: 'Solemnidad',
    en: 'Solemnity',
    pt: 'Solenidade',
    it: 'Solennità',
    fr: 'Solennité',
    pl: 'Uroczystość',
    de: 'Hochfest',
    tl: 'Dakilang Kapistahan',
    ko: '대축일',
    vi: 'Lễ Trọng',
    ml: 'തിരുനാൾ (സോളംനിറ്റി)',
    id: 'Hari Raya',
    sw: 'Sherehe',
    hr: 'Svetkovina',
    ht: 'Solanite',
    la: 'Sollemnitas'
  },
  feast: {
    es: 'Fiesta',
    en: 'Feast',
    pt: 'Festa',
    it: 'Festa',
    fr: 'Fête',
    pl: 'Święto',
    de: 'Fest',
    tl: 'Kapistahan',
    ko: '축일',
    vi: 'Lễ Kính',
    ml: 'തിരുനാൾ',
    id: 'Pesta',
    sw: 'Sikukuu',
    hr: 'Blagdan',
    ht: 'Fèt',
    la: 'Festum'
  },
  memorial: {
    es: 'Memoria Obligatoria',
    en: 'Memorial',
    pt: 'Memória Obrigatória',
    it: 'Memoria Obbligatoria',
    fr: 'Mémoire Obligatoire',
    pl: 'Wspomnienie Obowiązkowe',
    de: 'Gebotener Gedenktag',
    tl: 'Paggunita',
    ko: '의무 기념일',
    vi: 'Lễ Nhớ',
    ml: 'ഓർമ്മത്തിരുനാൾ',
    id: 'Peringatan Wajib',
    sw: 'Kumbukumbu ya Lazima',
    hr: 'Spomendan',
    ht: 'Memwa Obligatwa',
    la: 'Memoria'
  },
  optional_memorial: {
    es: 'Memoria Libre',
    en: 'Optional Memorial',
    pt: 'Memória Facultativa',
    it: 'Memoria Facoltativa',
    fr: 'Mémoire Facultative',
    pl: 'Wspomnienie Dowolne',
    de: 'Nichtgebotener Gedenktag',
    tl: 'Malayang Paggunita',
    ko: '자유 기념일',
    vi: 'Lễ Nhớ Tự Do',
    ml: 'ഐച്ഛിക ഓർമ്മത്തിരുനാൾ',
    id: 'Peringatan Fakultatif',
    sw: 'Kumbukumbu ya Hiari',
    hr: 'Neobvezni spomendan',
    ht: 'Memwa Lib',
    la: 'Memoria ad libitum'
  },
  weekday: {
    es: 'Feria',
    en: 'Weekday',
    pt: 'Féria',
    it: 'Feriale',
    fr: 'Férie',
    pl: 'Dzień powszedni',
    de: 'Wochentag',
    tl: 'Karaniwang Araw',
    ko: '평일',
    vi: 'Ngày Thường',
    ml: 'സാധാരണ ദിനം',
    id: 'Hari Biasa',
    sw: 'Siku ya Juma',
    hr: 'Svagdan',
    ht: 'Jou lasemèn',
    la: 'Feria'
  },
  commemoration: {
    es: 'Conmemoración',
    en: 'Commemoration',
    pt: 'Comemoração',
    it: 'Commemorazione',
    fr: 'Commémoration',
    pl: 'Wspomnienie',
    de: 'Gedenktag',
    tl: 'Pag-alaala',
    ko: '기념',
    vi: 'Kỷ Niệm',
    ml: 'അനുസ്മരണം',
    id: 'Peringatan',
    sw: 'Ukumbusho',
    hr: 'Spomen',
    ht: 'Komemorasyon',
    la: 'Commemoratio'
  },
  triduum: {
    es: 'Triduo Pascual',
    en: 'Easter Triduum',
    pt: 'Tríduo Pascal',
    it: 'Triduo Pasquale',
    fr: 'Triduum Pascal',
    pl: 'Triduum Paschalne',
    de: 'Österliches Triduum',
    tl: 'Triduo Paskwal',
    ko: '파스카 성삼일',
    vi: 'Tam Nhật Vượt Qua',
    ml: 'പെസഹാ ത്രിദിനം',
    id: 'Trihari Suci Paskah',
    sw: 'Sherehe ya Siku Tatu za Pasaka',
    hr: 'Vazmeno trodnevlje',
    ht: 'Triduum Pak',
    la: 'Triduum Paschale'
  }
};

export function hexToRgba(hex: string, opacity: number): string {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function normalizeLiturgyColor(raw?: string): LiturgicalColor {
  if (!raw) return 'green';
  const c = raw.toLowerCase().trim();
  if (c.includes('violet') || c.includes('purple') || c.includes('morado') || c.includes('roxo') || c.includes('viola') || c.includes('fiolet')) return 'purple';
  if (c.includes('red') || c.includes('rojo') || c.includes('vermelho') || c.includes('rosso') || c.includes('rouge') || c.includes('czerwon')) return 'red';
  if (c.includes('white') || c.includes('gold') || c.includes('blanco') || c.includes('dorado') || c.includes('branco') || c.includes('bianco') || c.includes('blanc') || c.includes('biały')) return 'white';
  if (c.includes('rose') || c.includes('pink') || c.includes('rosa') || c.includes('róż')) return 'rose';
  return 'green';
}

const MONTHS_MANUAL: Record<'ht' | 'la', readonly string[]> = {
  ht: ['janvye', 'fevriye', 'mas', 'avril', 'me', 'jen', 'jiyè', 'out', 'septanm', 'oktòb', 'novanm', 'desanm'],
  la: ['Ianuarii', 'Februarii', 'Martii', 'Aprilis', 'Maii', 'Iunii', 'Iulii', 'Augusti', 'Septembris', 'Octobris', 'Novembris', 'Decembris'],
};

const WEEKDAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;

function getDatePartsForZone(date: Date, timeZone?: string): { year: number; monthIdx: number; day: number; weekdayIdx: number } {
  if (timeZone === 'UTC') {
    return {
      year: date.getUTCFullYear(),
      monthIdx: date.getUTCMonth(),
      day: date.getUTCDate(),
      weekdayIdx: date.getUTCDay(),
    };
  }
  return {
    year: date.getFullYear(),
    monthIdx: date.getMonth(),
    day: date.getDate(),
    weekdayIdx: date.getDay(),
  };
}

function formatLiturgicalWeekday(date: Date, locale: string, timeZone?: string): string {
  if (locale === 'ht' || locale === 'la') {
    const { weekdayIdx } = getDatePartsForZone(date, timeZone);
    const key = WEEKDAY_KEYS[weekdayIdx] || 'sunday';
    return LITURGICAL_WEEKDAYS[key]?.[locale] || LITURGICAL_WEEKDAYS[key].en;
  }
  const intlLocale = locale === 'tl' ? 'fil' : (locale || 'en');
  try {
    return new Intl.DateTimeFormat(intlLocale, {
      weekday: 'long',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    const { weekdayIdx } = getDatePartsForZone(date, timeZone);
    const key = WEEKDAY_KEYS[weekdayIdx] || 'sunday';
    return LITURGICAL_WEEKDAYS[key]?.[locale] || LITURGICAL_WEEKDAYS[key].en;
  }
}

function formatLiturgicalDate(date: Date, locale: string, timeZone?: string): string {
  if (locale === 'ht' || locale === 'la') {
    const { year, monthIdx, day, weekdayIdx } = getDatePartsForZone(date, timeZone);
    const weekday = LITURGICAL_WEEKDAYS[WEEKDAY_KEYS[weekdayIdx]]?.[locale] || LITURGICAL_WEEKDAYS[WEEKDAY_KEYS[weekdayIdx]].en;
    const monthName = MONTHS_MANUAL[locale][monthIdx] || '';
    const formatted = locale === 'la'
      ? `${weekday}, ${day} ${monthName} ${year}`
      : `${weekday} ${day} ${monthName} ${year}`;
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }
  const intlLocale = locale === 'tl' ? 'fil' : (locale || 'en');
  try {
    const formatted = new Intl.DateTimeFormat(intlLocale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function getLiturgicalCycle(date: Date, locale: string = 'es', useUtc: boolean = false): string {
  const year = useUtc ? date.getUTCFullYear() : date.getFullYear();
  const month = (useUtc ? date.getUTCMonth() : date.getMonth()) + 1;
  const day = useUtc ? date.getUTCDate() : date.getDate();
  
  // Nuevo ciclo en Adviento (finales de noviembre)
  let liturgicalYear = year;
  if (month === 12 || (month === 11 && day >= 27)) {
    liturgicalYear = year + 1;
  }
  
  const cycles = ['B', 'C', 'A']; // 2024=B, 2025=C, 2026=A
  const cycleLetter = cycles[liturgicalYear % 3];
  const isEven = liturgicalYear % 2 === 0;

  switch (locale) {
    case 'en':
      return `Cycle ${cycleLetter} • Year ${isEven ? 'II (Even)' : 'I (Odd)'}`;
    case 'pt':
      return `Ciclo ${cycleLetter} • Ano ${isEven ? 'II (Par)' : 'I (Ímpar)'}`;
    case 'it':
      return `Ciclo ${cycleLetter} • Anno ${isEven ? 'II (Pari)' : 'I (Dispari)'}`;
    case 'fr':
      return `Cycle ${cycleLetter} • Année ${isEven ? 'II (Paire)' : 'I (Impaire)'}`;
    case 'pl':
      return `Cykl ${cycleLetter} • Rok ${isEven ? 'II (Parzysty)' : 'I (Nieparzysty)'}`;
    case 'de':
      return `Lesejahr ${cycleLetter} • Jahr ${isEven ? 'II (Gerade)' : 'I (Ungerade)'}`;
    case 'tl':
      return `Siklo ${cycleLetter} • Taon ${isEven ? 'II (Pares)' : 'I (Guni)'}`;
    case 'ko':
      return `${cycleLetter}해 • ${isEven ? '짝수 해 (제2독서해)' : '홀수 해 (제1독서해)'}`;
    case 'vi':
      return `Năm ${cycleLetter} • Năm ${isEven ? 'II (Chẵn)' : 'I (Lẻ)'}`;
    case 'ml':
      return `ചക്രം ${cycleLetter} • വർഷം ${isEven ? 'II (ഇരട്ട)' : 'I (ഒറ്റ)'}`;
    case 'id':
      return `Tahun ${cycleLetter} • Tahun ${isEven ? 'II (Genap)' : 'I (Ganjil)'}`;
    case 'sw':
      return `Mzunguko ${cycleLetter} • Mwaka ${isEven ? 'II (Shufwa)' : 'I (Witiri)'}`;
    case 'hr':
      return `Ciklus ${cycleLetter} • Godina ${isEven ? 'II (Parna)' : 'I (Neparna)'}`;
    case 'ht':
      return `Sik ${cycleLetter} • Ane ${isEven ? 'II (Pè)' : 'I (Enpè)'}`;
    case 'la':
      return `Cyclus ${cycleLetter} • Annus ${isEven ? 'II' : 'I'}`;
    default:
      return `Ciclo ${cycleLetter} • Año ${isEven ? 'II (Par)' : 'I (Impar)'}`;
  }
}

export function translateRank(rawRank: string | undefined, locale: string): string {
  if (!rawRank) return '';
  const key = rawRank.toLowerCase().replace(/\s+/g, '_');
  let mappedKey = key;
  if (key === 'ferial' || key === 'feria' || key === 'weekday') {
    mappedKey = 'weekday';
  } else if (key.includes('triduum')) {
    mappedKey = 'triduum';
  } else if (key.includes('primary_liturgical') || key.includes('primary')) {
    mappedKey = 'solemnity';
  } else if (key.includes('optional')) {
    mappedKey = 'optional_memorial';
  } else if (key.includes('memorial')) {
    mappedKey = 'memorial';
  } else if (key.includes('sunday')) {
    mappedKey = 'sunday';
  } else if (key.includes('feast')) {
    mappedKey = 'feast';
  } else if (key.includes('solemnity')) {
    mappedKey = 'solemnity';
  } else if (key.includes('commemoration')) {
    mappedKey = 'commemoration';
  }

  const match = RANK_NAMES[mappedKey];
  if (match) {
    return match[locale] || match.en || rawRank;
  }
  return rawRank;
}

const LITURGICAL_WEEKDAYS: Record<string, Record<string, string>> = {
  sunday: { es: 'Domingo', en: 'Sunday', pt: 'Domingo', it: 'Domenica', fr: 'Dimanche', pl: 'Niedziela', de: 'Sonntag', tl: 'Linggo', ko: '주일', vi: 'Chúa Nhật', ml: 'ഞായറാഴ്ച', id: 'Minggu', sw: 'Jumapili', hr: 'Nedjelja', ht: 'Dimanch', la: 'Dominica' },
  monday: { es: 'Lunes', en: 'Monday', pt: 'Segunda-feira', it: 'Lunedì', fr: 'Lundi', pl: 'Poniedziałek', de: 'Montag', tl: 'Lunes', ko: '월요일', vi: 'Thứ Hai', ml: 'തിങ്കളാഴ്ച', id: 'Senin', sw: 'Jumatatu', hr: 'Ponedjeljak', ht: 'Lendi', la: 'Feria secunda' },
  tuesday: { es: 'Martes', en: 'Tuesday', pt: 'Terça-feira', it: 'Martedì', fr: 'Mardi', pl: 'Wtorek', de: 'Dienstag', tl: 'Martes', ko: '화요일', vi: 'Thứ Ba', ml: 'ചൊവ്വാഴ്ച', id: 'Selasa', sw: 'Jumanne', hr: 'Utorak', ht: 'Madi', la: 'Feria tertia' },
  wednesday: { es: 'Miércoles', en: 'Wednesday', pt: 'Quarta-feira', it: 'Mercoledì', fr: 'Mercredi', pl: 'Środa', de: 'Mittwoch', tl: 'Miyerkules', ko: '수요일', vi: 'Thứ Tư', ml: 'ബുധനാഴ്ച', id: 'Rabu', sw: 'Jumatano', hr: 'Srijeda', ht: 'Mèkredi', la: 'Feria quarta' },
  thursday: { es: 'Jueves', en: 'Thursday', pt: 'Quinta-feira', it: 'Giovedì', fr: 'Jeudi', pl: 'Czwartek', de: 'Donnerstag', tl: 'Huwebes', ko: '목요일', vi: 'Thứ Năm', ml: 'വ്യാഴാഴ്ച', id: 'Kamis', sw: 'Alhamisi', hr: 'Četvrtak', ht: 'Jedi', la: 'Feria quinta' },
  friday: { es: 'Viernes', en: 'Friday', pt: 'Sexta-feira', it: 'Venerdì', fr: 'Vendredi', pl: 'Piątek', de: 'Freitag', tl: 'Biyernes', ko: '금요일', vi: 'Thứ Sáu', ml: 'വെള്ളിയാഴ്ച', id: 'Jumat', sw: 'Ijumaa', hr: 'Petak', ht: 'Vandredi', la: 'Feria sexta' },
  saturday: { es: 'Sábado', en: 'Saturday', pt: 'Sábado', it: 'Sabato', fr: 'Samedi', pl: 'Sobota', de: 'Samstag', tl: 'Sabado', ko: '토요일', vi: 'Thứ Bảy', ml: 'ശനിയാഴ്ച', id: 'Sabtu', sw: 'Jumamosi', hr: 'Subota', ht: 'Samdi', la: 'Sabbatum' }
};

const FEASTS_TRANSLATIONS: Record<string, Record<string, string>> = {
  'mary, mother of god (octave of christmas)': {
    es: 'Santa María, Madre de Dios (Octava de Navidad)',
    en: 'Mary, Mother of God (Octave of Christmas)',
    pt: 'Santa Maria, Mãe de Deus (Oitava do Natal)',
    it: 'Maria Santissima, Madre di Dio (Ottava di Natale)',
    fr: 'Sainte Marie, Mère de Dieu (Octave de la Nativité)',
    pl: 'Świętej Bożej Rodzicielki Maryi (Oktawa Narodzenia Pańskiego)',
    de: 'Hochfest der Gottesmutter Maria (Oktavtag von Weihnachten)',
    tl: 'Santa Maria, Ina ng Diyos (Walong-Araw ng Pasko)',
    ko: '천주의 성모 마리아 대축일 (성탄 팔일축제)',
    vi: 'Đức Maria, Mẹ Thiên Chúa (Tuần Bát Nhật Giáng Sinh)',
    ml: 'ദൈവമാതാവായ പരിശുദ്ധ മറിയം (ക്രിസ്മസ് എട്ടുനോമ്പ്)',
    id: 'Santa Perawan Maria Bunda Allah (Oktaf Natal)',
    sw: 'Maria Mtakatifu, Mama wa Mungu (Oktava ya Krismasi)',
    hr: 'Sveta Marija Bogorodica (Osmina Božića)',
    ht: 'Sent Mari, Manman Bondye (Oktav Nwèl)',
    la: 'In Sollemnitate Sanctae Dei Genetricis Mariae'
  },
  'mary, mother of god': {
    es: 'Santa María, Madre de Dios',
    en: 'Mary, the Holy Mother of God',
    pt: 'Santa Maria, Mãe de Deus',
    it: 'Maria Santissima, Madre di Dio',
    fr: 'Sainte Marie, Mère de Dieu',
    pl: 'Świętej Bożej Rodzicielki Maryi',
    de: 'Hochfest der Gottesmutter Maria',
    tl: 'Santa Maria, Ina ng Diyos',
    ko: '천주의 성모 마리아 대축일',
    vi: 'Đức Maria, Mẹ Thiên Chúa',
    ml: 'ദൈവമാതാവായ പരിശുദ്ധ മറിയം',
    id: 'Santa Perawan Maria Bunda Allah',
    sw: 'Maria Mtakatifu, Mama wa Mungu',
    hr: 'Sveta Marija Bogorodica',
    ht: 'Sent Mari, Manman Bondye',
    la: 'Sanctae Dei Genetricis Mariae'
  },
  'the epiphany': {
    es: 'La Epifanía del Señor',
    en: 'The Epiphany of the Lord',
    pt: 'A Epifania do Senhor',
    it: "L'Epifania del Signore",
    fr: "L'Épiphanie du Seigneur",
    pl: 'Objawienie Pańskie (Trzech Króli)',
    de: 'Erscheinung des Herrn (Dreikönige)',
    tl: 'Dakilang Kapistahan ng Pagpapakita ng Panginoon (Epipanya)',
    ko: '주님 공현 대축일',
    vi: 'Lễ Hiển Linh',
    ml: 'കർത്താവിന്റെ പ്രത്യക്ഷീകരണ തിരുനാൾ (എപ്പിഫനി)',
    id: 'Hari Raya Penampakan Tuhan (Epifani)',
    sw: 'Sherehe ya Tokeo la Bwana (Epifania)',
    hr: 'Bogojavljenje (Sveta Tri Kralja)',
    ht: 'Epifani Seyè a (Wa Maj yo)',
    la: 'In Epiphania Domini'
  },
  'the epiphany of the lord': {
    es: 'La Epifanía del Señor',
    en: 'The Epiphany of the Lord',
    pt: 'A Epifania do Senhor',
    it: "L'Epifania del Signore",
    fr: "L'Épiphanie du Seigneur",
    pl: 'Objawienie Pańskie',
    de: 'Erscheinung des Herrn',
    tl: 'Pagpapakita ng Panginoon (Epipanya)',
    ko: '주님 공현 대축일',
    vi: 'Lễ Hiển Linh',
    ml: 'കർത്താവിന്റെ പ്രത്യക്ഷീകരണ തിരുനാൾ',
    id: 'Hari Raya Penampakan Tuhan',
    sw: 'Sherehe ya Tokeo la Bwana',
    hr: 'Bogojavljenje',
    ht: 'Epifani Seyè a',
    la: 'In Epiphania Domini'
  },
  'the baptism of the lord': {
    es: 'El Bautismo del Señor',
    en: 'The Baptism of the Lord',
    pt: 'O Batismo do Senhor',
    it: 'Il Battesimo del Signore',
    fr: 'Le Baptême du Seigneur',
    pl: 'Chrzest Pański',
    de: 'Taufe des Herrn',
    tl: 'Kapistahan ng Pagbibinyag sa Panginoon',
    ko: '주님 세례 축일',
    vi: 'Lễ Chúa Giêsu Chịu Phép Rửa',
    ml: 'കർത്താവിന്റെ മാമ്മോദീസ തിരുനാൾ',
    id: 'Pesta Pembaptisan Tuhan',
    sw: 'Sikukuu ya Ubatizo wa Bwana',
    hr: 'Krštenje Gospodinovo',
    ht: 'Batèm Seyè a',
    la: 'In Baptismate Domini'
  },
  'ash wednesday': {
    es: 'Miércoles de Ceniza',
    en: 'Ash Wednesday',
    pt: 'Quarta-feira de Cinzas',
    it: 'Mercoledì delle Ceneri',
    fr: 'Mercredi des Cendres',
    pl: 'Środa Popielcowa',
    de: 'Aschermittwoch',
    tl: 'Miyerkules ng Abo',
    ko: '재의 수요일',
    vi: 'Thứ Tư Lễ Tro',
    ml: 'വിഭൂതി ബുധൻ',
    id: 'Rabu Abu',
    sw: 'Jumatano ya Majivu',
    hr: 'Čista srijeda (Pepelnica)',
    ht: 'Mèkredi Sen (Mèkredi Sann)',
    la: 'Feria IV Cinerum'
  },
  'passion sunday (palm sunday)': {
    es: 'Domingo de Ramos en la Pasión del Señor',
    en: 'Palm Sunday of the Passion of the Lord',
    pt: 'Domingo de Ramos na Paixão do Senhor',
    it: 'Domenica delle Palme nella Passione del Signore',
    fr: 'Dimanche des Rameaux et de la Passion du Seigneur',
    pl: 'Niedziela Palmowa Męki Pańskiej',
    de: 'Palmsonntag',
    tl: 'Linggo ng Palaspas sa Pagpapakasakit ng Panginoon',
    ko: '주님 수난 성지 주일',
    vi: 'Chúa Nhật Lễ Lá Tưởng Niệm Cuộc Thương Khó Của Chúa',
    ml: 'ഓശാന ഞായർ (കർത്താവിന്റെ പീഡാനുഭവ ഞായർ)',
    id: 'Minggu Palma Mengenangkan Sengsara Tuhan',
    sw: 'Dominika ya Matawi ya Mateso ya Bwana',
    hr: 'Cvjetnica – Nedjelja Muke Gospodnje',
    ht: 'Dimanch Ramo nan Pasyon Seyè a',
    la: 'Dominica in Palmis de Passione Domini'
  },
  'palm sunday': {
    es: 'Domingo de Ramos en la Pasión del Señor',
    en: 'Palm Sunday of the Passion of the Lord',
    pt: 'Domingo de Ramos na Paixão do Senhor',
    it: 'Domenica delle Palme nella Passione del Signore',
    fr: 'Dimanche des Rameaux et de la Passion du Seigneur',
    pl: 'Niedziela Palmowa Męki Pańskiej',
    de: 'Palmsonntag',
    tl: 'Linggo ng Palaspas',
    ko: '주님 수난 성지 주일',
    vi: 'Chúa Nhật Lễ Lá',
    ml: 'ഓശാന ഞായർ',
    id: 'Minggu Palma',
    sw: 'Dominika ya Matawi',
    hr: 'Cvjetnica',
    ht: 'Dimanch Ramo',
    la: 'Dominica in Palmis'
  },
  'monday of holy week': {
    es: 'Lunes Santo',
    en: 'Monday of Holy Week',
    pt: 'Segunda-feira Santa',
    it: 'Lunedì Santo',
    fr: 'Lundi Saint',
    pl: 'Wielki Poniedziałek',
    de: 'Montag der Karwoche',
    tl: 'Lunes Santo',
    ko: '성주간 월요일',
    vi: 'Thứ Hai Tuần Thánh',
    ml: 'വിശുദ്ധ തിങ്കൾ',
    id: 'Senin Pekan Suci',
    sw: 'Jumatatu Kuu',
    hr: 'Veliki ponedjeljak',
    ht: 'Lendi Sen',
    la: 'Feria II Hebdomadae Sanctae'
  },
  'tuesday of holy week': {
    es: 'Martes Santo',
    en: 'Tuesday of Holy Week',
    pt: 'Terça-feira Santa',
    it: 'Martedì Santo',
    fr: 'Mardi Saint',
    pl: 'Wielki Wtorek',
    de: 'Dienstag der Karwoche',
    tl: 'Martes Santo',
    ko: '성주간 화요일',
    vi: 'Thứ Ba Tuần Thánh',
    ml: 'വിശുദ്ധ ചൊവ്വ',
    id: 'Selasa Pekan Suci',
    sw: 'Jumanne Kuu',
    hr: 'Veliki utorak',
    ht: 'Madi Sen',
    la: 'Feria III Hebdomadae Sanctae'
  },
  'wednesday of holy week': {
    es: 'Miércoles Santo',
    en: 'Wednesday of Holy Week',
    pt: 'Quarta-feira Santa',
    it: 'Mercoledì Santo',
    fr: 'Mercredi Saint',
    pl: 'Wielka Środa',
    de: 'Mittwoch der Karwoche',
    tl: 'Miyerkules Santo',
    ko: '성주간 수요일',
    vi: 'Thứ Tư Tuần Thánh',
    ml: 'വിശുദ്ധ ബുധൻ',
    id: 'Rabu Pekan Suci',
    sw: 'Jumatano Kuu',
    hr: 'Velika srijeda',
    ht: 'Mèkredi Sen',
    la: 'Feria IV Hebdomadae Sanctae'
  },
  'thursday of holy week': {
    es: 'Jueves Santo de la Cena del Señor',
    en: 'Holy Thursday of the Lord\'s Supper',
    pt: 'Quinta-feira Santa da Ceia do Senhor',
    it: 'Giovedì Santo nella Cena del Signore',
    fr: 'Jeudi Saint de la Cène du Seigneur',
    pl: 'Wielki Czwartek Wieczerzy Pańskiej',
    de: 'Gründonnerstag',
    tl: 'Huwebes Santo sa Huling Hapunan ng Panginoon',
    ko: '주님 만찬 성목요일',
    vi: 'Thứ Năm Tuần Thánh (Tiệc Ly)',
    ml: 'പെസഹാ വ്യാഴം',
    id: 'Kamis Putih (Perjamuan Tuhan)',
    sw: 'Alhamisi Kuu ya Karamu ya Bwana',
    hr: 'Veliki četvrtak Večere Gospodnje',
    ht: 'Jedi Sen Soupe Seyè a',
    la: 'Feria V in Cena Domini'
  },
  'holy thursday': {
    es: 'Jueves Santo de la Cena del Señor',
    en: 'Holy Thursday',
    pt: 'Quinta-feira Santa da Ceia do Senhor',
    it: 'Giovedì Santo nella Cena del Signore',
    fr: 'Jeudi Saint de la Cène du Seigneur',
    pl: 'Wielki Czwartek Wieczerzy Pańskiej',
    de: 'Gründonnerstag',
    tl: 'Huwebes Santo',
    ko: '성목요일',
    vi: 'Thứ Năm Tuần Thánh',
    ml: 'പെസഹാ വ്യാഴം',
    id: 'Kamis Putih',
    sw: 'Alhamisi Kuu',
    hr: 'Veliki četvrtak',
    ht: 'Jedi Sen',
    la: 'Feria V in Cena Domini'
  },
  'good friday': {
    es: 'Viernes Santo de la Pasión del Señor',
    en: 'Good Friday of the Passion of the Lord',
    pt: 'Sexta-feira Santa da Paixão do Senhor',
    it: 'Venerdì Santo della Passione del Signore',
    fr: 'Vendredi Saint de la Passion du Seigneur',
    pl: 'Wielki Piątek Męki Pańskiej',
    de: 'Karfreitag',
    tl: 'Biyernes Santo sa Pagpapakasakit ng Panginoon',
    ko: '주님 수난 성금요일',
    vi: 'Thứ Sáu Tuần Thánh Tưởng Niệm Cuộc Thương Khó Của Chúa',
    ml: 'ദുഃഖവെള്ളി',
    id: 'Jumat Agung Mengenangkan Sengsara Tuhan',
    sw: 'Ijumaa Kuu ya Mateso ya Bwana',
    hr: 'Veliki petak Muke Gospodnje',
    ht: 'Vandredi Sen Pasyon Seyè a',
    la: 'Feria VI in Passione Domini'
  },
  'holy saturday': {
    es: 'Sábado Santo',
    en: 'Holy Saturday',
    pt: 'Sábado Santo',
    it: 'Sabato Santo',
    fr: 'Samedi Saint',
    pl: 'Wielka Sobota',
    de: 'Karsamstag',
    tl: 'Sabado de Gloria',
    ko: '성토요일',
    vi: 'Thứ Bảy Tuần Thánh',
    ml: 'ദുഃഖശനി',
    id: 'Sabtu Suci',
    sw: 'Jumamosi Kuu',
    hr: 'Velika subota',
    ht: 'Samdi Sen',
    la: 'Sabbatum Sanctum'
  },
  'easter sunday': {
    es: 'Domingo de Pascua de la Resurrección del Señor',
    en: 'Easter Sunday of the Resurrection of the Lord',
    pt: 'Domingo da Páscoa na Ressurreição do Senhor',
    it: 'Domenica di Pasqua della Risurrezione del Signore',
    fr: 'Dimanche de Pâques de la Résurrection du Seigneur',
    pl: 'Niedziela Zmartwychwstania Pańskiego',
    de: 'Ostersonntag der Auferstehung des Herrn',
    tl: 'Linggo ng Pasko ng Muling Pagkabuhay ng Panginoon',
    ko: '주님 부활 대축일',
    vi: 'Chúa Nhật Phục Sinh',
    ml: 'ഉയിർപ്പുഞായർ (ഈസ്റ്റർ)',
    id: 'Minggu Paskah Kebangkitan Tuhan',
    sw: 'Dominika ya Pasaka ya Ufufuko wa Bwana',
    hr: 'Nedjelja Uskrsnuća Gospodnjega (Uskrs)',
    ht: 'Dimanch Pak Rezirèksyon Seyè a',
    la: 'Dominica Paschae in Resurrectione Domini'
  },
  'easter monday': {
    es: 'Lunes de la Octava de Pascua',
    en: 'Monday within the Octave of Easter',
    pt: 'Segunda-feira na Oitava da Páscoa',
    it: "Lunedì nell'Ottava di Pasqua",
    fr: "Lundi dans l'Octave de Pâques",
    pl: 'Poniedziałek w Oktawie Wielkanocnej',
    de: 'Ostermontag',
    tl: 'Lunes sa Walong-Araw ng Pasko ng Pagkabuhay',
    ko: '부활 팔일축제 월요일',
    vi: 'Thứ Hai trong Tuần Bát Nhật Phục Sinh',
    ml: 'ഉയിർപ്പ് തിങ്കൾ',
    id: 'Senin dalam Oktaf Paskah',
    sw: 'Jumatatu ya Pasaka',
    hr: 'Uskrsni ponedjeljak',
    ht: 'Lendi Pak',
    la: 'Feria II infra octavam Paschae'
  },
  'the ascension of the lord': {
    es: 'La Ascensión del Señor',
    en: 'The Ascension of the Lord',
    pt: 'A Ascensão do Senhor',
    it: 'Ascensione del Signore',
    fr: "L'Ascension du Seigneur",
    pl: 'Wniebowstąpienie Pańskie',
    de: 'Christi Himmelfahrt',
    tl: 'Dakilang Kapistahan ng Pag-akyat sa Langit ng Panginoon',
    ko: '주님 승천 대축일',
    vi: 'Lễ Chúa Thăng Thiên',
    ml: 'കർത്താവിന്റെ സ്വർഗ്ഗാരോഹണ തിരുനാൾ',
    id: 'Hari Raya Kenaikan Tuhan',
    sw: 'Sherehe ya Kupaa Bwana Mbinguni',
    hr: 'Uzašašće Gospodinovo (Spasovo)',
    ht: 'Asansyon Seyè a',
    la: 'In Ascensione Domini'
  },
  'ascension of the lord': {
    es: 'La Ascensión del Señor',
    en: 'The Ascension of the Lord',
    pt: 'A Ascensão do Senhor',
    it: 'Ascensione del Signore',
    fr: "L'Ascension du Seigneur",
    pl: 'Wniebowstąpienie Pańskie',
    de: 'Christi Himmelfahrt',
    tl: 'Pag-akyat sa Langit ng Panginoon',
    ko: '주님 승천 대축일',
    vi: 'Lễ Chúa Thăng Thiên',
    ml: 'കർത്താവിന്റെ സ്വർഗ്ഗാരോഹണം',
    id: 'Hari Raya Kenaikan Tuhan',
    sw: 'Kupaa Bwana Mbinguni',
    hr: 'Uzašašće Gospodinovo',
    ht: 'Asansyon Seyè a',
    la: 'In Ascensione Domini'
  },
  'pentecost': {
    es: 'Domingo de Pentecostés',
    en: 'Pentecost Sunday',
    pt: 'Domingo de Pentecostes',
    it: 'Domenica di Pentecoste',
    fr: 'Dimanche de Pentecôte',
    pl: 'Niedziela Zesłania Ducha Świętego',
    de: 'Pfingstsonntag',
    tl: 'Linggo ng Pentekostes',
    ko: '성령 강림 대축일',
    vi: 'Chúa Nhật Lễ Hiện Xuống',
    ml: 'പെന്തക്കോസ്ത് തിരുനാൾ',
    id: 'Hari Raya Pentakosta',
    sw: 'Dominika ya Pentekoste',
    hr: 'Nedjelja Pedesetnice (Duhovi)',
    ht: 'Dimanch Lapannkòt',
    la: 'Dominica Pentecostes'
  },
  'pentecost sunday': {
    es: 'Domingo de Pentecostés',
    en: 'Pentecost Sunday',
    pt: 'Domingo de Pentecostes',
    it: 'Domenica di Pentecoste',
    fr: 'Dimanche de Pentecôte',
    pl: 'Niedziela Zesłania Ducha Świętego',
    de: 'Pfingstsonntag',
    tl: 'Linggo ng Pentekostes',
    ko: '성령 강림 대축일',
    vi: 'Chúa Nhật Lễ Hiện Xuống',
    ml: 'പെന്തക്കോസ്ത് ഞായർ',
    id: 'Minggu Pentakosta',
    sw: 'Dominika ya Pentekoste',
    hr: 'Nedjelja Duhova',
    ht: 'Dimanch Lapannkòt',
    la: 'Dominica Pentecostes'
  },
  'the most holy trinity': {
    es: 'La Santísima Trinidad',
    en: 'The Most Holy Trinity',
    pt: 'A Santíssima Trindade',
    it: 'Santissima Trinità',
    fr: 'La Sainte Trinité',
    pl: 'Najświętszej Trójcy',
    de: 'Dreifaltigkeitssonntag',
    tl: 'Dakilang Kapistahan ng Santisima Trinidad',
    ko: '지극히 거룩하신 삼위일체 대축일',
    vi: 'Lễ Chúa Ba Ngôi',
    ml: 'പരിശുദ്ധ ത്രിത്വത്തിന്റെ തിരുനാൾ',
    id: 'Hari Raya Tritunggal Mahakudus',
    sw: 'Sherehe ya Utatu Mtakatifu',
    hr: 'Presveto Trojstvo',
    ht: 'Trè Sent Trinite a',
    la: 'Sanctissimae Trinitatis'
  },
  'trinity sunday': {
    es: 'La Santísima Trinidad',
    en: 'Trinity Sunday',
    pt: 'A Santíssima Trindade',
    it: 'Santissima Trinità',
    fr: 'La Sainte Trinité',
    pl: 'Najświętszej Trójcy',
    de: 'Dreifaltigkeitssonntag',
    tl: 'Santisima Trinidad',
    ko: '삼위일체 대축일',
    vi: 'Lễ Chúa Ba Ngôi',
    ml: 'പരിശുദ്ധ ത്രിത്വത്തിന്റെ തിരുനാൾ',
    id: 'Hari Raya Tritunggal Mahakudus',
    sw: 'Utatu Mtakatifu',
    hr: 'Presveto Trojstvo',
    ht: 'Sent Trinite',
    la: 'Sanctissimae Trinitatis'
  },
  'the most holy body and blood of christ': {
    es: 'El Santísimo Cuerpo y Sangre de Cristo (Corpus Christi)',
    en: 'The Most Holy Body and Blood of Christ (Corpus Christi)',
    pt: 'O Santíssimo Corpo e Sangue de Cristo (Corpus Christi)',
    it: 'Santissimo Corpo e Sangue di Cristo (Corpus Domini)',
    fr: 'Le Saint-Sacrement du Corps et du Sang du Christ',
    pl: 'Najświętszego Ciała i Krwi Chrystusa (Boże Ciało)',
    de: 'Hochfest des Leibes und Blutes Christi (Fronleichnam)',
    tl: 'Dakilang Kapistahan ng Kabanal-banalang Katawan at Dugo ni Kristo',
    ko: '지극히 거룩하신 그리스도의 성체 성혈 대축일',
    vi: 'Lễ Mình và Máu Thánh Chúa Kitô',
    ml: 'ക്രിസ്തുവിന്റെ തിരുശരീര രക്തങ്ങളുടെ തിരുനാൾ (കോർപ്പസ് ക്രിസ്റ്റി)',
    id: 'Hari Raya Tubuh dan Darah Kristus',
    sw: 'Sherehe ya Mwili na Damu Takatifu ya Kristo',
    hr: 'Presveto Tijelo i Krv Kristova (Tijelovo)',
    ht: 'Kò ak San Trè Sen Kris la (Kòpis Kristi)',
    la: 'Sanctissimi Corporis et Sanguinis Christi'
  },
  'corpus christi': {
    es: 'El Santísimo Cuerpo y Sangre de Cristo (Corpus Christi)',
    en: 'Corpus Christi',
    pt: 'O Santíssimo Corpo e Sangue de Cristo (Corpus Christi)',
    it: 'Santissimo Corpo e Sangue di Cristo (Corpus Domini)',
    fr: 'Le Saint-Sacrement (Corpus Christi)',
    pl: 'Najświętszego Ciała i Krwi Chrystusa (Boże Ciało)',
    de: 'Fronleichnam',
    tl: 'Corpus Christi (Katawan at Dugo ni Kristo)',
    ko: '성체 성혈 대축일',
    vi: 'Lễ Mình và Máu Thánh Chúa Kitô',
    ml: 'കോർപ്പസ് ക്രിസ്റ്റി',
    id: 'Hari Raya Tubuh dan Darah Kristus',
    sw: 'Sikukuu ya Ekaristi Takatifu (Corpus Christi)',
    hr: 'Tijelovo',
    ht: 'Kòpis Kristi',
    la: 'Corpus Christi'
  },
  'the most sacred heart of jesus': {
    es: 'El Sagrado Corazón de Jesús',
    en: 'The Most Sacred Heart of Jesus',
    pt: 'O Sagrado Coração de Jesus',
    it: 'Sacratissimo Cuore di Gesù',
    fr: 'Le Sacré-Cœur de Jésus',
    pl: 'Najświętszego Serca Pana Jezusa',
    de: 'Hochfest des Heiligsten Herzens Jesu',
    tl: 'Kamahal-mahalang Puso ni Hesus',
    ko: '예수 성심 대축일',
    vi: 'Lễ Thánh Tâm Chúa Giêsu',
    ml: 'ഈശോയുടെ തിരുഹൃദയ തിരുനാൾ',
    id: 'Hari Raya Hati Yesus yang Mahakudus',
    sw: 'Sherehe ya Moyo Mtakatifu wa Yesu',
    hr: 'Presveto Srce Isusovo',
    ht: 'Sakre Kè Jezi',
    la: 'Sacratissimi Cordis Iesu'
  },
  'sacred heart of jesus': {
    es: 'El Sagrado Corazón de Jesús',
    en: 'Sacred Heart of Jesus',
    pt: 'O Sagrado Coração de Jesus',
    it: 'Sacratissimo Cuore di Gesù',
    fr: 'Le Sacré-Cœur de Jésus',
    pl: 'Najświętszego Serca Pana Jezusa',
    de: 'Heiligstes Herz Jesu',
    tl: 'Kamahal-mahalang Puso ni Hesus',
    ko: '예수 성심 대축일',
    vi: 'Thánh Tâm Chúa Giêsu',
    ml: 'ഈശോയുടെ തിരുഹൃദയം',
    id: 'Hati Yesus yang Mahakudus',
    sw: 'Moyo Mtakatifu wa Yesu',
    hr: 'Presveto Srce Isusovo',
    ht: 'Sakre Kè Jezi',
    la: 'Sacratissimi Cordis Iesu'
  },
  'our lord jesus christ, king of the universe': {
    es: 'Jesucristo, Rey del Universo',
    en: 'Our Lord Jesus Christ, King of the Universe',
    pt: 'Jesus Cristo, Rei do Universo',
    it: "Gesù Cristo, Re dell'Universo",
    fr: "Jésus-Christ, Roi de l'Univers",
    pl: 'Jezusa Chrystusa, Króla Wszechświata',
    de: 'Christkönigssonntag',
    tl: 'Ang Panginoong Hesukristo, Hari ng Sanlibutan',
    ko: '온 누리의 임금이신 우리 주 예수 그리스도 왕 대축일',
    vi: 'Lễ Chúa Giêsu Kitô Vua Vũ Trụ',
    ml: 'പ്രപഞ്ചത്തിന്റെ രാജാവായ യേശുക്രിസ്തു (ക്രിസ്തുരാജ തിരുനാൾ)',
    id: 'Hari Raya Tuhan Kita Yesus Kristus Raja Semesta Alam',
    sw: 'Sherehe ya Bwana Wetu Yesu Kristo Mfalme wa Ulimwengu',
    hr: 'Isus Krist – Kralj svega stvorenja',
    ht: 'Jezikri, Wa Linivè a',
    la: 'Domini Nostri Iesu Christi Universorum Regis'
  },
  'christ the king': {
    es: 'Jesucristo, Rey del Universo',
    en: 'Christ the King',
    pt: 'Jesus Cristo, Rei do Universo',
    it: "Gesù Cristo, Re dell'Universo",
    fr: "Jésus-Christ, Roi de l'Univers",
    pl: 'Jezusa Chrystusa, Króla Wszechświata',
    de: 'Christkönig',
    tl: 'Kristong Hari',
    ko: '그리스도 왕 대축일',
    vi: 'Lễ Chúa Kitô Vua',
    ml: 'ക്രിസ്തുരാജ തിരുനാൾ',
    id: 'Kristus Raja Semesta Alam',
    sw: 'Kristo Mfalme',
    hr: 'Krist Kralj',
    ht: 'Kris Wa',
    la: 'Christi Regis'
  },
  'the holy family of jesus, mary and joseph': {
    es: 'La Sagrada Familia de Jesús, María y José',
    en: 'The Holy Family of Jesus, Mary and Joseph',
    pt: 'A Sagrada Família de Jesus, Maria e José',
    it: 'Santa Famiglia di Gesù, Maria e Giuseppe',
    fr: 'La Sainte Famille de Jésus, Marie et Joseph',
    pl: 'Świętej Rodziny Jezusa, Maryi i Józefa',
    de: 'Fest der Heiligen Familie',
    tl: 'Kapistahan ng Banal na Mag-anak nina Hesus, Maria at Jose',
    ko: '예수, 마리아, 요셉의 성가정 축일',
    vi: 'Lễ Thánh Gia Thất',
    ml: 'ഈശോ മറിയം യൗസേപ്പ് എന്നിവരുടെ തിരുക്കുടുംബ തിരുനാൾ',
    id: 'Pesta Keluarga Kudus Yesus, Maria, dan Yosef',
    sw: 'Sikukuu ya Familia Takatifu ya Yesu, Maria na Yosefu',
    hr: 'Sveta Obitelj Isusa, Marije i Josipa',
    ht: 'Sent Fanmi Jezi, Mari ak Jozèf',
    la: 'Sanctae Familiae Iesu, Mariae et Ioseph'
  },
  'the annunciation of the lord': {
    es: 'La Anunciación del Señor',
    en: 'The Annunciation of the Lord',
    pt: 'A Anunciação do Senhor',
    it: 'Annunciazione del Signore',
    fr: "L'Annonciation du Seigneur",
    pl: 'Zwiastowanie Pańskie',
    de: 'Verkündigung des Herrn',
    tl: 'Dakilang Kapistahan ng Pagpapahayag tungkol sa Panginoon',
    ko: '주님 탄생 예고 대축일',
    vi: 'Lễ Truyền Tin',
    ml: 'മംഗളവാർത്ത തിരുനാൾ',
    id: 'Hari Raya Kabar Sukacita',
    sw: 'Sherehe ya Kupashwa Habari Bikira Maria',
    hr: 'Navještenje Gospodinovo (Blagovijest)',
    ht: 'Anonsyasyon Seyè a',
    la: 'In Annuntiatione Domini'
  },
  'the presentation of the lord': {
    es: 'La Presentación del Señor',
    en: 'The Presentation of the Lord',
    pt: 'A Apresentação do Senhor',
    it: 'Presentazione del Signore',
    fr: 'La Présentation du Seigneur',
    pl: 'Ofiarowanie Pańskie',
    de: 'Darstellung des Herrn (Mariä Lichtmess)',
    tl: 'Kapistahan ng Paghahandog sa Panginoon sa Templo',
    ko: '주님 봉헌 축일',
    vi: 'Lễ Dâng Chúa Giêsu Trong Đền Thánh',
    ml: 'കർത്താവിന്റെ സമർപ്പണ തിരുനാൾ',
    id: 'Pesta Yesus Dipersembahkan di Bait Allah',
    sw: 'Sikukuu ya Kutolewa Bwana Hekaluni',
    hr: 'Prikazanje Gospodinovo (Svijećnica)',
    ht: 'Prezantasyon Seyè a nan Tanp lan',
    la: 'In Praesentatione Domini'
  },
  'the transfiguration of the lord': {
    es: 'La Transfiguración del Señor',
    en: 'The Transfiguration of the Lord',
    pt: 'A Transfiguração do Senhor',
    it: 'Trasfigurazione del Signore',
    fr: 'La Transfiguration du Seigneur',
    pl: 'Przemienienie Pańskie',
    de: 'Verklärung des Herrn',
    tl: 'Kapistahan ng Pagbabagong-Anyo ng Panginoon',
    ko: '주님 거룩한 변모 축일',
    vi: 'Lễ Chúa Hiển Dung',
    ml: 'കർത്താവിന്റെ രൂപാന്തരീകരണ തിരുനാൾ',
    id: 'Pesta Yesus Menampakkan Kemuliaan-Nya',
    sw: 'Sikukuu ya Kung\'ara Bwana',
    hr: 'Preobraženje Gospodinovo',
    ht: 'Transfigirasyon Seyè a',
    la: 'In Transfiguratione Domini'
  },
  'the exaltation of the holy cross': {
    es: 'La Exaltación de la Santa Cruz',
    en: 'The Exaltation of the Holy Cross',
    pt: 'A Exaltação da Santa Cruz',
    it: 'Esaltazione della Santa Croce',
    fr: 'La Croix Glorieuse',
    pl: 'Podwyższenie Krzyża Świętego',
    de: 'Kreuzerhöhung',
    tl: 'Kapistahan ng Pagtatampok sa Krus na Banal',
    ko: '성십자가 현양 축일',
    vi: 'Lễ Suy Tôn Thánh Giá',
    ml: 'വിശുദ്ധ കുരിശിന്റെ പുകഴ്ചയുടെ തിരുനാൾ',
    id: 'Pesta Salib Suci',
    sw: 'Sikukuu ya Kutukuka kwa Msalaba Mtakatifu',
    hr: 'Uzvišenje Svetoga Križa',
    ht: 'Egzaltasyon Sent Kwa a',
    la: 'In Exaltatione Sanctae Crucis'
  },
  'assumption of the blessed virgin mary': {
    es: 'La Asunción de la Santísima Virgen María',
    en: 'The Assumption of the Blessed Virgin Mary',
    pt: 'A Assunção da Bem-aventurada Virgem Maria',
    it: 'Assunzione della Beata Vergine Maria',
    fr: "L'Assomption de la Bienheureuse Vierge Marie",
    pl: 'Wniebowzięcie Najświętszej Maryi Panny',
    de: 'Mariä Aufnahme in den Himmel',
    tl: 'Dakilang Kapistahan ng Pag-aakyat sa Langit sa Mahal na Birheng Maria',
    ko: '성모 승천 대축일',
    vi: 'Lễ Đức Mẹ Hồn Xác Lên Trời',
    ml: 'പരിശുദ്ധ കന്യാമറിയത്തിന്റെ സ്വർഗ്ഗാരോപണ തിരുനാൾ',
    id: 'Hari Raya Santa Perawan Maria Diangkat ke Surga',
    sw: 'Sherehe ya Bikira Maria Kupalizwa Mbinguni',
    hr: 'Uznesenje Blažene Djevice Marije (Velika Gospa)',
    ht: 'Asonpsyon Vyèj Mari',
    la: 'In Assumptione Beatae Mariae Virginis'
  },
  'the assumption of the blessed virgin mary': {
    es: 'La Asunción de la Santísima Virgen María',
    en: 'The Assumption of the Blessed Virgin Mary',
    pt: 'A Assunção da Bem-aventurada Virgem Maria',
    it: 'Assunzione della Beata Vergine Maria',
    fr: "L'Assomption de la Bienheureuse Vierge Marie",
    pl: 'Wniebowzięcie Najświętszej Maryi Panny',
    de: 'Mariä Aufnahme in den Himmel',
    tl: 'Pag-aakyat sa Langit sa Mahal na Birheng Maria',
    ko: '성모 승천 대축일',
    vi: 'Lễ Đức Mẹ Hồn Xác Lên Trời',
    ml: 'പരിശുദ്ധ കന്യാമറിയത്തിന്റെ സ്വർഗ്ഗാരോപണം',
    id: 'Santa Perawan Maria Diangkat ke Surga',
    sw: 'Bikira Maria Kupalizwa Mbinguni',
    hr: 'Uznesenje Blažene Djevice Marije',
    ht: 'Asonpsyon Vyèj Mari',
    la: 'In Assumptione Beatae Mariae Virginis'
  },
  'immaculate conception of the blessed virgin mary': {
    es: 'La Inmaculada Concepción de la Santísima Virgen María',
    en: 'The Immaculate Conception of the Blessed Virgin Mary',
    pt: 'A Imaculada Conceição da Bem-aventurada Virgem Maria',
    it: 'Immacolata Concezione della Beata Vergine Maria',
    fr: "L'Immaculée Conception de la Bienheureuse Vierge Marie",
    pl: 'Niepokalane Poczęcie Najświętszej Maryi Panny',
    de: 'Mariä Empfängnis',
    tl: 'Dakilang Kapistahan ng Kalinis-linisang Paglilihi sa Mahal na Birheng Maria',
    ko: '한국 교회의 수호자 원죄 없이 잉태되신 동정 마리아 대축일',
    vi: 'Lễ Đức Mẹ Vô Nhiễm Nguyên Tội',
    ml: 'പരിശുദ്ധ കന്യാമറിയത്തിന്റെ അമലോത്ഭവ തിരുനാൾ',
    id: 'Hari Raya Santa Perawan Maria Dikandung Tanpa Noda',
    sw: 'Sherehe ya Bikira Maria Mkingiwa Dhambi ya Asili',
    hr: 'Bezgrešno začeće Blažene Djevice Marije',
    ht: 'Imakile Konsepsyon Vyèj Mari',
    la: 'In Conceptione Immaculata Beatae Mariae Virginis'
  },
  'the immaculate conception of the blessed virgin mary': {
    es: 'La Inmaculada Concepción de la Santísima Virgen María',
    en: 'The Immaculate Conception of the Blessed Virgin Mary',
    pt: 'A Imaculada Conceição da Bem-aventurada Virgem Maria',
    it: 'Immacolata Concezione della Beata Vergine Maria',
    fr: "L'Immaculée Conception de la Bienheureuse Vierge Marie",
    pl: 'Niepokalane Poczęcie Najświętszej Maryi Panny',
    de: 'Mariä Empfängnis',
    tl: 'Kalinis-linisang Paglilihi sa Mahal na Birheng Maria',
    ko: '원죄 없이 잉태되신 동정 마리아 대축일',
    vi: 'Lễ Đức Mẹ Vô Nhiễm Nguyên Tội',
    ml: 'പരിശുദ്ധ കന്യാമറിയത്തിന്റെ അമലോത്ഭവ തിരുനാൾ',
    id: 'Santa Perawan Maria Dikandung Tanpa Noda',
    sw: 'Bikira Maria Mkingiwa Dhambi ya Asili',
    hr: 'Bezgrešno začeće Blažene Djevice Marije',
    ht: 'Imakile Konsepsyon Vyèj Mari',
    la: 'In Conceptione Immaculata Beatae Mariae Virginis'
  },
  'the nativity of saint john the baptist': {
    es: 'Natividad de San Juan Bautista',
    en: 'The Nativity of Saint John the Baptist',
    pt: 'Natividade de São João Batista',
    it: 'Natività di San Giovanni Battista',
    fr: 'Nativité de Saint Jean Baptiste',
    pl: 'Narodzenie Świętego Jana Chrzciciela',
    de: 'Geburt Johannes des Täufers',
    tl: 'Dakilang Kapistahan ng Pagsilang ni San Juan Bautista',
    ko: '성 요한 세례자 탄생 대축일',
    vi: 'Lễ Sinh Nhật Thánh Gioan Tẩy Giả',
    ml: 'വിശുദ്ധ സ്നാപകയോഹന്നാന്റെ ജനന തിരുനാൾ',
    id: 'Hari Raya Kelahiran Santo Yohanes Pembaptis',
    sw: 'Sherehe ya Kuzaliwa Mtakatifu Yohane Mbatizaji',
    hr: 'Rođenje Svetoga Ivana Krstitelja',
    ht: 'Nativite Sen Jan Batis',
    la: 'In Nativitate Sancti Ioannis Baptistae'
  },
  'all saints': {
    es: 'Todos los Santos',
    en: 'All Saints',
    pt: 'Todos os Santos',
    it: 'Tutti i Santi',
    fr: 'Tous les Saints',
    pl: 'Wszystkich Świętych',
    de: 'Allerheiligen',
    tl: 'Dakilang Kapistahan ng Lahat ng mga Banal',
    ko: '모든 성인 대축일',
    vi: 'Lễ Các Thánh Nam Nữ',
    ml: 'സകല വിശുദ്ധരുടെയും തിരുനാൾ',
    id: 'Hari Raya Semua Orang Kudus',
    sw: 'Sherehe ya Watakatifu Wote',
    hr: 'Svi sveti',
    ht: 'Tout Sen yo (Latousen)',
    la: 'Omnium Sanctorum'
  },
  'the commemoration of all the faithful departed': {
    es: 'Conmemoración de Todos los Fieles Difuntos',
    en: 'The Commemoration of All the Faithful Departed',
    pt: 'Comemoração de Todos os Fiéis Defuntos',
    it: 'Commemorazione di tutti i fedeli defunti',
    fr: 'Commémoration de tous les fidèles défunts',
    pl: 'Wspomnienie Wszystkich Wiernych Zmarłych',
    de: 'Allerseelen',
    tl: 'Paggunita sa Lahat ng mga Pumanaw na Kristiyano',
    ko: '위령의 날 (모든 죽은 신자들을 기억하는 날)',
    vi: 'Lễ Cầu Cho Các Tín Hữu Đã Qua Đời',
    ml: 'സകല മരിച്ചവരുടെയും ഓർമ്മദിനം',
    id: 'Pengenangan Arwah Semua Orang Beriman',
    sw: 'Ukumbusho wa Marehemu Wote Waamini',
    hr: 'Spomen svih vjernih mrtvih (Dušni dan)',
    ht: 'Komemorasyon Tout Fidèl Defen yo (Fèt Mò)',
    la: 'In Commemoratione Omnium Fidelium Defunctorum'
  },
  'all souls': {
    es: 'Conmemoración de Todos los Fieles Difuntos',
    en: 'All Souls\' Day',
    pt: 'Comemoração de Todos os Fiéis Defuntos',
    it: 'Commemorazione di tutti i fedeli defunti',
    fr: 'Commémoration de tous les fidèles défunts',
    pl: 'Wspomnienie Wszystkich Wiernych Zmarłych',
    de: 'Allerseelen',
    tl: 'Araw ng mga Kaluluwa',
    ko: '위령의 날',
    vi: 'Lễ Các Đẳng Linh Hồn',
    ml: 'സകല മരിച്ചവരുടെയും ഓർമ്മദിനം',
    id: 'Hari Arwah',
    sw: 'Siku ya Marehemu Wote',
    hr: 'Dušni dan',
    ht: 'Fèt Mò',
    la: 'Omnium Fidelium Defunctorum'
  },
  'christmas': {
    es: 'La Natividad del Señor (Navidad)',
    en: 'The Nativity of the Lord (Christmas)',
    pt: 'A Natividade do Senhor (Natal)',
    it: 'Natale del Signore',
    fr: 'La Nativité du Seigneur (Noël)',
    pl: 'Narodzenie Pańskie',
    de: 'Hochfest der Geburt des Herrn (Weihnachten)',
    tl: 'Dakilang Kapistahan ng Pasko ng Pagsilang ng Panginoon',
    ko: '주님 성탄 대축일',
    vi: 'Đại Lễ Chúa Giáng Sinh',
    ml: 'കർത്താവിന്റെ തിരുപ്പിറവി (ക്രിസ്മസ്)',
    id: 'Hari Raya Natal',
    sw: 'Sherehe ya Kuzaliwa Bwana (Krismasi)',
    hr: 'Rođenje Gospodinovo (Božić)',
    ht: 'Nativite Seyè a (Nwèl)',
    la: 'In Nativitate Domini'
  },
  'guardian angels': {
    es: 'Santos Ángeles Custodios',
    en: 'The Holy Guardian Angels',
    pt: 'Santos Anjos da Guarda',
    it: 'Santi Angeli Custodi',
    fr: 'Saints Anges Gardiens',
    pl: 'Świętych Aniołów Stróżów',
    de: 'Heilige Schutzengel',
    tl: 'Mga Banal na Anghel na Tagatanod',
    ko: '수호천사 기념일',
    vi: 'Các Thiên Thần Bản Mệnh',
    ml: 'വിശുദ്ധ കാവൽമാലാഖമാർ',
    id: 'Para Malaikat Pelindung',
    sw: 'Malaika Walinzi Watakatifu',
    hr: 'Sveti Anđeli Čuvari',
    ht: 'Sen Zanj Gadyen yo',
    la: 'Sanctorum Angelorum Custodum'
  },
  'holy guardian angels': {
    es: 'Santos Ángeles Custodios',
    en: 'The Holy Guardian Angels',
    pt: 'Santos Anjos da Guarda',
    it: 'Santi Angeli Custodi',
    fr: 'Saints Anges Gardiens',
    pl: 'Świętych Aniołów Stróżów',
    de: 'Heilige Schutzengel',
    tl: 'Mga Banal na Anghel na Tagatanod',
    ko: '수호천사 기념일',
    vi: 'Các Thiên Thần Bản Mệnh',
    ml: 'വിശുദ്ധ കാവൽമാലാഖമാർ',
    id: 'Para Malaikat Pelindung',
    sw: 'Malaika Walinzi Watakatifu',
    hr: 'Sveti Anđeli Čuvari',
    ht: 'Sen Zanj Gadyen yo',
    la: 'Sanctorum Angelorum Custodum'
  },
  'our lady of the rosary': {
    es: 'Nuestra Señora del Rosario',
    en: 'Our Lady of the Rosary',
    pt: 'Nossa Senhora do Rosário',
    it: 'Beata Vergine Maria del Rosario',
    fr: 'Notre-Dame du Rosaire',
    pl: 'Najświętszej Maryi Panny Różańcowej',
    de: 'Unsere Liebe Frau vom Rosenkranz',
    tl: 'Mahal na Birhen ng Santo Rosaryo',
    ko: '묵주 기도의 복되신 동정 마리아 기념일',
    vi: 'Đức Mẹ Mân Côi',
    ml: 'ജപമാല രാജ്ഞിയായ പരിശുദ്ധ മറിയം',
    id: 'Santa Perawan Maria Ratu Rosario',
    sw: 'Bikira Maria wa Rozari',
    hr: 'Blažena Djevica Marija od Krunice',
    ht: 'Nòtre-Dam di Wozè',
    la: 'Beatae Mariae Virginis a Rosario'
  },
  'our lady of mount carmel': {
    es: 'Nuestra Señora del Carmen',
    en: 'Our Lady of Mount Carmel',
    pt: 'Nossa Senhora do Carmo',
    it: 'Beata Vergine Maria del Monte Carmelo',
    fr: 'Notre-Dame du Mont-Carmel',
    pl: 'Najświętszej Maryi Panny z Góry Karmel',
    de: 'Unsere Liebe Frau auf dem Berge Karmel',
    tl: 'Mahal na Birhen ng Bundok Karmelo',
    ko: '카르멜 산의 복되신 동정 마리아',
    vi: 'Đức Mẹ Núi Cát Minh',
    ml: 'കർമ്മല മാതാവ്',
    id: 'Santa Perawan Maria dari Gunung Karmel',
    sw: 'Bikira Maria wa Mlima Karmeli',
    hr: 'Blažena Djevica Marija od Gore Karmela (Gospa Karmelska)',
    ht: 'Nòtre-Dam Mont-Karmèl',
    la: 'Beatae Mariae Virginis de Monte Carmelo'
  },
  'our lady of sorrows': {
    es: 'Nuestra Señora de los Dolores',
    en: 'Our Lady of Sorrows',
    pt: 'Nossa Senhora das Dores',
    it: 'Beata Vergine Maria Addolorata',
    fr: 'Notre-Dame des Douleurs',
    pl: 'Najświętszej Maryi Panny Bolesnej',
    de: 'Gedächtnis der Schmerzen Mariens',
    tl: 'Mahal na Birhen ng Hapis',
    ko: '고통의 성모 마리아 기념일',
    vi: 'Đức Mẹ Sầu Bi',
    ml: 'വ്യാകുലമാതാവ്',
    id: 'Santa Perawan Maria Berdukacita',
    sw: 'Bikira Maria wa Mateso',
    hr: 'Blažena Djevica Marija Žalosna (Gospa Žalosna)',
    ht: 'Nòtre-Dam Doulè yo',
    la: 'Beatae Mariae Virginis Perdolentis'
  },
  'our lady of lourdes': {
    es: 'Nuestra Señora de Lourdes',
    en: 'Our Lady of Lourdes',
    pt: 'Nossa Senhora de Lourdes',
    it: 'Nostra Signora di Lourdes',
    fr: 'Notre-Dame de Lourdes',
    pl: 'Najświętszej Maryi Panny z Lourdes',
    de: 'Unsere Liebe Frau in Lourdes',
    tl: 'Mahal na Birhen ng Lourdes',
    ko: '루르드의 복되신 동정 마리아',
    vi: 'Đức Mẹ Lộ Đức',
    ml: 'ലൂർദ് മാതാവ്',
    id: 'Santa Perawan Maria dari Lourdes',
    sw: 'Bikira Maria wa Lourdes',
    hr: 'Blažena Djevica Marija Lurdska (Gospa Lurdska)',
    ht: 'Nòtre-Dam de Loud',
    la: 'Beatae Mariae Virginis de Lourdes'
  },
  'our lady of guadalupe': {
    es: 'Nuestra Señora de Guadalupe',
    en: 'Our Lady of Guadalupe',
    pt: 'Nossa Senhora de Guadalupe',
    it: 'Nostra Signora di Guadalupe',
    fr: 'Notre-Dame de Guadalupe',
    pl: 'Najświętszej Maryi Panny z Guadalupe',
    de: 'Unsere Liebe Frau von Guadalupe',
    tl: 'Mahal na Birhen ng Guadalupe',
    ko: '과달루페의 복되신 동정 마리아',
    vi: 'Đức Mẹ Guadalupe',
    ml: 'ഗ്വാഡലൂപ്പ മാതാവ്',
    id: 'Santa Perawan Maria dari Guadalupe',
    sw: 'Bikira Maria wa Guadalupe',
    hr: 'Blažena Djevica Marija Guadalupska',
    ht: 'Nòtre-Dam de Gwadaloup',
    la: 'Beatae Mariae Virginis de Guadalupe'
  },
  'saint joseph, spouse of the blessed virgin mary': {
    es: 'San José, Esposo de la Santísima Virgen María',
    en: 'Saint Joseph, Spouse of the Blessed Virgin Mary',
    pt: 'São José, Esposo da Bem-aventurada Virgem Maria',
    it: 'San Giuseppe, Sposo della Beata Vergine Maria',
    fr: 'Saint Joseph, Époux de la Bienheureuse Vierge Marie',
    pl: 'Świętego Józefa, Oblubieńca Najświętszej Maryi Panny',
    de: 'Heiliger Josef, Bräutigam der Gottesmutter Maria',
    tl: 'San Jose, Kabiyak ng Mahal na Birheng Maria',
    ko: '복되신 동정 마리아의 배필 성 요셉 대축일',
    vi: 'Thánh Giuse, Bạn Trăm Năm Đức Trinh Nữ Maria',
    ml: 'പരിശുദ്ധ കന്യാമറിയത്തിന്റെ ഭർത്താവായ വിശുദ്ധ യൗസേപ്പിതാവ്',
    id: 'Santo Yosef, Suami Santa Perawan Maria',
    sw: 'Mtakatifu Yosefu, Mume wa Bikira Maria',
    hr: 'Sveti Josip, Zaručnik Blažene Djevice Marije',
    ht: 'Sen Jozèf, Mari Vyèj Mari',
    la: 'Sancti Ioseph Sponsi Beatae Mariae Virginis'
  },
  'saint joseph the worker': {
    es: 'San José Obrero',
    en: 'Saint Joseph the Worker',
    pt: 'São José Operário',
    it: 'San Giuseppe Lavoratore',
    fr: 'Saint Joseph Artisan',
    pl: 'Świętego Józefa Rzemieślnika',
    de: 'Heiliger Josef der Arbeiter',
    tl: 'San Jose Manggagawa',
    ko: '노동자 성 요셉 기념일',
    vi: 'Thánh Giuse Thợ',
    ml: 'തൊഴിലാളിയായ വിശുദ്ധ യൗസേപ്പിതാവ്',
    id: 'Santo Yosef Pekerja',
    sw: 'Mtakatifu Yosefu Mfanyakazi',
    hr: 'Sveti Josip Radnik',
    ht: 'Sen Jozèf Travayè',
    la: 'Sancti Ioseph Opificis'
  }
};

const QUALIFIERS_ES: [RegExp, string][] = [
  [/\bvirgin and doctor(?:\s+of\s+the\s+church)?\b/gi, 'virgen y doctora de la Iglesia'],
  [/\bbishop and doctor(?:\s+of\s+the\s+church)?\b/gi, 'obispo y doctor de la Iglesia'],
  [/\bpriest and doctor(?:\s+of\s+the\s+church)?\b/gi, 'presbítero y doctor de la Iglesia'],
  [/\bdoctor of the church\b/gi, 'doctor de la Iglesia'],
  [/\bdoctor\b/gi, 'doctor de la Iglesia'],
  [/\bpope and martyr\b/gi, 'papa y mártir'],
  [/\bbishop and martyr\b/gi, 'obispo y mártir'],
  [/\bpriest and martyr\b/gi, 'presbítero y mártir'],
  [/\bdeacon and martyr\b/gi, 'diácono y mártir'],
  [/\bvirgin and martyr\b/gi, 'virgen y mártir'],
  [/\bapostle and martyr\b/gi, 'apóstol y mártir'],
  [/\band companions, martyrs\b/gi, 'y compañeros, mártires'],
  [/\band companions\b/gi, 'y compañeros'],
  [/\bpope\b/gi, 'papa'],
  [/\bpopes\b/gi, 'papas'],
  [/\bbishop\b/gi, 'obispo'],
  [/\bbishops\b/gi, 'obispos'],
  [/\bpriest\b/gi, 'presbítero'],
  [/\bpriests\b/gi, 'presbíteros'],
  [/\bdeacon\b/gi, 'diácono'],
  [/\bdeacons\b/gi, 'diáconos'],
  [/\bvirgin\b/gi, 'virgen'],
  [/\bvirgins\b/gi, 'vírgenes'],
  [/\bmartyr\b/gi, 'mártir'],
  [/\bmartyrs\b/gi, 'mártires'],
  [/\bapostle\b/gi, 'apóstol'],
  [/\bapostles\b/gi, 'apóstoles'],
  [/\bevangelist\b/gi, 'evangelista'],
  [/\breligious\b/gi, 'religioso/a'],
  [/\babbot\b/gi, 'abad'],
  [/\bmonk\b/gi, 'monje'],
  [/\bhermit\b/gi, 'ermitaño'],
  [/\bking\b/gi, 'rey'],
  [/\bqueen\b/gi, 'reina'],
  [/\bwidow\b/gi, 'viuda'],
  [/\bpastor\b/gi, 'pastor']
];

const SAINTS_NAMES_ES: [RegExp, string][] = [
  [/\bCallistus I\b/gi, 'Calixto I'],
  [/\bTeresa of Jesus\b/gi, 'Teresa de Jesús'],
  [/\bThérèse of the Child Jesus\b/gi, 'Teresa del Niño Jesús'],
  [/\bTherese of the Child Jesus\b/gi, 'Teresa del Niño Jesús'],
  [/\bFrancis of Assisi\b/gi, 'Francisco de Asís'],
  [/\bFrancis Xavier\b/gi, 'Francisco Javier'],
  [/\bFrancis de Sales\b/gi, 'Francisco de Sales'],
  [/\bIgnatius of Antioch\b/gi, 'Ignacio de Antioquía'],
  [/\bIgnatius of Loyola\b/gi, 'Ignacio de Loyola'],
  [/\bJohn Paul II\b/gi, 'Juan Pablo II'],
  [/\bJohn XXIII\b/gi, 'Juan XXIII'],
  [/\bJohn of the Cross\b/gi, 'Juan de la Cruz'],
  [/\bJohn the Baptist\b/gi, 'Juan Bautista'],
  [/\bJohn the Evangelist\b/gi, 'Juan Evangelista'],
  [/\bJohn Chrysostom\b/gi, 'Juan Crisóstomo'],
  [/\bJohn Bosco\b/gi, 'Juan Bosco'],
  [/\bJohn Vianney\b/gi, 'Juan María Vianney'],
  [/\bSimon and Saint Jude\b/gi, 'Simón y San Judas Tadeo'],
  [/\bSimon and Jude\b/gi, 'Simón y Judas Tadeo'],
  [/\bThomas Aquinas\b/gi, 'Tomás de Aquino'],
  [/\bThomas Becket\b/gi, 'Tomás Becket'],
  [/\bThomas More\b/gi, 'Tomás Moro'],
  [/\bVincent de Paul\b/gi, 'Vicente de Paúl'],
  [/\bGregory the Great\b/gi, 'Gregorio Magno'],
  [/\bLeo the Great\b/gi, 'León Magno'],
  [/\bAlbert the Great\b/gi, 'Alberto Magno'],
  [/\bMartin of Tours\b/gi, 'Martín de Tours'],
  [/\bMartin de Porres\b/gi, 'Martín de Porres'],
  [/\bAnthony of Padua\b/gi, 'Antonio de Padua'],
  [/\bAloysius Gonzaga\b/gi, 'Luis Gonzaga'],
  [/\bPius X\b/gi, 'Pío X'],
  [/\bPio of Pietrelcina\b/gi, 'Pío de Pietrelcina'],
  [/\bPadre Pio\b/gi, 'Padre Pío'],
  [/\bMaximilian Mary Kolbe\b/gi, 'Maximiliano María Kolbe'],
  [/\bMaximilian Kolbe\b/gi, 'Maximiliano Kolbe'],
  [/\bCharles Borromeo\b/gi, 'Carlos Borromeo'],
  [/\bCatherine of Siena\b/gi, 'Catalina de Siena'],
  [/\bRose of Lima\b/gi, 'Rosa de Lima'],
  [/\bRita of Cascia\b/gi, 'Rita de Casia'],
  [/\bFaustina Kowalska\b/gi, 'Faustina Kowalska'],
  [/\bMargaret Mary Alacoque\b/gi, 'Margarita María de Alacoque'],
  [/\bJane Frances de Chantal\b/gi, 'Juana Francisca de Chantal'],
  [/\bAngela Merici\b/gi, 'Ángela de Mérici'],
  [/\bMaria Goretti\b/gi, 'María Goretti'],
  [/\bTeresa Benedicta of the Cross\b/gi, 'Teresa Benedicta de la Cruz'],
  [/\bElizabeth of Hungary\b/gi, 'Isabel de Hungría'],
  [/\bElizabeth of Portugal\b/gi, 'Isabel de Portugal'],
  [/\bFrances of Rome\b/gi, 'Francisca Romana'],
  [/\bMary Magdalene\b/gi, 'María Magdalena'],
  [/\bHedwig\b/gi, 'Eduvigis'],
  [/\bRomuald\b/gi, 'Romualdo'],
  [/\bLuke\b/gi, 'Lucas'],
  [/\bMark\b/gi, 'Marcos'],
  [/\bMatthew\b/gi, 'Mateo'],
  [/\bPeter\b/gi, 'Pedro'],
  [/\bPaul\b/gi, 'Pablo'],
  [/\bJames\b/gi, 'Santiago'],
  [/\bAndrew\b/gi, 'Andrés'],
  [/\bPhilip\b/gi, 'Felipe'],
  [/\bBartholomew\b/gi, 'Bartolomé'],
  [/\bMatthias\b/gi, 'Matías'],
  [/\bStephen\b/gi, 'Esteban'],
  [/\bLawrence\b/gi, 'Lorenzo'],
  [/\bVincent\b/gi, 'Vicente'],
  [/\bAugustine\b/gi, 'Agustín'],
  [/\bJerome\b/gi, 'Jerónimo'],
  [/\bAmbrose\b/gi, 'Ambrosio'],
  [/\bBenedict\b/gi, 'Benito'],
  [/\bDominic\b/gi, 'Domingo de Guzmán'],
  [/\bPatrick\b/gi, 'Patricio'],
  [/\bGeorge\b/gi, 'Jorge'],
  [/\bBarnabas\b/gi, 'Bernabé'],
  [/\bBernard\b/gi, 'Bernardo'],
  [/\bBonaventure\b/gi, 'Buenaventura'],
  [/\bJustin\b/gi, 'Justino'],
  [/\bPolycarp\b/gi, 'Policarpo'],
  [/\bIrenaeus\b/gi, 'Ireneo'],
  [/\bCyprian\b/gi, 'Cipriano'],
  [/\bCornelius\b/gi, 'Cornelio'],
  [/\bStanislaus\b/gi, 'Estanislao'],
  [/\bNicholas\b/gi, 'Nicolás'],
  [/\bLucy\b/gi, 'Lucía'],
  [/\bAgnes\b/gi, 'Inés'],
  [/\bAgatha\b/gi, 'Águeda'],
  [/\bCecilia\b/gi, 'Cecilia'],
  [/\bScholastica\b/gi, 'Escolástica'],
  [/\bClare\b/gi, 'Clara'],
  [/\bMonica\b/gi, 'Mónica'],
  [/\bMartha\b/gi, 'Marta'],
  [/\bBridget\b/gi, 'Brígida'],
  [/\bTimothy\b/gi, 'Timoteo'],
  [/\bTitus\b/gi, 'Tito']
];

export function translateCelebrationTitle(title: string, locale: string = 'es'): string {
  if (!title) return '';
  if (locale === 'en') return title;

  let clean = title.trim();

  // 1. Direct match with universal feasts dictionary
  const lower = clean.toLowerCase();
  const directMatch = FEASTS_TRANSLATIONS[lower];
  if (directMatch) {
    return directMatch[locale] || directMatch.en || clean;
  }

  // 2. Weekdays in Ordinary Time
  const ordWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+(?:in|of)\s+Ordinary\s+Time$/i);
  if (ordWeekdayMatch) {
    const rawDay = ordWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.en || ordWeekdayMatch[1];
    const n = ordWeekdayMatch[2];
    switch (locale) {
      case 'es': return `${day} de la ${n}ª semana del Tiempo Ordinario`;
      case 'pt': return `${day} da ${n}ª semana do Tempo Comum`;
      case 'it': return `${day} della ${n}ª settimana del Tempo Ordinario`;
      case 'fr': return `${day} de la ${n}e semaine du Temps Ordinaire`;
      case 'pl': return `${day} ${n}. tygodnia Zwykłego`;
      case 'de': return `${day} der ${n}. Woche im Jahreskreis`;
      case 'tl': return `${day} ng ika-${n} linggo sa Karaniwang Panahon`;
      case 'ko': return `연중 제${n}주간 ${day}`;
      case 'vi': return `${day} tuần ${n} Mùa Thường Niên`;
      case 'ml': return `ആണ്ടുവട്ടം ${n}-ാം വാരം - ${day}`;
      case 'id': return `${day}, Pekan Biasa ke-${n}`;
      case 'sw': return `${day}, Juma la ${n} la Mwaka`;
      case 'hr': return `${day}, ${n}. tjedan kroz godinu`;
      case 'ht': return `${day} nan ${n}yèm semèn Tan Òdinè`;
      case 'la': return `${day} Hebdomadae ${n} per Annum`;
      default: return clean;
    }
  }

  // 3. Weekdays in Advent
  const advWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+of\s+Advent$/i);
  if (advWeekdayMatch) {
    const rawDay = advWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.en || advWeekdayMatch[1];
    const n = advWeekdayMatch[2];
    switch (locale) {
      case 'es': return `${day} de la ${n}ª semana de Adviento`;
      case 'pt': return `${day} da ${n}ª semana do Advento`;
      case 'it': return `${day} della ${n}ª settimana di Avvento`;
      case 'fr': return `${day} de la ${n}e semaine de l'Avent`;
      case 'pl': return `${day} ${n}. tygodnia Adwentu`;
      case 'de': return `${day} der ${n}. Adventswoche`;
      case 'tl': return `${day} ng ika-${n} linggo ng Adbiyento`;
      case 'ko': return `대림 제${n}주간 ${day}`;
      case 'vi': return `${day} tuần ${n} Mùa Vọng`;
      case 'ml': return `ആഗമനകാലം ${n}-ാം വാരം - ${day}`;
      case 'id': return `${day}, Pekan Adven ke-${n}`;
      case 'sw': return `${day}, Juma la ${n} la Majilio`;
      case 'hr': return `${day}, ${n}. tjedan Došašća`;
      case 'ht': return `${day} nan ${n}yèm semèn Avan`;
      case 'la': return `${day} Hebdomadae ${n} Adventus`;
      default: return clean;
    }
  }

  // 4. Weekdays in Lent
  const lentWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+of\s+Lent$/i);
  if (lentWeekdayMatch) {
    const rawDay = lentWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.en || lentWeekdayMatch[1];
    const n = lentWeekdayMatch[2];
    switch (locale) {
      case 'es': return `${day} de la ${n}ª semana de Cuaresma`;
      case 'pt': return `${day} da ${n}ª semana da Quaresma`;
      case 'it': return `${day} della ${n}ª settimana di Quaresima`;
      case 'fr': return `${day} de la ${n}e semaine de Carême`;
      case 'pl': return `${day} ${n}. tygodnia Wielkiego Postu`;
      case 'de': return `${day} der ${n}. Fastenwoche`;
      case 'tl': return `${day} ng ika-${n} linggo ng Kuwaresma`;
      case 'ko': return `사순 제${n}주간 ${day}`;
      case 'vi': return `${day} tuần ${n} Mùa Chay`;
      case 'ml': return `തപസ്സുകാലം ${n}-ാം വാരം - ${day}`;
      case 'id': return `${day}, Pekan Prapaskah ke-${n}`;
      case 'sw': return `${day}, Juma la ${n} la Kwaresima`;
      case 'hr': return `${day}, ${n}. korizmeni tjedan`;
      case 'ht': return `${day} nan ${n}yèm semèn Karèm`;
      case 'la': return `${day} Hebdomadae ${n} Quadragesimae`;
      default: return clean;
    }
  }

  // 5. Weekdays in Easter
  const easterWeekdayMatch = clean.match(/^(\w+)(?:,\s*|\s+of\s+the\s+)(\d+)(?:st|nd|rd|th)?\s+week\s+of\s+Easter$/i);
  if (easterWeekdayMatch) {
    const rawDay = easterWeekdayMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.en || easterWeekdayMatch[1];
    const n = easterWeekdayMatch[2];
    switch (locale) {
      case 'es': return `${day} de la ${n}ª semana de Pascua`;
      case 'pt': return `${day} da ${n}ª semana da Páscoa`;
      case 'it': return `${day} della ${n}ª settimana di Pasqua`;
      case 'fr': return `${day} de la ${n}e semaine de Pâques`;
      case 'pl': return `${day} ${n}. tygodnia Wielkanocnego`;
      case 'de': return `${day} der ${n}. Osterwoche`;
      case 'tl': return `${day} ng ika-${n} linggo ng Pasko ng Muling Pagkabuhay`;
      case 'ko': return `부활 제${n}주간 ${day}`;
      case 'vi': return `${day} tuần ${n} Mùa Phục Sinh`;
      case 'ml': return `പെസഹാക്കാലം ${n}-ാം വാരം - ${day}`;
      case 'id': return `${day}, Pekan Paskah ke-${n}`;
      case 'sw': return `${day}, Juma la ${n} la Pasaka`;
      case 'hr': return `${day}, ${n}. vazmeni tjedan`;
      case 'ht': return `${day} nan ${n}yèm semèn Pak`;
      case 'la': return `${day} Hebdomadae ${n} Paschalis`;
      default: return clean;
    }
  }

  // 6. Sundays
  const ordSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+(?:in|of)\s+Ordinary\s+Time$/i);
  if (ordSundayMatch) {
    const n = ordSundayMatch[1];
    switch (locale) {
      case 'es': return `${n}º Domingo del Tiempo Ordinario`;
      case 'pt': return `${n}º Domingo do Tempo Comum`;
      case 'it': return `${n}ª Domenica del Tempo Ordinario`;
      case 'fr': return `${n}e Dimanche du Temps Ordinaire`;
      case 'pl': return `${n}. Niedziela Zwykła`;
      case 'de': return `${n}. Sonntag im Jahreskreis`;
      case 'tl': return `Ika-${n} Linggo sa Karaniwang Panahon`;
      case 'ko': return `연중 제${n}주일`;
      case 'vi': return `Chúa Nhật ${n} Thường Niên`;
      case 'ml': return `ആണ്ടുവട്ടത്തിലെ ${n}-ാം ഞായർ`;
      case 'id': return `Hari Minggu Biasa ke-${n}`;
      case 'sw': return `Dominika ya ${n} ya Mwaka`;
      case 'hr': return `${n}. nedjelja kroz godinu`;
      case 'ht': return `${n}yèm Dimanch nan Tan Òdinè`;
      case 'la': return `Dominica ${n} per Annum`;
      default: return clean;
    }
  }

  const advSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+of\s+Advent$/i);
  if (advSundayMatch) {
    const n = advSundayMatch[1];
    switch (locale) {
      case 'es': return `${n}º Domingo de Adviento`;
      case 'pt': return `${n}º Domingo do Advento`;
      case 'it': return `${n}ª Domenica di Avvento`;
      case 'fr': return `${n}e Dimanche de l'Avent`;
      case 'pl': return `${n}. Niedziela Adwentu`;
      case 'de': return `${n}. Adventssonntag`;
      case 'tl': return `Ika-${n} Linggo ng Adbiyento`;
      case 'ko': return `대림 제${n}주일`;
      case 'vi': return `Chúa Nhật ${n} Mùa Vọng`;
      case 'ml': return `ആഗമനകാലത്തിലെ ${n}-ാം ഞായർ`;
      case 'id': return `Hari Minggu Adven ke-${n}`;
      case 'sw': return `Dominika ya ${n} ya Majilio`;
      case 'hr': return `${n}. nedjelja Došašća`;
      case 'ht': return `${n}yèm Dimanch Avan`;
      case 'la': return `Dominica ${n} Adventus`;
      default: return clean;
    }
  }

  const lentSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+of\s+Lent$/i);
  if (lentSundayMatch) {
    const n = lentSundayMatch[1];
    switch (locale) {
      case 'es': return `${n}º Domingo de Cuaresma`;
      case 'pt': return `${n}º Domingo da Quaresma`;
      case 'it': return `${n}ª Domenica di Quaresima`;
      case 'fr': return `${n}e Dimanche de Carême`;
      case 'pl': return `${n}. Niedziela Wielkiego Postu`;
      case 'de': return `${n}. Fastensonntag`;
      case 'tl': return `Ika-${n} Linggo ng Kuwaresma`;
      case 'ko': return `사순 제${n}주일`;
      case 'vi': return `Chúa Nhật ${n} Mùa Chay`;
      case 'ml': return `തപസ്സുകാലത്തിലെ ${n}-ാം ഞായർ`;
      case 'id': return `Hari Minggu Prapaskah ke-${n}`;
      case 'sw': return `Dominika ya ${n} ya Kwaresima`;
      case 'hr': return `${n}. korizmena nedjelja`;
      case 'ht': return `${n}yèm Dimanch Karèm`;
      case 'la': return `Dominica ${n} Quadragesimae`;
      default: return clean;
    }
  }

  const easterSundayMatch = clean.match(/^(\d+)(?:st|nd|rd|th)?\s+Sunday\s+of\s+Easter$/i);
  if (easterSundayMatch) {
    const n = easterSundayMatch[1];
    switch (locale) {
      case 'es': return `${n}º Domingo de Pascua`;
      case 'pt': return `${n}º Domingo da Páscoa`;
      case 'it': return `${n}ª Domenica di Pasqua`;
      case 'fr': return `${n}e Dimanche de Pâques`;
      case 'pl': return `${n}. Niedziela Wielkanocna`;
      case 'de': return `${n}. Sonntag der Osterzeit`;
      case 'tl': return `Ika-${n} Linggo ng Pasko ng Muling Pagkabuhay`;
      case 'ko': return `부활 제${n}주일`;
      case 'vi': return `Chúa Nhật ${n} Phục Sinh`;
      case 'ml': return `പെസഹാക്കാലത്തിലെ ${n}-ാം ഞായർ`;
      case 'id': return `Hari Minggu Paskah ke-${n}`;
      case 'sw': return `Dominika ya ${n} ya Pasaka`;
      case 'hr': return `${n}. vazmena nedjelja`;
      case 'ht': return `${n}yèm Dimanch Pak`;
      case 'la': return `Dominica ${n} Paschae`;
      default: return clean;
    }
  }

  // 7. Days after Ash Wednesday
  const afterAshMatch = clean.match(/^(\w+)\s+after\s+Ash\s+Wednesday$/i);
  if (afterAshMatch) {
    const rawDay = afterAshMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.en || afterAshMatch[1];
    switch (locale) {
      case 'es': return `${day} después de Ceniza`;
      case 'pt': return `${day} depois das Cinzas`;
      case 'it': return `${day} dopo le Ceneri`;
      case 'fr': return `${day} après les Cendres`;
      case 'pl': return `${day} po Popielcu`;
      case 'de': return `${day} nach Aschermittwoch`;
      case 'tl': return `${day} pagkatapos ng Miyerkules ng Abo`;
      case 'ko': return `재의 수요일 다음 ${day}`;
      case 'vi': return `${day} sau Thứ Tư Lễ Tro`;
      case 'ml': return `വിഭൂതി ബുധനു ശേഷമുള്ള ${day}`;
      case 'id': return `${day} sesudah Rabu Abu`;
      case 'sw': return `${day} baada ya Jumatano ya Majivu`;
      case 'hr': return `${day} nakon Pepelnice`;
      case 'ht': return `${day} apre Mèkredi Sann`;
      case 'la': return `${day} post Cineres`;
      default: return clean;
    }
  }

  // 8. Easter octave
  const easterOctaveMatch = clean.match(/^Easter\s+(\w+)$/i);
  if (easterOctaveMatch) {
    const rawDay = easterOctaveMatch[1].toLowerCase();
    const day = LITURGICAL_WEEKDAYS[rawDay]?.[locale] || LITURGICAL_WEEKDAYS[rawDay]?.en || easterOctaveMatch[1];
    switch (locale) {
      case 'es': return `${day} de la Octava de Pascua`;
      case 'pt': return `${day} na Oitava da Páscoa`;
      case 'it': return `${day} nell'Ottava di Pasqua`;
      case 'fr': return `${day} dans l'Octave de Pâques`;
      case 'pl': return `${day} w Oktawie Wielkanocnej`;
      case 'de': return `${day} in der Osteroktav`;
      case 'tl': return `${day} sa Walong-Araw ng Pasko ng Pagkabuhay`;
      case 'ko': return `부활 팔일축제 ${day}`;
      case 'vi': return `${day} trong Tuần Bát Nhật Phục Sinh`;
      case 'ml': return `പെസഹാ എട്ടുനോമ്പിലെ ${day}`;
      case 'id': return `${day} dalam Oktaf Paskah`;
      case 'sw': return `${day} katika Oktava ya Pasaka`;
      case 'hr': return `${day} u Vazmenoj osmini`;
      case 'ht': return `${day} nan Oktav Pak`;
      case 'la': return `${day} infra octavam Paschae`;
      default: return clean;
    }
  }

  // 9. Prefixes like "Memorial of", "Feast of", "Solemnity of"
  let prefix = '';
  const prefixMemorialMap: Record<string, string> = {
    es: 'Memoria de ', en: 'Memorial of ', pt: 'Memória de ', it: 'Memoria di ', fr: 'Mémoire de ', pl: 'Wspomnienie ',
    de: 'Gedenktag ', tl: 'Paggunita kay ', ko: '기념일: ', vi: 'Lễ nhớ ', ml: 'ഓർമ്മത്തിരുനാൾ: ',
    id: 'Peringatan ', sw: 'Kumbukumbu ya ', hr: 'Spomendan: ', ht: 'Memwa ', la: 'Memoria '
  };
  const prefixFeastMap: Record<string, string> = {
    es: 'Fiesta de ', en: 'Feast of ', pt: 'Festa de ', it: 'Festa di ', fr: 'Fête de ', pl: 'Święto ',
    de: 'Fest ', tl: 'Kapistahan ni ', ko: '축일: ', vi: 'Lễ kính ', ml: 'തിരുനാൾ: ',
    id: 'Pesta ', sw: 'Sikukuu ya ', hr: 'Blagdan: ', ht: 'Fèt ', la: 'Festum '
  };
  const prefixSolemnityMap: Record<string, string> = {
    es: 'Solemnidad de ', en: 'Solemnity of ', pt: 'Solenidade de ', it: 'Solennità di ', fr: 'Solennité de ', pl: 'Uroczystość ',
    de: 'Hochfest ', tl: 'Dakilang Kapistahan ni ', ko: '대축일: ', vi: 'Lễ trọng ', ml: 'മഹാതിരുനാൾ: ',
    id: 'Hari Raya ', sw: 'Sherehe ya ', hr: 'Svetkovina: ', ht: 'Solanite ', la: 'Sollemnitas '
  };

  if (/^Memorial of /i.test(clean)) {
    prefix = prefixMemorialMap[locale] || prefixMemorialMap.en;
    clean = clean.replace(/^Memorial of /i, '');
  } else if (/^Feast of /i.test(clean)) {
    prefix = prefixFeastMap[locale] || prefixFeastMap.en;
    clean = clean.replace(/^Feast of /i, '');
  } else if (/^Solemnity of /i.test(clean)) {
    prefix = prefixSolemnityMap[locale] || prefixSolemnityMap.en;
    clean = clean.replace(/^Solemnity of /i, '');
  }

  // 10. Split compound celebrations with ", or "
  if (clean.includes(', or ')) {
    const orMap: Record<string, string> = {
      es: ' o ', en: ' or ', pt: ' ou ', it: ' o ', fr: ' ou ', pl: ' lub ',
      de: ' oder ', tl: ' o ', ko: ' 또는 ', vi: ' hoặc ', ml: ' അല്ലെങ്കിൽ ',
      id: ' atau ', sw: ' au ', hr: ' ili ', ht: ' oswa ', la: ' vel '
    };
    const separator = orMap[locale] || orMap.en;
    return prefix + clean.split(', or ').map(part => translateCelebrationTitle(part, locale)).join(separator);
  }

  // 11. Translate Saint names and Qualifiers
  let trans = clean;
  if (locale === 'es') {
    for (const [pattern, repl] of QUALIFIERS_ES) {
      trans = trans.replace(pattern, repl);
    }
    for (const [pattern, repl] of SAINTS_NAMES_ES) {
      trans = trans.replace(pattern, repl);
    }

    trans = trans.replace(/\bSaints\b/g, 'Santos');
    const femaleSaintsRegex = /\bSaint\s+(Teresa|Thérèse|Catalina|Catherine|Inés|Agnes|Clara|Clare|Lucía|Lucy|Cecilia|Águeda|Agatha|Mónica|Monica|Escolástica|Scholastica|Rosa|Rose|Rita|Marta|Martha|María|Mary|Isabel|Elizabeth|Eduvigis|Hedwig|Brígida|Bridget|Faustina|Gianna|Ángela|Angela|Margarita|Margaret|Juana|Jane|Francisca|Frances)\b/g;
    trans = trans.replace(femaleSaintsRegex, 'Santa $1');
    trans = trans.replace(/\bSaint\s+(Domingo|Tomás|Thomas|Toribio)\b/g, 'Santo $1');
    trans = trans.replace(/\bSaint\s+/g, 'San ');
    trans = trans.replace(/\bSt\.\s+/g, 'San ');
    trans = trans.replace(/\s+or\s+/g, ' o ');
  } else if (locale === 'pt') {
    trans = trans.replace(/\bSaint\s+/g, 'São ')
      .replace(/\bSaints\s+/g, 'Santos ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'bispo')
      .replace(/\bpriest\b/gi, 'presbítero')
      .replace(/\bvirgin\b/gi, 'virgem')
      .replace(/\bmartyr\b/gi, 'mártir')
      .replace(/\bdoctor\b/gi, 'doutor');
  } else if (locale === 'it') {
    trans = trans.replace(/\bSaint\s+/g, 'San ')
      .replace(/\bSaints\s+/g, 'Santi ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'vescovo')
      .replace(/\bpriest\b/gi, 'sacerdote')
      .replace(/\bvirgin\b/gi, 'vergine')
      .replace(/\bmartyr\b/gi, 'martire')
      .replace(/\bdoctor\b/gi, 'dottore');
  } else if (locale === 'fr') {
    trans = trans.replace(/\bSaint\s+/g, 'Saint ')
      .replace(/\bSaints\s+/g, 'Saints ')
      .replace(/\bpope\b/gi, 'pape')
      .replace(/\bbishop\b/gi, 'évêque')
      .replace(/\bpriest\b/gi, 'prêtre')
      .replace(/\bvirgin\b/gi, 'vierge')
      .replace(/\bmartyr\b/gi, 'martyr')
      .replace(/\bdoctor\b/gi, 'docteur');
  } else if (locale === 'pl') {
    trans = trans.replace(/\bSaint\s+/g, 'Świętego ')
      .replace(/\bSaints\s+/g, 'Świętych ')
      .replace(/\bpope\b/gi, 'papieża')
      .replace(/\bbishop\b/gi, 'biskupa')
      .replace(/\bpriest\b/gi, 'prezbitera')
      .replace(/\bvirgin\b/gi, 'dziewicy')
      .replace(/\bmartyr\b/gi, 'męczennika')
      .replace(/\bdoctor\b/gi, 'doktora');
  } else if (locale === 'de') {
    trans = trans.replace(/\bSaint\s+/g, 'Hl. ')
      .replace(/\bSaints\s+/g, 'Hll. ')
      .replace(/\bpope\b/gi, 'Papst')
      .replace(/\bbishop\b/gi, 'Bischof')
      .replace(/\bpriest\b/gi, 'Priester')
      .replace(/\bvirgin\b/gi, 'Jungfrau')
      .replace(/\bmartyr\b/gi, 'Märtyrer')
      .replace(/\bdoctor of the church\b/gi, 'Kirchenlehrer')
      .replace(/\bdoctor\b/gi, 'Kirchenlehrer');
  } else if (locale === 'tl') {
    trans = trans.replace(/\bSaint\s+/g, 'San ')
      .replace(/\bSaints\s+/g, 'Mga Banal na ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'obispo')
      .replace(/\bpriest\b/gi, 'pari')
      .replace(/\bvirgin\b/gi, 'birhen')
      .replace(/\bmartyr\b/gi, 'martir')
      .replace(/\bdoctor of the church\b/gi, 'pantas ng Simbahan')
      .replace(/\bdoctor\b/gi, 'pantas ng Simbahan');
  } else if (locale === 'ko') {
    trans = trans.replace(/\bSaint\s+/g, '성 ')
      .replace(/\bSaints\s+/g, '성 ')
      .replace(/\bpope\b/gi, '교황')
      .replace(/\bbishop\b/gi, '주교')
      .replace(/\bpriest\b/gi, '사제')
      .replace(/\bvirgin\b/gi, '동정녀')
      .replace(/\bmartyr\b/gi, '순교자')
      .replace(/\bdoctor of the church\b/gi, '교회학자')
      .replace(/\bdoctor\b/gi, '교회학자');
  } else if (locale === 'vi') {
    trans = trans.replace(/\bSaint\s+/g, 'Thánh ')
      .replace(/\bSaints\s+/g, 'Các Thánh ')
      .replace(/\bpope\b/gi, 'Giáo hoàng')
      .replace(/\bbishop\b/gi, 'Giám mục')
      .replace(/\bpriest\b/gi, 'Linh mục')
      .replace(/\bvirgin\b/gi, 'Trinh nữ')
      .replace(/\bmartyr\b/gi, 'Tử đạo')
      .replace(/\bdoctor of the church\b/gi, 'Tiến sĩ Hội Thánh')
      .replace(/\bdoctor\b/gi, 'Tiến sĩ Hội Thánh');
  } else if (locale === 'ml') {
    trans = trans.replace(/\bSaint\s+/g, 'വിശുദ്ധ ')
      .replace(/\bSaints\s+/g, 'വിശുദ്ധരായ ')
      .replace(/\bpope\b/gi, 'മാർപാപ്പ')
      .replace(/\bbishop\b/gi, 'മെത്രാൻ')
      .replace(/\bpriest\b/gi, 'വൈദികൻ')
      .replace(/\bvirgin\b/gi, 'കന്യക')
      .replace(/\bmartyr\b/gi, 'രക്തസാക്ഷി')
      .replace(/\bdoctor of the church\b/gi, 'സഭാപണ്ഡിതൻ')
      .replace(/\bdoctor\b/gi, 'സഭാപണ്ഡിതൻ');
  } else if (locale === 'id') {
    trans = trans.replace(/\bSaint\s+/g, 'Santo ')
      .replace(/\bSaints\s+/g, 'Para Kudus ')
      .replace(/\bpope\b/gi, 'Paus')
      .replace(/\bbishop\b/gi, 'Uskup')
      .replace(/\bpriest\b/gi, 'Imam')
      .replace(/\bvirgin\b/gi, 'Perawan')
      .replace(/\bmartyr\b/gi, 'Martir')
      .replace(/\bdoctor of the church\b/gi, 'Pujangga Gereja')
      .replace(/\bdoctor\b/gi, 'Pujangga Gereja');
  } else if (locale === 'sw') {
    trans = trans.replace(/\bSaint\s+/g, 'Mtakatifu ')
      .replace(/\bSaints\s+/g, 'Watakatifu ')
      .replace(/\bpope\b/gi, 'Papa')
      .replace(/\bbishop\b/gi, 'Askofu')
      .replace(/\bpriest\b/gi, 'Padri')
      .replace(/\bvirgin\b/gi, 'Bikira')
      .replace(/\bmartyr\b/gi, 'Shahidi')
      .replace(/\bdoctor of the church\b/gi, 'Mwalimu wa Kanisa')
      .replace(/\bdoctor\b/gi, 'Mwalimu wa Kanisa');
  } else if (locale === 'hr') {
    trans = trans.replace(/\bSaint\s+/g, 'Sveti ')
      .replace(/\bSaints\s+/g, 'Sveti ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'biskup')
      .replace(/\bpriest\b/gi, 'prezbiter')
      .replace(/\bvirgin\b/gi, 'djevica')
      .replace(/\bmartyr\b/gi, 'mučenik')
      .replace(/\bdoctor of the church\b/gi, 'crkveni naučitelj')
      .replace(/\bdoctor\b/gi, 'crkveni naučitelj');
  } else if (locale === 'ht') {
    trans = trans.replace(/\bSaint\s+/g, 'Sen ')
      .replace(/\bSaints\s+/g, 'Sen yo ')
      .replace(/\bpope\b/gi, 'pap')
      .replace(/\bbishop\b/gi, 'evèk')
      .replace(/\bpriest\b/gi, 'pè')
      .replace(/\bvirgin\b/gi, 'vyèj')
      .replace(/\bmartyr\b/gi, 'mati')
      .replace(/\bdoctor of the church\b/gi, 'doktè Legliz la')
      .replace(/\bdoctor\b/gi, 'doktè Legliz la');
  } else if (locale === 'la') {
    trans = trans.replace(/\b(?:Saint|St\.)\s+/g, 'Sancti ')
      .replace(/\bSaints\s+/g, 'Sanctorum ')
      .replace(/\bpope\b/gi, 'papa')
      .replace(/\bbishop\b/gi, 'episcopus')
      .replace(/\bpriest\b/gi, 'presbyter')
      .replace(/\bvirgin\b/gi, 'virgo')
      .replace(/\bmartyr\b/gi, 'martyr')
      .replace(/\bdoctor of the church\b/gi, 'Ecclesiae doctor')
      .replace(/\bdoctor\b/gi, 'doctor');
  }

  return prefix + trans;
}

/**
 * Obtiene la información litúrgica oficial del día desde Calapi.
 * Devuelve un objeto completamente serializable para componentes cliente.
 */
async function fetchDailyLiturgyFromSource(
  locale: string,
  dateIso: string,
  year: number,
  month: string,
  day: string
): Promise<DailyLiturgy> {
  const parts = dateIso.split('-');
  const today = new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0));
  const formattedDate = formatLiturgicalDate(today, locale, 'UTC');
  const cycle = getLiturgicalCycle(today, locale, true);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const calapiUrl = `http://calapi.inadiutorium.cz/api/v0/en/calendars/default/${year}/${parseInt(month, 10)}/${parseInt(day, 10)}`;

    const res = await fetch(calapiUrl, {
      signal: controller.signal,
      next: { revalidate: 86400 }
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Calapi returned HTTP status ${res.status}`);
    }

    const data = await res.json();
    const celebration = data.celebrations?.[0];
    const optionalCelebration = data.celebrations?.[1];
    const rawColor = celebration?.colour || celebration?.color || 'green';
    const colorKey = normalizeLiturgyColor(rawColor);
    const colorData = LITURGICAL_COLORS[colorKey];
    
    const seasonKey = (data.season || 'ordinary').toLowerCase();
    const seasonName = SEASONS_MAP[seasonKey]?.[locale] || SEASONS_MAP[seasonKey]?.en || SEASONS_MAP.ordinary.en;
    const rawTitle = celebration?.title || seasonName;
    const celebrationTitle = translateCelebrationTitle(rawTitle, locale);
    const celebrationRank = translateRank(celebration?.rank, locale);
    const optionalCelebrationTitle = optionalCelebration?.title
      ? translateCelebrationTitle(optionalCelebration.title, locale)
      : undefined;

    const weekdayName = data.weekday
      ? formatLiturgicalWeekday(today, locale, 'UTC')
      : '';

    return {
      date: data.date || dateIso,
      formattedDate,
      weekdayName,
      season: seasonKey,
      seasonName,
      seasonWeek: data.season_week,
      celebrationTitle,
      celebrationRank,
      optionalCelebrationTitle,
      cycle,
      color: colorKey,
      rawColor,
      hex: colorData.hex,
      rgbBase: colorData.rgbBase,
      haloRgba: colorData.haloRgba,
      haloClass: colorData.haloClass,
      borderClass: colorData.borderClass,
      textClass: colorData.textClass,
      bgClass: colorData.bgClass,
      colorName: colorData.name,
      latinColorName: colorData.latinName,
      theologicalMeaning: colorData.theologicalMeaning,
      spiritualAdvice: colorData.spiritualAdvice
    };
  } catch {
    // Fallback litúrgico robusto y seguro calculado con el Calendario Romano General (Meeus/Jones/Butcher)
    const computedSeason = getLiturgicalSeasonColor(today, true);
    const fallbackColor: LiturgicalColor = computedSeason.color;
    const fallbackSeason = computedSeason.season;

    const colorData = LITURGICAL_COLORS[fallbackColor];
    const seasonName = SEASONS_MAP[fallbackSeason]?.[locale] || SEASONS_MAP[fallbackSeason]?.en || SEASONS_MAP.ordinary.en;
    const isSunday = today.getUTCDay() === 0;
    const celebrationRank = translateRank(isSunday ? 'sunday' : 'weekday', locale);
    const weekdayName = formatLiturgicalWeekday(today, locale, 'UTC');
    const weekdayCapitalized = weekdayName.charAt(0).toUpperCase() + weekdayName.slice(1);
    const celebrationTitle = isSunday ? seasonName : `${weekdayCapitalized} • ${seasonName}`;

    return {
      date: dateIso,
      formattedDate,
      weekdayName,
      season: fallbackSeason,
      seasonName,
      celebrationTitle,
      celebrationRank,
      cycle,
      color: fallbackColor,
      rawColor: fallbackColor,
      hex: colorData.hex,
      rgbBase: colorData.rgbBase,
      haloRgba: colorData.haloRgba,
      haloClass: colorData.haloClass,
      borderClass: colorData.borderClass,
      textClass: colorData.textClass,
      bgClass: colorData.bgClass,
      colorName: colorData.name,
      latinColorName: colorData.latinName,
      theologicalMeaning: colorData.theologicalMeaning,
      spiritualAdvice: colorData.spiritualAdvice
    };
  }
}

const getCachedDailyLiturgy = unstable_cache(
  async (locale: string, dateIso: string, year: number, month: string, day: string) => {
    return fetchDailyLiturgyFromSource(locale, dateIso, year, month, day);
  },
  ['daily_liturgy_cache'],
  { revalidate: 86400, tags: ['liturgy'] }
);

/**
 * Obtiene la información litúrgica oficial del día en la Iglesia Católica desde Calapi + fallback local.
 * Extrae siempre: 1) Tiempo Litúrgico oficial, 2) Color litúrgico (green, purple, red, white, rose), 3) Festividad o Santo del día.
 * Sincroniza con la fecha de la zona horaria local real del dispositivo del usuario.
 */
export async function getDailyLiturgy(locale: string = 'es', targetDate?: Date | string, timeZone?: string): Promise<DailyLiturgy> {
  let year: number;
  let month: string;
  let day: string;

  const isoMatch = typeof targetDate === 'string' ? /^(\d{4})-(\d{2})-(\d{2})/.exec(targetDate.trim()) : null;
  if (isoMatch) {
    year = parseInt(isoMatch[1], 10);
    month = isoMatch[2];
    day = isoMatch[3];
  } else if (targetDate instanceof Date && !isNaN(targetDate.getTime())) {
    if (timeZone) {
      try {
        const parts = new Intl.DateTimeFormat('en-CA', {
          timeZone,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }).formatToParts(targetDate);
        year = parseInt(parts.find(p => p.type === 'year')?.value || String(targetDate.getUTCFullYear()), 10);
        month = parts.find(p => p.type === 'month')?.value || String(targetDate.getUTCMonth() + 1).padStart(2, '0');
        day = parts.find(p => p.type === 'day')?.value || String(targetDate.getUTCDate()).padStart(2, '0');
      } catch {
        year = targetDate.getUTCFullYear();
        month = String(targetDate.getUTCMonth() + 1).padStart(2, '0');
        day = String(targetDate.getUTCDate()).padStart(2, '0');
      }
    } else if (targetDate.getUTCHours() === 12 && targetDate.getUTCMinutes() === 0 && targetDate.getUTCSeconds() === 0) {
      year = targetDate.getUTCFullYear();
      month = String(targetDate.getUTCMonth() + 1).padStart(2, '0');
      day = String(targetDate.getUTCDate()).padStart(2, '0');
    } else {
      year = targetDate.getFullYear();
      month = String(targetDate.getMonth() + 1).padStart(2, '0');
      day = String(targetDate.getDate()).padStart(2, '0');
    }
  } else {
    const now = new Date();
    const tz = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Mexico_City';
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(now);
      year = parseInt(parts.find(p => p.type === 'year')?.value || String(now.getFullYear()), 10);
      month = parts.find(p => p.type === 'month')?.value || String(now.getMonth() + 1).padStart(2, '0');
      day = parts.find(p => p.type === 'day')?.value || String(now.getDate()).padStart(2, '0');
    } catch {
      year = now.getFullYear();
      month = String(now.getMonth() + 1).padStart(2, '0');
      day = String(now.getDate()).padStart(2, '0');
    }
  }

  const dateIso = `${year}-${month}-${day}`;

  return getCachedDailyLiturgy(locale, dateIso, year, month, day);
}

/**
 * Helper puro que calcula la estación litúrgica según el Calendario Romano General
 * para proyectar el halo ambiental sutil detrás del Crucifijo
 * (Morado en Adviento/Cuaresma, Dorado #D4AF37 en Navidad/Pascua, Verde esmeralda profundo en Tiempo Ordinario).
 */
export function getLiturgicalSeasonColor(targetDate: Date = new Date(), useUtc: boolean = false): {
  season: 'advent' | 'lent' | 'christmas' | 'easter' | 'ordinary';
  color: LiturgicalColor;
  hex: string;
  name: Record<string, string>;
  seasonName: Record<string, string>;
} {
  const year = useUtc ? targetDate.getUTCFullYear() : targetDate.getFullYear();
  const monthIdx = useUtc ? targetDate.getUTCMonth() : targetDate.getMonth();
  const dayNum = useUtc ? targetDate.getUTCDate() : targetDate.getDate();
  const date = new Date(year, monthIdx, dayNum);

  // Algoritmo Meeus/Jones/Butcher para Domingo de Pascua Gregoriano
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const easterMonth = Math.floor((h + l - 7 * m + 114) / 31) - 1; // 0-indexed (2=Marzo, 3=Abril)
  const easterDay = ((h + l - 7 * m + 114) % 31) + 1;
  const easterSunday = new Date(year, easterMonth, easterDay);

  // Cuaresma: Miércoles de Ceniza (46 días antes) hasta Sábado Santo
  const ashWednesday = new Date(easterSunday);
  ashWednesday.setDate(easterSunday.getDate() - 46);
  const holySaturday = new Date(easterSunday);
  holySaturday.setDate(easterSunday.getDate() - 1);

  // Pascua: Domingo de Resurrección hasta Domingo de Pentecostés (49 días después)
  const pentecost = new Date(easterSunday);
  pentecost.setDate(easterSunday.getDate() + 49);

  // Adviento: 4 domingos antes de Navidad (Nov/Dic)
  const christmas = new Date(year, 11, 25);
  const christmasDayOfWeek = christmas.getDay();
  const fourthSundayAdvent = new Date(year, 11, 25 - (christmasDayOfWeek === 0 ? 7 : christmasDayOfWeek));
  const firstSundayAdvent = new Date(fourthSundayAdvent);
  firstSundayAdvent.setDate(fourthSundayAdvent.getDate() - 21);
  const christmasEve = new Date(year, 11, 24);

  // Fin del ciclo navideño (Bautismo del Señor, aprox 13 de enero)
  const baptismOfTheLord = new Date(year, 0, 13);

  const currentMs = date.getTime();

  // 1. Cuaresma (Lent) - Morado
  if (currentMs >= ashWednesday.getTime() && currentMs <= holySaturday.getTime()) {
    return {
      season: 'lent',
      color: 'purple',
      hex: '#7E22CE',
      name: {
        es: 'Morado (Cuaresma)',
        en: 'Purple (Lent)',
        pt: 'Roxo (Quaresma)',
        it: 'Viola (Quaresima)',
        fr: 'Violet (Carême)',
        pl: 'Fioletowy (Wielki Post)',
        de: 'Violett (Fastenzeit)',
        tl: 'Lila (Kuwaresma)',
        ko: '자색 (사순 시기)',
        vi: 'Tím (Mùa Chay)',
        ml: 'വയലറ്റ് (തപസ്സുകാലം)',
        id: 'Ungu (Prapaskah)',
        sw: 'Zambarau (Kwaresima)',
        hr: 'Ljubičasta (Korizma)',
        ht: 'Mòv (Karèm)',
        la: 'Violaceus (Quadragesima)'
      },
      seasonName: {
        es: 'Cuaresma',
        en: 'Lent',
        pt: 'Quaresma',
        it: 'Quaresima',
        fr: 'Carême',
        pl: 'Wielki Post',
        de: 'Fastenzeit',
        tl: 'Kuwaresma',
        ko: '사순 시기',
        vi: 'Mùa Chay',
        ml: 'തപസ്സുകാലം',
        id: 'Masa Prapaskah',
        sw: 'Kwaresima',
        hr: 'Korizma',
        ht: 'Karèm',
        la: 'Quadragesima'
      }
    };
  }

  // 2. Pascua (Easter) - Dorado #D4AF37
  if (currentMs >= easterSunday.getTime() && currentMs <= pentecost.getTime()) {
    return {
      season: 'easter',
      color: 'white',
      hex: '#D4AF37',
      name: {
        es: 'Dorado (Tiempo Pascual)',
        en: 'Gold (Easter Season)',
        pt: 'Dourado (Tempo Pascal)',
        it: 'Oro (Tempo Pasquale)',
        fr: 'Or (Temps Pascal)',
        pl: 'Złoty (Okres Wielkanocny)',
        de: 'Gold (Osterzeit)',
        tl: 'Ginto (Panahon ng Pasko ng Muling Pagkabuhay)',
        ko: '금색 (부활 시기)',
        vi: 'Vàng (Mùa Phục Sinh)',
        ml: 'സ്വർണ്ണനിറം (പെസഹാക്കാലം)',
        id: 'Emas (Masa Paskah)',
        sw: 'Dhahabu (Kipindi cha Pasaka)',
        hr: 'Zlatna (Vazmeno vrijeme)',
        ht: 'Lò (Tan Pak)',
        la: 'Aureus (Tempus Paschale)'
      },
      seasonName: {
        es: 'Tiempo Pascual',
        en: 'Easter Season',
        pt: 'Tempo Pascal',
        it: 'Tempo Pasquale',
        fr: 'Temps Pascal',
        pl: 'Okres Wielkanocny',
        de: 'Osterzeit',
        tl: 'Panahon ng Pasko ng Pagkabuhay',
        ko: '부활 시기',
        vi: 'Mùa Phục Sinh',
        ml: 'പെസഹാക്കാലം',
        id: 'Masa Paskah',
        sw: 'Kipindi cha Pasaka',
        hr: 'Vazmeno vrijeme',
        ht: 'Tan Pak',
        la: 'Tempus Paschale'
      }
    };
  }

  // 3. Adviento (Advent) - Morado
  if (currentMs >= firstSundayAdvent.getTime() && currentMs <= christmasEve.getTime()) {
    return {
      season: 'advent',
      color: 'purple',
      hex: '#7E22CE',
      name: {
        es: 'Morado (Adviento)',
        en: 'Purple (Advent)',
        pt: 'Roxo (Advento)',
        it: 'Viola (Avvento)',
        fr: 'Violet (Avent)',
        pl: 'Fioletowy (Adwent)',
        de: 'Violett (Advent)',
        tl: 'Lila (Adbiyento)',
        ko: '자색 (대림 시기)',
        vi: 'Tím (Mùa Vọng)',
        ml: 'വയലറ്റ് (ആഗമനകാലം)',
        id: 'Ungu (Adven)',
        sw: 'Zambarau (Majilio)',
        hr: 'Ljubičasta (Došašće)',
        ht: 'Mòv (Avan)',
        la: 'Violaceus (Adventus)'
      },
      seasonName: {
        es: 'Adviento',
        en: 'Advent',
        pt: 'Advento',
        it: 'Avvento',
        fr: 'Avent',
        pl: 'Adwent',
        de: 'Advent',
        tl: 'Adbiyento',
        ko: '대림 시기',
        vi: 'Mùa Vọng',
        ml: 'ആഗമനകാലം',
        id: 'Masa Adven',
        sw: 'Majilio',
        hr: 'Došašće',
        ht: 'Avan',
        la: 'Adventus'
      }
    };
  }

  // 4. Navidad (Christmas) - Dorado #D4AF37
  if (currentMs >= christmas.getTime() || currentMs <= baptismOfTheLord.getTime()) {
    return {
      season: 'christmas',
      color: 'white',
      hex: '#D4AF37',
      name: {
        es: 'Dorado (Navidad)',
        en: 'Gold (Christmas)',
        pt: 'Dourado (Natal)',
        it: 'Oro (Natale)',
        fr: 'Or (Noël)',
        pl: 'Złoty (Boże Narodzenie)',
        de: 'Gold (Weihnachten)',
        tl: 'Ginto (Pasko)',
        ko: '금색 (성탄 시기)',
        vi: 'Vàng (Mùa Giáng Sinh)',
        ml: 'സ്വർണ്ണനിറം (ക്രിസ്മസ്)',
        id: 'Emas (Natal)',
        sw: 'Dhahabu (Krismasi)',
        hr: 'Zlatna (Božić)',
        ht: 'Lò (Nwèl)',
        la: 'Aureus (Nativitas Domini)'
      },
      seasonName: {
        es: 'Navidad',
        en: 'Christmas',
        pt: 'Natal',
        it: 'Natale',
        fr: 'Noël',
        pl: 'Boże Narodzenie',
        de: 'Weihnachten',
        tl: 'Pasko',
        ko: '성탄 시기',
        vi: 'Mùa Giáng Sinh',
        ml: 'ക്രിസ്മസ്',
        id: 'Masa Natal',
        sw: 'Krismasi',
        hr: 'Božić',
        ht: 'Nwèl',
        la: 'Nativitas'
      }
    };
  }

  // 5. Tiempo Ordinario (Ordinary Time) - Verde esmeralda profundo
  return {
    season: 'ordinary',
    color: 'green',
    hex: '#1D5A3A',
    name: {
      es: 'Verde (Tiempo Ordinario)',
      en: 'Green (Ordinary Time)',
      pt: 'Verde (Tempo Comum)',
      it: 'Verde (Tempo Ordinario)',
      fr: 'Vert (Temps Ordinaire)',
      pl: 'Zielony (Okres Zwykły)',
      de: 'Grün (Jahreskreis)',
      tl: 'Luntian (Karaniwang Panahon)',
      ko: '녹색 (연중 시기)',
      vi: 'Xanh lá (Mùa Thường Niên)',
      ml: 'പച്ച (ആണ്ടുവട്ടക്കാലം)',
      id: 'Hijau (Masa Biasa)',
      sw: 'Kijani (Kipindi cha Kawaida)',
      hr: 'Zelena (Vrijeme kroz godinu)',
      ht: 'Vèt (Tan Òdinè)',
      la: 'Viridis (Tempus per Annum)'
    },
    seasonName: {
      es: 'Tiempo Ordinario',
      en: 'Ordinary Time',
      pt: 'Tempo Comum',
      it: 'Tempo Ordinario',
      fr: 'Temps Ordinaire',
      pl: 'Okres Zwykły',
      de: 'Jahreskreis',
      tl: 'Karaniwang Panahon',
      ko: '연중 시기',
      vi: 'Mùa Thường Niên',
      ml: 'ആണ്ടുവട്ടക്കാലം',
      id: 'Masa Biasa',
      sw: 'Kipindi cha Kawaida',
      hr: 'Vrijeme kroz godinu',
      ht: 'Tan Òdinè',
      la: 'Tempus per Annum'
    }
  };
}
