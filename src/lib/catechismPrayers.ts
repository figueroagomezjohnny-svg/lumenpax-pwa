export type PrayerMoment = 'morning' | 'evening' | 'anytime';

export interface CatechismPrayerTranslation {
  title: string;
  subtitle?: string;
  content: string;
}

export interface CatechismPrayer {
  id: string;
  canonical_name: string;
  latin_name: string;
  suggestedMoment: PrayerMoment;
  order: number;
  translations: Record<string, CatechismPrayerTranslation>;
}

export interface CatechismCategoryLabels {
  catechismTitle: string;
  morningTitle: string;
  eveningTitle: string;
  anytimeTitle: string;
  youthTitle: string;
}

export const CATECHISM_CATEGORY_LABELS: Record<string, CatechismCategoryLabels> = {
  "es": {
    "catechismTitle": "Las 12 Oraciones Fundamentales del Catecismo",
    "morningTitle": "Oraciones de la Mañana (Alba)",
    "eveningTitle": "Oraciones de la Noche (Ocaso)",
    "anytimeTitle": "Oraciones para Todo Momento",
    "youthTitle": "Pastoral Juvenil y Vida Estudiantil"
  },
  "en": {
    "catechismTitle": "The 12 Fundamental Prayers of the Catechism",
    "morningTitle": "Morning Prayers (Dawn)",
    "eveningTitle": "Evening Prayers (Dusk)",
    "anytimeTitle": "Prayers for Any Time",
    "youthTitle": "Youth Ministry & Student Life"
  },
  "pt": {
    "catechismTitle": "As 12 Orações Fundamentais do Catecismo",
    "morningTitle": "Orações da Manhã (Alvorada)",
    "eveningTitle": "Orações da Noite (Entardecer)",
    "anytimeTitle": "Orações para Qualquer Momento",
    "youthTitle": "Pastoral Juvenil e Vida Estudantil"
  },
  "it": {
    "catechismTitle": "Le 12 Preghiere Fondamentali del Catechismo",
    "morningTitle": "Preghiere del Mattino (Alba)",
    "eveningTitle": "Preghiere della Sera (Tramonto)",
    "anytimeTitle": "Preghiere per Ogni Momento",
    "youthTitle": "Pastorale Giovanile e Vita Studentesca"
  },
  "fr": {
    "catechismTitle": "Les 12 Prières Fondamentales du Catéchisme",
    "morningTitle": "Prières du Matin (Aube)",
    "eveningTitle": "Prières du Soir (Crépuscule)",
    "anytimeTitle": "Prières pour Tout Moment",
    "youthTitle": "Pastorale des Jeunes et Vie Étudiante"
  },
  "pl": {
    "catechismTitle": "12 Podstawowych Modlitw Katechizmowych",
    "morningTitle": "Modlitwy Poranne (Świt)",
    "eveningTitle": "Modlitwy Wieczorne (Zmierzch)",
    "anytimeTitle": "Modlitwy na Każdą Chwilę",
    "youthTitle": "Duszpasterstwo Młodzieży i Życie Studenckie"
  },
  "de": {
    "catechismTitle": "Die 12 Grundgebete des Katechismus",
    "morningTitle": "Morgengebete (Morgenröte)",
    "eveningTitle": "Abendgebete (Abenddämmerung)",
    "anytimeTitle": "Gebete für Jede Zeit",
    "youthTitle": "Jugendpastoral und Studentenleben"
  },
  "tl": {
    "catechismTitle": "Ang 12 Pangunahing Panalangin ng Katesismo",
    "morningTitle": "Mga Panalangin sa Umaga (Bukang-liwayway)",
    "eveningTitle": "Mga Panalangin sa Gabi (Takipsilim)",
    "anytimeTitle": "Mga Panalangin sa Anumang Oras",
    "youthTitle": "Pastoral ng Kabataan at Buhay-Estudyante"
  },
  "ko": {
    "catechismTitle": "교리서의 12가지 기본 기도",
    "morningTitle": "아침 기도 (새벽)",
    "eveningTitle": "저녁 기도 (황혼)",
    "anytimeTitle": "언제나 바치는 기도",
    "youthTitle": "청년 사목과 학생 신앙생활"
  },
  "vi": {
    "catechismTitle": "12 Kinh Nền Tảng Trong Giáo Lý",
    "morningTitle": "Kinh Sáng (Bình Minh)",
    "eveningTitle": "Kinh Tối (Hoàng Hôn)",
    "anytimeTitle": "Kinh Cầu Mọi Lúc",
    "youthTitle": "Mục Vụ Giới Trẻ và Đời Sống Sinh Viên"
  },
  "ml": {
    "catechismTitle": "മതബോധന ഗ്രന്ഥത്തിലെ 12 അടിസ്ഥാന പ്രാർത്ഥനകൾ",
    "morningTitle": "പ്രഭാത പ്രാർത്ഥനകൾ (പുലരി)",
    "eveningTitle": "സന്ധ്യാ പ്രാർത്ഥനകൾ (സായാഹ്നം)",
    "anytimeTitle": "എപ്പോഴും ചൊല്ലാവുന്ന പ്രാർത്ഥനകൾ",
    "youthTitle": "യുവജന അജപാലനവും വിദ്യാർത്ഥി ജീവിതവും"
  },
  "id": {
    "catechismTitle": "12 Doa Dasar Katekismus",
    "morningTitle": "Doa Pagi (Fajar)",
    "eveningTitle": "Doa Malam (Senja)",
    "anytimeTitle": "Doa Setiap Saat",
    "youthTitle": "Pastoral Orang Muda & Kehidupan Pelajar"
  },
  "sw": {
    "catechismTitle": "Sala 12 za Msingi za Katekisimu",
    "morningTitle": "Sala za Asubuhi (Alfajiri)",
    "eveningTitle": "Sala za Jioni (Machweo)",
    "anytimeTitle": "Sala za Kila Wakati",
    "youthTitle": "Utume wa Vijana na Maisha ya Wanafunzi"
  },
  "hr": {
    "catechismTitle": "12 Temeljnih Molitava Katekizma",
    "morningTitle": "Jutarnje Molitve (Zora)",
    "eveningTitle": "Večernje Molitve (Suton)",
    "anytimeTitle": "Molitve za Svaki Trenutak",
    "youthTitle": "Pastoral Mladih i Studentski Život"
  },
  "ht": {
    "catechismTitle": "12 Lapriyè Fondamantal Katechis yo",
    "morningTitle": "Lapriyè Maten (Douvanjou)",
    "eveningTitle": "Lapriyè Aswè (Solèy Kouche)",
    "anytimeTitle": "Lapriyè pou Tout Moman",
    "youthTitle": "Pastoral Jèn yo ak Lavi Etidyan"
  },
  "la": {
    "catechismTitle": "Duodecim Orationes Fundamenta Catechismi",
    "morningTitle": "Orationes Matutinae (Aurora)",
    "eveningTitle": "Orationes Vespertinae (Occasus)",
    "anytimeTitle": "Orationes pro Omni Tempore",
    "youthTitle": "Pastoralis Iuventutis et Vita Studiosorum"
  }
};

