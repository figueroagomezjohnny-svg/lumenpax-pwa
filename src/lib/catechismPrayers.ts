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

export const CATECHISM_PRAYERS: CatechismPrayer[] = [
  {
    id: "signum_crucis",
    canonical_name: "Señal de la Cruz",
    latin_name: "Signum Crucis",
    suggestedMoment: "anytime",
    order: 1,
    translations: {
      la: {
        title: "Signum Crucis",
        subtitle: "Invocatio Trinitaria",
        content: "Per signum Sanctae Crucis de inimicis nostris libera nos, Deus noster.\n\nIn nomine Patris, et Filii, et Spiritus Sancti. Amen."
      },
      es: {
        title: "Señal de la Cruz",
        subtitle: "Invocación Trinitaria",
        content: "Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor Dios nuestro.\n\nEn el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén."
      },
      en: {
        title: "Sign of the Cross",
        subtitle: "Trinitarian Invocation",
        content: "By the sign of the Holy Cross, deliver us from our enemies, O Lord our God.\n\nIn the name of the Father, and of the Son, and of the Holy Spirit. Amen."
      },
      pt: {
        title: "Sinal da Cruz",
        subtitle: "Invocação Trinitária",
        content: "Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.\n\nEm nome do Pai, e do Filho, e do Espírito Santo. Amém."
      },
      it: {
        title: "Segno della Croce",
        subtitle: "Invocazione Trinitaria",
        content: "Per il segno della Santa Croce liberaci dai nostri nemici, Signore nostro Dio.\n\nNel nome del Padre, del Figlio e dello Spirito Santo. Amen."
      },
      fr: {
        title: "Signe de la Croix",
        subtitle: "Invocation Trinitaire",
        content: "Par le signe de la Sainte Croix, délivre-nous de nos ennemis, notre Dieu.\n\nAu nom du Père, et du Fils, et du Saint-Esprit. Amen."
      },
      pl: {
        title: "Znak Krzyża",
        subtitle: "Wezwanie Trynitarne",
        content: "Przez znak Krzyża Świętego, od nieprzyjaciół naszych wybaw nas, Boże nasz.\n\nW imię Ojca i Syna, i Ducha Świętego. Amen."
      }
    }
  },
  {
    id: "pater_noster",
    canonical_name: "Padre Nuestro",
    latin_name: "Pater Noster",
    suggestedMoment: "anytime",
    order: 2,
    translations: {
      la: {
        title: "Pater Noster",
        subtitle: "Oratio Dominica",
        content: "Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum cotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen."
      },
      es: {
        title: "Padre Nuestro",
        subtitle: "La Oración del Señor",
        content: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén."
      },
      en: {
        title: "The Lord's Prayer (Our Father)",
        subtitle: "The Lord's Prayer",
        content: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."
      },
      pt: {
        title: "Pai Nosso",
        subtitle: "A Oração do Senhor",
        content: "Pai Nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém."
      },
      it: {
        title: "Padre Nostro",
        subtitle: "La Preghiera del Signore",
        content: "Padre nostro che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen."
      },
      fr: {
        title: "Notre Père",
        subtitle: "La Prière du Seigneur",
        content: "Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd'hui notre pain de ce jour, pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés, et ne nous laisse pas entrer en tentation, mais délivre-nous du mal. Amen."
      },
      pl: {
        title: "Ojcze Nasz",
        subtitle: "Modlitwa Pańska",
        content: "Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja jako w niebie, tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen."
      }
    }
  },
  {
    id: "ave_maria",
    canonical_name: "Ave María",
    latin_name: "Ave Maria",
    suggestedMoment: "anytime",
    order: 3,
    translations: {
      la: {
        title: "Ave Maria",
        subtitle: "Salutatio Angelica",
        content: "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen."
      },
      es: {
        title: "Ave María",
        subtitle: "Salutación Angélica",
        content: "Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén."
      },
      en: {
        title: "Hail Mary",
        subtitle: "Angelic Salutation",
        content: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."
      },
      pt: {
        title: "Ave Maria",
        subtitle: "Saudação Angélica",
        content: "Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém."
      },
      it: {
        title: "Ave Maria",
        subtitle: "Saluto Angelico",
        content: "Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen."
      },
      fr: {
        title: "Je vous salue Marie",
        subtitle: "Salutation Angélique",
        content: "Je vous salue Marie, comblée de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen."
      },
      pl: {
        title: "Zdrowaś Maryjo",
        subtitle: "Pozdrowienie Anielskie",
        content: "Zdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi teraz i w godzinę śmierci naszej. Amen."
      }
    }
  },
  {
    id: "gloria_patri",
    canonical_name: "Gloria al Padre",
    latin_name: "Gloria Patri",
    suggestedMoment: "anytime",
    order: 4,
    translations: {
      la: {
        title: "Gloria Patri",
        subtitle: "Doxologia Minor",
        content: "Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen."
      },
      es: {
        title: "Gloria al Padre",
        subtitle: "Doxología Menor",
        content: "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."
      },
      en: {
        title: "Glory Be",
        subtitle: "Minor Doxology",
        content: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen."
      },
      pt: {
        title: "Glória ao Pai",
        subtitle: "Doxologia Menor",
        content: "Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém."
      },
      it: {
        title: "Gloria al Padre",
        subtitle: "Dossologia Minore",
        content: "Gloria al Padre e al Figlio e allo Spirito Santo. Come era nel principio, ora e sempre, nei secoli dei secoli. Amen."
      },
      fr: {
        title: "Gloire au Père",
        subtitle: "Doxologie Mineure",
        content: "Gloire au Père, et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, pour les siècles des siècles. Amen."
      },
      pl: {
        title: "Chwała Ojcu",
        subtitle: "Doksologia Mniejsza",
        content: "Chwała Ojcu i Synowi, i Duchowi Świętemu. Jak była na początku, teraz i zawsze, i na wieki wieków. Amen."
      }
    }
  },
  {
    id: "credo",
    canonical_name: "Credo de los Apóstoles",
    latin_name: "Symbolum Apostolorum",
    suggestedMoment: "morning",
    order: 5,
    translations: {
      la: {
        title: "Symbolum Apostolorum",
        subtitle: "Professio Fidei",
        content: "Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum: qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen."
      },
      es: {
        title: "Credo de los Apóstoles",
        subtitle: "Profesión de Fe Católica",
        content: "Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.\n\nCreo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén."
      },
      en: {
        title: "Apostles' Creed",
        subtitle: "Profession of Faith",
        content: "I believe in God, the Father almighty, Creator of heaven and earth. And in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead.\n\nI believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen."
      },
      pt: {
        title: "Credo dos Apóstolos",
        subtitle: "Profissão de Fé",
        content: "Creio em Deus Pai todo-poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.\n\nCreio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém."
      },
      it: {
        title: "Simbolo degli Apostoli",
        subtitle: "Professione di Fede",
        content: "Io credo in Dio, Padre onnipotente, Creatore del cielo e della terra. E in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno risuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente: di là verrà a giudicare i vivi e i morti.\n\nCredo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen."
      },
      fr: {
        title: "Symbole des Apôtres",
        subtitle: "Profession de Foi",
        content: "Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d'où il viendra juger les vivants et les morts.\n\nJe crois en l'Esprit Saint, à la sainte Église catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen."
      },
      pl: {
        title: "Skład Apostolski (Wierzę w Boga)",
        subtitle: "Wyznanie Wiary",
        content: "Wierzę w Boga, Ojca wszechmogącego, Stworzyciela nieba i ziemi. I w Jezusa Chrystusa, Syna Jego jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion, zstąpił do piekieł, trzeciego dnia zmartwychwstał, wstąpił na niebiosa, siedzi po prawicy Boga, Ojca wszechmogącego, stamtąd przyjdzie sądzić żywych i umarłych.\n\nWierzę w Ducha Świętego, święty Kościół powszechny, świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen."
      }
    }
  },
  {
    id: "salve_regina",
    canonical_name: "La Salve (Salve Regina)",
    latin_name: "Salve Regina",
    suggestedMoment: "evening",
    order: 6,
    translations: {
      la: {
        title: "Salve Regina",
        subtitle: "Antiphona Mariana",
        content: "Salve, Regina, mater misericordiae; vita, dulcedo, et spes nostra, salve. Ad te clamamus exsules filii Hevae. Ad te suspiramus gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, o pia, o dulcis Virgo Maria.\n\n℣. Ora pro nobis, Sancta Dei Genetrix.\n℟. Ut digni efficiamur promissionibus Christi. Amen."
      },
      es: {
        title: "Dios te salve, Reina y Madre (La Salve)",
        subtitle: "Antífona Mariana Tradicional",
        content: "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti clamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clemente, oh piadosa, oh dulce Virgen María!\n\n℣. Ruega por nosotros, Santa Madre de Dios.\n℟. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén."
      },
      en: {
        title: "Hail, Holy Queen (Salve Regina)",
        subtitle: "Marian Antiphon",
        content: "Hail, Holy Queen, Mother of Mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.\n\n℣. Pray for us, O Holy Mother of God.\n℟. That we may be made worthy of the promises of Christ. Amen."
      },
      pt: {
        title: "Salve Rainha",
        subtitle: "Antífona Mariana",
        content: "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei, e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.\n\n℣. Rogai por nós, Santa Mãe de Deus.\n℟. Para que sejamos dignos das promessas de Cristo. Amém."
      },
      it: {
        title: "Salve Regina",
        subtitle: "Antifona Mariana",
        content: "Salve, Regina, Madre di misericordia, vita, dolcezza e speranza nostra, salve. A te ricorriamo, esuli figli di Eva; a te sospiriamo, gementi e piangenti in questa valle di lacrime. Orsù dunque, avvocata nostra, rivolgi a noi gli occhi tuoi misericordiosi. E mostraci, dopo questo esilio, Gesù, il frutto benedetto del tuo seno. O clemente, o pia, o dolce Vergine Maria.\n\n℣. Prega per noi, Santa Madre di Dio.\n℟. Perché siamo resi degni delle promesse di Cristo. Amen."
      },
      fr: {
        title: "Salve Regina",
        subtitle: "Antienne Mariale",
        content: "Salut, ô Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut ! Enfants d'Ève, exilés, nous crions vers toi ; vers toi nous soupirons, gémissant et pleurant dans cette vallée de larmes. Ô toi, notre avocate, tourne vers nous tes regards miséricordieux. Et après cet exil, montre-nous Jésus, le fruit béni de tes entrailles. Ô clémente, ô miséricordieuse, ô douce Vierge Marie.\n\n℣. Priez pour nous, Sainte Mère de Dieu.\n℟. Afin que nous devenions dignes des promesses du Christ. Amen."
      },
      pl: {
        title: "Witaj Królowo (Salve Regina)",
        subtitle: "Antyfona Maryjna",
        content: "Witaj, Królowo, Matko miłosierdzia, życie, słodyczy i nadziejo nasza, witaj! Do Ciebie wołamy, wygnańcy, synowie Ewy; do Ciebie wzdychamy, jęcząc i płacząc w tym łez padole. Przeto, Orędowniczko nasza, one miłosierne oczy Twoje na nas zwróć, a Jezusa, błogosławiony owoc żywota Twojego, po tym wygnaniu nam okaż. O łaskawa, o litościwa, o słodka Panno Maryjo!\n\n℣. Módl się za nami, Święta Boża Rodzicielko.\n℟. Abyśmy się stali godnymi obietnic Chrystusowych. Amen."
      }
    }
  },
  {
    id: "guardian_angel",
    canonical_name: "Ángel de la Guarda",
    latin_name: "Angele Dei",
    suggestedMoment: "morning",
    order: 7,
    translations: {
      la: {
        title: "Angele Dei",
        subtitle: "Ad Angelum Custodem",
        content: "Angele Dei, qui custos es mei, me, tibi commissum pietate superna, illumina, custodi, rege et guberna. Amen."
      },
      es: {
        title: "Ángel de la Guarda",
        subtitle: "Oración al Ángel Custodio",
        content: "Ángel de Dios, que eres mi custodio, pues la piedad divina me ha encomendado a ti: ilumíname, guárdame, rígeme y gobiérname en este día y en esta noche. Líbrame del pecado y guíame por el camino de la santidad. Amén."
      },
      en: {
        title: "Guardian Angel Prayer",
        subtitle: "To the Holy Guardian Angel",
        content: "Angel of God, my guardian dear, to whom God's love commits me here: ever this day (and night) be at my side, to light and guard, to rule and guide. Deliver me from sin and guide my steps on the pathway to eternal life. Amen."
      },
      pt: {
        title: "Santo Anjo da Guarda",
        subtitle: "Ao Anjo Custódio",
        content: "Santo Anjo do Senhor, meu zeloso guardião, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Afasta-me do pecado e conduz-me no caminho do bem. Amém."
      },
      it: {
        title: "Angelo di Dio",
        subtitle: "All'Angelo Custode",
        content: "Angelo di Dio, che sei il mio custode, illumina, custodisci, reggi e governa me, che ti fui affidato dalla pietà celeste. Preservami dal peccato e guidami sempre nella grazia del Signore. Amen."
      },
      fr: {
        title: "Prière à l'Ange Gardien",
        subtitle: "À l'Ange Gardien",
        content: "Ange de Dieu, qui es mon gardien, et à qui la bonté divine m'a confié: éclaire-moi, protège-moi, guide-moi et gouverne-moi en ce jour et en cette nuit. Préserve-moi de toute faute et conduis mes pas vers Dieu. Amen."
      },
      pl: {
        title: "Aniele Boży",
        subtitle: "Modlitwa do Anioła Stróża",
        content: "Aniele Boży, Stróżu mój, Ty zawsze przy mnie stój. Rano, w wieczór, we dnie, w nocy bądź mi zawsze ku pomocy. Strzeż duszy i ciała mego i zaprowadź mnie do żywota wiecznego. Amen."
      }
    }
  },
  {
    id: "act_of_contrition",
    canonical_name: "Acto de Contrición",
    latin_name: "Actus Contritionis",
    suggestedMoment: "evening",
    order: 8,
    translations: {
      la: {
        title: "Actus Contritionis",
        subtitle: "Poenitentia et Venia",
        content: "Deus meus, ex toto corde paenitet me omnium meorum peccatorum, eaque detestor, quia peccando offendi Te, summe bonum et super omnia amabilem. Firmiter propono, adiuvante gratia tua, de cetero me non peccaturum peccandique occasiones proximas fugiturum. Amen."
      },
      es: {
        title: "Acto de Contrición",
        subtitle: "Dolor y Arrepentimiento de los Pecados",
        content: "Jesús, mi Señor y Redentor, yo me arrepiento de todos los pecados que he cometido hasta hoy, y me pesa de todo corazón, porque con ellos he ofendido a un Dios tan bueno. Propongo firmemente no volver a pecar y confío en que, por tu infinita misericordia, me has de conceder el perdón de mis culpas y me has de llevar a la vida eterna. Amén."
      },
      en: {
        title: "Act of Contrition",
        subtitle: "Repentance and Divine Mercy",
        content: "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, Who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen."
      },
      pt: {
        title: "Ato de Contrição",
        subtitle: "Arrependimento e Perdão",
        content: "Meu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois tão bom e amável. Prometo firmemente, com a vossa graça, nunca mais pecar e evitar as ocasiões de pecado. Senhor, tende piedade de mim. Amém."
      },
      it: {
        title: "Atto di Dolore",
        subtitle: "Pentimento e Perdono",
        content: "Mio Dio, mi pento e mi dolgo con tutto il cuore dei miei peccati, perché peccando ho meritato i tuoi castighi e molto più perché ho offeso Te, infinitamente buono e degno di essere amato sopra ogni cosa. Propongo con il tuo santo aiuto di non offenderti mai più e di fuggire le occasioni prossime di peccato. Signore, misericordia, perdonami. Amen."
      },
      fr: {
        title: "Acte de Contrition",
        subtitle: "Repentir et Miséricorde",
        content: "Mon Dieu, j'ai un très grand regret de vous avoir offensé, parce que vous êtes infiniment bon, infiniment aimable, et que le péché vous déplaît. Je prends la ferme résolution, avec le secours de votre sainte grâce, de ne plus vous offenser et de faire pénitence. Amen."
      },
      pl: {
        title: "Akt Żalu",
        subtitle: "Żal za Grzechy i Pokuta",
        content: "Ach, żałuję za me złości jedynie dla Twej miłości, Boże mój, o Boże wielki, uwielbiony w dobroci wszelkiej. Postanawiam z pomocą łaski Bożej szczerze się poprawić i unikać okazji do grzechu. Panie, zmiłuj się nade mną. Amen."
      }
    }
  },
  {
    id: "angelus",
    canonical_name: "El Ángelus",
    latin_name: "Angelus Domini",
    suggestedMoment: "anytime",
    order: 9,
    translations: {
      la: {
        title: "Angelus Domini",
        subtitle: "Incarnationis Mysterium",
        content: "℣. Angelus Domini nuntiavit Mariae.\n℟. Et concepit de Spiritu Sancto.\n\nAve Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.\n\n℣. Ecce ancilla Domini.\n℟. Fiat mihi secundum verbum tuum.\n\nAve Maria...\n\n℣. Et Verbum caro factum est.\n℟. Et habitavit in nobis.\n\nAve Maria...\n\n℣. Ora pro nobis, Sancta Dei Genetrix.\n℟. Ut digni efficiamur promissionibus Christi.\n\nOremus:\nGratiam tuam, quaesumus, Domine, mentibus nostris infunde; ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus, per passionem eius et crucem, ad resurrectionis gloriam perducamur. Per eundem Christum Dominum nostrum. Amen."
      },
      es: {
        title: "El Ángelus",
        subtitle: "Misterio de la Encarnación",
        content: "℣. El Ángel del Señor anunció a María.\n℟. Y concibió por obra y gracia del Espíritu Santo.\n\nDios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.\n\n℣. He aquí la esclava del Señor.\n℟. Hágase en mí según tu palabra.\n\nDios te salve, María...\n\n℣. Y el Verbo se hizo carne.\n℟. Y habitó entre nosotros.\n\nDios te salve, María...\n\n℣. Ruega por nosotros, Santa Madre de Dios.\n℟. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.\n\nOremos:\nDerrama, Señor, tu gracia sobre nuestros corazones; para que habiendo conocido por el anuncio del Ángel la encarnación de tu Hijo Jesucristo, seamos conducidos por su pasión y su cruz a la gloria de la resurrección. Por Jesucristo Nuestro Señor. Amén."
      },
      en: {
        title: "The Angelus",
        subtitle: "Mystery of the Incarnation",
        content: "℣. The Angel of the Lord declared unto Mary.\n℟. And she conceived of the Holy Spirit.\n\nHail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.\n\n℣. Behold the handmaid of the Lord.\n℟. Be it done unto me according to thy word.\n\nHail Mary...\n\n℣. And the Word was made flesh.\n℟. And dwelt among us.\n\nHail Mary...\n\n℣. Pray for us, O Holy Mother of God.\n℟. That we may be made worthy of the promises of Christ.\n\nLet us pray:\nPour forth, we beseech Thee, O Lord, Thy grace into our hearts; that we, to whom the Incarnation of Christ, Thy Son, was made known by the message of an Angel, may by His Passion and Cross be brought to the glory of His Resurrection. Through the same Christ our Lord. Amen."
      },
      pt: {
        title: "O Ângelus",
        subtitle: "Mistério da Encarnação",
        content: "℣. O Anjo do Senhor anunciou a Maria.\n℟. E ela concebeu do Espírito Santo.\n\nAve Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.\n\n℣. Eis aqui a serva do Senhor.\n℟. Faça-se em mim segundo a vossa palavra.\n\nAve Maria...\n\n℣. E o Verbo se fez carne.\n℟. E habitou entre nós.\n\nAve Maria...\n\n℣. Rogai por nós, Santa Mãe de Deus.\n℟. Para que sejamos dignos das promessas de Cristo.\n\nOremos:\nInfundi, Senhor, a vossa graça em nossas almas, para que nós, que pela anunciação do Anjo conhecemos a encarnação de Cristo, vosso Filho, pela sua paixão e cruz cheguemos à glória da ressurreição. Por Cristo, Nosso Senhor. Amém."
      },
      it: {
        title: "L'Angelus",
        subtitle: "Mistero dell'Incarnazione",
        content: "℣. L'Angelo del Signore portò l'annunzio a Maria.\n℟. Ed ella concepì per opera dello Spirito Santo.\n\nAve, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.\n\n℣. Ecco l'ancella del Signore.\n℟. Si faccia di me secondo la tua parola.\n\nAve Maria...\n\n℣. E il Verbo si è fatto carne.\n℟. E ha abitato fra noi.\n\nAve Maria...\n\n℣. Prega per noi, Santa Madre di Dio.\n℟. Perché siamo resi degni delle promesse di Cristo.\n\nPreghiamo:\nInfondi nel nostro spirito la tua grazia, o Padre; tu che all'annunzio dell'Angelo ci hai rivelato l'incarnazione del tuo Figlio, per la sua passione e la sua croce guidaci alla gloria della risurrezione. Per Cristo nostro Signore. Amen."
      },
      fr: {
        title: "L'Angélus",
        subtitle: "Mystère de l'Incarnation",
        content: "℣. L'Ange du Seigneur apporta l'annonce à Marie.\n℟. Et elle conçut du Saint-Esprit.\n\nJe vous salue Marie, comblée de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.\n\n℣. Voici la servante du Seigneur.\n℟. Qu'il me soit fait selon ta parole.\n\nJe vous salue Marie...\n\n℣. Et le Verbe s'est fait chair.\n℟. Et il a habité parmi nous.\n\nJe vous salue Marie...\n\n℣. Priez pour nous, Sainte Mère de Dieu.\n℟. Afin que nous devenions dignes des promesses du Christ.\n\nPrions :\nRépands, Seigneur, ta grâce dans nos cœurs ; par le message de l'Ange, tu nous as fait connaître l'incarnation de ton Fils bien-aimé : conduis-nous, par sa passion et par sa croix, jusqu'à la gloire de la résurrection. Par le Christ, notre Seigneur. Amen."
      },
      pl: {
        title: "Anioł Pański",
        subtitle: "Tajemnica Wcielenia",
        content: "℣. Anioł Pański zwiastował Pannie Maryi.\n℟. I poczęła z Ducha Świętego.\n\nZdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi teraz i w godzinę śmierci naszej. Amen.\n\n℣. Oto ja służebnica Pańska.\n℟. Niech mi się stanie według słowa Twego.\n\nZdrowaś Maryjo...\n\n℣. A Słowo Ciałem się stało.\n℟. I mieszkało między nami.\n\nZdrowaś Maryjo...\n\n℣. Módl się za nami, Święta Boża Rodzicielko.\n℟. Abyśmy się stali godnymi obietnic Chrystusowych.\n\nMódlmy się:\nŁaskę Twoją, prosimy Cię, Panie, wlej w serca nasze, abyśmy poznawszy za zwiastowaniem anielskim Wcielenie Chrystusa, Syna Twego, przez mękę Jego i krzyż do chwały zmartwychwstania byli doprowadzeni. Przez Chrystusa, Pana naszego. Amen."
      }
    }
  },
  {
    id: "anima_christi",
    canonical_name: "Alma de Cristo",
    latin_name: "Anima Christi",
    suggestedMoment: "anytime",
    order: 10,
    translations: {
      la: {
        title: "Anima Christi",
        subtitle: "Oratio ad Sanctissimum Redemptorem",
        content: "Anima Christi, sanctifica me.\nCorpus Christi, salva me.\nSanguis Christi, inebria me.\nAqua lateris Christi, lava me.\nPassio Christi, conforta me.\nO bone Iesu, exaudi me.\nIntra tua vulnera absconde me.\nNe permittas me separari a te.\nAb hoste maligno defende me.\nIn hora mortis meae voca me.\nEt iube me venire ad te,\nut cum Sanctis tuis laudem te\nin saecula saeculorum. Amen."
      },
      es: {
        title: "Alma de Cristo",
        subtitle: "Oración de Intimidad con el Salvador",
        content: "Alma de Cristo, santifícame.\nCuerpo de Cristo, sálvame.\nSangre de Cristo, embriágame.\nAgua del costado de Cristo, lávame.\nPasión de Cristo, confórtame.\n¡Oh, buen Jesús!, óyeme.\nDentro de tus llagas, escóndeme.\nNo permitas que me aparte de ti.\nDel maligno enemigo, defiéndeme.\nEn la hora de mi muerte, llámame.\nY mándame ir a ti,\npara que con tus santos te alabe,\npor los siglos de los siglos. Amén."
      },
      en: {
        title: "Soul of Christ (Anima Christi)",
        subtitle: "Prayer to the Divine Redeemer",
        content: "Soul of Christ, sanctify me.\nBody of Christ, save me.\nBlood of Christ, inebriate me.\nWater from the side of Christ, wash me.\nPassion of Christ, strengthen me.\nO good Jesus, hear me.\nWithin Thy wounds hide me.\nSuffer me not to be separated from Thee.\nFrom the malicious enemy defend me.\nIn the hour of my death call me,\nand bid me come unto Thee,\nthat with Thy Saints I may praise Thee\nforever and ever. Amen."
      },
      pt: {
        title: "Alma de Cristo",
        subtitle: "Oração ao Santíssimo Salvador",
        content: "Alma de Cristo, santificai-me.\nCorpo de Cristo, salvai-me.\nSangue de Cristo, inebriai-me.\nÁgua do lado de Cristo, lavai-me.\nPaixão de Cristo, confortai-me.\nÓ bom Jesus, ouvi-me.\nDentro das vossas chagas, escondei-me.\nNão permitais que me separe de vós.\nDo inimigo maligno, defendei-me.\nNa hora da minha morte, chamai-me.\nE mandai-me ir para vós,\npara que com os vossos Santos vos louve,\npor todos os séculos dos séculos. Amém."
      },
      it: {
        title: "Anima di Cristo",
        subtitle: "Preghiera al Santissimo Salvatore",
        content: "Anima di Cristo, santificami.\nCorpo di Cristo, salvami.\nSangue di Cristo, inebriami.\nAcqua del costato di Cristo, lavami.\nPassione di Cristo, confortami.\nO buon Gesù, esaudiscimi.\nNelle tue piaghe nascondimi.\nNon permettere che io sia separato da Te.\nDal nemico maligno difendimi.\nNell'ora della mia morte chiamami.\nE comanda che io venga a Te,\na lodarti con i tuoi Santi\nnei secoli dei secoli. Amen."
      },
      fr: {
        title: "Âme du Christ (Anima Christi)",
        subtitle: "Prière au Saint Sauveur",
        content: "Âme du Christ, sanctifie-moi.\nCorps du Christ, sauve-moi.\nSang du Christ, enivre-moi.\nEau du côté du Christ, lave-moi.\nPassion du Christ, fortifie-moi.\nÔ bon Jésus, exauce-moi.\nDans tes blessures, cache-moi.\nNe permets pas que je sois séparé de toi.\nDe l'ennemi perfide, défends-moi.\nÀ l'heure de ma mort, appelle-moi.\nEt ordonne-moi de venir à toi,\npour qu'avec tes saints je te loue,\ndans les siècles des siècles. Amen."
      },
      pl: {
        title: "Duszo Chrystusowa (Anima Christi)",
        subtitle: "Modlitwa do Najświętszego Zbawiciela",
        content: "Duszo Chrystusowa, uświęć mnie.\nCiało Chrystusowe, zbaw mnie.\nKrwi Chrystusowa, napój mnie.\nWodo z boku Chrystusowego, obmyj mnie.\nMęko Chrystusowa, pokrzep mnie.\nO dobry Jezu, wysłuchaj mnie.\nW ranach swoich ukryj mnie.\nNie dopuść mi oddalić się od Ciebie.\nOd nieprzyjaciela złośliwego obroń mnie.\nW godzinę śmierci mojej zawołaj mnie.\nI każ mi przyjść do Siebie,\nabym ze świętymi Twymi chwalił Cię\nna wieki wieków. Amen."
      }
    }
  },
  {
    id: "veni_sancte_spiritus",
    canonical_name: "Ven, Espíritu Santo",
    latin_name: "Veni Sancte Spiritus",
    suggestedMoment: "morning",
    order: 11,
    translations: {
      la: {
        title: "Veni Sancte Spiritus",
        subtitle: "Invocatio ad Spiritum Sanctum",
        content: "Veni, Sancte Spiritus, reple tuorum corda fidelium, et tui amoris in eis ignem accende.\n\n℣. Emitte Spiritum tuum et creabuntur.\n℟. Et renovabis faciem terrae.\n\nOremus:\nDeus, qui corda fidelium Sancti Spiritus illustratione docuisti, da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere. Per Christum Dominum nostrum. Amen."
      },
      es: {
        title: "Ven, Espíritu Santo",
        subtitle: "Invocación al Espíritu Santo",
        content: "Ven, Espíritu Santo, llena los corazones de tus fieles y enciende en ellos el fuego de tu amor.\n\n℣. Envía tu Espíritu y serán creados.\n℟. Y renovarás la faz de la tierra.\n\nOremos:\nOh Dios, que has iluminado los corazones de tus fieles con la luz del Espíritu Santo, concédenos que, guiados por el mismo Espíritu, saboreemos la rectitud y gocemos siempre de su consuelo. Por Jesucristo Nuestro Señor. Amén."
      },
      en: {
        title: "Come, Holy Spirit",
        subtitle: "Invocation to the Holy Spirit",
        content: "Come, Holy Spirit, fill the hearts of Thy faithful and enkindle in them the fire of Thy love.\n\n℣. Send forth Thy Spirit and they shall be created.\n℟. And Thou shalt renew the face of the earth.\n\nLet us pray:\nO God, Who by the light of the Holy Spirit didst instruct the hearts of the faithful, grant that by the same Holy Spirit we may be truly wise and ever enjoy His consolations. Through Christ our Lord. Amen."
      },
      pt: {
        title: "Vinde, Espírito Santo",
        subtitle: "Invocação ao Espírito Santo",
        content: "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.\n\n℣. Enviai o vosso Espírito e tudo será criado.\n℟. E renovareis a face da terra.\n\nOremos:\nÓ Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre da sua consolação. Por Cristo, Nosso Senhor. Amém."
      },
      it: {
        title: "Vieni, Santo Spirito",
        subtitle: "Invocazione allo Spirito Santo",
        content: "Vieni, Santo Spirito, riempi i cuori dei tuoi fedeli e accendi in essi il fuoco del tuo amore.\n\n℣. Manda il tuo Spirito e sarà una nuova creazione.\n℟. E rinnoverai la faccia della terra.\n\nPreghiamo:\nO Dio, che hai istruito i tuoi fedeli illuminando i loro cuori con la luce dello Spirito Santo, concedi a noi di avere nello stesso Spirito il gusto del bene e di godere sempre del suo conforto. Per Cristo nostro Signore. Amen."
      },
      fr: {
        title: "Viens, Esprit Saint",
        subtitle: "Invocation au Saint-Esprit",
        content: "Viens, Esprit Saint, remplis le cœur de tes fidèles et allume en eux le feu de ton amour.\n\n℣. Envoie ton Esprit et tout sera créé.\n℟. Et tu renouvelleras la face de la terre.\n\nPrions :\nÔ Dieu, qui as instruit les cœurs de tes fidèles par la lumière du Saint-Esprit, donne-nous par ce même Esprit de goûter ce qui est bien et de jouir sans cesse de ses consolations. Par le Christ, notre Seigneur. Amen."
      },
      pl: {
        title: "Przybądź, Duchu Święty",
        subtitle: "Wezwanie do Ducha Świętego",
        content: "Przybądź, Duchu Święty, napełnij serca swoich wiernych i zapal w nich ogień swojej miłości.\n\n℣. Ześlij Ducha Twego, a powstanie życie.\n℟. I odnowisz oblicze ziemi.\n\nMódlmy się:\nBoże, któryś pouczył serca wiernych światłem Ducha Świętego, daj nam w tymże Duchu poznać, co jest prawe, i Jego pociechą zawsze się radować. Przez Chrystusa, Pana naszego. Amen."
      }
    }
  },
  {
    id: "sub_tuum_praesidium",
    canonical_name: "Bajo tu Amparo",
    latin_name: "Sub Tuum Praesidium",
    suggestedMoment: "evening",
    order: 12,
    translations: {
      la: {
        title: "Sub Tuum Praesidium",
        subtitle: "Antiquissima Precatio Mariana",
        content: "Sub tuum praesidium confugimus, Sancta Dei Genetrix; nostras deprecationes ne despicias in necessitatibus; sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen."
      },
      es: {
        title: "Bajo tu Amparo",
        subtitle: "La Más Antigua Oración a la Virgen",
        content: "Bajo tu amparo nos acogemos, Santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades, antes bien, líbranos de todo peligro, ¡oh Virgen gloriosa y bendita! Amén."
      },
      en: {
        title: "Under Thy Protection (Sub Tuum Praesidium)",
        subtitle: "Ancient Marian Prayer",
        content: "We fly to thy protection, O Holy Mother of God; despise not our petitions in our necessities, but deliver us always from all dangers, O glorious and blessed Virgin. Amen."
      },
      pt: {
        title: "À Vossa Proteção (Sub Tuum Praesidium)",
        subtitle: "Mais Antiga Oração Mariana",
        content: "À vossa proteção recorremos, Santa Mãe de Deus; não desprezeis as nossas súplicas em nossas necessidades, mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém."
      },
      it: {
        title: "Sotto la Tua Protezione",
        subtitle: "La Più Antica Preghiera Mariana",
        content: "Sotto la tua protezione cerchiamo rifugio, Santa Madre di Dio; non disprezzare le suppliche di noi che siamo nella prova, ma liberaci da ogni pericolo, o Vergine gloriosa e benedetta. Amen."
      },
      fr: {
        title: "Sous l'Abri de Ta Miséricorde",
        subtitle: "Plus Ancienne Prière Mariale",
        content: "Sous l'abri de ta miséricorde, nous nous réfugions, Sainte Mère de Dieu ; ne méprise pas nos prières dans nos détresses, mais délivre-nous toujours de tout danger, ô Vierge glorieuse et bénie. Amen."
      },
      pl: {
        title: "Pod Twoją Obronę",
        subtitle: "Najstarsza Modlitwa Maryjna",
        content: "Pod Twoją obronę uciekamy się, Święta Boża Rodzicielko; naszymi prośbami racz nie gardzić w potrzebach naszych, ale od wszelakich złych przygód racz nas zawsze wybawiać, Panno chwalebna i błogosławiona. Amen."
      }
    }
  }
];

