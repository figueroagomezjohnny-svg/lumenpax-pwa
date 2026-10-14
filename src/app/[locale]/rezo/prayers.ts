export type Mystery = {
  title: string;
  fruit: string;
};

export type PrayerTexts = {
  title: string;
  signOfCross: string;
  actOfContrition: string;
  creed: string;
  ourFather: string;
  hailMary: string;
  gloryBe: string;
  fatima: string;
  salveRegina: string;
  litanySummary: string;
  mysteries: {
    joyful: Mystery[];
    sorrowful: Mystery[];
    glorious: Mystery[];
    luminous: Mystery[];
  };
};

export const PRAYERS: Record<string, PrayerTexts> = {
  es: {
    title: "Santo Rosario",
    signOfCross: "Por la señal de la Santa Cruz, de nuestros enemigos, líbranos, Señor, Dios nuestro. En el nombre del Padre y del Hijo y del Espíritu Santo. Amén.",
    actOfContrition: "Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Vos quien sois, bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón de haberos ofendido...",
    creed: "Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.",
    ourFather: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
    hailMary: "Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
    gloryBe: "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.",
    fatima: "Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia.",
    salveRegina: "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A Ti llamamos los desterrados hijos de Eva; a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María!",
    litanySummary: "Señor, ten piedad. Cristo, ten piedad. Señor, ten piedad. Santa María, Madre de Dios, ruega por nosotros. Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.",
    mysteries: {
      joyful: [
        { title: "La Anunciación", fruit: "Humildad" },
        { title: "La Visitación", fruit: "Amor al prójimo" },
        { title: "El Nacimiento de Jesús", fruit: "Pobreza de espíritu" },
        { title: "La Presentación en el Templo", fruit: "Obediencia y pureza" },
        { title: "El Niño Perdido y Hallado", fruit: "Alegría de encontrar a Jesús" }
      ],
      sorrowful: [
        { title: "La Agonía en el Huerto", fruit: "Contrición por nuestros pecados" },
        { title: "La Flagelación", fruit: "Pureza y mortificación" },
        { title: "La Coronación de Espinas", fruit: "Valentía moral" },
        { title: "Jesús con la Cruz a Cuestas", fruit: "Paciencia" },
        { title: "La Crucifixión", fruit: "Salvación, perdón y amor a los enemigos" }
      ],
      glorious: [
        { title: "La Resurrección", fruit: "Fe" },
        { title: "La Ascensión", fruit: "Esperanza" },
        { title: "La Venida del Espíritu Santo", fruit: "Amor a Dios" },
        { title: "La Asunción de María", fruit: "Gracia de una buena muerte" },
        { title: "La Coronación de María", fruit: "Confianza en la intercesión de María" }
      ],
      luminous: [
        { title: "El Bautismo en el Jordán", fruit: "Apertura al Espíritu Santo" },
        { title: "Las Bodas de Caná", fruit: "A Jesús por María" },
        { title: "El Anuncio del Reino", fruit: "Conversión" },
        { title: "La Transfiguración", fruit: "Deseo de santidad" },
        { title: "La Institución de la Eucaristía", fruit: "Adoración" }
      ]
    }
  },
  en: {
    title: "Holy Rosary",
    signOfCross: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    actOfContrition: "O my God, I am heartily sorry for having offended Thee...",
    creed: "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
    ourFather: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
    hailMary: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    gloryBe: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.",
    fatima: "O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to Heaven, especially those who have most need of your mercy.",
    salveRegina: "Hail, Holy Queen, Mother of Mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve: to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious Advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary! Amen.",
    litanySummary: "Lord, have mercy on us. Christ, have mercy on us. Lord, have mercy on us. Holy Mary, Mother of God, pray for us.",
    mysteries: {
      joyful: [
        { title: "The Annunciation", fruit: "Humility" },
        { title: "The Visitation", fruit: "Love of Neighbor" },
        { title: "The Nativity", fruit: "Poverty of Spirit" },
        { title: "The Presentation", fruit: "Purity of mind and body" },
        { title: "The Finding of Jesus in the Temple", fruit: "Obedience" }
      ],
      sorrowful: [
        { title: "The Agony in the Garden", fruit: "Sorrow for Sin" },
        { title: "The Scourging at the Pillar", fruit: "Purity" },
        { title: "The Crowning with Thorns", fruit: "Courage" },
        { title: "The Carrying of the Cross", fruit: "Patience" },
        { title: "The Crucifixion", fruit: "Perseverance" }
      ],
      glorious: [
        { title: "The Resurrection", fruit: "Faith" },
        { title: "The Ascension", fruit: "Hope" },
        { title: "The Descent of the Holy Spirit", fruit: "Love of God" },
        { title: "The Assumption", fruit: "Grace of a Happy Death" },
        { title: "The Coronation of Mary", fruit: "Trust in Mary's Intercession" }
      ],
      luminous: [
        { title: "The Baptism of Christ in the Jordan", fruit: "Openness to the Holy Spirit" },
        { title: "The Wedding Feast at Cana", fruit: "To Jesus through Mary" },
        { title: "The Proclamation of the Kingdom", fruit: "Repentance and Trust in God" },
        { title: "The Transfiguration", fruit: "Desire for Holiness" },
        { title: "The Institution of the Eucharist", fruit: "Adoration" }
      ]
    }
  },
  la: {
    title: "Sanctum Rosarium",
    signOfCross: "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
    actOfContrition: "Deus meus, ex toto corde paenitet me omnium meorum peccatorum...",
    creed: "Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.",
    ourFather: "Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.",
    hailMary: "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc, et in hora mortis nostrae. Amen.",
    gloryBe: "Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
    fatima: "Domine Iesu, dimitte nobis debita nostra, salva nos ab igne inferiori, perduc in caelum omnes animas, praesertim eas, quae misericordiae tuae maxime indigent.",
    salveRegina: "Salve, Regina, Mater misericordiae, vita, dulcedo, et spes nostra, salve. Ad te clamamus exsules filii Hevae, ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte; et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, O pia, O dulcis Virgo Maria.",
    litanySummary: "Kyrie, eleison. Christe, eleison. Kyrie, eleison. Sancta Maria, ora pro nobis.",
    mysteries: {
      joyful: [
        { title: "Annuntiatio", fruit: "Humilitas" },
        { title: "Visitatio", fruit: "Caritas ad proximum" },
        { title: "Nativitas", fruit: "Paupertas spiritus" },
        { title: "Praesentatio", fruit: "Obedientia" },
        { title: "Inventio in Templo", fruit: "Gaudium inveniendi Iesum" }
      ],
      sorrowful: [
        { title: "Agonia in Horto", fruit: "Dolor de peccatis" },
        { title: "Flagellatio", fruit: "Puritas" },
        { title: "Coronatio Spinis", fruit: "Fortitudo" },
        { title: "Baiulatio Crucis", fruit: "Patientia" },
        { title: "Crucifixio et Mors", fruit: "Salus et venia" }
      ],
      glorious: [
        { title: "Resurrectio", fruit: "Fides" },
        { title: "Ascensio", fruit: "Spes" },
        { title: "Descensus Spiritus Sancti", fruit: "Caritas in Deum" },
        { title: "Assumptio", fruit: "Gratia bonae mortis" },
        { title: "Coronatio in Caelo", fruit: "Fiducia in Maria" }
      ],
      luminous: [
        { title: "Baptismus apud Iordanem", fruit: "Apertura ad Spiritum Sanctum" },
        { title: "Autorevelatio apud Canam", fruit: "Ad Iesum per Mariam" },
        { title: "Regni Dei Proclamatio", fruit: "Conversio" },
        { title: "Transfiguratio", fruit: "Desiderium sanctitatis" },
        { title: "Eucharistiae Institutio", fruit: "Adoratio" }
      ]
    }
  },
  pt: {
    title: "Santo Rosário",
    signOfCross: "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
    actOfContrition: "Senhor meu Jesus Cristo, Deus e homem verdadeiro...",
    creed: "Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor; que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na Santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.",
    ourFather: "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
    hailMary: "Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
    gloryBe: "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.",
    fatima: "Ó meu Jesus, perdoai-nos e livrai-nos do fogo do inferno; levai as almas todas para o céu, e socorrei principalmente as que mais precisarem da vossa misericórdia.",
    salveRegina: "Salve Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eias, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
    litanySummary: "Senhor, tende piedade de nós. Cristo, tende piedade de nós. Senhor, tende piedade de nós. Santa Maria, Mãe de Deus, rogai por nós.",
    mysteries: {
      joyful: [
        { title: "A Anunciação", fruit: "Humildade" },
        { title: "A Visitação", fruit: "Amor ao próximo" },
        { title: "O Nascimento de Jesus", fruit: "Pobreza de espírito" },
        { title: "A Apresentação no Templo", fruit: "Obediência" },
        { title: "O Menino Jesus perdido e achado", fruit: "Alegria de encontrar Jesus" }
      ],
      sorrowful: [
        { title: "A Agonia no Horto", fruit: "Contrição" },
        { title: "A Flagelação", fruit: "Pureza" },
        { title: "A Coroação de Espinhos", fruit: "Coragem" },
        { title: "Jesus carrega a Cruz", fruit: "Paciência" },
        { title: "A Crucificação", fruit: "Salvação e perdão" }
      ],
      glorious: [
        { title: "A Ressurreição", fruit: "Fé" },
        { title: "A Ascensão", fruit: "Esperança" },
        { title: "A Vinda do Espírito Santo", fruit: "Amor a Deus" },
        { title: "A Assunção de Maria", fruit: "Graça de uma boa morte" },
        { title: "A Coroação de Maria", fruit: "Confiança em Maria" }
      ],
      luminous: [
        { title: "O Batismo no Jordão", fruit: "Abertura ao Espírito Santo" },
        { title: "As Bodas de Caná", fruit: "A Jesus por Maria" },
        { title: "O Anúncio do Reino", fruit: "Conversão" },
        { title: "A Transfiguração", fruit: "Desejo de santidade" },
        { title: "A Instituição da Eucaristia", fruit: "Adoração" }
      ]
    }
  },
  it: {
    title: "Santo Rosario",
    signOfCross: "Nel nome del Padre, e del Figlio, e dello Spirito Santo. Amen.",
    actOfContrition: "Mio Dio, mi pento e mi dolgo con tutto il cuore...",
    creed: "Io credo in Dio, Padre onnipotente, creatore del cielo e della terra; e in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno risuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente; di là verrà a giudicare i vivi e i morti. Credo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen.",
    ourFather: "Padre nostro, che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen.",
    hailMary: "Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
    gloryBe: "Gloria al Padre e al Figlio e allo Spirito Santo. Come era nel principio, e ora e sempre, nei secoli dei secoli. Amen.",
    fatima: "Gesù mio, perdona le nostre colpe, preservaci dal fuoco dell'inferno, porta in cielo tutte le anime, specialmente le più bisognose della tua misericordia.",
    salveRegina: "Salve, Regina, Madre di misericordia, vita, dolcezza e speranza nostra, salve. A te sospiriamo, gementi e piangenti in questa valle di lacrime. Orsù dunque, avvocata nostra, rivolgi a noi gli occhi tuoi misericordiosi. E mostraci, dopo questo esilio, Gesù, il frutto benedetto del tuo seno. O clemente, o pia, o dolce Vergine Maria.",
    litanySummary: "Signore, pietà. Cristo, pietà. Signore, pietà. Santa Maria, prega per noi.",
    mysteries: {
      joyful: [
        { title: "L'Annunciazione", fruit: "Umiltà" },
        { title: "La Visitazione", fruit: "Amore del prossimo" },
        { title: "La Nascita di Gesù", fruit: "Povertà" },
        { title: "La Presentazione", fruit: "Obbedienza" },
        { title: "Il Ritrovamento al Tempio", fruit: "Gioia" }
      ],
      sorrowful: [
        { title: "L'Agonia nell'Orto", fruit: "Dolore dei peccati" },
        { title: "La Flagellazione", fruit: "Purezza" },
        { title: "La Coronazione di Spine", fruit: "Coraggio" },
        { title: "Il Viaggio al Calvario", fruit: "Pazienza" },
        { title: "La Crocifissione", fruit: "Perseveranza" }
      ],
      glorious: [
        { title: "La Risurrezione", fruit: "Fede" },
        { title: "L'Ascensione", fruit: "Speranza" },
        { title: "La Discesa dello Spirito Santo", fruit: "Amore di Dio" },
        { title: "L'Assunzione", fruit: "Buona morte" },
        { title: "L'Incoronazione", fruit: "Fiducia in Maria" }
      ],
      luminous: [
        { title: "Il Battesimo nel Giordano", fruit: "Apertura allo Spirito" },
        { title: "Le Nozze di Cana", fruit: "A Gesù per Maria" },
        { title: "L'Annuncio del Regno", fruit: "Conversione" },
        { title: "La Trasfigurazione", fruit: "Desiderio di santità" },
        { title: "L'Istituzione dell'Eucaristia", fruit: "Adorazione" }
      ]
    }
  },
  fr: {
    title: "Saint Rosaire",
    signOfCross: "Au nom du Père, et du Fils, et du Saint-Esprit. Amen.",
    actOfContrition: "Mon Dieu, j'ai un très grand regret de vous avoir offensé...",
    creed: "Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus-Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d'où il viendra juger les vivants et les morts. Je crois en l'Esprit Saint, à la sainte Église catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen.",
    ourFather: "Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd'hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous laisse pas entrer en tentation, mais délivre-nous du Mal. Amen.",
    hailMary: "Je vous salue, Marie pleine de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.",
    gloryBe: "Gloire au Père, et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, pour les siècles des siècles. Amen.",
    fatima: "Ô mon Jésus, pardonnez-nous nos péchés, préservez-nous du feu de l'enfer, et conduisez au Ciel toutes les âmes, spécialement celles qui ont le plus besoin de votre miséricorde.",
    salveRegina: "Salut, ô Reine, Mère de miséricorde, notre vie, notre douceur, notre espérance, salut. Enfants d'Ève, exilés, nous crions vers vous. Vers vous nous soupirons, gémissant et pleurant dans cette vallée de larmes. Ô vous, notre avocate, tournez vers nous vos regards miséricordieux. Et après cet exil, montrez-nous Jésus, le fruit béni de vos entrailles. Ô clémente, ô miséricordieuse, ô douce Vierge Marie.",
    litanySummary: "Seigneur, prends pitié. Ô Christ, prends pitié. Seigneur, prends pitié. Sainte Marie, priez pour nous.",
    mysteries: {
      joyful: [
        { title: "L'Annonciation", fruit: "L'humilité" },
        { title: "La Visitation", fruit: "L'amour du prochain" },
        { title: "La Nativité", fruit: "La pauvreté" },
        { title: "La Présentation au Temple", fruit: "L'obéissance" },
        { title: "Le Recouvrement au Temple", fruit: "La joie" }
      ],
      sorrowful: [
        { title: "L'Agonie", fruit: "La contrition" },
        { title: "La Flagellation", fruit: "La pureté" },
        { title: "Le Couronnement d'Épines", fruit: "Le courage" },
        { title: "Le Portement de Croix", fruit: "La patience" },
        { title: "Le Crucifiement", fruit: "Le salut" }
      ],
      glorious: [
        { title: "La Résurrection", fruit: "La foi" },
        { title: "L'Ascension", fruit: "L'espérance" },
        { title: "La Pentecôte", fruit: "L'amour de Dieu" },
        { title: "L'Assomption", fruit: "Une bonne mort" },
        { title: "Le Couronnement de Marie", fruit: "La confiance" }
      ],
      luminous: [
        { title: "Le Baptême au Jourdain", fruit: "L'ouverture à l'Esprit" },
        { title: "Les Noces de Cana", fruit: "À Jésus par Marie" },
        { title: "L'Annonce du Royaume", fruit: "La conversion" },
        { title: "La Transfiguration", fruit: "La sainteté" },
        { title: "L'Institution de l'Eucharistie", fruit: "L'adoration" }
      ]
    }
  },
  pl: {
    title: "Różaniec Święty",
    signOfCross: "W imię Ojca i Syna, i Ducha Świętego. Amen.",
    actOfContrition: "Ach żałuję za me złości, jedynie dla Twej miłości...",
    creed: "Wierzę w Boga, Ojca Wszechmogącego, Stworzyciela nieba i ziemi. I w Jezusa Chrystusa, Syna Jego Jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion. Zstąpił do piekieł, trzeciego dnia zmartwychwstał; wstąpił na niebiosa, siedzi po prawicy Boga, Ojca Wszechmogącego, stamtąd przyjdzie sądzić żywych i umarłych. Wierzę w Ducha Świętego, święty Kościół powszechny, świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen.",
    ourFather: "Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja, jako w niebie tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen.",
    hailMary: "Zdrowaś Maryjo, łaski pełna, Pan z Tobą. Błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
    gloryBe: "Chwała Ojcu i Synowi, i Duchowi Świętemu. Jak była na początku, teraz i zawsze, i na wieki wieków. Amen.",
    fatima: "O mój Jezu, przebacz nam nasze grzechy, zachowaj nas od ognia piekielnego, zaprowadź wszystkie dusze do nieba i dopomóż szczególnie tym, którzy najbardziej potrzebują Twojego miłosierdzia.",
    salveRegina: "Witaj, Królowo, Matko miłosierdzia, życie, słodyczy i nadziejo nasza, witaj! Do Ciebie wołamy wygnańcy, synowie Ewy; do Ciebie wzdychamy jęcząc i płacząc na tym łez padole. Przeto, Orędowniczko nasza, one miłosierne oczy Twoje na nas zwróć, a Jezusa, błogosławiony owoc żywota Twojego, po tym wygnaniu nam okaż. O łaskawa, o litościwa, o słodka Panno Maryjo!",
    litanySummary: "Panie, zmiłuj się nad nami. Chryste, zmiłuj się nad nami. Panie, zmiłuj się nad nami. Święta Maryjo, módl się za nami.",
    mysteries: {
      joyful: [
        { title: "Zwiastowanie NMP", fruit: "Pokora" },
        { title: "Nawiedzenie św. Elżbiety", fruit: "Miłość bliźniego" },
        { title: "Narodzenie Pana Jezusa", fruit: "Ubóstwo" },
        { title: "Ofiarowanie Jezusa", fruit: "Posłuszeństwo" },
        { title: "Odnalezienie Jezusa", fruit: "Radość" }
      ],
      sorrowful: [
        { title: "Modlitwa w Ogrójcu", fruit: "Skrucha" },
        { title: "Biczowanie Pana Jezusa", fruit: "Czystość" },
        { title: "Cierniem Ukoronowanie", fruit: "Odwaga" },
        { title: "Droga Krzyżowa", fruit: "Cierpliwość" },
        { title: "Ukrzyżowanie i Śmierć", fruit: "Zbawienie" }
      ],
      glorious: [
        { title: "Zmartwychwstanie", fruit: "Wiara" },
        { title: "Wniebowstąpienie", fruit: "Nadzieja" },
        { title: "Zesłanie Ducha Świętego", fruit: "Miłość Boga" },
        { title: "Wniebowzięcie NMP", fruit: "Dobra śmierć" },
        { title: "Ukoronowanie NMP", fruit: "Zaufanie do Maryi" }
      ],
      luminous: [
        { title: "Chrzest w Jordanie", fruit: "Otwartość na Ducha Świętego" },
        { title: "Objawienie na Weselu w Kanie", fruit: "Do Jezusa przez Maryję" },
        { title: "Głoszenie Królestwa Bożego", fruit: "Nawrócenie" },
        { title: "Przemienienie na Górze Tabor", fruit: "Świętość" },
        { title: "Ustanowienie Eucharystii", fruit: "Adoracja" }
      ]
    }
  }
};

export const getMysteryOfTheDay = (date: Date): 'joyful' | 'sorrowful' | 'glorious' | 'luminous' => {
  const day = date.getDay(); // 0 = Sunday, 1 = Monday, 2 = Tuesday, etc.
  switch(day) {
    case 1: // Lunes
    case 6: // Sábado
      return 'joyful';
    case 2: // Martes
    case 5: // Viernes
      return 'sorrowful';
    case 4: // Jueves
      return 'luminous';
    case 0: // Domingo
    case 3: // Miércoles
    default:
      return 'glorious';
  }
};