export const CATECHISM_PRAYERS: CatechismPrayer[] = [
  {
    "id": "signum_crucis",
    "canonical_name": "Señal de la Cruz",
    "latin_name": "Signum Crucis",
    "suggestedMoment": "anytime",
    "order": 1,
    "translations": {
      "la": {
        "title": "Signum Crucis",
        "subtitle": "Invocatio Trinitaria",
        "content": "Per signum Sanctae Crucis de inimicis nostris libera nos, Deus noster.\n\nIn nomine Patris, et Filii, et Spiritus Sancti. Amen."
      },
      "es": {
        "title": "Señal de la Cruz",
        "subtitle": "Invocación Trinitaria",
        "content": "Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor Dios nuestro.\n\nEn el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén."
      },
      "en": {
        "title": "Sign of the Cross",
        "subtitle": "Trinitarian Invocation",
        "content": "By the sign of the Holy Cross, deliver us from our enemies, O Lord our God.\n\nIn the name of the Father, and of the Son, and of the Holy Spirit. Amen."
      },
      "pt": {
        "title": "Sinal da Cruz",
        "subtitle": "Invocação Trinitária",
        "content": "Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.\n\nEm nome do Pai, e do Filho, e do Espírito Santo. Amém."
      },
      "it": {
        "title": "Segno della Croce",
        "subtitle": "Invocazione Trinitaria",
        "content": "Per il segno della Santa Croce liberaci dai nostri nemici, Signore nostro Dio.\n\nNel nome del Padre, del Figlio e dello Spirito Santo. Amen."
      },
      "fr": {
        "title": "Signe de la Croix",
        "subtitle": "Invocation Trinitaire",
        "content": "Par le signe de la Sainte Croix, délivre-nous de nos ennemis, notre Dieu.\n\nAu nom du Père, et du Fils, et du Saint-Esprit. Amen."
      },
      "pl": {
        "title": "Znak Krzyża",
        "subtitle": "Wezwanie Trynitarne",
        "content": "Przez znak Krzyża Świętego, od nieprzyjaciół naszych wybaw nas, Boże nasz.\n\nW imię Ojca i Syna, i Ducha Świętego. Amen."
      },
      "de": {
        "title": "Kreuzzeichen",
        "subtitle": "Trinitarische Anrufung",
        "content": "Durch das Zeichen des Heiligen Kreuzes erlöse uns von unseren Feinden, Herr, unser Gott.\n\nIm Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen."
      },
      "tl": {
        "title": "Antanda ng Krus",
        "subtitle": "Panalangin sa Santisima Trinidad",
        "content": "Sa tanda ng Santa Krus, ipagadya Mo kami, Panginoon naming Diyos, sa mga kaaway namin.\n\nSa ngalan ng Ama, at ng Anak, at ng Espiritu Santo. Amen."
      },
      "ko": {
        "title": "십자성호",
        "subtitle": "삼위일체 기원",
        "content": "거룩한 십자가의 표징으로, 저희 원수들에게서 저희를 구하소서, 우리 주 하느님.\n\n성부와 성자와 성령의 이름으로. 아멘."
      },
      "vi": {
        "title": "Dấu Thánh Giá",
        "subtitle": "Lời Cầu Nguyện Chúa Ba Ngôi",
        "content": "Vì dấu Thánh Giá, xin Chúa chúng con cứu chúng con khỏi kẻ thù.\n\nNhân danh Cha và Con và Thánh Thần. Amen."
      },
      "ml": {
        "title": "കുരിശടയാളം",
        "subtitle": "ത്രിത്വസ്തുതി",
        "content": "വിശുദ്ധ കുരിശിന്റെ അടയാളത്താൽ, ഞങ്ങളുടെ ദൈവമായ കർത്താവേ, ഞങ്ങളുടെ ശത്രുക്കളിൽ നിന്ന് ഞങ്ങളെ രക്ഷിക്കണമേ.\n\nപിതാവിന്റെയും പുത്രന്റെയും പരിശുദ്ധാത്മാവിന്റെയും നാമത്തിൽ. ആമ്മേൻ."
      },
      "id": {
        "title": "Tanda Salib",
        "subtitle": "Seruan Trinitaris",
        "content": "Demi tanda Salib Suci, bebaskanlah kami dari musuh-musuh kami, ya Tuhan Allah kami.\n\nDalam nama Bapa dan Putra dan Roh Kudus. Amin."
      },
      "sw": {
        "title": "Ishara ya Msalaba",
        "subtitle": "Sala ya Utatu Mtakatifu",
        "content": "Kwa ishara ya Msalaba Mtakatifu, utuopoe na adui zetu, ee Bwana Mungu wetu.\n\nKwa jina la Baba, na la Mwana, na la Roho Mtakatifu. Amina."
      },
      "hr": {
        "title": "Znak Križa",
        "subtitle": "Trojstveni zaziv",
        "content": "Po znaku svetoga Križa oslobodi nas, Bože naš, od neprijatelja naših.\n\nU ime Oca i Sina i Duha Svetoga. Amen."
      },
      "ht": {
        "title": "Siy Kwa a",
        "subtitle": "Envokasyon Trinite a",
        "content": "Pa siy Lakwa Sen an, delivre nou anba lènmi nou yo, Granmèt Bondye nou an.\n\nNan non Papa a, ak Pitit la, ak Sentespri a. Amèn."
      }
    }
  },
  {
    "id": "pater_noster",
    "canonical_name": "Padre Nuestro",
    "latin_name": "Pater Noster",
    "suggestedMoment": "anytime",
    "order": 2,
    "translations": {
      "la": {
        "title": "Pater Noster",
        "subtitle": "Oratio Dominica",
        "content": "Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum cotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen."
      },
      "es": {
        "title": "Padre Nuestro",
        "subtitle": "La Oración del Señor",
        "content": "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén."
      },
      "en": {
        "title": "The Lord's Prayer (Our Father)",
        "subtitle": "The Lord's Prayer",
        "content": "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."
      },
      "pt": {
        "title": "Pai Nosso",
        "subtitle": "A Oração do Senhor",
        "content": "Pai Nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém."
      },
      "it": {
        "title": "Padre Nostro",
        "subtitle": "La Preghiera del Signore",
        "content": "Padre nostro che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen."
      },
      "fr": {
        "title": "Notre Père",
        "subtitle": "La Prière du Seigneur",
        "content": "Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd'hui notre pain de ce jour, pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés, et ne nous laisse pas entrer en tentation, mais délivre-nous du mal. Amen."
      },
      "pl": {
        "title": "Ojcze Nasz",
        "subtitle": "Modlitwa Pańska",
        "content": "Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja jako w niebie, tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen."
      },
      "de": {
        "title": "Vaterunser",
        "subtitle": "Das Gebet des Herrn",
        "content": "Vater unser im Himmel, geheiligt werde dein Name. Dein Reich komme. Dein Wille geschehe, wie im Himmel so auf Erden Unser tägliches Brot gib uns heute. Und vergib uns unsere Schuld, wie auch wir vergeben unsern Schuldigern. Und führe uns nicht in Versuchung, sondern erlöse uns von dem Bösen. Amen."
      },
      "tl": {
        "title": "Ama Namin",
        "subtitle": "Ang Panalangin ng Panginoon",
        "content": "Ama namin, sumasalangit Ka, sambahin ang ngalan Mo; mapasaamin ang kaharian Mo; sundin ang loob Mo dito sa lupa para nang sa langit Bigyan Mo kami ngayon ng aming kakanin sa araw-araw; at patawarin Mo kami sa aming mga sala, para nang pagpapatawad namin sa nagkakasala sa amin; at huwag Mo kaming ipahintulot sa tukso, at iadya Mo kami sa lahat ng masama. Amen."
      },
      "ko": {
        "title": "주님의 기도",
        "subtitle": "구세주께서 가르쳐 주신 기도",
        "content": "하늘에 계신 우리 아버지, 아버지의 이름이 거룩히 빛나시며, 아버지의 나라가 오시며, 아버지의 뜻이 하늘에서와 같이 땅에서도 이루어지소서 오늘 저희에게 일용할 양식을 주시고, 저희에게 잘못한 이를 저희가 용서하오니 저희 죄를 용서하시고, 저희를 유혹에 빠지지 않게 하시고, 악에서 구하소서. 아멘."
      },
      "vi": {
        "title": "Kinh Lạy Cha",
        "subtitle": "Lời Cầu Nguyện Của Chúa",
        "content": "Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, nước Cha trị đến, ý Cha thể hiện dưới đất cũng như trên trời Xin Cha cho chúng con hôm nay lương thực hằng ngày, và tha nợ chúng con như chúng con cũng tha kẻ có nợ chúng con. Xin chớ để chúng con sa chước cám dỗ, nhưng cứu chúng con cho khỏi sự dữ. Amen."
      },
      "ml": {
        "title": "സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ",
        "subtitle": "കർത്തൃപ്രാർത്ഥന",
        "content": "സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ, അങ്ങയുടെ നാമം പൂജിതമാകണമേ; അങ്ങയുടെ രാജ്യം വരണമേ; അങ്ങയുടെ തിരുമനസ്സ് സ്വർഗ്ഗത്തിലെപ്പോലെ ഭൂമിയിലുമാകണമേ അന്നന്നു വേണ്ട ആഹാരം ഇന്ന് ഞങ്ങൾക്കു തരണമേ; ഞങ്ങളോടു തെറ്റുചെയ്യുന്നവരോട് ഞങ്ങൾ ക്ഷമിക്കുന്നതുപോലെ ഞങ്ങളുടെ തെറ്റുകൾ ഞങ്ങളോടും ക്ഷമിക്കണമേ; ഞങ്ങളെ പ്രലോഭനത്തിൽ ഉൾപ്പെടുത്തരുതേ; തിന്മയിൽനിന്നു ഞങ്ങളെ രക്ഷിക്കണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Bapa Kami",
        "subtitle": "Doa Tuhan",
        "content": "Bapa kami yang ada di surga, dimuliakanlah nama-Mu. Datanglah kerajaan-Mu. Jadilah kehendak-Mu di atas bumi seperti di dalam surga Berilah kami rezeki pada hari ini, dan ampunilah kesalahan kami, seperti kami pun mengampuni yang bersalah kepada kami. Dan janganlah masukkan kami ke dalam pencobaan, tetapi bebaskanlah kami dari yang jahat. Amin."
      },
      "sw": {
        "title": "Baba Yetu",
        "subtitle": "Sala ya Bwana",
        "content": "Baba yetu uliye mbinguni, jina lako litukuzwe; ufalme wako ufike, utakalo lifanyike duniani kama mbinguni Utupe leo mkate wetu wa kila siku, utusamehe makosa yetu, kama tunavyowasamehe na sisi waliotukosea. Usitutie katika kishawishi, lakini utuopoe maovuni. Amina."
      },
      "hr": {
        "title": "Oče Naš",
        "subtitle": "Molitva Gospodnja",
        "content": "Oče naš, koji jesi na nebesima, sveti se ime tvoje, dođi kraljevstvo tvoje, budi volja tvoja, kako na nebu tako i na zemlji Kruh naš svagdanji daj nam danas, i otpusti nam duge naše, kako i mi otpuštamo dužnicima našim, i ne uvedi nas u napast, nego izbavi nas od zla. Amen."
      },
      "ht": {
        "title": "Papa Nou",
        "subtitle": "Lapriyè Granmèt la",
        "content": "Papa nou ki nan syèl la, se pou yo respekte non ou, se pou yo rekonèt se ou ki wa, se pou volonte ou fèt sou tè a tankou nan syèl la Pen nou bezwen chak jou a, ban nou li jodi a. Padone fòt nou yo, tankou nou menm nou padone moun ki fè nou fòt. Pa kite nou pran nan pyèj, men delivre nou anba tout sa ki mal. Amèn."
      }
    }
  },
  {
    "id": "ave_maria",
    "canonical_name": "Ave María",
    "latin_name": "Ave Maria",
    "suggestedMoment": "anytime",
    "order": 3,
    "translations": {
      "la": {
        "title": "Ave Maria",
        "subtitle": "Salutatio Angelica",
        "content": "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen."
      },
      "es": {
        "title": "Ave María",
        "subtitle": "Salutación Angélica",
        "content": "Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén."
      },
      "en": {
        "title": "Hail Mary",
        "subtitle": "Angelic Salutation",
        "content": "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."
      },
      "pt": {
        "title": "Ave Maria",
        "subtitle": "Saudação Angélica",
        "content": "Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém."
      },
      "it": {
        "title": "Ave Maria",
        "subtitle": "Saluto Angelico",
        "content": "Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen."
      },
      "fr": {
        "title": "Je vous salue Marie",
        "subtitle": "Salutation Angélique",
        "content": "Je vous salue Marie, comblée de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen."
      },
      "pl": {
        "title": "Zdrowaś Maryjo",
        "subtitle": "Pozdrowienie Anielskie",
        "content": "Zdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi teraz i w godzinę śmierci naszej. Amen."
      },
      "de": {
        "title": "Gegrüßet seist du, Maria",
        "subtitle": "Englischer Gruß",
        "content": "Gegrüßet seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen."
      },
      "tl": {
        "title": "Aba Ginoong Maria",
        "subtitle": "Pagbati ng Anghel",
        "content": "Aba Ginoong Maria, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen."
      },
      "ko": {
        "title": "성모송",
        "subtitle": "천사의 인사",
        "content": "은총이 가득하신 마리아님, 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘."
      },
      "vi": {
        "title": "Kinh Kính Mừng",
        "subtitle": "Lời Chào Của Thiên Thần",
        "content": "Kính mừng Maria đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen."
      },
      "ml": {
        "title": "നന്മനിറഞ്ഞ മറിയമേ",
        "subtitle": "മാലാഖയുടെ അഭിവാദ്യം",
        "content": "നന്മനിറഞ്ഞ മറിയമേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Salam Maria",
        "subtitle": "Salam Malaikat",
        "content": "Salam Maria, penuh rahmat, Tuhan sertamu, terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus Santa Maria, bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin."
      },
      "sw": {
        "title": "Salamu Maria",
        "subtitle": "Salamu ya Malaika",
        "content": "Salamu Maria, umejaa neema, Bwana yu nawe; umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina."
      },
      "hr": {
        "title": "Zdravo Marijo",
        "subtitle": "Anđeoski pozdrav",
        "content": "Zdravo Marijo, milosti puna, Gospodin s tobom, blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen."
      },
      "ht": {
        "title": "Jezi Mari",
        "subtitle": "Salitasyon Zanj lan",
        "content": "Jezi Mari, ou plen gras, Granmèt la avèk ou; ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn."
      }
    }
  },
  {
    "id": "gloria_patri",
    "canonical_name": "Gloria al Padre",
    "latin_name": "Gloria Patri",
    "suggestedMoment": "anytime",
    "order": 4,
    "translations": {
      "la": {
        "title": "Gloria Patri",
        "subtitle": "Doxologia Minor",
        "content": "Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen."
      },
      "es": {
        "title": "Gloria al Padre",
        "subtitle": "Doxología Menor",
        "content": "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."
      },
      "en": {
        "title": "Glory Be",
        "subtitle": "Minor Doxology",
        "content": "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen."
      },
      "pt": {
        "title": "Glória ao Pai",
        "subtitle": "Doxologia Menor",
        "content": "Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém."
      },
      "it": {
        "title": "Gloria al Padre",
        "subtitle": "Dossologia Minore",
        "content": "Gloria al Padre e al Figlio e allo Spirito Santo. Come era nel principio, ora e sempre, nei secoli dei secoli. Amen."
      },
      "fr": {
        "title": "Gloire au Père",
        "subtitle": "Doxologie Mineure",
        "content": "Gloire au Père, et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, pour les siècles des siècles. Amen."
      },
      "pl": {
        "title": "Chwała Ojcu",
        "subtitle": "Doksologia Mniejsza",
        "content": "Chwała Ojcu i Synowi, i Duchowi Świętemu. Jak była na początku, teraz i zawsze, i na wieki wieków. Amen."
      },
      "de": {
        "title": "Ehre sei dem Vater",
        "subtitle": "Kleine Doxologie",
        "content": "Ehre sei dem Vater und dem Sohn und dem Heiligen Geist Wie im Anfang, so auch jetzt und alle Zeit und in Ewigkeit. Amen."
      },
      "tl": {
        "title": "Luwalhati sa Ama",
        "subtitle": "Maikling Doksolohiya",
        "content": "Luwalhati sa Ama, at sa Anak, at sa Espiritu Santo Kapara noong unang-una, ngayon at magpakailanman, at magpasawalang hanggan. Amen."
      },
      "ko": {
        "title": "영광송",
        "subtitle": "삼위일체 찬미",
        "content": "영광이 성부와 성자와 성령께 처음과 같이 이제와 항상 영원히. 아멘."
      },
      "vi": {
        "title": "Kinh Sáng Danh",
        "subtitle": "Vinh Tụng Ca",
        "content": "Sáng danh Đức Chúa Cha và Đức Chúa Con, và Đức Chúa Thánh Thần Như đã có trước vô cùng và bây giờ và hằng có, và đời đời chẳng cùng. Amen."
      },
      "ml": {
        "title": "ത്രിത്വസ്തുതി",
        "subtitle": "പിതാവിനും പുത്രനും പരിശുദ്ധാത്മാവിനും സ്തുതി",
        "content": "പിതാവിനും പുത്രനും പരിശുദ്ധാത്മാവിനും സ്തുതി ആദിയിലെപ്പോലെ ഇപ്പോഴും എപ്പോഴും എന്നേക്കും. ആമ്മേൻ."
      },
      "id": {
        "title": "Kemuliaan",
        "subtitle": "Doksologi Kecil",
        "content": "Kemuliaan kepada Bapa dan Putra dan Roh Kudus Seperti pada permulaan, sekarang, selalu, dan sepanjang segala abad. Amin."
      },
      "sw": {
        "title": "Atukuzwe Baba",
        "subtitle": "Utukufu kwa Utatu Mtakatifu",
        "content": "Atukuzwe Baba, na Mwana, na Roho Mtakatifu Kama mwanzo, na sasa, na siku zote, na milele. Amina."
      },
      "hr": {
        "title": "Slava Ocu",
        "subtitle": "Mala doksologija",
        "content": "Slava Ocu i Sinu i Duhu Svetomu Kako bijaše na početku, tako i sada i vazda i u vijeke vjekova. Amen."
      },
      "ht": {
        "title": "Glwa pou Papa a",
        "subtitle": "Ti Doksoloji",
        "content": "Glwa pou Papa a, ak pou Pitit la, ak pou Sentespri a Tankou li te ye nan kòmansman an, kounye a e pou tout tan gen tan. Amèn."
      }
    }
  },
  {
    "id": "credo",
    "canonical_name": "Credo de los Apóstoles",
    "latin_name": "Symbolum Apostolorum",
    "suggestedMoment": "morning",
    "order": 5,
    "translations": {
      "la": {
        "title": "Symbolum Apostolorum",
        "subtitle": "Professio Fidei",
        "content": "Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum: qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen."
      },
      "es": {
        "title": "Credo de los Apóstoles",
        "subtitle": "Profesión de Fe Católica",
        "content": "Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.\n\nCreo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén."
      },
      "en": {
        "title": "Apostles' Creed",
        "subtitle": "Profession of Faith",
        "content": "I believe in God, the Father almighty, Creator of heaven and earth. And in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead.\n\nI believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen."
      },
      "pt": {
        "title": "Credo dos Apóstolos",
        "subtitle": "Profissão de Fé",
        "content": "Creio em Deus Pai todo-poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.\n\nCreio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém."
      },
      "it": {
        "title": "Simbolo degli Apostoli",
        "subtitle": "Professione di Fede",
        "content": "Io credo in Dio, Padre onnipotente, Creatore del cielo e della terra. E in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno risuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente: di là verrà a giudicare i vivi e i morti.\n\nCredo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen."
      },
      "fr": {
        "title": "Symbole des Apôtres",
        "subtitle": "Profession de Foi",
        "content": "Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d'où il viendra juger les vivants et les morts.\n\nJe crois en l'Esprit Saint, à la sainte Église catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen."
      },
      "pl": {
        "title": "Skład Apostolski (Wierzę w Boga)",
        "subtitle": "Wyznanie Wiary",
        "content": "Wierzę w Boga, Ojca wszechmogącego, Stworzyciela nieba i ziemi. I w Jezusa Chrystusa, Syna Jego jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion, zstąpił do piekieł, trzeciego dnia zmartwychwstał, wstąpił na niebiosa, siedzi po prawicy Boga, Ojca wszechmogącego, stamtąd przyjdzie sądzić żywych i umarłych.\n\nWierzę w Ducha Świętego, święty Kościół powszechny, świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen."
      },
      "de": {
        "title": "Apostolisches Glaubensbekenntnis",
        "subtitle": "Glaubensbekenntnis der Kirche",
        "content": "Ich glaube an Gott, den Vater, den Allmächtigen, den Schöpfer des Himmels und der Erde. Und an Jesus Christus, seinen eingeborenen Sohn, unsern Herrn, empfangen durch den Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontius Pilatus, gekreuzigt, gestorben und begraben, hinabgestiegen in das Reich des Todes, am dritten Tage auferstanden von den Toten, aufgefahren in den Himmel; er sitzt zur Rechten Gottes, des allmächtigen Vaters; von dort wird er kommen, zu richten die Lebenden und die Toten. Ich glaube an den Heiligen Geist, die heilige katholische Kirche, Gemeinschaft der Heiligen, Vergebung der Sünden, Auferstehung der Toten und das ewige Leben. Amen."
      },
      "tl": {
        "title": "Sumasampalataya (Kredo ng mga Apostol)",
        "subtitle": "Pagpapahayag ng Pananampalataya",
        "content": "Sumasampalataya ako sa Diyos Amang makapangyarihan sa lahat, na may gawa ng langit at lupa. Sumasampalataya ako kay Hesukristo, iisang Anak ng Diyos, Panginoon nating lahat, nagkatawang-tao Siya lalang ng Espiritu Santo, ipinanganak ni Santa Mariang Birhen. Pinagpakasakit ni Poncio Pilato, ipinako sa krus, namatay, inilibing. Nanaog sa kinaroroonan ng mga yumao, nang may ikatlong araw nabuhay na mag-uli. Umakyat sa langit, naluluklok sa kanan ng Diyos Amang makapangyarihan sa lahat. Doon magmumulang paririto at huhukom sa nangabubuhay at nangamatay na tao. Sumasampalataya naman ako sa Diyos Espiritu Santo, sa banal na Simbahang Katolika, sa kasamahan ng mga banal, sa kapatawaran ng mga kasalanan, sa pagkabuhay na muli ng nangamatay na tao, at sa buhay na walang hanggan. Amen."
      },
      "ko": {
        "title": "사도신경",
        "subtitle": "신앙 고백",
        "content": "전능하신 천주 성부, 천지의 창조주를 저는 믿나이다. 그 외아들 우리 주 예수 그리스도님, 성령으로 인하여 동정 마리아께 잉태되어 나시고, 본시오 빌라도 통치 아래에서 고난을 받으시고, 십자가에 못 박혀 돌아가시고 묻히셨으며, 저승에 가시어 사흘날에 죽은 이들 가운데에서 부활하시고, 하늘에 올라 전능하신 천주 성부 오른편에 앉아 계시며, 그리로부터 산 이와 죽은 이를 심판하러 오시리라 믿나이다. 성령을 믿으며, 거룩하고 보편된 교회와 모든 성인의 통공을 믿으며, 죄의 용서와 육신의 부활을 믿으며, 영원한 삶을 믿나이다. 아멘."
      },
      "vi": {
        "title": "Kinh Tin Kính Các Thánh Tông Đồ",
        "subtitle": "Tuyên Xưng Đức Tin",
        "content": "Tôi tin kính Đức Chúa Trời là Cha phép tắc vô cùng dựng nên trời đất. Tôi tin kính Đức Chúa Giêsu Kitô là Con Một Đức Chúa Cha cùng là Chúa chúng tôi; bởi phép Đức Chúa Thánh Thần mà Người xuống thai, sinh bởi Bà Maria Đồng Trinh: chịu nạn đời quan Phongxiô Philatô, chịu đóng đanh trên cây Thánh Giá, chết và táng xác; xuống ngục tổ tông, ngày thứ ba bởi trong kẻ chết mà sống lại; lên trời ngự bên hữu Đức Chúa Cha phép tắc vô cùng; ngày sau bởi trời lại xuống phán xét kẻ sống và kẻ chết. Tôi tin kính Đức Chúa Thánh Thần. Tôi tin có Hội Thánh hằng có ở khắp thế này, các thánh thông công. Tôi tin phép tha tội. Tôi tin xác loài người ngày sau sống lại. Tôi tin hằng sống vậy. Amen."
      },
      "ml": {
        "title": "വിശ്വാസപ്രമാണം",
        "subtitle": "ശ്ലീഹന്മാരുടെ വിശ്വാസപ്രഖ്യാപനം",
        "content": "സ്വർഗ്ഗവും ഭൂമിയും സൃഷ്ടിച്ച സർവ്വശക്തനായ പിതാവായ ദൈവത്തിൽ ഞാൻ വിശ്വസിക്കുന്നു. അവിടുത്തെ ഏകപുത്രനും ഞങ്ങളുടെ കർത്താവുമായ ഈശോമിശിഹായിലും ഞാൻ വിശ്വസിക്കുന്നു. ഈ പുത്രൻ പരിശുദ്ധാത്മാവിനാൽ ഗർഭസ്ഥനായി കന്യകാമറിയത്തിൽ നിന്നു പിറന്ന്, പന്തിയോസ് പീലാത്തോസിന്റെ കാലത്ത് പീഡകൾ സഹിച്ച്, കുരിശിൽ തറയ്ക്കപ്പെട്ട്, മരിച്ച് അടക്കപ്പെട്ട്, പാതാളങ്ങളിൽ ഇറങ്ങി, മരിച്ചവരുടെ ഇടയിൽനിന്ന് മൂന്നാം നാൾ ഉയിർത്ത്, സ്വർഗ്ഗത്തിലേയ്ക്കെഴുന്നള്ളി, സർവ്വശക്തനായ പിതാവായ ദൈവത്തിന്റെ വലത്തുഭാഗത്ത് ഇരിക്കുന്നു; അവിടെനിന്ന് ജീവിക്കുന്നവരെയും മരിച്ചവരെയും വിധിക്കാൻ വരുമെന്നും ഞാൻ വിശ്വസിക്കുന്നു. പരിശുദ്ധാത്മാവിലും ഞാൻ വിശ്വസിക്കുന്നു. വിശുദ്ധ കത്തോലിക്കാ സഭയിലും, പുണ്യവാന്മാരുടെ ഐക്യത്തിലും, പാപങ്ങളുടെ മോചനത്തിലും, ശരീരത്തിന്റെ ഉയിർപ്പിലും, നിത്യമായ ജീവിതത്തിലും ഞാൻ വിശ്വസിക്കുന്നു. ആമ്മേൻ."
      },
      "id": {
        "title": "Syahadat Para Rasul (Aku Percaya)",
        "subtitle": "Pengakuan Iman Katolik",
        "content": "Aku percaya akan Allah, Bapa yang Mahakuasa, pencipta langit dan bumi. Dan akan Yesus Kristus, Putra-Nya yang tunggal, Tuhan kita, yang dikandung dari Roh Kudus, dilahirkan oleh Perawan Maria; yang menderita sengsara dalam pemerintahan Pontius Pilatus, disalibkan, wafat, dan dimakamkan; yang turun ke tempat penantian, pada hari ketiga bangkit dari antara orang mati; yang naik ke surga, duduk di sebelah kanan Allah Bapa yang Mahakuasa; dari situ Ia akan datang mengadili orang yang hidup dan yang mati. Aku percaya akan Roh Kudus, Gereja Katolik yang kudus, persekutuan para kudus, pengampunan dosa, kebangkitan badan, kehidupan kekal. Amin."
      },
      "sw": {
        "title": "Kanuni ya Imani ya Mitume (Nasadiki)",
        "subtitle": "Ungamo la Imani",
        "content": "Nasadiki kwa Mungu, Baba Mwenyezi, Muumba mbingu na dunia. Na kwa Yesu Kristo, Mwanae wa pekee, Bwana wetu, aliyetungwa kwa Roho Mtakatifu, akazaliwa na Bikira Maria, akateswa kwa mamlaka ya Ponsyo Pilato, akasulibiwa, akafa, akazikwa, akashuka kuzimu; siku ya tatu akafufuka katika wafu, akapaa mbinguni, amekaa kuume kwa Mungu Baba Mwenyezi, toka huko atakuja kuwahukumu wazima na wafu. Nasadiki kwa Roho Mtakatifu, Kanisa takatifu katoliki, ushirika wa watakatifu, maondoleo ya dhambi, ufufuko wa miili, na uzima wa milele. Amina."
      },
      "hr": {
        "title": "Apostolsko Vjerovanje",
        "subtitle": "Ispovijest vjere",
        "content": "Vjerujem u Boga, Oca svemogućega, Stvoritelja neba i zemlje. I u Isusa Krista, Sina njegova jedinoga, Gospodina našega, koji je začet po Duhu Svetom, rođen od Marije Djevice, mučen pod Poncijem Pilatom, raspet, umro i pokopan; sašao nad pakao, treći dan uskrsnuo od mrtvih; uzašao na nebesa, sjedi o desnu Boga Oca svemogućega; odonud će doći suditi žive i mrtve. Vjerujem u Duha Svetoga, svetu Crkvu katoličku, općinstvo svetih, oproštenje grijeha, uskrsnuće tijela, život vječni. Amen."
      },
      "ht": {
        "title": "Kredo Apòt yo (Mwen Kwè)",
        "subtitle": "Pwofesyon Lafwa",
        "content": "Mwen kwè nan Bondye, Papa ki gen tout pouvwa, ki kreye syèl la ak tè a. Mwen kwè nan Jezikri, sèl Pitit li a, Granmèt nou an, ki te fèt pa pouvwa Sentespri a, ki te sòti nan vant Mari ki vyèj, ki te soufri anba lòd Pons Pilat, yo te klouwe li sou kwa, li te mouri epi yo te antere li, li te desann kote mò yo ye a, sou twazyèm jou a li te leve soti vivan nan pami mò yo, li te monte nan syèl la, li chita adwat Bondye Papa a ki gen tout pouvwa; se la li va soti pou li vin jije moun ki vivan yo ak moun ki mouri yo. Mwen kwè nan Sentespri a, nan Legliz katolik ki sen an, nan kominyon sen yo, nan padon peche yo, nan leve kò a ap leve soti vivan, ak nan lavi ki p'ap janm fini an. Amèn."
      }
    }
  },
  {
    "id": "salve_regina",
    "canonical_name": "La Salve (Salve Regina)",
    "latin_name": "Salve Regina",
    "suggestedMoment": "evening",
    "order": 6,
    "translations": {
      "la": {
        "title": "Salve Regina",
        "subtitle": "Antiphona Mariana",
        "content": "Salve, Regina, mater misericordiae; vita, dulcedo, et spes nostra, salve. Ad te clamamus exsules filii Hevae. Ad te suspiramus gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, o pia, o dulcis Virgo Maria.\n\n℣. Ora pro nobis, Sancta Dei Genetrix.\n℟. Ut digni efficiamur promissionibus Christi. Amen."
      },
      "es": {
        "title": "Dios te salve, Reina y Madre (La Salve)",
        "subtitle": "Antífona Mariana Tradicional",
        "content": "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti clamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clemente, oh piadosa, oh dulce Virgen María!\n\n℣. Ruega por nosotros, Santa Madre de Dios.\n℟. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén."
      },
      "en": {
        "title": "Hail, Holy Queen (Salve Regina)",
        "subtitle": "Marian Antiphon",
        "content": "Hail, Holy Queen, Mother of Mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.\n\n℣. Pray for us, O Holy Mother of God.\n℟. That we may be made worthy of the promises of Christ. Amen."
      },
      "pt": {
        "title": "Salve Rainha",
        "subtitle": "Antífona Mariana",
        "content": "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei, e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.\n\n℣. Rogai por nós, Santa Mãe de Deus.\n℟. Para que sejamos dignos das promessas de Cristo. Amém."
      },
      "it": {
        "title": "Salve Regina",
        "subtitle": "Antifona Mariana",
        "content": "Salve, Regina, Madre di misericordia, vita, dolcezza e speranza nostra, salve. A te ricorriamo, esuli figli di Eva; a te sospiriamo, gementi e piangenti in questa valle di lacrime. Orsù dunque, avvocata nostra, rivolgi a noi gli occhi tuoi misericordiosi. E mostraci, dopo questo esilio, Gesù, il frutto benedetto del tuo seno. O clemente, o pia, o dolce Vergine Maria.\n\n℣. Prega per noi, Santa Madre di Dio.\n℟. Perché siamo resi degni delle promesse di Cristo. Amen."
      },
      "fr": {
        "title": "Salve Regina",
        "subtitle": "Antienne Mariale",
        "content": "Salut, ô Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut ! Enfants d'Ève, exilés, nous crions vers toi ; vers toi nous soupirons, gémissant et pleurant dans cette vallée de larmes. Ô toi, notre avocate, tourne vers nous tes regards miséricordieux. Et après cet exil, montre-nous Jésus, le fruit béni de tes entrailles. Ô clémente, ô miséricordieuse, ô douce Vierge Marie.\n\n℣. Priez pour nous, Sainte Mère de Dieu.\n℟. Afin que nous devenions dignes des promesses du Christ. Amen."
      },
      "pl": {
        "title": "Witaj Królowo (Salve Regina)",
        "subtitle": "Antyfona Maryjna",
        "content": "Witaj, Królowo, Matko miłosierdzia, życie, słodyczy i nadziejo nasza, witaj! Do Ciebie wołamy, wygnańcy, synowie Ewy; do Ciebie wzdychamy, jęcząc i płacząc w tym łez padole. Przeto, Orędowniczko nasza, one miłosierne oczy Twoje na nas zwróć, a Jezusa, błogosławiony owoc żywota Twojego, po tym wygnaniu nam okaż. O łaskawa, o litościwa, o słodka Panno Maryjo!\n\n℣. Módl się za nami, Święta Boża Rodzicielko.\n℟. Abyśmy się stali godnymi obietnic Chrystusowych. Amen."
      },
      "de": {
        "title": "Sei gegrüßt, o Königin (Salve Regina)",
        "subtitle": "Marianische Antiphon",
        "content": "Sei gegrüßt, o Königin, Mutter der Barmherzigkeit, unser Leben, unsre Wonne und unsre Hoffnung, sei gegrüßt! Zu dir rufen wir verbannte Kinder Evas; zu dir seufzen wir trauernd und weinend in diesem Tal der Tränen. Wohlan denn, unsre Fürsprecherin, wende deine barmherzigen Augen uns zu, und nach diesem Elend zeige uns Jesus, die gebenedeite Frucht deines Leibes. O gütige, o milde, o süße Jungfrau Maria! Bitte für uns, heilige Gottesmutter, auf dass wir würdig werden der Verheißungen Christi. Amen."
      },
      "tl": {
        "title": "Aba Po Santa Mariang Reyna (Salve Regina)",
        "subtitle": "Antipona kay Maria",
        "content": "Aba Po Santa Mariang Reyna, Ina ng Awa, ikaw ang kabuhayan at katamisan; Aba pinananaligan ka namin. Ikaw nga ang tinatawag namin, pinapanaw na taong anak ni Eva. Ikaw rin ang pinagbubuntuhang-hininga namin ng aming pagtangis dito sa lupang bayang kahapis-hapis. Ay aba, pintakasi ka namin, ilingon mo sa amin ang mga mata mong maawain, at saka kung matapos yaring pagpanaw sa amin, ipakita mo sa amin ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, maawain, maalam at matamis na Birhen! Ipanalangin mo kami, Reyna ng kasantu-santuhang Rosaryo, nang kami'y maging dapat makinabang sa mga pangako ni Hesukristo. Amen."
      },
      "ko": {
        "title": "성모 찬송 (Salve Regina)",
        "subtitle": "성모 마리아 후렴",
        "content": "모후이시며 사랑이 넘친 어머니, 우리의 생명, 기쁨, 희망이신 어머니, 당신 우러러 하와의 그 자손들이 눈물을 흘리며 부르짖나이다. 슬픔의 골짜기에서 우리들의 탄식 소리를 들어주소서. 우리들의 주보 성모님, 인자하신 눈으로 우리를 굽어보소서. 귀양살이 끝날 때에 당신의 아들 우리 주 예수님을 뵙게 하소서. 너그러우시고 자애로우시며 오! 아름다우신 동정 마리아님! 천주의 성모님, 저희를 위하여 빌어주시어 그리스도께서 약속하신 영원한 생명을 얻게 하소서. 아멘."
      },
      "vi": {
        "title": "Kinh Lạy Nữ Vương (Salve Regina)",
        "subtitle": "Ca Vịnh Kính Đức Mẹ",
        "content": "Lạy Nữ Vương Mẹ nhân lành làm cho chúng con được sống, được vui, được cậy. Thân lạy Mẹ! Chúng con, con cháu Еva ở chốn khách đày kêu đến cùng Bà; chúng con ở nơi khóc lóc than thở kêu khẩn Bà thương. Hỡi Ôi! Bà là Chúa bầu chúng con, xin ghé mặt thương xem chúng con. Đến sau khỏi đày, xin cho chúng con được thấy Đức Chúa Giêsu con lòng Bà gồm phúc lạ. Ôi khoan thay! Nhân thay! Dịu thay! Thánh Maria trọn đời đồng trinh. Amen."
      },
      "ml": {
        "title": "പരിശുദ്ധ രാജ്ഞീ (സാൽവേ റെജീന)",
        "subtitle": "മരിയൻ പ്രാർത്ഥന",
        "content": "പരിശുദ്ധ രാജ്ഞീ, കരുണയുടെ മാതാവേ, സ്വസ്തി! ഞങ്ങളുടെ ജീവനും മാധുര്യവും ശരണവുമേ, സ്വസ്തി! ഹവ്വായുടെ പുറന്തള്ളപ്പെട്ട മക്കളായ ഞങ്ങൾ അങ്ങേ പക്കൽ നിലവിളിക്കുന്നു. കണ്ണുനീരിന്റെ ഈ താഴ്‌വരയിൽ വിങ്ങിപ്പൊട്ടി കരഞ്ഞുകൊണ്ട് അങ്ങേ പക്കൽ ഞങ്ങൾ നെടുവീർപ്പിടുന്നു. ആകയാൽ ഞങ്ങളുടെ മദ്ധ്യസ്ഥേ, അങ്ങയുടെ കരുണയുള്ള കണ്ണുകൾ ഞങ്ങളുടെ നേരെ തിരിക്കണമേ. ഞങ്ങളുടെ ഈ പ്രവാസത്തിനു ശേഷം അങ്ങയുടെ ഉദരത്തിന്റെ അനുഗ്രഹീത ഫലമായ ഈശോയെ ഞങ്ങൾക്കു കാണിച്ചുതരണമേ. കരുണയും വാത്സല്യവും മാധുര്യവും നിറഞ്ഞ കന്യകാമറിയമേ! ആമ്മേൻ."
      },
      "id": {
        "title": "Salam, Ya Ratu (Salve Regina)",
        "subtitle": "Antifon Maria",
        "content": "Salam, Ya Ratu, Bunda yang berbelas kasih, hidup, hiburan dan harapan kami. Kami semua memanjatkan permohonan, kami amat susah, mengeluh, mengesah dalam lembah duka ini. Ya Ibunda, ya pelindung kami, limpahkanlah kasih sayang-Mu yang besar kepada kami. Dan Yesus, Putra-Mu yang terpuji itu, semoga Kau tunjukkan kepada kami. O Ratu, o Ibu, o Maria Bunda Kristus. Doakanlah kami, ya Santa Bunda Allah, supaya kami dapat menikmati janji Kristus. Amin."
      },
      "sw": {
        "title": "Salamu Malkia (Salve Regina)",
        "subtitle": "Antifona ya Bikira Maria",
        "content": "Salamu Malkia, Mama mwenye huruma, uzima, tulizo na matumaini yetu, salamu. Tunakusihi uhamishoni sisi watoto wa Eva. Tunakulilia tukilalamika na kuhuzunika katika bonde hili la machozi. Haya basi, Mwombezi wetu, utuangalie kwa macho yako ya huruma. Na mwisho wa uhamisho huu utuonyeshe Yesu, mzao mbarikiwa wa tumbo lako. Ee mpole, ee mwema, ee mpendelevu Bikira Maria. Utuombee, ee Mzazi Mtakatifu wa Mungu, tupate kustahili ahadi za Kristo. Amina."
      },
      "hr": {
        "title": "Zdravo Kraljice (Salve Regina)",
        "subtitle": "Marijanska antifona",
        "content": "Zdravo Kraljice, Majko milosrđa, živote, slasti i ufanje naše, zdravo. K tebi vapijemo prognani sinovi Evini. K tebi uzdišemo tugujući i plačući u ovoj suznoj dolini. Svrni, dakle, zagovornice naša, one svoje milostive oči na nas te nam poslije ovoga progona pokaži Isusa, blagoslovljeni plod utrobe svoje. O blaga, o mila, o slatka Djevice Marijo! Moli za nas, sveta Bogorodice, da dostojni postanemo obećanja Kristovih. Amen."
      },
      "ht": {
        "title": "Salve Rèn (Salve Regina)",
        "subtitle": "Antifòn pou Vyèj Mari",
        "content": "Salve Rèn, Manman mizèrikòd, lavi nou, dousè nou, ak espwa nou, salve. Se nan pye ou nou rele, nou menm pitit Èv ki nan egzil. Se nan pye ou n'ap pouse soupi, n'ap plenn epi n'ap kriye nan vale dlo nan je sa a. Tanpri, ou menm k'ap plede pou nou an, vire je mizèrikòd ou yo sou nou; epi apre egzil sa a, montre nou Jezi, pitit ki beni nan vant ou a. O Mari ki gen bon kè, ki gen kè sansib, o dous Vyèj Mari! Lapriyè pou nou, Manman Bondye ki sen, pou nou kapab merite pwomès Jezikri yo. Amèn."
      }
    }
  },
  {
    "id": "guardian_angel",
    "canonical_name": "Ángel de la Guarda",
    "latin_name": "Angele Dei",
    "suggestedMoment": "morning",
    "order": 7,
    "translations": {
      "la": {
        "title": "Angele Dei",
        "subtitle": "Ad Angelum Custodem",
        "content": "Angele Dei, qui custos es mei, me, tibi commissum pietate superna, illumina, custodi, rege et guberna. Amen."
      },
      "es": {
        "title": "Ángel de la Guarda",
        "subtitle": "Oración al Ángel Custodio",
        "content": "Ángel de Dios, que eres mi custodio, pues la piedad divina me ha encomendado a ti: ilumíname, guárdame, rígeme y gobiérname en este día y en esta noche. Líbrame del pecado y guíame por el camino de la santidad. Amén."
      },
      "en": {
        "title": "Guardian Angel Prayer",
        "subtitle": "To the Holy Guardian Angel",
        "content": "Angel of God, my guardian dear, to whom God's love commits me here: ever this day (and night) be at my side, to light and guard, to rule and guide. Deliver me from sin and guide my steps on the pathway to eternal life. Amen."
      },
      "pt": {
        "title": "Santo Anjo da Guarda",
        "subtitle": "Ao Anjo Custódio",
        "content": "Santo Anjo do Senhor, meu zeloso guardião, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Afasta-me do pecado e conduz-me no caminho do bem. Amém."
      },
      "it": {
        "title": "Angelo di Dio",
        "subtitle": "All'Angelo Custode",
        "content": "Angelo di Dio, che sei il mio custode, illumina, custodisci, reggi e governa me, che ti fui affidato dalla pietà celeste. Preservami dal peccato e guidami sempre nella grazia del Signore. Amen."
      },
      "fr": {
        "title": "Prière à l'Ange Gardien",
        "subtitle": "À l'Ange Gardien",
        "content": "Ange de Dieu, qui es mon gardien, et à qui la bonté divine m'a confié: éclaire-moi, protège-moi, guide-moi et gouverne-moi en ce jour et en cette nuit. Préserve-moi de toute faute et conduis mes pas vers Dieu. Amen."
      },
      "pl": {
        "title": "Aniele Boży",
        "subtitle": "Modlitwa do Anioła Stróża",
        "content": "Aniele Boży, Stróżu mój, Ty zawsze przy mnie stój. Rano, w wieczór, we dnie, w nocy bądź mi zawsze ku pomocy. Strzeż duszy i ciała mego i zaprowadź mnie do żywota wiecznego. Amen."
      },
      "de": {
        "title": "Schutzengelgebet",
        "subtitle": "Gebet zum Heiligen Schutzengel",
        "content": "Heiliger Schutzengel mein, lass mich dir empfohlen sein. In allen Nöten steh mir bei, und leite mich zu Gott getreu. Bewahre mich vor aller Sünde und führe meine Schritte auf dem Weg des Herrn. Amen."
      },
      "tl": {
        "title": "Panalangin sa Anghel na Tagatanod",
        "subtitle": "Sa Banal na Anghel na Tagapagbantay",
        "content": "Anghel ng Diyos, tagatanod kong mahal, dahil sa pag-ibig ng Diyos ay ipinagkatiwala ako sa iyo: sa araw na ito ay lagi kang sumiping sa akin, upang magliwanag at magbantay, mamahala at gumabay. Iligtas mo ako sa kasalanan at gabayan sa landas ng Panginoon. Amen."
      },
      "ko": {
        "title": "수호천사에게 바치는 기도",
        "subtitle": "수호천사 공경",
        "content": "하느님의 천사, 저의 수호천사님, 인자하신 주님께서 저를 당신께 맡기셨으니, 오늘 저를 비추시고 지켜주시며, 다스리시고 이끌어 주소서. 아멘."
      },
      "vi": {
        "title": "Kinh Thiên Thần Bản Mệnh",
        "subtitle": "Cầu Cùng Thiên Thần Hộ Thủ",
        "content": "Lạy Thiên Thần Bản Mệnh của con, nhờ lòng nhân từ Chúa đã giao phó con cho Người: xin soi sáng, giữ gìn, cai quản và hướng dẫn con trong ngày hôm nay và đêm nay. Xin cứu con khỏi tội lỗi và dẫn dắt con trên con đường nên thánh. Amen."
      },
      "ml": {
        "title": "കാവൽ മാലാഖയോടുള്ള പ്രാർത്ഥന",
        "subtitle": "വിശുദ്ധ കാവൽ മാലാഖ",
        "content": "ദൈവത്തിന്റെ മാലാഖയേ, എന്റെ കാവൽക്കാരാ, ദൈവത്തിന്റെ കരുണയാൽ എന്നെ അങ്ങേയ്ക്ക് ഭരമേൽപ്പിച്ചിരിക്കുന്നുവല്ലോ. ഇന്ന് എന്നെ പ്രകാശിപ്പിക്കുകയും കാത്തുസൂക്ഷിക്കുകയും നയിക്കുകയും ഭരിക്കുകയും ചെയ്യണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Doa Malaikat Pelindung",
        "subtitle": "Kepada Malaikat Pelindung Kudus",
        "content": "Malaikat Allah, engkau yang diserahi oleh kemurahan ilahi untuk melindungi aku: terangilah, lindungilah, bimbinglah, dan hantarlah aku pada hari ini dan malam ini. Bebaskanlah aku dari dosa dan tuntunlah langkahku di jalan kekudusan. Amin."
      },
      "sw": {
        "title": "Sala kwa Malaika Mlinzi",
        "subtitle": "Kwa Malaika Mtakatifu Mlinzi",
        "content": "Malaika wa Mungu, mlinzi wangu mpendwa, ambaye pendo la Mungu limeniweka chini ya ulinzi wako: leo hii unipatie mwanga, unilinze, uniongoze na unitawale. Uniepushe na dhambi na uongoze hatua zangu katika njia ya utakatifu. Amina."
      },
      "hr": {
        "title": "Anđele Čuvaru",
        "subtitle": "Molitva svetom Anđelu Čuvaru",
        "content": "Anđele Božji, čuvaru moj, koga mi je dobri Bog dao za čuvara: prosvijetli me danas, čuvaj, upravljaj i vodi. Oslobodi me od grijeha i vodi moje korake putem svetosti. Amen."
      },
      "ht": {
        "title": "Lapriyè Zanj Gadyen",
        "subtitle": "Pou Zanj Gadyen ki Sen an",
        "content": "Zanj Bondye, ki se gadyen mwen, poutèt bonte Bondye te konfye mwen nan men ou: klere mwen, pwoteje mwen, dirije mwen epi gouvène mwen nan jounen sa a ak nan nwit sa a. Delivre mwen anba peche epi gide pa mwen sou chemen sentete a. Amèn."
      }
    }
  },
  {
    "id": "act_of_contrition",
    "canonical_name": "Acto de Contrición",
    "latin_name": "Actus Contritionis",
    "suggestedMoment": "evening",
    "order": 8,
    "translations": {
      "la": {
        "title": "Actus Contritionis",
        "subtitle": "Poenitentia et Venia",
        "content": "Deus meus, ex toto corde paenitet me omnium meorum peccatorum, eaque detestor, quia peccando offendi Te, summe bonum et super omnia amabilem. Firmiter propono, adiuvante gratia tua, de cetero me non peccaturum peccandique occasiones proximas fugiturum. Amen."
      },
      "es": {
        "title": "Acto de Contrición",
        "subtitle": "Dolor y Arrepentimiento de los Pecados",
        "content": "Jesús, mi Señor y Redentor, yo me arrepiento de todos los pecados que he cometido hasta hoy, y me pesa de todo corazón, porque con ellos he ofendido a un Dios tan bueno. Propongo firmemente no volver a pecar y confío en que, por tu infinita misericordia, me has de conceder el perdón de mis culpas y me has de llevar a la vida eterna. Amén."
      },
      "en": {
        "title": "Act of Contrition",
        "subtitle": "Repentance and Divine Mercy",
        "content": "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, Who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen."
      },
      "pt": {
        "title": "Ato de Contrição",
        "subtitle": "Arrependimento e Perdão",
        "content": "Meu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois tão bom e amável. Prometo firmemente, com a vossa graça, nunca mais pecar e evitar as ocasiões de pecado. Senhor, tende piedade de mim. Amém."
      },
      "it": {
        "title": "Atto di Dolore",
        "subtitle": "Pentimento e Perdono",
        "content": "Mio Dio, mi pento e mi dolgo con tutto il cuore dei miei peccati, perché peccando ho meritato i tuoi castighi e molto più perché ho offeso Te, infinitamente buono e degno di essere amato sopra ogni cosa. Propongo con il tuo santo aiuto di non offenderti mai più e di fuggire le occasioni prossime di peccato. Signore, misericordia, perdonami. Amen."
      },
      "fr": {
        "title": "Acte de Contrition",
        "subtitle": "Repentir et Miséricorde",
        "content": "Mon Dieu, j'ai un très grand regret de vous avoir offensé, parce que vous êtes infiniment bon, infiniment aimable, et que le péché vous déplaît. Je prends la ferme résolution, avec le secours de votre sainte grâce, de ne plus vous offenser et de faire pénitence. Amen."
      },
      "pl": {
        "title": "Akt Żalu",
        "subtitle": "Żal za Grzechy i Pokuta",
        "content": "Ach, żałuję za me złości jedynie dla Twej miłości, Boże mój, o Boże wielki, uwielbiony w dobroci wszelkiej. Postanawiam z pomocą łaski Bożej szczerze się poprawić i unikać okazji do grzechu. Panie, zmiłuj się nade mną. Amen."
      },
      "de": {
        "title": "Reuegebet",
        "subtitle": "Reue und göttliche Barmherzigkeit",
        "content": "Mein Herr und mein Gott, es reut mich von ganzem Herzen, dass ich dich beleidigt habe. Du bist das höchste Gut, und du verdienst meine ganze Liebe. Ich will mich bessern und die Gelegenheiten zur Sünde meiden. Herr, erbarme dich meiner, sei mir gnädig und vergib mir. Amen."
      },
      "tl": {
        "title": "Pagsisisi",
        "subtitle": "Pagtitika at Banal na Awa",
        "content": "Panginoon kong Hesukristo, Diyos at Taong totoo, Gumawa at Sumakop sa akin; pinagsisisihan kong masakit sa tanang loob ko ang dilang pagkakasala ko sa Iyo, dahil sa Ikaw ay Diyos na lubhang mabuti at dapat ibigin nang higit sa lahat. Nagtitika akong matibay na di na muling magkakasala sa Iyo, at iiwasan ko ang mga pagkakataong makapagdudulot ng pagkakasala. Patawarin Mo po ako sa tulong ng Iyong biyaya. Amen."
      },
      "ko": {
        "title": "통회기도",
        "subtitle": "참회와 하느님의 자비",
        "content": "오 저의 하느님, 제가 주님을 거슬러 지은 모든 죄를 진심으로 통회하나이다. 주님은 지극히 선하시고 마땅히 모든 사랑과 공경을 받으실 분이시기에 제 죄를 미워하며, 주님의 은총으로 다시는 죄를 짓지 않고 죄의 기회를 멀리하기로 굳게 결심하나이다. 아멘."
      },
      "vi": {
        "title": "Kinh Ăn Năn Tội",
        "subtitle": "Thống Hối và Lòng Thương Xót",
        "content": "Lạy Chúa Giêsu, Chúa con và Đấng Cứu Chuộc con, con hết lòng ăn năn thống hối mọi tội lỗi con đã phạm cho đến nay, vì con đã xúc phạm đến Chúa là Đấng vô cùng nhân lành và đáng mến trên hết mọi sự. Nhờ ơn Chúa giúp, con quyết tâm chừa cải, không dám phạm tội nữa và lánh xa các dịp tội. Amen."
      },
      "ml": {
        "title": "മനസ്താപപ്രകരണം",
        "subtitle": "അനുതാപവും ദൈവകരുണയും",
        "content": "എന്റെ ദൈവമേ, ഏറ്റവും നല്ലവനും എല്ലാറ്റിനുമുപരി സ്നേഹിക്കപ്പെടുവാൻ യോഗ്യനുമായ അങ്ങേക്കെതിരായി പാപം ചെയ്തുപോയതിനാൽ പൂർണ്ണഹൃദയത്തോടെ ഞാൻ മനസ്തപിക്കുന്നു. അങ്ങയുടെ തിരുവുള്ളത്തെ ദ്രോഹിച്ചതിനാൽ എന്റെ പാപങ്ങളെ ഞാൻ വെറുക്കുന്നു. അങ്ങയുടെ പ്രസാദവരത്തിന്റെ സഹായത്താൽ ഇനിമേൽ പാപം ചെയ്യുകയില്ലെന്നും പാപസാഹചര്യങ്ങളെ ഉപേക്ഷിക്കുമെന്നും ഞാൻ ദൃഢമായി പ്രതിജ്ഞ ചെയ്യുന്നു. ആമ്മേൻ."
      },
      "id": {
        "title": "Doa Tobat",
        "subtitle": "Penyesalan dan Kerahiman Ilahi",
        "content": "Ya Allahku, aku menyesal dengan segenap hati atas semua dosaku, dan aku membenci dosa-dosaku itu karena aku telah menghina Engkau, Tuhan yang Mahabaik dan patut dicintai di atas segala sesuatu. Dengan bantuan rahmat-Mu, aku berniat teguh untuk tidak berbuat dosa lagi dan menghindari segala kesempatan berdosa. Amin."
      },
      "sw": {
        "title": "Sala ya Majuto",
        "subtitle": "Toba na Huruma ya Mungu",
        "content": "Mungu wangu, najuta kwa moyo wote kwa sababu ya dhambi zangu zote, na nazichukia kwa sababu zimekuchukiza Wewe, Mungu wangu, uliye mwema kabisa na unayestahili kupendwa kuliko vyote. Nakusudia kwa dhati, kwa msaada wa neema yako, kutotenda dhambi tena na kuepuka nafasi za dhambi. Amina."
      },
      "hr": {
        "title": "Čin Kajanja",
        "subtitle": "Pokajanje i Božje milosrđe",
        "content": "Moj Bože, kajem se od svega srca za sve svoje grijehe i mrzim ih, jer sam griješeći uvrijedio Tebe, koji si neizmjerno dobar i dostojan svake ljubavi. Čvrsto odlučujem, uz pomoć Tvoje milosti, da više neću griješiti i da ću bježati od svake grešne prigode. Amen."
      },
      "ht": {
        "title": "Ak Kontrisyon",
        "subtitle": "Repantans ak Mizèrikòd Bondye",
        "content": "Bondye mwen, mwen gen gwo lapenn ak tout kè mwen poutèt tout peche mwen fè, epi mwen rayi yo paske lè mwen peche mwen ofanse ou, ou menm ki tou bon epi ki merite tout lanmou mwen. Mwen pran gwo rezolisyon, avèk sekou gras ou a, pou mwen pa peche ankò epi pou mwen kouri lwen tout okazyon peche. Amèn."
      }
    }
  },
  {
    "id": "angelus",
    "canonical_name": "El Ángelus",
    "latin_name": "Angelus Domini",
    "suggestedMoment": "anytime",
    "order": 9,
    "translations": {
      "la": {
        "title": "Angelus Domini",
        "subtitle": "Incarnationis Mysterium",
        "content": "℣. Angelus Domini nuntiavit Mariae.\n℟. Et concepit de Spiritu Sancto.\n\nAve Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.\n\n℣. Ecce ancilla Domini.\n℟. Fiat mihi secundum verbum tuum.\n\nAve Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.\n\n℣. Et Verbum caro factum est.\n℟. Et habitavit in nobis.\n\nAve Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.\n\n℣. Ora pro nobis, Sancta Dei Genetrix.\n℟. Ut digni efficiamur promissionibus Christi.\n\nOremus:\nGratiam tuam, quaesumus, Domine, mentibus nostris infunde; ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus, per passionem eius et crucem, ad resurrectionis gloriam perducamur. Per eundem Christum Dominum nostrum. Amen."
      },
      "es": {
        "title": "El Ángelus",
        "subtitle": "Misterio de la Encarnación",
        "content": "℣. El Ángel del Señor anunció a María.\n℟. Y concibió por obra y gracia del Espíritu Santo.\n\nDios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.\n\n℣. He aquí la esclava del Señor.\n℟. Hágase en mí según tu palabra.\n\nDios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.\n\n℣. Y el Verbo se hizo carne.\n℟. Y habitó entre nosotros.\n\nDios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.\n\n℣. Ruega por nosotros, Santa Madre de Dios.\n℟. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.\n\nOremos:\nDerrama, Señor, tu gracia sobre nuestros corazones; para que habiendo conocido por el anuncio del Ángel la encarnación de tu Hijo Jesucristo, seamos conducidos por su pasión y su cruz a la gloria de la resurrección. Por Jesucristo Nuestro Señor. Amén."
      },
      "en": {
        "title": "The Angelus",
        "subtitle": "Mystery of the Incarnation",
        "content": "℣. The Angel of the Lord declared unto Mary.\n℟. And she conceived of the Holy Spirit.\n\nHail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.\n\n℣. Behold the handmaid of the Lord.\n℟. Be it done unto me according to thy word.\n\nHail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.\n\n℣. And the Word was made flesh.\n℟. And dwelt among us.\n\nHail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.\n\n℣. Pray for us, O Holy Mother of God.\n℟. That we may be made worthy of the promises of Christ.\n\nLet us pray:\nPour forth, we beseech Thee, O Lord, Thy grace into our hearts; that we, to whom the Incarnation of Christ, Thy Son, was made known by the message of an Angel, may by His Passion and Cross be brought to the glory of His Resurrection. Through the same Christ our Lord. Amen."
      },
      "pt": {
        "title": "O Ângelus",
        "subtitle": "Mistério da Encarnação",
        "content": "℣. O Anjo do Senhor anunciou a Maria.\n℟. E ela concebeu do Espírito Santo.\n\nAve Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.\n\n℣. Eis aqui a serva do Senhor.\n℟. Faça-se em mim segundo a vossa palavra.\n\nAve Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.\n\n℣. E o Verbo se fez carne.\n℟. E habitou entre nós.\n\nAve Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.\n\n℣. Rogai por nós, Santa Mãe de Deus.\n℟. Para que sejamos dignos das promessas de Cristo.\n\nOremos:\nInfundi, Senhor, a vossa graça em nossas almas, para que nós, que pela anunciação do Anjo conhecemos a encarnação de Cristo, vosso Filho, pela sua paixão e cruz cheguemos à glória da ressurreição. Por Cristo, Nosso Senhor. Amém."
      },
      "it": {
        "title": "L'Angelus",
        "subtitle": "Mistero dell'Incarnazione",
        "content": "℣. L'Angelo del Signore portò l'annunzio a Maria.\n℟. Ed ella concepì per opera dello Spirito Santo.\n\nAve, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.\n\n℣. Ecco l'ancella del Signore.\n℟. Si faccia di me secondo la tua parola.\n\nAve, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.\n\n℣. E il Verbo si è fatto carne.\n℟. E ha abitato fra noi.\n\nAve, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.\n\n℣. Prega per noi, Santa Madre di Dio.\n℟. Perché siamo resi degni delle promesse di Cristo.\n\nPreghiamo:\nInfondi nel nostro spirito la tua grazia, o Padre; tu che all'annunzio dell'Angelo ci hai rivelato l'incarnazione del tuo Figlio, per la sua passione e la sua croce guidaci alla gloria della risurrezione. Per Cristo nostro Signore. Amen."
      },
      "fr": {
        "title": "L'Angélus",
        "subtitle": "Mystère de l'Incarnation",
        "content": "℣. L'Ange du Seigneur apporta l'annonce à Marie.\n℟. Et elle conçut du Saint-Esprit.\n\nJe vous salue Marie, comblée de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.\n\n℣. Voici la servante du Seigneur.\n℟. Qu'il me soit fait selon ta parole.\n\nJe vous salue Marie, comblée de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.\n\n℣. Et le Verbe s'est fait chair.\n℟. Et il a habité parmi nous.\n\nJe vous salue Marie, comblée de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.\n\n℣. Priez pour nous, Sainte Mère de Dieu.\n℟. Afin que nous devenions dignes des promesses du Christ.\n\nPrions :\nRépands, Seigneur, ta grâce dans nos cœurs ; par le message de l'Ange, tu nous as fait connaître l'incarnation de ton Fils bien-aimé : conduis-nous, par sa passion et par sa croix, jusqu'à la gloire de la résurrection. Par le Christ, notre Seigneur. Amen."
      },
      "pl": {
        "title": "Anioł Pański",
        "subtitle": "Tajemnica Wcielenia",
        "content": "℣. Anioł Pański zwiastował Pannie Maryi.\n℟. I poczęła z Ducha Świętego.\n\nZdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi teraz i w godzinę śmierci naszej. Amen.\n\n℣. Oto ja służebnica Pańska.\n℟. Niech mi się stanie według słowa Twego.\n\nZdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi teraz i w godzinę śmierci naszej. Amen.\n\n℣. A Słowo Ciałem się stało.\n℟. I mieszkało między nami.\n\nZdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi teraz i w godzinę śmierci naszej. Amen.\n\n℣. Módl się za nami, Święta Boża Rodzicielko.\n℟. Abyśmy się stali godnymi obietnic Chrystusowych.\n\nMódlmy się:\nŁaskę Twoją, prosimy Cię, Panie, wlej w serca nasze, abyśmy poznawszy za zwiastowaniem anielskim Wcielenie Chrystusa, Syna Twego, przez mękę Jego i krzyż do chwały zmartwychwstania byli doprowadzeni. Przez Chrystusa, Pana naszego. Amen."
      },
      "de": {
        "title": "Der Engel des Herrn (Angelus)",
        "subtitle": "Geheimnis der Menschwerdung",
        "content": "Der Engel des Herrn brachte Maria die Botschaft. Und sie empfing vom Heiligen Geist. Gegrüßet seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen. Siehe, ich bin die Magd des Herrn. Mir geschehe nach deinem Wort. Und das Wort ist Fleisch geworden. Und hat unter uns gewohnt. Bitte für uns, heilige Gottesmutter, auf dass wir würdig werden der Verheißungen Christi. Lasset uns beten: Allmächtiger Gott, gieße deine Gnade in unsere Herzen ein. Durch die Botschaft des Engels haben wir die Menschwerdung Christi, deines Sohnes, erkannt; führe uns durch sein Leiden und Kreuz zur Herrlichkeit der Auferstehung. Darum bitten wir durch Christus, unseren Herrn. Amen."
      },
      "tl": {
        "title": "Ang Angelus (Orasyon)",
        "subtitle": "Misteryo ng Pagkakatawang-tao",
        "content": "Binati ng Anghel ng Panginoon si Maria. At siya'y naglihi lalang ng Espiritu Santo. Aba Ginoong Maria, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen. Narito ang alipin ng Panginoon. Maganap sa akin ayon sa wika mo. At ang Salita ay nagkatawang-tao. At nakipamuhay sa atin. Ipanalangin mo kami, O Santang Ina ng Diyos, nang kami'y maging dapat makinabang sa mga pangako ni Hesukristo. Manalangin tayo: Panginoon naming Diyos, kasihan Mo nawa ang aming mga kaluluwa ng Iyong mahal na biyaya; at yayamang dahilan sa pamamalita ng Anghel ay nakilala namin ang pagkakatawang-tao ni Hesukristong Anak Mo, alang-alang sa Kanyang mahal na pagpapakasakit at pagkamatay sa Krus, papakinabangin Mo kami ng Kanyang pagkabuhay na mag-uli sa kaluwalhatian sa langit. Alang-alang kay Hesukristong aming Panginoon. Amen."
      },
      "ko": {
        "title": "삼종기도 (Angelus)",
        "subtitle": "강생의 신비",
        "content": "주님의 천사가 마리아께 아뢰니, 성령으로 잉태하셨나이다. 은총이 가득하신 마리아님, 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다. 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘. 주님의 종이오니 그대로 제게 이루어지소서. 이에 말씀이 사람이 되시어 저희 가운데 계시나이다. 천주의 성모님, 저희를 위하여 빌어주시어 그리스도께서 약속하신 영원한 생명을 얻게 하소서. 기도합시다: 하느님, 천사의 아룀으로 성자 그리스도께서 사람이 되심을 알았사오니, 그의 수난과 십자가로 부활의 영광에 이르는 은총을 저희 마음속에 부어주소서. 우리 주 그리스도를 통하여 비나이다. 아멘."
      },
      "vi": {
        "title": "Kinh Truyền Tin (Angelus)",
        "subtitle": "Mầu Nhiệm Nhập Thể",
        "content": "Đức Chúa Trời sai Thánh Thiên Thần truyền tin cho Rất Thánh Đức Bà Maria. Và Rất Thánh Đức Bà chịu thai bởi phép Đức Chúa Thánh Thần. Kính mừng Maria đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ. Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen. Này tôi là tôi tá Đức Chúa Trời. Tôi xin vâng như lời Thánh Thiên Thần truyền. Chốc ấy Ngôi Thứ Hai xuống thế làm người. Và ở cùng chúng con. Lạy Rất Thánh Đức Mẹ Chúa Trời, xin cầu cho chúng con, đáng chịu lấy những sự Chúa Kitô đã hứa. Chúng con lạy ơn Đức Chúa Trời, xin ban ơn xuống trong linh hồn chúng con là kẻ đã nhờ lời Thánh Thiên Thần truyền mà biết thật Chúa Kitô là Con Đức Chúa Trời đã xuống thế làm người, thì xin vì công ơn Con Chúa chịu nạn chịu chết trên cây Thánh Giá, cho chúng con ngày sau khi sống lại được đến nơi vinh hiển, cũng vì công nghiệp Chúa Kitô là Chúa chúng con. Amen."
      },
      "ml": {
        "title": "കർത്താവിന്റെ മാലാഖ (ത്രിസന്ധ്യാജപം)",
        "subtitle": "മനുഷ്യാവതാര രഹസ്യം",
        "content": "കർത്താവിന്റെ മാലാഖ പരിശുദ്ധ മറിയത്തോട് വചിച്ചു; പരിശുദ്ധാത്മാവിനാൽ മറിയം ഗർഭം ധരിച്ചു. നന്മനിറഞ്ഞ മറിയമേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു. പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ. ഇതാ കർത്താവിന്റെ ദാസി; നിന്റെ വചനം പോലെ എന്നിൽ ഭവിക്കട്ടെ. വചനം മാംസമായി നമ്മുടെ ഇടയിൽ വസിച്ചു. ഈശോമിശിഹായുടെ വാഗ്ദാനങ്ങൾക്ക് ഞങ്ങൾ യോഗ്യരാകുവാൻ, സർവ്വശക്തനായ ദൈവത്തിന്റെ പരിശുദ്ധ മാതാവേ, ഞങ്ങൾക്കുവേണ്ടി അപേക്ഷിക്കണമേ. പ്രാർത്ഥിക്കാം: സർവ്വശക്തനായ ദൈവമേ, മാലാഖയുടെ സന്ദേശത്താൽ അങ്ങയുടെ പുത്രനായ ഈശോമിശിഹായുടെ മനുഷ്യാവതാരം അറിഞ്ഞ ഞങ്ങൾ, അവിടുത്തെ പീഡാനുഭവത്താലും കുരിശുമരണത്താലും ഉയിർപ്പിന്റെ മഹിമ പ്രാപിക്കുവാൻ അങ്ങയുടെ കൃപ ഞങ്ങളുടെ ഹൃദയങ്ങളിൽ ചൊരിയണമേ. ഞങ്ങളുടെ കർത്താവായ മിശിഹാ വഴി ഈ പ്രാർത്ഥന കേട്ടരുളണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Doa Malaikat Tuhan (Angelus)",
        "subtitle": "Misteri Inkarnasi",
        "content": "Malaikat Tuhan menyampaikan kabar kepada Maria. Dan ia mengandung dari Roh Kudus. Salam Maria, penuh rahmat, Tuhan sertamu, terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin. Aku ini hamba Tuhan. Terjadilah padaku menurut perkataanmu. Sabda sudah menjadi daging. Dan tinggal di antara kita. Doakanlah kami, ya Santa Bunda Allah, supaya kami dapat menikmati janji Kristus. Marilah berdoa: Ya Allah, karena kabar Malaikat kami telah mengetahui bahwa Yesus Kristus Putra-Mu menjadi manusia; curahkanlah rahmat-Mu ke dalam hati kami, supaya karena sengsara dan salib-Nya kami dibawa kepada kemuliaan kebangkitan. Demi Kristus, Tuhan kami. Amin."
      },
      "sw": {
        "title": "Malaika wa Bwana (Angelus)",
        "subtitle": "Fumbo la Umwilisho",
        "content": "Malaika wa Bwana alimpasha habari Maria. Naye akapata mimba kwa uwezo wa Roho Mtakatifu. Salamu Maria, umejaa neema, Bwana yu nawe; umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa. Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina. Tazama, mimi ni mjakazi wa Bwana. Nitendewe kama ulivyosema. Neno akawa mwili. Akakaa kwetu. Utuombee, ee Mzazi Mtakatifu wa Mungu, tupate kustahili ahadi za Kristo. Tuombe: Ee Bwana, tunakuomba utie neema yako mioyoni mwetu, ili sisi tuliojua kwa kupashwa habari na Malaika kuwa Kristo Mwanao amefanyika mtu, kwa mateso na msalaba wake tuifikie utukufu wa ufufuko. Kwa njia ya Kristo Bwana wetu. Amina."
      },
      "hr": {
        "title": "Anđeo Gospodnji (Angelus)",
        "subtitle": "Otajstvo Utjelovljenja",
        "content": "Anđeo Gospodnji navijestio Mariji. I ona je začela po Duhu Svetomu. Zdravo Marijo, milosti puna, Gospodin s tobom, blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus. Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen. Evo službenice Gospodnje. Neka mi bude po tvojoj riječi. I Riječ je tijelom postala. I prebivala među nama. Moli za nas, sveta Bogorodice, da dostojni postanemo obećanja Kristovih. Pomolimo se: Milost svoju, molimo te, Gospodine, ulij u duše naše, da mi, koji smo po anđelovu navještenju spoznali utjelovljenje Krista, Sina tvoga, po muci njegovoj i križu k slavi uskrsnuća privedeni budemo. Po Kristu Gospodinu našem. Amen."
      },
      "ht": {
        "title": "Anjelis (Zanj Granmèt la)",
        "subtitle": "Mistè Enkanasyon an",
        "content": "Zanj Granmèt la te pote nouvèl bay Mari. Epi li te ansent pa pouvwa Sentespri a. Jezi Mari, ou plen gras, Granmèt la avèk ou; ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou. Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn. Men sèvant Granmèt la. Se pou sa fèt pou mwen jan ou di a. Epi Pawòl la te tounen chè. Epi li te rete nan mitan nou. Lapriyè pou nou, Manman Bondye ki sen, pou nou kapab merite pwomès Jezikri yo. Ann lapriyè: Granmèt, nou tanpri, vide gras ou nan kè nou; nou menm ki te aprann pa mesaj Zanj lan kijan Jezikri, Pitit ou a, te vin tounen moun, fè nou rive nan glwa rezirèksyon an pa pasyon li ak kwa li. Pa pouvwa Jezikri, Granmèt nou an. Amèn."
      }
    }
  },
  {
    "id": "anima_christi",
    "canonical_name": "Alma de Cristo",
    "latin_name": "Anima Christi",
    "suggestedMoment": "anytime",
    "order": 10,
    "translations": {
      "la": {
        "title": "Anima Christi",
        "subtitle": "Oratio ad Sanctissimum Redemptorem",
        "content": "Anima Christi, sanctifica me.\nCorpus Christi, salva me.\nSanguis Christi, inebria me.\nAqua lateris Christi, lava me.\nPassio Christi, conforta me.\nO bone Iesu, exaudi me.\nIntra tua vulnera absconde me.\nNe permittas me separari a te.\nAb hoste maligno defende me.\nIn hora mortis meae voca me.\nEt iube me venire ad te,\nut cum Sanctis tuis laudem te\nin saecula saeculorum. Amen."
      },
      "es": {
        "title": "Alma de Cristo",
        "subtitle": "Oración de Intimidad con el Salvador",
        "content": "Alma de Cristo, santifícame.\nCuerpo de Cristo, sálvame.\nSangre de Cristo, embriágame.\nAgua del costado de Cristo, lávame.\nPasión de Cristo, confórtame.\n¡Oh, buen Jesús!, óyeme.\nDentro de tus llagas, escóndeme.\nNo permitas que me aparte de ti.\nDel maligno enemigo, defiéndeme.\nEn la hora de mi muerte, llámame.\nY mándame ir a ti,\npara que con tus santos te alabe,\npor los siglos de los siglos. Amén."
      },
      "en": {
        "title": "Soul of Christ (Anima Christi)",
        "subtitle": "Prayer to the Divine Redeemer",
        "content": "Soul of Christ, sanctify me.\nBody of Christ, save me.\nBlood of Christ, inebriate me.\nWater from the side of Christ, wash me.\nPassion of Christ, strengthen me.\nO good Jesus, hear me.\nWithin Thy wounds hide me.\nSuffer me not to be separated from Thee.\nFrom the malicious enemy defend me.\nIn the hour of my death call me,\nand bid me come unto Thee,\nthat with Thy Saints I may praise Thee\nforever and ever. Amen."
      },
      "pt": {
        "title": "Alma de Cristo",
        "subtitle": "Oração ao Santíssimo Salvador",
        "content": "Alma de Cristo, santificai-me.\nCorpo de Cristo, salvai-me.\nSangue de Cristo, inebriai-me.\nÁgua do lado de Cristo, lavai-me.\nPaixão de Cristo, confortai-me.\nÓ bom Jesus, ouvi-me.\nDentro das vossas chagas, escondei-me.\nNão permitais que me separe de vós.\nDo inimigo maligno, defendei-me.\nNa hora da minha morte, chamai-me.\nE mandai-me ir para vós,\npara que com os vossos Santos vos louve,\npor todos os séculos dos séculos. Amém."
      },
      "it": {
        "title": "Anima di Cristo",
        "subtitle": "Preghiera al Santissimo Salvatore",
        "content": "Anima di Cristo, santificami.\nCorpo di Cristo, salvami.\nSangue di Cristo, inebriami.\nAcqua del costato di Cristo, lavami.\nPassione di Cristo, confortami.\nO buon Gesù, esaudiscimi.\nNelle tue piaghe nascondimi.\nNon permettere che io sia separato da Te.\nDal nemico maligno difendimi.\nNell'ora della mia morte chiamami.\nE comanda che io venga a Te,\na lodarti con i tuoi Santi\nnei secoli dei secoli. Amen."
      },
      "fr": {
        "title": "Âme du Christ (Anima Christi)",
        "subtitle": "Prière au Saint Sauveur",
        "content": "Âme du Christ, sanctifie-moi.\nCorps du Christ, sauve-moi.\nSang du Christ, enivre-moi.\nEau du côté du Christ, lave-moi.\nPassion du Christ, fortifie-moi.\nÔ bon Jésus, exauce-moi.\nDans tes blessures, cache-moi.\nNe permets pas que je sois séparé de toi.\nDe l'ennemi perfide, défends-moi.\nÀ l'heure de ma mort, appelle-moi.\nEt ordonne-moi de venir à toi,\npour qu'avec tes saints je te loue,\ndans les siècles des siècles. Amen."
      },
      "pl": {
        "title": "Duszo Chrystusowa (Anima Christi)",
        "subtitle": "Modlitwa do Najświętszego Zbawiciela",
        "content": "Duszo Chrystusowa, uświęć mnie.\nCiało Chrystusowe, zbaw mnie.\nKrwi Chrystusowa, napój mnie.\nWodo z boku Chrystusowego, obmyj mnie.\nMęko Chrystusowa, pokrzep mnie.\nO dobry Jezu, wysłuchaj mnie.\nW ranach swoich ukryj mnie.\nNie dopuść mi oddalić się od Ciebie.\nOd nieprzyjaciela złośliwego obroń mnie.\nW godzinę śmierci mojej zawołaj mnie.\nI każ mi przyjść do Siebie,\nabym ze świętymi Twymi chwalił Cię\nna wieki wieków. Amen."
      },
      "de": {
        "title": "Seele Christi (Anima Christi)",
        "subtitle": "Gebet zum Allerheiligsten Erlöser",
        "content": "Seele Christi, heilige mich.\nLeib Christi, erlöse mich.\nBlut Christi, tränke mich.\nWasser aus der Seite Christi, wasche mich.\nLeiden Christi, stärke mich.\nO gütiger Jesus, erhöre mich.\nVerbirg mich in deinen Wunden.\nLass mich nicht von dir getrennt werden.\nVor dem bösen Feind beschütze mich.\nIn der Stunde meines Todes rufe mich und heiße mich zu dir kommen, damit ich dich mit deinen Heiligen lobe in Ewigkeit.\nAmen."
      },
      "tl": {
        "title": "Kaluluwa ni Kristo (Anima Christi)",
        "subtitle": "Panalangin sa Manunubos",
        "content": "Kaluluwa ni Kristo, pakabanalin Mo ako.\nKatawan ni Kristo, iligtas Mo ako.\nDugo ni Kristo, tigmakin Mo ako.\nTubig mula sa tagiliran ni Kristo, hugasan Mo ako.\nPagpapakasakit ni Kristo, patatagin Mo ako.\nO butihing Hesus, dinggin Mo ako.\nSa loob ng Iyong mga sugat, itago Mo ako.\nHuwag Mong ipahintulot na mawalay ako sa Iyo.\nSa nagpapahamak na kaaway, ipagtanggol Mo ako.\nSa oras ng aking kamatayan, tawagin Mo ako at utusang lumapit sa Iyo, upang kasama ng Iyong mga Banal ay purihin Kita magpasawalang hanggan.\nAmen."
      },
      "ko": {
        "title": "그리스도의 영혼 (Anima Christi)",
        "subtitle": "지극히 거룩하신 구세주께 바치는 기도",
        "content": "그리스도의 영혼이여, 저를 거룩하게 하소서.\n그리스도의 몸이여, 저를 구원하소서.\n그리스도의 피여, 저를 취하게 하소서.\n그리스도의 옆구리에서 흘러나온 물이여, 저를 씻어주소서.\n그리스도의 수난이여, 저를 굳세게 하소서.\n오 좋으신 예수님, 제 기도를 들어주소서.\n당신의 상처 안에 저를 숨겨주소서.\n제가 당신에게서 떠나지 않게 하소서.\n악한 원수에게서 저를 지켜주소서.\n제 죽을 때에 저를 부르시어 당신께 오게 하시고, 성인들과 함께 영원히 당신을 찬미하게 하소서.\n아멘."
      },
      "vi": {
        "title": "Kinh Linh Hồn Chúa Kitô (Anima Christi)",
        "subtitle": "Cầu Nguyện Với Đấng Cứu Chuộc",
        "content": "Lạy Linh hồn Chúa Kitô, xin làm cho con nên thánh.\nLạy Xác Thánh Chúa Kitô, xin cứu lấy con.\nLạy Máu Thánh Chúa Kitô, xin làm cho con say mến.\nLạy Nước bởi cạnh sườn Chúa Kitô, xin rửa con thanh sạch.\nLạy Sự Thương Khó Chúa Kitô, xin thêm sức cho con.\nLạy Chúa Giêsu nhân lành, xin nhận lời con cầu xin.\nXin ẩn con trong các thương tích Chúa.\nXin chớ để con lìa xa Chúa.\nXin gìn giữ con khỏi kẻ thù dữ.\nTrong giờ lâm tử, xin gọi con đến cùng Chúa, để con được hợp cùng các Thánh mà ca tụng Chúa muôn đời.\nAmen."
      },
      "ml": {
        "title": "മിശിഹായുടെ ആത്മാവേ (അനിമാ ക്രിസ്തി)",
        "subtitle": "പരിശുദ്ധ രക്ഷകനോടുള്ള പ്രാർത്ഥന",
        "content": "മിശിഹായുടെ ആത്മാവേ, എന്നെ ശുദ്ധീകരിക്കണമേ.\nമിശിഹായുടെ ശരീരമേ, എന്നെ രക്ഷിക്കണമേ.\nമിശിഹായുടെ തിരുരക്തമേ, എന്നെ ലഹരിപിടിപ്പിക്കണമേ.\nമിശിഹായുടെ തിരുവിലാവിലെ വെള്ളമേ, എന്നെ കഴുകണമേ.\nമിശിഹായുടെ പീഡാനുഭവമേ, എന്നെ ധൈര്യപ്പെടുത്തണമേ.\nനല്ലവനായ ഈശോയേ, എന്റെ പ്രാർത്ഥന കേൾക്കണമേ.\nഅങ്ങയുടെ തിരുമുറിവുകളിൽ എന്നെ മറച്ചുകൊള്ളണമേ.\nഅങ്ങയിൽനിന്നു പിരിഞ്ഞുപോകുവാൻ എന്നെ അനുവദിക്കരുതേ.\nദുഷ്ടശത്രുവിൽനിന്ന് എന്നെ കാത്തുകൊള്ളണമേ.\nഎന്റെ മരണസമയത്ത് എന്നെ വിളിക്കണമേ.\nഅങ്ങയുടെ വിശുദ്ധരോടുകൂടെ എന്നേക്കും അങ്ങയെ സ്തുതിക്കുവാൻ അങ്ങയുടെ പക്കലേക്കു വരുവാൻ എന്നോടു കല്പിക്കണമേ.\nആമ്മേൻ."
      },
      "id": {
        "title": "Jiwa Kristus (Anima Christi)",
        "subtitle": "Doa kepada Sang Penebus Kudus",
        "content": "Jiwa Kristus, kuduskanlah aku.\nTubuh Kristus, selamatkanlah aku.\nDarah Kristus, puaskanlah aku.\nAir lambung Kristus, basuhlah aku.\nSengsara Kristus, kuatkanlah aku.\nYa Yesus yang baik, dengarkanlah aku.\nDi dalam luka-luka-Mu, sembunyikanlah aku.\nJangan biarkan aku terpisah dari-Mu.\nTerhadap musuh yang jahat, belalah aku.\nPada saat ajalku, panggillah aku dan suruhlah aku datang kepada-Mu, supaya bersama para Kudus-Mu aku memuji Engkau untuk selama-lamanya.\nAmin."
      },
      "sw": {
        "title": "Roho ya Kristo (Anima Christi)",
        "subtitle": "Sala kwa Mkombozi Mtakatifu",
        "content": "Roho ya Kristo, unitakase.\nMwili wa Kristo, uniokoe.\nDamu ya Kristo, uniburudishe.\nMaji ya ubavuni mwa Kristo, unioshe.\nMateso ya Kristo, uniimarishe.\nEe Yesu mwema, unisikilize.\nNdani ya madonda yako, unifiche.\nUsikubali nitengane nawe.\nDhidi ya adui mwovu, unilinde.\nSaa ya kufa kwangu, uniite na uniamuru nije kwako, ili pamoja na Watakatifu wako nikusifu milele na milele.\nAmina."
      },
      "hr": {
        "title": "Dušo Kristova (Anima Christi)",
        "subtitle": "Molitva Presvetom Otkupitelju",
        "content": "Dušo Kristova, posveti me.\nTijelo Kristovo, spasi me.\nKrvi Kristova, napoji me.\nVodo iz prsiju Kristovih, operi me.\nMuko Kristova, okrijepi me.\nO dobri Isuse, usliši me.\nMeđu rane svoje sakrij me.\nNe dopusti da se odijelim od Tebe.\nOd neprijatelja zlobnoga brani me.\nNa času smrti moje zovni me i zapovjedi mi da dođem k Tebi, da Te sa svetima Tvojim hvalim u vijeke vjekova.\nAmen."
      },
      "ht": {
        "title": "Nanm Kris la (Anima Christi)",
        "subtitle": "Lapriyè pou Sovè ki Sen an",
        "content": "Nanm Kris la, sanktifye mwen.\nKò Kris la, sove mwen.\nSan Kris la, soule mwen.\nDlo ki soti nan kote Kris la, lave mwen.\nPasyon Kris la, ban mwen fòs.\nO bon Jezi, tande mwen.\nAnndan blesi ou yo, kache mwen.\nPa kite mwen separe avèk ou.\nKont lènmi mechan an, defann mwen.\nNan lè lanmò mwen, rele mwen epi kòmande mwen pou mwen vin jwenn ou, pou mwen kapab fè lwanj ou avèk Sen ou yo pou tout tan gen tan.\nAmèn."
      }
    }
  },
  {
    "id": "veni_sancte_spiritus",
    "canonical_name": "Ven, Espíritu Santo",
    "latin_name": "Veni Sancte Spiritus",
    "suggestedMoment": "morning",
    "order": 11,
    "translations": {
      "la": {
        "title": "Veni Sancte Spiritus",
        "subtitle": "Invocatio ad Spiritum Sanctum",
        "content": "Veni, Sancte Spiritus, reple tuorum corda fidelium, et tui amoris in eis ignem accende.\n\n℣. Emitte Spiritum tuum et creabuntur.\n℟. Et renovabis faciem terrae.\n\nOremus:\nDeus, qui corda fidelium Sancti Spiritus illustratione docuisti, da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere. Per Christum Dominum nostrum. Amen."
      },
      "es": {
        "title": "Ven, Espíritu Santo",
        "subtitle": "Invocación al Espíritu Santo",
        "content": "Ven, Espíritu Santo, llena los corazones de tus fieles y enciende en ellos el fuego de tu amor.\n\n℣. Envía tu Espíritu y serán creados.\n℟. Y renovarás la faz de la tierra.\n\nOremos:\nOh Dios, que has iluminado los corazones de tus fieles con la luz del Espíritu Santo, concédenos que, guiados por el mismo Espíritu, saboreemos la rectitud y gocemos siempre de su consuelo. Por Jesucristo Nuestro Señor. Amén."
      },
      "en": {
        "title": "Come, Holy Spirit",
        "subtitle": "Invocation to the Holy Spirit",
        "content": "Come, Holy Spirit, fill the hearts of Thy faithful and enkindle in them the fire of Thy love.\n\n℣. Send forth Thy Spirit and they shall be created.\n℟. And Thou shalt renew the face of the earth.\n\nLet us pray:\nO God, Who by the light of the Holy Spirit didst instruct the hearts of the faithful, grant that by the same Holy Spirit we may be truly wise and ever enjoy His consolations. Through Christ our Lord. Amen."
      },
      "pt": {
        "title": "Vinde, Espírito Santo",
        "subtitle": "Invocação ao Espírito Santo",
        "content": "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.\n\n℣. Enviai o vosso Espírito e tudo será criado.\n℟. E renovareis a face da terra.\n\nOremos:\nÓ Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre da sua consolação. Por Cristo, Nosso Senhor. Amém."
      },
      "it": {
        "title": "Vieni, Santo Spirito",
        "subtitle": "Invocazione allo Spirito Santo",
        "content": "Vieni, Santo Spirito, riempi i cuori dei tuoi fedeli e accendi in essi il fuoco del tuo amore.\n\n℣. Manda il tuo Spirito e sarà una nuova creazione.\n℟. E rinnoverai la faccia della terra.\n\nPreghiamo:\nO Dio, che hai istruito i tuoi fedeli illuminando i loro cuori con la luce dello Spirito Santo, concedi a noi di avere nello stesso Spirito il gusto del bene e di godere sempre del suo conforto. Per Cristo nostro Signore. Amen."
      },
      "fr": {
        "title": "Viens, Esprit Saint",
        "subtitle": "Invocation au Saint-Esprit",
        "content": "Viens, Esprit Saint, remplis le cœur de tes fidèles et allume en eux le feu de ton amour.\n\n℣. Envoie ton Esprit et tout sera créé.\n℟. Et tu renouvelleras la face de la terre.\n\nPrions :\nÔ Dieu, qui as instruit les cœurs de tes fidèles par la lumière du Saint-Esprit, donne-nous par ce même Esprit de goûter ce qui est bien et de jouir sans cesse de ses consolations. Par le Christ, notre Seigneur. Amen."
      },
      "pl": {
        "title": "Przybądź, Duchu Święty",
        "subtitle": "Wezwanie do Ducha Świętego",
        "content": "Przybądź, Duchu Święty, napełnij serca swoich wiernych i zapal w nich ogień swojej miłości.\n\n℣. Ześlij Ducha Twego, a powstanie życie.\n℟. I odnowisz oblicze ziemi.\n\nMódlmy się:\nBoże, któryś pouczył serca wiernych światłem Ducha Świętego, daj nam w tymże Duchu poznać, co jest prawe, i Jego pociechą zawsze się radować. Przez Chrystusa, Pana naszego. Amen."
      },
      "de": {
        "title": "Komm, Heiliger Geist",
        "subtitle": "Anrufung des Heiligen Geistes",
        "content": "Komm, Heiliger Geist, erfülle die Herzen deiner Gläubigen und entzünde in ihnen das Feuer deiner Liebe. Sende aus deinen Geist, und alles wird neu geschaffen. Und du wirst das Antlitz der Erde erneuern. Lasset uns beten: Gott, du hast die Herzen der Gläubigen durch die Erleuchtung des Heiligen Geistes gelehrt. Gib, dass wir in demselben Geist erkennen, was recht ist, und allezeit seinen Trost und seine Freude erfahren. Durch Christus, unseren Herrn. Amen."
      },
      "tl": {
        "title": "Halina, Espiritu Santo",
        "subtitle": "Panawagan sa Espiritu Santo",
        "content": "Halina, Espiritu Santo, punuin Mo ang mga puso ng Iyong mga tapat na nananampalataya, at papagningasin sa kanila ang apoy ng Iyong pag-ibig. Ipadala Mo ang Iyong Espiritu at sila'y malilikha. At babaguhin Mo ang mukha ng lupa. Manalangin tayo: O Diyos, na sa liwanag ng Espiritu Santo ay tinuruan Mo ang mga puso ng mga tapat, ipagkaloob Mo na sa pamamagitan din ng Espiritung ito ay maging tunay kaming marunong at laging magalak sa Kanyang aliw. Sa pamamagitan ni Kristong aming Panginoon. Amen."
      },
      "ko": {
        "title": "성령 강림 기원 (오소서, 성령님)",
        "subtitle": "성령께 바치는 기도",
        "content": "오소서, 성령님, 믿는 이들의 마음을 가득 채우시고 그들 안에 사랑의 불을 놓으소서. 주님의 영을 보내소서, 모든 것이 창조되리이다. 또한 땅의 얼굴이 새로워지리이다. 기도합시다: 하느님, 성령의 빛으로 믿는 이들의 마음을 가르치셨으니, 저희도 같은 성령으로 바른 것을 맛들이고 언제나 그의 위로로 기뻐하게 하소서. 우리 주 그리스도를 통하여 비나이다. 아멘."
      },
      "vi": {
        "title": "Kinh Cầu Chúa Thánh Thần",
        "subtitle": "Khẩn Cầu Chúa Thánh Thần",
        "content": "Lạy Chúa Thánh Thần, xin ngự đến tràn ngập tâm hồn các tín hữu Chúa và nhóm lửa tình yêu của Chúa trong lòng họ. Xin sai Thánh Thần Chúa đến và mọi sự sẽ được tạo thành. Và Chúa sẽ đổi mới bộ mặt trái đất. Chúng ta dâng lời cầu nguyện: Lạy Chúa, Chúa đã dùng ánh sáng Chúa Thánh Thần mà dạy dỗ lòng các tín hữu, xin cho chúng con nhờ chính Chúa Thánh Thần ấy mà biết yêu chuộng điều ngay chính và hằng được vui hưởng ơn an ủi của Người. Nhờ Đức Kitô Chúa chúng con. Amen."
      },
      "ml": {
        "title": "പരിശുദ്ധാത്മാവേ, എഴുന്നള്ളി വരണമേ",
        "subtitle": "പരിശുദ്ധാത്മാവിനോടുള്ള പ്രാർത്ഥന",
        "content": "പരിശുദ്ധാത്മാവേ, എഴുന്നള്ളി വരണമേ. അങ്ങയുടെ വിശ്വാസികളുടെ ഹൃദയങ്ങളെ നിറയ്ക്കുകയും അവയിൽ അങ്ങയുടെ സ്നേഹാഗ്നി ജ്വലിപ്പിക്കുകയും ചെയ്യണമേ. അങ്ങയുടെ ആത്മാവിനെ അയയ്ക്കണമേ, അവ സൃഷ്ടിക്കപ്പെടും; ഭൂമിയുടെ മുഖം അങ്ങ് നവീകരിക്കുകയും ചെയ്യും. പ്രാർത്ഥിക്കാം: പരിശുദ്ധാത്മാവിന്റെ പ്രകാശത്താൽ വിശ്വാസികളുടെ ഹൃദയങ്ങളെ പഠിപ്പിച്ച ദൈവമേ, അതേ ആത്മാവിനാൽ ശരിയായത് തിരിച്ചറിയുവാനും അവിടുത്തെ ആശ്വാസത്തിൽ എപ്പോഴും ആനന്ദിക്കുവാനും ഞങ്ങൾക്ക് ഇടയാക്കണമേ. ഞങ്ങളുടെ കർത്താവായ മിശിഹാ വഴി ഈ പ്രാർത്ഥന കേട്ടരുളണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Datanglah, Ya Roh Kudus",
        "subtitle": "Seruan kepada Roh Kudus",
        "content": "Datanglah, ya Roh Kudus, penuhilah hati umat-Mu, dan nyalakanlah di dalamnya api cinta-Mu. Utuslah Roh-Mu, maka semuanya akan dijadikan lagi. Dan Engkau akan membaharui muka bumi. Marilah berdoa: Ya Allah, Engkau telah mengajar hati umat-Mu dengan terang Roh Kudus; berilah supaya dalam Roh yang sama ini kami senantiasa bijaksana dan selalu bergembira karena penghiburan-Nya. Demi Kristus, Tuhan kami. Amin."
      },
      "sw": {
        "title": "Njoo, Roho Mtakatifu",
        "subtitle": "Sala kwa Roho Mtakatifu",
        "content": "Njoo, Roho Mtakatifu, uijaze mioyo ya waamini wako, na uwashe ndani yao moto wa mapendo yako. Umtume Roho wako na viumbe vyote vitafanywa upya. Nawe utaufanya upya uso wa nchi. Tuombe: Ee Mungu, uliyefundisha mioyo ya waamini kwa mwanga wa Roho Mtakatifu, utujalie kwa Roho huyo huyo tupende yaliyo mema na tufurahie daima faraja yake. Kwa njia ya Kristo Bwana wetu. Amina."
      },
      "hr": {
        "title": "Dođi, Duše Sveti",
        "subtitle": "Zaziv Duha Svetoga",
        "content": "Dođi, Duše Sveti, napuni srca svojih vjernika i zapali u njima oganj svoje ljubavi. Pošalji Duha svojega i postat će. I obnovit ćeš lice zemlje. Pomolimo se: Bože, koji si svjetlom Duha Svetoga poučio srca vjernih, daj da u istom Duhu što je pravo mislimo i njegovoj se utjehi vazda radujemo. Po Kristu Gospodinu našem. Amen."
      },
      "ht": {
        "title": "Vini, Sentespri",
        "subtitle": "Envokasyon Sentespri a",
        "content": "Vini, Sentespri, ranpli kè fidèl ou yo epi limen dife lanmou ou a nan yo. Voye Espri ou a epi tout bagay va kreye. Epi ou va renouvle fas tè a. Ann lapriyè: O Bondye, ou menm ki te enstwi kè fidèl yo pa limyè Sentespri a, fè nou goute sa ki byen pa menm Espri sa a epi fè nou toujou rejwi nan konsolasyon li. Pa pouvwa Kris la, Granmèt nou an. Amèn."
      }
    }
  },
  {
    "id": "sub_tuum_praesidium",
    "canonical_name": "Bajo tu Amparo",
    "latin_name": "Sub Tuum Praesidium",
    "suggestedMoment": "evening",
    "order": 12,
    "translations": {
      "la": {
        "title": "Sub Tuum Praesidium",
        "subtitle": "Antiquissima Precatio Mariana",
        "content": "Sub tuum praesidium confugimus, Sancta Dei Genetrix; nostras deprecationes ne despicias in necessitatibus; sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen."
      },
      "es": {
        "title": "Bajo tu Amparo",
        "subtitle": "La Más Antigua Oración a la Virgen",
        "content": "Bajo tu amparo nos acogemos, Santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades, antes bien, líbranos de todo peligro, ¡oh Virgen gloriosa y bendita! Amén."
      },
      "en": {
        "title": "Under Thy Protection (Sub Tuum Praesidium)",
        "subtitle": "Ancient Marian Prayer",
        "content": "We fly to thy protection, O Holy Mother of God; despise not our petitions in our necessities, but deliver us always from all dangers, O glorious and blessed Virgin. Amen."
      },
      "pt": {
        "title": "À Vossa Proteção (Sub Tuum Praesidium)",
        "subtitle": "Mais Antiga Oração Mariana",
        "content": "À vossa proteção recorremos, Santa Mãe de Deus; não desprezeis as nossas súplicas em nossas necessidades, mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém."
      },
      "it": {
        "title": "Sotto la Tua Protezione",
        "subtitle": "La Più Antica Preghiera Mariana",
        "content": "Sotto la tua protezione cerchiamo rifugio, Santa Madre di Dio; non disprezzare le suppliche di noi che siamo nella prova, ma liberaci da ogni pericolo, o Vergine gloriosa e benedetta. Amen."
      },
      "fr": {
        "title": "Sous l'Abri de Ta Miséricorde",
        "subtitle": "Plus Ancienne Prière Mariale",
        "content": "Sous l'abri de ta miséricorde, nous nous réfugions, Sainte Mère de Dieu ; ne méprise pas nos prières dans nos détresses, mais délivre-nous toujours de tout danger, ô Vierge glorieuse et bénie. Amen."
      },
      "pl": {
        "title": "Pod Twoją Obronę",
        "subtitle": "Najstarsza Modlitwa Maryjna",
        "content": "Pod Twoją obronę uciekamy się, Święta Boża Rodzicielko; naszymi prośbami racz nie gardzić w potrzebach naszych, ale od wszelakich złych przygód racz nas zawsze wybawiać, Panno chwalebna i błogosławiona. Amen."
      },
      "de": {
        "title": "Unter deinen Schutz und Schirm",
        "subtitle": "Ältestes Mariengebet",
        "content": "Unter deinen Schutz und Schirm fliehen wir, o heilige Gottesmutter; verschmähe nicht unser Gebet in unseren Nöten, sondern erlöse uns jederzeit von allen Gefahren, o du glorreiche und gebenedeite Jungfrau. Amen."
      },
      "tl": {
        "title": "Sa Iyong Pagkupkop (Sub Tuum Praesidium)",
        "subtitle": "Pinakamatandang Panalangin kay Maria",
        "content": "Sa iyong pagkupkop kami ay lumalapit, Banal na Ina ng Diyos; huwag mong tanggihan ang aming mga kahilingan sa aming mga pangangailangan, bagkus ay iligtas mo kami sa lahat ng panganib, O maluwalhati at pinagpalang Birhen. Amen."
      },
      "ko": {
        "title": "성모님께 보호를 청하는 기도 (Sub Tuum Praesidium)",
        "subtitle": "가장 오래된 성모 마리아 기도",
        "content": "천주의 성모님, 당신의 보호 아래 저희가 피하오니, 어려움 중에 드리는 저희의 간구를 외면하지 마시고, 영광스럽고 복되신 동정녀시여, 모든 위험에서 언제나 저희를 구하소서. 아멘."
      },
      "vi": {
        "title": "Kinh Trông Cậy (Sub Tuum Praesidium)",
        "subtitle": "Lời Cầu Nguyện Cổ Xưa Nhất Kính Đức Mẹ",
        "content": "Lạy Rất Thánh Đức Mẹ Chúa Trời, chúng con chạy đến tìm nơi ẩn náu dưới sự che chở của Mẹ; xin Mẹ chớ chê bỏ lời chúng con kêu xin trong lúc gian nan thiếu thốn, nhưng xin hằng giải thoát chúng con khỏi mọi sự hiểm nghèo, ôi Trinh Nữ vinh hiển và đầy ơn phúc. Amen."
      },
      "ml": {
        "title": "ദൈവത്തിന്റെ പരിശുദ്ധ മാതാവേ (സുബ് തുവും)",
        "subtitle": "പുരാതന മരിയൻ പ്രാർത്ഥന",
        "content": "ദൈവത്തിന്റെ പരിശുദ്ധ മാതാവേ, അങ്ങയുടെ സംരക്ഷണത്തിൻ കീഴിൽ ഞങ്ങൾ അഭയം തേടുന്നു. ഞങ്ങളുടെ ആവശ്യനേരങ്ങളിൽ ഞങ്ങളുടെ അപേക്ഷകൾ നിരസിക്കരുതേ. ഭാഗ്യവതിയും മഹത്വപൂർണ്ണയുമായ കന്യകയേ, എല്ലാ ആപത്തുകളിൽനിന്നും എപ്പോഴും ഞങ്ങളെ കാത്തുകൊള്ളണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Ke Bawah Perlindungan-Mu (Sub Tuum Praesidium)",
        "subtitle": "Doa Maria Tertua",
        "content": "Ke bawah perlindunganmu kami bernaung, ya Santa Bunda Allah; janganlah menolak permohonan kami dalam kesesakan kami, melainkan bebaskanlah kami selalu dari segala bahaya, ya Perawan yang mulia dan terpuji. Amin."
      },
      "sw": {
        "title": "Chini ya Ulinzi Wako (Sub Tuum Praesidium)",
        "subtitle": "Sala ya Kale Zaidi kwa Bikira Maria",
        "content": "Chini ya ulinzi wako tunakimbilia, ee Mzazi Mtakatifu wa Mungu; usiyadharau maombi yetu katika shida zetu, bali utuokoe daima katika hatari zote, ee Bikira mtukufu na mwenye kubarikiwa. Amina."
      },
      "hr": {
        "title": "Pod Obranu se Tvoju Utječemo",
        "subtitle": "Najstarija marijanska molitva",
        "content": "Pod obranu se tvoju utječemo, sveta Bogorodice; ne odbij nam molbe u potrebama našim, nego nas od svih pogibli uvijek oslobodi, Djevice slavna i blagoslovljena. Amen."
      },
      "ht": {
        "title": "Anba Pwoteksyon Ou (Sub Tuum Praesidium)",
        "subtitle": "Pi Ansyen Lapriyè pou Vyèj Mari",
        "content": "Anba pwoteksyon ou nou vin chèche refij, Manman Bondye ki sen; pa meprize lapriyè nou yo nan bezwen nou yo, men delivre nou toujou anba tout danje, o Vyèj ki gen glwa e ki beni. Amèn."
      }
    }
  }
];

