export type ScriptureVerseId =
  | 'mt18_20'
  | 'mt7_7'
  | 'jn8_12'
  | 'lc1_28'
  | 'mt5_7'
  | 'heb12_1'
  | 'hch1_14'
  | '1ts5_17_18';

export interface ScriptureTranslation {
  text: string;
  reference: string;
}

export interface ScriptureVerseEntry {
  id: ScriptureVerseId;
  translations: Record<string, ScriptureTranslation>;
}

/**
 * Diccionario canónico de versículos bíblicos católicos aprobados por las
 * Conferencias Episcopales en los 15 idiomas vivos de LumenPax + Latín (Nova Vulgata).
 */
export const CATHOLIC_SCRIPTURE_VERSES: Record<ScriptureVerseId, ScriptureVerseEntry> = {
  mt18_20: {
    id: 'mt18_20',
    translations: {
      es: {
        text: '«Porque donde están dos o tres reunidos en mi nombre, allí estoy yo en medio de ellos.»',
        reference: 'San Mateo 18, 20',
      },
      en: {
        text: '“For where two or three are gathered together in my name, there am I in the midst of them.”',
        reference: 'Matthew 18:20',
      },
      pt: {
        text: '«Pois onde dois ou três estiverem reunidos em meu nome, ali estou eu no meio deles.»',
        reference: 'São Mateus 18, 20',
      },
      it: {
        text: '«Perché dove sono due o tre riuniti nel mio nome, lì sono io in mezzo a loro.»',
        reference: 'Matteo 18, 20',
      },
      fr: {
        text: '« Car là où deux ou trois sont réunis en mon nom, je suis là, au milieu d’eux. »',
        reference: 'Matthieu 18, 20',
      },
      pl: {
        text: '„Bo gdzie są dwaj albo trzej zebrani w imię moje, tam jestem pośród nich”.',
        reference: 'Mt 18, 20',
      },
      de: {
        text: '„Denn wo zwei oder drei in meinem Namen versammelt sind, da bin ich mitten unter ihnen.“',
        reference: 'Matthäus 18, 20',
      },
      tl: {
        text: '“Sapagkat saanman may dalawa o tatlong nagkakatipon sa aking pangalan, naroroon akong kasama nila.”',
        reference: 'Mateo 18:20',
      },
      ko: {
        text: '“두 사람이나 세 사람이라도 내 이름으로 모인 곳에는 나도 함께 있기 때문이다.”',
        reference: '마태오 복음서 18,20',
      },
      vi: {
        text: '“Vì ở đâu có hai ba người họp lại nhân danh Thầy, thì có Thầy ở đấy, giữa họ.”',
        reference: 'Mátthêu 18, 20',
      },
      ml: {
        text: '“എന്തെന്നാൽ, രണ്ടോ മൂന്നോ പേർ എന്റെ നാമത്തിൽ ഒരുമിച്ചുകൂടുന്നിടത്ത് അവരുടെ മധ്യേ ഞാൻ ഉണ്ടായിരിക്കും.”',
        reference: 'മത്തായി 18:20',
      },
      id: {
        text: '“Sebab di mana dua atau tiga orang berkumpul dalam nama-Ku, di situ Aku ada di tengah-tengah mereka.”',
        reference: 'Matius 18:20',
      },
      sw: {
        text: '“Kwa kuwa walipo wawili au watatu wamekusanyika kwa jina langu, nami nipo papo hapo katikati yao.”',
        reference: 'Mathayo 18:20',
      },
      hr: {
        text: '„Jer gdje su dvojica ili trojica sabrana u moje ime, tu sam i ja među njima.“',
        reference: 'Matej 18, 20',
      },
      ht: {
        text: '«Paske, kote de ou twa moun reyini nan non mwen, mwen la nan mitan yo.»',
        reference: 'Matye 18, 20',
      },
      la: {
        text: '«Ubi enim sunt duo vel tres congregati in nomine meo, ibi sum in medio eorum.»',
        reference: 'Mt 18, 20 (Nova Vulgata)',
      },
    },
  },
  mt7_7: {
    id: 'mt7_7',
    translations: {
      es: {
        text: '«Pedid y se os dará; buscad y hallaréis; llamad y se os abrirá.»',
        reference: 'San Mateo 7, 7',
      },
      en: {
        text: '“Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.”',
        reference: 'Matthew 7:7',
      },
      pt: {
        text: '«Pedi e vos será dado; procurai e encontrareis; batei e a porta vos será aberta.»',
        reference: 'São Mateus 7, 7',
      },
      it: {
        text: '«Chiedete e vi sarà dato; cercate e troverete; bussate e vi sarà aperto.»',
        reference: 'Matteo 7, 7',
      },
      fr: {
        text: '« Demandez, on vous donnera ; cherchez, vous trouverez ; frappez, on vous ouvrira. »',
        reference: 'Matthieu 7, 7',
      },
      pl: {
        text: '„Proście, a będzie wam dane; szukajcie, a znajdziecie; kołaczcie, a otworzą wam”.',
        reference: 'Mt 7, 7',
      },
      de: {
        text: '„Bittet und es wird euch gegeben; sucht und ihr werdet finden; klopft an und es wird euch geöffnet.“',
        reference: 'Matthäus 7, 7',
      },
      tl: {
        text: '“Humingi kayo at kayo’y bibigyan; humanap kayo at kayo’y makakakita; kumatok kayo at kayo’y pagbubuksan.”',
        reference: 'Mateo 7:7',
      },
      ko: {
        text: '“청하여라, 너희에게 주실 것이다. 찾아라, 너희가 얻을 것이다. 문을 두드려라, 너희에게 열릴 것이다.”',
        reference: '마태오 복음서 7,7',
      },
      vi: {
        text: '“Anh em cứ xin thì sẽ được, cứ tìm thì sẽ thấy, cứ gõ cửa thì sẽ mở ra cho.”',
        reference: 'Mátthêu 7, 7',
      },
      ml: {
        text: '“ചോദിക്കുവിൻ, നിങ്ങൾക്കു ലഭിക്കും; അന്വേഷിക്കുവിൻ, നിങ്ങൾ കണ്ടെത്തും; മുട്ടുവിൻ, നിങ്ങൾക്കു തുറക്കപ്പെടും.”',
        reference: 'മത്തായി 7:7',
      },
      id: {
        text: '“Mintalah, maka akan diberikan kepadamu; carilah, maka kamu akan mendapat; ketoklah, maka pintu akan dibukakan bagimu.”',
        reference: 'Matius 7:7',
      },
      sw: {
        text: '“Ombeni, nanyi mtapewa; tafuteni, nanyi mtaona; bisheni, nanyi mtafunguliwa.”',
        reference: 'Mathayo 7:7',
      },
      hr: {
        text: '„Ištite i dat će vam se! Tražite i naći ćete! Kucajte i otvorit će vam se!“',
        reference: 'Matej 7, 7',
      },
      ht: {
        text: '«Mande, y ap ban nou; chèche, n ap jwenn; frape, y ap louvri pòt la ban nou.»',
        reference: 'Matye 7, 7',
      },
      la: {
        text: '«Petite, et dabitur vobis; quaerite, et invenietis; pulsate, et aperietur vobis.»',
        reference: 'Mt 7, 7 (Nova Vulgata)',
      },
    },
  },
  jn8_12: {
    id: 'jn8_12',
    translations: {
      es: {
        text: '«Yo soy la luz del mundo; el que me sigue no caminará en tinieblas, sino que tendrá la luz de la vida.»',
        reference: 'San Juan 8, 12',
      },
      en: {
        text: '“I am the light of the world. Whoever follows me will not walk in darkness, but will have the light of life.”',
        reference: 'John 8:12',
      },
      pt: {
        text: '«Eu sou a luz do mundo; quem me segue não andará nas trevas, mas terá a luz da vida.»',
        reference: 'São João 8, 12',
      },
      it: {
        text: '«Io sono la luce del mondo; chi segue me, non camminerà nelle tenebre, ma avrà la luce della vita.»',
        reference: 'Giovanni 8, 12',
      },
      fr: {
        text: '« Moi, je suis la lumière du monde. Celui qui me suit ne marchera pas dans les ténèbres, il aura la lumière de la vie. »',
        reference: 'Jean 8, 12',
      },
      pl: {
        text: '„Ja jestem światłością świata. Kto idzie za Mną, nie będzie chodził w ciemności, lecz będzie miał światło życia”.',
        reference: 'J 8, 12',
      },
      de: {
        text: '„Ich bin das Licht der Welt. Wer mir nachfolgt, wird nicht in der Finsternis umhergehen, sondern wird das Licht des Lebens haben.“',
        reference: 'Johannes 8, 12',
      },
      tl: {
        text: '“Ako ang ilaw ng sanlibutan. Ang sumusunod sa akin ay hindi kailanman lalakad sa kadiliman, kundi magkakaroon ng ilaw ng buhay.”',
        reference: 'Juan 8:12',
      },
      ko: {
        text: '“나는 세상의 빛이다. 나를 따르는 이는 어둠 속을 걷지 않고 생명의 빛을 얻을 것이다.”',
        reference: '요한 복음서 8,12',
      },
      vi: {
        text: '“Tôi là ánh sáng thế gian. Ai theo tôi, sẽ không phải đi trong bóng tối, nhưng sẽ nhận được ánh sáng đem lại sự sống.”',
        reference: 'Gioan 8, 12',
      },
      ml: {
        text: '“ഞാൻ ലോകത്തിന്റെ പ്രകാശമാണ്. എന്നെ അനുഗമിക്കുന്നവൻ അന്ധകാരത്തിൽ നടക്കുകയില്ല; അവനു ജീവന്റെ പ്രകാശമുണ്ടായിരിക്കും.”',
        reference: 'യോഹന്നാൻ 8:12',
      },
      id: {
        text: '“Akulah terang dunia; barangsiapa mengikut Aku, ia tidak akan berjalan dalam kegelapan, melainkan ia akan mempunyai terang hidup.”',
        reference: 'Yohanes 8:12',
      },
      sw: {
        text: '“Mimi ndimi nuru ya ulimwengu; yeye anifuataye hatakwenda gizani kamwe, bali atakuwa na nuru ya uzima.”',
        reference: 'Yohane 8:12',
      },
      hr: {
        text: '„Ja sam svjetlost svijeta; tko ide za mnom, neće hoditi u tami, nego će imati svjetlost života.“',
        reference: 'Ivan 8, 12',
      },
      ht: {
        text: '«Mwen se limyè lemonn nan. Moun ki swiv mwen p ap mache nan fènwa, men l ap gen limyè lavi a.»',
        reference: 'Jan 8, 12',
      },
      la: {
        text: '«Ego sum lux mundi; qui sequitur me, non ambulabit in tenebris, sed habebit lucem vitae.»',
        reference: 'Io 8, 12 (Nova Vulgata)',
      },
    },
  },
  lc1_28: {
    id: 'lc1_28',
    translations: {
      es: {
        text: '«¡Alégrate, llena de gracia, el Señor está contigo!»',
        reference: 'San Lucas 1, 28',
      },
      en: {
        text: '“Hail, full of grace! The Lord is with you.”',
        reference: 'Luke 1:28',
      },
      pt: {
        text: '«Alegra-te, cheia de graça, o Senhor está contigo!»',
        reference: 'São Lucas 1, 28',
      },
      it: {
        text: '«Rallègrati, piena di grazia: il Signore è con te.»',
        reference: 'Luca 1, 28',
      },
      fr: {
        text: '« Je te salue, Comblée-de-grâce, le Seigneur est avec toi. »',
        reference: 'Luc 1, 28',
      },
      pl: {
        text: '„Bądź pozdrowiona, pełna łaski, Pan z Tobą”.',
        reference: 'Łk 1, 28',
      },
      de: {
        text: '„Sei gegrüßt, du Begnadete, der Herr ist mit dir.“',
        reference: 'Lukas 1, 28',
      },
      tl: {
        text: '“Matuwa ka, ikaw na puspos ng grasya, ang Panginoon ay sumasaiyo!”',
        reference: 'Lucas 1:28',
      },
      ko: {
        text: '“은총이 가득한 이여, 기뻐하여라. 주님께서 너와 함께 계시다.”',
        reference: '루카 복음서 1,28',
      },
      vi: {
        text: '“Mừng vui lên, hỡi Đấng đầy ân sủng, Đức Chúa ở cùng bà.”',
        reference: 'Luca 1, 28',
      },
      ml: {
        text: '“ദൈവകൃപ നിറഞ്ഞവളേ, സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ.”',
        reference: 'ലൂക്കാ 1:28',
      },
      id: {
        text: '“Salam, hai engkau yang dikaruniai, Tuhan menyertai engkau.”',
        reference: 'Lukas 1:28',
      },
      sw: {
        text: '“Salamu, uliyepewa neema, Bwana yu pamoja nawe.”',
        reference: 'Luka 1:28',
      },
      hr: {
        text: '„Zdravo, milosti puna! Gospodin s tobom!“',
        reference: 'Luka 1, 28',
      },
      ht: {
        text: '«Bonjou, ou menm ki gen tout gras la, Seyè a avèk ou!»',
        reference: 'Lik 1, 28',
      },
      la: {
        text: '«Ave, gratia plena, Dominus tecum!»',
        reference: 'Lc 1, 28 (Nova Vulgata)',
      },
    },
  },
  mt5_7: {
    id: 'mt5_7',
    translations: {
      es: {
        text: '«Bienaventurados los misericordiosos, porque ellos alcanzarán misericordia.»',
        reference: 'San Mateo 5, 7',
      },
      en: {
        text: '“Blessed are the merciful, for they will be shown mercy.”',
        reference: 'Matthew 5:7',
      },
      pt: {
        text: '«Bem-aventurados os misericordiosos, porque alcançarão misericórdia.»',
        reference: 'São Mateus 5, 7',
      },
      it: {
        text: '«Beati i misericordiosi, perché troveranno misericordia.»',
        reference: 'Matteo 5, 7',
      },
      fr: {
        text: '« Heureux les miséricordieux, car ils obtiendront miséricorde. »',
        reference: 'Matthieu 5, 7',
      },
      pl: {
        text: '„Błogosławieni miłosierni, albowiem oni miłosierdzia dostąpią”.',
        reference: 'Mt 5, 7',
      },
      de: {
        text: '„Selig die Barmherzigen; denn sie werden Erbarmen finden.“',
        reference: 'Matthäus 5, 7',
      },
      tl: {
        text: '“Mapapalad ang mga mahabagin, sapagkat kahahabagan sila.”',
        reference: 'Mateo 5:7',
      },
      ko: {
        text: '“행복하여라, 자비로운 사람들! 그들은 자비를 입을 것이다.”',
        reference: '마태오 복음서 5,7',
      },
      vi: {
        text: '“Phúc thay ai xót thương người, vì họ sẽ được Thiên Chúa xót thương.”',
        reference: 'Mátthêu 5, 7',
      },
      ml: {
        text: '“കരുണയുള്ളവർ ഭാഗ്യവാന്മാർ; അവർക്കു കരുണ ലഭിക്കും.”',
        reference: 'മത്തായി 5:7',
      },
      id: {
        text: '“Berbahagialah orang yang murah hatinya, karena mereka akan beroleh kemurahan.”',
        reference: 'Matius 5:7',
      },
      sw: {
        text: '“Heri wenye rehema, maana hao watapata rehema.”',
        reference: 'Mathayo 5:7',
      },
      hr: {
        text: '„Blago milosrdnima: oni će zadobiti milosrđe!“',
        reference: 'Matej 5, 7',
      },
      ht: {
        text: '«Byennere moun ki gen kè sansib yo, paske Bondye va gen pitye pou yo.»',
        reference: 'Matye 5, 7',
      },
      la: {
        text: '«Beati misericordes, quia ipsi misericordiam consequentur.»',
        reference: 'Mt 5, 7 (Nova Vulgata)',
      },
    },
  },
  heb12_1: {
    id: 'heb12_1',
    translations: {
      es: {
        text: '«Por tanto, también nosotros, teniendo en torno nuestro tan gran nube de testigos, corramos con fortaleza la prueba que se nos propone.»',
        reference: 'Hebreos 12, 1',
      },
      en: {
        text: '“Therefore, since we are surrounded by so great a cloud of witnesses, let us persevere in running the race that lies before us.”',
        reference: 'Hebrews 12:1',
      },
      pt: {
        text: '«Portanto, também nós, rodeados de tão grande nuvem de testemunhas, corramos com perseverança a corrida que nos é proposta.»',
        reference: 'Hebreus 12, 1',
      },
      it: {
        text: '«Anche noi dunque, circondati da tale moltitudine di testimoni, corriamo con perseveranza nella corsa che ci sta davanti.»',
        reference: 'Ebrei 12, 1',
      },
      fr: {
        text: '« Ainsi donc, nous aussi, entourés de cette immense nuée de témoins, courons avec endurance l’épreuve qui nous est proposée. »',
        reference: 'Hébreux 12, 1',
      },
      pl: {
        text: '„Przeto i my, mając dokoła siebie takie mnóstwo świadków, wytrwale biegnijmy w wyznaczonych nam zawodach”.',
        reference: 'Hbr 12, 1',
      },
      de: {
        text: '„Darum lasst auch uns, da wir von einer solchen Wolke von Zeugen umgeben sind, mit Ausdauer in dem Wettkampf laufen, der vor uns liegt.“',
        reference: 'Hebräer 12, 1',
      },
      tl: {
        text: '“Kaya nga, yamang napapaligiran tayo ng napakaraming saksi, magpatuloy tayong tumakbo nang may pagtitiyaga sa takbuhing nasa harapan natin.”',
        reference: 'Hebreo 12:1',
      },
      ko: {
        text: '“그러므로 그토록 많은 증인들이 구름처럼 우리를 둘러싸고 있으니, 우리도 인내로써 우리 앞에 놓인 경주를 달려 나갑시다.”',
        reference: '히브리서 12,1',
      },
      vi: {
        text: '“Vì thế, được ngần ấy nhân chứng như đám mây bao quanh, chúng ta hãy kiên trì chạy trong cuộc đua dành cho ta.”',
        reference: 'Hípri 12, 1',
      },
      ml: {
        text: '“അതുകൊണ്ട്, സാക്ഷികളുടെ ഇത്ര വലിയൊരു സമൂഹം നമുക്കു ചുറ്റുമുള്ളതിനാൽ, നമ്മുടെ മുമ്പിലുള്ള ഓട്ടം നമുക്കു സ്ഥിരതയോടെ ഓടാം.”',
        reference: 'ഹെബ്രായർ 12:1',
      },
      id: {
        text: '“Karena kita mempunyai banyak saksi, bagaikan awan yang mengelilingi kita, marilah kita berlomba dengan tekun dalam perlombaan yang diwajibkan bagi kita.”',
        reference: 'Ibrani 12:1',
      },
      sw: {
        text: '“Basi na sisi pia, kwa kuwa tunazungukwa na wingu kubwa la mashahidi namna hii, na tupige mbio kwa saburi katika yale mashindano yaliyowekwa mbele yetu.”',
        reference: 'Waebrania 12:1',
      },
      hr: {
        text: '„Zato i mi, okruženi tolikim oblakom svjedoka, s postojanošću trčimo u borbu koja je pred nama.“',
        reference: 'Hebrejima 12, 1',
      },
      ht: {
        text: '«Konsa, nou menm tou ki gen tout foul temwen sa yo k ap gade nou, ann kouri avèk kouraj nan kous ki devan nou an.»',
        reference: 'Ebre 12, 1',
      },
      la: {
        text: '«Ideoque et nos, tantam habentes impositam nubem testium, per patientiam curramus ad propositum nobis certamen.»',
        reference: 'Heb 12, 1 (Nova Vulgata)',
      },
    },
  },
  hch1_14: {
    id: 'hch1_14',
    translations: {
      es: {
        text: '«Todos ellos perseveraban unánimes en la oración, junto con María, la Madre de Jesús.»',
        reference: 'Hechos de los Apóstoles 1, 14',
      },
      en: {
        text: '“All these devoted themselves with one accord to prayer, together with Mary, the mother of Jesus.”',
        reference: 'Acts 1:14',
      },
      pt: {
        text: '«Todos eles perseveravam unanimemente na oração, juntamente com Maria, a Mãe de Jesus.»',
        reference: 'Atos dos Apóstolos 1, 14',
      },
      it: {
        text: '«Tutti questi erano perseveranti e concordi nella preghiera, insieme con Maria, la madre di Gesù.»',
        reference: 'Atti degli Apostoli 1, 14',
      },
      fr: {
        text: '« Tous, d’un même cœur, étaient assidus à la prière, avec Marie, la mère de Jésus. »',
        reference: 'Actes des Apôtres 1, 14',
      },
      pl: {
        text: '„Wszyscy oni trwali jednomyślnie na modlitwie razem z Maryją, Matką Jezusa”.',
        reference: 'Dz 1, 14',
      },
      de: {
        text: '„Sie alle verharrten dort einmütig im Gebet, zusammen mit Maria, der Mutter Jesu.“',
        reference: 'Apostelgeschichte 1, 14',
      },
      tl: {
        text: '“Silang lahat ay nagkakaisang nagpatuloy sa pananalangin, kasama si Maria na ina ni Jesus.”',
        reference: 'Mga Gawa 1:14',
      },
      ko: {
        text: '“그들은 모두 예수님의 어머니 마리아와 함께 한마음으로 기도에 전념하였다.”',
        reference: '사도행전 1,14',
      },
      vi: {
        text: '“Tất cả các ông đều đồng tâm nhất trí, chuyên cần cầu nguyện cùng với bà Maria, thân mẫu Đức Giêsu.”',
        reference: 'Công vụ Tông đồ 1, 14',
      },
      ml: {
        text: '“അവരെല്ലാവരും യേശുവിന്റെ അമ്മയായ മറിയത്തോടുകൂടെ ഏകമനസ്സോടെ പ്രാർത്ഥനയിൽ മുഴുകിയിരുന്നു.”',
        reference: 'അപ്പ. പ്രവർത്തനങ്ങൾ 1:14',
      },
      id: {
        text: '“Mereka semua bertekun dengan sehati dalam doa bersama-sama dengan Maria, ibu Yesus.”',
        reference: 'Kisah Para Rasul 1:14',
      },
      sw: {
        text: '“Hawa wote walikuwa wakidumu kwa moyo mmoja katika kusali, pamoja na Mariamu mama yake Yesu.”',
        reference: 'Matendo 1:14',
      },
      hr: {
        text: '„Svi oni bijahu jednodušno postojani u molitvi zajedno s Marijom, majkom Isusovom.“',
        reference: 'Djela apostolska 1, 14',
      },
      ht: {
        text: '«Yo tout te mete tèt yo ansanm pou yo lapriyè toutan, ansanm ak Mari, manman Jezi.»',
        reference: 'Travay Apot yo 1, 14',
      },
      la: {
        text: '«Hi omnes erant perseverantes unanimiter in oratione cum Maria matre Iesu.»',
        reference: 'Act 1, 14 (Nova Vulgata)',
      },
    },
  },
  '1ts5_17_18': {
    id: '1ts5_17_18',
    translations: {
      es: {
        text: '«Orad sin cesar; dad gracias a Dios en toda ocasión: esta es la voluntad de Dios en Cristo Jesús.»',
        reference: '1 Tesalonicenses 5, 17-18',
      },
      en: {
        text: '“Pray without ceasing. In all circumstances give thanks, for this is the will of God for you in Christ Jesus.”',
        reference: '1 Thessalonians 5:17-18',
      },
      pt: {
        text: '«Orai sem cessar. Em todas as circunstâncias, dai graças, porque esta é a vontade de Deus em Cristo Jesus.»',
        reference: '1 Tessalonicenses 5, 17-18',
      },
      it: {
        text: '«Pregate ininterrottamente, in ogni cosa rendete grazie: questa infatti è volontà di Dio in Cristo Gesù.»',
        reference: '1 Tessalonicesi 5, 17-18',
      },
      fr: {
        text: '« Priez sans relâche, rendez grâce en toute circonstance : c’est la volonté de Dieu à votre égard dans le Christ Jésus. »',
        reference: '1 Thessaloniciens 5, 17-18',
      },
      pl: {
        text: '„Nieustannie się módlcie! W każdym położeniu dziękujcie, taka jest bowiem wola Boża w Jezusie Chrystusie”.',
        reference: '1 Tes 5, 17-18',
      },
      de: {
        text: '„Betet ohne Unterlass! Dankt für alles; denn das ist der Wille Gottes für euch in Christus Jesus.“',
        reference: '1 Thessalonicher 5, 17-18',
      },
      tl: {
        text: '“Manalangin kayo nang walang patid. Magpasalamat kayo sa lahat ng pagkakataon; sapagkat ito ang kalooban ng Diyos para sa inyo kay Cristo Jesus.”',
        reference: '1 Tesalonica 5:17-18',
      },
      ko: {
        text: '“끊임없이 기도하십시오. 모든 일에 감사하십시오. 이것이 그리스도 예수님 안에서 살아가는 여러분에게 바라시는 하느님의 뜻입니다.”',
        reference: '1테살로니카 5,17-18',
      },
      vi: {
        text: '“Hãy cầu nguyện không ngừng. Hãy tạ ơn trong mọi hoàn cảnh. Anh em hãy làm như vậy, đó là điều Thiên Chúa muốn trong Đức Kitô Giêsu.”',
        reference: '1 Thêxalônica 5, 17-18',
      },
      ml: {
        text: '“ഇടവിടാതെ പ്രാർത്ഥിക്കുവിൻ; എല്ലാക്കാര്യങ്ങളിലും നന്ദി പ്രകാശിപ്പിക്കുവിൻ. ഇതാണ് യേശുക്രിസ്തുവിൽ നിങ്ങളെക്കുറിച്ചുള്ള ദൈവഹിതം.”',
        reference: '1 തെസ്സലോനിക്കാ 5:17-18',
      },
      id: {
        text: '“Tetaplah berdoa. Mengucap syukurlah dalam segala hal, sebab itulah yang dikehendaki Allah di dalam Kristus Yesus bagi kamu.”',
        reference: '1 Tesalonika 5:17-18',
      },
      sw: {
        text: '“Ombeni bila kukoma; shukuruni kwa kila jambo; maana hayo ni mapenzi ya Mungu kwenu katika Kristo Yesu.”',
        reference: '1 Wathesalonike 5:17-18',
      },
      hr: {
        text: '„Bez prestanka se molite! U svemu zahvaljujte! Jer to je za vas volja Božja u Kristu Isusu.“',
        reference: '1 Solunjanima 5, 17-18',
      },
      ht: {
        text: '«Lapriyè toutan san rete. Di Bondye mèsi nan tout sikonstans, paske se sa Bondye vle pou nou nan Jezikri.»',
        reference: '1 Tesalonisyen 5, 17-18',
      },
      la: {
        text: '«Sine intermissione orate, in omnibus gratias agite; haec enim voluntas Dei est in Christo Iesu in vos.»',
        reference: '1 Thess 5, 17-18 (Nova Vulgata)',
      },
    },
  },
};

export function getScriptureVerse(
  id: ScriptureVerseId,
  locale: string = 'es'
): { text: string; reference: string; latin: ScriptureTranslation } {
  const entry = CATHOLIC_SCRIPTURE_VERSES[id];
  const normalizedLocale = (locale || 'es').toLowerCase().split('-')[0];
  const localized = entry.translations[normalizedLocale] ?? entry.translations.es;
  return {
    text: localized.text,
    reference: localized.reference,
    latin: entry.translations.la,
  };
}
