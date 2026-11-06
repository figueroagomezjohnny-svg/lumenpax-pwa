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
  purityHailMary1?: string;
  purityHailMary2?: string;
  purityHailMary3?: string;
  purityPraise?: string;
  popeIntentionsTitle?: string;
  popeIntentionsDesc?: string;
  closingPrayer?: string;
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
    actOfContrition: "Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Vos quien sois, bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón de haberos ofendido; también me pesa porque podéis castigarme con las penas del infierno. Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.",
    creed: "Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.",
    ourFather: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
    hailMary: "Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
    gloryBe: "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.",
    fatima: "Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia.",
    salveRegina: "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A Ti llamamos los desterrados hijos de Eva; a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María!",
    litanySummary: "Señor, ten piedad. Cristo, ten piedad. Señor, ten piedad. Santa María, Madre de Dios, ruega por nosotros. Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.",
    purityHailMary1: "Dios te salve, María, Hija de Dios Padre, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
    purityHailMary2: "Dios te salve, María, Madre de Dios Hijo, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
    purityHailMary3: "Dios te salve, María, Esposa de Dios Espíritu Santo, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
    purityPraise: "Dios te salve, María, Templo, Trono y Sagrario de la Santísima Trinidad, Virgen concebida sin mancha de pecado original. Amén.",
    popeIntentionsTitle: "Por las intenciones del Santo Padre y la Santa Sede",
    popeIntentionsDesc: "Oramos un Padre Nuestro, un Ave María y un Gloria por las intenciones del Romano Pontífice y por las necesidades de la Iglesia, para alcanzar las santas indulgencias del Santo Rosario.",
    closingPrayer: "Te rogamos nos concedas, Señor Dios nuestro, gozar de continua salud de alma y cuerpo, y por la gloriosa intercesión de la bienaventurada siempre Virgen María, vernos libres de las tristezas presentes y disfrutar de las alegrías eternas. Por Cristo nuestro Señor. Amén.",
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
    actOfContrition: "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, Who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen.",
    creed: "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
    ourFather: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
    hailMary: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    gloryBe: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.",
    fatima: "O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to Heaven, especially those who have most need of your mercy.",
    salveRegina: "Hail, Holy Queen, Mother of Mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve: to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious Advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary! Amen.",
    litanySummary: "Lord, have mercy on us. Christ, have mercy on us. Lord, have mercy on us. Holy Mary, Mother of God, pray for us.",
    purityHailMary1: "Hail Mary, Daughter of God the Father, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    purityHailMary2: "Hail Mary, Mother of God the Son, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    purityHailMary3: "Hail Mary, Spouse of the Holy Spirit, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    purityPraise: "Hail Mary, Temple and Tabernacle of the Most Holy Trinity, Virgin conceived without original sin. Amen.",
    popeIntentionsTitle: "For the Intentions of the Holy Father",
    popeIntentionsDesc: "We pray an Our Father, Hail Mary, and Glory Be for the intentions of the Sovereign Pontiff and the needs of the Church, to gain the plenary indulgence.",
    closingPrayer: "O God, whose only begotten Son, by His life, death, and resurrection, has purchased for us the rewards of eternal life, grant, we beseech Thee, that meditating upon these mysteries of the Most Holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.",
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
    actOfContrition: "Deus meus, ex toto corde paenitet me omnium meorum peccatorum, eaque detestor, quia peccando, non solum poenas a te iuste statutas percurri, sed praesertim quia te offendi, summum bonum, ac dignum qui super omnia diligaris. Ideo firmiter propono, adiuvante gratia tua, de cetero me non peccaturum peccandique occasiones proximas fugiturum. Amen.",
    creed: "Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.",
    ourFather: "Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.",
    hailMary: "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc, et in hora mortis nostrae. Amen.",
    gloryBe: "Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
    fatima: "Domine Iesu, dimitte nobis debita nostra, salva nos ab igne inferiori, perduc in caelum omnes animas, praesertim eas, quae misericordiae tuae maxime indigent.",
    salveRegina: "Salve, Regina, Mater misericordiae, vita, dulcedo, et spes nostra, salve. Ad te clamamus exsules filii Hevae, ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte; et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, O pia, O dulcis Virgo Maria.",
    litanySummary: "Kyrie, eleison. Christe, eleison. Kyrie, eleison. Sancta Maria, ora pro nobis.",
    purityHailMary1: "Ave Maria, Filia Dei Patris, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc, et in hora mortis nostrae. Amen.",
    purityHailMary2: "Ave Maria, Mater Dei Filii, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc, et in hora mortis nostrae. Amen.",
    purityHailMary3: "Ave Maria, Sponsa Spiritus Sancti, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc, et in hora mortis nostrae. Amen.",
    purityPraise: "Ave Maria, Templum et Sacrarium Sanctissimae Trinitatis, Virgo sine labe originali concepta. Amen.",
    popeIntentionsTitle: "Pro intentionibus Summi Pontificis",
    popeIntentionsDesc: "Pater noster, Ave Maria et Gloria pro intentionibus Summi Pontificis et pro necessitatibus Sanctae Matris Ecclesiae ad indulgentias lucrandas.",
    closingPrayer: "Deus, cuius Unigenitus per vitam, mortem et resurrectionem suam nobis salutis aeternae praemia comparavit: concede, quaesumus; ut haec mysteria sacratissimo beatae Mariae Virginis Rosario recolentes, et imitemur quod continent, et quod promittunt assequamur. Per Christum Dominum nostrum. Amen.",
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
    actOfContrition: "Senhor meu Jesus Cristo, Deus e homem verdadeiro, Criador e Redentor meu, por serdes Vós quem sois, sumamente bom e digno de ser amado sobre todas as coisas, e porque Vos amo e estimo, pesa-me, Senhor, de todo o meu coração, de Vos ter ofendido; pesa-me também de ter perdido o céu e merecido o inferno; e proponho firmemente, ajudado com os auxílios da Vossa divina graça, emendar-me e nunca mais Vos tornar a ofender. Espero alcançar o perdão de minhas culpas pela Vossa infinita misericórdia. Amém.",
    creed: "Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor; que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na Santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.",
    ourFather: "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
    hailMary: "Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
    gloryBe: "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.",
    fatima: "Ó meu Jesus, perdoai-nos e livrai-nos do fogo do inferno; levai as almas todas para o céu, e socorrei principalmente as que mais precisarem da vossa misericórdia.",
    salveRegina: "Salve Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eias, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
    litanySummary: "Senhor, tende piedade de nós. Cristo, tende piedade de nós. Senhor, tende piedade de nós. Santa Maria, Mãe de Deus, rogai por nós.",
    purityHailMary1: "Ave Maria, Filha de Deus Pai, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
    purityHailMary2: "Ave Maria, Mãe de Deus Filho, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
    purityHailMary3: "Ave Maria, Esposa de Deus Espírito Santo, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
    purityPraise: "Ave Maria, Templo e Sacrário da Santíssima Trindade, Virgem concebida sem pecado original. Amém.",
    popeIntentionsTitle: "Pelas Intenções do Santo Padre",
    popeIntentionsDesc: "Rezamos um Pai Nosso, uma Ave Maria e um Glória pelas intenções do Sumo Pontífice e pelas necessidades da Santa Igreja, para alcançar as santas indulgências.",
    closingPrayer: "Ó Deus, cujo Filho Unigênito, por sua vida, morte e ressurreição, nos alcançou os prêmios da vida eterna: concedei-nos, nós vo-lo pedimos, que meditando estes mistérios no sacratíssimo Rosário da bem-aventurada Virgem Maria, imitemos o que eles contêm e alcancemos o que prometem. Por Cristo, nosso Senhor. Amém.",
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
    actOfContrition: "Mio Dio, mi pento e mi dolgo con tutto il cuore dei miei peccati, perché peccando ho meritato i tuoi castighi, e molto più perché ho offeso te, infinitamente buono e degno di essere amato sopra ogni cosa. Propongo col tuo santo aiuto di non offenderti mai più e di fuggire le occasioni prossime di peccato. Signore, misericordia, perdonami. Amen.",
    creed: "Io credo in Dio, Padre onnipotente, creatore del cielo e della terra; e in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno risuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente; di là verrà a giudicare i vivi e i morti. Credo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen.",
    ourFather: "Padre nostro, che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen.",
    hailMary: "Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
    gloryBe: "Gloria al Padre e al Figlio e allo Spirito Santo. Come era nel principio, e ora e sempre, nei secoli dei secoli. Amen.",
    fatima: "Gesù mio, perdona le nostre colpe, preservaci dal fuoco dell'inferno, porta in cielo tutte le anime, specialmente le più bisognose della tua misericordia.",
    salveRegina: "Salve, Regina, Madre di misericordia, vita, dolcezza e speranza nostra, salve. A te sospiriamo, gementi e piangenti in questa valle di lacrime. Orsù dunque, avvocata nostra, rivolgi a noi gli occhi tuoi misericordiosi. E mostraci, dopo questo esilio, Gesù, il frutto benedetto del tuo seno. O clemente, o pia, o dolce Vergine Maria.",
    litanySummary: "Signore, pietà. Cristo, pietà. Signore, pietà. Santa Maria, prega per noi.",
    purityHailMary1: "Ave Maria, Figlia di Dio Padre, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
    purityHailMary2: "Ave Maria, Madre di Dio Figlio, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
    purityHailMary3: "Ave Maria, Sposa dello Spirito Santo, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
    purityPraise: "Ave Maria, Tempio e Tabernacolo della Santissima Trinità, Vergine concepita senza macchia di peccato originale. Amen.",
    popeIntentionsTitle: "Per le intenzioni del Sommo Pontefice",
    popeIntentionsDesc: "Preghiamo un Padre Nostro, un'Ave Maria e un Gloria per le intenzioni del Santo Padre e per i bisogni della Chiesa, per l'acquisto delle sante indulgenze.",
    closingPrayer: "O Dio, il cui unico Figlio ci ha acquistato con la sua vita, morte e risurrezione i beni della salvezza eterna, concedi a noi che, meditando questi misteri del Santo Rosario della Beata Vergine Maria, imitiamo ciò che contengono e otteniamo ciò che promettono. Per Cristo nostro Signore. Amen.",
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
    actOfContrition: "Mon Dieu, j'ai un très grand regret de vous avoir offensé, parce que vous êtes infiniment bon, infiniment aimable, et que le péché vous déplaît. Je prends la ferme résolution, avec le secours de votre sainte grâce, de ne plus vous offenser et de faire pénitence. Amen.",
    creed: "Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus-Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d'où il viendra juger les vivants et les morts. Je crois en l'Esprit Saint, à la sainte Église catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen.",
    ourFather: "Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd'hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous laisse pas entrer en tentation, mais délivre-nous du Mal. Amen.",
    hailMary: "Je vous salue, Marie pleine de grâce; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.",
    gloryBe: "Gloire au Père, et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, pour les siècles des siècles. Amen.",
    fatima: "Ô mon Jésus, pardonnez-nous nos péchés, préservez-nous du feu de l'enfer, et conduisez au Ciel toutes les âmes, spécialement celles qui ont le plus besoin de votre miséricorde.",
    salveRegina: "Salut, ô Reine, Mère de miséricorde, notre vie, notre douceur, notre espérance, salut. Enfants d'Ève, exilés, nous crions vers vous. Vers vous nous soupirons, gémissant et pleurant dans cette vallée de larmes. Ô vous, notre avocate, tournez vers nous vos regards miséricordieux. Et après cet exil, montrez-nous Jésus, le fruit béni de vos entrailles. Ô clémente, ô miséricordieuse, ô douce Vierge Marie.",
    litanySummary: "Seigneur, prends pitié. Ô Christ, prends pitié. Seigneur, prends pitié. Sainte Marie, priez pour nous.",
    purityHailMary1: "Je vous salue Marie, Fille de Dieu le Père, pleine de grâce, le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.",
    purityHailMary2: "Je vous salue Marie, Mère de Dieu le Fils, pleine de grâce, le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.",
    purityHailMary3: "Je vous salue Marie, Épouse du Saint-Esprit, pleine de grâce, le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.",
    purityPraise: "Je vous salue Marie, Temple et Tabernacle de la Très Sainte Trinité, Vierge conçue sans le péché originel. Amen.",
    popeIntentionsTitle: "Aux intentions du Souverain Pontife",
    popeIntentionsDesc: "Prions un Notre Père, un Je vous salue Marie et un Gloire au Père pour les intentions du Saint-Père et les nécessités de l'Église, afin d'obtenir les saintes indulgences.",
    closingPrayer: "Dieu, dont le Fils unique, par sa vie, sa mort et sa résurrection, nous a mérité les récompenses du salut éternel : fais-nous la grâce, nous t'en prions, qu'en méditant ces mystères dans le très saint Rosaire de la bienheureuse Vierge Marie, nous imitions ce qu'ils contiennent et obtenions ce qu'ils promettent. Par le Christ notre Seigneur. Amen.",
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
    actOfContrition: "Ach żałuję za me złości, jedynie dla Twej miłości, bądź miłościw mnie grzesznemu, do poprawy dążącemu. Panie Boże, żałuję z całego serca za wszystkie grzechy moje, którymi obraziłem Ciebie, Najwyższe Dobro i Najlepszego Ojca. Postanawiam przy pomocy łaski Twojej unikać wszelkich grzechów i okazji do nich. Amen.",
    creed: "Wierzę w Boga, Ojca Wszechmogącego, Stworzyciela nieba i ziemi. I w Jezusa Chrystusa, Syna Jego Jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion. Zstąpił do piekieł, trzeciego dnia zmartwychwstał; wstąpił na niebiosa, siedzi po prawicy Boga, Ojca Wszechmogącego, stamtąd przyjdzie sądzić żywych i umarłych. Wierzę w Ducha Świętego, święty Kościół powszechny, świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen.",
    ourFather: "Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja, jako w niebie tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen.",
    hailMary: "Zdrowaś Maryjo, łaski pełna, Pan z Tobą. Błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
    gloryBe: "Chwała Ojcu i Synowi, i Duchowi Świętemu. Jak była na początku, teraz i zawsze, i na wieki wieków. Amen.",
    fatima: "O mój Jezu, przebacz nam nasze grzechy, zachowaj nas od ognia piekielnego, zaprowadź wszystkie dusze do nieba i dopomóż szczególnie tym, którzy najbardziej potrzebują Twojego miłosierdzia.",
    salveRegina: "Witaj, Królowo, Matko miłosierdzia, życie, słodyczy i nadziejo nasza, witaj! Do Ciebie wołamy wygnańcy, synowie Ewy; do Ciebie wzdychamy jęcząc i płacząc na tym łez padole. Przeto, Orędowniczko nasza, one miłosierne oczy Twoje na nas zwróć, a Jezusa, błogosławiony owoc żywota Twojego, po tym wygnaniu nam okaż. O łaskawa, o litościwa, o słodka Panno Maryjo!",
    litanySummary: "Panie, zmiłuj się nad nami. Chryste, zmiłuj się nad nami. Panie, zmiłuj się nad nami. Święta Maryjo, módl się za nami.",
    purityHailMary1: "Zdrowaś Maryjo, Córko Boga Ojca, łaski pełna, Pan z Tobą. Błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
    purityHailMary2: "Zdrowaś Maryjo, Matko Boga Syna, łaski pełna, Pan z Tobą. Błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
    purityHailMary3: "Zdrowaś Maryjo, Oblubienico Ducha Świętego, łaski pełna, Pan z Tobą. Błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
    purityPraise: "Zdrowaś Maryjo, Świątynio i Przybytku Trójcy Przenajświętszej, Panno bez zmazy pierworodnej poczęta. Amen.",
    popeIntentionsTitle: "W intencjach Ojca Świętego",
    popeIntentionsDesc: "Ojcze nasz, Zdrowaś Maryjo i Chwała Ojcu w intencjach Ojca Świętego i na potrzeby Kościoła Świętego, dla zyskania odpustów.",
    closingPrayer: "Boże, którego Jednorodzony Syn przez swoje życie, śmierć i zmartwychwstanie wysłużył nam nagrodę wiecznego zbawienia, spraw, prosimy, abyśmy rozważając te tajemnice w świętym Różańcu Najświętszej Maryi Panny, naśladowali to, co zawierają, i osiągnęli to, co obiecują. Przez Chrystusa, Pana naszego. Amen.",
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
  },
  de: {
    title: "Heiliger Rosenkranz",
    signOfCross: "Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.",
    actOfContrition: "Mein Herr und mein Gott, es reut mich von ganzem Herzen, dass ich dich beleidigt habe. Du bist das höchste Gut, und du verdienst meine ganze Liebe. Ich will mich bessern und die Gelegenheiten zur Sünde meiden. Herr, erbarme dich meiner, sei mir gnädig und vergib mir. Amen.",
    creed: "Ich glaube an Gott, den Vater, den Allmächtigen, den Schöpfer des Himmels und der Erde. Und an Jesus Christus, seinen eingeborenen Sohn, unsern Herrn, empfangen durch den Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontius Pilatus, gekreuzigt, gestorben und begraben, hinabgestiegen in das Reich des Todes, am dritten Tage auferstanden von den Toten, aufgefahren in den Himmel; er sitzt zur Rechten Gottes, des allmächtigen Vaters; von dort wird er kommen, zu richten die Lebenden und die Toten. Ich glaube an den Heiligen Geist, die heilige katholische Kirche, Gemeinschaft der Heiligen, Vergebung der Sünden, Auferstehung der Toten und das ewige Leben. Amen.",
    ourFather: "Vater unser im Himmel, geheiligt werde dein Name. Dein Reich komme. Dein Wille geschehe, wie im Himmel so auf Erden. Unser tägliches Brot gib uns heute. Und vergib uns unsere Schuld, wie auch wir vergeben unsern Schuldigern. Und führe uns nicht in Versuchung, sondern erlöse uns von dem Bösen. Amen.",
    hailMary: "Gegrüßet seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen.",
    gloryBe: "Ehre sei dem Vater und dem Sohn und dem Heiligen Geist. Wie im Anfang, so auch jetzt und alle Zeit und in Ewigkeit. Amen.",
    fatima: "O mein Jesus, verzeih uns unsere Sünden, bewahre uns vor dem Feuer der Hölle, führe alle Seelen in den Himmel, besonders jene, die deiner Barmherzigkeit am meisten bedürfen.",
    salveRegina: "Sei gegrüßt, o Königin, Mutter der Barmherzigkeit, unser Leben, unsre Wonne und unsre Hoffnung, sei gegrüßt! Zu dir rufen wir verbannte Kinder Evas; zu dir seufzen wir trauernd und weinend in diesem Tal der Tränen. Wohlan denn, unsre Fürsprecherin, wende deine barmherzigen Augen uns zu, und nach diesem Elend zeige uns Jesus, die gebenedeite Frucht deines Leibes. O gütige, o milde, o süße Jungfrau Maria!",
    litanySummary: "Herr, erbarme dich. Christus, erbarme dich. Herr, erbarme dich. Heilige Maria, bitte für uns. Lamm Gottes, das du hinwegnimmst die Sünde der Welt, verschone uns, o Herr.",
    purityHailMary1: "Gegrüßet seist du, Maria, Tochter Gottes des Vaters, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen.",
    purityHailMary2: "Gegrüßet seist du, Maria, Mutter Gottes des Sohnes, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen.",
    purityHailMary3: "Gegrüßet seist du, Maria, Braut des Heiligen Geistes, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen.",
    purityPraise: "Gegrüßet seist du, Maria, Tempel und Wohnung der Heiligsten Dreifaltigkeit, Jungfrau ohne Erbsünde empfangen. Amen.",
    popeIntentionsTitle: "In den Meinungen des Heiligen Vaters",
    popeIntentionsDesc: "Wir beten ein Vaterunser, Ave Maria und Ehre sei dem Vater in den Meinungen des Heiligen Vaters und für die Anliegen der Kirche zur Gewinnung der Ablässe.",
    closingPrayer: "O Gott, dessen eingeborener Sohn durch sein Leben, seinen Tod und seine Auferstehung uns die Belohnung des ewigen Heils erworben hat: Verleihe uns, wir bitten dich, dass wir, die wir diese Geheimnisse im heiligsten Rosenkranz der seligen Jungfrau Maria betrachten, nachahmen, was sie enthalten, und erlangen, was sie verheißen. Durch Christus, unseren Herrn. Amen.",
    mysteries: {
      joyful: [
        { title: "Die Verkündigung des Herrn", fruit: "Demut" },
        { title: "Die Heimsuchung Mariens", fruit: "Nächstenliebe" },
        { title: "Die Geburt Jesu zu Betlehem", fruit: "Armut im Geiste" },
        { title: "Die Darstellung Jesu im Tempel", fruit: "Reinheit und Gehorsam" },
        { title: "Das Wiederfinden Jesu im Tempel", fruit: "Hingabe an den Willen Gottes" }
      ],
      sorrowful: [
        { title: "Die Todesangst Jesu am Ölberg", fruit: "Reue über die Sünden" },
        { title: "Die Geißelung Jesu", fruit: "Reinheit der Sinne" },
        { title: "Die Dornenkrönung Jesu", fruit: "Mut zum Bekenntnis" },
        { title: "Der Kreuzweg Jesu", fruit: "Geduld im Leiden" },
        { title: "Die Kreuzigung und der Tod Jesu", fruit: "Vergebung und Erlösung" }
      ],
      glorious: [
        { title: "Die Auferstehung Jesu von den Toten", fruit: "Glaube" },
        { title: "Die Himmelfahrt Jesu", fruit: "Hoffnung auf das ewige Leben" },
        { title: "Die Sendung des Heiligen Geistes", fruit: "Liebe zu Gott und den Menschen" },
        { title: "Die Aufnahme Mariens in den Himmel", fruit: "Gnade der Beharrlichkeit" },
        { title: "Die Krönung Mariens im Himmel", fruit: "Vertrauen auf Mariens Fürsprache" }
      ],
      luminous: [
        { title: "Die Taufe Jesu im Jordan", fruit: "Bereitschaft zum Dienst" },
        { title: "Die Selbstoffenbarung bei der Hochzeit zu Kana", fruit: "Vertrauen auf Jesu Wort" },
        { title: "Die Verkündigung des Reiches Gottes", fruit: "Umkehr und Buße" },
        { title: "Die Verklärung Jesu auf dem Berg Tabor", fruit: "Sehnsucht nach der Herrlichkeit" },
        { title: "Die Einsetzung der heiligen Eucharistie", fruit: "Ehrfurcht vor dem Altarssakrament" }
      ]
    }
  },
  tl: {
    title: "Santo Rosaryo",
    signOfCross: "Sa ngalan ng Ama, at ng Anak, at ng Espiritu Santo. Amen.",
    actOfContrition: "Panginoon kong Hesukristo, Diyos at Taong totoo, Gumawa at Sumakop sa akin; pinagsisisihan kong masakit sa tanang loob ko ang dilang pagkakasala ko sa Iyo, dahil sa Ikaw ay Diyos na lubhang mabuti at dapat ibigin nang higit sa lahat. Nagtitika akong matibay na 'di na muling magkakasala sa Iyo, at iiwasan ko ang mga pagkakataong makapagdudulot ng pagkakasala. Patawarin Mo po ako sa tulong ng Iyong biyaya. Amen.",
    creed: "Sumasampalataya ako sa Diyos Amang makapangyarihan sa lahat, na may gawa ng langit at lupa. Sumasampalataya ako kay Hesukristo, iisang Anak ng Diyos, Panginoon nating lahat, nagkatawang-tao Siya lalang ng Espiritu Santo, ipinanganak ni Santa Mariang Birhen. Pinagpakasakit ni Poncio Pilato, ipinako sa krus, namatay, inilibing. Nanaog sa kinaroroonan ng mga yumao, nang may ikatlong araw nabuhay na mag-uli. Umakyat sa langit, naluluklok sa kanan ng Diyos Amang makapangyarihan sa lahat. Doon magmumulang paririto at huhukom sa nangabubuhay at nangamatay na tao. Sumasampalataya naman ako sa Diyos Espiritu Santo, sa banal na Simbahang Katolika, sa kasamahan ng mga banal, sa kapatawaran ng mga kasalanan, sa pagkabuhay na muli ng nangamatay na tao, at sa buhay na walang hanggan. Amen.",
    ourFather: "Ama namin, sumasalangit Ka, sambahin ang ngalan Mo; mapasaamin ang kaharian Mo; sundin ang loob Mo dito sa lupa para nang sa langit. Bigyan Mo kami ngayon ng aming kakanin sa araw-araw; at patawarin Mo kami sa aming mga sala, para nang pagpapatawad namin sa nagkakasala sa amin; at huwag Mo kaming ipahintulot sa tukso, at iadya Mo kami sa lahat ng masama. Amen.",
    hailMary: "Aba Ginoong Maria, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen.",
    gloryBe: "Luwalhati sa Ama, at sa Anak, at sa Espiritu Santo. Kapara noong unang-una, ngayon at magpakailanman, at magpasawalang hanggan. Amen.",
    fatima: "O Hesus ko, patawarin Mo ang aming mga sala, iligtas Mo kami sa apoy ng impyerno, akayin Mo ang lahat ng kaluluwa sa langit, lalong-lalo na ang higit na nangangailangan ng Iyong awa.",
    salveRegina: "Aba Po Santa Mariang Reyna, Ina ng Awa, ikaw ang kabuhayan at katamisan; Aba pinananaligan ka namin. Ikaw nga ang tinatawag namin, pinapanaw na taong anak ni Eva. Ikaw rin ang pinagbubuntuhang-hininga namin ng aming pagtangis dito sa lupang bayang kahapis-hapis. Ay aba, pintakasi ka namin, ilingon mo sa amin ang mga mata mong maawain, at saka kung matapos yaring pagpanaw sa amin, ipakita mo sa amin ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, maawain, maalam at matamis na Birhen.",
    litanySummary: "Panginoon, maawa Ka sa amin. Kristo, maawa Ka sa amin. Panginoon, maawa Ka sa amin. Santa Maria, ipanalangin mo kami. Kordero ng Diyos na nag-aalis ng mga kasalanan ng sanlibutan, maawa Ka sa amin.",
    purityHailMary1: "Aba Ginoong Maria, Anak ng Diyos Ama, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen.",
    purityHailMary2: "Aba Ginoong Maria, Ina ng Diyos Anak, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen.",
    purityHailMary3: "Aba Ginoong Maria, Esposa ng Diyos Espiritu Santo, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen.",
    purityPraise: "Aba Ginoong Maria, Simbahan at Sisidlan ng Kabanal-banalang Santatlo, Birheng ipinaglihi nang walang salang mana. Amen.",
    popeIntentionsTitle: "Para sa mga Intensiyon ng Santo Papa",
    popeIntentionsDesc: "Nagdarasal tayo ng isang Ama Namin, Aba Ginoong Maria at Luwalhati para sa mga intensiyon ng Santo Papa at para sa mga pangangailangan ng Simbahan, upang makamit ang mga indulhensiya.",
    closingPrayer: "O Diyos, na ang bugtong na Anak, sa pamamagitan ng Kanyang buhay, kamatayan, at muling pagkabuhay, ay nagkamit para sa amin ng gantimpala ng buhay na walang hanggan: ipagkaloob Mo po, isinasamo namin, na sa pagninilay ng mga misteryong ito sa kabanal-banalang Rosaryo ng Mahal na Birheng Maria, matularan namin ang kanilang nilalaman at makamtan ang kanilang ipinangako. Alang-alang kay Kristong aming Panginoon. Amen.",
    mysteries: {
      joyful: [
        { title: "Ang Pagbating Birhen", fruit: "Kababaang-loob" },
        { title: "Ang Pagdalaw ni Maria kay Santa Isabel", fruit: "Pag-ibig sa Kapwa" },
        { title: "Ang Pagsilang kay Hesus sa Belen", fruit: "Kahirapan ng Espiritu" },
        { title: "Ang Paghahain kay Hesus sa Templo", fruit: "Kalinisan at Pagsunod" },
        { title: "Ang Pagkatagpo kay Hesus sa Templo", fruit: "Kagalakan sa Paghahanap kay Hesus" }
      ],
      sorrowful: [
        { title: "Ang Pananalangin sa Halamanan ng Getsemani", fruit: "Pagsisisi sa mga Kasalanan" },
        { title: "Ang Paghampas kay Hesus sa Haligi", fruit: "Kalinisan ng Pandama" },
        { title: "Ang Pagpuputong ng Koronang Tinik", fruit: "Kagitingang Moral" },
        { title: "Ang Pagpapasan ng Krus Patungong Kalbaryo", fruit: "Pagtitiis sa Hirap" },
        { title: "Ang Pagkapako at Pagkamatay ni Hesus sa Krus", fruit: "Pagpapatawad at Pagliligtas" }
      ],
      glorious: [
        { title: "Ang Muling Pagkabuhay ni Hesukristo", fruit: "Pananampalataya" },
        { title: "Ang Pag-akyat ni Hesus sa Langit", fruit: "Pag-asa sa Buhay na Walang Hanggan" },
        { title: "Ang Pagbaba ng Espiritu Santo sa mga Apostol", fruit: "Pag-ibig sa Diyos" },
        { title: "Ang Pag-aakyat sa Langit sa Mahal na Birhen", fruit: "Biyaya ng Mabuting Kamatayan" },
        { title: "Ang Pagpuputong ng Korona sa Mahal na Birhen", fruit: "Pagtitiwala sa Panalangin ni Maria" }
      ],
      luminous: [
        { title: "Ang Binyag kay Hesus sa Ilog Jordan", fruit: "Pagsunod sa Kalooban ng Diyos" },
        { title: "Ang Unang Himala sa Kasalan sa Cana", fruit: "Pagtitiwala sa mga Salita ni Hesus" },
        { title: "Ang Pagpapahayag ng Paghahari ng Diyos", fruit: "Pagbabalik-loob" },
        { title: "Ang Pagbabagong-anyo ni Hesus sa Bundok Tabor", fruit: "Pagnanais sa Kabanalan" },
        { title: "Ang Pagtatatag ng Banal na Eukaristiya", fruit: "Pagsamba sa Banal na Sakramento" }
      ]
    }
  },
  ko: {
    "title": "묵주기도",
    "signOfCross": "성부와 성자와 성령의 이름으로. 아멘.",
    "actOfContrition": "오 저의 하느님, 제가 주님을 거슬러 지은 모든 죄를 진심으로 통회하나이다. 주님은 지극히 선하시고 마땅히 모든 사랑과 공경을 받으실 분이시기에 제 죄를 미워하며, 주님의 은총으로 다시는 죄를 짓지 않고 죄의 기회를 멀리하기로 굳게 결심하나이다. 아멘.",
    "creed": "전능하신 천주 성부, 천지의 창조주를 저는 믿나이다. 그 외아들 우리 주 예수 그리스도님, 성령으로 인하여 동정 마리아께 잉태되어 나시고, 본시오 빌라도 통치 아래에서 고난을 받으시고, 십자가에 못 박혀 돌아가시고 묻히셨으며, 저승에 가시어 사흘날에 죽은 이들 가운데에서 부활하시고, 하늘에 올라 전능하신 천주 성부 오른편에 앉아 계시며, 그리로부터 산 이와 죽은 이를 심판하러 오시리라 믿나이다. 성령을 믿으며, 거룩하고 보편된 교회와 모든 성인의 통공을 믿으며, 죄의 용서와 육신의 부활을 믿으며, 영원한 삶을 믿나이다. 아멘.",
    "ourFather": "하늘에 계신 우리 아버지, 아버지의 이름이 거룩히 빛나시며, 아버지의 나라가 오시며, 아버지의 뜻이 하늘에서와 같이 땅에서도 이루어지소서 오늘 저희에게 일용할 양식을 주시고, 저희에게 잘못한 이를 저희가 용서하오니 저희 죄를 용서하시고, 저희를 유혹에 빠지지 않게 하시고, 악에서 구하소서. 아멘.",
    "hailMary": "은총이 가득하신 마리아님, 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘.",
    "gloryBe": "영광이 성부와 성자와 성령께 처음과 같이 이제와 항상 영원히. 아멘.",
    "fatima": "예수님, 저희 죄를 용서하시며, 저희를 지옥 불에서 구하시고, 연옥 영혼들을 돌보시며, 가장 버림받은 영혼들을 돌보소서. 아멘.",
    "salveRegina": "모후이시며 사랑이 넘친 어머니, 우리의 생명, 기쁨, 희망이신 어머니, 당신 우러러 하와의 그 자손들이 눈물을 흘리며 부르짖나이다. 슬픔의 골짜기에서 우리들의 탄식 소리를 들어주소서. 우리들의 주보 성모님, 인자하신 눈으로 우리를 굽어보소서. 귀양살이 끝날 때에 당신의 아들 우리 주 예수님을 뵙게 하소서. 너그러우시고 자애로우시며 오! 아름다우신 동정 마리아님! 천주의 성모님, 저희를 위하여 빌어주시어 그리스도께서 약속하신 영원한 생명을 얻게 하소서. 아멘.",
    "litanySummary": "주님, 자비를 베푸소서. 그리스도님, 자비를 베푸소서. 주님, 자비를 베푸소서. 천주의 성모 마리아님, 저희를 위하여 빌어주소서. 세상의 죄를 없애시는 하느님의 어린양, 주님, 저희를 용서하소서.",
    "purityHailMary1": "성부 하느님의 딸이신 마리아님, 은총이 가득하시니 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다. 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘.",
    "purityHailMary2": "성자 하느님의 어머니이신 마리아님, 은총이 가득하시니 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다. 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘.",
    "purityHailMary3": "성령 하느님의 정배이신 마리아님, 은총이 가득하시니 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다. 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘.",
    "purityPraise": "지극히 거룩하신 삼위일체의 성전이며 감실이신 마리아님, 원죄 없이 잉태되신 동정녀시여, 기뻐하소서. 아멘.",
    "popeIntentionsTitle": "교황님의 지향을 위하여",
    "popeIntentionsDesc": "전대사를 얻기 위하여 교황님의 지향과 교회의 필요를 두고 주님의 기도, 성모송, 영광송을 바칩니다.",
    "closingPrayer": "하느님, 외아드님이 삶과 죽음과 부활로써 저희에게 영원한 구원의 상급을 마련해 주셨나이다. 복되신 동정 마리아의 거룩한 묵주기도로 이 신비들을 묵상하며, 그 안에 담긴 바를 본받고 약속된 바를 얻게 하소서. 우리 주 그리스도를 통하여 비나이다. 아멘.",
    "mysteries": {
      "joyful": [
        {
          "title": "마리아께서 예수님을 잉태하심",
          "fruit": "겸손"
        },
        {
          "title": "마리아께서 엘리사벳을 찾아보심",
          "fruit": "이웃 사랑"
        },
        {
          "title": "마리아께서 예수님을 낳으심",
          "fruit": "마음의 가난"
        },
        {
          "title": "마리아께서 예수님을 성전에 바치심",
          "fruit": "순명과 정결"
        },
        {
          "title": "마리아께서 잃으셨던 예수님을 성전에서 찾으심",
          "fruit": "예수님을 찾는 기쁨"
        }
      ],
      "sorrowful": [
        {
          "title": "예수님께서 우리를 위하여 피땀 흘리심",
          "fruit": "죄에 대한 통회"
        },
        {
          "title": "예수님께서 우리를 위하여 매맞으심",
          "fruit": "정결과 극기"
        },
        {
          "title": "예수님께서 우리를 위하여 가시관 쓰심",
          "fruit": "도덕적 용기"
        },
        {
          "title": "예수님께서 우리를 위하여 십자가 지심",
          "fruit": "인내"
        },
        {
          "title": "예수님께서 우리를 위하여 십자가에 못 박혀 돌아가심",
          "fruit": "용서와 구원"
        }
      ],
      "glorious": [
        {
          "title": "예수님께서 부활하심",
          "fruit": "믿음"
        },
        {
          "title": "예수님께서 승천하심",
          "fruit": "희망"
        },
        {
          "title": "성령께서 강림하심",
          "fruit": "하느님 사랑"
        },
        {
          "title": "마리아께서 하늘에 올림을 받으심",
          "fruit": "선종의 은총"
        },
        {
          "title": "마리아께서 천상 모후의 관을 받으심",
          "fruit": "성모님의 전구에 대한 신뢰"
        }
      ],
      "luminous": [
        {
          "title": "예수님께서 세례 받으심",
          "fruit": "성령께 대한 개방"
        },
        {
          "title": "예수님께서 카나에서 첫 기적을 행하심",
          "fruit": "마리아를 통하여 예수님께로"
        },
        {
          "title": "예수님께서 하느님 나라를 선포하심",
          "fruit": "회개"
        },
        {
          "title": "예수님께서 거룩하게 변모하심",
          "fruit": "성덕에의 열망"
        },
        {
          "title": "예수님께서 성체성사를 제정하심",
          "fruit": "성체 경배"
        }
      ]
    }
  },
  vi: {
    "title": "Kinh Mân Côi",
    "signOfCross": "Nhân danh Cha và Con và Thánh Thần. Amen.",
    "actOfContrition": "Lạy Chúa Giêsu, Chúa con và Đấng Cứu Chuộc con, con hết lòng ăn năn thống hối mọi tội lỗi con đã phạm cho đến nay, vì con đã xúc phạm đến Chúa là Đấng vô cùng nhân lành và đáng mến trên hết mọi sự. Nhờ ơn Chúa giúp, con quyết tâm chừa cải, không dám phạm tội nữa và lánh xa các dịp tội. Amen.",
    "creed": "Tôi tin kính Đức Chúa Trời là Cha phép tắc vô cùng dựng nên trời đất. Tôi tin kính Đức Chúa Giêsu Kitô là Con Một Đức Chúa Cha cùng là Chúa chúng tôi; bởi phép Đức Chúa Thánh Thần mà Người xuống thai, sinh bởi Bà Maria Đồng Trinh: chịu nạn đời quan Phongxiô Philatô, chịu đóng đanh trên cây Thánh Giá, chết và táng xác; xuống ngục tổ tông, ngày thứ ba bởi trong kẻ chết mà sống lại; lên trời ngự bên hữu Đức Chúa Cha phép tắc vô cùng; ngày sau bởi trời lại xuống phán xét kẻ sống và kẻ chết. Tôi tin kính Đức Chúa Thánh Thần. Tôi tin có Hội Thánh hằng có ở khắp thế này, các thánh thông công. Tôi tin phép tha tội. Tôi tin xác loài người ngày sau sống lại. Tôi tin hằng sống vậy. Amen.",
    "ourFather": "Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, nước Cha trị đến, ý Cha thể hiện dưới đất cũng như trên trời Xin Cha cho chúng con hôm nay lương thực hằng ngày, và tha nợ chúng con như chúng con cũng tha kẻ có nợ chúng con. Xin chớ để chúng con sa chước cám dỗ, nhưng cứu chúng con cho khỏi sự dữ. Amen.",
    "hailMary": "Kính mừng Maria đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen.",
    "gloryBe": "Sáng danh Đức Chúa Cha và Đức Chúa Con, và Đức Chúa Thánh Thần Như đã có trước vô cùng và bây giờ và hằng có, và đời đời chẳng cùng. Amen.",
    "fatima": "Lạy Chúa Giêsu, xin tha tội cho chúng con, xin cứu chúng con khỏi sa hỏa ngục, xin đem các linh hồn lên Thiên Đàng, nhất là những linh hồn cần đến lòng Chúa thương xót hơn. Amen.",
    "salveRegina": "Lạy Nữ Vương Mẹ nhân lành làm cho chúng con được sống, được vui, được cậy. Thân lạy Mẹ! Chúng con, con cháu Еva ở chốn khách đày kêu đến cùng Bà; chúng con ở nơi khóc lóc than thở kêu khẩn Bà thương. Hỡi Ôi! Bà là Chúa bầu chúng con, xin ghé mặt thương xem chúng con. Đến sau khỏi đày, xin cho chúng con được thấy Đức Chúa Giêsu con lòng Bà gồm phúc lạ. Ôi khoan thay! Nhân thay! Dịu thay! Thánh Maria trọn đời đồng trinh. Amen.",
    "litanySummary": "Xin Chúa thương xót chúng con. Xin Chúa Kitô thương xót chúng con. Xin Chúa thương xót chúng con. Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con. Lạy Chiên Thiên Chúa, Đấng xóa tội trần gian, xin tha tội cho chúng con.",
    "purityHailMary1": "Kính mừng Maria, Ái Nữ của Đức Chúa Cha, đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ. Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen.",
    "purityHailMary2": "Kính mừng Maria, Mẹ của Đức Chúa Con, đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ. Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen.",
    "purityHailMary3": "Kính mừng Maria, Hiền Thê của Đức Chúa Thánh Thần, đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ. Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen.",
    "purityPraise": "Kính mừng Maria, Đền Thờ và Nhà Tạm của Ba Ngôi Cực Thánh, Trinh Nữ được thụ thai vô nhiễm nguyên tội. Amen.",
    "popeIntentionsTitle": "Cầu theo ý Đức Giáo Hoàng",
    "popeIntentionsDesc": "Chúng ta đọc một Kinh Lạy Cha, một Kinh Kính Mừng và một Kinh Sáng Danh theo ý Đức Giáo Hoàng và các nhu cầu của Hội Thánh để lãnh nhận ơn đại xá.",
    "closingPrayer": "Lạy Chúa, Con Một Chúa đã dùng cuộc sống, sự chết và sự phục sinh của Người mà mua cho chúng con phần thưởng sự sống đời đời; xin ban cho chúng con khi suy niệm các mầu nhiệm Kinh Mân Côi Rất Thánh của Đức Trinh Nữ Maria, biết bắt chước những gì các mầu nhiệm ấy chứa đựng và đạt được những gì các mầu nhiệm ấy hứa ban. Nhờ Đức Kitô Chúa chúng con. Amen.",
    "mysteries": {
      "joyful": [
        {
          "title": "Thiên thần truyền tin cho Đức Bà chịu thai",
          "fruit": "Khiêm nhường"
        },
        {
          "title": "Đức Bà đi viếng Bà Thánh Isave",
          "fruit": "Yêu thương tha nhân"
        },
        {
          "title": "Đức Bà sinh Đức Chúa Giêsu nơi hang đá",
          "fruit": "Tinh thần khó nghèo"
        },
        {
          "title": "Đức Bà dâng Đức Chúa Giêsu trong Đền Thánh",
          "fruit": "Vâng lời và trong sạch"
        },
        {
          "title": "Đức Bà tìm được Đức Chúa Giêsu trong Đền Thánh",
          "fruit": "Niềm vui tìm thấy Chúa Giêsu"
        }
      ],
      "sorrowful": [
        {
          "title": "Đức Chúa Giêsu lo buồn đổ mồ hôi máu",
          "fruit": "Ăn năn tội lỗi"
        },
        {
          "title": "Đức Chúa Giêsu chịu đánh đòn",
          "fruit": "Trong sạch và hãm mình"
        },
        {
          "title": "Đức Chúa Giêsu chịu đội mão gai",
          "fruit": "Can đảm thiêng liêng"
        },
        {
          "title": "Đức Chúa Giêsu vác cây Thánh Giá",
          "fruit": "Nhẫn nại trong đau khổ"
        },
        {
          "title": "Đức Chúa Giêsu chịu chết trên cây Thánh Giá",
          "fruit": "Ơn cứu độ và tha thứ"
        }
      ],
      "glorious": [
        {
          "title": "Đức Chúa Giêsu sống lại",
          "fruit": "Đức tin"
        },
        {
          "title": "Đức Chúa Giêsu lên trời",
          "fruit": "Đức cậy"
        },
        {
          "title": "Đức Chúa Thánh Thần hiện xuống",
          "fruit": "Lòng mến Chúa"
        },
        {
          "title": "Đức Chúa Trời đem Đức Bà lên trời",
          "fruit": "Ơn chết lành"
        },
        {
          "title": "Đức Chúa Trời thưởng Đức Bà trên trời",
          "fruit": "Cậy trông vào Đức Mẹ"
        }
      ],
      "luminous": [
        {
          "title": "Đức Chúa Giêsu chịu phép Rửa tại sông Giođan",
          "fruit": "Mở lòng đón nhận Chúa Thánh Thần"
        },
        {
          "title": "Đức Chúa Giêsu làm phép lạ tại tiệc cưới Cana",
          "fruit": "Đến với Chúa Giêsu qua Mẹ Maria"
        },
        {
          "title": "Đức Chúa Giêsu rao giảng Nước Trời",
          "fruit": "Sám hối ăn năn"
        },
        {
          "title": "Đức Chúa Giêsu biến hình trên núi Tabo",
          "fruit": "Khao khát nên thánh"
        },
        {
          "title": "Đức Chúa Giêsu lập Bí tích Thánh Thể",
          "fruit": "Tôn thờ Thánh Thể"
        }
      ]
    }
  },
  ml: {
    "title": "പരിശുദ്ധ ജപമാല",
    "signOfCross": "പിതാവിന്റെയും പുത്രന്റെയും പരിശുദ്ധാത്മാവിന്റെയും നാമത്തിൽ. ആമ്മേൻ.",
    "actOfContrition": "എന്റെ ദൈവമേ, ഏറ്റവും നല്ലവനും എല്ലാറ്റിനുമുപരി സ്നേഹിക്കപ്പെടുവാൻ യോഗ്യനുമായ അങ്ങേക്കെതിരായി പാപം ചെയ്തുപോയതിനാൽ പൂർണ്ണഹൃദയത്തോടെ ഞാൻ മനസ്തപിക്കുന്നു. അങ്ങയുടെ തിരുവുള്ളത്തെ ദ്രോഹിച്ചതിനാൽ എന്റെ പാപങ്ങളെ ഞാൻ വെറുക്കുന്നു. അങ്ങയുടെ പ്രസാദവരത്തിന്റെ സഹായത്താൽ ഇനിമേൽ പാപം ചെയ്യുകയില്ലെന്നും പാപസാഹചര്യങ്ങളെ ഉപേക്ഷിക്കുമെന്നും ഞാൻ ദൃഢമായി പ്രതിജ്ഞ ചെയ്യുന്നു. ആമ്മേൻ.",
    "creed": "സ്വർഗ്ഗവും ഭൂമിയും സൃഷ്ടിച്ച സർവ്വശക്തനായ പിതാവായ ദൈവത്തിൽ ഞാൻ വിശ്വസിക്കുന്നു. അവിടുത്തെ ഏകപുത്രനും ഞങ്ങളുടെ കർത്താവുമായ ഈശോമിശിഹായിലും ഞാൻ വിശ്വസിക്കുന്നു. ഈ പുത്രൻ പരിശുദ്ധാത്മാവിനാൽ ഗർഭസ്ഥനായി കന്യകാമറിയത്തിൽ നിന്നു പിറന്ന്, പന്തിയോസ് പീലാത്തോസിന്റെ കാലത്ത് പീഡകൾ സഹിച്ച്, കുരിശിൽ തറയ്ക്കപ്പെട്ട്, മരിച്ച് അടക്കപ്പെട്ട്, പാതാളങ്ങളിൽ ഇറങ്ങി, മരിച്ചവരുടെ ഇടയിൽനിന്ന് മൂന്നാം നാൾ ഉയിർത്ത്, സ്വർഗ്ഗത്തിലേയ്ക്കെഴുന്നള്ളി, സർവ്വശക്തനായ പിതാവായ ദൈവത്തിന്റെ വലത്തുഭാഗത്ത് ഇരിക്കുന്നു; അവിടെനിന്ന് ജീവിക്കുന്നവരെയും മരിച്ചവരെയും വിധിക്കാൻ വരുമെന്നും ഞാൻ വിശ്വസിക്കുന്നു. പരിശുദ്ധാത്മാവിലും ഞാൻ വിശ്വസിക്കുന്നു. വിശുദ്ധ കത്തോലിക്കാ സഭയിലും, പുണ്യവാന്മാരുടെ ഐക്യത്തിലും, പാപങ്ങളുടെ മോചനത്തിലും, ശരീരത്തിന്റെ ഉയിർപ്പിലും, നിത്യമായ ജീവിതത്തിലും ഞാൻ വിശ്വസിക്കുന്നു. ആമ്മേൻ.",
    "ourFather": "സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ, അങ്ങയുടെ നാമം പൂജിതമാകണമേ; അങ്ങയുടെ രാജ്യം വരണമേ; അങ്ങയുടെ തിരുമനസ്സ് സ്വർഗ്ഗത്തിലെപ്പോലെ ഭൂമിയിലുമാകണമേ അന്നന്നു വേണ്ട ആഹാരം ഇന്ന് ഞങ്ങൾക്കു തരണമേ; ഞങ്ങളോടു തെറ്റുചെയ്യുന്നവരോട് ഞങ്ങൾ ക്ഷമിക്കുന്നതുപോലെ ഞങ്ങളുടെ തെറ്റുകൾ ഞങ്ങളോടും ക്ഷമിക്കണമേ; ഞങ്ങളെ പ്രലോഭനത്തിൽ ഉൾപ്പെടുത്തരുതേ; തിന്മയിൽനിന്നു ഞങ്ങളെ രക്ഷിക്കണമേ. ആമ്മേൻ.",
    "hailMary": "നന്മനിറഞ്ഞ മറിയമേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ.",
    "gloryBe": "പിതാവിനും പുത്രനും പരിശുദ്ധാത്മാവിനും സ്തുതി ആദിയിലെപ്പോലെ ഇപ്പോഴും എപ്പോഴും എന്നേക്കും. ആമ്മേൻ.",
    "fatima": "ഓ എന്റെ ഈശോയേ, ഞങ്ങളുടെ പാപങ്ങൾ പൊറുക്കേണമേ. നരകാഗ്നിയിൽ നിന്ന് ഞങ്ങളെ രക്ഷിക്കേണമേ. എല്ലാ ആത്മാക്കളെയും വിശിഷ്യാ അങ്ങയുടെ കാരുണ്യം കൂടുതൽ ആവശ്യമുള്ളവരെയും സ്വർഗ്ഗത്തിലേക്ക് ആനയിക്കേണമേ. ആമ്മേൻ.",
    "salveRegina": "പരിശുദ്ധ രാജ്ഞീ, കരുണയുടെ മാതാവേ, സ്വസ്തി! ഞങ്ങളുടെ ജീവനും മാധുര്യവും ശരണവുമേ, സ്വസ്തി! ഹവ്വായുടെ പുറന്തള്ളപ്പെട്ട മക്കളായ ഞങ്ങൾ അങ്ങേ പക്കൽ നിലവിളിക്കുന്നു. കണ്ണുനീരിന്റെ ഈ താഴ്‌വരയിൽ വിങ്ങിപ്പൊട്ടി കരഞ്ഞുകൊണ്ട് അങ്ങേ പക്കൽ ഞങ്ങൾ നെടുവീർപ്പിടുന്നു. ആകയാൽ ഞങ്ങളുടെ മദ്ധ്യസ്ഥേ, അങ്ങയുടെ കരുണയുള്ള കണ്ണുകൾ ഞങ്ങളുടെ നേരെ തിരിക്കണമേ. ഞങ്ങളുടെ ഈ പ്രവാസത്തിനു ശേഷം അങ്ങയുടെ ഉദരത്തിന്റെ അനുഗ്രഹീത ഫലമായ ഈശോയെ ഞങ്ങൾക്കു കാണിച്ചുതരണമേ. കരുണയും വാത്സല്യവും മാധുര്യവും നിറഞ്ഞ കന്യകാമറിയമേ! ആമ്മേൻ.",
    "litanySummary": "കർത്താവേ, കനിയണമേ. മിശിഹായേ, കനിയണമേ. കർത്താവേ, കനിയണമേ. പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, ഞങ്ങൾക്കുവേണ്ടി അപേക്ഷിക്കണമേ. ലോകത്തിന്റെ പാപങ്ങൾ നീക്കുന്ന ദൈവത്തിന്റെ കുഞ്ഞാടേ, കർത്താവേ, ഞങ്ങളുടെ പാപങ്ങൾ പൊറുക്കണമേ.",
    "purityHailMary1": "പിതാവായ ദൈവത്തിന്റെ മകളായ മറിയമേ, നന്മനിറഞ്ഞവളേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു. പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ.",
    "purityHailMary2": "പുത്രനായ ദൈവത്തിന്റെ മാതാവായ മറിയമേ, നന്മനിറഞ്ഞവളേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു. പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ.",
    "purityHailMary3": "പരിശുദ്ധാത്മാവായ ദൈവത്തിന്റെ മണവാട്ടിയായ മറിയമേ, നന്മനിറഞ്ഞവളേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു. പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ.",
    "purityPraise": "പരിശുദ്ധ ത്രിത്വത്തിന്റെ ആലയവും സക്രാരിയുമായ മറിയമേ, ജന്മപാപമില്ലാതെ ഉത്ഭവിച്ച കന്യകയേ, സ്വസ്തി. ആമ്മേൻ.",
    "popeIntentionsTitle": "പരിശുദ്ധ പിതാവിന്റെ നിയോഗങ്ങൾക്കായി",
    "popeIntentionsDesc": "പൂർണ്ണ ദണ്ഡവിമോചനം പ്രാപിക്കുന്നതിനായി പരിശുദ്ധ മാർപാപ്പയുടെ നിയോഗങ്ങൾക്കും തിരുസഭയുടെ ആവശ്യങ്ങൾക്കുമായി ഒരു സ്വർഗ്ഗസ്ഥനായ പിതാവേ, ഒരു നന്മനിറഞ്ഞ മറിയമേ, ഒരു ത്രിത്വസ്തുതി എന്നിവ ചൊല്ലുന്നു.",
    "closingPrayer": "ദൈവമേ, അങ്ങയുടെ ഏകജാതൻ തന്റെ ജീവിതം, മരണം, ഉയിർപ്പ് എന്നിവ വഴി നിത്യരക്ഷയുടെ സമ്മാനങ്ങൾ ഞങ്ങൾക്കായി നേടിത്തന്നുവല്ലോ. പരിശുദ്ധ കന്യകാമറിയത്തിന്റെ ജപമാലയിലെ ഈ രഹസ്യങ്ങൾ ധ്യാനിക്കുന്ന ഞങ്ങൾ, അവ ഉൾക്കൊള്ളുന്നവ അനുകരിക്കുവാനും അവ വാഗ്ദാനം ചെയ്യുന്നവ പ്രാപിക്കുവാനും അനുഗ്രഹം നൽകണമേ എന്ന് ഞങ്ങൾ അപേക്ഷിക്കുന്നു. ഞങ്ങളുടെ കർത്താവായ മിശിഹാ വഴി. ആമ്മേൻ.",
    "mysteries": {
      "joyful": [
        {
          "title": "മംഗളവാർത്ത",
          "fruit": "എളിമ"
        },
        {
          "title": "മറിയം ഏലീശ്വായെ സന്ദർശിക്കുന്നു",
          "fruit": "പരസ്നേഹം"
        },
        {
          "title": "ഈശോയുടെ തിരുപ്പിറവി",
          "fruit": "ആത്മീയ ദാരിദ്ര്യം"
        },
        {
          "title": "ഉണ്ണിയീശോയെ ദേവാലയത്തിൽ സമർപ്പിക്കുന്നു",
          "fruit": "അനുസരണവും വിശുദ്ധിയും"
        },
        {
          "title": "ഉണ്ണിയീശോയെ ദേവാലയത്തിൽ കണ്ടെത്തുന്നു",
          "fruit": "ഈശോയെ കണ്ടെത്തുന്നതിലുള്ള സന്തോഷം"
        }
      ],
      "sorrowful": [
        {
          "title": "ഗെത്സെമനി തോട്ടത്തിലെ രക്തം വിയർക്കൽ",
          "fruit": "പാപങ്ങളെക്കുറിച്ചുള്ള മനസ്താപം"
        },
        {
          "title": "ഈശോ ചമ്മട്ടിയടിയേൽക്കുന്നു",
          "fruit": "ശരീരശുദ്ധി"
        },
        {
          "title": "ഈശോയെ മുൾമുടി ധരിപ്പിക്കുന്നു",
          "fruit": "ധാർമ്മിക ധൈര്യം"
        },
        {
          "title": "ഈശോയുടെ കുരിശുവഹനം",
          "fruit": "ക്ഷമ"
        },
        {
          "title": "ഈശോയുടെ കുരിശുമരണം",
          "fruit": "പാപമോചനവും രക്ഷയും"
        }
      ],
      "glorious": [
        {
          "title": "ഈശോയുടെ ഉയിർപ്പ്",
          "fruit": "വിശ്വാസം"
        },
        {
          "title": "ഈശോയുടെ സ്വർഗ്ഗാരോഹണം",
          "fruit": "പ്രത്യാശ"
        },
        {
          "title": "പരിശുദ്ധാത്മാവിന്റെ ആഗമനം",
          "fruit": "ദൈവസ്നേഹം"
        },
        {
          "title": "പരിശുദ്ധ മറിയത്തിന്റെ സ്വർഗ്ഗാരോപണം",
          "fruit": "നല്ല മരണത്തിനുള്ള കൃപ"
        },
        {
          "title": "പരിശുദ്ധ മറിയത്തിന്റെ കിരീടധാരണം",
          "fruit": "മറിയത്തിന്റെ മാദ്ധ്യസ്ഥ്യത്തിലുള്ള ശരണം"
        }
      ],
      "luminous": [
        {
          "title": "ജോർദ്ദാൻ നദിയിലെ ഈശോയുടെ ജ്ഞാനസ്നാനം",
          "fruit": "പരിശുദ്ധാത്മാവിനോടുള്ള വിധേയത്വം"
        },
        {
          "title": "കാനായിലെ കല്യാണവിരുന്ന്",
          "fruit": "മറിയത്തിലൂടെ ഈശോയിലേക്ക്"
        },
        {
          "title": "ദൈവരാജ്യ പ്രഘോഷണം",
          "fruit": "മാനസാന്തരം"
        },
        {
          "title": "താബോർ മലയിലെ രൂപാന്തരീകരണം",
          "fruit": "വിശുദ്ധിക്കായുള്ള ആഗ്രഹം"
        },
        {
          "title": "പരിശുദ്ധ കുർബാനയുടെ സ്ഥാപനം",
          "fruit": "ദിവ്യകാരുണ്യ ആരാധന"
        }
      ]
    }
  },
  id: {
    "title": "Rosario Suci",
    "signOfCross": "Dalam nama Bapa dan Putra dan Roh Kudus. Amin.",
    "actOfContrition": "Ya Allahku, aku menyesal dengan segenap hati atas semua dosaku, dan aku membenci dosa-dosaku itu karena aku telah menghina Engkau, Tuhan yang Mahabaik dan patut dicintai di atas segala sesuatu. Dengan bantuan rahmat-Mu, aku berniat teguh untuk tidak berbuat dosa lagi dan menghindari segala kesempatan berdosa. Amin.",
    "creed": "Aku percaya akan Allah, Bapa yang Mahakuasa, pencipta langit dan bumi. Dan akan Yesus Kristus, Putra-Nya yang tunggal, Tuhan kita, yang dikandung dari Roh Kudus, dilahirkan oleh Perawan Maria; yang menderita sengsara dalam pemerintahan Pontius Pilatus, disalibkan, wafat, dan dimakamkan; yang turun ke tempat penantian, pada hari ketiga bangkit dari antara orang mati; yang naik ke surga, duduk di sebelah kanan Allah Bapa yang Mahakuasa; dari situ Ia akan datang mengadili orang yang hidup dan yang mati. Aku percaya akan Roh Kudus, Gereja Katolik yang kudus, persekutuan para kudus, pengampunan dosa, kebangkitan badan, kehidupan kekal. Amin.",
    "ourFather": "Bapa kami yang ada di surga, dimuliakanlah nama-Mu. Datanglah kerajaan-Mu. Jadilah kehendak-Mu di atas bumi seperti di dalam surga Berilah kami rezeki pada hari ini, dan ampunilah kesalahan kami, seperti kami pun mengampuni yang bersalah kepada kami. Dan janganlah masukkan kami ke dalam pencobaan, tetapi bebaskanlah kami dari yang jahat. Amin.",
    "hailMary": "Salam Maria, penuh rahmat, Tuhan sertamu, terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus Santa Maria, bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin.",
    "gloryBe": "Kemuliaan kepada Bapa dan Putra dan Roh Kudus Seperti pada permulaan, sekarang, selalu, dan sepanjang segala abad. Amin.",
    "fatima": "Ya Yesus yang baik, ampunilah dosa-dosa kami. Selamatkanlah kami dari api neraka, dan hantarlah segala jiwa ke dalam surga, terlebih jiwa-jiwa yang sangat membutuhkan kerahiman-Mu. Amin.",
    "salveRegina": "Salam, Ya Ratu, Bunda yang berbelas kasih, hidup, hiburan dan harapan kami. Kami semua memanjatkan permohonan, kami amat susah, mengeluh, mengesah dalam lembah duka ini. Ya Ibunda, ya pelindung kami, limpahkanlah kasih sayang-Mu yang besar kepada kami. Dan Yesus, Putra-Mu yang terpuji itu, semoga Kau tunjukkan kepada kami. O Ratu, o Ibu, o Maria Bunda Kristus. Doakanlah kami, ya Santa Bunda Allah, supaya kami dapat menikmati janji Kristus. Amin.",
    "litanySummary": "Tuhan, kasihanilah kami. Kristus, kasihanilah kami. Tuhan, kasihanilah kami. Santa Maria, Bunda Allah, doakanlah kami. Anak Domba Allah, yang menghapus dosa dunia, sayangilah kami, ya Tuhan.",
    "purityHailMary1": "Salam Maria, Putri Allah Bapa, penuh rahmat, Tuhan sertamu. Terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, Bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin.",
    "purityHailMary2": "Salam Maria, Bunda Allah Putra, penuh rahmat, Tuhan sertamu. Terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, Bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin.",
    "purityHailMary3": "Salam Maria, Mempelai Allah Roh Kudus, penuh rahmat, Tuhan sertamu. Terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, Bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin.",
    "purityPraise": "Salam Maria, Bait dan Tabernakel Tritunggal Mahakudus, Perawan yang dikandung tanpa noda dosa asal. Amin.",
    "popeIntentionsTitle": "Untuk Intensi Bapa Suci",
    "popeIntentionsDesc": "Kita mendoakan satu Bapa Kami, Salam Maria, dan Kemuliaan untuk intensi Bapa Suci dan kebutuhan Gereja guna memperoleh indulgensi penuh.",
    "closingPrayer": "Ya Allah, Putra-Mu yang tunggal, dengan hidup, wafat, dan kebangkitan-Nya, telah memperoleh bagi kami ganjaran keselamatan kekal; kami mohon, perkenankanlah kami yang merenungkan misteri-misteri Rosario Tersuci Santa Perawan Maria ini, dapat meneladani apa yang terkandung di dalamnya dan memperoleh apa yang dijanjikannya. Demi Kristus, Tuhan kami. Amin.",
    "mysteries": {
      "joyful": [
        {
          "title": "Maria menerima kabar gembira dari Malaikat Gabriel",
          "fruit": "Kerendahan hati"
        },
        {
          "title": "Maria mengunjungi Elisabet",
          "fruit": "Kasih kepada sesama"
        },
        {
          "title": "Yesus dilahirkan di Betlehem",
          "fruit": "Semangat kemiskinan"
        },
        {
          "title": "Yesus dipersembahkan dalam Bait Allah",
          "fruit": "Ketaatan dan kemurnian"
        },
        {
          "title": "Yesus diketemukan dalam Bait Allah",
          "fruit": "Sukacita menemukan Yesus"
        }
      ],
      "sorrowful": [
        {
          "title": "Yesus berdoa kepada Bapa-Nya dalam sakratul maut",
          "fruit": "Penyesalan atas dosa"
        },
        {
          "title": "Yesus didera",
          "fruit": "Kemurnian dan mati raga"
        },
        {
          "title": "Yesus dimahkotai duri",
          "fruit": "Keberanian moral"
        },
        {
          "title": "Yesus memanggul salib-Nya ke gunung Kalvari",
          "fruit": "Kesabaran"
        },
        {
          "title": "Yesus wafat di salib",
          "fruit": "Pengampunan dan keselamatan"
        }
      ],
      "glorious": [
        {
          "title": "Yesus bangkit dari antara orang mati",
          "fruit": "Iman"
        },
        {
          "title": "Yesus naik ke surga",
          "fruit": "Harapan"
        },
        {
          "title": "Roh Kudus turun atas para Rasul",
          "fruit": "Kasih kepada Allah"
        },
        {
          "title": "Maria diangkat ke surga",
          "fruit": "Rahmat kematian yang bahagia"
        },
        {
          "title": "Maria dimahkotai di surga",
          "fruit": "Kepercayaan pada perantaraan Maria"
        }
      ],
      "luminous": [
        {
          "title": "Yesus dibaptis di Sungai Yordan",
          "fruit": "Keterbukaan kepada Roh Kudus"
        },
        {
          "title": "Yesus menyatakan diri-Nya dalam pesta pernikahan di Kana",
          "fruit": "Menuju Yesus melalui Maria"
        },
        {
          "title": "Yesus memberitakan Kerajaan Allah",
          "fruit": "Pertobatan"
        },
        {
          "title": "Yesus menampakkan kemuliaan-Nya",
          "fruit": "Kerinduan akan kekudusan"
        },
        {
          "title": "Yesus menetapkan Ekaristi",
          "fruit": "Adorasi Ekaristi"
        }
      ]
    }
  },
  sw: {
    "title": "Rozari Takatifu",
    "signOfCross": "Kwa jina la Baba, na la Mwana, na la Roho Mtakatifu. Amina.",
    "actOfContrition": "Mungu wangu, najuta kwa moyo wote kwa sababu ya dhambi zangu zote, na nazichukia kwa sababu zimekuchukiza Wewe, Mungu wangu, uliye mwema kabisa na unayestahili kupendwa kuliko vyote. Nakusudia kwa dhati, kwa msaada wa neema yako, kutotenda dhambi tena na kuepuka nafasi za dhambi. Amina.",
    "creed": "Nasadiki kwa Mungu, Baba Mwenyezi, Muumba mbingu na dunia. Na kwa Yesu Kristo, Mwanae wa pekee, Bwana wetu, aliyetungwa kwa Roho Mtakatifu, akazaliwa na Bikira Maria, akateswa kwa mamlaka ya Ponsyo Pilato, akasulibiwa, akafa, akazikwa, akashuka kuzimu; siku ya tatu akafufuka katika wafu, akapaa mbinguni, amekaa kuume kwa Mungu Baba Mwenyezi, toka huko atakuja kuwahukumu wazima na wafu. Nasadiki kwa Roho Mtakatifu, Kanisa takatifu katoliki, ushirika wa watakatifu, maondoleo ya dhambi, ufufuko wa miili, na uzima wa milele. Amina.",
    "ourFather": "Baba yetu uliye mbinguni, jina lako litukuzwe; ufalme wako ufike, utakalo lifanyike duniani kama mbinguni Utupe leo mkate wetu wa kila siku, utusamehe makosa yetu, kama tunavyowasamehe na sisi waliotukosea. Usitutie katika kishawishi, lakini utuopoe maovuni. Amina.",
    "hailMary": "Salamu Maria, umejaa neema, Bwana yu nawe; umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina.",
    "gloryBe": "Atukuzwe Baba, na Mwana, na Roho Mtakatifu Kama mwanzo, na sasa, na siku zote, na milele. Amina.",
    "fatima": "Ee Yesu wangu, utusamehe dhambi zetu, utukinge na moto wa milele, ongoza roho zote mbinguni, hasa zile zinazohitaji zaidi huruma yako. Amina.",
    "salveRegina": "Salamu Malkia, Mama mwenye huruma, uzima, tulizo na matumaini yetu, salamu. Tunakusihi uhamishoni sisi watoto wa Eva. Tunakulilia tukilalamika na kuhuzunika katika bonde hili la machozi. Haya basi, Mwombezi wetu, utuangalie kwa macho yako ya huruma. Na mwisho wa uhamisho huu utuonyeshe Yesu, mzao mbarikiwa wa tumbo lako. Ee mpole, ee mwema, ee mpendelevu Bikira Maria. Utuombee, ee Mzazi Mtakatifu wa Mungu, tupate kustahili ahadi za Kristo. Amina.",
    "litanySummary": "Bwana utuhurumie. Kristo utuhurumie. Bwana utuhurumie. Maria Mtakatifu, Mama wa Mungu, utuombee. Mwana-Kondoo wa Mungu, uondoaye dhambi za ulimwengu, utusamehe, Ee Bwana.",
    "purityHailMary1": "Salamu Maria, Binti wa Mungu Baba, umejaa neema, Bwana yu nawe. Umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa. Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina.",
    "purityHailMary2": "Salamu Maria, Mama wa Mungu Mwana, umejaa neema, Bwana yu nawe. Umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa. Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina.",
    "purityHailMary3": "Salamu Maria, Bibi Arusi wa Mungu Roho Mtakatifu, umejaa neema, Bwana yu nawe. Umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa. Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina.",
    "purityPraise": "Salamu Maria, Hekalu na Tabernakulo ya Utatu Mtakatifu, Bikira aliyetungwa mimba pasipo dhambi ya asili. Amina.",
    "popeIntentionsTitle": "Kwa Nia za Baba Mtakatifu",
    "popeIntentionsDesc": "Tunasali Baba Yetu, Salamu Maria na Atukuzwe kwa nia za Baba Mtakatifu na mahitaji ya Kanisa ili kupata rehema kamili.",
    "closingPrayer": "Ee Mungu, ambaye Mwanao wa pekee kwa maisha yake, kifo chake na ufufuko wake ametupatia tuzo za uzima wa milele: utujalie, tunakuomba, ili tukitafakari mafumbo haya ya Rozari Takatifu sana ya Bikira Maria Mbarikiwa, tuige yaliyomo na tupate yanayoahidi. Kwa njia ya Kristo Bwana wetu. Amina.",
    "mysteries": {
      "joyful": [
        {
          "title": "Malaika Gabrieli anampasha habari Maria",
          "fruit": "unyenyekevu"
        },
        {
          "title": "Maria anakwenda kumtembelea Elizabeti",
          "fruit": "Upendo kwa jirani"
        },
        {
          "title": "Yesu anazaliwa Betlehemu",
          "fruit": "Umaskini wa roho"
        },
        {
          "title": "Yesu anatolewa Hekaluni",
          "fruit": "Utii na usafi wa moyo"
        },
        {
          "title": "Maria anamkuta Yesu Hekaluni",
          "fruit": "Furaha ya kumkuta Yesu"
        }
      ],
      "sorrowful": [
        {
          "title": "Yesu anatoka jasho la damu bustanini Getsemani",
          "fruit": "Majuto ya dhambi"
        },
        {
          "title": "Yesu anapigwa mijeledi",
          "fruit": "Usafi wa mwili na roho"
        },
        {
          "title": "Yesu anavikwa taji la miiba",
          "fruit": "Ujasiri wa kimaadili"
        },
        {
          "title": "Yesu anachukua Msalaba",
          "fruit": "Uvumilivu"
        },
        {
          "title": "Yesu anakufa Msalabani",
          "fruit": "Msamaha na wokovu"
        }
      ],
      "glorious": [
        {
          "title": "Yesu anafufuka",
          "fruit": "Imani"
        },
        {
          "title": "Yesu anapaa mbinguni",
          "fruit": "Matumaini"
        },
        {
          "title": "Roho Mtakatifu anawashukia Mitume",
          "fruit": "Upendo kwa Mungu"
        },
        {
          "title": "Bikira Maria anapalizwa mbinguni",
          "fruit": "Neema ya kifo chema"
        },
        {
          "title": "Bikira Maria anawekwa kuwa Malkia wa mbingu na nchi",
          "fruit": "Matumaini katika maombezi ya Maria"
        }
      ],
      "luminous": [
        {
          "title": "Yesu anabatizwa katika Mto Yordani",
          "fruit": "Uwazi kwa Roho Mtakatifu"
        },
        {
          "title": "Yesu anageuza maji kuwa divai huko Kana",
          "fruit": "Kwa Yesu kupitia Maria"
        },
        {
          "title": "Yesu anatangaza Ufalme wa Mungu",
          "fruit": "Wongofu"
        },
        {
          "title": "Yesu anageuka sura",
          "fruit": "Tamaa ya utakatifu"
        },
        {
          "title": "Yesu anaweka Ekaristi Takatifu",
          "fruit": "Kuabudu Ekaristi"
        }
      ]
    }
  },
  hr: {
    "title": "Sveta Krunica",
    "signOfCross": "U ime Oca i Sina i Duha Svetoga. Amen.",
    "actOfContrition": "Moj Bože, kajem se od svega srca za sve svoje grijehe i mrzim ih, jer sam griješeći uvrijedio Tebe, koji si neizmjerno dobar i dostojan svake ljubavi. Čvrsto odlučujem, uz pomoć Tvoje milosti, da više neću griješiti i da ću bježati od svake grešne prigode. Amen.",
    "creed": "Vjerujem u Boga, Oca svemogućega, Stvoritelja neba i zemlje. I u Isusa Krista, Sina njegova jedinoga, Gospodina našega, koji je začet po Duhu Svetom, rođen od Marije Djevice, mučen pod Poncijem Pilatom, raspet, umro i pokopan; sašao nad pakao, treći dan uskrsnuo od mrtvih; uzašao na nebesa, sjedi o desnu Boga Oca svemogućega; odonud će doći suditi žive i mrtve. Vjerujem u Duha Svetoga, svetu Crkvu katoličku, općinstvo svetih, oproštenje grijeha, uskrsnuće tijela, život vječni. Amen.",
    "ourFather": "Oče naš, koji jesi na nebesima, sveti se ime tvoje, dođi kraljevstvo tvoje, budi volja tvoja, kako na nebu tako i na zemlji Kruh naš svagdanji daj nam danas, i otpusti nam duge naše, kako i mi otpuštamo dužnicima našim, i ne uvedi nas u napast, nego izbavi nas od zla. Amen.",
    "hailMary": "Zdravo Marijo, milosti puna, Gospodin s tobom, blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen.",
    "gloryBe": "Slava Ocu i Sinu i Duhu Svetomu Kako bijaše na početku, tako i sada i vazda i u vijeke vjekova. Amen.",
    "fatima": "O moj Isuse, oprosti nam naše grijehe, očuvaj nas od paklenoga ognja, dovedi u raj sve duše, osobito one kojima je najpotrebnije tvoje milosrđe. Amen.",
    "salveRegina": "Zdravo Kraljice, Majko milosrđa, živote, slasti i ufanje naše, zdravo. K tebi vapijemo prognani sinovi Evini. K tebi uzdišemo tugujući i plačući u ovoj suznoj dolini. Svrni, dakle, zagovornice naša, one svoje milostive oči na nas te nam poslije ovoga progona pokaži Isusa, blagoslovljeni plod utrobe svoje. O blaga, o mila, o slatka Djevice Marijo! Moli za nas, sveta Bogorodice, da dostojni postanemo obećanja Kristovih. Amen.",
    "litanySummary": "Gospodine, smiluj se. Kriste, smiluj se. Gospodine, smiluj se. Sveta Marijo, Majko Božja, moli za nas. Jaganjče Božji, koji oduzimaš grijehe svijeta, oprosti nam, Gospodine.",
    "purityHailMary1": "Zdravo Marijo, Kćeri Boga Oca, milosti puna, Gospodin s tobom. Blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus. Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen.",
    "purityHailMary2": "Zdravo Marijo, Majko Boga Sina, milosti puna, Gospodin s tobom. Blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus. Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen.",
    "purityHailMary3": "Zdravo Marijo, Zaručnice Duha Svetoga, milosti puna, Gospodin s tobom. Blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus. Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen.",
    "purityPraise": "Zdravo Marijo, Hrame i Svetohranište Presvetoga Trojstva, Djevice bez istočnoga grijeha začeta. Amen.",
    "popeIntentionsTitle": "Na nakanu Svetoga Oca",
    "popeIntentionsDesc": "Molimo Oče naš, Zdravo Marijo i Slava Ocu na nakanu Svetoga Oca i za potrebe Crkve kako bismo zadobili potpuni oprost.",
    "closingPrayer": "Bože, čiji nam je Jedinorođeni Sin svojim životom, smrću i uskrsnućem stekao nagrade vječnoga spasenja, podaj nam, molimo Te, da razmišljajući ova otajstva presvete Krunice Blažene Djevice Marije nasljedujemo što ona sadrže i postignemo što ona obećavaju. Po istom Kristu Gospodinu našem. Amen.",
    "mysteries": {
      "joyful": [
        {
          "title": "Navještenje Gospodinovo",
          "fruit": "Poniznost"
        },
        {
          "title": "Pohod Blažene Djevice Marije Elizabeti",
          "fruit": "Ljubav prema bližnjemu"
        },
        {
          "title": "Rođenje Isusovo u Betlehemu",
          "fruit": "Siromaštvo duhom"
        },
        {
          "title": "Prikazanje Isusovo u Hramu",
          "fruit": "Poslušnost i čistoća"
        },
        {
          "title": "Pronalazak Isusa u Hramu",
          "fruit": "Radost u pronalaženju Isusa"
        }
      ],
      "sorrowful": [
        {
          "title": "Isusova muka u Maslinskom vrtu",
          "fruit": "Kajanje za grijehe"
        },
        {
          "title": "Bičevanje Isusovo",
          "fruit": "Čistoća i mrtvljenje"
        },
        {
          "title": "Krunjenje trnovom krunom",
          "fruit": "Moralna hrabrost"
        },
        {
          "title": "Isus nosi teški križ na Kalvariju",
          "fruit": "Strpljivost u patnji"
        },
        {
          "title": "Raspeće i smrt Isusova na križu",
          "fruit": "Oproštenje i spasenje"
        }
      ],
      "glorious": [
        {
          "title": "Uskrsnuće Gospodina našega Isusa Krista",
          "fruit": "Vjera"
        },
        {
          "title": "Uzašašće Isusovo na nebo",
          "fruit": "Ufanje"
        },
        {
          "title": "Silazak Duha Svetoga na apostole",
          "fruit": "Ljubav prema Bogu"
        },
        {
          "title": "Uznesenje Blažene Djevice Marije na nebo",
          "fruit": "Milost sretne smrti"
        },
        {
          "title": "Krunjenje Blažene Djevice Marije na nebu",
          "fruit": "Pouzdanje u Marijin zagovor"
        }
      ],
      "luminous": [
        {
          "title": "Krštenje Isusovo na rijeci Jordanu",
          "fruit": "Otvorenost Duhu Svetomu"
        },
        {
          "title": "Isusovo samoobjavljenje na svadbi u Kani",
          "fruit": "K Isusu po Mariji"
        },
        {
          "title": "Navještaj Kraljevstva Božjega",
          "fruit": "Obraćenje"
        },
        {
          "title": "Preobraženje Isusovo na gori Taboru",
          "fruit": "Želja za svetošću"
        },
        {
          "title": "Ustanovljenje presvete Euharistije",
          "fruit": "Klanjanje Presvetom Oltarskom Sakramentu"
        }
      ]
    }
  },
  ht: {
    "title": "Sen Wozè",
    "signOfCross": "Nan non Papa a, ak Pitit la, ak Sentespri a. Amèn.",
    "actOfContrition": "Bondye mwen, mwen gen gwo lapenn ak tout kè mwen poutèt tout peche mwen fè, epi mwen rayi yo paske lè mwen peche mwen ofanse ou, ou menm ki tou bon epi ki merite tout lanmou mwen. Mwen pran gwo rezolisyon, avèk sekou gras ou a, pou mwen pa peche ankò epi pou mwen kouri lwen tout okazyon peche. Amèn.",
    "creed": "Mwen kwè nan Bondye, Papa ki gen tout pouvwa, ki kreye syèl la ak tè a. Mwen kwè nan Jezikri, sèl Pitit li a, Granmèt nou an, ki te fèt pa pouvwa Sentespri a, ki te sòti nan vant Mari ki vyèj, ki te soufri anba lòd Pons Pilat, yo te klouwe li sou kwa, li te mouri epi yo te antere li, li te desann kote mò yo ye a, sou twazyèm jou a li te leve soti vivan nan pami mò yo, li te monte nan syèl la, li chita adwat Bondye Papa a ki gen tout pouvwa; se la li va soti pou li vin jije moun ki vivan yo ak moun ki mouri yo. Mwen kwè nan Sentespri a, nan Legliz katolik ki sen an, nan kominyon sen yo, nan padon peche yo, nan leve kò a ap leve soti vivan, ak nan lavi ki p'ap janm fini an. Amèn.",
    "ourFather": "Papa nou ki nan syèl la, se pou yo respekte non ou, se pou yo rekonèt se ou ki wa, se pou volonte ou fèt sou tè a tankou nan syèl la Pen nou bezwen chak jou a, ban nou li jodi a. Padone fòt nou yo, tankou nou menm nou padone moun ki fè nou fòt. Pa kite nou pran nan pyèj, men delivre nou anba tout sa ki mal. Amèn.",
    "hailMary": "Jezi Mari, ou plen gras, Granmèt la avèk ou; ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn.",
    "gloryBe": "Glwa pou Papa a, ak pou Pitit la, ak pou Sentespri a Tankou li te ye nan kòmansman an, kounye a e pou tout tan gen tan. Amèn.",
    "fatima": "O Jezi mwen, padone peche nou yo, prezève nou anba dife lanfè, mennen tout nanm yo nan syèl la, sitou sa yo ki pi bezwen mizèrikòd ou a. Amèn.",
    "salveRegina": "Salve Rèn, Manman mizèrikòd, lavi nou, dousè nou, ak espwa nou, salve. Se nan pye ou nou rele, nou menm pitit Èv ki nan egzil. Se nan pye ou n'ap pouse soupi, n'ap plenn epi n'ap kriye nan vale dlo nan je sa a. Tanpri, ou menm k'ap plede pou nou an, vire je mizèrikòd ou yo sou nou; epi apre egzil sa a, montre nou Jezi, pitit ki beni nan vant ou a. O Mari ki gen bon kè, ki gen kè sansib, o dous Vyèj Mari! Lapriyè pou nou, Manman Bondye ki sen, pou nou kapab merite pwomès Jezikri yo. Amèn.",
    "litanySummary": "Granmèt, gen pitye pou nou. Kris, gen pitye pou nou. Granmèt, gen pitye pou nou. Sent Mari, Manman Bondye, lapriyè pou nou. Mouton Bondye ki wete peche mond lan, padone nou, Granmèt.",
    "purityHailMary1": "Jezi Mari, Pitit Fi Bondye Papa a, ou plen gras, Granmèt la avèk ou. Ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou. Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn.",
    "purityHailMary2": "Jezi Mari, Manman Bondye Pitit la, ou plen gras, Granmèt la avèk ou. Ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou. Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn.",
    "purityHailMary3": "Jezi Mari, Lamarye Bondye Sentespri a, ou plen gras, Granmèt la avèk ou. Ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou. Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn.",
    "purityPraise": "Jezi Mari, Tanp ak Tabènak Trè Sent Trinite a, Vyèj ki te fèt san tach peche orijinèl la. Amèn.",
    "popeIntentionsTitle": "Pou entansyon Pap la",
    "popeIntentionsDesc": "Nou priye yon Papa Nou, yon Jezi Mari ak yon Glwa pou Papa a pou entansyon Sent Papa a ak bezwen Legliz la pou nou resevwa endiljans yo.",
    "closingPrayer": "O Bondye, sèl Pitit ou a, pa lavi li, lanmò li ak rezirèksyon li, te genyen pou nou rekonpans lavi ki p'ap janm fini an: tanpri souple, fè nou menm k'ap medite mistè sa yo nan Wozè ki sen anpil Vyèj Mari ki beni an, nou imite sa ki ladan yo epi nou jwenn sa yo pwomèt la. Pa pouvwa menm Kris la, Granmèt nou an. Amèn.",
    "mysteries": {
      "joyful": [
        {
          "title": "Anonsyasyon Granmèt la",
          "fruit": "Imilite"
        },
        {
          "title": "Vizitasyon Mari kay Elizabèt",
          "fruit": "Lanmou pou pwochen an"
        },
        {
          "title": "Nesans Jezi nan Betleyèm",
          "fruit": "Lespri povrete"
        },
        {
          "title": "Prezantasyon Jezi nan Tanp lan",
          "fruit": "Obeyisans ak pite"
        },
        {
          "title": "Yo jwenn Jezi nan Tanp lan",
          "fruit": "Kè kontan pou jwenn Jezi"
        }
      ],
      "sorrowful": [
        {
          "title": "Agoni Jezi nan Jaden Oliv yo",
          "fruit": "Wègrè pou peche nou yo"
        },
        {
          "title": "Yo bat Jezi ak fwèt",
          "fruit": "Pite kò ak nanm"
        },
        {
          "title": "Yo mete kouwòn pikan sou tèt Jezi",
          "fruit": "Kouraj moral"
        },
        {
          "title": "Jezi pote Kwa a",
          "fruit": "Pasyans nan soufrans"
        },
        {
          "title": "Jezi mouri sou Kwa a",
          "fruit": "Padon ak delivrans"
        }
      ],
      "glorious": [
        {
          "title": "Rezirèksyon Jezi",
          "fruit": "Lafwa"
        },
        {
          "title": "Asansyon Jezi nan syèl la",
          "fruit": "Lesperans"
        },
        {
          "title": "Desant Sentespri a sou Apòt yo",
          "fruit": "Lanmou pou Bondye"
        },
        {
          "title": "Asonpsyon Mari nan syèl la",
          "fruit": "Gras yon bon lanmò"
        },
        {
          "title": "Kouwònman Mari kòm Rèn syèl la ak tè a",
          "fruit": "Konfyans nan lapriyè Mari"
        }
      ],
      "luminous": [
        {
          "title": "Batèm Jezi nan Rivyè Jouden an",
          "fruit": "Kè ouvè pou Sentespri a"
        },
        {
          "title": "Mirak Jezi nan nòs Kana a",
          "fruit": "Ale jwenn Jezi pa mwayen Mari"
        },
        {
          "title": "Jezi pwoklame Wayòm Bondye a",
          "fruit": "Konvèsyon"
        },
        {
          "title": "Transfigirasyon Jezi",
          "fruit": "Dezi pou sentete"
        },
        {
          "title": "Enstitisyon Lekaristi a",
          "fruit": "Adorasyon Lekaristi"
        }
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

export type DivineMercyTexts = {
  title: string;
  openingPrayer: string;
  signOfCross: string;
  ourFather: string;
  hailMary: string;
  creed: string;
  eternalFather: string;
  sorrowfulPassion: string;
  holyGod: string;
  closingPrayer: string;
  jesusITrustInYou: string;
  bloodAndWater: string;
  decades: string[];
};

export const DIVINE_MERCY_PRAYERS: Record<string, DivineMercyTexts> = {
  es: {
    title: "Coronilla de la Divina Misericordia",
    signOfCross: "Por la señal de la Santa Cruz, de nuestros enemigos, líbranos, Señor, Dios nuestro. En el nombre del Padre y del Hijo y del Espíritu Santo. Amén.",
    openingPrayer: "Expiraste, Jesús, pero la fuente de vida brotó para las almas y el mar de misericordia se abrió para el mundo entero. ¡Oh fuente de vida, insondable Misericordia Divina, abarca el mundo entero y derrámate sobre nosotros!",
    ourFather: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
    hailMary: "Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
    creed: "Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.",
    bloodAndWater: "¡Oh Sangre y Agua que brotaste del Corazón de Jesús como una fuente de misericordia para nosotros, en Ti confío!",
    eternalFather: "Padre Eterno, te ofrezco el Cuerpo y la Sangre, el Alma y la Divinidad de Tu amadísimo Hijo, Nuestro Señor Jesucristo, como propiciación de nuestros pecados y los del mundo entero.",
    sorrowfulPassion: "Por Su dolorosa Pasión, ten misericordia de nosotros y del mundo entero.",
    holyGod: "Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero.",
    closingPrayer: "Oh Dios Eterno, en quien la misericordia es infinita y el tesoro de la compasión inagotable, vuelve a nosotros Tu mirada bondadosa y aumenta Tu misericordia en nosotros, para que en los momentos difíciles no desesperemos ni nos desalentemos, sino que con gran confianza nos sometamos a Tu santa voluntad, que es el Amor y la Misericordia mismos. Amén.",
    jesusITrustInYou: "¡Jesús, en Ti confío!",
    decades: [
      "Primera Decena: Ofrecimiento de la Pasión de Cristo",
      "Segunda Decena: Súplica por la Misericordia Divina",
      "Tercera Decena: Reparación por los Pecados del Mundo",
      "Cuarta Decena: Confianza en las Llagas del Redentor",
      "Quinta Decena: Triunfo del Amor Misericordioso"
    ]
  },
  la: {
    title: "Corona Divinae Misericordiae",
    signOfCross: "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
    openingPrayer: "Exspirasti, Iesu, sed fons vitae scaturivit pro animabus, et mare misericordiae apertum est universo mundo. O fons vitae, insondabilis Divina Misericordia, complectere universum mundum et effunde te super nos.",
    ourFather: "Pater noster, qui es in caelis, sanctificetur nomen tuum; adveniat regnum tuum; fiat voluntas tua, sicut in caelo et in terra. Panem nostrum cotidianum da nobis hodie; et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris; et ne nos inducas in tentationem; sed libera nos a malo. Amen.",
    hailMary: "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.",
    creed: "Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.",
    bloodAndWater: "O Sanguis et Aqua, qui profluxisti de Corde Iesu tamquam fons misericordiae pro nobis, in Te confido!",
    eternalFather: "Pater Aeterne, offero tibi Corpus et Sanguinem, Animam et Divinitatem dilectissimi Filii Tui, Domini nostri Jesu Christi, in propitiatione pro peccatis nostris et totius mundi.",
    sorrowfulPassion: "Pro dolorosa Eius Passione, miserere nobis et totius mundi.",
    holyGod: "Sanctus Deus, Sanctus Fortis, Sanctus Immortalis, miserere nobis et totius mundi.",
    closingPrayer: "Deus Aeterne, in quo misericordia est infinita et clementiae thesaurus inexhaustus, respice propitius super nos et multiplica in nobis misericordiam tuam, ut in angustiis non desperemus neque deficiamus, sed cum magna fiducia nos Tuae sanctae voluntati subiciamus, quae est Amor et Misericordia. Amen.",
    jesusITrustInYou: "Iesu, in Te confido!",
    decades: [
      "Prima Decas: Oblatio Passionis Christi",
      "Secunda Decas: Exoratio Divinae Misericordiae",
      "Tertia Decas: Reparatio pro Peccatis Mundi",
      "Quarta Decas: Fiducia in Vulneribus Redemptoris",
      "Quinta Decas: Triumphus Amoris Misericordis"
    ]
  },
  en: {
    title: "Chaplet of Divine Mercy",
    signOfCross: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    openingPrayer: "You expired, Jesus, but the source of life gushed forth for souls, and the ocean of mercy opened up for the whole world. O Fount of Life, unfathomable Divine Mercy, envelop the whole world and empty Yourself out upon us.",
    ourFather: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
    hailMary: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    creed: "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
    bloodAndWater: "O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in You!",
    eternalFather: "Eternal Father, I offer you the Body and Blood, Soul and Divinity of Your dearly beloved Son, Our Lord, Jesus Christ, in atonement for our sins and those of the whole world.",
    sorrowfulPassion: "For the sake of His sorrowful Passion, have mercy on us and on the whole world.",
    holyGod: "Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.",
    closingPrayer: "Eternal God, in whom mercy is endless and the treasury of compassion inexhaustible, look kindly upon us and increase Your mercy in us, that in difficult moments we might not despair nor become despondent, but with great confidence submit ourselves to Your holy will, which is Love and Mercy itself. Amen.",
    jesusITrustInYou: "Jesus, I trust in You!",
    decades: [
      "First Decade: Offering of Christ's Passion",
      "Second Decade: Plea for Divine Mercy",
      "Third Decade: Reparation for World Sins",
      "Fourth Decade: Trust in the Redeemer's Wounds",
      "Fifth Decade: Triumph of Merciful Love"
    ]
  },
  pt: {
    title: "Terço da Divina Misericórdia",
    signOfCross: "Em nome do Pai, e do Filho, e do Espírito Santo. Amém.",
    openingPrayer: "Expirastes, Jesus, mas a fonte de vida brotou para as almas e o mar de misericórdia abriu-se para o mundo inteiro. Ó fonte de vida, insondável Misericórdia Divina, envolvei o mundo inteiro e derramai-Vos sobre nós.",
    ourFather: "Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.",
    hailMary: "Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós pecadores, agora e na hora da nossa morte. Amém.",
    creed: "Creio em Deus Pai todo-poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado, desceu à mansão dos mortos, ressuscitou ao terceiro dia, subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na Santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.",
    bloodAndWater: "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!",
    eternalFather: "Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
    sorrowfulPassion: "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
    holyGod: "Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.",
    closingPrayer: "Deus Eterno, em Quem a misericórdia é infinita e o tesouro da compaixão inesgotável, olhai-nos com bondade e aumentai a Vossa misericórdia em nós, para que nos momentos difíceis não desesperemos nem desanimemos, mas com grande confiança nos submetamos à Vossa santa vontade, que é o Amor e a própria Misericórdia. Amém.",
    jesusITrustInYou: "Jesus, eu confio em Vós!",
    decades: [
      "Primeira Dezena: Oferecimento da Paixão de Cristo",
      "Segunda Dezena: Súplica pela Divina Misericórdia",
      "Terceira Dezena: Reparação pelos Pecados do Mundo",
      "Quarta Dezena: Confiança nas Chagas do Redentor",
      "Quinta Dezena: Triunfo do Amor Misericordioso"
    ]
  },
  it: {
    title: "Coroncina alla Divina Misericordia",
    signOfCross: "Nel nome del Padre, del Figlio e dello Spirito Santo. Amen.",
    openingPrayer: "Tu sei spirato, Gesù, ma la fonte della vita è sgorgata per le anime e il mare della misericordia si è aperto per il mondo intero. O fonte di vita, insondabile Divina Misericordia, avvolgi il mondo intero e riversati su di noi.",
    ourFather: "Padre nostro, che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen.",
    hailMary: "Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
    creed: "Io credo in Dio, Padre onnipotente, Creatore del cielo e della terra. E in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno risuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente: di là verrà a giudicare i vivi e i morti. Credo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen.",
    bloodAndWater: "O Sangue e Acqua che scaturisti dal Cuore di Gesù come sorgente di misericordia per noi, confido in Te!",
    eternalFather: "Eterno Padre, Ti offro il Corpo e il Sangue, l'Anima e la Divinità del Tuo dilettissimo Figlio e Signore nostro Gesù Cristo, in espiazione dei nostri peccati e di quelli del mondo intero.",
    sorrowfulPassion: "Per la Sua dolorosa Passione, abbi misericordia di noi e del mondo intero.",
    holyGod: "Santo Dio, Santo Forte, Santo Immortale, abbi pietà di noi e del mondo intero.",
    closingPrayer: "Dio Eterno, la cui misericordia è infinita e il tesoro della compassione inesauribile, volgi su di noi il Tuo sguardo benevolo e accresci la Tua misericordia in noi, affinché nei momenti difficili non ci disperiamo né ci scoraggiamo, ma con grande fiducia ci sottomettiamo alla Tua santa volontà, che è l'Amore e la stessa Misericordia. Amen.",
    jesusITrustInYou: "Gesù, confido in Te!",
    decades: [
      "Prima Decina: Offerta della Passione di Cristo",
      "Seconda Decina: Supplica per la Divina Misericordia",
      "Terza Decina: Riparazione per i Peccati del Mondo",
      "Quarta Decina: Fiducia nelle Piaghe del Redentore",
      "Quinta Decina: Trionfo dell'Amore Misericordioso"
    ]
  },
  fr: {
    title: "Chapelet de la Divine Miséricorde",
    signOfCross: "Au nom du Père, et du Fils, et du Saint-Esprit. Amen.",
    openingPrayer: "Vous avez expiré, Jésus, mais la source de vie a jailli pour les âmes et l'océan de miséricorde s'est ouvert pour le monde entier. Ô source de vie, insondable Miséricorde Divine, enveloppe le monde entier et répands-Toi sur nous.",
    ourFather: "Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd’hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous laisse pas entrer en tentation, mais délivre-nous du Mal. Amen.",
    hailMary: "Je vous salue Marie, comblée de grâce, le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes, et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous, pauvres pécheurs, maintenant et à l’heure de notre mort. Amen.",
    creed: "Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d’où il viendra juger les vivants et les morts. Je crois en l’Esprit Saint, à la sainte Église catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen.",
    bloodAndWater: "Ô Sang et Eau, qui avez jailli du Cœur de Jésus comme source de miséricorde pour nous, j'ai confiance en Vous !",
    eternalFather: "Père Éternel, je T'offre le Corps et le Sang, l'Âme et la Divinité de Ton Fils bien-aimé, Notre Seigneur Jésus-Christ, en réparation de nos péchés et de ceux du monde entier.",
    sorrowfulPassion: "Par Sa douloureuse Passion, sois miséricordieux pour nous et pour le monde entier.",
    holyGod: "Dieu Saint, Dieu Fort, Dieu Immortel, prends pitié de nous et du monde entier.",
    closingPrayer: "Dieu Éternel, en qui la miséricorde est infinie et le trésor de la compassion inépuisable, regarde-nous avec bienveillance et augmente en nous Ta miséricorde, pour que dans les moments difficiles nous ne désespérions point, mais qu'avec une grande confiance nous nous soumettions à Ta sainte volonté, qui est l'Amour et la Miséricorde même. Amen.",
    jesusITrustInYou: "Jésus, j'ai confiance en Toi !",
    decades: [
      "Première Dizaine : Offrande de la Passion du Christ",
      "Deuxième Dizaine : Supplication pour la Divine Miséricorde",
      "Troisième Dizaine : Réparation pour les Péchés du Monde",
      "Quatrième Dizaine : Confiance dans les Plaies du Rédempteur",
      "Cinquième Dizaine : Triomphe de l'Amour Miséricordieux"
    ]
  },
  pl: {
    title: "Koronka do Miłosierdzia Bożego",
    signOfCross: "W imię Ojca i Syna, i Ducha Świętego. Amen.",
    openingPrayer: "O Jezu, źródło życia wypłynęło dla dusz i otwarło się morze miłosierdzia dla całego świata. O zdroju życia, niezgłębione Miłosierdzie Boże, ogarnij świat cały i wylej się na nas.",
    ourFather: "Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja, jako w niebie tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen.",
    hailMary: "Zdrowaś Maryjo, łaski pełna, Pan z Tobą. Błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
    creed: "Wierzę w Boga, Ojca Wszechmogącego, Stworzyciela nieba i ziemi. I w Jezusa Chrystusa, Syna Jego Jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion. Zstąpił do piekieł, trzeciego dnia zmartwychwstał; wstąpił na niebiosa, siedzi po prawicy Boga, Ojca Wszechmogącego, stamtąd przyjdzie sądzić żywych i umarłych. Wierzę w Ducha Świętego, święty Kościół powszechny, świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen.",
    bloodAndWater: "O Krwi i Wodo, któraś wytrysnęła z Najświętszego Serca Jezusowego jako zdrój miłosierdzia dla nas – ufam Tobie!",
    eternalFather: "Ojcze Przedwieczny, ofiaruję Ci Ciało i Krew, Duszę i Bóstwo najmilszego Syna Twojego, a Pana naszego Jezusa Chrystusa, na przebłaganie za grzechy nasze i całego świata.",
    sorrowfulPassion: "Dla Jego bolesnej męki, miej miłosierdzie dla nas i całego świata.",
    holyGod: "Święty Boże, Święty Mocny, Święty Nieśmiertelny, zmiłuj się nad nami i nad całym światem.",
    closingPrayer: "O Boże Wieczny, w którym miłosierdzie jest niezgłębione, a skarb litości niewyczerpany, wejrzyj na nas łaskawie i pomnóż w nas miłosierdzie swoje, abyśmy w chwilach ciężkich nie rozpaczali i nie upadali na duchu, ale z wielką ufnością poddali się woli Twojej świętej, która jest miłością i miłosierdziem samym. Amen.",
    jesusITrustInYou: "Jezu, ufam Tobie!",
    decades: [
      "Pierwsza Dziesiątka: Ofiarowanie Męki Chrystusa",
      "Druga Dziesiątka: Błaganie o Boże Miłosierdzie",
      "Trzecia Dziesiątka: Wynagrodzenie za Grzechy Świata",
      "Czwarta Dziesiątka: Ufność w Ranach Odkupiciela",
      "Piąta Dziesiątka: Triumf Miłosiernej Miłości"
    ]
  },
  de: {
    title: "Barmherzigkeitsrosenkranz",
    signOfCross: "Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.",
    openingPrayer: "Jesus, du bist verschieden, doch die Quelle des Lebens strömte für die Seelen hervor und ein Meer der Barmherzigkeit tat sich für die ganze Welt auf. O Quelle des Lebens, unbegreifliche göttliche Barmherzigkeit, umfange die ganze Welt und ergieße dich über uns.",
    ourFather: "Vater unser im Himmel, geheiligt werde dein Name. Dein Reich komme. Dein Wille geschehe, wie im Himmel so auf Erden. Unser tägliches Brot gib uns heute. Und vergib uns unsere Schuld, wie auch wir vergeben unsern Schuldigern. Und führe uns nicht in Versuchung, sondern erlöse uns von dem Bösen. Amen.",
    hailMary: "Gegrüßet seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen.",
    creed: "Ich glaube an Gott, den Vater, den Allmächtigen, den Schöpfer des Himmels und der Erde. Und an Jesus Christus, seinen eingeborenen Sohn, unsern Herrn, empfangen durch den Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontius Pilatus, gekreuzigt, gestorben und begraben, hinabgestiegen in das Reich des Todes, am dritten Tage auferstanden von den Toten, aufgefahren in den Himmel; er sitzt zur Rechten Gottes, des allmächtigen Vaters; von dort wird er kommen, zu richten die Lebenden und die Toten. Ich glaube an den Heiligen Geist, die heilige katholische Kirche, Gemeinschaft der Heiligen, Vergebung der Sünden, Auferstehung der Toten und das ewige Leben. Amen.",
    bloodAndWater: "O Blut und Wasser, aus dem Herzen Jesu als Quelle der Barmherzigkeit für uns entströmt, ich vertraue auf Dich!",
    eternalFather: "Padre Eterno, Ewiger Vater, ich opfere Dir auf den Leib und das Blut, die Seele und die Gottheit Deines über alles geliebten Sohnes, unseres Herrn Jesus Christus, zur Sühne für unsere Sünden und die der ganzen Welt.",
    sorrowfulPassion: "Durch Sein schmerzhaftes Leiden hab Erbarmen mit uns und mit der ganzen Welt.",
    holyGod: "Heiliger Gott, heiliger starker Gott, heiliger unsterblicher Gott, hab Erbarmen mit uns und mit der ganzen Welt.",
    closingPrayer: "O ewiger Gott, dessen Barmherzigkeit unendlich und der Schatz des Erbarmens unerschöpflich ist, blicke gnädig auf uns und vermehre in uns Deine Barmherzigkeit, damit wir in schweren Tagen nicht verzweifeln, sondern uns voll Vertrauen Deinem heiligen Willen unterwerfen, der die Liebe und die Barmherzigkeit selbst ist. Amen.",
    jesusITrustInYou: "Jesus, ich vertraue auf Dich!",
    decades: [
      "Erstes Gesätz: Aufopferung des Leidens Christi",
      "Zweites Gesätz: Flehen um die göttliche Barmherzigkeit",
      "Drittes Gesätz: Sühne für die Sünden der Welt",
      "Viertes Gesätz: Vertrauen auf die Wunden des Erlösers",
      "Fünftes Gesätz: Triumph der barmherzigen Liebe"
    ]
  },
  tl: {
    title: "Koronilya sa Banal na Awa",
    signOfCross: "Sa ngalan ng Ama, at ng Anak, at ng Espiritu Santo. Amen.",
    openingPrayer: "Pumanaw Ka, Hesus, subalit ang bukal ng buhay ay umagos para sa mga kaluluwa at ang karagatan ng awa ay bumukas para sa buong daigdig. O Bukal ng Buhay, di-masukat na Banal na Awa, yakapin Mo ang buong daigdig at ibuhos Mo ang Iyong sarili para sa amin.",
    ourFather: "Ama namin, sumasalangit Ka, sambahin ang ngalan Mo; mapasaamin ang kaharian Mo; sundin ang loob Mo dito sa lupa para nang sa langit. Bigyan Mo kami ngayon ng aming kakanin sa araw-araw; at patawarin Mo kami sa aming mga sala, para nang pagpapatawad namin sa nagkakasala sa amin; at huwag Mo kaming ipahintulot sa tukso, at iadya Mo kami sa lahat ng masama. Amen.",
    hailMary: "Aba Ginoong Maria, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat, at pinagpala naman ang iyong anak na si Hesus. Santa Maria, Ina ng Diyos, ipanalangin mo kaming makasalanan, ngayon at kung kami'y mamamatay. Amen.",
    creed: "Sumasampalataya ako sa Diyos Amang makapangyarihan sa lahat, na may gawa ng langit at lupa. Sumasampalataya ako kay Hesukristo, iisang Anak ng Diyos, Panginoon nating lahat, nagkatawang-tao Siya lalang ng Espiritu Santo, ipinanganak ni Santa Mariang Birhen. Pinagpakasakit ni Poncio Pilato, ipinako sa krus, namatay, inilibing. Nanaog sa kinaroroonan ng mga yumao, nang may ikatlong araw nabuhay na mag-uli. Umakyat sa langit, naluluklok sa kanan ng Diyos Amang makapangyarihan sa lahat. Doon magmumulang paririto at huhukom sa nangabubuhay at nangamatay na tao. Sumasampalataya naman ako sa Diyos Espiritu Santo, sa banal na Simbahang Katolika, sa kasamahan ng mga banal, sa kapatawaran ng mga kasalanan, sa pagkabuhay na muli ng nangamatay na tao, at sa buhay na walang hanggan. Amen.",
    bloodAndWater: "O Dugo at Tubig na bumukal mula sa Puso ni Hesus bilang bukal ng awa para sa amin, ako ay nananalig sa Iyo!",
    eternalFather: "Amang Walang Hanggan, iniaalay ko po sa Iyo ang Katawan at Dugo, Kaluluwa at Pagka-Diyos ng Iyong Kinalulugdang Anak, ang aming Panginoong Hesukristo, bilang pambayad-sala sa aming mga kasalanan at sa buong daigdig.",
    sorrowfulPassion: "Alang-alang sa Kanyang kahapis-hapis na Pagpapakasakit, maawa Ka sa amin at sa buong daigdig.",
    holyGod: "Banal na Diyos, Banal na Napangyayari, Banal na Walang Hanggan, maawa Ka sa amin at sa buong daigdig.",
    closingPrayer: "Walang Hanggang Diyos, na ang awa ay walang katapusan at ang kaban ng habag ay hindi nauubos, masuyong tunghayan Mo kami at dagdagan ang Iyong awa sa amin, upang sa mga mahihirap na sandali ay hindi kami mawalan ng pag-asa o panghinaan ng loob, kundi may dakilang pagtitiwala na ipailalim ang aming sarili sa Iyong banal na kalooban, na siyang Pag-ibig at Awa Mismo. Amen.",
    jesusITrustInYou: "Hesus, ako ay nananalig sa Iyo!",
    decades: [
      "Unang Dekada: Pag-aalay ng Pagpapakasakit ni Kristo",
      "Ikalawang Dekada: Pagsusumamo para sa Banal na Awa",
      "Ikatlong Dekada: Pagbabayad-sala para sa mga Kasalanan ng Mundo",
      "Ikaapat na Dekada: Pagtitiwala sa mga Sugat ng Manunubos",
      "Ikalimang Dekada: Tagumpay ng Maawaing Pag-ibig"
    ]
  },
  ko: {
    "title": "하느님 자비의 5단 기도",
    "signOfCross": "성부와 성자와 성령의 이름으로. 아멘.",
    "openingPrayer": "예수님, 당신은 돌아가셨으나 영혼들을 위하여 생명의 샘이 터져 나왔고 온 세상에 자비의 바다가 열렸나이다. 오 생명의 샘이시며 헤아릴 수 없는 하느님의 자비시여, 온 세상을 감싸시고 당신 자신을 저희에게 남김없이 부어주소서.",
    "ourFather": "하늘에 계신 우리 아버지, 아버지의 이름이 거룩히 빛나시며, 아버지의 나라가 오시며, 아버지의 뜻이 하늘에서와 같이 땅에서도 이루어지소서 오늘 저희에게 일용할 양식을 주시고, 저희에게 잘못한 이를 저희가 용서하오니 저희 죄를 용서하시고, 저희를 유혹에 빠지지 않게 하시고, 악에서 구하소서. 아멘.",
    "hailMary": "은총이 가득하신 마리아님, 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며, 태중의 아들 예수님 또한 복되시나이다 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘.",
    "creed": "전능하신 천주 성부, 천지의 창조주를 저는 믿나이다. 그 외아들 우리 주 예수 그리스도님, 성령으로 인하여 동정 마리아께 잉태되어 나시고, 본시오 빌라도 통치 아래에서 고난을 받으시고, 십자가에 못 박혀 돌아가시고 묻히셨으며, 저승에 가시어 사흘날에 죽은 이들 가운데에서 부활하시고, 하늘에 올라 전능하신 천주 성부 오른편에 앉아 계시며, 그리로부터 산 이와 죽은 이를 심판하러 오시리라 믿나이다. 성령을 믿으며, 거룩하고 보편된 교회와 모든 성인의 통공을 믿으며, 죄의 용서와 육신의 부활을 믿으며, 영원한 삶을 믿나이다. 아멘.",
    "bloodAndWater": "저희를 위한 자비의 샘으로 예수님의 성심에서 흘러나온 피와 물이여, 당신께 의탁하나이다!",
    "eternalFather": "영원하신 아버지, 저희와 온 세상의 죄를 보속하는 마음으로 지극히 사랑하시는 아드님 우리 주 예수 그리스도의 몸과 피, 영혼과 신성을 바치나이다.",
    "sorrowfulPassion": "예수님의 수난을 보시어 저희와 온 세상에 자비를 베푸소서.",
    "holyGod": "거룩하신 하느님, 전능하신 하느님, 영원하신 하느님, 저희와 온 세상에 자비를 베푸소서.",
    "closingPrayer": "자비가 끝이 없으시고 동정의 보화가 마르지 않으시는 영원하신 하느님, 저희를 너그러이 굽어보시고 저희 안에 당신의 자비를 더욱 키워주시어, 어려운 순간에도 절망하거나 낙담하지 않고, 사랑과 자비 자체이신 당신의 거룩하신 뜻에 큰 신뢰로 순종하게 하소서. 아멘.",
    "jesusITrustInYou": "예수님, 당신께 의탁하나이다!",
    "decades": [
      "제1단: 그리스도의 수난 봉헌",
      "제2단: 하느님의 자비를 구하는 간구",
      "제3단: 세상의 죄를 위한 보속",
      "제4단: 구세주의 상처에 대한 신뢰",
      "제5단: 자비로운 사랑의 승리"
    ]
  },
  vi: {
    "title": "Chuỗi Kinh Lòng Chúa Thương Xót",
    "signOfCross": "Nhân danh Cha và Con và Thánh Thần. Amen.",
    "openingPrayer": "Lạy Chúa Giêsu, Chúa đã tắt thở, nhưng nguồn sự sống đã tuôn trào cho các linh hồn và đại dương thương xót đã mở ra cho toàn thế giới. Ôi Nguồn Sự Sống, Lòng Thương Xót Chúa khôn dò, xin bao bọc toàn thế giới và đổ tràn trên chúng con.",
    "ourFather": "Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, nước Cha trị đến, ý Cha thể hiện dưới đất cũng như trên trời Xin Cha cho chúng con hôm nay lương thực hằng ngày, và tha nợ chúng con như chúng con cũng tha kẻ có nợ chúng con. Xin chớ để chúng con sa chước cám dỗ, nhưng cứu chúng con cho khỏi sự dữ. Amen.",
    "hailMary": "Kính mừng Maria đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi nay và trong giờ lâm tử. Amen.",
    "creed": "Tôi tin kính Đức Chúa Trời là Cha phép tắc vô cùng dựng nên trời đất. Tôi tin kính Đức Chúa Giêsu Kitô là Con Một Đức Chúa Cha cùng là Chúa chúng tôi; bởi phép Đức Chúa Thánh Thần mà Người xuống thai, sinh bởi Bà Maria Đồng Trinh: chịu nạn đời quan Phongxiô Philatô, chịu đóng đanh trên cây Thánh Giá, chết và táng xác; xuống ngục tổ tông, ngày thứ ba bởi trong kẻ chết mà sống lại; lên trời ngự bên hữu Đức Chúa Cha phép tắc vô cùng; ngày sau bởi trời lại xuống phán xét kẻ sống và kẻ chết. Tôi tin kính Đức Chúa Thánh Thần. Tôi tin có Hội Thánh hằng có ở khắp thế này, các thánh thông công. Tôi tin phép tha tội. Tôi tin xác loài người ngày sau sống lại. Tôi tin hằng sống vậy. Amen.",
    "bloodAndWater": "Ôi Máu và Nước đã tuôn trào từ Trái Tim Chúa Giêsu như thác nguồn thương xót cho chúng con, con tín thác vào Chúa!",
    "eternalFather": "Lạy Cha Hằng Hữu, con xin dâng lên Cha Mình và Máu, Linh Hồn và Thần Tính của Con rất yêu dấu Cha là Đức Giêsu Kitô, Chúa chúng con, để đền vì tội lỗi chúng con và toàn thế giới.",
    "sorrowfulPassion": "Vì cuộc Khổ Nạn đau thương của Chúa Giêsu Kitô, xin Cha thương xót chúng con và toàn thế giới.",
    "holyGod": "Lạy Đấng Chí Thánh, Đấng Toàn Năng, Đấng Bất Tử, xin thương xót chúng con và toàn thế giới.",
    "closingPrayer": "Lạy Chúa Hằng Hữu, lòng thương xót Chúa vô cùng và kho tàng từ bi không bao giờ vơi cạn, xin đoái nhìn chúng con cách nhân từ và gia tăng lòng thương xót Chúa trong chúng con, để trong những lúc khó khăn chúng con không thất vọng hay ngã lòng, nhưng với lòng tín thác lớn lao, chúng con xin vâng theo thánh ý Chúa là Tình Yêu và Lòng Thương Xót tuyệt đối. Amen.",
    "jesusITrustInYou": "Lạy Chúa Giêsu, con tín thác vào Chúa!",
    "decades": [
      "Chục Thứ Nhất: Dâng Cuộc Khổ Nạn của Chúa Kitô",
      "Chục Thứ Hai: Cầu Xin Lòng Thương Xót Chúa",
      "Chục Thứ Ba: Đền Tạ Tội Lỗi Thế Giới",
      "Chục Thứ Tư: Tín Thác vào Năm Dấu Thánh Chúa Cứu Thế",
      "Chục Thứ Năm: Chiến Thắng của Tình Yêu Thương Xót"
    ]
  },
  ml: {
    "title": "ദൈവകരുണയുടെ ജപമാല",
    "signOfCross": "പിതാവിന്റെയും പുത്രന്റെയും പരിശുദ്ധാത്മാവിന്റെയും നാമത്തിൽ. ആമ്മേൻ.",
    "openingPrayer": "ഈശോയേ, അങ്ങ് പ്രാണൻ വെടിഞ്ഞു; എന്നാൽ ആത്മാക്കൾക്കായി ജീവന്റെ ഉറവ പൊട്ടിപ്പുറപ്പെടുകയും ലോകം മുഴുവനുമായി കരുണയുടെ സമുദ്രം തുറക്കപ്പെടുകയും ചെയ്തു. ഓ ജീവന്റെ ഉറവയേ, അഗ്രാഹ്യമായ ദൈവകരുണയേ, ലോകം മുഴുവനെയും ആശ്ലേഷിച്ച് ഞങ്ങളുടെ മേൽ അങ്ങയെത്തന്നെ ചൊരിയണമേ.",
    "ourFather": "സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ, അങ്ങയുടെ നാമം പൂജിതമാകണമേ; അങ്ങയുടെ രാജ്യം വരണമേ; അങ്ങയുടെ തിരുമനസ്സ് സ്വർഗ്ഗത്തിലെപ്പോലെ ഭൂമിയിലുമാകണമേ അന്നന്നു വേണ്ട ആഹാരം ഇന്ന് ഞങ്ങൾക്കു തരണമേ; ഞങ്ങളോടു തെറ്റുചെയ്യുന്നവരോട് ഞങ്ങൾ ക്ഷമിക്കുന്നതുപോലെ ഞങ്ങളുടെ തെറ്റുകൾ ഞങ്ങളോടും ക്ഷമിക്കണമേ; ഞങ്ങളെ പ്രലോഭനത്തിൽ ഉൾപ്പെടുത്തരുതേ; തിന്മയിൽനിന്നു ഞങ്ങളെ രക്ഷിക്കണമേ. ആമ്മേൻ.",
    "hailMary": "നന്മനിറഞ്ഞ മറിയമേ, നിനക്കു സ്വസ്തി! കർത്താവ് നിന്നോടുകൂടെ. സ്ത്രീകളിൽ നീ അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു; നിന്റെ ഉദരഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോടു അപേക്ഷിക്കണമേ. ആമ്മേൻ.",
    "creed": "സ്വർഗ്ഗവും ഭൂമിയും സൃഷ്ടിച്ച സർവ്വശക്തനായ പിതാവായ ദൈവത്തിൽ ഞാൻ വിശ്വസിക്കുന്നു. അവിടുത്തെ ഏകപുത്രനും ഞങ്ങളുടെ കർത്താവുമായ ഈശോമിശിഹായിലും ഞാൻ വിശ്വസിക്കുന്നു. ഈ പുത്രൻ പരിശുദ്ധാത്മാവിനാൽ ഗർഭസ്ഥനായി കന്യകാമറിയത്തിൽ നിന്നു പിറന്ന്, പന്തിയോസ് പീലാത്തോസിന്റെ കാലത്ത് പീഡകൾ സഹിച്ച്, കുരിശിൽ തറയ്ക്കപ്പെട്ട്, മരിച്ച് അടക്കപ്പെട്ട്, പാതാളങ്ങളിൽ ഇറങ്ങി, മരിച്ചവരുടെ ഇടയിൽനിന്ന് മൂന്നാം നാൾ ഉയിർത്ത്, സ്വർഗ്ഗത്തിലേയ്ക്കെഴുന്നള്ളി, സർവ്വശക്തനായ പിതാവായ ദൈവത്തിന്റെ വലത്തുഭാഗത്ത് ഇരിക്കുന്നു; അവിടെനിന്ന് ജീവിക്കുന്നവരെയും മരിച്ചവരെയും വിധിക്കാൻ വരുമെന്നും ഞാൻ വിശ്വസിക്കുന്നു. പരിശുദ്ധാത്മാവിലും ഞാൻ വിശ്വസിക്കുന്നു. വിശുദ്ധ കത്തോലിക്കാ സഭയിലും, പുണ്യവാന്മാരുടെ ഐക്യത്തിലും, പാപങ്ങളുടെ മോചനത്തിലും, ശരീരത്തിന്റെ ഉയിർപ്പിലും, നിത്യമായ ജീവിതത്തിലും ഞാൻ വിശ്വസിക്കുന്നു. ആമ്മേൻ.",
    "bloodAndWater": "ഞങ്ങൾക്കുവേണ്ടി കരുണയുടെ ഉറവയായി ഈശോയുടെ തിരുഹൃദയത്തിൽനിന്ന് ഒഴുകിയിറങ്ങിയ തിരുരക്തമേ, തിരുജലമേ, അങ്ങയിൽ ഞാൻ ശരണപ്പെടുന്നു!",
    "eternalFather": "നിത്യപിതാവേ, ഞങ്ങളുടെയും ലോകം മുഴുവന്റെയും പാപങ്ങളുടെ പരിഹാരത്തിനായി അങ്ങയുടെ വാത്സല്യപുത്രനും ഞങ്ങളുടെ കർത്താവുമായ ഈശോമിശിഹായുടെ തിരുശരീരവും തിരുരക്തവും ആത്മാവും ദൈവത്വവും അങ്ങേയ്ക്ക് ഞാൻ കാഴ്ചവയ്ക്കുന്നു.",
    "sorrowfulPassion": "ഈശോയുടെ അതിദാരുണമായ പീഡാനുഭവത്തെക്കുറിച്ച്, ഞങ്ങളുടെ മേലും ലോകം മുഴുവന്റെ മേലും കരുണയായിരിക്കണമേ.",
    "holyGod": "പരിശുദ്ധനായ ദൈവമേ, പരിശുദ്ധനായ ബലവാനേ, പരിശുദ്ധനായ അമർത്യനേ, ഞങ്ങളുടെ മേലും ലോകം മുഴുവന്റെ മേലും കരുണയായിരിക്കണമേ.",
    "closingPrayer": "കരുണയ്ക്ക് അവസാനമില്ലാത്തവനും അലിവിന്റെ നിധി വറ്റാത്തവനുമായ നിത്യദൈവമേ, ഞങ്ങളുടെ മേൽ കരുണാപൂർവ്വം കടാക്ഷിക്കണമേ. പ്രയാസമേറിയ നിമിഷങ്ങളിൽ ഞങ്ങൾ നിരാശപ്പെടാതെ, സ്നേഹവും കരുണയും തന്നെയായ അങ്ങയുടെ തിരുമനസ്സിന് പൂർണ്ണ ശരണത്തോടെ കീഴ്പ്പെടുവാൻ ഞങ്ങളിൽ അങ്ങയുടെ കരുണ വർദ്ധിപ്പിക്കണമേ. ആമ്മേൻ.",
    "jesusITrustInYou": "ഈശോയേ, അങ്ങയിൽ ഞാൻ ശരണപ്പെടുന്നു!",
    "decades": [
      "ഒന്നാം ദശകം: മിശിഹായുടെ പീഡാനുഭവ സമർപ്പണം",
      "രണ്ടാം ദശകം: ദൈവകരുണയ്ക്കായുള്ള യാചന",
      "മൂന്നാം ദശകം: ലോകപാപങ്ങൾക്കായുള്ള പരിഹാരം",
      "നാലാം ദശകം: രക്ഷകന്റെ തിരുമുറിവുകളിലുള്ള ശരണം",
      "അഞ്ചാം ദശകം: കാരുണ്യസ്നേഹത്തിന്റെ വിജയം"
    ]
  },
  id: {
    "title": "Koronka Kerahiman Ilahi",
    "signOfCross": "Dalam nama Bapa dan Putra dan Roh Kudus. Amin.",
    "openingPrayer": "Ya Yesus, Engkau telah wafat, namun sumber kehidupan telah memancar bagi jiwa-jiwa dan samudra kerahiman telah terbuka bagi seluruh dunia. O Sumber Kehidupan, Kerahiman Ilahi yang tak terselami, naungilah seluruh dunia dan curahkanlah diri-Mu atas kami.",
    "ourFather": "Bapa kami yang ada di surga, dimuliakanlah nama-Mu. Datanglah kerajaan-Mu. Jadilah kehendak-Mu di atas bumi seperti di dalam surga Berilah kami rezeki pada hari ini, dan ampunilah kesalahan kami, seperti kami pun mengampuni yang bersalah kepada kami. Dan janganlah masukkan kami ke dalam pencobaan, tetapi bebaskanlah kami dari yang jahat. Amin.",
    "hailMary": "Salam Maria, penuh rahmat, Tuhan sertamu, terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus Santa Maria, bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin.",
    "creed": "Aku percaya akan Allah, Bapa yang Mahakuasa, pencipta langit dan bumi. Dan akan Yesus Kristus, Putra-Nya yang tunggal, Tuhan kita, yang dikandung dari Roh Kudus, dilahirkan oleh Perawan Maria; yang menderita sengsara dalam pemerintahan Pontius Pilatus, disalibkan, wafat, dan dimakamkan; yang turun ke tempat penantian, pada hari ketiga bangkit dari antara orang mati; yang naik ke surga, duduk di sebelah kanan Allah Bapa yang Mahakuasa; dari situ Ia akan datang mengadili orang yang hidup dan yang mati. Aku percaya akan Roh Kudus, Gereja Katolik yang kudus, persekutuan para kudus, pengampunan dosa, kebangkitan badan, kehidupan kekal. Amin.",
    "bloodAndWater": "O Darah dan Air, yang memancar dari Hati Yesus sebagai sumber kerahiman bagi kami, Engkaulah andalanku!",
    "eternalFather": "Bapa yang Kekal, kupersembahkan kepada-Mu Tubuh dan Darah, Jiwa dan Keallahan Putra-Mu yang terkasih, Tuhan kami Yesus Kristus, sebagai silih atas dosa-dosa kami dan dosa seluruh dunia.",
    "sorrowfulPassion": "Demi sengsara-Nya yang pedih, tunjukkanlah belas kasih-Mu kepada kami dan kepada seluruh dunia.",
    "holyGod": "Allah yang Kudus, Allah yang Perkasa, Allah yang Kekal, kasihanilah kami dan seluruh dunia.",
    "closingPrayer": "Allah yang Kekal, yang kerahiman-Nya tak terbatas dan perbendaharaan belas kasih-Nya tak kunjung habis, pandanglah kami dengan penuh kasih dan tambahkanlah kerahiman-Mu di dalam diri kami, supaya dalam saat-saat sulit kami tidak putus asa atau tawar hati, melainkan dengan kepercayaan besar menyerahkan diri kami kepada kehendak-Mu yang kudus, yaitu Kasih dan Kerahiman itu sendiri. Amin.",
    "jesusITrustInYou": "Yesus, Engkaulah andalanku!",
    "decades": [
      "Dekade Pertama: Persembahan Sengsara Kristus",
      "Dekade Kedua: Permohonan Kerahiman Ilahi",
      "Dekade Ketiga: Silih atas Dosa-dosa Dunia",
      "Dekade Keempat: Kepercayaan pada Luka-luka Sang Penebus",
      "Dekade Kelima: Kemenangan Kasih yang Berbelas Kasih"
    ]
  },
  sw: {
    "title": "Tasbihi ya Huruma ya Mungu",
    "signOfCross": "Kwa jina la Baba, na la Mwana, na la Roho Mtakatifu. Amina.",
    "openingPrayer": "Ulikata roho, Ee Yesu, lakini chemchemi ya uzima ilibubujika kwa ajili ya roho za watu na bahari ya huruma ikafunguliwa kwa ajili ya dunia nzima. Ee Chemchemi ya Uzima, Huruma ya Mungu isiyopimika, ikumbatie dunia nzima na ujimimine juu yetu.",
    "ourFather": "Baba yetu uliye mbinguni, jina lako litukuzwe; ufalme wako ufike, utakalo lifanyike duniani kama mbinguni Utupe leo mkate wetu wa kila siku, utusamehe makosa yetu, kama tunavyowasamehe na sisi waliotukosea. Usitutie katika kishawishi, lakini utuopoe maovuni. Amina.",
    "hailMary": "Salamu Maria, umejaa neema, Bwana yu nawe; umebarikiwa kuliko wanawake wote, na Yesu mzao wa tumbo lako amebarikiwa Maria Mtakatifu, Mama wa Mungu, utuombee sisi wakosefu, sasa na saa ya kufa kwetu. Amina.",
    "creed": "Nasadiki kwa Mungu, Baba Mwenyezi, Muumba mbingu na dunia. Na kwa Yesu Kristo, Mwanae wa pekee, Bwana wetu, aliyetungwa kwa Roho Mtakatifu, akazaliwa na Bikira Maria, akateswa kwa mamlaka ya Ponsyo Pilato, akasulibiwa, akafa, akazikwa, akashuka kuzimu; siku ya tatu akafufuka katika wafu, akapaa mbinguni, amekaa kuume kwa Mungu Baba Mwenyezi, toka huko atakuja kuwahukumu wazima na wafu. Nasadiki kwa Roho Mtakatifu, Kanisa takatifu katoliki, ushirika wa watakatifu, maondoleo ya dhambi, ufufuko wa miili, na uzima wa milele. Amina.",
    "bloodAndWater": "Ee Damu na Maji, vilivyobubujika kutoka Moyoni mwa Yesu kama chemchemi ya huruma kwa ajili yetu, ninakutumainia Wewe!",
    "eternalFather": "Baba wa Milele, ninakutolea Mwili na Damu, Roho na Umungu wa Mwanao mpendwa sana, Bwana wetu Yesu Kristo, kwa ajili ya malipizi ya dhambi zetu na za dunia nzima.",
    "sorrowfulPassion": "Kwa ajili ya Mateso yake makali, utuhurumie sisi na dunia nzima.",
    "holyGod": "Mungu Mtakatifu, Mungu Mwenye Nguvu, Mungu Asiyekufa, utuhurumie sisi na dunia nzima.",
    "closingPrayer": "Mungu wa Milele, ambaye huruma yake haina mwisho na hazina ya wema haina kikomo, ututazame kwa wema na uongeze huruma yako ndani yetu, ili katika nyakati ngumu tusikate tamaa wala kuvunjika moyo, bali kwa matumaini makubwa tujikabidhi kwa mapenzi yako matakatifu, ambayo ni Upendo na Huruma yenyewe. Amina.",
    "jesusITrustInYou": "Yesu, ninakutumainia Wewe!",
    "decades": [
      "Fungu la Kwanza: Sadaka ya Mateso ya Kristo",
      "Fungu la Pili: Dua ya Huruma ya Mungu",
      "Fungu la Tatu: Malipizi ya Dhambi za Dunia",
      "Fungu la Nne: Matumaini katika Madonda ya Mkombozi",
      "Fungu la Tano: Ushindi wa Upendo wenye Huruma"
    ]
  },
  hr: {
    "title": "Krunica Božjeg Milosrđa",
    "signOfCross": "U ime Oca i Sina i Duha Svetoga. Amen.",
    "openingPrayer": "Izdisao si, Isuse, ali je izvor života potekao za duše i otvorilo se more milosrđa za cijeli svijet. O Izvore života, neizmjerno Božje milosrđe, obuhvati cijeli svijet i izlij se na nas.",
    "ourFather": "Oče naš, koji jesi na nebesima, sveti se ime tvoje, dođi kraljevstvo tvoje, budi volja tvoja, kako na nebu tako i na zemlji Kruh naš svagdanji daj nam danas, i otpusti nam duge naše, kako i mi otpuštamo dužnicima našim, i ne uvedi nas u napast, nego izbavi nas od zla. Amen.",
    "hailMary": "Zdravo Marijo, milosti puna, Gospodin s tobom, blagoslovljena ti među ženama i blagoslovljen plod utrobe tvoje, Isus Sveta Marijo, Majko Božja, moli za nas grešnike, sada i na času smrti naše. Amen.",
    "creed": "Vjerujem u Boga, Oca svemogućega, Stvoritelja neba i zemlje. I u Isusa Krista, Sina njegova jedinoga, Gospodina našega, koji je začet po Duhu Svetom, rođen od Marije Djevice, mučen pod Poncijem Pilatom, raspet, umro i pokopan; sašao nad pakao, treći dan uskrsnuo od mrtvih; uzašao na nebesa, sjedi o desnu Boga Oca svemogućega; odonud će doći suditi žive i mrtve. Vjerujem u Duha Svetoga, svetu Crkvu katoličku, općinstvo svetih, oproštenje grijeha, uskrsnuće tijela, život vječni. Amen.",
    "bloodAndWater": "O Krvi i Vodo, što potekoste iz Srca Isusova kao izvor milosrđa za nas, uzdam se u Tebe!",
    "eternalFather": "Vječni Oče, prikazujem Ti Tijelo i Krv, Dušu i Božanstvo Tvoga preljubljenoga Sina, Gospodina našega Isusa Krista, kao zadovoljštinu za grijehe naše i cijeloga svijeta.",
    "sorrowfulPassion": "Po Njegovoj prežalosnoj muci, budi milosrdan nama i cijelomu svijetu.",
    "holyGod": "Sveti Bože, Sveti Jaki, Sveti Besmrtni, smiluj se nama i cijelomu svijetu.",
    "closingPrayer": "Vječni Bože, u kojemu je milosrđe neizmjerno i blago samilosti neiscrpivo, pogledaj milostivo na nas i umnoži u nama svoje milosrđe, da u teškim trenucima ne očajavamo niti klonemo duhom, nego da se s velikim pouzdanjem podložimo Tvojoj svetoj volji, koja je sama Ljubav i Milosrđe. Amen.",
    "jesusITrustInYou": "Isuse, uzdam se u Tebe!",
    "decades": [
      "Prva Desetica: Prikazanje Muke Kristove",
      "Druga Desetica: vapaj za Božje Milosrđe",
      "Treća Desetica: Zadovoljština za Grijehe Svijeta",
      "Četvrta Desetica: Pouzdanje u Rane Otkupiteljeve",
      "Peta Desetica: Pobjeda Milosrdne Ljubavi"
    ]
  },
  ht: {
    "title": "Chaplè Mizèrikòd Divin nan",
    "signOfCross": "Nan non Papa a, ak Pitit la, ak Sentespri a. Amèn.",
    "openingPrayer": "Ou te rann dènye souf ou, Jezi, men sous lavi a te koule pou nanm yo epi lanmè mizèrikòd la te louvri pou tout mond lan. O Sous Lavi, Mizèrikòd Bondye nou pa ka mezire a, anvlope tout mond lan epi vide tèt ou sou nou.",
    "ourFather": "Papa nou ki nan syèl la, se pou yo respekte non ou, se pou yo rekonèt se ou ki wa, se pou volonte ou fèt sou tè a tankou nan syèl la Pen nou bezwen chak jou a, ban nou li jodi a. Padone fòt nou yo, tankou nou menm nou padone moun ki fè nou fòt. Pa kite nou pran nan pyèj, men delivre nou anba tout sa ki mal. Amèn.",
    "hailMary": "Jezi Mari, ou plen gras, Granmèt la avèk ou; ou beni pase tout fanm, epi Jezi, pitit ou pote nan vant ou a, li beni tou Sent Mari, Manman Bondye, lapriyè pou nou menm ki pechè, kounye a ak lè n'ap mouri. Amèn.",
    "creed": "Mwen kwè nan Bondye, Papa ki gen tout pouvwa, ki kreye syèl la ak tè a. Mwen kwè nan Jezikri, sèl Pitit li a, Granmèt nou an, ki te fèt pa pouvwa Sentespri a, ki te sòti nan vant Mari ki vyèj, ki te soufri anba lòd Pons Pilat, yo te klouwe li sou kwa, li te mouri epi yo te antere li, li te desann kote mò yo ye a, sou twazyèm jou a li te leve soti vivan nan pami mò yo, li te monte nan syèl la, li chita adwat Bondye Papa a ki gen tout pouvwa; se la li va soti pou li vin jije moun ki vivan yo ak moun ki mouri yo. Mwen kwè nan Sentespri a, nan Legliz katolik ki sen an, nan kominyon sen yo, nan padon peche yo, nan leve kò a ap leve soti vivan, ak nan lavi ki p'ap janm fini an. Amèn.",
    "bloodAndWater": "O San ak Dlo ki te koule soti nan Kè Jezi tankou yon sous mizèrikòd pou nou, mwen mete konfyans mwen nan Ou!",
    "eternalFather": "Papa ki la pou tout tan, mwen ofri ou Kò ak San, Nanm ak Divinite Pitit ou a ou renmen anpil la, Granmèt nou Jezikri, pou repare peche nou yo ak peche tout mond lan.",
    "sorrowfulPassion": "Poutèt Pasyon li ki te fè l' soufri anpil la, gen mizèrikòd pou nou ak pou tout mond lan.",
    "holyGod": "Bondye ki Sen, Bondye ki gen tout fòs, Bondye ki p'ap janm mouri, gen pitye pou nou ak pou tout mond lan.",
    "closingPrayer": "Bondye ki la pou tout tan, nan ou menm mizèrikòd la pa gen finisman epi trezò konpasyon an p'ap janm fini, gade nou avèk bonte epi ogmante mizèrikòd ou nan nou, pou nan moman difisil yo nou pa dezespere ni dekouraje, men avèk yon gwo konfyans nou soumèt tèt nou anba volonte ou ki sen, ki se Lanmou ak Mizèrikòd la menm. Amèn.",
    "jesusITrustInYou": "Jezi, mwen mete konfyans mwen nan Ou!",
    "decades": [
      "Premye Dizèn: Ofrann Pasyon Kris la",
      "Dezyèm Dizèn: Siplikasyon pou Mizèrikòd Bondye",
      "Twazyèm Dizèn: Reparasyon pou Peche Mond lan",
      "Katriyèm Dizèn: Konfyans nan Blesi Sovè a",
      "Senkyèm Dizèn: Viktwa Lanmou ki gen Mizèrikòd la"
    ]
  }
};

export type PsalmVerse = {
  num: number;
  text: string;
};

export type RefugePsalm = {
  id: 'psalm_91' | 'psalm_23' | 'psalm_51' | 'psalm_121' | 'psalm_130';
  number: number;
  vulgateNumber: number;
  latinTitle: string;
  title: string;
  subtitle: string;
  audioKey: 'psalm_91' | 'psalm_23' | 'psalm_51' | 'psalm_121' | 'psalm_130';
  antiphon: string;
  verses: PsalmVerse[];
};

export const REFUGE_PSALMS: Record<string, RefugePsalm[]> = {
  es: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Salmo 91 (90)",
      subtitle: "Protección bajo las alas del Altísimo",
      audioKey: "psalm_91",
      antiphon: "A sus ángeles ha dado órdenes para que te guarden en todos tus caminos.",
      verses: [
        { num: 1, text: "Tú que habitas al amparo del Altísimo, que vives a la sombra del Omnipotente, di al Señor: «Refugio mío, alcázar mío, Dios mío, en quien confío»." },
        { num: 2, text: "Él te librará de la red del cazador, de la peste funesta. Te cubrirá con sus plumas, bajo sus alas te refugiarás: su brazo es escudo y armadura." },
        { num: 3, text: "No temerás el espanto nocturno, ni la flecha que vuela de día, ni la peste que se desliza en las tinieblas, ni la epidemia que devasta a mediodía." },
        { num: 4, text: "Caerán a tu izquierda mil, diez mil a tu derecha; a ti no te alcanzará. Con tus ojos mirarás y verás la recompensa de los malvados." },
        { num: 5, text: "Porque hiciste del Señor tu refugio, al Altísimo pusiste por tu morada, no te sobrevendrá ningún mal, ni la plaga se acercará a tu tienda." },
        { num: 6, text: "Porque a sus ángeles ha dado órdenes para que te guarden en todos tus caminos. En sus manos te llevarán, para que tu pie no tropiece en la piedra." },
        { num: 7, text: "Caminarás sobre áspides y víboras, pisotearás leones y dragones." },
        { num: 8, text: "«Se puso junto a mí: lo libraré; lo protegeré porque conoce mi nombre. Me invocará y lo escucharé; estaré con él en la tribulación, lo defenderé, lo glorificaré. Lo saciaré de largos días y le haré ver mi salvación»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Salmo 23 (22)",
      subtitle: "El Señor es mi Pastor",
      audioKey: "psalm_23",
      antiphon: "El Señor es mi pastor, nada me falta; en verdes praderas me hace recostar.",
      verses: [
        { num: 1, text: "El Señor es mi pastor, nada me falta: en verdes praderas me hace recostar; me conduce hacia fuentes tranquilas y repara mis fuerzas." },
        { num: 2, text: "Me guía por el sendero justo, por el honor de su nombre. Aunque camine por valles oscuros, nada temo, porque tú vas conmigo: tu vara y tu cayado me dan seguridad." },
        { num: 3, text: "Preparas una mesa ante mí, enfrente de mis enemigos; me unges la cabeza con perfume, y mi copa rebosa." },
        { num: 4, text: "Tu bondad y tu misericordia me acompañan todos los días de mi vida, y habitaré en la casa del Señor por años sin término." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Salmo 51 (50)",
      subtitle: "Miserere — Arrepentimiento y misericordia",
      audioKey: "psalm_51",
      antiphon: "Misericordia, Dios mío, por tu bondad; por tu inmensa compasión borra mi culpa.",
      verses: [
        { num: 1, text: "Misericordia, Dios mío, por tu bondad; por tu inmensa compasión borra mi culpa; lava del todo mi delito, limpia mi pecado." },
        { num: 2, text: "Pues yo reconozco mi culpa, tengo siempre presente mi pecado. Contra ti, contra ti solo pequé, cometí la maldad que aborreces." },
        { num: 3, text: "Te gusta un corazón sincero, y en mi interior me inculcas sabiduría. Rocíame con el hisopo y quedaré limpio; lávame y quedaré más blanco que la nieve." },
        { num: 4, text: "Hazme oír el gozo y la alegría, que se alegren los huesos quebrantados. Aparta de mi pecado tu vista, borra en mí toda culpa." },
        { num: 5, text: "¡Oh Dios!, crea en mí un corazón puro, renuévame por dentro con espíritu firme; no me arrojes lejos de tu rostro, no me quites tu santo espíritu." },
        { num: 6, text: "Devuélveme la alegría de tu salvación, afiánzame con espíritu generoso. Señor, me abrirás los labios, y mi boca proclamará tu alabanza." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Salmo 121 (120)",
      subtitle: "El auxilio me viene del Señor",
      audioKey: "psalm_121",
      antiphon: "El auxilio me viene del Señor, que hizo el cielo y la tierra.",
      verses: [
        { num: 1, text: "Levanto mis ojos a los montes: ¿de dónde me vendrá el auxilio? El auxilio me viene del Señor, que hizo el cielo y la tierra." },
        { num: 2, text: "No permitirá que resbale tu pie, tu guardián no duerme; no duerme ni reposa el guardián de Israel." },
        { num: 3, text: "El Señor te guarda a su sombra, está a tu derecha; de día el sol no te hará daño, ni la luna de noche." },
        { num: 4, text: "El Señor te guarda de todo mal, él guarda tu alma; el Señor guarda tus entradas y salidas, ahora y por siempre." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Salmo 130 (129)",
      subtitle: "De Profundis — Clamor en la angustia y por los difuntos",
      audioKey: "psalm_130",
      antiphon: "Desde lo hondo a ti grito, Señor; Señor, escucha mi voz.",
      verses: [
        { num: 1, text: "Desde lo hondo a ti grito, Señor; Señor, escucha mi voz; estén tus oídos atentos a la voz de mi súplica." },
        { num: 2, text: "Si llevas cuenta de los delitos, Señor, ¿quién podrá resistir? Pero de ti procede el perdón, y así infundes respeto." },
        { num: 3, text: "Mi alma espera en el Señor, espera en su palabra; mi alma aguarda al Señor, más que el centinela la aurora." },
        { num: 4, text: "Aguarde Israel al Señor, como el centinela la aurora; porque del Señor viene la misericordia, la redención copiosa; y él redimirá a Israel de todos sus delitos." }
      ]
    }
  ],
  la: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Psalmus 91 (90)",
      subtitle: "Protectio sub alis Altissimi",
      audioKey: "psalm_91",
      antiphon: "Angelis suis mandavit de te, ut custodiant te in omnibus viis tuis.",
      verses: [
        { num: 1, text: "Qui habitat in adiutorio Altissimi, in protectione Dei caeli commorabitur. Dicet Domino: «Susceptor meus es tu et refugium meum: Deus meus, sperabo in eum»." },
        { num: 2, text: "Quoniam ipse liberavit me de laqueo venantium et a verbo aspero. Scapulis suis obumbrabit tibi, et sub pennis eius sperabis: scutum et lorica veritas eius." },
        { num: 3, text: "Non timebis a timore nocturno, a sagitta volante in die, a negotio perambulante in tenebris, ab incursu et daemonio meridiano." },
        { num: 4, text: "Cadent a latere tuo mille, et decem milia a dextris tuis; ad te autem non appropinquabit. Verumtamen oculis tuis considerabis et retributionem peccatorum videbis." },
        { num: 5, text: "Quoniam tu es, Domine, spes mea; Altissimum posuisti refugium tuum. Non accedet ad te malum, et flagellum non appropinquabit tabernaculo tuo." },
        { num: 6, text: "Quoniam angelis suis mandavit de te, ut custodiant te in omnibus viis tuis. In manibus portabunt te, ne forte offendas ad lapidem pedem tuum." },
        { num: 7, text: "Super aspidem et basiliscum ambulabis, et conculcabis leonem et draconem." },
        { num: 8, text: "«Quoniam in me speravit, liberabo eum; protegam eum, quoniam cognovit nomen meum. Clamabit ad me, et ego exaudiam eum; cum ipso sum in tribulatione: eripiam eum et glorificabo eum. Longitudine dierum replebo eum, et ostendam illi salutare meum»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Psalmus 23 (22)",
      subtitle: "Dominus regit me et nihil mihi deerit",
      audioKey: "psalm_23",
      antiphon: "Dominus pascit me, nihil mihi deerit: in pascuis virentibus me collocavit.",
      verses: [
        { num: 1, text: "Dominus pascit me, et nihil mihi deerit: in pascuis virentibus me collocavit, super aquas quietis eduxit me, animam meam refecit." },
        { num: 2, text: "Deduxit me super semitas iustitiae propter nomen suum. Nam et si ambulavero in valle umbrae mortis, non timebo mala, quoniam tu mecum es: virga tua et baculus tuus, ipsa me consolata sunt." },
        { num: 3, text: "Parasti in conspectu meo mensam adversus eos qui tribulant me; impinguasti in oleo caput meum, et calix meus inebrians quam praeclarus est!" },
        { num: 4, text: "Et misericordia tua subsequetur me omnibus diebus vitae meae, et ut inhabitem in domo Domini in longitudinem dierum." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Psalmus 51 (50)",
      subtitle: "Miserere — Paenitentia et misericordia",
      audioKey: "psalm_51",
      antiphon: "Miserere mei, Deus, secundum magnam misericordiam tuam.",
      verses: [
        { num: 1, text: "Miserere mei, Deus, secundum magnam misericordiam tuam; et secundum multitudinem miserationum tuarum dele iniquitatem meam." },
        { num: 2, text: "Amplius lava me ab iniquitate mea, et a peccato meo munda me. Quoniam iniquitatem meam ego cognosco, et peccatum meum contra me est semper." },
        { num: 3, text: "Tibi, tibi soli peccavi, et malum coram te feci. Ecce enim veritatem in corde dilexisti; incerta et occulta sapientiae tuae manifestasti mihi." },
        { num: 4, text: "Asperges me hyssopo, et mundabor; lavabis me, et super nivem dealbabor. Auditui meo dabis gaudium et laetitiam, et exsultabunt ossa humiliata." },
        { num: 5, text: "Cor mundum crea in me, Deus, et spiritum firmum innova in visceribus meis. Ne proicias me a facie tua, et spiritum sanctum tuum ne auferas a me." },
        { num: 6, text: "Redde mihi laetitiam salutaris tui, et spiritu promptissimo confirma me. Domine, labia mea aperies, et os meum annuntiabit laudem tuam." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Psalmus 121 (120)",
      subtitle: "Auxilium meum a Domino",
      audioKey: "psalm_121",
      antiphon: "Auxilium meum a Domino, qui fecit caelum et terram.",
      verses: [
        { num: 1, text: "Levavi oculos meos in montes: unde veniet auxilium mihi? Auxilium meum a Domino, qui fecit caelum et terram." },
        { num: 2, text: "Non det in commotionem pedem tuum, neque dormitet qui custodit te. Ecce non dormitabit neque dormiet qui custodit Israel." },
        { num: 3, text: "Dominus custodit te; Dominus protectio tua super manum dexteram tuam. Per diem sol non uret te, neque luna per noctem." },
        { num: 4, text: "Dominus custodit te ab omni malo; custodiat animam tuam Dominus. Dominus custodiat introitum tuum et exitum tuum, ex hoc nunc et usque in saeculum." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Psalmus 130 (129)",
      subtitle: "De Profundis — Clamor in tribulatione et pro defunctis",
      audioKey: "psalm_130",
      antiphon: "De profundis clamavi ad te, Domine; Domine, exaudi vocem meam.",
      verses: [
        { num: 1, text: "De profundis clamavi ad te, Domine; Domine, exaudi vocem meam. Fiant aures tuae intendentes in vocem deprecationis meae." },
        { num: 2, text: "Si iniquitates observaveris, Domine, Domine, quis sustinebit? Quia apud te propitiatio est, et propter legem tuam sustinui te, Domine." },
        { num: 3, text: "Sustinuit anima mea in verbo eius: speravit anima mea in Domino. A custodia matutina usque ad noctem speret Israel in Domino." },
        { num: 4, text: "Quia apud Dominum misericordia, et copiosa apud eum redemptio. Et ipse redimet Israel ex omnibus iniquitatibus eius." }
      ]
    }
  ],
  en: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Psalm 91 (90)",
      subtitle: "Protection Under the Wings of the Most High",
      audioKey: "psalm_91",
      antiphon: "He has given his angels charge over you, to keep you in all your ways.",
      verses: [
        { num: 1, text: "He who dwells in the shelter of the Most High, who abides in the shadow of the Almighty, will say to the Lord: «My refuge and my fortress; my God, in whom I trust»." },
        { num: 2, text: "For he will deliver you from the snare of the fowler and from the deadly pestilence. He will cover you with his pinions, and under his wings you will find refuge; his faithfulness is a shield and buckler." },
        { num: 3, text: "You will not fear the terror of the night, nor the arrow that flies by day, nor the pestilence that stalks in darkness, nor the destruction that wastes at noonday." },
        { num: 4, text: "A thousand may fall at your side, ten thousand at your right hand; but it will not come near you. You will only look with your eyes and see the recompense of the wicked." },
        { num: 5, text: "Because you have made the Lord your refuge, the Most High your habitation, no evil shall befall you, no scourge come near your tent." },
        { num: 6, text: "For he will give his angels charge of you to guard you in all your ways. On their hands they will bear you up, lest you dash your foot against a stone." },
        { num: 7, text: "You will tread on the lion and the adder, the young lion and the serpent you will trample under foot." },
        { num: 8, text: "«Because he cleaves to me in love, I will deliver him; I will protect him, for he knows my name. When he calls to me, I will answer him; I will be with him in trouble, I will rescue him and honor him. With long life I will satisfy him, and show him my salvation»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Psalm 23 (22)",
      subtitle: "The Lord is My Shepherd",
      audioKey: "psalm_23",
      antiphon: "The Lord is my shepherd; there is nothing I shall want.",
      verses: [
        { num: 1, text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters; he restores my soul." },
        { num: 2, text: "He leads me in paths of righteousness for his name's sake. Even though I walk through the valley of the shadow of death, I fear no evil; for you are with me; your rod and your staff, they comfort me." },
        { num: 3, text: "You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows." },
        { num: 4, text: "Surely goodness and mercy shall follow me all the days of my life; and I shall dwell in the house of the Lord forever." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Psalm 51 (50)",
      subtitle: "Miserere — Contrition and Divine Mercy",
      audioKey: "psalm_51",
      antiphon: "Have mercy on me, O God, according to your steadfast love.",
      verses: [
        { num: 1, text: "Have mercy on me, O God, according to your steadfast love; according to your abundant mercy blot out my transgressions." },
        { num: 2, text: "Wash me thoroughly from my iniquity, and cleanse me from my sin! For I know my transgressions, and my sin is ever before me." },
        { num: 3, text: "Against you, you only, have I sinned, and done that which is evil in your sight. Behold, you desire truth in the inward being; therefore teach me wisdom in my secret heart." },
        { num: 4, text: "Purge me with hyssop, and I shall be clean; wash me, and I shall be whiter than snow. Let me hear joy and gladness; let the bones which you have broken rejoice." },
        { num: 5, text: "Create in me a clean heart, O God, and put a new and right spirit within me. Cast me not away from your presence, and take not your holy Spirit from me." },
        { num: 6, text: "Restore to me the joy of your salvation, and uphold me with a willing spirit. O Lord, open my lips, and my mouth shall show forth your praise." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Psalm 121 (120)",
      subtitle: "My Help Comes from the Lord",
      audioKey: "psalm_121",
      antiphon: "My help comes from the Lord, who made heaven and earth.",
      verses: [
        { num: 1, text: "I lift up my eyes to the hills. From where does my help come? My help comes from the Lord, who made heaven and earth." },
        { num: 2, text: "He will not let your foot be moved; he who keeps you will not slumber. Behold, he who keeps Israel will neither slumber nor sleep." },
        { num: 3, text: "The Lord is your keeper; the Lord is your shade on your right hand. The sun shall not strike you by day, nor the moon by night." },
        { num: 4, text: "The Lord will keep you from all evil; he will keep your life. The Lord will keep your going out and your coming in from this time forth and forevermore." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Psalm 130 (129)",
      subtitle: "De Profundis — Cry from the Depths and for the Departed",
      audioKey: "psalm_130",
      antiphon: "Out of the depths I cry to you, O Lord; Lord, hear my voice.",
      verses: [
        { num: 1, text: "Out of the depths I cry to you, O Lord! Lord, hear my voice! Let your ears be attentive to the voice of my supplications!" },
        { num: 2, text: "If you, O Lord, should mark iniquities, Lord, who could stand? But there is forgiveness with you, that you may be feared." },
        { num: 3, text: "I wait for the Lord, my soul waits, and in his word I hope; my soul waits for the Lord more than watchmen for the morning." },
        { num: 4, text: "O Israel, hope in the Lord! For with the Lord there is steadfast love, and with him is plenteous redemption. And he will redeem Israel from all his iniquities." }
      ]
    }
  ],
  pt: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Salmo 91 (90)",
      subtitle: "Proteção sob as asas do Altíssimo",
      audioKey: "psalm_91",
      antiphon: "Aos seus anjos Ele deu ordens a teu respeito, para que te guardem em todos os teus caminhos.",
      verses: [
        { num: 1, text: "Tu que habitas sob a proteção do Altíssimo e moras à sombra do Onipotente, dize ao Senhor: «Sois meu refúgio e minha fortaleza, meu Deus, em Quem confio!»." },
        { num: 2, text: "Pois Ele te livrará do laço do caçador e da peste destruidora. Ele te cobrirá com suas penas e sob suas asas encontrarás refúgio; sua fidelidade é escudo e proteção." },
        { num: 3, text: "Não temerás os terrores da noite, nem a flecha que voa de dia, nem a peste que caminha nas trevas, nem o mal que devasta ao meio-dia." },
        { num: 4, text: "Caiam mil ao teu lado e dez mil à tua direita; a ti nada atingirá. Bastará que olhes com teus olhos e verás a recompensa dos ímpios." },
        { num: 5, text: "Pois fizeste do Senhor o teu refúgio e tomaste o Altíssimo por morada; nenhum mal te atingirá e flagelo algum chegará à tua tenda." },
        { num: 6, text: "Porque aos seus anjos Ele deu ordens a teu respeito, para que te guardem em todos os teus caminhos. Eles te levarão em suas mãos, para que o teu pé não tropece em pedra alguma." },
        { num: 7, text: "Pisarás sobre cobras e víboras, calcarás aos pés o leão e o dragão." },
        { num: 8, text: "«Porque a mim se apegou com amor, eu o salvarei; protegê-lo-ei, porque conhece o meu nome. Ele me invocará e eu o ouvirei; estarei com ele na tribulação, hei de livrá-lo e cobri-lo de glória. Saciá-lo-ei com dias de vida e mostrar-lhe-ei a minha salvação»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Salmo 23 (22)",
      subtitle: "O Senhor é o meu Pastor",
      audioKey: "psalm_23",
      antiphon: "O Senhor é o meu pastor, nada me faltará.",
      verses: [
        { num: 1, text: "O Senhor é o meu pastor: nada me falta. Em verdes pastagens me faz repousar; conduz-me junto às águas refrescantes e restaura as minhas forças." },
        { num: 2, text: "Guia-me pelos caminhos retos, por amor do seu nome. Ainda que eu passe pelo vale da sombra da morte, nenhum mal temerei, porque Vós estais comigo: o vosso bordão e o vosso cajado me dão segurança." },
        { num: 3, text: "Preparais para mim uma mesa à vista dos meus adversários; ungis com óleo a minha cabeça e o meu cálice transborda." },
        { num: 4, text: "A vossa bondade e a vossa misericórdia hão de acompanhar-me todos os dias da minha vida; e habitarei na casa do Senhor por longos anos." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Salmo 51 (50)",
      subtitle: "Miserere — Arrependimento e misericórdia",
      audioKey: "psalm_51",
      antiphon: "Tende piedade de mim, ó Deus, segundo a vossa bondade.",
      verses: [
        { num: 1, text: "Tende piedade de mim, ó Deus, segundo a vossa bondade; pela vossa grande misericórdia, apagai o meu pecado." },
        { num: 2, text: "Lavai-me totalmente da minha iniqüidade e purificai-me do meu pecado. Pois eu reconheço a minha culpa e tenho sempre diante de mim o meu pecado." },
        { num: 3, text: "Contra Vós, só contra Vós pequei, e fiz o mal diante dos vossos olhos. Vós amais a sinceridade de coração e me ensinais a sabedoria no íntimo da alma." },
        { num: 4, text: "Aspergi-me com o hissopo e ficarei limpo; lavai-me e ficarei mais alvo do que a neve. Fazei-me ouvir o júbilo e a alegria, e dancem os ossos que triturastes." },
        { num: 5, text: "Criai em mim, ó Deus, um coração puro e renovai no meu peito um espírito firme. Não me repilais da vossa presença e não retireis de mim o vosso santo espírito." },
        { num: 6, text: "Dai-me de novo a alegria da vossa salvação e sustentai-me com um espírito generoso. Abri, Senhor, os meus lábios, e a minha boca proclamará o vosso louvor." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Salmo 121 (120)",
      subtitle: "O auxílio vem do Senhor",
      audioKey: "psalm_121",
      antiphon: "O meu socorro vem do Senhor, que fez o céu e a terra.",
      verses: [
        { num: 1, text: "Levanto os olhos para os montes: de onde me virá o auxílio? O meu auxílio vem do Senhor, que fez o céu e a terra." },
        { num: 2, text: "Ele não deixará que vacile o teu pé; não dormitará Aquele que te guarda. Não há de dormir nem dormitar Aquele que guarda Israel." },
        { num: 3, text: "O Senhor é quem te guarda, o Senhor é a tua sombra protectora à tua direita. Durante o dia o sol não te fará mal, nem a lua durante a noite." },
        { num: 4, text: "O Senhor te guardará de todo o mal, Ele guardará a tua vida. O Senhor guardará a tua entrada e a tua saída, desde agora e para sempre." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Salmo 130 (129)",
      subtitle: "De Profundis — Clamor na angústia e pelos defuntos",
      audioKey: "psalm_130",
      antiphon: "Das profundezas clamo a Vós, Senhor; Senhor, ouvi a minha voz.",
      verses: [
        { num: 1, text: "Do profundo dos abismos clamo a Vós, Senhor; Senhor, ouvi a minha voz. Estejam os vossos ouvidos atentos à voz da minha súplica." },
        { num: 2, text: "Se tiverdes em conta os nossos pecados, Senhor, quem poderá subsistir? Mas em Vós está o perdão, para que sejais temido." },
        { num: 3, text: "A minha alma espera no Senhor, eu confio na sua palavra. A minha alma espera pelo Senhor, mais do que as sentinelas pela aurora." },
        { num: 4, text: "Espere Israel no Senhor, mais do que as sentinelas pela aurora; porque no Senhor está a misericórdia e abundante redenção. Ele há de libertar Israel de todas as suas iniqüidades." }
      ]
    }
  ],
  it: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Salmo 91 (90)",
      subtitle: "Protezione sotto le ali dell'Altissimo",
      audioKey: "psalm_91",
      antiphon: "Egli darà ordine ai suoi angeli di custodirti in tutti i tuoi passi.",
      verses: [
        { num: 1, text: "Tu che abiti al riparo dell'Altissimo e dimori all'ombra dell'Onnipotente, dì al Signore: «Mio rifugio e mia fortezza, mio Dio, in cui confido»." },
        { num: 2, text: "Egli ti libererà dal laccio del cacciatore, dalla peste che distrugge. Ti coprirà con le sue penne, sotto le sue ali troverai rifugio; la sua fedeltà è scudo e corazza." },
        { num: 3, text: "Non temerai il terrore della notte, né la freccia che vola di giorno, la peste che vaga nelle tenebre, né lo sterminio che devasta a mezzogiorno." },
        { num: 4, text: "Cadranno mille al tuo fianco e diecimila alla tua destra, ma a te non si accosterà. Basterà che tu apra gli occhi e vedrai il castigo dei malvagi." },
        { num: 5, text: "Poiché tuo rifugio è il Signore e hai fatto dell'Altissimo la tua dimora, non ti accadrà alcun male, nessuna piaga si accosterà alla tua tenda." },
        { num: 6, text: "Egli per te darà ordine ai suoi angeli di custodirti in tutte le tue vie. Sulle loro mani ti porteranno, perché il tuo piede non inciampi nella pietra." },
        { num: 7, text: "Camminerai su aspidi e vipere, calpesterai leoni e draghi." },
        { num: 8, text: "«Lo salverò, perché a me si è affidato; lo esalterò, perché ha conosciuto il mio nome. Mi invocherà e io gli darò risposta; nell'angoscia sarò con lui, lo libererò e lo renderò glorioso. Lo sazierò di lunghi giorni e gli mostrerò la mia salvezza»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Salmo 23 (22)",
      subtitle: "Il Signore è il mio Pastore",
      audioKey: "psalm_23",
      antiphon: "Il Signore è il mio pastore: non manco di nulla.",
      verses: [
        { num: 1, text: "Il Signore è il mio pastore: non manco di nulla. Su pascoli erbosi mi fa riposare, ad acque tranquille mi conduce. Rinfranca l'anima mia." },
        { num: 2, text: "Mi guida per il giusto cammino a motivo del suo nome. Anche se vado per una valle oscura, non temo alcun male, perché tu sei con me: il tuo bastone e il tuo vincastro mi danno sicurezza." },
        { num: 3, text: "Davanti a me tu prepari una mensa sotto gli occhi dei miei nemici. Ungi di olio il mio capo; il mio calice trabocca." },
        { num: 4, text: "Sì, bontà e fedeltà mi saranno compagne tutti i giorni della mia vita, e abiterò ancora nella casa del Signore per lunghi giorni." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Salmo 51 (50)",
      subtitle: "Miserere — Pentimento e divina misericordia",
      audioKey: "psalm_51",
      antiphon: "Pietà di me, o Dio, nel tuo grande amore.",
      verses: [
        { num: 1, text: "Pietà di me, o Dio, secondo la tua misericordia; nella tua grande bontà cancella il mio peccato. Lavami tutto dalla mia colpa, dal mio peccato rendimi puro." },
        { num: 2, text: "Riconosco la mia colpa, il mio peccato mi sta sempre dinanzi. Contro di te, contro te solo ho peccato, quello che è male ai tuoi occhi, io l'ho fatto." },
        { num: 3, text: "Ecco, hai voluto la sincerità nel mio intimo, nel segreto del mio cuore mi hai insegnato la sapienza. Purificami con issopo e sarò più limpido; lavami e sarò più bianco della neve." },
        { num: 4, text: "Fammi sentire gioia e letizia: esulteranno le ossa che hai spezzato. Distogli lo sguardo dai miei peccati, cancella tutte le mie colpe." },
        { num: 5, text: "Crea in me, o Dio, un cuore puro, rinnova in me uno spirito saldo. Non scacciarmi dalla tua presenza e non privarmi del tuo santo spirito." },
        { num: 6, text: "Rendimi la gioia della tua salvezza, sostienimi con uno spirito generoso. Signore, apri le mie labbra e la mia bocca proclami la tua lode." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Salmo 121 (120)",
      subtitle: "Il mio aiuto viene dal Signore",
      audioKey: "psalm_121",
      antiphon: "Il mio aiuto viene dal Signore: egli ha fatto cielo e terra.",
      verses: [
        { num: 1, text: "Alzo gli occhi verso i monti: da dove mi verrà l'aiuto? Il mio aiuto viene dal Signore: egli ha fatto cielo e terra." },
        { num: 2, text: "Non lascerà vacillare il tuo piede, non si addormenterà il tuo custode. Non si addormenta, non prende sonno il custode d'Israele." },
        { num: 3, text: "Il Signore è il tuo custode, il Signore è la tua ombra e sta alla tua destra. Di giorno non ti colpirà il sole, né la luna di notte." },
        { num: 4, text: "Il Signore ti proteggerà da ogni male: egli proteggerà la tua vita. Il Signore custodirà il tuo entrare e il tuo uscire, da ora e per sempre." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Salmo 130 (129)",
      subtitle: "De Profundis — Grido nell'angoscia e per i defunti",
      audioKey: "psalm_130",
      antiphon: "Dal profondo a te grido, Signore; Signore, ascolta la mia voce.",
      verses: [
        { num: 1, text: "Dal profondo a te grido, o Signore; Signore, ascolta la mia voce. Siano i tuoi orecchi attenti alla voce della mia supplica." },
        { num: 2, text: "Se consideri le colpe, Signore, Signore, chi ti può resistere? Ma con te è il perdono: così avremo il tuo timore." },
        { num: 3, text: "Io spero, Signore. Spera l'anima mia, attendo la sua parola. L'anima mia è rivolta al Signore più che le sentinelle all'aurora." },
        { num: 4, text: "Più che le sentinelle l'aurora, Israele attenda il Signore, perché con il Signore è la misericordia e grande è con lui la redenzione. Egli redimerà Israele da tutte le sue colpe." }
      ]
    }
  ],
  fr: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Psaume 91 (90)",
      subtitle: "Protection sous les ailes du Très-Haut",
      audioKey: "psalm_91",
      antiphon: "Il a donné ordre à ses anges de te garder en tous tes chemins.",
      verses: [
        { num: 1, text: "Quand tu demeures sous l'abri du Très-Haut et loges à l'ombre du Puissant, dis au Seigneur : «Mon refuge, mon rempart, mon Dieu, dont je suis sûr !»." },
        { num: 2, text: "C'est lui qui te dégage du filet de l'oiseleur et de la peste mortelle. Il te couvre et te protège ; tu trouves sous son aile un refuge : sa fidélité est une armure, un bouclier." },
        { num: 3, text: "Tu ne craindras ni les terreurs de la nuit, ni la flèche qui vole au grand jour, ni la peste qui rôde dans le noir, ni le fléau qui frappe à midi." },
        { num: 4, text: "Qu'il en tombe mille à tes côtés, qu'il en tombe dix mille à ta droite, toi, tu restes hors d'atteinte. Il suffit que tu ouvres les yeux, tu verras le salaire des impies." },
        { num: 5, text: "Oui, le Seigneur est ton refuge ; tu as fait du Très-Haut ton abri. Le malheur ne pourra te toucher, aucun fléau n'approchera de ta tente." },
        { num: 6, text: "Il donne mission à ses anges de te garder sur tous tes chemins. Ils te porteront sur leurs mains pour que ton pied ne heurte les pierres." },
        { num: 7, text: "Tu marcheras sur la vipère et le scorpion, tu écraseras le lion et le dragon." },
        { num: 8, text: "«Puisqu'il s'attache à moi, je le délivre ; je le défends, car il connaît mon nom. Il m'appelle, et moi, je lui réponds ; je suis avec lui dans son épreuve. Je veux le libérer, le glorifier, de longs jours, je veux le rassasier, et lui faire voir mon salut»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Psaume 23 (22)",
      subtitle: "Le Seigneur est mon Berger",
      audioKey: "psalm_23",
      antiphon: "Le Seigneur est mon berger : rien ne saurait me manquer.",
      verses: [
        { num: 1, text: "Le Seigneur est mon berger : je ne manque de rien. Sur des prés d'herbe fraîche, il me fait reposer. Il me mène vers les eaux tranquilles et me fait revivre." },
        { num: 2, text: "Il me conduit par le juste chemin pour l'honneur de son nom. Si je traverse les ravins de la mort, je ne crains aucun mal, car tu es avec moi : ton bâton me guide et me rassure." },
        { num: 3, text: "Tu prépares la table pour moi devant mes ennemis ; tu répands le parfum sur ma tête, ma coupe est débordante." },
        { num: 4, text: "Grâce et bonheur m'accompagnent tous les jours de ma vie ; j'habiterai la maison du Seigneur pour la durée de mes jours." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Psaume 51 (50)",
      subtitle: "Miserere — Repentance et miséricorde",
      audioKey: "psalm_51",
      antiphon: "Pitié pour moi, mon Dieu, dans ton amour.",
      verses: [
        { num: 1, text: "Pitié pour moi, mon Dieu, dans ton amour, selon ta grande miséricorde, efface mon péché. Lave-moi tout entier de ma faute, purifie-moi de mon offense." },
        { num: 2, text: "Oui, je connais mon péché, ma faute est toujours devant moi. Contre toi, et toi seul, j'ai péché, ce qui est mal à tes yeux, je l'ai fait." },
        { num: 3, text: "Mais tu veux au fond de moi la vérité ; dans le secret, tu m'apprends la sagesse. Purifie-moi avec l'hysope, et je serai pur ; lave-moi et je serai blanc, plus que la neige." },
        { num: 4, text: "Fais que j'entende les chants et la fête : ils danseront, les os que tu broyais. Détourne ta face de mes fautes, enlève tous mes péchés." },
        { num: 5, text: "Crée en moi un cœur pur, ô mon Dieu, renouvelle et raffermis mon esprit. Ne me chasse pas loin de ta face, ne me reprends pas ton esprit saint." },
        { num: 6, text: "Rends-moi la joie d'être sauvé ; que l'esprit généreux me soutienne. Seigneur, ouvre mes lèvres, et ma bouche publiera ta louange." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Psaume 121 (120)",
      subtitle: "Le secours me vient du Seigneur",
      audioKey: "psalm_121",
      antiphon: "Le secours me vient du Seigneur qui a fait le ciel et la terre.",
      verses: [
        { num: 1, text: "Je lève les yeux vers les montagnes : d'où le secours me viendra-t-il ? Le secours me vient du Seigneur qui a fait le ciel et la terre." },
        { num: 2, text: "Qu'il empêche ton pied de glisser, qu'il ne dorme pas, ton gardien. Non, il ne dort ni ne sommeille, le gardien d'Israël." },
        { num: 3, text: "Le Seigneur, ton gardien, le Seigneur, ton ombrage, se tient près de toi. Le soleil, pendant le jour, ne pourra te frapper, ni la lune, durant la nuit." },
        { num: 4, text: "Le Seigneur te gardera de tout mal, il gardera ta vie. Le Seigneur te gardera, au départ et au retour, maintenant, à jamais." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Psaume 130 (129)",
      subtitle: "De Profundis — Cri dans l'épreuve et pour les défunts",
      audioKey: "psalm_130",
      antiphon: "Des profondeurs je crie vers toi, Seigneur ; Seigneur, écoute mon appel !",
      verses: [
        { num: 1, text: "Des profondeurs je crie vers toi, Seigneur, Seigneur, écoute mon appel ! Que ton oreille se fasse attentive au cri de ma prière !" },
        { num: 2, text: "Si tu retiens les fautes, Seigneur, Seigneur, qui subsistera ? Mais près de toi se trouve le pardon pour que l'homme te craigne." },
        { num: 3, text: "J'espère le Seigneur de toute mon âme ; je l'espère, et j'attends sa parole. Mon âme attend le Seigneur plus qu'un veilleur ne guette l'aurore." },
        { num: 4, text: "Plus qu'un veilleur ne guette l'aurore, attends le Seigneur, Israël. Oui, près du Seigneur, est l'amour ; près de lui, abonde le rachat. C'est lui qui rachètera Israël de toutes ses fautes." }
      ]
    }
  ],
  pl: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Psalm 91 (90)",
      subtitle: "Ochrona pod skrzydłami Najwyższego",
      audioKey: "psalm_91",
      antiphon: "Swoim aniołom dał rozkaz o tobie, aby cię strzegli na wszystkich twych drogach.",
      verses: [
        { num: 1, text: "Kto przebywa w pieczy Najwyższego i w cieniu Wszechmocnego mieszka, mówi do Pana: «Ucieczko moja i Twierdzo, mój Boże, któremu ufam»." },
        { num: 2, text: "Bo On sam cię wyzwoli z sideł myśliwego i od zgubnego słowa. Okryje cię swymi piórami i schronisz się pod Jego skrzydła: Jego wierność to puklerz i tarcza." },
        { num: 3, text: "W nocy nie ulękniesz się strachu ani za dnia – lecącej strzały, ani zarazy, co idzie w mroku, ani moru, co niszczy w południe." },
        { num: 4, text: "Choć tysiąc padnie u twego boku, a dziesięć tysięcy po twojej prawicy: ciebie to nie spotka. Ty tylko ujrzysz swymi oczyma i zapłatę grzeszników zobaczysz." },
        { num: 5, text: "Albowiem Pan jest twoją ucieczką, jako schronienie wybrałeś sobie Najwyższego. Nie przystąpi do ciebie żadne nieszczęście, a cios nie dotknie twojego namiotu." },
        { num: 6, text: "Bo swoim aniołom dał rozkaz o tobie, aby cię strzegli na wszystkich twych drogach. Na rękach będą cię nosili, abyś nie uraził swej stopy o kamień." },
        { num: 7, text: "Po żmijach i żądłach będziesz stąpał, lwa i smoka będziesz mógł podeptać." },
        { num: 8, text: "«Ja go wybawię, bo przylgnął do Mnie; osłonię go, bo uznał moje imię. Będzie Mnie wzywał, a Ja go wysłucham i będę z nim w utrapieniu, wyzwolę go i sławą obdarzę. Nasycę go długim życiem i ukażę mu moje zbawienie»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Psalm 23 (22)",
      subtitle: "Pan jest moim Pasterzem",
      audioKey: "psalm_23",
      antiphon: "Pan jest moim pasterzem, nie brak mi niczego.",
      verses: [
        { num: 1, text: "Pan jest moim pasterzem, nie brak mi niczego. Pozwala mi leżeć na zielonych pastwiskach. Prowadzi mnie nad wody, gdzie mogę odpocząć: orzeźwia moją duszę." },
        { num: 2, text: "Wiedzie mnie po właściwych ścieżkach przez wzgląd na swoje imię. Chociażbym chodził ciemną doliną, zła się nie ulęknę, bo Ty jesteś ze mną: Twój kij i Twoja laska są tym, co mnie pociesza." },
        { num: 3, text: "Stół dla mnie zastawiasz na oczach mych wrogów; namaszczasz mi głowę olejkiem; mój kielich jest przeobfity." },
        { num: 4, text: "Tak, dobroć i łaska pójdą w ślad za mną przez wszystkie dni mego życia i zamieszkam w domu Pańskim po najdłuższe czasy." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei, Deus",
      title: "Psalm 51 (50)",
      subtitle: "Miserere — Skrucha i Boże Miłosierdzie",
      audioKey: "psalm_51",
      antiphon: "Zmiłuj się nade mną, Boże, w łaskawości swojej.",
      verses: [
        { num: 1, text: "Zmiłuj się nade mną, Boże, w swojej łaskawości, w ogromie swego miłosierdzia wymaż moją nieprawość! Obmyj mnie zupełnie z mojej winy i oczyść mnie z grzechu mojego!" },
        { num: 2, text: "Uznaję bowiem moją nieprawość, a grzech mój jest zawsze przede mną. Tylko przeciw Tobie zgrzeszyłem i uczyniłem to, co złe jest przed Tobą." },
        { num: 3, text: "Oto Ty masz upodobanie w ukrytej prawdzie, naucz mnie tajników mądrości! Pokrop mnie hizopem, a stanę się czysty, obmyj mnie, a nad śnieg wybieleję." },
        { num: 4, text: "Spraw, bym usłyszał radość i wesele: niech się radują kości, które skruszyłeś! Odwróć oblicze swe od moich grzechów i wymaż wszystkie moje przewinienia!" },
        { num: 5, text: "Stwórz, o Boże, we mnie serce czyste i odnów w mojej piersi ducha niezwyciężonego! Nie odrzucaj mnie od swego oblicza i nie odbieraj mi świętego ducha swego!" },
        { num: 6, text: "Przywróć mi radość z Twojego zbawienia i wzmocnij mnie duchem ochoczym! Panie, otwórz wargi moje, a usta moje będą głosić Twoją chwałę." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Psalm 121 (120)",
      subtitle: "Pomoc moja od Pana",
      audioKey: "psalm_121",
      antiphon: "Pomoc moja od Pana, który stworzył niebo i ziemię.",
      verses: [
        { num: 1, text: "Wznoszę swe oczy ku górom: skądże nadejdzie mi pomoc? Pomoc moja od Pana, który stworzył niebo i ziemię." },
        { num: 2, text: "On nie pozwoli zachwiać się twej nodze ani się nie zdrzemnie Ten, który cię strzeże. Nie zdrzemnie się ani nie zaśnie Ten, który czuwa nad Izraelem." },
        { num: 3, text: "Pan cię strzeże, Pan jest twoim cieniem przy twoim prawym boku. Za dnia nie porazi cię słońce ani księżyc wśród nocy." },
        { num: 4, text: "Pan cię ustrzeże od wszelkiego złego: On ustrzeże twoją duszę. Pan będzie strzegł twego wyjścia i przyjścia teraz i po wszystkie czasy." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Psalm 130 (129)",
      subtitle: "De Profundis — Wołanie z głębokości i za zmarłych",
      audioKey: "psalm_130",
      antiphon: "Z głębokości wołam do Ciebie, Panie; Panie, wysłuchaj głosu mego.",
      verses: [
        { num: 1, text: "Z głębokości wołam do Ciebie, Panie, o Panie, słuchaj głosu mego! Nakłoń swoich uszu ku głośnemu błaganiu mojemu!" },
        { num: 2, text: "Jeśli zachowasz pamięć o grzechach, Panie, Panie, któż się ostoi? Ale Ty udzielasz przebaczenia, aby Ci ze czcią służono." },
        { num: 3, text: "Pokładam nadzieję w Panu, dusza moja pokłada nadzieję, czekam na Jego słowo. Dusza moja oczekuje Pana bardziej niż strażnicy poranka." },
        { num: 4, text: "Bardziej niż strażnicy poranka niech Izrael wygląda Pana. U Pana bowiem jest łaskawość i obfite u Niego odkupienie. On odkupi Izraela ze wszystkich jego grzechów." }
      ]
    }
  ],
  de: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Psalm 91 (90)",
      subtitle: "Schutz unter den Schwingen des Allmächtigen",
      audioKey: "psalm_91",
      antiphon: "Seinen Engeln befiehlt er um deinetwillen, dass sie dich behüten auf allen deinen Wegen.",
      verses: [
        { num: 1, text: "Wer im Schutz des Höchsten wohnt und ruht im Schatten des Allmächtigen, der sagt zum Herrn: «Du meine Zuflucht und meine Burg, mein Gott, auf den ich vertraue.»" },
        { num: 2, text: "Er rettet dich aus der Schlinge des Jägers und aus der verderblichen Pest. Er schirmt dich mit seinen Flügeln, unter seinen Schwingen findest du Zuflucht; Schutz und Schild ist seine Treue." },
        { num: 3, text: "Du fürchtest dich nicht vor dem Schrecken der Nacht, vor dem Pfeil, der am Tag dahinfliegt, nicht vor der Pest, die im Finstern schleicht, vor der Seuche, die wütet am Mittag." },
        { num: 4, text: "Fallen auch tausend zu deiner Seite, dir zur Rechten zehnmal tausend, so wird es dich doch nicht treffen. Mit eigenen Augen wirst du es schauen, wirst sehen, wie den Frevlern vergolten wird." },
        { num: 5, text: "Denn der Herr ist deine Zuflucht; du hast dir den Höchsten als Schutz erwählt. Kein Unheil wird dir begegnen, kein Leid deinem Zelt sich nahen." },
        { num: 6, text: "Denn seinen Engeln befiehlt er um deinetwillen, dass sie dich behüten auf allen deinen Wegen. Sie tragen dich auf ihren Händen, damit dein Fuß nicht an einen Stein stößt." },
        { num: 7, text: "Über Löwen und Schlangen wirst du schreiten, wirst junge Löwen und Drachen zertreten." },
        { num: 8, text: "«Weil er an mir hängt, will ich ihn retten; ich will ihn schützen, denn er kennt meinen Namen. Ruft er mich an, so will ich ihn erhören; ich will ihm beistehen in der Not, will ihn befreien und zu Ehren bringen. Ich sättige ihn mit langem Leben und lasse ihn mein Heil schauen.»" }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Psalm 23 (22)",
      subtitle: "Der Herr ist mein Hirt",
      audioKey: "psalm_23",
      antiphon: "Der Herr ist mein Hirt, nichts wird mir fehlen.",
      verses: [
        { num: 1, text: "Der Herr ist mein Hirt, nichts wird mir fehlen. Er lässt mich lagern auf grünen Auen und führt mich zum Ruheplatz am Wasser." },
        { num: 2, text: "Er stillt mein Verlangen; er leitet mich auf rechten Pfaden, treu seinem Namen." },
        { num: 3, text: "Muss ich auch wandern in finsterer Schlucht, ich fürchte kein Unheil; denn du bist bei mir, dein Stock und dein Stab geben mir Zuversicht." },
        { num: 4, text: "Du deckst mir den Tisch vor den Augen meiner Feinde. Du salbst mein Haupt mit Öl, du füllst mir reichlich den Becher." },
        { num: 5, text: "Lauter Güte und Huld werden mir folgen mein Leben lang und ich werde wohnen im Haus des Herrn für ewige Zeiten." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei Deus",
      title: "Psalm 51 (50)",
      subtitle: "Miserere — Reue und Vergebung der Sünden",
      audioKey: "psalm_51",
      antiphon: "Gott, sei mir gnädig nach deiner Huld, tilge meine Frevel nach deinem reichen Erbarmen.",
      verses: [
        { num: 1, text: "Gott, sei mir gnädig nach deiner Huld, tilge meine Frevel nach deinem reichen Erbarmen! Wasche meine Schuld von mir ab und reinige mich von meiner Sünde!" },
        { num: 2, text: "Denn ich erkenne meine Frevel, meine Sünde steht mir immer vor Augen. Gegen dich allein habe ich gesündigt, ich habe getan, was dir missfällt." },
        { num: 3, text: "Du hast Gefallen an der Wahrheit im Verborgenen, im Geheimen lehrst du mich Weisheit. Entsündige mich mit Ysop, dann werde ich rein; wasche mich, dann werde ich weißer als Schnee." },
        { num: 4, text: "Lass mich Entzücken und Freude erfahren, jubeln sollen die Glieder, die du zerschlagen hast. Verbirg dein Angesicht vor meinen Sünden, tilge all meine Frevel!" },
        { num: 5, text: "Erschaffe mir, Gott, ein reines Herz und gib mir einen neuen, beständigen Geist! Verwirf mich nicht vor deinem Angesicht und nimm deinen heiligen Geist nicht von mir!" },
        { num: 6, text: "Mach mich wieder froh mit deinem Heil; mit einem willigen Geist rüste mich aus! Ich will die Frevler deine Wege lehren, dass die Sünder sich zu dir bekehren." },
        { num: 7, text: "Herr, tu meine Lippen auf, damit mein Mund dein Lob verkünde! Ein zerknirschtes, zerschlagenes Herz wirst du, Gott, nicht verschmähen." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Psalm 121 (120)",
      subtitle: "Der Hüter Israels schläft nicht",
      audioKey: "psalm_121",
      antiphon: "Meine Hilfe kommt vom Herrn, der Himmel und Erde gemacht hat.",
      verses: [
        { num: 1, text: "Ich hebe meine Augen auf zu den Bergen: Woher kommt mir Hilfe? Meine Hilfe kommt vom Herrn, der Himmel und Erde gemacht hat." },
        { num: 2, text: "Er lässt deinen Fuß nicht wanken; dein Hüter schlummert nicht ein. Siehe, der Hüter Israels schläft und schlummert nicht." },
        { num: 3, text: "Der Herr ist dein Hüter, der Herr gibt dir Schatten; er steht zu deiner Rechten. Bei Tag wird dir die Sonne nicht schaden noch der Mond in der Nacht." },
        { num: 4, text: "Der Herr behütet dich vor allem Bösen, er behütet dein Leben. Der Herr behütet dein Gehen und dein Kommen von nun an bis in Ewigkeit." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Psalm 130 (129)",
      subtitle: "De Profundis — Aus der Tiefe rufe ich, Herr, zu dir",
      audioKey: "psalm_130",
      antiphon: "Beim Herrn ist die Barmherzigkeit und reiche Erlösung.",
      verses: [
        { num: 1, text: "Aus der Tiefe rufe ich, Herr, zu dir: Herr, höre meine Stimme! Wende dein Ohr mir zu, achte auf mein lautes Flehen!" },
        { num: 2, text: "Würdest du, Herr, die Sünden anrechnen, Herr, wer könnte bestehen? Doch bei dir ist die Vergebung, damit man dich fürchte." },
        { num: 3, text: "Ich hoffe auf den Herrn, es hofft meine Seele, ich warte auf sein Wort. Meine Seele wartet auf den Herrn mehr als die Wächter auf den Morgen." },
        { num: 4, text: "Harre, Israel, auf den Herrn! Denn beim Herrn ist die Huld, bei ihm ist Erlösung in Fülle. Ja, er wird Israel erlösen von all seinen Sünden." }
      ]
    }
  ],
  tl: [
    {
      id: "psalm_91",
      number: 91,
      vulgateNumber: 90,
      latinTitle: "Qui habitat in adiutorio Altissimi",
      title: "Salmo 91 (90)",
      subtitle: "Pagkalinga sa Ilalim ng Pakpak ng Kataas-taasan",
      audioKey: "psalm_91",
      antiphon: "Ipagbibilin Niya sa Kanyang mga anghel upang ingatan ka sa lahat ng iyong mga lakad.",
      verses: [
        { num: 1, text: "Ikaw na nananahan sa kalinga ng Kataas-taasan, at nananatili sa lilim ng Makapangyarihan sa lahat, sabihin mo sa Panginoon: «Aking kanlungan at aking tanggulan, aking Diyos na aking pinananaligan»." },
        { num: 2, text: "Ililigtas ka Niya sa bitag ng mangangaso, at sa nakamamatay na salot. Tatakpan ka Niya ng Kanyang mga pakpak, at sa ilalim ng Kanyang mga bagwis ikaw ay masisilungan: ang Kanyang katapatan ay kalasag at pananggalang." },
        { num: 3, text: "Hindi ka matatakot sa sindak sa gabi, ni sa palasong lumilipad sa araw, ni sa salot na lumalaganap sa kadiliman, ni sa kapahamakang sumisira sa katanghaliang tapat." },
        { num: 4, text: "Mabuwal man ang isang libo sa iyong tabi, at sampung libo sa iyong kanang kamay; hindi ito lalapit sa iyo. Titingnan mo lamang ng iyong mga mata, at makikita ang kabayaran ng masama." },
        { num: 5, text: "Sapagkat ginawa mong iyong kanlungan ang Panginoon, at ang Kataas-taasan ang iyong tahanan, walang kasamaang sasapit sa iyo, walang salot na lalapit sa iyong tolda." },
        { num: 6, text: "Sapagkat ipagbibilin Niya sa Kanyang mga anghel upang ingatan ka sa lahat ng iyong mga lakad. Sa kanilang mga kamay ikaw ay kanilang aalalayan, upang ang iyong paa ay hindi matisod sa bato." },
        { num: 7, text: "Tatapakan mo ang leon at ang ahas, yuyapakan mo ang mabangis na leon at ang dragon." },
        { num: 8, text: "«Dahil minamahal niya Ako, ililigtas Ko siya; ipagtatanggol Ko siya sapagkat nalalaman niya ang Aking ngalan. Tatawag siya sa Akin at sasagutin Ko siya; sasamahan Ko siya sa kagipitan, ililigtas Ko siya at pararangalan. Bibigyan Ko siya ng mahabang buhay, at ipapakita sa kanya ang Aking pagliligtas»." }
      ]
    },
    {
      id: "psalm_23",
      number: 23,
      vulgateNumber: 22,
      latinTitle: "Dominus pascit me",
      title: "Salmo 23 (22)",
      subtitle: "Ang Panginoon ang Aking Pastol",
      audioKey: "psalm_23",
      antiphon: "Ang Panginoon ang aking Pastol, hindi ako magkukulang.",
      verses: [
        { num: 1, text: "Ang Panginoon ang aking Pastol, hindi ako magkukulang. Pinahihimlay Niya ako sa luntiang pastulan, inaakay Niya ako sa tabi ng payapang tubig." },
        { num: 2, text: "Pinapanumbalik Niya ang aking kaluluwa; pinapatnubayan Niya ako sa mga landas ng katuwiran alang-alang sa Kanyang ngalan." },
        { num: 3, text: "Lumakad man ako sa lambak ng anino ng kamatayan, wala akong katatakutang masama; sapagkat Ikaw ay kasama ko; ang Iyong tungkod at ang Iyong pamalo, ang mga ito ay umaaliw sa akin." },
        { num: 4, text: "Naghahanda Ka ng dulang sa harap ko sa harapan ng aking mga kaaway. Pinapahiran Mo ng langis ang aking ulo; umaapaw ang aking saro." },
        { num: 5, text: "Tunay na ang kabutihan at kagandahang-loob ay susunod sa akin sa lahat ng mga araw ng aking buhay, at ako'y mananahan sa bahay ng Panginoon magpakailanman." }
      ]
    },
    {
      id: "psalm_51",
      number: 51,
      vulgateNumber: 50,
      latinTitle: "Miserere mei Deus",
      title: "Salmo 51 (50)",
      subtitle: "Miserere — Pagsisisi at Pagpapatawad sa mga Kasalanan",
      audioKey: "psalm_51",
      antiphon: "Mahabag Ka sa akin, O Diyos, ayon sa Iyong tapat na pag-ibig.",
      verses: [
        { num: 1, text: "Mahabag Ka sa akin, O Diyos, ayon sa Iyong kagandahang-loob; ayon sa Iyong saganang habag, pawiin Mo ang aking mga pagsuway. Hugasan Mo akong lubos sa aking kasamaan, at linisin Mo ako sa aking sala." },
        { num: 2, text: "Sapagkat kinikilala ko ang aking mga pagsuway, at ang aking kasalanan ay laging nasa harapan ko. Laban sa Iyo lamang ako nagkasala, at nakagawa ng masama sa Iyong paningin." },
        { num: 3, text: "Nais Mo ang katotohanan sa kaibuturan ng puso, ituro Mo sa akin ang karunungan. Linisin Mo ako ng hisopo at ako'y magiging malinis; hugasan Mo ako at ako'y magiging maputi kaysa niyebe." },
        { num: 4, text: "Iparinig Mo sa akin ang kagalakan at kasayahan; upang magalak ang mga butong Iyong binali. Ikubli Mo ang Iyong mukha sa aking mga kasalanan, at pawiin Mo ang lahat ng aking kasamaan." },
        { num: 5, text: "Likhain Mo sa akin ang isang malinis na puso, O Diyos, at maglagay Ka ng isang matuwid na espiritu sa loob ko. Huwag Mo akong itaboy mula sa Iyong harapan, at huwag Mong bawiin sa akin ang Iyong Banal na Espiritu." },
        { num: 6, text: "Ibalik Mo sa akin ang kagalakan ng Iyong pagliligtas, at alalayan ako ng kusang espiritu. Kung magkagayo'y ituturo ko sa mga makasalanan ang Iyong mga daan, at manunumbalik sa Iyo ang mga lumalabag." },
        { num: 7, text: "Panginoon, buksan Mo ang aking mga labi, at ipapahayag ng aking bibig ang Iyong kapurihan. Ang handog sa Diyos ay bagbag na espiritu; ang puso na bagbag at nagsisisi ay hindi Mo hahamakin, O Diyos." }
      ]
    },
    {
      id: "psalm_121",
      number: 121,
      vulgateNumber: 120,
      latinTitle: "Levavi oculos meos in montes",
      title: "Salmo 121 (120)",
      subtitle: "Ang Tagapag-ingat ng Israel ay Hindi Natutulog",
      audioKey: "psalm_121",
      antiphon: "Ang saklolo sa akin ay nagmumula sa Panginoon, na gumawa ng langit at lupa.",
      verses: [
        { num: 1, text: "Ititingin ko ang aking paningin sa mga bundok: Saan ba magmumula ang saklolo sa akin? Ang saklolo sa akin ay nagmumula sa Panginoon, na gumawa ng langit at lupa." },
        { num: 2, text: "Hindi Niya hahayaang madulas ang iyong paa; Siya na nag-iingat sa iyo ay hindi iidlip. Narito, Siya na nag-iingat sa Israel ay hindi iidlip ni matutulog man." },
        { num: 3, text: "Ang Panginoon ang iyong tagapag-ingat; ang Panginoon ang lilim sa iyong kanang kamay. Hindi ka sasaktan ng araw sa araw, ni ng buwan sa gabi." },
        { num: 4, text: "Iingatan ka ng Panginoon sa lahat ng masama; Kanyang iingatan ang iyong kaluluwa. Iingatan ng Panginoon ang iyong paglabas at ang iyong pagpasok, mula ngayon at magpakailanman." }
      ]
    },
    {
      id: "psalm_130",
      number: 130,
      vulgateNumber: 129,
      latinTitle: "De profundis clamavi ad te",
      title: "Salmo 130 (129)",
      subtitle: "De Profundis — Mula sa Kalaliman Tumatawag Ako sa Iyo",
      audioKey: "psalm_130",
      antiphon: "Sa Panginoon naroon ang kagandahang-loob at saganang pagtubos.",
      verses: [
        { num: 1, text: "Mula sa kalaliman ay tumatawag ako sa Iyo, O Panginoon: Panginoon, dinggin Mo ang aking tinig! Maging matulungin nawa ang Iyong mga tainga sa tinig ng aking mga pagsusumamo!" },
        { num: 2, text: "Kung Iyong itatala ang mga kasamaan, O Panginoon, sino ang makatatayo? Ngunit may kapatawaran sa Iyo, upang Ikaw ay katakutan." },
        { num: 3, text: "Ako'y naghihintay sa Panginoon, ang aking kaluluwa'y naghihintay, at sa Kanyang salita ako'y umaasa. Ang aking kaluluwa ay naghihintay sa Panginoon nang higit kaysa mga bantay sa umaga." },
        { num: 4, text: "Umasa ka sa Panginoon, O Israel! Sapagkat sa Panginoon naroon ang kagandahang-loob, at sa Kanya ay may saganang pagtubos. At Kanyang tutubusin ang Israel sa lahat ng kanyang mga kasamaan." }
      ]
    }
  ],
  ko: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "시편 91 (90)",
      "subtitle": "지극히 높으신 분의 날개 아래 보호받음",
      "audioKey": "psalm_91",
      "antiphon": "그분께서 당신 천사들에게 명령하시어 네 모든 길에서 너를 지키게 하시리라.",
      "verses": [
        {
          "num": 1,
          "text": "지극히 높으신 분의 거처에 사는 이, 전능하신 분의 그늘에 머무는 이여, 주님께 아뢰어라. “저의 피신처, 저의 산성, 제가 의지하는 저의 하느님!”"
        },
        {
          "num": 2,
          "text": "그분께서 너를 사냥꾼의 덫에서, 파멸시키는 역병에서 구해 주시리라. 당신 깃털로 너를 덮어 주시리니 네가 그분 날개 밑으로 피신하리라. 그분의 진실이 너의 방패와 갑옷이 되리라."
        },
        {
          "num": 3,
          "text": "너는 두려워하지 않으리라, 밤의 공포도, 낮에 날아드는 화살도, 어둠 속을 떠도는 역병도, 대낮에 설쳐 대는 괴질도."
        },
        {
          "num": 4,
          "text": "네 곁에서 천 명이, 네 오른쪽에서 만 명이 쓰러져도 너에게는 미치지 않으리라. 너는 두 눈으로 바라보며 악인들이 받는 보응을 보리라."
        },
        {
          "num": 5,
          "text": "주님은 너의 피신처, 네가 지극히 높으신 분을 너의 거처로 삼았기에 어떠한 불행도 너에게 닥치지 않고 어떠한 재앙도 네 천막에 가까이 오지 못하리라."
        },
        {
          "num": 6,
          "text": "그분께서 당신 천사들에게 명령하시어 네 모든 길에서 너를 지키게 하시리라. 네 발이 돌에 차이지 않도록 그들이 너를 손으로 받쳐 주리라."
        },
        {
          "num": 7,
          "text": "너는 독사와 살무사 위를 걸어가고 힘센 사자와 용을 짓밟으리라."
        },
        {
          "num": 8,
          "text": "“그가 나를 사랑하니 내가 그를 구해 주고 그가 내 이름을 아니 내가 그를 들어 높이리라. 그가 나를 부르면 내가 대답하고 환난 때에 내가 그와 함께 있으리라. 내가 그를 구하여 영광스럽게 하고 그를 장수로 흡족하게 하며 내 구원을 그에게 보여 주리라.”"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "시편 23 (22)",
      "subtitle": "주님은 나의 목자",
      "audioKey": "psalm_23",
      "antiphon": "주님은 나의 목자, 나는 아쉬울 것 없어라.",
      "verses": [
        {
          "num": 1,
          "text": "주님은 나의 목자, 나는 아쉬울 것 없어라. 푸른 풀밭에 나를 쉬게 하시고 잔잔한 물가로 나를 이끄시어 내 영혼에 생기 돋우어 주시네."
        },
        {
          "num": 2,
          "text": "그분 이름 위하여 바른길로 나를 이끄시네. 어둠의 골짜기를 간다 하여도 재앙을 두려워하지 않으리니 당신께서 저와 함께 계시기 때문이옵니다. 당신의 막대기와 지팡이가 저에게 위안을 주나이다."
        },
        {
          "num": 3,
          "text": "원수들 보는 앞에서 저에게 상을 차려 주시고 제 머리에 향유를 발라 주시니 제 술잔도 가득 차 넘치나이다."
        },
        {
          "num": 4,
          "text": "제 한평생 모든 날에 은총과 자애만이 저를 따르리니 저는 아득한 날까지 주님의 집에 살으오리다."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "시편 51 (50)",
      "subtitle": "미제레레 — 참회와 하느님의 자비",
      "audioKey": "psalm_51",
      "antiphon": "하느님, 당신 자애에 따라 저를 불쌍히 여기소서.",
      "verses": [
        {
          "num": 1,
          "text": "하느님, 당신 자애에 따라 저를 불쌍히 여기소서. 당신의 크신 자비에 따라 저의 죄악을 지워 주소서. 저의 잘못을 말끔히 씻어 주시고 저의 죄를 깨끗이 없애 주소서."
        },
        {
          "num": 2,
          "text": "정녕 저는 제 죄악을 알고 제 죄는 늘 제 앞에 있나이다. 당신께, 오로지 당신께 잘못을 저지르고 당신 눈에 악한 짓을 제가 하였나이다."
        },
        {
          "num": 3,
          "text": "당신께서는 마음속의 진실을 기뻐하시고 제 깊은 곳에 지혜를 가르치시나이다. 우슬초로 저의 죄를 없애 주소서, 제가 깨끗해지리이다. 저를 씻어 주소서, 눈보다 더 희어지리이다."
        },
        {
          "num": 4,
          "text": "기쁨과 즐거움의 소리를 들려주소서. 당신께서 부수셨던 뼈들이 기뻐 춤추리이다. 제 죄에서 당신 얼굴을 돌리시고 저의 모든 허물을 지워 주소서."
        },
        {
          "num": 5,
          "text": "하느님, 제 안에 깨끗한 마음을 만들어 주시고 제 안에 굳건한 영을 새롭게 해 주소서. 당신 앞에서 저를 내치지 마시고 당신의 거룩한 영을 제게서 거두지 마소서."
        },
        {
          "num": 6,
          "text": "당신 구원의 기쁨을 제게 돌려주시고 한결같은 영으로 저를 받쳐 주소서. 주님, 제 입술을 열어 주소서. 제 입이 당신 찬양을 전하리이다."
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "시편 121 (120)",
      "subtitle": "나의 도움은 주님에게서 오네",
      "audioKey": "psalm_121",
      "antiphon": "나의 도움은 하늘과 땅을 만드신 주님에게서 오네.",
      "verses": [
        {
          "num": 1,
          "text": "나는 산들을 향하여 눈을 드네. 나의 도움은 어디에서 오는가? 나의 도움은 주님에게서 오네, 하늘과 땅을 만드신 분에게서."
        },
        {
          "num": 2,
          "text": "그분은 네 발이 흔들리지 않게 하시고 너를 지키시는 분은 졸지 않으시네. 보라, 이스라엘을 지키시는 분은 졸지도 잠들지도 않으시네."
        },
        {
          "num": 3,
          "text": "주님은 너를 지키시는 분, 주님은 네 오른쪽에 서 계신 네 그늘이시네. 낮에는 해가 너를 해치지 못하고 밤에는 달이 너를 해치지 못하리라."
        },
        {
          "num": 4,
          "text": "주님께서 너를 모든 악에서 지켜 주시고 네 생명을 지켜 주시리라. 주님께서 네가 나아갈 때나 들어올 때나 지금부터 영원까지 지켜 주시리라."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "시편 130 (129)",
      "subtitle": "깊은 구렁 속에서 — 고뇌 속의 부르짖음과 세상을 떠난 이들을 위한 기도",
      "audioKey": "psalm_130",
      "antiphon": "깊은 구렁 속에서 주님, 당신께 부르짖사오니, 주님, 제 소리를 들어주소서.",
      "verses": [
        {
          "num": 1,
          "text": "깊은 구렁 속에서 주님, 당신께 부르짖나이다. 주님, 제 소리를 들어주소서. 제 애원의 소리에 당신 귀를 기울여 주소서."
        },
        {
          "num": 2,
          "text": "주님, 당신께서 죄악을 헤아리신다면, 주님, 감당할 자 누구이리이까? 그러나 당신께는 용서가 있기에 사람들이 당신을 경외하리이다."
        },
        {
          "num": 3,
          "text": "나는 주님을 기다리네, 내 영혼이 기다리네. 그분의 말씀을 나는 바라네. 파수꾼이 새벽을 기다리기보다 내 영혼이 주님을 더 기다리네."
        },
        {
          "num": 4,
          "text": "파수꾼이 새벽을 기다리기보다 이스라엘은 주님을 더 기다려라. 주님께는 자애가 있고 풍요로운 구원이 있네. 그분께서는 이스라엘을 모든 죄악에서 구원하시리라."
        }
      ]
    }
  ],
  vi: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "Thánh Vịnh 91 (90)",
      "subtitle": "Được che chở dưới cánh Đấng Tối Cao",
      "audioKey": "psalm_91",
      "antiphon": "Người truyền cho thiên sứ gìn giữ bạn trên mọi nẻo đường.",
      "verses": [
        {
          "num": 1,
          "text": "Hỡi người sống trong nơi ẩn náu của Đấng Tối Cao, và cư ngụ dưới bóng Đấng Toàn Năng, hãy thưa cùng Chúa: “Ngài là đồn lũy, là nơi con ẩn náu, là Thiên Chúa của con, Đấng con hết lòng tin tưởng”."
        },
        {
          "num": 2,
          "text": "Chính Người sẽ giải thoát bạn khỏi lưới thợ săn và khỏi dịch bệnh hiểm nghèo. Người lấy lông vũ che chở bạn, dưới cánh Người bạn tìm được nơi ẩn náu; lòng thành tín của Người là khiên mộc và giáp trụ."
        },
        {
          "num": 3,
          "text": "Bạn sẽ không sợ kinh hoàng ban đêm, hay tên bay ban ngày, cũng chẳng sợ dịch bệnh hoành hành trong bóng tối, hay tai ương tàn phá lúc giữa trưa."
        },
        {
          "num": 4,
          "text": "Dù ngàn người ngã xuống bên cạnh bạn, và vạn người gục bên tay phải, nhưng tai họa sẽ chẳng tới gần bạn. Bạn chỉ cần mở mắt nhìn là thấy kẻ dữ bị báo ứng."
        },
        {
          "num": 5,
          "text": "Bởi bạn đã nhận Chúa làm nơi ẩn náu, chọn Đấng Tối Cao làm chốn nương thân, nên sẽ không gặp điều ác hại, và tai ương chẳng bén mảng tới lều bạn."
        },
        {
          "num": 6,
          "text": "Vì Người truyền cho các thiên sứ gìn giữ bạn trên mọi nẻo đường. Các vị sẽ nâng đỡ bạn trên tay, kẻo chân bạn vấp phải đá."
        },
        {
          "num": 7,
          "text": "Bạn sẽ bước đi trên rắn lục và hổ mang, đạp lên sư tử và thuồng luồng."
        },
        {
          "num": 8,
          "text": "“Vì người đó gắn bó với Ta nên Ta sẽ giải thoát; Ta sẽ che chở vì người đó biết danh Ta. Khi kêu cầu Ta, Ta sẽ đáp lời; lúc gian nan, Ta ở bên cạnh, giải thoát và ban vinh quang. Ta sẽ cho hưởng trường thọ và thấy ơn cứu độ của Ta.”"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "Thánh Vịnh 23 (22)",
      "subtitle": "Chúa là Mục Tử chăn dắt tôi",
      "audioKey": "psalm_23",
      "antiphon": "Chúa là mục tử chăn dắt tôi, tôi chẳng thiếu thốn gì.",
      "verses": [
        {
          "num": 1,
          "text": "Chúa là mục tử chăn dắt tôi, tôi chẳng thiếu thốn gì. Trong đồng cỏ xanh tươi, Người cho tôi nằm nghỉ. Người đưa tôi tới dòng nước trong lành và bổ sức cho tâm hồn tôi."
        },
        {
          "num": 2,
          "text": "Người dẫn tôi trên đường ngay nẻo chính vì danh dự của Người. Dù qua lũng tối âm u, con sợ gì nguy khốn, vì có Chúa ở cùng: côn trượng Ngài bảo vệ khiến con vững dạ an tâm."
        },
        {
          "num": 3,
          "text": "Chúa dọn sẵn bàn tiệc cho con ngay trước mặt quân thù; đầu con, Chúa xức đượm dầu thơm, ly rượu con đầy tràn chan chứa."
        },
        {
          "num": 4,
          "text": "Lòng nhân hậu và tình thương Chúa ấp ủ tôi suốt cả cuộc đời, và tôi được ở đền nhà Chúa những ngày tháng thật dài lâu."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "Thánh Vịnh 51 (50)",
      "subtitle": "Miserere — Lòng thống hối và Lòng Thương Xót Chúa",
      "audioKey": "psalm_51",
      "antiphon": "Lạy Thiên Chúa, xin lấy lòng nhân hậu xót thương con.",
      "verses": [
        {
          "num": 1,
          "text": "Lạy Thiên Chúa, xin lấy lòng nhân hậu xót thương con, mở lượng hải hà xóa tội con đã phạm. Xin rửa con sạch hết lỗi lầm, tội lỗi con, xin Ngài thanh tẩy."
        },
        {
          "num": 2,
          "text": "Vâng, con biết tội mình đã phạm, lỗi lầm cứ ám ảnh ngày đêm. Con đắc tội với Chúa, với một mình Chúa, dám làm điều dữ trái mắt Ngài."
        },
        {
          "num": 3,
          "text": "Ngài ưa thích tâm hồn chân thật, dạy con thấu triệt sự khôn ngoan trong đáy lòng. Xin dùng cành hương thảo rảy nước thanh tẩy con, con sẽ được tinh tuyền; xin rửa con cho sạch, con sẽ trắng hơn tuyết."
        },
        {
          "num": 4,
          "text": "Xin cho con được nghe tiếng reo mừng hoan hỷ, để xương cốt bị Ngài nghiền nát được nhảy múa tưng bừng. Xin ngoảnh mặt đừng nhìn tội con phạm, và xóa hết mọi lỗi lầm trong con."
        },
        {
          "num": 5,
          "text": "Lạy Chúa Trời, xin tạo cho con một tấm lòng trong trắng, đổi mới tinh thần cho con nên chung thủy. Xin đừng nỡ đuổi con không cho gần Nhan Thánh, đừng cất khỏi lòng con Thánh Thần của Ngài."
        },
        {
          "num": 6,
          "text": "Xin ban lại cho con niềm vui vì được Ngài cứu độ, và lấy tinh thần quảng đại đỡ nâng con. Lạy Chúa, xin mở miệng con, cho con cất tiếng ngợi khen Ngài."
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "Thánh Vịnh 121 (120)",
      "subtitle": "Ơn phù trợ đến từ Đức Chúa",
      "audioKey": "psalm_121",
      "antiphon": "Ơn phù trợ tôi đến từ Đức Chúa, Đấng dựng nên cả đất lẫn trời.",
      "verses": [
        {
          "num": 1,
          "text": "Tôi ngước mắt nhìn lên rặng núi: ơn phù trợ tôi đến từ đâu? Ơn phù trợ tôi đến từ Đức Chúa, Đấng dựng nên cả đất lẫn trời."
        },
        {
          "num": 2,
          "text": "Người chẳng để chân bạn xiêu té, Đấng gìn giữ bạn không ngủ gật bao giờ. Đấng gìn giữ Israel quả chẳng hề chợp mắt ngủ quên."
        },
        {
          "num": 3,
          "text": "Chính Chúa là Đấng gìn giữ bạn, Chúa là bóng mát che chở bên tay hữu bạn. Mặt trời sẽ không hại bạn ban ngày, và mặt trăng cũng chẳng hại chi ban đêm."
        },
        {
          "num": 4,
          "text": "Chúa gìn giữ bạn khỏi mọi điều bất hạnh, Người gìn giữ linh hồn bạn. Chúa gìn giữ bạn lúc ra đi cũng như lúc trở về, từ giờ đây cho đến muôn đời."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "Thánh Vịnh 130 (129)",
      "subtitle": "De Profundis — Tiếng kêu từ vực sâu và cầu cho các tín hữu đã qua đời",
      "audioKey": "psalm_130",
      "antiphon": "Từ vực sâu con kêu lên Chúa; lạy Chúa, xin nghe tiếng con.",
      "verses": [
        {
          "num": 1,
          "text": "Từ vực sâu con kêu lên Chúa, lạy Chúa, xin thương nghe tiếng con! Dám xin Ngài lắng tai để ý nghe lời con tha thiết nguyện cầu."
        },
        {
          "num": 2,
          "text": "Ôi lạy Chúa, nếu Ngài chấp tội, nào có ai đứng vững được chăng? Nhưng Chúa vẫn rộng lòng tha thứ, để chúng con biết kính sợ Ngài."
        },
        {
          "num": 3,
          "text": "Mong đợi Chúa, tôi hết lòng mong đợi, cậy trông ở lời Người. Hồn tôi trông chờ Chúa còn hơn lính gác mong đợi rạng đông."
        },
        {
          "num": 4,
          "text": "Hơn lính gác mong đợi rạng đông, cậy trông Chúa đi, hỡi Israel! Bởi vì Chúa luôn luôn từ bi, và hằng rộng tay cứu chuộc. Chính Người sẽ cứu chuộc Israel khỏi mọi tội lỗi."
        }
      ]
    }
  ],
  ml: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "സങ്കീർത്തനം 91 (90)",
      "subtitle": "അത്യുന്നതന്റെ ചിറകുകൾക്കടിയിലെ സംരക്ഷണം",
      "audioKey": "psalm_91",
      "antiphon": "നിന്റെ എല്ലാ വഴികളിലും നിന്നെ കാത്തുസൂക്ഷിക്കാൻ അവിടുന്ന് തന്റെ ദൂതന്മാരോട് കല്പിക്കും.",
      "verses": [
        {
          "num": 1,
          "text": "അത്യുന്നതന്റെ സങ്കേതത്തിൽ വസിക്കുകയും സർവ്വശക്തന്റെ തണലിൽ കഴിയുകയും ചെയ്യുന്നവൻ കർത്താവിനോടു പറയും: “എന്റെ അഭയവും എന്റെ കോട്ടയും ഞാൻ ആശ്രയിക്കുന്ന എന്റെ ദൈവവും” എന്ന്."
        },
        {
          "num": 2,
          "text": "വേടന്റെ കെണിയിൽനിന്നും മാരകമായ മഹാമാരിയിൽനിന്നും അവിടുന്ന് നിന്നെ രക്ഷിക്കും. തന്റെ തൂവലുകൾകൊണ്ട് അവിടുന്ന് നിന്നെ മറയ്ക്കും; അവിടുത്തെ ചിറകുകളുടെ കീഴിൽ നീ അഭയം തേടും; അവിടുത്തെ വിശ്വസ്തത നിനക്ക് പരിചയും കവചവുമാണ്."
        },
        {
          "num": 3,
          "text": "രാത്രിയിലെ ഭീകരതയെയോ പകൽ പറക്കുന്ന അമ്പിനെയോ ഇരുട്ടിൽ സഞ്ചരിക്കുന്ന മഹാമാരിയെയോ നട്ടുച്ചയ്ക്ക് സംഹരിക്കുന്ന ബാധയെയോ നീ ഭയപ്പെടുകയില്ല."
        },
        {
          "num": 4,
          "text": "നിന്റെ പാർശ്വത്തിൽ ആയിരം പേരും വലത്തുഭാഗത്ത് പതിനായിരം പേരും വീണേക്കാം; എന്നാൽ അത് നിന്നെ സമീപിക്കുകയില്ല. നീ കണ്ണുകൊണ്ട് നോക്കി ദുഷ്ടന്മാരുടെ പ്രതിഫലം കാണും."
        },
        {
          "num": 5,
          "text": "കർത്താവിനെ നീ നിന്റെ അഭയസ്ഥാനമാക്കുകയും അത്യുന്നതനെ നിന്റെ വാസസ്ഥലമാക്കുകയും ചെയ്തതിനാൽ ഒരു അനർത്ഥവും നിനക്ക് ഭവിക്കുകയില്ല; ഒരു ബാധയും നിന്റെ കൂടാരത്തെ സമീപിക്കുകയില്ല."
        },
        {
          "num": 6,
          "text": "നിന്റെ എല്ലാ വഴികളിലും നിന്നെ കാത്തുസൂക്ഷിക്കാൻ അവിടുന്ന് തന്റെ ദൂതന്മാരോട് കല്പിക്കും. നിന്റെ പാദം കല്ലിൽ തട്ടാതിരിക്കാൻ അവർ നിന്നെ കൈകളിൽ വഹിച്ചുകൊള്ളും."
        },
        {
          "num": 7,
          "text": "സിംഹത്തിന്മേലും അണലിമേലും നീ ചവിട്ടിനടക്കും; ബാലസിംഹത്തെയും സർപ്പത്തെയും നീ ചവിട്ടിമെതിക്കും."
        },
        {
          "num": 8,
          "text": "“അവൻ എന്നോട് സ്നേഹത്തിൽ ഒട്ടിനിൽക്കുന്നതിനാൽ ഞാൻ അവനെ രക്ഷിക്കും; എന്റെ നാമം അറിയുന്നതിനാൽ ഞാൻ അവനെ സംരക്ഷിക്കും. അവൻ എന്നെ വിളിച്ചപേക്ഷിക്കുമ്പോൾ ഞാൻ ഉത്തരമരുളും; കഷ്ടതയിൽ ഞാൻ അവനോടുകൂടെ ഉണ്ടായിരിക്കും; ഞാൻ അവനെ മോചിപ്പിക്കുകയും മഹത്വപ്പെടുത്തുകയും ചെയ്യും. ദീർഘായുസ്സുകൊണ്ട് ഞാൻ അവനെ തൃപ്തനാക്കുകയും എന്റെ രക്ഷ അവനു കാണിച്ചുകൊടുക്കുകയും ചെയ്യും.”"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "സങ്കീർത്തനം 23 (22)",
      "subtitle": "കർത്താവ് എന്റെ ഇടയനാകുന്നു",
      "audioKey": "psalm_23",
      "antiphon": "കർത്താവ് എന്റെ ഇടയനാകുന്നു; എനിക്കൊന്നിനും കുറവുണ്ടാകുകയില്ല.",
      "verses": [
        {
          "num": 1,
          "text": "കർത്താവ് എന്റെ ഇടയനാകുന്നു; എനിക്കൊന്നിനും കുറവുണ്ടാകുകയില്ല. പച്ചയായ പുൽത്തകിടിയിൽ അവിടുന്ന് എന്നെ ശയിപ്പിക്കുന്നു; ശാന്തമായ ജലാശയത്തിലേക്ക് അവിടുന്ന് എന്നെ നയിക്കുന്നു; എന്റെ ആത്മാവിന് അവിടുന്ന് ഉന്മേഷം നൽകുന്നു."
        },
        {
          "num": 2,
          "text": "തന്റെ നാമത്തെപ്രതി അവിടുന്ന് എന്നെ നീതിയുടെ പാതയിലൂടെ നയിക്കുന്നു. മരണത്തിന്റെ നിഴൽവീണ താഴ്‌വരയിലൂടെയാണ് ഞാൻ നടക്കുന്നതെങ്കിലും ഞാൻ തിന്മയെ ഭയപ്പെടുകയില്ല; എന്തെന്നാൽ അങ്ങ് എന്നോടുകൂടെയുണ്ട്; അങ്ങയുടെ വടിയും ദണ്ഡും എനിക്ക് ആശ്വാസമേകുന്നു."
        },
        {
          "num": 3,
          "text": "എന്റെ ശത്രുക്കളുടെ മുമ്പിൽ അങ്ങ് എനിക്കായി ഒരു മേശ ഒരുക്കുന്നു; എന്റെ ശിരസ്സ് അങ്ങ് തൈലംകൊണ്ട് അഭിഷേകം ചെയ്യുന്നു; എന്റെ പാനപാത്രം കവിഞ്ഞൊഴുകുന്നു."
        },
        {
          "num": 4,
          "text": "എന്റെ ആയുസ്സിന്റെ ദിനങ്ങളത്രയും നന്മയും കരുണയും എന്നെ അനുഗമിക്കും; കർത്താവിന്റെ ആലയത്തിൽ ഞാൻ എന്നേക്കും വസിക്കും."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "സങ്കീർത്തനം 51 (50)",
      "subtitle": "മിസെരേരെ — അനുതാപവും ദൈവകരുണയും",
      "audioKey": "psalm_51",
      "antiphon": "ദൈവമേ, അങ്ങയുടെ കാരുണ്യത്തിനൊത്ത് എന്നോടു കനിയണമേ.",
      "verses": [
        {
          "num": 1,
          "text": "ദൈവമേ, അങ്ങയുടെ കാരുണ്യത്തിനൊത്ത് എന്നോടു കനിയണമേ; അങ്ങയുടെ മഹത്തായ മനസ്സലിവിനൊത്ത് എന്റെ അതിക്രമങ്ങൾ മായ്ച്ചുകളയണമേ. എന്റെ അകൃത്യത്തിൽനിന്ന് എന്നെ പൂർണ്ണമായി കഴുകണമേ; എന്റെ പാപത്തിൽനിന്ന് എന്നെ ശുദ്ധീകരിക്കണമേ."
        },
        {
          "num": 2,
          "text": "എന്തെന്നാൽ എന്റെ അതിക്രമങ്ങൾ ഞാൻ അറിയുന്നു; എന്റെ പാപം എപ്പോഴും എന്റെ മുമ്പിലുണ്ട്. അങ്ങേയ്ക്കെതിരായി, അങ്ങേയ്ക്കു മാത്രമെതിരായി ഞാൻ പാപം ചെയ്തു; അങ്ങയുടെ ദൃഷ്ടിയിൽ തിന്മയായത് ഞാൻ പ്രവർത്തിച്ചു."
        },
        {
          "num": 3,
          "text": "അങ്ങ് അന്തരംഗത്തിൽ സത്യസന്ധത ആഗ്രഹിക്കുന്നു; എന്റെ ഹൃദയരഹസ്യത്തിൽ അങ്ങ് എനിക്ക് ജ്ഞാനം ഉപദേശിച്ചുതരുന്നു. സോപ്പാകൊണ്ട് എന്നെ ശുദ്ധീകരിക്കണമേ, ഞാൻ നിർമ്മലനാകും; എന്നെ കഴുകണമേ, ഞാൻ മഞ്ഞിനേക്കാൾ വെണ്മയുള്ളവനാകും."
        },
        {
          "num": 4,
          "text": "ആനന്ദവും സന്തോഷവും ഞാൻ കേൾക്കാനിടയാക്കണമേ; അങ്ങ് തകർത്ത അസ്ഥികൾ ആനന്ദിച്ചുല്ലസിക്കട്ടെ. എന്റെ പാപങ്ങളിൽനിന്ന് അങ്ങയുടെ മുഖം മറയ്ക്കണമേ; എന്റെ എല്ലാ അകൃത്യങ്ങളും മായ്ച്ചുകളയണമേ."
        },
        {
          "num": 5,
          "text": "ദൈവമേ, നിർമ്മലമായ ഒരു ഹൃദയം എന്നിൽ സൃഷ്ടിക്കണമേ; സ്ഥിരതയുള്ള ഒരു ആത്മാവിനെ എന്റെ ഉള്ളിൽ നവീകരിക്കണമേ. അങ്ങയുടെ സന്നിധിയിൽനിന്ന് എന്നെ തള്ളിക്കളയരുതേ; അങ്ങയുടെ പരിശുദ്ധാത്മാവിനെ എന്നിൽനിന്ന് എടുത്തുമാറ്റരുതേ."
        },
        {
          "num": 6,
          "text": "അങ്ങയുടെ രക്ഷയുടെ ആനന്ദം എനിക്ക് തിരികെത്തരണമേ; സന്നദ്ധതയുള്ള ആത്മാവിനാൽ എന്നെ താങ്ങിനിർത്തണമേ. കർത്താവേ, എന്റെ അധരങ്ങളെ തുറക്കണമേ; എന്റെ അധരം അങ്ങയുടെ സ്തുതി പ്രഘോഷിക്കും."
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "സങ്കീർത്തനം 121 (120)",
      "subtitle": "എന്റെ സഹായം കർത്താവിൽനിന്നു വരുന്നു",
      "audioKey": "psalm_121",
      "antiphon": "ആകാശവും ഭൂമിയും സൃഷ്ടിച്ച കർത്താവിൽനിന്നാണ് എനിക്ക് സഹായം വരുന്നത്.",
      "verses": [
        {
          "num": 1,
          "text": "ഞാൻ പർവ്വതങ്ങളിലേക്ക് കണ്ണുകൾ ഉയർത്തുന്നു; എനിക്ക് സഹായം എവിടെനിന്നു വരും? ആകാശവും ഭൂമിയും സൃഷ്ടിച്ച കർത്താവിൽനിന്നാണ് എനിക്ക് സഹായം വരുന്നത്."
        },
        {
          "num": 2,
          "text": "നിന്റെ പാദം വഴുതുവാൻ അവിടുന്ന് സമ്മതിക്കുകയില്ല; നിന്നെ കാക്കുന്നവൻ മയങ്ങുകയില്ല. ഇതാ, ഇസ്രായേലിന്റെ കാവൽക്കാരൻ മയങ്ങുകയോ ഉറങ്ങുകയോ ഇല്ല."
        },
        {
          "num": 3,
          "text": "കർത്താവാണ് നിന്റെ കാവൽക്കാരൻ; നിന്റെ വലത്തുഭാഗത്ത് കർത്താവ് നിനക്ക് തണലായി നിൽക്കുന്നു. പകൽ സൂര്യനോ രാത്രി ചന്ദ്രനോ നിന്നെ ഉപദ്രവിക്കുകയില്ല."
        },
        {
          "num": 4,
          "text": "എല്ലാ തിന്മകളിലുംനിന്ന് കർത്താവ് നിന്നെ കാത്തുകൊള്ളും; അവിടുന്ന് നിന്റെ ജീവനെ സംരക്ഷിക്കും. നിന്റെ വ്യാപാരങ്ങളെ ഇന്നുമുതൽ എന്നേക്കും കർത്താവ് കാത്തുസൂക്ഷിക്കും."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "സങ്കീർത്തനം 130 (129)",
      "subtitle": "അഗാധത്തിൽനിന്ന് — കഷ്ടതയിലും മരിച്ചവർക്കുവേണ്ടിയുമുള്ള നിലവിളി",
      "audioKey": "psalm_130",
      "antiphon": "കർത്താവേ, അഗാധത്തിൽനിന്ന് ഞാൻ അങ്ങയെ വിളിച്ചപേക്ഷിക്കുന്നു; കർത്താവേ, എന്റെ ശബ്ദം കേൾക്കണമേ.",
      "verses": [
        {
          "num": 1,
          "text": "കർത്താവേ, അഗാധത്തിൽനിന്ന് ഞാൻ അങ്ങയെ വിളിച്ചപേക്ഷിക്കുന്നു; കർത്താവേ, എന്റെ ശബ്ദം കേൾക്കണമേ. എന്റെ യാചനയുടെ സ്വരത്തിലേക്ക് അങ്ങയുടെ കാതുകൾ ശ്രദ്ധയുള്ളതായിരിക്കട്ടെ."
        },
        {
          "num": 2,
          "text": "കർത്താവേ, അങ്ങ് കുറ്റങ്ങൾ കണക്കിട്ടാൽ കർത്താവേ, ആർക്കു പിടിച്ചുനിൽക്കാനാവും? എന്നാൽ അങ്ങയെ ഭയപ്പെടേണ്ടതിന് അങ്ങയുടെ പക്കൽ പാപമോചനമുണ്ട്."
        },
        {
          "num": 3,
          "text": "ഞാൻ കർത്താവിനായി കാത്തിരിക്കുന്നു, എന്റെ ആത്മാവ് കാത്തിരിക്കുന്നു; അവിടുത്തെ വചനത്തിൽ ഞാൻ പ്രത്യാശ വയ്ക്കുന്നു. പ്രഭാതത്തിനായി കാത്തിരിക്കുന്ന കാവൽക്കാരെക്കാൾ അധികമായി എന്റെ ആത്മാവ് കർത്താവിനായി കാത്തിരിക്കുന്നു."
        },
        {
          "num": 4,
          "text": "ഇസ്രായേൽ കർത്താവിൽ പ്രത്യാശ വയ്ക്കട്ടെ; എന്തെന്നാൽ കർത്താവിന്റെ പക്കൽ കാരുണ്യവും സമൃദ്ധമായ വീണ്ടെടുപ്പുമുണ്ട്. അവിടുന്ന് ഇസ്രായേലിനെ അതിന്റെ എല്ലാ അകൃത്യങ്ങളിൽനിന്നും വീണ്ടെടുക്കും."
        }
      ]
    }
  ],
  id: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "Mazmur 91 (90)",
      "subtitle": "Perlindungan di bawah sayap Yang Mahatinggi",
      "audioKey": "psalm_91",
      "antiphon": "Ia akan memerintahkan malaikat-malaikat-Nya untuk menjaga engkau di segala jalanmu.",
      "verses": [
        {
          "num": 1,
          "text": "Orang yang duduk dalam lindungan Yang Mahatinggi dan bermalam dalam naungan Yang Mahakuasa akan berkata kepada Tuhan: «Tempat perlindunganku dan kubu pertahananku, Allahku, yang kupercayai»."
        },
        {
          "num": 2,
          "text": "Sungguh, Dialah yang akan melepaskan engkau dari jerat penangkap burung, dari penyakit sampar yang busuk. Dengan kepak-Nya Ia akan menudungi engkau, di bawah sayap-Nya engkau akan berlindung, kesetiaan-Nya ialah perisai dan pagar tembok."
        },
        {
          "num": 3,
          "text": "Engkau tak usah takut terhadap kedahsyatan malam, terhadap panah yang terbang di waktu siang, terhadap penyakit sampar yang berjalan di dalam gelap, terhadap penyakit menular yang mengamuk di waktu petang."
        },
        {
          "num": 4,
          "text": "Walau seribu orang rebah di sisimu, dan sepuluh ribu di sebelah kananmu, tetapi itu tidak akan menimpamu. Engkau hanya menontonnya dengan matamu sendiri dan melihat pembalasan terhadap orang-orang fasik."
        },
        {
          "num": 5,
          "text": "Sebab Tuhan ialah tempat perlindunganmu, Yang Mahatinggi telah kaubuat tempat perteduhanmu, malapetaka tidak akan menimpa kamu, dan tulah tidak akan mendekat kepada kemahmu."
        },
        {
          "num": 6,
          "text": "Sebab malaikat-malaikat-Nya akan diperintahkan-Nya kepadamu untuk menjaga engkau di segala jalanmu. Mereka akan menatang engkau di atas tangannya, supaya kakimu jangan terantuk kepada batu."
        },
        {
          "num": 7,
          "text": "Singa dan ular tedung akan kaulangkahi, engkau akan menginjak anak singa dan ular naga."
        },
        {
          "num": 8,
          "text": "«Sungguh, hatinya melekat kepada-Ku, maka Aku akan meluputkannya, Aku akan membentenginya, sebab ia mengenal nama-Ku. Bila ia berseru kepada-Ku, Aku akan menjawab, Aku akan menyertai dia dalam kesesakan, Aku akan meluputkannya dan memuliakannya. Dengan panjang umur akan Kukenyangkan dia, dan akan Kuperlihatkan kepadanya keselamatan dari-Ku.»"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "Mazmur 23 (22)",
      "subtitle": "Tuhan adalah Gembalaku",
      "audioKey": "psalm_23",
      "antiphon": "Tuhan adalah gembalaku, takkan kekurangan aku.",
      "verses": [
        {
          "num": 1,
          "text": "Tuhan adalah gembalaku, takkan kekurangan aku. Ia membaringkan aku di padang yang berumput hijau, Ia membimbing aku ke air yang tenang; Ia menyegarkan jiwaku."
        },
        {
          "num": 2,
          "text": "Ia menuntun aku di jalan yang benar oleh karena nama-Nya. Sekalipun aku berjalan dalam lembah kekelaman, aku tidak takut bahaya, sebab Engkau besertaku; gada-Mu dan tongkat-Mu, itulah yang menghibur aku."
        },
        {
          "num": 3,
          "text": "Engkau menyediakan hidangan bagiku, di hadapan lawanku; Engkau mengurapi kepalaku dengan minyak; pialaku penuh melimpah."
        },
        {
          "num": 4,
          "text": "Kebajikan dan kemurahan belaka akan mengikuti aku, seumur hidupku; dan aku akan diam dalam rumah Tuhan sepanjang masa."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "Mazmur 51 (50)",
      "subtitle": "Miserere — Pertobatan dan Kerahiman Allah",
      "audioKey": "psalm_51",
      "antiphon": "Kasihanilah aku, ya Allah, menurut kasih setia-Mu.",
      "verses": [
        {
          "num": 1,
          "text": "Kasihanilah aku, ya Allah, menurut kasih setia-Mu, hapuskanlah pelanggaranku menurut rahmat-Mu yang besar! Bersihkanlah aku seluruhnya dari kesalahanku, dan tahirkanlah aku dari dosaku!"
        },
        {
          "num": 2,
          "text": "Sebab aku sendiri sadar akan pelanggaranku, aku senantiasa bergumul dengan dosaku. Terhadap Engkau, terhadap Engkau sajalah aku telah berdosa dan melakukan apa yang Kauanggap jahat."
        },
        {
          "num": 3,
          "text": "Sesungguhnya, Engkau berkenan akan kebenaran dalam batin, dan dengan diam-diam Engkau memberitahukan hikmat kepadaku. Bersihkanlah aku dari pada dosaku dengan hisop, maka aku menjadi tahir, basuhlah aku, maka aku menjadi lebih putih dari salju!"
        },
        {
          "num": 4,
          "text": "Biarlah aku mendengar kegirangan dan sukacita, biarlah tulang yang Kauremukkan bersorak-sorak kembali! Sembunyikanlah wajah-Mu terhadap dosaku, hapuskanlah segala kesalahanku!"
        },
        {
          "num": 5,
          "text": "Jadikanlah hatiku tahir, ya Allah, dan perbaharuilah batinku dengan roh yang teguh! Janganlah membuang aku dari hadapan-Mu, dan janganlah mengambil roh-Mu yang kudus dari padaku!"
        },
        {
          "num": 6,
          "text": "Bangkitkanlah kembali padaku kegirangan karena selamat yang dari pada-Mu, dan lengkapilah aku dengan roh yang rela! Ya Tuhan, bukalah bibirku, supaya mulutku memberitakan puji-pujian kepada-Mu!"
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "Mazmur 121 (120)",
      "subtitle": "Pertolonganku ialah dari Tuhan",
      "audioKey": "psalm_121",
      "antiphon": "Pertolonganku ialah dari Tuhan, yang menjadikan langit dan bumi.",
      "verses": [
        {
          "num": 1,
          "text": "Aku melayangkan mataku ke gunung-gunung; dari manakah akan datang pertolonganku? Pertolonganku ialah dari Tuhan, yang menjadikan langit dan bumi."
        },
        {
          "num": 2,
          "text": "Ia takkan membiarkan kakimu goyah, Penjagamu tidak akan terlelap. Sesungguhnya tidak terlelap dan tidak tertidur Penjaga Israel."
        },
        {
          "num": 3,
          "text": "Tuhanlah Penjagamu, Tuhanlah naunganmu di sebelah tangan kananmu. Matahari tidak menyakiti engkau pada waktu siang, atau bulan pada waktu malam."
        },
        {
          "num": 4,
          "text": "Tuhan akan menjaga engkau terhadap segala kecelakaan; Ia akan menjaga nyawamu. Tuhan akan menjaga keluar masukmu, dari sekarang sampai selama-lamanya."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "Mazmur 130 (129)",
      "subtitle": "De Profundis — Seruan dari jurang kesesakan dan bagi arwah",
      "audioKey": "psalm_130",
      "antiphon": "Dari jurang yang dalam aku berseru kepada-Mu, ya Tuhan; Tuhan, dengarkanlah suaraku.",
      "verses": [
        {
          "num": 1,
          "text": "Dari jurang yang dalam aku berseru kepada-Mu, ya Tuhan! Tuhan, dengarkanlah suaraku! Biarlah telinga-Mu menaruh perhatian kepada suara permohonanku."
        },
        {
          "num": 2,
          "text": "Jika Engkau, ya Tuhan, mengingat-ingat kesalahan-kesalahan, Tuhan, siapakah yang dapat tahan? Tetapi pada-Mu ada pengampunan, supaya Engkau ditakuti orang."
        },
        {
          "num": 3,
          "text": "Aku menanti-nantikan Tuhan, jiwaku menanti-nanti, dan aku mengharapkan firman-Nya. Jiwaku mengharapkan Tuhan lebih dari pada pengawal mengharapkan pagi."
        },
        {
          "num": 4,
          "text": "Berharaplah kepada Tuhan, hai Israel! Sebab pada Tuhan ada kasih setia, dan Ia banyak kali membebaskan. Dialah yang akan membebaskan Israel dari segala kesalahannya."
        }
      ]
    }
  ],
  sw: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "Zaburi 91 (90)",
      "subtitle": "Ulinzi chini ya mabawa ya Aliye Juu",
      "audioKey": "psalm_91",
      "antiphon": "Atawaagiza malaika zake wakulinde katika njia zako zote.",
      "verses": [
        {
          "num": 1,
          "text": "Aketiye mahali pa siri pake Aliye Juu, na kukaa katika uvuli wake Mwenyezi, atasema juu ya Bwana: «Kimbilio langu na ngome yangu, Mungu wangu ninayemtumaini»."
        },
        {
          "num": 2,
          "text": "Maana Yeye atakuokoa na mtego wa mwindaji, na katika tauni iharibuyo. Kwa manyoya yake atakufunika, chini ya mbawa zake utapata kimbilio; uaminifu wake ni ngao na kigao."
        },
        {
          "num": 3,
          "text": "Hutaogopa hofu ya usiku, wala mshale urukao mchana, wala tauni ipitayo gizani, wala uharibifu uharibuo adhuhuri."
        },
        {
          "num": 4,
          "text": "Ijapo watu elfu wataanguka ubavuni pako, na kumi elfu mkono wako wa kuume, lakini haitakukaribia wewe. Utatazama tu kwa macho yako na kuona malipo ya waovu."
        },
        {
          "num": 5,
          "text": "Kwa kuwa umemfanya Bwana kuwa kimbilio lako, na Aliye Juu kuwa makao yako, mabaya hayatakupata wewe, wala tauni haitakaribia hema yako."
        },
        {
          "num": 6,
          "text": "Kwa maana atakuagizia malaika zake wakulinde katika njia zako zote. Mikononi mwao watakuchukua, usije ukajikwaa mguu wako katika jiwe."
        },
        {
          "num": 7,
          "text": "Utakanyaga simba na nyoka, mwana-simba na joka utawaseta kwa miguu."
        },
        {
          "num": 8,
          "text": "«Kwa kuwa ameshikamana nami kwa upendo, nitamwokoa; nitamlinda kwa kuwa amelijua jina langu. Ataniita nami nitamwitikia; nitakuwa pamoja naye taabuni, nitamwokoa na kumtukuza. Kwa siku nyingi nitamshibisha, nami nitamwonyesha wokovu wangu.»"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "Zaburi 23 (22)",
      "subtitle": "Bwana ndiye Mchungaji wangu",
      "audioKey": "psalm_23",
      "antiphon": "Bwana ndiye mchungaji wangu, sitapungukiwa na kitu.",
      "verses": [
        {
          "num": 1,
          "text": "Bwana ndiye mchungaji wangu, sitapungukiwa na kitu. Katika malisho ya majani mabichi hunilaza, kando ya maji ya utulivu huniongoza. Hunihuisha nafsi yangu."
        },
        {
          "num": 2,
          "text": "Huniongoza katika njia za haki kwa ajili ya jina lake. Naam, nijapopita kati ya bonde la uvuli wa mauti, sitaogopa mabaya; kwa maana Wewe upo pamoja nami; fimbo yako na gongo lako vyanifariji."
        },
        {
          "num": 3,
          "text": "Waandaa meza mbele yangu, machoni pa watesi wangu. Umenipaka mafuta kichwani pangu, na kikombe changu kinafurika."
        },
        {
          "num": 4,
          "text": "Hakika wema na fadhili zitanifuata siku zote za maisha yangu, nami nitakaa nyumbani mwa Bwana milele."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "Zaburi 51 (50)",
      "subtitle": "Miserere — Toba na Huruma ya Mungu",
      "audioKey": "psalm_51",
      "antiphon": "Ee Mungu, unirehemu sawasawa na fadhili zako.",
      "verses": [
        {
          "num": 1,
          "text": "Ee Mungu, unirehemu sawasawa na fadhili zako; kiasi cha wingi wa rehema zako, uyafute makosa yangu. Unioshe kabisa na uovu wangu, unitakase dhambi zangu."
        },
        {
          "num": 2,
          "text": "Maana nimejua mimi makosa yangu, na dhambi yangu i mbele yangu daima. Nimekutenda dhambi Wewe peke yako, na kufanya maovu mbele za macho yako."
        },
        {
          "num": 3,
          "text": "Tazama, wapendezwa na kweli iliyo moyoni; nawe utanijulisha hekima kwa siri. Unisafishe kwa hisopo nami nitakuwa safi; unioshe, nami nitakuwa mweupe kuliko theluji."
        },
        {
          "num": 4,
          "text": "Unifanye kusikia furaha na shangwe, mifupa uliyoiponda ifurahi. Ufumbie macho dhambi zangu, uzifute hatia zangu zote."
        },
        {
          "num": 5,
          "text": "Ee Mungu, uniumbie moyo safi, uifanye upya roho iliyotulia ndani yangu. Usinitenge na uso wako, wala roho yako mtakatifu usiniondolee."
        },
        {
          "num": 6,
          "text": "Unirudishie furaha ya wokovu wako, unitegemeze kwa roho ya wepesi. Ee Bwana, uifumbue midomo yangu, na kinywa changu kitazinena sifa zako."
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "Zaburi 121 (120)",
      "subtitle": "Msaada wangu u katika Bwana",
      "audioKey": "psalm_121",
      "antiphon": "Msaada wangu u katika Bwana, aliyezifanya mbingu na nchi.",
      "verses": [
        {
          "num": 1,
          "text": "Nitayainua macho yangu niitazame milima: msaada wangu utatoka wapi? Msaada wangu u katika Bwana, aliyezifanya mbingu na nchi."
        },
        {
          "num": 2,
          "text": "Asiuache mguu wako usogezwe; asisinzie akulindaye. Tazama, yeye aliye mlinzi wa Israeli hatasinzia wala hatalala usingizi."
        },
        {
          "num": 3,
          "text": "Bwana ndiye mlinzi wako, Bwana ni uvuli kwako mkono wako wa kuume. Jua halitakupiga mchana, wala mwezi wakati wa usiku."
        },
        {
          "num": 4,
          "text": "Bwana atakulinda na mabaya yote, atailinda nafsi yako. Bwana atakulinda utokapo na uingiapo, tangu sasa na hata milele."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "Zaburi 130 (129)",
      "subtitle": "De Profundis — Kilio kutoka vilindini na kwa ajili ya marehemu",
      "audioKey": "psalm_130",
      "antiphon": "Kutoka vilindini nimekulilia, Ee Bwana; Bwana, uisikie sauti yangu.",
      "verses": [
        {
          "num": 1,
          "text": "Kutoka vilindini nimekulilia, Ee Bwana; Ee Bwana, uisikie sauti yangu! Masikio yako na yaisikilize sauti ya dua zangu."
        },
        {
          "num": 2,
          "text": "Bwana, kama Wewe ungehesabu maovu, Ee Bwana, nani angesimama? Lakini kwako kuna msamaha, ili Wewe uogopwe."
        },
        {
          "num": 3,
          "text": "Nimemngoja Bwana, roho yangu imengoja, na neno lake nimelitumainia. Nafsi yangu inamngoja Bwana kuliko walinzi wangojavyo asubuhi."
        },
        {
          "num": 4,
          "text": "Ee Israeli, umtarajie Bwana; maana kwa Bwana kuna fadhili, na kwake kuna ukombozi mwingi. Yeye atamkomboa Israeli na maovu yake yote."
        }
      ]
    }
  ],
  hr: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "Psalam 91 (90)",
      "subtitle": "Zaštita pod krilima Svevišnjega",
      "audioKey": "psalm_91",
      "antiphon": "Anđelima svojim zapovjedi za tebe da te čuvaju na svim putovima tvojim.",
      "verses": [
        {
          "num": 1,
          "text": "Ti što prebivaš pod zaštitom Svevišnjega, što počivaš u sjeni Svemogućega, reci Gospodinu: «Utočište moje i utvrdo moja, Bože moj u koga se uzdam!»"
        },
        {
          "num": 2,
          "text": "Jer on će te osloboditi od zamke ptičarske, od kuge pogubne. Svojim će te krilima zaštititi i pod njegova ćeš se krila skloniti: vjernost je njegova štit i obrana."
        },
        {
          "num": 3,
          "text": "Nećeš se bojati strašila noćnoga ni strelice što leti danju, ni kuge što se šulja kroz tmine, ni pošasti što pustoši o podne."
        },
        {
          "num": 4,
          "text": "Past će tisuća pokraj tebe i deset tisuća s desne tvoje, ali tebi se neće približiti. Tek što okom pogledaš, već ćeš vidjeti plaću grešnika."
        },
        {
          "num": 5,
          "text": "Jer Gospodin je utočište tvoje, Svevišnjega si izabrao za okrilje svoje. Neće te snaći nesreća, nevolja se neće prikučiti šatoru tvojemu."
        },
        {
          "num": 6,
          "text": "Jer anđelima svojim zapovjedi da te čuvaju na svim putovima tvojim. Na rukama će te nositi da se ne spotakneš o kamen."
        },
        {
          "num": 7,
          "text": "Nogom ćeš gaziti lava i ljuticu, zgazit ćeš lavića i zmaja."
        },
        {
          "num": 8,
          "text": "«Izbavit ću ga jer me ljubi, zaštitit ću ga jer poznaje ime moje. Zazvat će me, a ja ću ga uslišati, s njim ću biti u nevolji, spasit ću ga i proslaviti. Nasitit ću ga danima mnogim, pokazat ću mu spasenje svoje.»"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "Psalam 23 (22)",
      "subtitle": "Gospodin je pastir moj",
      "audioKey": "psalm_23",
      "antiphon": "Gospodin je pastir moj: ni u čem ja ne oskudijevam.",
      "verses": [
        {
          "num": 1,
          "text": "Gospodin je pastir moj: ni u čem ja ne oskudijevam; na poljanama zelenim on mi daje odmora. Na vrutke me tihane vodi i krijepi dušu moju."
        },
        {
          "num": 2,
          "text": "Stazama pravim on me upravlja radi imena svojega. Pa da mi je i dolinom smrti proći, zla se ne bojim, jer si ti sa mnom: tvoj štap i palica tvoja utjeha su meni."
        },
        {
          "num": 3,
          "text": "Trpezu preda mnom prostireš na oči dušmanima mojim. Uljem mi glavu mažeš, čaša se moja prelijeva."
        },
        {
          "num": 4,
          "text": "Dobrota i milost pratit će mene sve dane života moga. U Gospodnjem ću domu prebivati kroz dane mnoge."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "Psalam 51 (50)",
      "subtitle": "Miserere — Pokajanje i Božje milosrđe",
      "audioKey": "psalm_51",
      "antiphon": "Smiluj mi se, Bože, po milosrđu svome.",
      "verses": [
        {
          "num": 1,
          "text": "Smiluj mi se, Bože, po milosrđu svome, po velikom smilovanju izbriši moje bezakonje! Operi me svega od moje krivice, od grijeha me moga očisti!"
        },
        {
          "num": 2,
          "text": "Bezakonje svoje priznajem, grijeh je moj svagda preda mnom. Tebi, samom tebi ja sam zgriješio i učinio što je zlo pred tobom."
        },
        {
          "num": 3,
          "text": "Evo, ti ljubiš srce iskreno, u dubini duše učiš me mudrosti. Poškropi me izopom da se očistim, operi me, i bit ću bjelji od snijega!"
        },
        {
          "num": 4,
          "text": "Objavi mi radost i veselje, nek se obraduju kosti satrvene! Odvrati lice od grijeha mojih, izbriši svu moju krivicu!"
        },
        {
          "num": 5,
          "text": "Čisto srce stvori mi, Bože, i duh postojan obnovi u meni! Ne odbaci me od lica svojega i svoga svetog duha ne oduzmi od mene!"
        },
        {
          "num": 6,
          "text": "Vrati mi radost svoga spasenja i učvrsti me duhom spremnim! Otvori, Gospodine, usne moje, i usta će moja navješćivati hvalu tvoju."
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "Psalam 121 (120)",
      "subtitle": "Pomoć je moja od Gospodina",
      "audioKey": "psalm_121",
      "antiphon": "Pomoć je moja od Gospodina koji stvori nebo i zemlju.",
      "verses": [
        {
          "num": 1,
          "text": "K brdima oči svoje uzdižem: odakle će mi doći pomoć? Pomoć je moja od Gospodina koji stvori nebo i zemlju."
        },
        {
          "num": 2,
          "text": "Tvojoj nozi on posrnuti ne da i neće zadrijemati onaj što te čuva. Ne, ne drijema i ne spava onaj što čuva Izraela."
        },
        {
          "num": 3,
          "text": "Gospodin je čuvar tvoj, Gospodin je zasjen tvoj s desne tvoje! Neće ti sunce nauditi danju ni mjesec noću."
        },
        {
          "num": 4,
          "text": "Čuvao te Gospodin od zla svakoga, čuvao dušu tvoju! Čuvao Gospodin tvoj izlazak i povratak odsada dovijeka."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "Psalam 130 (129)",
      "subtitle": "De Profundis — Vapaj iz dubine i za pokojne",
      "audioKey": "psalm_130",
      "antiphon": "Iz dubine vapijem tebi, Gospodine: Gospodine, usliši glas moj!",
      "verses": [
        {
          "num": 1,
          "text": "Iz dubine vapijem tebi, Gospodine: Gospodine, usliši glas moj! Neka pazi uho tvoje na glas moga vapaja!"
        },
        {
          "num": 2,
          "text": "Ako se, Gospodine, grijeha budeš spominjao, Gospodine, tko će opstati? Al' u tebe je praštanje, da bi te se bojali."
        },
        {
          "num": 3,
          "text": "U Gospodina ja se uzdam, duša se moja u njegovu uzda riječ. Duša moja čeka Gospodina više no zoru straža noćna."
        },
        {
          "num": 4,
          "text": "Više no zoru straža noćna nek Izrael čeka Gospodina. Jer je u Gospodina milosrđe i obilno je u njega otkupljenje; on će otkupiti Izraela od svih grijeha njegovih."
        }
      ]
    }
  ],
  ht: [
    {
      "id": "psalm_91",
      "number": 91,
      "vulgateNumber": 90,
      "latinTitle": "Qui habitat in adiutorio Altissimi",
      "title": "Sòm 91 (90)",
      "subtitle": "Pwoteksyon anba zèl Bondye ki anwo nèt la",
      "audioKey": "psalm_91",
      "antiphon": "Li bay zanj li yo lòd pou yo veye sou ou nan tout chemen ou yo.",
      "verses": [
        {
          "num": 1,
          "text": "Moun ki rete anba pwoteksyon Bondye ki anwo nèt la, ki poze nan lonbraj Toutpuisan an, li di Granmèt la: «Ou se refij mwen ak fòtrès mwen, Bondye mwen, nan ou mwen mete konfyans mwen!»"
        },
        {
          "num": 2,
          "text": "Se li menm k'ap delivre ou anba pyèj chasè a, ak anba maladi k'ap detwi a. L'ap kouvri ou ak plim zèl li, anba zèl li w'ap jwenn refij; fidelite li se yon boukliye ak yon zam pwoteksyon."
        },
        {
          "num": 3,
          "text": "Ou p'ap pè laperèz lannwit, ni flèch k'ap vole lajounen, ni maladi k'ap mache nan fènwa, ni epidemi k'ap fè ravaj gwo midi."
        },
        {
          "num": 4,
          "text": "Mil moun mèt tonbe bò kote ou, dimil adwat ou, sa p'ap rive sou ou. W'ap sèlman gade ak je ou epi w'ap wè rekonpans mechan yo."
        },
        {
          "num": 5,
          "text": "Paske ou pran Granmèt la pou refij ou, ou fè Bondye ki anwo nèt la tounen abri ou, okenn malè p'ap rive ou, okenn kalamite p'ap pwoche bò tant ou."
        },
        {
          "num": 6,
          "text": "Paske li bay zanj li yo lòd pou ou, pou yo veye sou ou nan tout chemen ou yo. Y'ap pote ou sou men yo, pou pye ou pa konyen sou wòch."
        },
        {
          "num": 7,
          "text": "W'ap mache sou koulèv ak vipè, w'ap pile lyon ak dragon anba pye ou."
        },
        {
          "num": 8,
          "text": "«Paske li atache ak mwen, m'ap delivre li; m'ap pwoteje li paske li konnen non mwen. L'ap rele mwen epi m'ap reponn li; m'ap avèk li nan tribilasyon, m'ap delivre li epi m'ap ba li glwa. M'ap ba li lavi ki long epi m'ap fè li wè delivrans mwen an.»"
        }
      ]
    },
    {
      "id": "psalm_23",
      "number": 23,
      "vulgateNumber": 22,
      "latinTitle": "Dominus pascit me",
      "title": "Sòm 23 (22)",
      "subtitle": "Granmèt la se Bèje mwen",
      "audioKey": "psalm_23",
      "antiphon": "Granmèt la se bèje mwen, mwen p'ap manke anyen.",
      "verses": [
        {
          "num": 1,
          "text": "Granmèt la se bèje mwen: mwen p'ap manke anyen. Nan savann zèb vèt li fè mwen kouche; li mennen mwen bò dlo ki trankil, li remonte nanm mwen."
        },
        {
          "num": 2,
          "text": "Li kondui mwen nan chemen ki dwat poutèt non li. Menm si m'ap mache nan ravin fènwa lanmò a, mwen p'ap pè okenn mal, paske ou la avèk mwen: baton ou ak bwa ou se yo ki ban mwen kouraj."
        },
        {
          "num": 3,
          "text": "Ou pare yon tab devan mwen anfas lènmi mwen yo; ou vide lwil santi bon sou tèt mwen, gode mwen plen ap debòde."
        },
        {
          "num": 4,
          "text": "Wi, bonte ak gras ap suiv mwen chak jou nan lavi mwen, epi m'ap rete nan kay Granmèt la pou tout tan."
        }
      ]
    },
    {
      "id": "psalm_51",
      "number": 51,
      "vulgateNumber": 50,
      "latinTitle": "Miserere mei, Deus",
      "title": "Sòm 51 (50)",
      "subtitle": "Miserere — Repantans ak Mizèrikòd Bondye",
      "audioKey": "psalm_51",
      "antiphon": "Gen pitye pou mwen, Bondye, dapre bonte ou.",
      "verses": [
        {
          "num": 1,
          "text": "Gen pitye pou mwen, Bondye, dapre bonte ou; dapre gwo mizèrikòd ou a, efase fòt mwen yo. Lave mwen nèt anba fot mwen an, epi netwaye mwen anba peche mwen an."
        },
        {
          "num": 2,
          "text": "Paske mwen rekonèt fot mwen, epi peche mwen toujou la devan mwen. Se kont ou menm, kont ou menm sèl mwen peche, mwen fè sa ki mal devan je ou."
        },
        {
          "num": 3,
          "text": "Men ou renmen verite nan fon kè a, epi nan sekrè ou aprann mwen sajès. Netwaye mwen avèk izòp epi m'ap vin pwòp; lave mwen epi m'ap vin pi blan pase lanèj."
        },
        {
          "num": 4,
          "text": "Fè mwen tande kè kontan ak lajwa, pou zo ou te kraze yo kapab danse. Vire figi ou lwen peche mwen yo, efase tout fòt mwen yo."
        },
        {
          "num": 5,
          "text": "Kreye nan mwen yon kè ki pwòp, o Bondye, epi renouvle yon lespri ki fèm nan mwen. Pa chase mwen lwen prezans ou, epi pa retire Sentespri ou la nan mwen."
        },
        {
          "num": 6,
          "text": "Ban mwen kè kontan delivrans ou a ankò, epi soutni mwen ak yon lespri ki plen bon volonte. Granmèt, louvri bouch mwen, epi bouch mwen va pwoklame lwanj ou."
        }
      ]
    },
    {
      "id": "psalm_121",
      "number": 121,
      "vulgateNumber": 120,
      "latinTitle": "Levavi oculos meos in montes",
      "title": "Sòm 121 (120)",
      "subtitle": "Sekou mwen soti nan Granmèt la",
      "audioKey": "psalm_121",
      "antiphon": "Sekou mwen soti nan Granmèt la, ki te fè syèl la ak tè a.",
      "verses": [
        {
          "num": 1,
          "text": "Mwen leve je mwen gade sou mòn yo: ki bò sekou mwen ap soti? Sekou mwen soti nan Granmèt la, ki te fè syèl la ak tè a."
        },
        {
          "num": 2,
          "text": "Li p'ap kite pye ou glise; sa a k'ap veye sou ou a p'ap kabicha. Non, li p'ap kabicha ni li p'ap dòmi, sa a k'ap veye sou Izrayèl la."
        },
        {
          "num": 3,
          "text": "Granmèt la se gadyen ou, Granmèt la se lonbraj ou sou bò men dwat ou. Lajounen solèy la p'ap boule ou, ni lalin nan pandan lannwit."
        },
        {
          "num": 4,
          "text": "Granmèt la ap pwoteje ou kont tout mal, l'ap veye sou lavi ou. Granmèt la ap veye sou ou lè w'ap soti ak lè w'ap antre, kounye a e pou tout tan."
        }
      ]
    },
    {
      "id": "psalm_130",
      "number": 130,
      "vulgateNumber": 129,
      "latinTitle": "De profundis clamavi ad te",
      "title": "Sòm 130 (129)",
      "subtitle": "De Profundis — Rele nan soufrans ak lapriyè pou mò yo",
      "audioKey": "psalm_130",
      "antiphon": "Nan fon kote mwen ye a mwen rele nan pye ou, Granmèt; Granmèt, tande vwa mwen.",
      "verses": [
        {
          "num": 1,
          "text": "Nan fon kote mwen ye a mwen rele nan pye ou, Granmèt; Granmèt, tande vwa mwen! Se pou zòrèy ou yo koute vwa siplikasyon mwen!"
        },
        {
          "num": 2,
          "text": "Si ou kenbe kont peche yo, Granmèt, Granmèt, ki moun ki va kapab kanpe? Men bò kote ou gen padon, pou yo kapab gen krentif pou ou."
        },
        {
          "num": 3,
          "text": "Mwen espere nan Granmèt la, nanm mwen espere, epi m'ap tann pawòl li. Nanm mwen ap tann Granmèt la plis pase gad k'ap tann douvanjou."
        },
        {
          "num": 4,
          "text": "Plis pase gad k'ap tann douvanjou, se pou Izrayèl mete espwa li nan Granmèt la, paske bò kote Granmèt la gen mizèrikòd ak delivrans an abondans. Se li menm ki va delivre Izrayèl anba tout fòt li yo."
        }
      ]
    }
  ]
};