export const YOUTH_PASTORAL_PRAYERS: CatechismPrayer[] = [
  {
    "id": "oratio_ante_studium",
    "canonical_name": "Oración antes de estudiar o rendir exámenes",
    "latin_name": "Oratio ante Studium (Creator Ineffabilis)",
    "suggestedMoment": "anytime",
    "order": 1,
    "translations": {
      "la": {
        "title": "Oratio ante Studium",
        "subtitle": "Sanctus Thomas Aquinas",
        "content": "Creator ineffabilis, qui de thesauris sapientiae tuae tres Angelorum hierarchias designasti et eas super caelum empyreum miro ordine collocasti, atque universi partes elegantissime distribuisti: Tu, inquam, qui verus fons luminis et sapientiae diceris ac supereminens principium, infundere digneris super intellectus mei tenebras tuae radium claritatis, duplices, in quibus natus sum, a me removens tenebras, peccatum scilicet et ignorantiam.\n\nTu, qui linguas infantium facis disertas, linguam meam erudias atque in labiis meis gratiam tuae benedictionis infundas. Da mihi intelligendi acumen, retinendi capacitatem, addiscendi modum et facultatem, interpretandi subtilitatem, loquendi copiosam gratiam. Ingressum instruas, progressum dirigas, egressum compleas. Per Christum Dominum nostrum. Amen."
      },
      "es": {
        "title": "Oración antes de estudiar o rendir exámenes",
        "subtitle": "Santo Tomás de Aquino · Sabiduría y Claridad Intelectual",
        "content": "Creador inefable, que de los tesoros de tu sabiduría dispusiste las jerarquías de los ángeles en admirable orden y distribuiste las partes del universo: Tú, que eres la verdadera fuente de luz y principio de sabiduría, dígnate infundir sobre las tineblas de mi entendimiento un rayo de tu claridad, apartando de mí la doble oscuridad en que nací: el pecado y la ignorancia.\n\nTú, que haces elocuente la lengua de los niños, instruye mi lengua e infunde en mis labios la gracia de tu bendición. Dame agudeza para entender, capacidad para retener, método y facilidad para aprender, sutileza para interpretar y gracia abundante para hablar. Alumbra el comienzo, dirige el progreso y corona el fin. Por Cristo nuestro Señor. Amén."
      },
      "en": {
        "title": "Prayer Before Studying or Taking Exams",
        "subtitle": "Saint Thomas Aquinas · For Students and Youth",
        "content": "Ineffable Creator, Who out of the treasures of Thy wisdom hast appointed celestial hierarchies and distributed the parts of the universe: Thou, Who art the true Fountain of Light and Wisdom, vouchsafe to shed upon the darkness of my intellect a ray of Thy brightness, removing from me the twofold darkness in which I was born: sin and ignorance.\n\nThou, Who makest eloquent the tongues of infants, instruct my tongue and pour upon my lips the grace of Thy blessing. Grant me keenness of understanding, capacity of memory, facility of learning, subtlety in interpreting, and copious grace in speaking. Guide the beginning, direct the progress, and complete the finish. Through Christ our Lord. Amen."
      },
      "pt": {
        "title": "Oração antes de estudar ou prestar exames",
        "subtitle": "São Tomás de Aquino · Para Estudantes",
        "content": "Criador inefável, que dos tesouros de vossa sabedoria ordenastes os anjos e distribuístes com perfeição o universo: Vós, que sois a verdadeira fonte de luz e sabedoria, derramai sobre as trevas da minha inteligência um raio de vossa claridade, afastando de mim o pecado e a ignorância.\n\nInstruí a minha língua e derramai nos meus lábios a graça da vossa bênção. Dai-me agudeza para entender, capacidade para reter, facilidade para aprender e graça para falar. Iluminai o início, dirigi o progresso e coroai o fim. Por Cristo nosso Senhor. Amém."
      },
      "it": {
        "title": "Preghiera prima dello Studio o degli Esami",
        "subtitle": "San Tommaso d'Aquino",
        "content": "Creatore ineffabile, che dai tesori della tua sapienza hai disposto mirabilmente le gerarchie degli angeli: Tu che sei la vera fonte della luce e della sapienza, degnati di infondere sulle tenebre della mia mente un raggio della tua chiarezza, allontanando da me il peccato e l'ignoranza.\n\nIstruisci la mia lingua e riversa sulle mie labbra la grazia della tua benedizione. Dammi acutezza nell'intendere, capacità nel ritenere, facilità nell'apprendere e fecondità nel parlare. Orienta l'inizio, dirigi lo svolgimento e porta a compimento la fine. Per Cristo nostro Signore. Amen."
      },
      "fr": {
        "title": "Prière avant l'Étude ou les Examens",
        "subtitle": "Saint Thomas d'Aquin",
        "content": "Créateur ineffable, qui des trésors de ta sagesse as établi l'ordre admirable de l'univers : Toi qui es la vraie source de lumière et de sagesse, daigne répandre sur les ténèbres de mon esprit un rayon de ta clarté, ôtant de moi le péché et l'ignorance.\n\nDonne-moi la pénétration pour comprendre, la mémoire pour retenir, la facilité pour apprendre et la grâce pour m'exprimer. Inspire le commencement, guide le progrès et couronne la fin. Par le Christ notre Seigneur. Amen."
      },
      "pl": {
        "title": "Modlitwa przed Nauką lub Egzaminami",
        "subtitle": "Święty Tomasz z Akwinu",
        "content": "Niewysłowiony Stwórco, który z darów swej mądrości tak wspaniale urządziłeś wszechświat: Ty, który jesteś prawdziwym źródłem światła i mądrości, racz rozproszyć mroki mego rozumu promieniami swej jasności, oddalając ode mnie grzech i niewiedzę.\n\nDaj mi pojętność w rozumieniu, zdolność zapamiętywania, łatwość w uczeniu się i obfitą łaskę wymowy. Pobłogosław początek, kieruj postępem i uwieńcz koniec. Przez Chrystusa Pana naszego. Amen."
      },
      "de": {
        "title": "Gebet vor dem Studium oder Prüfungen",
        "subtitle": "Heiliger Thomas von Aquin",
        "content": "Unaussprechlicher Schöpfer, Quelle des Lichts und der Weisheit: Sende in die Finsternis meines Geistes einen Strahl Deiner Klarheit. Schenke mir Schärfe des Verstandes, Treue des Gedächtnisses, Leichtigkeit des Lernens und Fülle des Ausdrucks. Führe den Anfang, leite den Fortgang und vollende das Ende. Durch Christus, unseren Herrn. Amen."
      },
      "tl": {
        "title": "Panalangin Bago Mag-aral o Kumuha ng Pagsusulit",
        "subtitle": "Santo Tomas de Aquino",
        "content": "O Maylikha na di-masayod ang karunungan, Ikaw ang tunay na Bukal ng Liwanag at Karunungan: Itaboy Mo sa aking isipan ang dilim ng kasalanan at kamangmangan. Bigyan Mo ako ng talas ng pag-unawa, tibay ng alaala, dali sa pagkatuto, at biyaya sa pagsasalita. Gabayan Mo ang simula, patnubayan ang pagsulong, at dalhin sa kaganapan ang wakas. Sa pamamagitan ni Kristong aming Panginoon. Amen."
      },
      "ko": {
        "title": "공부나 시험 전에 바치는 기도",
        "subtitle": "성 토마스 아퀴나스 · 학생과 청년을 위한 지혜의 기도",
        "content": "형언할 수 없으신 창조주시여, 당신 지혜의 보화에서 천사들의 품계를 놀라운 질서로 배치하시고 우주의 만물을 아름답게 나누신 주님: 참된 빛과 지혜의 원천이시며 으뜸이신 당신께 청하오니, 제 지성의 어둠 위에 당신 빛의 광채를 비추시어 제가 태어날 때부터 지닌 죄와 무지라는 이중의 어둠을 거두어 주소서.\n\n어린이들의 혀를 지혜롭게 하시는 주님, 제 입술에 당신 강복의 은총을 부어주소서. 깨닫는 예리함과 기억하는 능력, 배우는 방법과 수월함, 해석하는 정교함과 말하는 풍성한 은총을 주소서. 시작을 가르치시고 과정을 이끄시며 마침을 완성하소서. 우리 주 그리스도를 통하여 비나이다. 아멘."
      },
      "vi": {
        "title": "Kinh Trước Khi Học Tập Hoặc Thi Cử",
        "subtitle": "Thánh Tôma Aquinô · Xin Ơn Khôn Ngoan và Sáng Suốt",
        "content": "Lạy Đấng Tạo Hóa khôn tả, Đấng đã từ kho tàng khôn ngoan sắp đặt phẩm trật các Thiên Thần và phân định vũ trụ cách tuyệt mỹ: Chúa là nguồn mạch thật của ánh sáng và khôn ngoan, xin đoái thương chiếu một tia sáng rạng ngời vào tâm trí tối tăm của con, xua tan bóng tối kép mà con mắc phải từ khi sinh ra là tội lỗi và sự dốt nát.\n\nXin dạy bảo miệng lưỡi con và đổ tràn ơn chúc lành trên môi miệng con. Xin ban cho con trí hiểu sắc bén, trí nhớ bền bỉ, phương pháp và sự dễ dàng trong việc học, sự tinh tế khi giải thích và ơn dồi dào khi diễn đạt. Xin hướng dẫn lúc khởi đầu, điều khiển khi tiến bước và hoàn tất lúc kết thúc. Nhờ Đức Kitô Chúa chúng con. Amen."
      },
      "ml": {
        "title": "പഠനത്തിനും പരീക്ഷയ്ക്കും മുമ്പുള്ള പ്രാർത്ഥന",
        "subtitle": "വിശുദ്ധ തോമസ് അക്വീനാസ് · ജ്ഞാനത്തിനും ബുദ്ധിപ്രകാശത്തിനും",
        "content": "അവർണ്ണനീയനായ സ്രഷ്ടാവേ, അങ്ങയുടെ ജ്ഞാനത്തിന്റെ നിക്ഷേപത്തിൽനിന്ന് മാലാഖമാരുടെ ഗണങ്ങളെ ക്രമീകരിക്കുകയും പ്രപഞ്ചത്തെ മനോഹരമായി വിന്യസിക്കുകയും ചെയ്തവനേ: പ്രകാശത്തിന്റെയും ജ്ഞാനത്തിന്റെയും യഥാർത്ഥ ഉറവിടമായ അങ്ങ്, എന്റെ ബുദ്ധിയുടെന്ധകാരത്തിലേക്ക് അങ്ങയുടെ പ്രകാശരശ്മി ചൊരിയണമേ; പാപം, അജ്ഞത എന്നീ ഇരട്ട അന്ധകാരങ്ങളെ എന്നിൽനിന്ന് അകറ്റണമേ.\n\nഗ്രാഹ്യശക്തിയും ഓർമ്മശക്തിയും പഠിക്കാനുള്ള എളുപ്പവും ആശയവിനിമയത്തിനുള്ള കൃപയും എനിക്ക് നൽകണമേ. തുടക്കം അനുഗ്രഹിക്കുകയും പുരോഗതിയെ നയിക്കുകയും അവസാനം പൂർണ്ണമാക്കുകയും ചെയ്യണമേ. ഞങ്ങളുടെ കർത്താവായ ക്രിസ്തു വഴി. ആമ്മേൻ."
      },
      "id": {
        "title": "Doa Sebelum Belajar atau Menghadapi Ujian",
        "subtitle": "Santo Thomas Aquinas · Kebijaksanaan dan Kejernihan Budi",
        "content": "Pencipta yang tak terkatakan, yang dari perbendaharaan hikmat-Mu telah mengatur tata susunan alam semesta dengan indah: Engkaulah sumber sejati terang dan kebijaksanaan; berkenanlah memancarkan sinar terang-Mu ke dalam kegelapan budiku, serta singkirkanlah dariku kegelapan ganda tempat aku dilahirkan, yaitu dosa dan ketidaktahuan.\n\nBerikanlah kepadaku ketajaman untuk memahami, kemampuan untuk mengingat, kemudahan untuk belajar, ketepatan untuk menafsirkan, dan rahmat berlimpah untuk berbicara. Bimbinglah permulaanku, arahkanlah kemajuanku, dan sempurnakanlah penyelesaianku. Demi Kristus, Tuhan kami. Amin."
      },
      "sw": {
        "title": "Sala Kabla ya Kusoma au Kufanya Mitihani",
        "subtitle": "Mtakatifu Thoma wa Akwino · Hekima na Ufahamu",
        "content": "Muumba usiyeelezeka, uliyepanga kwa hekima yako majeshi ya malaika na ulimwengu wote kwa utaratibu wa ajabu: Wewe uliye chemchemi ya kweli ya mwanga na hekima, uangazie giza la akili yangu kwa miale ya nuru yako, ukiondoa ndani yangu giza maradufu la dhambi na ujinga.\n\nUnijalie wepesi wa kuelewa, uwezo wa kukumbuka, urahisi wa kujifunza, na neema tele ya kujieleza. Uongoze mwanzo, uelekeze maendeleo, na ukamilishe mwisho. Kwa njia ya Kristo Bwana wetu. Amina."
      },
      "hr": {
        "title": "Molitva prije Učenja ili Ispita",
        "subtitle": "Sveti Toma Akvinski · Za Mudrost i Jasnoću Uma",
        "content": "Neizrecivi Stvoritelju, koji si iz riznice svoje mudrosti divno uredio svemir: Ti koji si pravi izvor svjetlosti i mudrosti, udostoj se izliti na tamu moga razuma zraku svoje jasnoće, uklanjajući od mene dvostruku tamu u kojoj sam rođen: grijeh i neznanje.\n\nPodari mi oštrinu shvaćanja, sposobnost pamćenja, lakoću učenja i obilnu milost govora. Uputi početak, upravljaj napretkom i okruni svršetak. Po Kristu Gospodinu našem. Amen."
      },
      "ht": {
        "title": "Lapriyè Anvan Etidye oswa Pase Egzamen",
        "subtitle": "Sen Toma d'Aken · Sajès ak Klète Entèlektyèl",
        "content": "Kreyatè nou pa ka dekri ak pawòl, Ou menm ki se vre sous limyè ak sajès: tanpri voye yon reyon klète ou sou fènwa lespri mwen, epi retire nan mwen doub fènwa mwen te fèt ladan l lan: peche ak inyorans.\n\nBan mwen entèlijans pou m konprann, bon memwa pou m kenbe, fasilite pou m aprann, ak gras pou m byen pale. Gide kòmansman an, dirije pwogrè a, epi kouwone finisman an. Pa pouvwa Kris la, Granmèt nou an. Amèn."
      }
    }
  },
  {
    "id": "nada_te_turbe",
    "canonical_name": "Oración para momentos de ansiedad e incertidumbre",
    "latin_name": "Nihil te Perturbet (Sancta Teresia)",
    "suggestedMoment": "anytime",
    "order": 2,
    "translations": {
      "la": {
        "title": "Nihil te Perturbet",
        "subtitle": "Sancta Teresia Abulensis · In Anxietate",
        "content": "Nihil te conturbet,\nnihil te perterreat:\nomnia transeunt,\nDeus non mutatur.\n\nPatientia omnia assequitur;\nqui Deum habet,\nnihil illi deest:\nsolus Deus sufficit.\n\nAmen."
      },
      "es": {
        "title": "Oración para momentos de ansiedad e incertidumbre (Nada te Turbe)",
        "subtitle": "Santa Teresa de Jesús · Paz Interior y Confianza",
        "content": "Nada te turbe,\nnada te espante,\ntodo se pasa,\nDios no se muda.\n\nLa paciencia todo lo alcanza;\nquien a Dios tiene,\nnada le falta:\nSólo Dios basta.\n\nAmén."
      },
      "en": {
        "title": "Prayer for Moments of Anxiety and Uncertainty (Nada te turbe)",
        "subtitle": "Saint Teresa of Ávila · In Times of Anxiety",
        "content": "Let nothing disturb thee,\nlet nothing frighten thee,\nall things are passing,\nGod never changeth.\n\nPatience obtains all things;\nwhoever hath God\nlacketh nothing:\nGod alone sufficeth.\n\nAmen."
      },
      "pt": {
        "title": "Oração para momentos de ansiedade e incerteza (Nada te Turbe)",
        "subtitle": "Santa Teresa de Jesús · Em Momentos de Inquietação",
        "content": "Nada te perturbe,\nnada te espante,\ntudo passa,\nDeus não muda.\n\nA paciência tudo alcança;\nquem a Deus tem,\nnada lhe falta:\nSó Deus basta.\n\nAmém."
      },
      "it": {
        "title": "Preghiera per momenti di ansia e incertezza (Nulla ti Turbi)",
        "subtitle": "Santa Teresa d'Avila · Nei Momenti di Ansia",
        "content": "Nulla ti turbi,\nnulla ti spaventi:\ntutto passa,\nDio non cambia.\n\nLa pazienza ottiene tutto;\nchi ha Dio\nnon manca di nulla:\nSolo Dio basta.\n\nAmen."
      },
      "fr": {
        "title": "Prière pour les moments d'anxiété et d'incertitude",
        "subtitle": "Sainte Thérèse d'Avila · Dans l'Épreuve",
        "content": "Que rien ne te trouble,\nque rien ne t'effraie,\ntout passe,\nDieu ne change pas.\n\nLa patience obtient tout ;\ncelui qui possède Dieu\nne manque de rien :\nDieu seul suffit.\n\nAmen."
      },
      "pl": {
        "title": "Modlitwa w chwilach niepokoju i niepewności",
        "subtitle": "Święta Teresa z Ávila · W Chwilach Niepokoju",
        "content": "Niech nic cię nie smuci,\nniech nic cię nie przeraża,\nwszystko przemija,\nBóg się nie zmienia.\n\nCierpliwość osiąga wszystko;\ntemu, kto ma Boga,\nniczego nie brakuje:\nsam Bóg wystarcza.\n\nAmen."
      },
      "de": {
        "title": "Gebet in Momenten der Angst und Ungewissheit",
        "subtitle": "Heilige Teresa von Ávila · In Angst und Not",
        "content": "Nichts soll dich verstören,\nnichts soll dich erschrecken,\nalles vergeht,\nGott bleibt derselbe.\n\nGeduld erreicht alles;\nwer Gott hat,\ndem fehlt nichts:\nGott allein genügt.\n\nAmen."
      },
      "tl": {
        "title": "Panalangin sa Panahon ng Pagkabalisa at Pag-aalinlangan",
        "subtitle": "Santa Teresa ng Hesus",
        "content": "Huwag kang mabagabag,\nhuwag kang matakot,\nang lahat ay lumilipas,\nang Diyos ay hindi nagbabago.\n\nSa pagtitiyaga nakakamit ang lahat;\nang may Diyos sa puso\nay walang pagkukulang:\nDiyos lamang ang sapat.\n\nAmen."
      },
      "ko": {
        "title": "불안과 불확실성의 순간에 바치는 기도 (아무것도 너를 슬프게 하지 말며)",
        "subtitle": "예수의 성녀 데레사 · 내적 평화와 신뢰",
        "content": "아무것도 너를 슬프게 하지 말며,\n아무것도 너를 혼란케 하지 말지니,\n모든 것은 다 지나가는 것,\n다시는 변치 않으시는 하느님.\n\n인내가 모든 것을 얻게 하나니,\n하느님을 소유한 사람은\n아무것도 부족함이 없도다:\n하느님만으로 만족하도다.\n\n아멘."
      },
      "vi": {
        "title": "Kinh Cầu Trong Lúc Lo Âu và Bất An (Đừng Để Gì Làm Con Xao Xuyến)",
        "subtitle": "Thánh Têrêsa Avila · Bình An Nội Tâm và Tín Thác",
        "content": "Đừng để gì làm con xao xuyến,\nđừng để gì làm con khiếp sợ:\nmọi sự đều qua đi,\nchỉ có Thiên Chúa không hề thay đổi.\n\nKiên nhẫn đạt được mọi sự;\nai có Thiên Chúa trong lòng\nthì chẳng thiếu thốn chi:\nChỉ một Thiên Chúa là đủ.\n\nAmen."
      },
      "ml": {
        "title": "ഉത്കണ്ഠയുടെയും അനിശ്ചിതത്വത്തിന്റെയും നിമിഷങ്ങളിലെ പ്രാർത്ഥന",
        "subtitle": "ആവിലായിലെ വിശുദ്ധ അമ്മ ത്രേസ്യ · ആന്തരിക സമാധാനം",
        "content": "ഒന്നും നിന്നെ അസ്വസ്ഥമാക്കാതിരിക്കട്ടെ,\nഒന്നും നിന്നെ ഭയപ്പെടുത്താതിരിക്കട്ടെ,\nഎല്ലാം കടന്നുപോകുന്നു,\nദൈവം ഒരിക്കലും മാറുന്നില്ല.\n\nക്ഷമയിലൂടെ എല്ലാം നേടിയെടുക്കാം;\nദൈവമുള്ളവന്\nഒന്നിനും കുറവില്ല:\nദൈവം മാത്രം മതി.\n\nആമ്മേൻ."
      },
      "id": {
        "title": "Doa di Saat Cemas dan Bimbang (Janganlah Gelisah)",
        "subtitle": "Santa Teresa dari Avila · Damai Batin dan Kepercayaan",
        "content": "Janganlah ada yang menggelisahkanmu,\njanganlah ada yang mengejutkanmu,\nsegala sesuatu akan berlalu,\nAllah tidak pernah berubah.\n\nKesabaran memperoleh segalanya;\nbarangsiapa memiliki Allah\ntidak kekurangan suatu apa pun:\nAllah saja cukup.\n\nAmin."
      },
      "sw": {
        "title": "Sala Wakati wa Wasiwasi na Mashaka (Usifadhaike)",
        "subtitle": "Mtakatifu Teresa wa Avila · Amani ya Ndani",
        "content": "Kitu chochote kisikufadhaishe,\nkitu chochote kisikuogopeshe,\nvyote vinapita,\nMungu habadiliki.\n\nSubira hupata yote;\naliye na Mungu\nhakosi kitu:\nMungu pekee anatosha.\n\nAmina."
      },
      "hr": {
        "title": "Molitva u Trenucima Tjeskobe i Neizvjesnosti (Neka te ništa ne zbuni)",
        "subtitle": "Sveta Terezija Avilska · Unutarnji Mir i Pouzdanje",
        "content": "Neka te ništa ne zbuni,\nneka te ništa ne uplaši,\nsve prolazi,\nBog se ne mijenja.\n\nStrpljivost sve postiže;\ntko Boga ima,\nništa mu ne nedostaje:\nSam Bog je dovoljan.\n\nAmen."
      },
      "ht": {
        "title": "Lapriyè pou Moman Enkyetid ak Ensètitid (Pa Kite Anyen Twouble Ou)",
        "subtitle": "Sent Terèz d'Avila · Lapè nan Kè ak Konfyans",
        "content": "Pa kite anyen twouble ou,\npa kite anyen fè ou pè,\ntout bagay ap pase,\nBondye pa janm chanje.\n\nPasyans fè jwenn tout bagay;\nmoun ki gen Bondye\npa manke anyen:\nBondye sèlman sifi.\n\nAmèn."
      }
    }
  },
  {
    "id": "oratio_puritatis_acutis",
    "canonical_name": "Oración por la vocación, pureza y amistad verdadera",
    "latin_name": "Oratio pro Vocatione et Puritate (S. Carolus Acutis / S. Ioannes Paulus II)",
    "suggestedMoment": "anytime",
    "order": 3,
    "translations": {
      "la": {
        "title": "Oratio pro Vocatione, Puritate et Vera Amicitia",
        "subtitle": "Sanctus Carolus Acutis · Sanctus Ioannes Paulus II",
        "content": "Domine Iesu Christe, concede mihi cor purum, liberum et fidele. Sicut Sanctus Carolus Acutis et Sanctus Ioannes Paulus II nos docuerunt, fiat Sanctissima Eucharistia via mea directa ad Caelum.\n\nCustodi oculos meos, mentem meam et corpus meum tamquam templum Spiritus Sancti. Da mihi gratiam cognoscendi vocationem meam et inveniendi amicitias veras in luce tua; ut non sim imitator vanitatum mundi, sed exemplar authenticum tuae caritatis. Maria, Mater purissima, protege me semper. Amen."
      },
      "es": {
        "title": "Oración por la vocación, pureza y amistad verdadera",
        "subtitle": "San Carlo Acutis / San Juan Pablo II · Juventud Católica",
        "content": "Señor Jesús, concédeme un corazón puro, libre y valiente. Como nos enseñaron San Carlo Acutis y San Juan Pablo II («¡No tengan miedo de abrir de par en par las puertas a Cristo!»), que la Santa Eucaristía sea siempre mi autopista hacia el Cielo.\n\nIlumina mi camino para descubrir mi vocación, bendice mi vida con amistades verdaderas que me acerquen a Ti, y guarda mis ojos, mis pensamientos y mi cuerpo como templo vivo del Espíritu Santo. Líbrame de ser una fotocopia de las modas del mundo; hazme el original que soñaste con amor desde la eternidad. Santa María, San Juan Pablo II y San Carlo Acutis, rueguen por mí. Amén."
      },
      "en": {
        "title": "Prayer for Vocation, Purity and True Friendship",
        "subtitle": "St. Carlo Acutis / St. John Paul II · Catholic Youth",
        "content": "Lord Jesus, grant me a pure, courageous, and faithful heart. As Saint Carlo Acutis and Saint John Paul II taught us ('Do not be afraid! Open wide the doors to Christ!'), may the Holy Eucharist always be my highway to Heaven.\n\nIlluminate my path to discern my vocation, bless my life with true friendships rooted in faith, and guard my eyes, thoughts, and body as a living temple of the Holy Spirit. Deliver me from living as a mere photocopy; make me the authentic original You lovingly dreamed from all eternity. Holy Mary, Saint John Paul II, and Saint Carlo Acutis, pray for me. Amen."
      },
      "pt": {
        "title": "Oração pela vocação, pureza e amizade verdadeira",
        "subtitle": "São Carlo Acutis / São João Paulo II",
        "content": "Senhor Jesus, concedei-me um coração puro, livre e fiel. Como nos ensinaram São Carlo Acutis e São João Paulo II, que a Eucaristia seja a minha autoestrada para o Céu.\n\nIluminai minha vocação, abençoai-me com amizades verdadeiras e guardai meus olhos, pensamentos e corpo como templo do Espírito Santo. Livrai-me de ser uma fotocópia e fazei-me o original que sonhastes para a vossa glória. Amém."
      },
      "it": {
        "title": "Preghiera per la vocazione, purezza e vera amicizia",
        "subtitle": "San Carlo Acutis / San Giovanni Paolo II",
        "content": "Signore Gesù, donami un cuore puro, limpido e fedele. Come ci hanno insegnato San Carlo Acutis e San Giovanni Paolo II, che la Santa Eucaristia sia sempre la mia autostrada per il Cielo.\n\nIllumina la mia vocazione, donami amicizie vere e custodisci i miei occhi, i miei pensieri e il mio corpo come tempio dello Spirito Santo. Liberami dall'essere una fotocopia e rendimi l'originale che hai sognato dall'eternità. Amen."
      },
      "fr": {
        "title": "Prière pour la vocation, la pureté et l'amitié véritable",
        "subtitle": "Saint Carlo Acutis / Saint Jean-Paul II",
        "content": "Seigneur Jésus, donne-moi un cœur pur, libre et fidèle. Comme nous l'ont enseigné Saint Carlo Acutis et Saint Jean-Paul II, que la Sainte Eucharistie soit mon autoroute pour le Ciel.\n\nÉclaire ma vocation, bénis-moi par des amitiés vraies et garde mes yeux, mes pensées et mon corps comme sanctuaire de l'Esprit Saint. Fais que je ne sois pas une photocopie, mais l'original que Tu as voulu. Amen."
      },
      "pl": {
        "title": "Modlitwa o powołanie, czystość i prawdziwą przyjaźń",
        "subtitle": "Św. Carlo Acutis / Św. Jan Paweł II",
        "content": "Panie Jezu, daj mi serce czyste, mężne i wierne. Jak uczyli nas św. Carlo Acutis i św. Jan Paweł II, niech Eucharystia będzie moją autostradą do Nieba.\n\nOświeć moje powołanie, obdarz prawdziwą przyjaźnią i strzeż moich oczu, myśli i ciała jako świątyni Ducha Świętego. Spraw, bym nie stał się kserokopią, lecz autentycznym oryginałem. Amen."
      },
      "de": {
        "title": "Gebet um Berufung, Reinheit und wahre Freundschaft",
        "subtitle": "Hl. Carlo Acutis / Hl. Johannes Paul II.",
        "content": "Herr Jesus Christus, schenke mir ein reines, freies und treues Herz. Wie uns der heilige Carlo Acutis und der heilige Johannes Paul II. lehrten, sei die Heilige Eucharistie meine Autobahn in den Himmel.\n\nErleuchte meine Berufung, schenke mir wahre Freundschaften und bewahre mich als Tempel des Heiligen Geistes. Lass mich keine Fotokopie sein, sondern das Original, das Du liebst. Amen."
      },
      "tl": {
        "title": "Panalangin para sa Bokasyon, Kalinisan ng Puso at Tunay na Pagkakaibigan",
        "subtitle": "San Carlo Acutis / San Juan Pablo II",
        "content": "Panginoong Hesus, pagkalooban Mo ako ng dalisay, malaya, at tapat na puso. Tulad ng itinuro nina San Carlo Acutis at San Juan Pablo II, nawa'y ang Banal na Eukaristiya ang maging daan ko patungo sa Langit.\n\nTanglawan Mo ang aking bokasyon, biyayaan ng tunay na pagkakaibigan, at tulungan Mo akong huwag maging huwad na kopya, kundi ang orihinal na nilikha Mo. Amen."
      },
      "ko": {
        "title": "성소와 순결, 참된 우정을 위한 기도",
        "subtitle": "성 카를로 아쿠티스 / 성 요한 바오로 2세 · 가톨릭 청년",
        "content": "주 예수님, 제게 순결하고 자유로우며 용기 있는 마음을 주소서. 성 카를로 아쿠티스와 성 요한 바오로 2세께서 가르쳐 주셨듯이, 거룩한 성체성사가 언제나 하늘나라로 가는 저의 고속도로가 되게 하소서.\n\n제 성소를 식별하도록 길을 밝혀주시고, 주님께 더 가까이 이끌어 주는 참된 우정으로 제 삶을 축복하시며, 제 눈과 생각과 몸을 성령의 살아있는 성전으로 지켜주소서. 세상의 유행을 따라 하는 복사본이 아니라, 영원으로부터 주님께서 사랑으로 꿈꾸신 독창적인 원본으로 살게 하소서. 아멘."
      },
      "vi": {
        "title": "Kinh Cầu Cho Ơn Gọi, Đức Khiết Tịnh và Tình Bạn Chân Chính",
        "subtitle": "Thánh Carlo Acutis / Thánh Gioan Phaolô II · Giới Trẻ Công Giáo",
        "content": "Lạy Chúa Giêsu, xin ban cho con một trái tim trong sạch, tự do và trung thành. Như Thánh Carlo Acutis và Thánh Gioan Phaolô II đã dạy chúng con, xin cho Bí tích Thánh Thể luôn là đại lộ dẫn con tới Thiên Đàng.\n\nXin soi sáng ơn gọi của con, chúc lành cho con có những tình bạn chân chính trong đức tin, và gìn giữ đôi mắt, tâm trí cùng thân xác con như đền thờ sống động của Chúa Thánh Thần. Xin đừng để con trở thành bản sao, nhưng là bản gốc đích thực mà Chúa đã yêu thương dựng nên. Amen."
      },
      "ml": {
        "title": "ദൈവവിളിക്കും വിശുദ്ധിക്കും യഥാർത്ഥ സൗഹൃദത്തിനും വേണ്ടിയുള്ള പ്രാർത്ഥന",
        "subtitle": "വി. കാർലോ അക്യുട്ടിസ് / വി. ജോൺ പോൾ രണ്ടാമൻ",
        "content": "കർത്താവായ ഈശോയേ, നിർമ്മലവും ധീരവും വിശ്വസ്തവുമായ ഒരു ഹൃദയം എനിക്ക് നൽകണമേ. വിശുദ്ധ കാർലോ അക്യുട്ടിസും വിശുദ്ധ ജോൺ പോൾ രണ്ടാമനും ഞങ്ങളെ പഠിപ്പിച്ചതുപോലെ, വിശുദ്ധ കുർബാന എപ്പോഴും സ്വർഗ്ഗത്തിലേക്കുള്ള എന്റെ രാജപാതയായിരിക്കട്ടെ.\n\nഎന്റെ ദൈവവിളി തിരിച്ചറിയാൻ വഴി കാട്ടണമേ, സത്യസന്ധമായ സൗഹൃദങ്ങളാൽ എന്നെ അനുഗ്രഹിക്കണമേ, പരിശുദ്ധാത്മാവിന്റെ ആലയമായി എന്റെ ചിന്തകളെയും ശരീരത്തെയും കാത്തുസൂക്ഷിക്കണമേ. ലോകത്തിന്റെ അനുകരണമാകാതെ അങ്ങ് സ്വപ്നം കണ്ട തനിമയുള്ള വ്യക്തിയാകാൻ എന്നെ സഹായിക്കണമേ. ആമ്മേൻ."
      },
      "id": {
        "title": "Doa untuk Panggilan, Kemurnian, dan Persahabatan Sejati",
        "subtitle": "Santo Carlo Acutis / Santo Yohanes Paulus II · Orang Muda Katolik",
        "content": "Tuhan Yesus, anugerahkanlah kepadaku hati yang murni, bebas, dan berani. Sebagaimana diajarkan oleh Santo Carlo Acutis dan Santo Yohanes Paulus II, semoga Ekaristi Kudus selalu menjadi jalan tolku menuju Surga.\n\nTerangilah jalanku untuk menemukan panggilanku, berkatilah hidupku dengan persahabatan sejati dalam iman, dan jagalah mata, pikiran, serta tubuhku sebagai bait Roh Kudus. Jangan biarkan aku menjadi sekadar fotokopi dunia, melainkan pribadi asli yang Kauimpikan dengan kasih sejak kekal. Amin."
      },
      "sw": {
        "title": "Sala ya Wito, Usafi wa Moyo na Urafiki wa Kweli",
        "subtitle": "Mt. Carlo Acutis / Mt. Yohane Paulo II · Vijana Wakatoliki",
        "content": "Bwana Yesu, unijalie moyo safi, huru na mwaminifu. Kama walivyotufundisha Mtakatifu Carlo Acutis na Mtakatifu Yohane Paulo II, Ekaristi Takatifu iwe daima barabara yangu kuu ya kwenda Mbinguni.\n\nUangazie njia yangu ili kutambua wito wangu, ubariki maisha yangu kwa urafiki wa kweli, na ulinde macho yangu, mawazo na mwili wangu kama hekalu la Roho Mtakatifu. Uniepushe kuwa nakala ya ulimwengu, bali niwe asili uliyoiota kwa upendo tangu milele. Amina."
      },
      "hr": {
        "title": "Molitva za Poziv, Čistoću i Pravo Prijateljstvo",
        "subtitle": "Sv. Karlo Acutis / Sv. Ivan Pavao II. · Katolička Mladež",
        "content": "Gospodine Isuse, podari mi čisto, slobodno i vjerno srce. Kako su nas učili sveti Karlo Acutis i sveti Ivan Pavao II., neka sveta Euharistija uvijek bude moja autocesta prema Nebu.\n\nOsvijetli moj životni poziv, blagoslovi me istinskim prijateljstvima i čuvaj moje oči, misli i tijelo kao hram Duha Svetoga. Oslobodi me toga da budem fotokopija svijeta i učini me originalom koji si iz ljubavi zamislio od vječnosti. Amen."
      },
      "ht": {
        "title": "Lapriyè pou Vokasyon, Pite ak Vre Zanmitay",
        "subtitle": "Sen Carlo Acutis / Sen Jan Pòl II · Jèn Katolik",
        "content": "Granmèt Jezi, ban mwen yon kè ki pwòp, ki lib e ki fidèl. Jan Sen Carlo Acutis ak Sen Jan Pòl II te montre nou an, se pou Sent Lekaristi a toujou gran wout mwen pou ale nan Syèl la.\n\nKlere chemen mwen pou m dekouvri vokasyon mwen, beni lavi mwen ak vre zanmitay nan lafwa, epi pwoteje je mwen, panse mwen ak kò mwen tankou tanp Sentespri a. Pa kite mwen viv tankou yon fotokopi, men fè mwen rete orijinal Ou te kreye ak lanmou an. Amèn."
      }
    }
  },
  {
    "id": "guia_confesion_juvenil",
    "canonical_name": "Guía Breve de Preparación para la Confesión (Examen de Conciencia Juvenil)",
    "latin_name": "Examen Conscientiae Iuvenum",
    "suggestedMoment": "anytime",
    "order": 4,
    "translations": {
      "la": {
        "title": "Examen Conscientiae Iuvenum",
        "subtitle": "Praeparatio ad Sacramentum Poenitentiae",
        "content": "1. Coram Deo: Num orationem cotidianam et Sanctam Missam dominicam neglexi?\n2. Erga parentes et magistros: Num honorem, oboedientiam et gratitudinem eis praestiti?\n3. In studiis et officiis: Num cum honestate et diligentia laboravi, mendacium et fraudem fugiens?\n4. Erga proximum et amicos: Num veritatem, puritatem cordis et caritatem in verbis et in retibus socialibus servavi?\n\nActus Contritionis: Deus meus, ex toto corde paenitet me omnium meorum peccatorum, eaque detestor, quia peccando non solum poenas a Te iuste statutas proméritus sum, sed praesertim quia offendi Te, summum bonum, ac dignum qui super omnia diligaris. Ideo firmiter propono, adiuvante gratia Tua, de cetero me non peccaturum peccandique occasiones próximas fugiturum. Amen."
      },
      "es": {
        "title": "Guía Breve de Preparación para la Confesión (Examen de Conciencia Juvenil)",
        "subtitle": "Pastoral Educativa · Los 5 Pasos para una Buena Confesión",
        "content": "PASOS PARA UNA BUENA CONFESIÓN:\n1. Examen de Conciencia · 2. Dolor de los pecados · 3. Propósito de enmienda · 4. Decir los pecados al sacerdote · 5. Cumplir la penitencia.\n\nEXAMEN DE CONCIENCIA JUVENIL:\n• Relación con Dios: ¿He dedicado tiempo diario a la oración? ¿He participado con devoción en la Santa Misa dominical? ¿He usado el nombre de Dios con respeto?\n• Familia y Estudio: ¿He honrado y escuchado a mis padres y profesores? ¿He sido honesto y responsable en mis estudios y exámenes sin recurrir al engaño?\n• Amistad y Prójimo: ¿He guardado respeto, lealtad y caridad en mis palabras y redes sociales, evitando críticas, envidias o burlas? ¿He perdonado de corazón?\n• Pureza e Integridad: ¿He cuidado la pureza de mi mirada, pensamientos y afectos como templo del Espíritu Santo?\n\nACTO DE CONTRICIÓN:\nSeñor mío, Jesucristo, Dios y Hombre verdadero, me pesa de todo corazón haber pecado, porque he merecido el infierno y he perdido el cielo, pero sobre todo porque te ofendí a Ti, que eres tan bueno y que tanto me amas. Propongo firmemente, con tu gracia, enmendarme y alejarme de las ocasiones de pecar, confesarme y cumplir la penitencia. Amén."
      },
      "en": {
        "title": "Brief Guide to Preparation for Confession (Youth Examination of Conscience)",
        "subtitle": "Educational Pastoral · 5 Steps for a Good Confession",
        "content": "5 STEPS FOR A GOOD CONFESSION:\n1. Examination of Conscience · 2. Sorrow for sins · 3. Firm purpose of amendment · 4. Confessing sins to the priest · 5. Performing the penance.\n\nYOUTH EXAMINATION OF CONSCIENCE:\n• Relationship with God: Have I prayed daily and attended Sunday Mass devoutly?\n• Family & Studies: Have I respected my parents and teachers? Have I been honest and diligent in my studies and exams?\n• Friendship & Neighbor: Have I practiced charity, kindness, and truth in my words and on social media?\n• Purity & Integrity: Have I guarded my eyes, mind, and heart as a temple of the Holy Spirit?\n\nACT OF CONTRITION:\nO my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love. I firmly resolve with the help of Thy grace to sin no more and to avoid the near occasion of sin. Amen."
      },
      "pt": {
        "title": "Guia Breve de Preparação para a Confissão (Exame de Consciência Juvenil)",
        "subtitle": "Pastoral Educativa · Os 5 Passos para uma Boa Confissão",
        "content": "5 PASSOS PARA UMA BOA CONFISSÃO:\n1. Exame de Consciência · 2. Arrependimento dos pecados · 3. Propósito de emenda · 4. Confessar os pecados ao sacerdote · 5. Cumprir a penitência.\n\nEXAME DE CONSCIÊNCIA JUVENIL:\n• Relação com Deus: Rezei diariamente e participei com devoção na Santa Missa dominical?\n• Família e Estudos: Respeitei meus pais e professores? Fui honesto e dedicado nos estudos e exames?\n• Amizade e Próximo: Pratiquei a caridade, a verdade e o respeito nas palavras e nas redes sociais?\n• Pureza e Integridade: Guardei meus olhos, mente e coração como templo do Espírito Santo?\n\nATO DE CONTRIÇÃO:\nMeu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois infinitamente bom e amável. Prometo firmemente, com a vossa graça, nunca mais pecar e evitar as ocasiões de pecado. Amém."
      },
      "it": {
        "title": "Guida Breve alla Confessione (Esame di Coscienza Giovanile)",
        "subtitle": "Pastorale Educativa · I 5 Passi per una Buona Confessione",
        "content": "5 PASSI PER UNA BUONA CONFESSIONE:\n1. Esame di Coscienza · 2. Dolore dei peccati · 3. Proposito di non peccare più · 4. Confessare i peccati al sacerdote · 5. Compiere la penitenza.\n\nESAME DI COSCIENZA GIOVANILE:\n• Rapporto con Dio: Ho pregato ogni giorno e partecipato con devozione alla Santa Messa domenicale?\n• Famiglia e Studio: Ho onorato genitori e insegnanti? Sono stato onesto e diligente nello studio e negli esami?\n• Amicizia e Prossimo: Ho custodito carità, lealtà e verità nelle parole e sui social network?\n• Purezza e Integrità: Ho custodito sguardo, pensieri e affetti come tempio dello Spirito Santo?\n\nATTO DI DOLORE:\nMio Dio, mi pento e mi dolgo con tutto il cuore dei miei peccati, perché peccando ho offeso Te, infinitamente buono e degno di essere amato sopra ogni cosa. Propongo con il tuo santo aiuto di non offenderti mai più e di fuggire le occasioni prossime di peccato. Amen."
      },
      "fr": {
        "title": "Guide Bref de Préparation à la Confession (Examen de Conscience des Jeunes)",
        "subtitle": "Pastorale Éducative · Les 5 Étapes pour une Bonne Confession",
        "content": "5 ÉTAPES POUR UNE BONNE CONFESSION :\n1. Examen de Conscience · 2. Contrition des péchés · 3. Ferme propos · 4. Confession au prêtre · 5. Accomplir la pénitence.\n\nEXAMEN DE CONSCIENCE DES JEUNES :\n• Relation avec Dieu : Ai-je prié chaque jour et participé avec ferveur à la Messe du dimanche ?\n• Famille et Études : Ai-je respecté mes parents et professeurs ? Ai-je été honnête et assidu dans mes études ?\n• Amitié et Prochain : Ai-je pratiqué la charité, le respect et la vérité dans mes paroles et sur les réseaux sociaux ?\n• Pureté et Intégrité : Ai-je gardé mes yeux, mon esprit et mon cœur comme temple de l'Esprit Saint ?\n\nACTE DE CONTRITION :\nMon Dieu, j'ai un très grand regret de vous avoir offensé, parce que vous êtes infiniment bon et que le péché vous déplaît. Je prends la ferme résolution, avec le secours de votre sainte grâce, de ne plus vous offenser et de faire pénitence. Amen."
      },
      "pl": {
        "title": "Krótki Przewodnik do Spowiedzi (Rachunek Sumienia Młodzieży)",
        "subtitle": "Duszpasterstwo Młodzieży · 5 Warunków Dobrej Spowiedzi",
        "content": "5 WARUNKÓW DOBREJ SPOWIEDZI:\n1. Rachunek sumienia · 2. Żal za grzechy · 3. Mocne postanowienie poprawy · 4. Szczera spowiedź · 5. Zadośćuczynienie.\n\nRACHUNEK SUMIENIA MŁODZIEŻY:\n• Relacja z Bogiem: Czy modliłem się codziennie i uczestniczyłem pobożnie w niedzielnej Mszy Świętej?\n• Rodzina i Nauka: Czy szanowałem rodziców i nauczycieli? Czy byłem uczciwy i pilny w nauce oraz na egzaminach?\n• Przyjaźń i Bliźni: Czy zachowałem życzliwość, prawdę i szacunek w słowach oraz w mediach społecznościowych?\n• Czystość i Prawość: Czy strzegłem oczu, myśli i serca jako świątyni Ducha Świętego?\n\nAKT ŻALU:\nAch, żałuję za me złości jedynie dla Twej miłości, Boże mój. Postanawiam z pomocą łaski Twojej poprawić się i więcej nie grzeszyć. Amen."
      },
      "de": {
        "title": "Kurzer Beichtspiegel für Jugendliche (Vorbereitung auf die Beichte)",
        "subtitle": "Jugendpastoral · Die 5 Schritte zu einer guten Beichte",
        "content": "5 SCHRITTE ZU EINER GUTEN BEICHTE:\n1. Gewissenserforschung · 2. Reue · 3. Guter Vorsatz · 4. Bekenntnis vor dem Priester · 5. Buße verrichten.\n\nGEWISSENSERFORSCHUNG FÜR JUGENDLICHE:\n• Beziehung zu Gott: Habe ich täglich gebetet und am Sonntag die Heilige Messe mitgefeiert?\n• Familie & Studium: Habe ich Eltern und Lehrer geachtet? War ich ehrlich und fleißig im Studium und bei Prüfungen?\n• Freundschaft & Nächstenliebe: Habe ich in Worten und sozialen Netzwerken Nächstenliebe und Wahrheit gelebt?\n• Reinheit & Integrität: Habe ich Augen, Gedanken und Herz als Tempel des Heiligen Geistes bewahrt?\n\nREUEGEBET:\nMein Gott, von ganzem Herzen bereue ich alle meine Sünden, weil ich durch sie Deine Liebe verletzt habe. Ich nehme mir fest vor, mit Deiner Gnade mein Leben zu bessern und die Sünde zu meiden. Amen."
      },
      "tl": {
        "title": "Maikling Gabay sa Pangungumpisal (Pagsusuri ng Budhi ng Kabataan)",
        "subtitle": "Pastoral ng Kabataan · 5 Hakbang sa Mabuting Kumpisal",
        "content": "5 HAKBANG SA MABUTING KUMPISAL:\n1. Pagsusuri ng Budhi · 2. Pagsisisi sa mga kasalanan · 3. Matatag na pasiyang magbago · 4. Pag-amin ng kasalanan sa pari · 5. Pagtupad sa penitensiya.\n\nPAGSUSURI NG BUDHI NG KABATAAN:\n• Ugnayan sa Diyos: Nagdasal ba ako araw-araw at dumalo nang taimtim sa Banal na Misa tuwing Linggo?\n• Pamilya at Pag-aaral: Iginalang ko ba ang aking mga magulang at guro? Naging tapat ba ako sa aking pag-aaral at pagsusulit?\n• Pagkakaibigan at Kapwa: Nagpakita ba ako ng pag-ibig, katapatan, at paggalang sa salita at sa social media?\n• Kalinisan ng Puso: Iningatan ko ba ang aking paningin, isip, at puso bilang templo ng Espiritu Santo?\n\nPANALANGIN NG PAGSISISI:\nPanginoon kong Hesukristo, pinagsisisihan kong masakit sa tanang loob ko ang lahat ng pagkakasala ko sa Iyo. Nagtitika akong matibay sa tulong ng Iyong biyaya na di na muling magkakasala. Amen."
      },
      "ko": {
        "title": "청년 고해성사 준비 짧은 안내서 (청년 양심 성찰)",
        "subtitle": "청년 사목 · 합당한 고해성사를 위한 5단계",
        "content": "고해성사를 위한 5단계:\n1. 양심 성찰 · 2. 통회 · 3. 정개(굳은 결심) · 4. 사제에게 고백 · 5. 보속 이행.\n\n청년 양심 성찰:\n• 하느님과의 관계: 매일 기도하고 주일 미사에 정성껏 참여하였습니까?\n• 가정과 학업: 부모님과 선생님을 공경하고, 학업과 시험에 정직하고 성실하게 임하였습니까?\n• 우정과 이웃: 말과 소셜 미디어에서 사랑과 진실, 존중을 실천하였습니까?\n• 순결과 정직: 눈과 생각과 마음을 성령의 성전으로 깨끗이 지켰습니까?\n\n통회기도:\n오 저의 하느님, 제가 주님을 거슬러 지은 모든 죄를 진심으로 통회하며, 주님의 은총으로 다시는 죄를 짓지 않기로 굳게 결심하나이다. 아멘."
      },
      "vi": {
        "title": "Hướng Dẫn Ngắn Chuẩn Bị Xưng Tội (Xét Mình Dành Cho Giới Trẻ)",
        "subtitle": "Mục Vụ Giới Trẻ · 5 Bước Để Xưng Tội Nên",
        "content": "5 BƯỚC ĐỂ XƯNG TỘI NÊN:\n1. Xét mình · 2. Ăn năn tội · 3. Quyết tâm chừa cải · 4. Xưng tội với linh mục · 5. Làm việc đền tội.\n\nXÉT MÌNH DÀNH CHO GIỚI TRẺ:\n• Tương quan với Chúa: Con có cầu nguyện hằng ngày và sốt sắng tham dự Thánh Lễ Chúa Nhật không?\n• Gia đình và Học tập: Con có thảo kính cha mẹ, thầy cô và trung thực, chăm chỉ trong học tập, thi cử không?\n• Tình bạn và Tha nhân: Con có sống bác ái, chân thành và tôn trọng trong lời nói cũng như trên mạng xã hội không?\n• Đức khiết tịnh: Con có giữ gìn ánh mắt, tâm trí và trái tim như đền thờ Chúa Thánh Thần không?\n\nKINH ĂN NĂN TỘI:\nLạy Chúa Giêsu, con hết lòng ăn năn thống hối mọi tội lỗi con đã phạm vì đã xúc phạm đến Chúa vô cùng nhân lành. Nhờ ơn Chúa giúp, con quyết tâm chừa cải và lánh xa dịp tội. Amen."
      },
      "ml": {
        "title": "കുമ്പസാരത്തിനുള്ള ലഘു സഹായി (യുവജന ആത്മശോധന)",
        "subtitle": "യുവജന അജപാലനം · നല്ല കുമ്പസാരത്തിനുള്ള 5 പടികൾ",
        "content": "നല്ല കുമ്പസാരത്തിനുള്ള 5 പടികൾ:\n1. ആത്മശോധന · 2. മനസ്താപം · 3. മനോനിയോഗം · 4. വൈദികനോട് പാപങ്ങൾ ഏറ്റുപറയൽ · 5. പ്രായശ്ചിത്തം നിറവേറ്റൽ.\n\nയുവജന ആത്മശോധന:\n• ദൈവവുമായുള്ള ബന്ധം: അനുദിനം പ്രാർത്ഥിക്കുകയും ഞായറാഴ്ച കുർബാനയിൽ ഭക്തിയോടെ പങ്കെടുക്കുകയും ചെയ്തോ?\n• കുടുംബവും പഠനവും: മാതാപിതാക്കളെയും അധ്യാപകരെയും ബഹുമാനിച്ചോ? പഠനത്തിലും പരീക്ഷകളിലും സത്യസന്ധത പുലർത്തിയോ?\n• സൗഹൃദവും സഹോദരങ്ങളും: വാക്കുകളിലും സോഷ്യൽ മീഡിയയിലും ഉപവി, സത്യം, പരസ്പര ബഹുമാനം എന്നിവ പാലിച്ചോ?\n• വിശുദ്ധി: കണ്ണുകളെയും ചിന്തകളെയും ഹൃദയത്തെയും പരിശുദ്ധാത്മാവിന്റെ ആലയമായി കാത്തുസൂക്ഷിച്ചോ?\n\nമനസ്താപപ്രകരണം:\nഎന്റെ ദൈവമേ, ഏറ്റവും നല്ലവനായ അങ്ങേക്കെതിരായി പാപം ചെയ്തുപോയതിനാൽ പൂർണ്ണഹൃദയത്തോടെ ഞാൻ മനസ്തപിക്കുന്നു. അങ്ങയുടെ കൃപയാൽ ഇനിമേൽ പാപം ചെയ്യുകയില്ലെന്ന് ഞാൻ പ്രതിജ്ഞ ചെയ്യുന്നു. ആമ്മേൻ."
      },
      "id": {
        "title": "Panduan Singkat Persiapan Pengakuan Dosa (Pemeriksaan Batin Orang Muda)",
        "subtitle": "Pastoral Pendidikan · 5 Langkah Pengakuan Dosa yang Baik",
        "content": "5 LANGKAH PENGAKUAN DOSA YANG BAIK:\n1. Pemeriksaan Batin · 2. Penyesalan Dosa · 3. Niat Memperbaiki Diri · 4. Mengaku Dosa kepada Imam · 5. Melaksanakan Penitensi.\n\nPEMERIKSAAN BATIN ORANG MUDA:\n• Hubungan dengan Allah: Apakah saya berdoa setiap hari dan mengikuti Misa Kudus hari Minggu dengan khusyuk?\n• Keluarga & Studi: Apakah saya menghormati orang tua serta guru, dan jujur dalam belajar maupun ujian?\n• Persahabatan & Sesama: Apakah saya menjaga kasih, kebenaran, dan rasa hormat dalam perkataan serta media sosial?\n• Kemurnian & Integritas: Apakah saya menjaga mata, pikiran, dan hati sebagai bait Roh Kudus?\n\nDOA TOBAT:\nYa Allahku, aku menyesal dengan segenap hati atas semua dosaku karena telah menghina Engkau yang Mahabaik. Dengan bantuan rahmat-Mu, aku berniat teguh untuk tidak berdosa lagi. Amin."
      },
      "sw": {
        "title": "Mwongozo Mfupi wa Maandalizi ya Maungamo (Uchunguzi wa Dhamiri wa Vijana)",
        "subtitle": "Utume wa Vijana · Hatua 5 za Maungamo Mema",
        "content": "HATUA 5 ZA MAUNGAMO MEMA:\n1. Uchunguzi wa Dhamiri · 2. Majuto ya dhambi · 3. Kusudi la kuacha dhambi · 4. Kuungama kwa padre · 5. Kutimiza kitubio.\n\nUCHUNGUZI WA DHAMIRI WA VIJANA:\n• Uhusiano na Mungu: Je, nimesali kila siku na kushiriki Misa Takatifu ya Jumapili kwa ibada?\n• Familia na Masomo: Je, nimewaheshimu wazazi na walimu, na kuwa mwaminifu katika masomo na mitihani?\n• Urafiki na Jirani: Je, nimetenda kwa upendo, ukweli na heshima katika maneno na mitandao ya kijamii?\n• Usafi wa Moyo: Je, nimelinda macho, mawazo na moyo wangu kama hekalu la Roho Mtakatifu?\n\nSALA YA MAJUTO:\nMungu wangu, najuta kwa moyo wote kwa sababu ya dhambi zangu zote. Nakusudia kwa dhati, kwa msaada wa neema yako, kutotenda dhambi tena. Amina."
      },
      "hr": {
        "title": "Kratki Vodič za Pripremu za Ispovijed (Ispit Savjesti za Mlade)",
        "subtitle": "Pastoral Mladih · 5 Koraka za Dobru Ispovijed",
        "content": "5 KORAKA ZA DOBRU ISPOVIJED:\n1. Ispit savjesti · 2. Kajanje za grijehe · 3. Čvrsta odluka · 4. Ispovijed svećeniku · 5. Izvršenje pokore.\n\nISPIT SAVJESTI ZA MLADE:\n• Odnos s Bogom: Jesam li svakodnevno molio i pobožno sudjelovao na nedjeljnoj svetoj Misi?\n• Obitelj i Učenje: Jesam li poštovao roditelje i profesore te bio pošten i marljiv u učenju i ispitima?\n• Prijateljstvo i Bližnji: Jesam li čuvao ljubav, istinu i poštovanje u riječima i na društvenim mrežama?\n• Čistoća i Integritet: Jesam li čuvao pogled, misli i srce kao hram Duha Svetoga?\n\nČIN KAJANJA:\nMoj Bože, kajem se od svega srca za sve svoje grijehe jer sam uvrijedio Tebe, neizmjerno dobroga. Čvrsto odlučujem, uz pomoć Tvoje milosti, da više neću griješiti. Amen."
      },
      "ht": {
        "title": "Ti Gid Preparasyon pou Konfesyon (Egzamen Konsyans pou Jèn yo)",
        "subtitle": "Pastoral Edikatif · 5 Etap pou yon Bon Konfesyon",
        "content": "5 ETAP POU YON BON KONFESYON:\n1. Egzamen Konsyans · 2. Lapenn pou peche yo · 3. Fèm rezolisyon pou chanje · 4. Konfese peche yo bay pè a · 5. Akonpli penitans la.\n\nEGZAMEN KONSYANS POU JÈN YO:\n• Relasyon ak Bondye: Èske mwen lapriyè chak jou epi patisipe ak devosyon nan Lamès Dimanch?\n• Fanmi ak Etid: Èske mwen respekte paran mwen ak pwofesè mwen yo, epi mwen onèt nan etid ak egzamen mwen yo?\n• Zanmitay ak Pwochen: Èske mwen pratike charite, respè ak verite nan pawòl mwen ak sou rezo sosyal yo?\n• Pite ak Entegrite: Èske mwen pwoteje je mwen, lespri mwen ak kè mwen tankou tanp Sentespri a?\n\nAK KONTRISYON:\nBondye mwen, mwen gen gwo lapenn ak tout kè mwen poutèt tout peche mwen fè. Avèk sekou gras ou a, mwen pran rezolisyon pou mwen pa peche ankò. Amèn."
      }
    }
  }
];

export function getCatechismCategoryLabels(locale: string = 'es'): CatechismCategoryLabels {
  return CATECHISM_CATEGORY_LABELS[locale] || CATECHISM_CATEGORY_LABELS.en;
}

export function getCatechismPrayers(): CatechismPrayer[] {
  return CATECHISM_PRAYERS;
}

export function getYouthPastoralPrayers(): CatechismPrayer[] {
  return YOUTH_PASTORAL_PRAYERS;
}

export function getCatechismPrayer(id: string): CatechismPrayer | undefined {
  return CATECHISM_PRAYERS.find(p => p.id === id) || YOUTH_PASTORAL_PRAYERS.find(p => p.id === id);
}

export function getCatechismPrayerData(id: string, locale: string = 'es', useLatin: boolean = false): CatechismPrayerTranslation | undefined {
  const prayer = getCatechismPrayer(id);
  if (!prayer) return undefined;
  if (useLatin && prayer.translations.la) {
    return prayer.translations.la;
  }
  return prayer.translations[locale] || prayer.translations.en || prayer.translations.es || prayer.translations.la;
}
