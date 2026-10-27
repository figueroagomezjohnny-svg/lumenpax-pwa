export interface RosaryStepGuide {
  step: number;
  title: string;
  desc: string;
  prayers: string;
}

export interface RosaryGuideData {
  title: string;
  subtitle: string;
  close: string;
  steps: RosaryStepGuide[];
}

export const GUIDE_BUTTON_LABELS: Record<string, string> = {
  es: "Guía",
  en: "Guide",
  pt: "Guia",
  it: "Guida",
  fr: "Guide",
  pl: "Przewodnik",
  de: "Anleitung",
  tl: "Gabay",
};

export const ROSARY_ANATOMY_GUIDE: Record<string, RosaryGuideData> = {
  es: {
    title: "Anatomía del Santo Rosario",
    subtitle: "Guía paso a paso para aprender a orar y contemplar los Misterios de Cristo con María",
    close: "Entendido, comenzar a orar",
    steps: [
      {
        step: 1,
        title: "Inicio y Profesión de Fe",
        desc: "Sostén el Crucifijo con reverencia, santíguate con la Señal de la Cruz y proclama el Credo Apostólico. Reza 1 Padre Nuestro y 3 Avemarías pidiendo aumento de Fe, Esperanza y Caridad.",
        prayers: "Crucifijo + 1 Padre Nuestro + 3 Avemarías + Gloria"
      },
      {
        step: 2,
        title: "Anuncio del Misterio",
        desc: "Antes de cada decena se proclama el Misterio correspondiente al día (Gozosos, Luminosos, Dolorosos o Gloriosos) y su fruto espiritual, elevando la intención que llevas en el corazón.",
        prayers: "1 Misterio del Evangelio + Ofrecimiento"
      },
      {
        step: 3,
        title: "La Decena Contemplativa",
        desc: "En cada cuenta grande reza el Padre Nuestro; en las diez cuentas pequeñas, reza diez Avemarías meditando interiormente la escena evangélica. Concluye con el Gloria y la Jaculatoria de Fátima.",
        prayers: "1 Padre Nuestro + 10 Avemarías + Gloria + Jaculatoria"
      },
      {
        step: 4,
        title: "Corona y Salve Regina",
        desc: "Al concluir las 5 decenas (50 Avemarías), corona tu oración con la Salve Regina y las Letanías Lauretanas, confiando tu vida entera al amparo maternal de la Virgen.",
        prayers: "Salve Regina + Letanías + Señal de la Cruz"
      }
    ]
  },
  en: {
    title: "Anatomy of the Holy Rosary",
    subtitle: "Step-by-step guide to pray and contemplate the Mysteries of Christ with Mary",
    close: "Understood, begin praying",
    steps: [
      {
        step: 1,
        title: "Beginning & Profession of Faith",
        desc: "Hold the Crucifix reverently, make the Sign of the Cross and pray the Apostles' Creed. Pray 1 Our Father and 3 Hail Marys for the increase of Faith, Hope, and Charity.",
        prayers: "Crucifix + 1 Our Father + 3 Hail Marys + Glory Be"
      },
      {
        step: 2,
        title: "Announce the Mystery",
        desc: "Before each decade, announce the Mystery of the day (Joyful, Luminous, Sorrowful, or Glorious) and its spiritual fruit, placing your intentions before God.",
        prayers: "1 Gospel Mystery + Offering"
      },
      {
        step: 3,
        title: "The Contemplative Decade",
        desc: "On the large bead, pray 1 Our Father; on the ten small beads, pray 10 Hail Marys while meditating on the Gospel scene. Conclude with the Glory Be and the Fatima Prayer.",
        prayers: "1 Our Father + 10 Hail Marys + Glory Be + Fatima Prayer"
      },
      {
        step: 4,
        title: "Conclusion & Salve Regina",
        desc: "After completing all 5 decades (50 Hail Marys), crown the prayer with the Hail Holy Queen (Salve Regina) and Litany, entrusting yourself to Our Lady's protection.",
        prayers: "Hail Holy Queen + Litany + Sign of the Cross"
      }
    ]
  },
  pt: {
    title: "Anatomia do Santo Rosário",
    subtitle: "Guia passo a passo para aprender a rezar e contemplar os Mistérios de Cristo com Maria",
    close: "Compreendido, começar a rezar",
    steps: [
      {
        step: 1,
        title: "Início e Profissão de Fé",
        desc: "Segure o Crucifixo com reverência, faça o Sinal da Cruz e reze o Credo. Reze 1 Pai Nosso e 3 Ave-Marias pedindo o aumento da Fé, Esperança e Caridade.",
        prayers: "Crucifixo + 1 Pai Nosso + 3 Ave-Marias + Glória"
      },
      {
        step: 2,
        title: "Anúncio do Mistério",
        desc: "Antes de cada dezena, anuncia-se o Mistério do dia (Gozosos, Luminosos, Dolorosos ou Gloriosos) e o seu fruto espiritual, entregando as suas intenções.",
        prayers: "1 Mistério do Evangelho + Oferecimento"
      },
      {
        step: 3,
        title: "A Dezena Contemplativa",
        desc: "Na conta grande reza-se 1 Pai Nosso; nas dez contas pequenas, 10 Ave-Marias contemplando a passagem bíblica. Conclui-se com o Glória e a Jaculatória de Fátima.",
        prayers: "1 Pai Nosso + 10 Ave-Marias + Glória + Jaculatória"
      },
      {
        step: 4,
        title: "Conclusão e Salve Rainha",
        desc: "Ao terminar as 5 dezenas (50 Ave-Marias), encerra-se com a Salve Rainha e as Ladainhas, confiando a vida ao carinho maternal de Nossa Senhora.",
        prayers: "Salve Rainha + Ladainha + Sinal da Cruz"
      }
    ]
  },
  it: {
    title: "Anatomia del Santo Rosario",
    subtitle: "Guida passo dopo passo per pregare e contemplare i Misteri di Cristo con Maria",
    close: "Ho capito, inizia a pregare",
    steps: [
      {
        step: 1,
        title: "Inizio e Professione di Fede",
        desc: "Impugna il Crocifisso con riverenza, fa' il Segno della Croce e recita il Credo. Prega 1 Padre Nostro e 3 Ave Maria per chiedere l'accrescimento di Fede, Speranza e Carità.",
        prayers: "Crocifisso + 1 Padre Nostro + 3 Ave Maria + Gloria"
      },
      {
        step: 2,
        title: "Annuncio del Mistero",
        desc: "Prima di ogni decina viene annunciato il Mistero del giorno (Gaudiosi, Luminosi, Dolorosi o Gloriosi) e il suo frutto spirituale, affidando le intenzioni del cuore.",
        prayers: "1 Mistero Evangelico + Intenzione"
      },
      {
        step: 3,
        title: "La Decina Contemplativa",
        desc: "Sul grano grande prega il Padre Nostro; sui dieci grani piccoli, dieci Ave Maria meditando l'episodio evangelico. Concludi con il Gloria e la Giaculatoria di Fatima.",
        prayers: "1 Padre Nostro + 10 Ave Maria + Gloria + Giaculatoria"
      },
      {
        step: 4,
        title: "Conclusione e Salve Regina",
        desc: "Concluse le 5 decine (50 Ave Maria), corona la preghiera con la Salve Regina e le Litanie Lauretane, affidandoti alla protezione materna della Madonna.",
        prayers: "Salve Regina + Litanie + Segno della Croce"
      }
    ]
  },
  fr: {
    title: "Anatomie du Saint Rosaire",
    subtitle: "Guide pas à pas pour apprendre à prier et contempler les Mystères du Christ avec Marie",
    close: "Compris, commencer la prière",
    steps: [
      {
        step: 1,
        title: "Début et Profession de Foi",
        desc: "Tenez la Croix avec respect, faites le Signe de la Croix et récitez le Credo. Priez 1 Notre Père et 3 Je vous salue Marie pour demander la Foi, l'Espérance et la Charité.",
        prayers: "Crucifix + 1 Notre Père + 3 Je vous salue Marie + Gloire au Père"
      },
      {
        step: 2,
        title: "Annonce du Mystère",
        desc: "Avant chaque dizaine, annoncez le Mystère du jour (Joyeux, Lumineux, Douloureux ou Glorieux) et son fruit spirituel en offrant vos intentions.",
        prayers: "1 Mystère de l'Évangile + Offrande"
      },
      {
        step: 3,
        title: "La Dizaine Contemplative",
        desc: "Sur le gros grain, récitez le Notre Père ; sur les dix petits grains, dix Je vous salue Marie en méditant le passage biblique. Terminez par le Gloire au Père et la Prière de Fatima.",
        prayers: "1 Notre Père + 10 Je vous salue Marie + Gloire + Prière de Fatima"
      },
      {
        step: 4,
        title: "Clôture et Salve Regina",
        desc: "Après les 5 dizaines (50 Je vous salue Marie), concluez par le Salve Regina et les Litanies, vous confiant à la tendresse maternelle de la Vierge.",
        prayers: "Salve Regina + Litanies + Signe de la Croix"
      }
    ]
  },
  pl: {
    title: "Anatomia Różańca Świętego",
    subtitle: "Przewodnik krok po kroku, jak modlić się i rozważać Tajemnice Chrystusa z Maryją",
    close: "Rozumiem, rozpocznij modlitwę",
    steps: [
      {
        step: 1,
        title: "Początek i Wyznanie Wiary",
        desc: "Trzymając Krzyż z szacunkiem, uczyń Znak Krzyża i odmów Wierzę w Boga. Odmów 1 Ojcze nasz i 3 Zdrowaś Maryjo o pomnożenie Wiary, Nadziei i Miłości.",
        prayers: "Krzyżyk + 1 Ojcze nasz + 3 Zdrowaś Maryjo + Chwała Ojcu"
      },
      {
        step: 2,
        title: "Zapowiedź Tajemnicy",
        desc: "Przed każdą dziesiątką zapowiada się Tajemnicę dnia (Radosne, Światła, Bolesne lub Chwalebne) oraz jej owoc duchowy, powierzając intencje serca.",
        prayers: "1 Tajemnica Ewangelii + Intencja"
      },
      {
        step: 3,
        title: "Dziesiątka Kontemplacyjna",
        desc: "Na dużym paciorku odmów Ojcze nasz; na dziesięciu małych, dziesięć Zdrowaś Maryjo rozważając scenę biblijną. Zakończ Chwała Ojcu i Modlitwą Fatimską.",
        prayers: "1 Ojcze nasz + 10 Zdrowaś Maryjo + Chwała Ojcu + Modlitwa Fatimska"
      },
      {
        step: 4,
        title: "Zakończenie i Pod Twoją Obronę",
        desc: "Po 5 dziesiątkach (50 Zdrowaś Maryjo) zwieńcz modlitwę pieśnią Witaj Królowo (Salve Regina) oraz Litanią Loretańską, oddając się opiece Matki Bożej.",
        prayers: "Witaj Królowo + Litania Loretańska + Znak Krzyża"
      }
    ]
  },
  de: {
    title: "Anatomie des Heiligen Rosenkranzes",
    subtitle: "Schritt-für-Schritt-Anleitung zum Gebet und zur Betrachtung der Geheimnisse Christi mit Maria",
    close: "Verstanden, Gebet beginnen",
    steps: [
      {
        step: 1,
        title: "Eröffnung und Glaubensbekenntnis",
        desc: "Halte das Kreuz in Ehrfurcht, bezeichne dich mit dem Kreuzzeichen und bete das Apostolische Glaubensbekenntnis. Bete 1 Vaterunser und 3 Ave Maria um Glaube, Hoffnung und Liebe.",
        prayers: "Kruzifix + 1 Vaterunser + 3 Ave Maria + Ehre sei dem Vater"
      },
      {
        step: 2,
        title: "Geheimnis verkünden",
        desc: "Vor jedem Gesätz wird das Geheimnis des Tages (Freudenreich, Lichtreich, Schmerzhaft oder Glorreich) und seine geistliche Frucht genannt.",
        prayers: "1 Evangeliengeheimnis + Anliegen"
      },
      {
        step: 3,
        title: "Das betrachtende Gesätz",
        desc: "Bete auf der großen Perle 1 Vaterunser; auf den zehn kleinen Perlen zehn Ave Maria unter Betrachtung der Heilsgeschichte. Schließe mit dem Ehre sei dem Vater und dem Fatima-Gebet.",
        prayers: "1 Vaterunser + 10 Ave Maria + Ehre sei dem Vater + Fatima-Gebet"
      },
      {
        step: 4,
        title: "Abschluss und Salve Regina",
        desc: "Nach 5 Gesätzen (50 Ave Maria) kröne das Gebet mit dem Salve Regina und der Lauretanischen Litanei und vertraue dich dem Schutz Mariens an.",
        prayers: "Salve Regina + Litanei + Kreuzzeichen"
      }
    ]
  },
  tl: {
    title: "Anatomiya ng Santo Rosaryo",
    subtitle: "Hakbang-hakbang na gabay sa pagdarasal at pagninilay sa mga Misteryo ni Kristo kasama si Maria",
    close: "Naintindihan, simulan ang panalangin",
    steps: [
      {
        step: 1,
        title: "Pagsisimula at Pagpapahayag ng Pananampalataya",
        desc: "Hawakan ang Krusipijo nang may paggalang, mag-antanda ng Krus at dasalin ang Sumasampalataya. Magdasal ng 1 Ama Namin at 3 Aba Ginoong Maria para sa Pananampalataya, Pag-asa, at Pag-ibig.",
        prayers: "Krusipijo + 1 Ama Namin + 3 Aba Ginoong Maria + Luwalhati"
      },
      {
        step: 2,
        title: "Pagpapahayag ng Misteryo",
        desc: "Bago ang bawat dekada, ipinapahayag ang Misteryo ng araw (Tuwa, Liwanag, Hapis, o Luwalhati) at ang bunga nito, habang iniaalay ang iyong mga kahilingan.",
        prayers: "1 Misteryo ng Ebanghelyo + Pag-aalay"
      },
      {
        step: 3,
        title: "Ang Dekada ng Pagninilay",
        desc: "Sa malaking butil, dasalin ang Ama Namin; sa sampung maliliit na butil, sampung Aba Ginoong Maria habang nagninilay sa tagpo sa Bibliya. Magtapos sa Luwalhati at Panalangin ng Fatima.",
        prayers: "1 Ama Namin + 10 Aba Ginoong Maria + Luwalhati + Panalangin ng Fatima"
      },
      {
        step: 4,
        title: "Pangwakas at Aba Po Santa Mariang Reyna",
        desc: "Pagkatapos ng 5 dekada (50 Aba Ginoong Maria), tapusin ang panalangin sa Aba Po Santa Mariang Reyna at Litanya, na ipinagkakatiwala ang sarili sa mapagpalang kalinga ni Maria.",
        prayers: "Aba Po Santa Mariang Reyna + Litanya + Tanda ng Krus"
      }
    ]
  }
};