export const YOUTH_PASTORAL_PRAYERS: CatechismPrayer[] = [
  {
    id: "oratio_ante_studium",
    canonical_name: "Oración antes de estudiar o rendir exámenes",
    latin_name: "Oratio ante Studium (Creator Ineffabilis)",
    suggestedMoment: "anytime",
    order: 1,
    translations: {
      la: {
        title: "Oratio ante Studium",
        subtitle: "Sanctus Thomas Aquinas",
        content: "Creator ineffabilis, qui de thesauris sapientiae tuae tres Angelorum hierarchias designasti et eas super caelum empyreum miro ordine collocasti, atque universi partes elegantissime distribuisti: Tu, inquam, qui verus fons luminis et sapientiae diceris ac supereminens principium, infundere digneris super intellectus mei tenebras tuae radium claritatis, duplices, in quibus natus sum, a me removens tenebras, peccatum scilicet et ignorantiam.\n\nTu, qui linguas infantium facis disertas, linguam meam erudias atque in labiis meis gratiam tuae benedictionis infundas. Da mihi intelligendi acumen, retinendi capacitatem, addiscendi modum et facultatem, interpretandi subtilitatem, loquendi copiosam gratiam. Ingressum instruas, progressum dirigas, egressum compleas. Per Christum Dominum nostrum. Amen."
      },
      es: {
        title: "Oración antes de estudiar o rendir exámenes",
        subtitle: "Santo Tomás de Aquino · Sabiduría y Claridad Intelectual",
        content: "Creador inefable, que de los tesoros de tu sabiduría dispusiste las jerarquías de los ángeles en admirable orden y distribuiste las partes del universo: Tú, que eres la verdadera fuente de luz y principio de sabiduría, dígnate infundir sobre las tineblas de mi entendimiento un rayo de tu claridad, apartando de mí la doble oscuridad en que nací: el pecado y la ignorancia.\n\nTú, que haces elocuente la lengua de los niños, instruye mi lengua e infunde en mis labios la gracia de tu bendición. Dame agudeza para entender, capacidad para retener, método y facilidad para aprender, sutileza para interpretar y gracia abundante para hablar. Alumbra el comienzo, dirige el progreso y corona el fin. Por Cristo nuestro Señor. Amén."
      },
      en: {
        title: "Prayer Before Studying or Taking Exams",
        subtitle: "Saint Thomas Aquinas · For Students and Youth",
        content: "Ineffable Creator, Who out of the treasures of Thy wisdom hast appointed celestial hierarchies and distributed the parts of the universe: Thou, Who art the true Fountain of Light and Wisdom, vouchsafe to shed upon the darkness of my intellect a ray of Thy brightness, removing from me the twofold darkness in which I was born: sin and ignorance.\n\nThou, Who makest eloquent the tongues of infants, instruct my tongue and pour upon my lips the grace of Thy blessing. Grant me keenness of understanding, capacity of memory, facility of learning, subtlety in interpreting, and copious grace in speaking. Guide the beginning, direct the progress, and complete the finish. Through Christ our Lord. Amen."
      },
      pt: {
        title: "Oração antes de estudar ou prestar exames",
        subtitle: "São Tomás de Aquino · Para Estudantes",
        content: "Criador inefável, que dos tesouros de vossa sabedoria ordenastes os anjos e distribuístes com perfeição o universo: Vós, que sois a verdadeira fonte de luz e sabedoria, derramai sobre as trevas da minha inteligência um raio de vossa claridade, afastando de mim o pecado e a ignorância.\n\nInstruí a minha língua e derramai nos meus lábios a graça da vossa bênção. Dai-me agudeza para entender, capacidade para reter, facilidade para aprender e graça para falar. Iluminai o início, dirigi o progresso e coroai o fim. Por Cristo nosso Senhor. Amém."
      },
      it: {
        title: "Preghiera prima dello Studio o degli Esami",
        subtitle: "San Tommaso d'Aquino",
        content: "Creatore ineffabile, che dai tesori della tua sapienza hai disposto mirabilmente le gerarchie degli angeli: Tu che sei la vera fonte della luce e della sapienza, degnati di infondere sulle tenebre della mia mente un raggio della tua chiarezza, allontanando da me il peccato e l'ignoranza.\n\nIstruisci la mia lingua e riversa sulle mie labbra la grazia della tua benedizione. Dammi acutezza nell'intendere, capacità nel ritenere, facilità nell'apprendere e fecondità nel parlare. Orienta l'inizio, dirigi lo svolgimento e porta a compimento la fine. Per Cristo nostro Signore. Amen."
      },
      fr: {
        title: "Prière avant l'Étude ou les Examens",
        subtitle: "Saint Thomas d'Aquin",
        content: "Créateur ineffable, qui des trésors de ta sagesse as établi l'ordre admirable de l'univers : Toi qui es la vraie source de lumière et de sagesse, daigne répandre sur les ténèbres de mon esprit un rayon de ta clarté, ôtant de moi le péché et l'ignorance.\n\nDonne-moi la pénétration pour comprendre, la mémoire pour retenir, la facilité pour apprendre et la grâce pour m'exprimer. Inspire le commencement, guide le progrès et couronne la fin. Par le Christ notre Seigneur. Amen."
      },
      pl: {
        title: "Modlitwa przed Nauką lub Egzaminami",
        subtitle: "Święty Tomasz z Akwinu",
        content: "Niewysłowiony Stwórco, który z darów swej mądrości tak wspaniale urządziłeś wszechświat: Ty, który jesteś prawdziwym źródłem światła i mądrości, racz rozproszyć mroki mego rozumu promieniami swej jasności, oddalając ode mnie grzech i niewiedzę.\n\nDaj mi pojętność w rozumieniu, zdolność zapamiętywania, łatwość w uczeniu się i obfitą łaskę wymowy. Pobłogosław początek, kieruj postępem i uwieńcz koniec. Przez Chrystusa Pana naszego. Amen."
      },
      de: {
        title: "Gebet vor dem Studium oder Prüfungen",
        subtitle: "Heiliger Thomas von Aquin",
        content: "Unaussprechlicher Schöpfer, Quelle des Lichts und der Weisheit: Sende in die Finsternis meines Geistes einen Strahl Deiner Klarheit. Schenke mir Schärfe des Verstandes, Treue des Gedächtnisses, Leichtigkeit des Lernens und Fülle des Ausdrucks. Führe den Anfang, leite den Fortgang und vollende das Ende. Durch Christus, unseren Herrn. Amen."
      },
      tl: {
        title: "Panalangin Bago Mag-aral o Kumuha ng Pagsusulit",
        subtitle: "Santo Tomas de Aquino",
        content: "O Maylikha na di-masayod ang karunungan, Ikaw ang tunay na Bukal ng Liwanag at Karunungan: Itaboy Mo sa aking isipan ang dilim ng kasalanan at kamangmangan. Bigyan Mo ako ng talas ng pag-unawa, tibay ng alaala, dali sa pagkatuto, at biyaya sa pagsasalita. Gabayan Mo ang simula, patnubayan ang pagsulong, at dalhin sa kaganapan ang wakas. Sa pamamagitan ni Kristong aming Panginoon. Amen."
      }
    }
  },
  {
    id: "nada_te_turbe",
    canonical_name: "Oración para momentos de ansiedad e incertidumbre",
    latin_name: "Nihil te Perturbet (Sancta Teresia)",
    suggestedMoment: "anytime",
    order: 2,
    translations: {
      la: {
        title: "Nihil te Perturbet",
        subtitle: "Sancta Teresia Abulensis · In Anxietate",
        content: "Nihil te conturbet,\nnihil te perterreat:\nomnia transeunt,\nDeus non mutatur.\n\nPatientia omnia assequitur;\nqui Deum habet,\nnihil illi deest:\nsolus Deus sufficit.\n\nAmen."
      },
      es: {
        title: "Oración para momentos de ansiedad e incertidumbre (Nada te Turbe)",
        subtitle: "Santa Teresa de Jesús · Paz Interior y Confianza",
        content: "Nada te turbe,\nnada te espante,\ntodo se pasa,\nDios no se muda.\n\nLa paciencia todo lo alcanza;\nquien a Dios tiene,\nnada le falta:\nSólo Dios basta.\n\nAmén."
      },
      en: {
        title: "Prayer for Moments of Anxiety and Uncertainty (Nada te turbe)",
        subtitle: "Saint Teresa of Ávila · In Times of Anxiety",
        content: "Let nothing disturb thee,\nlet nothing frighten thee,\nall things are passing,\nGod never changeth.\n\nPatience obtains all things;\nwhoever hath God\nlacketh nothing:\nGod alone sufficeth.\n\nAmen."
      },
      pt: {
        title: "Oração para momentos de ansiedade e incerteza (Nada te Turbe)",
        subtitle: "Santa Teresa de Jesús · Em Momentos de Inquietação",
        content: "Nada te perturbe,\nnada te espante,\ntudo passa,\nDeus não muda.\n\nA paciência tudo alcança;\nquem a Deus tem,\nnada lhe falta:\nSó Deus basta.\n\nAmém."
      },
      it: {
        title: "Preghiera per momenti di ansia e incertezza (Nulla ti Turbi)",
        subtitle: "Santa Teresa d'Avila · Nei Momenti di Ansia",
        content: "Nulla ti turbi,\nnulla ti spaventi:\ntutto passa,\nDio non cambia.\n\nLa pazienza ottiene tutto;\nchi ha Dio\nnon manca di nulla:\nSolo Dio basta.\n\nAmen."
      },
      fr: {
        title: "Prière pour les moments d'anxiété et d'incertitude",
        subtitle: "Sainte Thérèse d'Avila · Dans l'Épreuve",
        content: "Que rien ne te trouble,\nque rien ne t'effraie,\ntout passe,\nDieu ne change pas.\n\nLa patience obtient tout ;\ncelui qui possède Dieu\nne manque de rien :\nDieu seul suffit.\n\nAmen."
      },
      pl: {
        title: "Modlitwa w chwilach niepokoju i niepewności",
        subtitle: "Święta Teresa z Ávila · W Chwilach Niepokoju",
        content: "Niech nic cię nie smuci,\nniech nic cię nie przeraża,\nwszystko przemija,\nBóg się nie zmienia.\n\nCierpliwość osiąga wszystko;\ntemu, kto ma Boga,\nniczego nie brakuje:\nsam Bóg wystarcza.\n\nAmen."
      },
      de: {
        title: "Gebet in Momenten der Angst und Ungewissheit",
        subtitle: "Heilige Teresa von Ávila · In Angst und Not",
        content: "Nichts soll dich verstören,\nnichts soll dich erschrecken,\nalles vergeht,\nGott bleibt derselbe.\n\nGeduld erreicht alles;\nwer Gott hat,\ndem fehlt nichts:\nGott allein genügt.\n\nAmen."
      },
      tl: {
        title: "Panalangin sa Panahon ng Pagkabalisa at Pag-aalinlangan",
        subtitle: "Santa Teresa ng Hesus",
        content: "Huwag kang mabagabag,\nhuwag kang matakot,\nang lahat ay lumilipas,\nang Diyos ay hindi nagbabago.\n\nSa pagtitiyaga nakakamit ang lahat;\nang may Diyos sa puso\nay walang pagkukulang:\nDiyos lamang ang sapat.\n\nAmen."
      }
    }
  },
  {
    id: "oratio_puritatis_acutis",
    canonical_name: "Oración por la vocación, pureza y amistad verdadera",
    latin_name: "Oratio pro Vocatione et Puritate (S. Carolus Acutis / S. Ioannes Paulus II)",
    suggestedMoment: "anytime",
    order: 3,
    translations: {
      la: {
        title: "Oratio pro Vocatione, Puritate et Vera Amicitia",
        subtitle: "Sanctus Carolus Acutis · Sanctus Ioannes Paulus II",
        content: "Domine Iesu Christe, concede mihi cor purum, liberum et fidele. Sicut Sanctus Carolus Acutis et Sanctus Ioannes Paulus II nos docuerunt, fiat Sanctissima Eucharistia via mea directa ad Caelum.\n\nCustodi oculos meos, mentem meam et corpus meum tamquam templum Spiritus Sancti. Da mihi gratiam cognoscendi vocationem meam et inveniendi amicitias veras in luce tua; ut non sim imitator vanitatum mundi, sed exemplar authenticum tuae caritatis. Maria, Mater purissima, protege me semper. Amen."
      },
      es: {
        title: "Oración por la vocación, pureza y amistad verdadera",
        subtitle: "San Carlo Acutis / San Juan Pablo II · Juventud Católica",
        content: "Señor Jesús, concédeme un corazón puro, libre y valiente. Como nos enseñaron San Carlo Acutis y San Juan Pablo II («¡No tengan miedo de abrir de par en par las puertas a Cristo!»), que la Santa Eucaristía sea siempre mi autopista hacia el Cielo.\n\nIlumina mi camino para descubrir mi vocación, bendice mi vida con amistades verdaderas que me acerquen a Ti, y guarda mis ojos, mis pensamientos y mi cuerpo como templo vivo del Espíritu Santo. Líbrame de ser una fotocopia de las modas del mundo; hazme el original que soñaste con amor desde la eternidad. Santa María, San Juan Pablo II y San Carlo Acutis, rueguen por mí. Amén."
      },
      en: {
        title: "Prayer for Vocation, Purity and True Friendship",
        subtitle: "St. Carlo Acutis / St. John Paul II · Catholic Youth",
        content: "Lord Jesus, grant me a pure, courageous, and faithful heart. As Saint Carlo Acutis and Saint John Paul II taught us ('Do not be afraid! Open wide the doors to Christ!'), may the Holy Eucharist always be my highway to Heaven.\n\nIlluminate my path to discern my vocation, bless my life with true friendships rooted in faith, and guard my eyes, thoughts, and body as a living temple of the Holy Spirit. Deliver me from living as a mere photocopy; make me the authentic original You lovingly dreamed from all eternity. Holy Mary, Saint John Paul II, and Saint Carlo Acutis, pray for me. Amen."
      },
      pt: {
        title: "Oração pela vocação, pureza e amizade verdadeira",
        subtitle: "São Carlo Acutis / São João Paulo II",
        content: "Senhor Jesus, concedei-me um coração puro, livre e fiel. Como nos ensinaram São Carlo Acutis e São João Paulo II, que a Eucaristia seja a minha autoestrada para o Céu.\n\nIluminai minha vocação, abençoai-me com amizades verdadeiras e guardai meus olhos, pensamentos e corpo como templo do Espírito Santo. Livrai-me de ser uma fotocópia e fazei-me o original que sonhastes para a vossa glória. Amém."
      },
      it: {
        title: "Preghiera per la vocazione, purezza e vera amicizia",
        subtitle: "San Carlo Acutis / San Giovanni Paolo II",
        content: "Signore Gesù, donami un cuore puro, limpido e fedele. Come ci hanno insegnato San Carlo Acutis e San Giovanni Paolo II, che la Santa Eucaristia sia sempre la mia autostrada per il Cielo.\n\nIllumina la mia vocazione, donami amicizie vere e custodisci i miei occhi, i miei pensieri e il mio corpo come tempio dello Spirito Santo. Liberami dall'essere una fotocopia e rendimi l'originale che hai sognato dall'eternità. Amen."
      },
      fr: {
        title: "Prière pour la vocation, la pureté et l'amitié véritable",
        subtitle: "Saint Carlo Acutis / Saint Jean-Paul II",
        content: "Seigneur Jésus, donne-moi un cœur pur, libre et fidèle. Comme nous l'ont enseigné Saint Carlo Acutis et Saint Jean-Paul II, que la Sainte Eucharistie soit mon autoroute pour le Ciel.\n\nÉclaire ma vocation, bénis-moi par des amitiés vraies et garde mes yeux, mes pensées et mon corps comme sanctuaire de l'Esprit Saint. Fais que je ne sois pas une photocopie, mais l'original que Tu as voulu. Amen."
      },
      pl: {
        title: "Modlitwa o powołanie, czystość i prawdziwą przyjaźń",
        subtitle: "Św. Carlo Acutis / Św. Jan Paweł II",
        content: "Panie Jezu, daj mi serce czyste, mężne i wierne. Jak uczyli nas św. Carlo Acutis i św. Jan Paweł II, niech Eucharystia będzie moją autostradą do Nieba.\n\nOświeć moje powołanie, obdarz prawdziwą przyjaźnią i strzeż moich oczu, myśli i ciała jako świątyni Ducha Świętego. Spraw, bym nie stał się kserokopią, lecz autentycznym oryginałem. Amen."
      },
      de: {
        title: "Gebet um Berufung, Reinheit und wahre Freundschaft",
        subtitle: "Hl. Carlo Acutis / Hl. Johannes Paul II.",
        content: "Herr Jesus Christus, schenke mir ein reines, freies und treues Herz. Wie uns der heilige Carlo Acutis und der heilige Johannes Paul II. lehrten, sei die Heilige Eucharistie meine Autobahn in den Himmel.\n\nErleuchte meine Berufung, schenke mir wahre Freundschaften und bewahre mich als Tempel des Heiligen Geistes. Lass mich keine Fotokopie sein, sondern das Original, das Du liebst. Amen."
      },
      tl: {
        title: "Panalangin para sa Bokasyon, Kalinisan ng Puso at Tunay na Pagkakaibigan",
        subtitle: "San Carlo Acutis / San Juan Pablo II",
        content: "Panginoong Hesus, pagkalooban Mo ako ng dalisay, malaya, at tapat na puso. Tulad ng itinuro nina San Carlo Acutis at San Juan Pablo II, nawa'y ang Banal na Eukaristiya ang maging daan ko patungo sa Langit.\n\nTanglawan Mo ang aking bokasyon, biyayaan ng tunay na pagkakaibigan, at tulungan Mo akong huwag maging huwad na kopya, kundi ang orihinal na nilikha Mo. Amen."
      }
    }
  },
  {
    id: "guia_confesion_juvenil",
    canonical_name: "Guía Breve de Preparación para la Confesión (Examen de Conciencia Juvenil)",
    latin_name: "Examen Conscientiae Iuvenum",
    suggestedMoment: "anytime",
    order: 4,
    translations: {
      la: {
        title: "Examen Conscientiae Iuvenum",
        subtitle: "Praeparatio ad Sacramentum Poenitentiae",
        content: "1. Coram Deo: Num orationem cotidianam et Sanctam Missam dominicam neglexi?\n2. Erga parentes et magistros: Num honorem, oboedientiam et gratitudinem eis praestiti?\n3. In studiis et officiis: Num cum honestate et diligentia laboravi, mendacium et fraudem fugiens?\n4. Erga proximum et amicos: Num veritatem, puritatem cordis et caritatem in verbis et in retibus socialibus servavi?\n\nActus Contritionis: Deus meus, ex toto corde paenitet me omnium meorum peccatorum, eaque detestor, quia peccando non solum poenas a Te iuste statutas proméritus sum, sed praesertim quia offendi Te, summum bonum, ac dignum qui super omnia diligaris. Ideo firmiter propono, adiuvante gratia Tua, de cetero me non peccaturum peccandique occasiones próximas fugiturum. Amen."
      },
      es: {
        title: "Guía Breve de Preparación para la Confesión (Examen de Conciencia Juvenil)",
        subtitle: "Pastoral Educativa · Los 5 Pasos para una Buena Confesión",
        content: "PASOS PARA UNA BUENA CONFESIÓN:\n1. Examen de Conciencia · 2. Dolor de los pecados · 3. Propósito de enmienda · 4. Decir los pecados al sacerdote · 5. Cumplir la penitencia.\n\nEXAMEN DE CONCIENCIA JUVENIL:\n• Relación con Dios: ¿He dedicado tiempo diario a la oración? ¿He participado con devoción en la Santa Misa dominical? ¿He usado el nombre de Dios con respeto?\n• Familia y Estudio: ¿He honrado y escuchado a mis padres y profesores? ¿He sido honesto y responsable en mis estudios y exámenes sin recurrir al engaño?\n• Amistad y Prójimo: ¿He guardado respeto, lealtad y caridad en mis palabras y redes sociales, evitando críticas, envidias o burlas? ¿He perdonado de corazón?\n• Pureza e Integridad: ¿He cuidado la pureza de mi mirada, pensamientos y afectos como templo del Espíritu Santo?\n\nACTO DE CONTRICIÓN:\nSeñor mío, Jesucristo, Dios y Hombre verdadero, me pesa de todo corazón haber pecado, porque he merecido el infierno y he perdido el cielo, pero sobre todo porque te ofendí a Ti, que eres tan bueno y que tanto me amas. Propongo firmemente, con tu gracia, enmendarme y alejarme de las ocasiones de pecar, confesarme y cumplir la penitencia. Amén."
      },
      en: {
        title: "Brief Guide to Preparation for Confession (Youth Examination of Conscience)",
        subtitle: "Educational Pastoral · 5 Steps for a Good Confession",
        content: "5 STEPS FOR A GOOD CONFESSION:\n1. Examination of Conscience · 2. Sorrow for sins · 3. Firm purpose of amendment · 4. Confessing sins to the priest · 5. Performing the penance.\n\nYOUTH EXAMINATION OF CONSCIENCE:\n• Relationship with God: Have I prayed daily and attended Sunday Mass devoutly?\n• Family & Studies: Have I respected my parents and teachers? Have I been honest and diligent in my studies and exams?\n• Friendship & Neighbor: Have I practiced charity, kindness, and truth in my words and on social media?\n• Purity & Integrity: Have I guarded my eyes, mind, and heart as a temple of the Holy Spirit?\n\nACT OF CONTRITION:\nO my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love. I firmly resolve with the help of Thy grace to sin no more and to avoid the near occasion of sin. Amen."
      }
    }
  }
];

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
  return prayer.translations[locale] || prayer.translations.es || prayer.translations.la;
}
