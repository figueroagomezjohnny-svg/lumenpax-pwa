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
  ]
};