export const MYSTERY_MEDITATIONS: Record<string, Array<Record<string, string>>> = {
  joyful: [
    {
      es: "Lc 1, 38: «He aquí la esclava del Señor; hágase en mí según tu palabra». María acoge en silencio y humildad la voluntad del Padre.",
      en: "Lk 1:38: «Behold the handmaid of the Lord; be it done to me according to your word». Mary accepts God's holy will in silent humility.",
      pt: "Lc 1, 38: «Eis a serva do Senhor; faça-se em mim segundo a tua palavra». Maria acolhe em silêncio a vontade de Deus.",
      it: "Lc 1, 38: «Ecco la serva del Signore: avvenga per me secondo la tua parola». Maria accoglie con umiltà il disegno del Padre.",
      fr: "Lc 1, 38 : «Voici la servante du Seigneur ; qu'il me soit fait selon ta parole». Marie s'abandonne avec foi à la volonté du Père.",
      pl: "Łk 1, 38: «Oto ja służebnica Pańska, niech mi się stanie według słowa twego». Maryja przyjmuje wolę Bożą w pokorze.",
      de: "Lk 1, 38: «Siehe, ich bin die Magd des Herrn; mir geschehe nach deinem Wort». Maria nimmt Gottes Willen in Demut an.",
      tl: "Lc 1:38: «Narito ang alipin ng Panginoon; mangyari nawa sa akin ayon sa iyong salita». Buong kababaang-loob na tinanggap ni Maria ang kalooban ng Ama."
    },
    {
      es: "Lc 1, 41: «Al oír Isabel el saludo de María, la criatura saltó en su vientre». La caridad fraterna sale con prontitud al encuentro del prójimo.",
      en: "Lk 1:41: «When Elizabeth heard Mary's greeting, the infant leaped in her womb». Love hastens promptly to serve those in need.",
      pt: "Lc 1, 41: «Quando Isabel ouviu a saudação de Maria, a criança saltou no seu ventre». A caridade vai com presteza ao encontro do irmão.",
      it: "Lc 1, 41: «Appena Elisabetta ebbe udito il saluto di Maria, il bambino sussultò nel suo grembo». La carità si fa servizio sollecito.",
      fr: "Lc 1, 41 : «Dès qu'Élisabeth entendit la salutation de Marie, l'enfant tressaillit en elle». La charité fraternelle court servir le prochain.",
      pl: "Łk 1, 41: «Gdy Elżbieta usłyszała pozdrowienie Maryi, poruszyło się dzieciątko w jej łonie». Miłość spieszy z pomocą bliźniemu.",
      de: "Lk 1, 41: «Als Elisabet den Gruß Marias hörte, hüpfte das Kind in ihrem Leib». Wahre Nächstenliebe eilt herbei, um zu dienen.",
      tl: "Lc 1:41: «Nang marinig ni Elisabet ang bati ni Maria, lumundag ang sanggol sa kanyang sinapupunan». Ang pag-ibig sa kapwa ay nagmamadaling maglingkod."
    },
    {
      es: "Lc 2, 7: «Lo envolvió en pañales y lo acostó en un pesebre». Dios se despoja de su gloria terrenal para nacer en la pobreza de nuestro corazón.",
      en: "Lk 2:7: «She wrapped him in swaddling clothes and laid him in a manger». God enters poverty so that we might become rich in grace.",
      pt: "Lc 2, 7: «Envolveu-o em panos e deitou-o numa manjedoura». Deus se faz pobre para nascer no íntimo de nossa alma.",
      it: "Lc 2, 7: «Lo avvolse in fasce e lo pose in una mangiatoia». Dio sceglie la povertà per donarci la vera ricchezza.",
      fr: "Lc 2, 7 : «Elle l'emmaillota et le coucha dans une crèche». Dieu se fait humble et pauvre pour combler nos cœurs.",
      pl: "Łk 2, 7: «Owinęła Go w pieluszki i położyła w żłobie». Bóg staje się ubogi, aby nas ubogacić swą łaską.",
      de: "Lk 2, 7: «Sie wickelte ihn in Windeln und legte ihn in eine Krippe». Gott wird arm, um unsere Herzen mit Seiner Gnade zu erfüllen.",
      tl: "Lc 2:7: «Binalot niya ito ng lampin at inihiga sa sabsaban». Naging dukha ang Diyos upang tayo ay mapuspos ng Kanyang biyaya."
    },
    {
      es: "Lc 2, 22: «Llevaron a Jesús a Jerusalén para presentarlo al Señor». Consagración, obediencia filial y pureza de vida ofrecida al Padre.",
      en: "Lk 2:22: «They brought Jesus up to Jerusalem to present him to the Lord». Total surrender, filial obedience, and purity of heart.",
      pt: "Lc 2, 22: «Levaram Jesus a Jerusalém para apresentá-lo ao Senhor». Consagração total e obediência filial a Deus.",
      it: "Lc 2, 22: «Portarono il bambino a Gerusalemme per presentarlo al Signore». Offerta e consacrazione di sé nell'obbedienza.",
      fr: "Lc 2, 22 : «Ils amenèrent Jésus à Jérusalem pour le présenter au Seigneur». Offrande totale et fidélité à la volonté divine.",
      pl: "Łk 2, 22: «Przynieśli Dzieciątko do Jerozolimy, aby Je przedstawić Panu». Ofiarowanie i posłuszeństwo woli Bożej.",
      de: "Lk 2, 22: «Sie brachten Jesus nach Jerusalem hinauf, um ihn dem Herrn darzustellen». Weihe des Lebens und kindlicher Gehorsam.",
      tl: "Lc 2:22: «Dinala nila si Jesus sa Jerusalem upang iharap sa Panginoon». Buong pusong pag-aalay, pagsunod, at kadalisayan ng buhay."
    },
    {
      es: "Lc 2, 49: «¿No sabíais que debo ocuparme de las cosas de mi Padre?». Buscar la comunión con Cristo por encima de cualquier afán temporal.",
      en: "Lk 2:49: «Did you not know that I must be in my Father's house?». Seeking Christ above all worldly cares and finding joy in Him.",
      pt: "Lc 2, 49: «Não sabíeis que me cumpre estar na casa de meu Pai?». Buscar a Cristo acima de qualquer preocupação deste mundo.",
      it: "Lc 2, 49: «Non sapevate che io devo occuparmi delle cose del Padre mio?». Cercare sempre la presenza del Signore con gioia.",
      fr: "Lc 2, 49 : «Ne saviez-vous pas qu'il me faut être aux affaires de mon Père ?». Chercher Jésus par-dessus tout souci éphémère.",
      pl: "Łk 2, 49: «Czy nie wiedzieliście, że powinienem być w tym, co należy do mego Ojca?». Szukanie Chrystusa ponad wszystko inne.",
      de: "Lk 2, 49: «Wusstet ihr nicht, dass ich in dem sein muss, was meinem Vater gehört?». Christus über alle weltlichen Sorgen hinaus suchen.",
      tl: "Lc 2:49: «Hindi ba ninyo nalalaman na dapat akong nasa bahay ng aking Ama?». Paghahanap kay Kristo nang higit sa anumang alalahanin sa mundo."
    }
  ],
  sorrowful: [
    {
      es: "Lc 22, 42: «Padre, si quieres, aparta de mí este cáliz; pero no se haga mi voluntad, sino la tuya». Contrición sincera y abandono en la prueba.",
      en: "Lk 22:42: «Father, if you are willing, remove this chalice; yet not my will, but yours be done». Heartfelt sorrow and trust in times of trial.",
      pt: "Lc 22, 42: «Pai, se queres, afasta de mim este cálice; contudo, não se faça a minha vontade, mas a tua». Contrição e entrega confiante.",
      it: "Lc 22, 42: «Padre, se vuoi, allontana da me questo calice! Tuttavia non sia fatta la mia, ma la tua volontà». Contrizione e abbandono filiale.",
      fr: "Lc 22, 42 : «Père, si tu le veux, éloigne de moi cette coupe ; cependant, que ma volonté ne se fasse pas, mais la tienne». Contrition et confiance.",
      pl: "Łk 22, 42: «Ojcze, jeśli chcesz, zabierz ode Mnie ten kielich! Wszakże nie moja wola, lecz Twoja niech się stanie!». Żal za grzechy i ufność.",
      de: "Lk 22, 42: «Vater, wenn du willst, nimm diesen Kelch von mir! Aber nicht mein, sondern dein Wille geschehe». Reue und vertrauensvolle Hingabe.",
      tl: "Lc 22:42: «Ama, kung nais mo, ilayo mo sa akin ang kopang ito; gayunman, huwag ang kalooban ko, kundi ang iyo ang masunod». Taos-pusong pagsisisi."
    },
    {
      es: "Jn 19, 1: «Pilato tomó entonces a Jesús y mandó azotarlo». Mortificación interior, pureza y fortaleza ante los dolores del cuerpo.",
      en: "Jn 19:1: «Then Pilate took Jesus and had him scourged». Spiritual mortification, purity, and patient endurance in physical suffering.",
      pt: "Jo 19, 1: «Pilatos mandou flagelar a Jesus». Mortificação interior, pureza e paciência no sofrimento físico.",
      it: "Gv 19, 1: «Pilato fece prendere Gesù e lo fece flagellare». Mortificazione, purezza e fortezza nelle sofferenze.",
      fr: "Jn 19, 1 : «Alors Pilate fit saisir Jésus pour le faire flageller». Pureté, pénitence et patience dans la souffrance.",
      pl: "J 19, 1: «Wówczas Piłat wziął Jezusa i kazał Go ubiczować». Czystość, opanowanie zmysłów i męstwo w cierpieniu.",
      de: "Joh 19, 1: «Daraufhin ließ Pilatus Jesus geißeln». Reinheit des Herzens und Geduld in körperlichen Leiden.",
      tl: "Jn 19:1: «Kinuha ni Pilato si Jesus at ipinagapos upang hagupitin». Kadalisayan, pagtitimpi, at katatagan sa pagtitiis."
    },
    {
      es: "Mt 27, 29: «Trenzaron una corona de espinas y se la pusieron en la cabeza». Humildad de pensamiento frente a las burlas y el orgullo humano.",
      en: "Mt 27:29: «Platting a crown of thorns, they put it upon his head». Moral courage and humility against pride and ridicule.",
      pt: "Mt 27, 29: «Teceram uma coroa de espinhos e puseram-lha na cabeça». Humildade de pensamentos diante do orgulho mundano.",
      it: "Mt 27, 29: «Intrecciata una corona di spine, gliela posero sul capo». Umiltà e coraggio morale contro la superbia.",
      fr: "Mt 27, 29 : «Tressant une couronne d'épines, ils la posèrent sur sa tête». Humilité de l'esprit et victoire sur l'orgueil.",
      pl: "Mt 27, 29: «Uplótłszy wieniec z ciernia włożyli Mu na głowę». Pokora umysłu i odwaga moralna wobec ludzkiej pychy.",
      de: "Mt 27, 29: «Sie flochten eine Krone aus Dornen und setzten sie ihm auf das Haupt». Demut des Geistes gegenüber weltlichem Spott.",
      tl: "Mt 27:29: «Kumuha sila ng mga tinik, ginawang korona, at ipinutong sa kanyang ulo». Pagpapakumbaba ng isip laban sa kapalaluan."
    },
    {
      es: "Jn 19, 17: «Cargando con su cruz, salió hacia el Calvario». Paciencia cotidiana para abrazar nuestras fatigas y sufrimientos con Cristo.",
      en: "Jn 19:17: «Bearing his own cross, he went forth to Calvary». Patient endurance in embracing our daily crosses united to Jesus.",
      pt: "Jo 19, 17: «Carregando a sua cruz, saiu para o Calvário». Paciência cotidiana para abraçar as nossas cruzes com Cristo.",
      it: "Gv 19, 17: «Portando la croce, si avviò verso il Calvario». Pazienza quotidiana nell'abbracciare la croce insieme a Gesù.",
      fr: "Jn 19, 17 : «Portant lui-même sa croix, il sortit vers le Calvaire». Patience pour porter nos épreuves de chaque jour avec le Christ.",
      pl: "J 19, 17: «A On sam dźwigając krzyż wyszedł na miejsce zwane Golgotą». Cierpliwe niesienie codziennych trudów z Jezusem.",
      de: "Joh 19, 17: «Er trug sein Kreuz und ging hinaus nach Golgota». Geduldiges Tragen der alltäglichen Kreuze in Gemeinschaft mit Christus.",
      tl: "Jn 19:17: «Pinasan niya ang kanyang krus patungo sa Kalbaryo». Matiyagang pagyakap sa ating pang-araw-araw na krus kasama si Kristo."
    },
    {
      es: "Lc 23, 46: «Padre, en tus manos encomiendo mi espíritu». Amor sacrificial extremo, perdón a los enemigos y perseverancia final.",
      en: "Lk 23:46: «Father, into your hands I commend my spirit». Supreme sacrificial love, forgiveness of enemies, and final perseverance.",
      pt: "Lc 23, 46: «Pai, nas tuas mãos entrego o meu espírito». Perdão aos inimigos, amor até o extremo e perseverança final.",
      it: "Lc 23, 46: «Padre, nelle tue mani consegno il mio spirito». Amore sacrificale supremo, perdono fraterno e perseveranza finale.",
      fr: "Lc 23, 46 : «Père, entre tes mains je remets mon esprit». Amour jusqu'à l'extrême, pardon des ennemis et persévérance finale.",
      pl: "Łk 23, 46: «Ojcze, w Twoje ręce powierzam ducha mojego». Przebaczenie winowajcom, miłość ofiarna i wytrwanie do końca.",
      de: "Lk 23, 46: «Vater, in deine Hände lege ich meinen Geist». Höchste opferbereite Liebe, Vergebung und beharrliche Treue.",
      tl: "Lc 23:46: «Ama, sa iyong mga kamay ay ipinagkakatiwala ko ang aking espiritu». Wagas na pag-ibig, pagpapatawad, at pananatili hanggang wakas."
    }
  ],
  glorious: [
    {
      es: "Mt 28, 6: «No está aquí, pues ha resucitado, como había dicho». Firmeza en la Fe y gozo en la victoria definitiva de la Vida sobre la muerte.",
      en: "Mt 28:6: «He is not here; for he has risen, as he said». Firm faith and joyful certitude in Life's triumph over death.",
      pt: "Mt 28, 6: «Não está aqui, porque ressuscitou, como disse». Fé viva e alegria na vitória da Vida sobre a morte.",
      it: "Mt 28, 6: «Non è qui. È risorto, infatti, come aveva detto». Fede salda e gioia nella vittoria della Vita sulla morte.",
      fr: "Mt 28, 6 : «Il n'est pas ici ; car il est ressuscité, comme il l'avait dit». Foi inébranlable en la victoire éternelle de la Vie.",
      pl: "Mt 28, 6: «Nie ma Go tutaj; zmartwychwstał, jak powiedział». Niezłomna wiara i radość ze zwycięstwa Życia nad śmiercią.",
      de: "Mt 28, 6: «Er ist nicht hier; denn er ist auferstanden, wie er gesagt hat». Fester Glaube und Osterfreude über den Sieg des Lebens.",
      tl: "Mt 28:6: «Wala siya rito, sapagkat siya ay muling nabuhay ayon sa kanyang sinabi». Matibay na pananampalataya sa tagumpay ng Buhay laban sa kamatayan."
    },
    {
      es: "Mc 16, 19: «Fue elevado al cielo y se sentó a la diestra de Dios». Esperanza anclada en nuestra patria celestial prometida.",
      en: "Mk 16:19: «He was taken up into heaven and sat down at the right hand of God». Hope firmly anchored in our eternal heavenly home.",
      pt: "Mc 16, 19: «Foi elevado ao céu e sentou-se à direita de Deus». Esperança viva na pátria celeste que nos está preparada.",
      it: "Mc 16, 19: «Fu elevato in cielo e sedette alla destra di Dio». Speranza salda ancorata alla meta del Cielo.",
      fr: "Mc 16, 19 : «Il fut enlevé au ciel et s'assit à la droite de Dieu». Espérance ardente en notre patrie céleste.",
      pl: "Mk 16, 19: «Został wzięty do nieba i zasiadł po prawicy Boga». Żywa nadzieja nieba i życia wiecznego.",
      de: "Mk 16, 19: «Er wurde in den Himmel aufgenommen und setzte sich zur Rechten Gottes». Feste Hoffnung auf die ewige Heimat.",
      tl: "Mc 16:19: «Dinala siya sa langit at naupo sa kanan ng Diyos». Matatag na pag-asa sa ating makalangit na tahanan."
    },
    {
      es: "Hch 2, 4: «Se llenaron todos de Espíritu Santo». Fuego de la caridad divina, celo apostólico y docilidad a la gracia.",
      en: "Acts 2:4: «They were all filled with the Holy Spirit». Fire of divine love, apostolic courage, and docility to grace.",
      pt: "At 2, 4: «Todos ficaram cheios do Espírito Santo». Fogo do amor divino, ardor missionário e docilidade à graça.",
      it: "At 2, 4: «Tutti furono colmati di Spirito Santo». Fuoco d'amore, zelo apostolico e docilità allo Spirito Santo.",
      fr: "Ac 2, 4 : «Tous furent remplis d'Esprit Saint». Amour embrasé de Dieu, zèle apostolique et docilité à la grâce.",
      pl: "Dz 2, 4: «I wszyscy zostali napełnieni Duchem Świętym». Ogień Bożej miłości, zapał apostolski i uległość łasce.",
      de: "Apg 2, 4: «Alle wurden mit dem Heiligen Geist erfüllt». Feuer der göttlichen Liebe und mutiges Zeugnis im Alltag.",
      tl: "Gawa 2:4: «Silang lahat ay napuspos ng Espiritu Santo». Apoy ng banal na pag-ibig, katapangan sa pagsaksi, at pagtalima sa biyaya."
    },
    {
      es: "Ap 12, 1: «Una mujer vestida del sol, con la luna bajo sus pies». Deseo de santidad y gracia de una santa y confiada muerte.",
      en: "Rev 12:1: «A woman clothed with the sun, with the moon under her feet». Longing for holiness and the grace of a holy, peaceful death.",
      pt: "Ap 12, 1: «Uma mulher vestida de sol, tendo a lua debaixo dos pés». Desejo de santidade e a graça de uma santa morte.",
      it: "Ap 12, 1: «Una donna vestita di sole, con la luna sotto i suoi piedi». Desiderio del Cielo e grazia di una santa morte.",
      fr: "Ap 12, 1 : «Une femme vêtue de soleil, la lune sous les pieds». Désir de sainteté et grâce d'une sainte et douce mort.",
      pl: "Ap 12, 1: «Niewiasta obleczona w słońce i księżyc pod jej stopami». Pragnienie świętości i łaska szczęśliwej śmierci.",
      de: "Offb 12, 1: «Eine Frau, mit der Sonne bekleidet; der Mond war unter ihren Füßen». Sehnsucht nach Heiligkeit und Gnade eines seligen Sterbens.",
      tl: "Pah 12:1: «Isang babaing nadaramtan ng araw, at ang buwan ay nasa ilalim ng kanyang mga paa». Pagnanais sa kabanalan at mapayapang kamatayan."
    },
    {
      es: "Sal 45, 10: «De pie a tu derecha está la reina». Confianza filial inquebrantable en la intercesión de María como Madre de la Iglesia.",
      en: "Ps 45:9: «At your right hand stands the queen». Unshakable trust in Mary's loving maternal intercession for all her children.",
      pt: "Sl 45, 10: «À tua direita está a rainha». Confiança filial na intercessão de Maria como Mãe e Rainha da Igreja.",
      it: "Sal 45, 10: «Alla tua destra sta la regina». Confidenza filiale nella materna intercessione di Maria.",
      fr: "Ps 45, 10 : «À ta droite se tient la reine». Confiance filiale en l'intercession maternelle de Marie.",
      pl: "Ps 45, 10: «Po twojej prawicy królowa». Niezłomna ufność w orędownictwo Maryi, Matki Kościoła.",
      de: "Ps 45, 10: «Zu deiner Rechten steht die Königin». Kindliches Vertrauen auf die Fürsprache Mariens, der Mutter der Kirche.",
      tl: "Awit 45:9: «Nasa iyong kanang kamay ang reyna». Matibay na pagtitiwala sa maka-inang panalangin ni Maria para sa atin."
    }
  ],
  luminous: [
    {
      es: "Mt 3, 17: «Este es mi Hijo amado, en quien me complazco». Fidelidad a la gracia bautismal y apertura dócil al Espíritu Santo.",
      en: "Mt 3:17: «This is my beloved Son, with whom I am well pleased». Faithfulness to our baptismal promises and openness to the Holy Spirit.",
      pt: "Mt 3, 17: «Este é o meu Filho muito amado». Fidelidade às promessas do Batismo e docilidade ao Espírito Santo.",
      it: "Mt 3, 17: «Questi è il Figlio mio, l'amato». Fedeltà alle promesse battesimali e docilità allo Spirito Santo.",
      fr: "Mt 3, 17 : «Celui-ci est mon Fils bien-aimé». Fidélité aux promesses baptismales et ouverture à l'Esprit Saint.",
      pl: "Mt 3, 17: «Ten jest mój Syn umiłowany». Wierność przyrzeczeniom chrztu świętego i otwartość na Ducha Świętego.",
      de: "Mt 3, 17: «Dieser ist mein geliebter Sohn, an dem ich Gefallen gefunden habe». Treue zum Taufversprechen und Offenheit für den Heiligen Geist.",
      tl: "Mt 3:17: «Ito ang minamahal kong Anak, na lubos kong kinalulugdan». Katapatan sa ating pangakong binyag at pagiging bukas sa Espiritu Santo."
    },
    {
      es: "Jn 2, 5: «Haced lo que él os diga». Ir a Jesús por medio de María con confianza y obediencia incondicional.",
      en: "Jn 2:5: «Do whatever he tells you». Going to Jesus through Mary with trusting, unconditional obedience.",
      pt: "Jo 2, 5: «Fazei tudo o que ele vos disser». Ir a Jesus por Maria com confiança e obediência fiel.",
      it: "Gv 2, 5: «Qualsiasi cosa vi dica, fatela». Andare a Gesù attraverso Maria con confidenza e obbedienza.",
      fr: "Jn 2, 5 : «Faites tout ce qu'il vous dira». Aller à Jésus par Marie avec une obéissance confiante.",
      pl: "J 2, 5: «Zróbcie wszystko, cokolwiek wam powie». Pójście do Jezusa przez Maryję z ufnością i posłuszeństwem.",
      de: "Joh 2, 5: «Was er euch sagt, das tut!». Zu Jesus durch Maria mit kindlichem Vertrauen und Gehorsam.",
      tl: "Jn 2:5: «Gawin ninyo ang anumang sabihin niya sa inyo». Lumapit kay Jesus sa pamamagitan ni Maria nang may buong pagsunod."
    },
    {
      es: "Mc 1, 15: «El Reino de Dios está cerca; convertíos y creed en el Evangelio». Deseo sincero de conversión continua del corazón.",
      en: "Mk 1:15: «The Kingdom of God is at hand; repent and believe the Gospel». Sincere desire for daily interior conversion.",
      pt: "Mc 1, 15: «O Reino de Deus está próximo; convertei-vos e crede no Evangelho». Desejo sincero de conversão contínua do coração.",
      it: "Mc 1, 15: «Il regno di Dio è vicino; convertitevi e credete nel Vangelo». Desiderio sincero di conversione del cuore.",
      fr: "Mc 1, 15 : «Le règne de Dieu est tout proche : convertissez-vous et croyez à l'Évangile». Appel vibrant à la conversion intérieure.",
      pl: "Mk 1, 15: «Bliskie jest królestwo Boże. Nawracajcie się i wierzcie w Ewangelię!». Szczere pragnienie codziennego nawrócenia.",
      de: "Mk 1, 15: «Das Reich Gottes ist nahe. Kehrt um und glaubt an das Evangelium!». Herzensumkehr und Vertrauen auf das Wort Gottes.",
      tl: "Mc 1:15: «Malapit na ang kaharian ng Diyos; magsisi kayo at maniwala sa Ebanghelyo». Taos-pusong pagnanais ng patuloy na pagbabalik-loob."
    },
    {
      es: "Mt 17, 2: «Su rostro resplandeció como el sol y sus vestiduras se volvieron blancas como la luz». Anhelo profundo de santidad y contemplación.",
      en: "Mt 17:2: «His face shone like the sun, and his garments became white as light». Deep yearning for holiness and contemplative prayer.",
      pt: "Mt 17, 2: «O seu rosto resplandeceu como o sol e as suas vestes tornaram-se brancas como a luz». Desejo ardente de santidade.",
      it: "Mt 17, 2: «Il suo volto brillò come il sole e le sue vesti divennero candide come la luce». Desiderio profondo di santità e preghiera.",
      fr: "Mt 17, 2 : «Son visage resplendit comme le soleil, et ses vêtements devinrent blancs comme la lumière». Désir profond de sainteté.",
      pl: "Mt 17, 2: «Twarz Jego zajaśniała jak słońce, odzienie zaś stało się białe jak światło». Głębokie pragnienie świętości i kontemplacji.",
      de: "Mt 17, 2: «Sein Gesicht leuchtete wie die Sonne und seine Kleider wurden weiß wie das Licht». Sehnsucht nach Heiligkeit und Gebet.",
      tl: "Mt 17:2: «Nagliwanag ang kanyang mukha tulad ng araw, at naging kasingputi ng liwanag ang kanyang kasuotan». Malalim na pagnanais sa kabanalan."
    },
    {
      es: "Lc 22, 19: «Esto es mi cuerpo, que por vosotros es dado; haced esto en memoria mía». Adoración reverente y gratitud por la Sagrada Eucaristía.",
      en: "Lk 22:19: «This is my body, which is given for you; do this in remembrance of me». Reverent adoration and gratitude for the Holy Eucharist.",
      pt: "Lc 22, 19: «Isto é o meu corpo entregue por vós; fazei isto em memória de mim». Adoração reverente da Sagrada Eucaristia.",
      it: "Lc 22, 19: «Questo è il mio corpo, che è dato per voi; fate questo in memoria di me». Adorazione riconoscente della Santissima Eucaristia.",
      fr: "Lc 22, 19 : «Ceci est mon corps, donné pour vous ; faites cela en mémoire de moi». Adoration fervente de la Sainte Eucharistie.",
      pl: "Łk 22, 19: «To jest Ciało moje, które za was będzie wydane; to czyńcie na moją pamiątkę!». Pełna czci adoracja Najświętszego Sakramentu.",
      de: "Lk 22, 19: «Das ist mein Leib, der für euch hingegeben wird; tut dies zu meinem Gedächtnis!». Ehrfürchtige Anbetung des heiligsten Sakraments.",
      tl: "Lc 22:19: «Ito ang aking katawan na ibinibigay para sa inyo; gawin ninyo ito bilang pag-alaala sa akin». Magalang na pagsamba sa Banal na Eukaristiya."
    }
  ]
};

export function getRosaryGuide(locale: string = "es"): RosaryGuideData {
  return ROSARY_ANATOMY_GUIDE[locale] || ROSARY_ANATOMY_GUIDE.es;
}

export function getMysteryMeditation(mysteryType: string, decadeIndex: number, locale: string = "es"): string | null {
  const list = MYSTERY_MEDITATIONS[mysteryType];
  if (!list || !list[decadeIndex]) return null;
  const med = list[decadeIndex];
  return med[locale] || med.es || null;
}
