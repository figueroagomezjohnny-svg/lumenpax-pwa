export interface ConfessionStep {
  number: number;
  title: string;
  desc: string;
}

export interface CommandmentExam {
  number: number;
  commandment: string;
  points: string[];
}

export type ExaminationPoint = CommandmentExam;

export interface ConfessionGuideData {
  title: string;
  subtitle: string;
  stepsTitle: string;
  steps: ConfessionStep[];
  examinationTitle: string;
  commandments: CommandmentExam[];
  actOfContritionTitle: string;
  actOfContrition: string;
  absolutionNote: string;
  closeBtn: string;
}

export const CONFESSION_GUIDES: Record<string, ConfessionGuideData> = {
  es: {
    title: "Preparación para la Confesión",
    subtitle: "Sacramento de la Reconciliación y Penitencia (Catecismo de la Iglesia Católica)",
    stepsTitle: "Los 5 Pasos para una Buena Confesión",
    steps: [
      { number: 1, title: "Examen de Conciencia", desc: "Reconocer con sincera humildad y luz de Dios los pecados cometidos desde la última confesión bien hecha." },
      { number: 2, title: "Dolor de los Pecados", desc: "Verdadera pena del alma por haber ofendido a Dios, bondad infinita, y haber dañado a los hermanos." },
      { number: 3, title: "Propósito de Enmienda", desc: "Firme resolución de no volver a pecar y de evitar las ocasiones próximas de pecado." },
      { number: 4, title: "Confesar los Pecados al Sacerdote", desc: "Manifestar con humildad, sinceridad e integridad todos los pecados graves al confesor." },
      { number: 5, title: "Cumplir la Penitencia", desc: "Rezar o realizar la obra de satisfacción que el sacerdote nos impone para reparar espiritualmente." }
    ],
    examinationTitle: "Examen de Conciencia según los 10 Mandamientos",
    commandments: [
      {
        number: 1,
        commandment: "Amarás a Dios sobre todas las cosas",
        points: [
          "¿He descuidado la oración diaria o la vida de gracia?",
          "¿He puesto en el lugar de Dios al dinero, placer, vanidad o poder?",
          "¿He recurrido a supersticiones, horóscopos, esoterismo o adivinación?"
        ]
      },
      {
        number: 2,
        commandment: "No tomarás el nombre de Dios en vano",
        points: [
          "¿He usado el santo nombre de Dios o de los santos con ligereza, enfado o burla?",
          "¿He jurado en falso o he faltado a promesas hechas a Dios?"
        ]
      },
      {
        number: 3,
        commandment: "Santificarás las fiestas",
        points: [
          "¿He faltado a la Santa Misa los domingos o fiestas de precepto sin causa grave?",
          "¿He participado en Misa con distracción voluntaria o irreverencia?",
          "¿He guardado el descanso dominical y dedicado tiempo a Dios y la familia?"
        ]
      },
      {
        number: 4,
        commandment: "Honrarás a tu padre y a tu madre",
        points: [
          "¿He mostrado desobediencia, desprecio o falta de respeto hacia mis padres o ancianos?",
          "¿He descuidado ayudar a mi familia material o espiritualmente?",
          "Si soy padre/madre: ¿he educado a mis hijos en la fe y el buen ejemplo?"
        ]
      },
      {
        number: 5,
        commandment: "No matarás",
        points: [
          "¿He guardado rencor, odio, deseos de venganza o resentimiento en mi corazón?",
          "¿He herido a otros de palabra, con insultos, desprecio o violencia física?",
          "¿He descuidado mi propia salud o consumido sustancias nocivas?",
          "¿He apoyado de algún modo el aborto o el daño a la vida inocente?"
        ]
      },
      {
        number: 6,
        commandment: "No cometerás actos impuros",
        points: [
          "¿He pecado contra la castidad y pureza en acciones o conmigo mismo?",
          "¿He consumido pornografía o buscado placeres desordenados?",
          "¿He inducido a otros al pecado o faltado al respeto al cuerpo como templo del Espíritu Santo?"
        ]
      },
      {
        number: 7,
        commandment: "No robarás",
        points: [
          "¿He tomado lo ajeno o retenido cosas que no me pertenecen?",
          "¿He engañado en el trabajo, en los estudios, negocios o con deudas pendientes?",
          "¿He sido generoso con los pobres y necesitados o he caído en la tacañería egoísta?"
        ]
      },
      {
        number: 8,
        commandment: "No darás falso testimonio ni mentirás",
        points: [
          "¿He mentido o engañado deliberadamente a los demás?",
          "¿He caído en chismes, calumnias, juicios temerarios o difamación?",
          "¿He revelado secretos o dañado la fama y el honor de alguna persona?"
        ]
      },
      {
        number: 9,
        commandment: "No consentirás pensamientos ni deseos impuros",
        points: [
          "¿He alimentado conscientemente miradas, fantasías o deseos impuros?",
          "¿He permitido que la codicia de afectos desordenados ensucie mi corazón?"
        ]
      },
      {
        number: 10,
        commandment: "No codiciarás los bienes ajenos",
        points: [
          "¿He sentido envidia del éxito, bienes, talentos o dicha de mis semejantes?",
          "¿He vivido en el afán desmedido de posesión material olvidando agradecer los dones de Dios?"
        ]
      }
    ],
    actOfContritionTitle: "Acto de Contrición",
    actOfContrition: "Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Vos quien sois, bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón haberos ofendido. También me pesa porque podéis castigarme con las penas del infierno. Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.",
    absolutionNote: "Acércate con confianza filial al sacerdote en tu parroquia: en el confesonario no te espera un juez severo, sino Cristo Buen Pastor que te abraza con misericordia.",
    closeBtn: "Cerrar Examen"
  },
  en: {
    title: "Preparation for Confession",
    subtitle: "Sacrament of Reconciliation and Penance (Catechism of the Catholic Church)",
    stepsTitle: "5 Steps for a Good Confession",
    steps: [
      { number: 1, title: "Examination of Conscience", desc: "Humbly recall before God all sins committed since your last worthy confession." },
      { number: 2, title: "Sorrow for Sins (Contrition)", desc: "Sincere sorrow of soul for having offended our loving God and hurt our brothers and sisters." },
      { number: 3, title: "Firm Purpose of Amendment", desc: "A resolute decision not to commit these sins again and to avoid near occasions of sin." },
      { number: 4, title: "Confession to a Priest", desc: "Honestly and humbly declare all mortal sins to Christ's minister." },
      { number: 5, title: "Fulfillment of Penance", desc: "Perform the prayers or works assigned by the priest to restore spiritual charity." }
    ],
    examinationTitle: "Examination of Conscience on the 10 Commandments",
    commandments: [
      {
        number: 1,
        commandment: "I am the Lord your God: you shall not have strange gods before Me",
        points: [
          "Have I neglected daily prayer or placed wealth, vanity, or power before God?",
          "Have I engaged in superstition, occultism, or horoscopes?"
        ]
      },
      {
        number: 2,
        commandment: "You shall not take the name of the Lord your God in vain",
        points: [
          "Have I used God's Holy Name in anger, carelessly, or dishonestly?",
          "Have I broken solemn promises made to God?"
        ]
      },
      {
        number: 3,
        commandment: "Remember to keep holy the Lord's Day",
        points: [
          "Have I missed Sunday Mass or Holy Days of Obligation without grave reason?",
          "Have I engaged in unnecessary servile work on Sundays?"
        ]
      },
      {
        number: 4,
        commandment: "Honor your father and your mother",
        points: [
          "Have I been disrespectful, disobedient, or ungrateful to my parents or elders?",
          "Have I neglected my family's spiritual and physical well-being?"
        ]
      },
      {
        number: 5,
        commandment: "You shall not kill",
        points: [
          "Have I harbored hatred, resentment, or a desire for revenge?",
          "Have I harmed anyone with words, slander, or physical aggression?",
          "Have I damaged my own health or supported harm against innocent life?"
        ]
      },
      {
        number: 6,
        commandment: "You shall not commit adultery",
        points: [
          "Have I committed sins of impurity alone or with others?",
          "Have I consumed pornography or treated human bodies as mere objects?"
        ]
      },
      {
        number: 7,
        commandment: "You shall not steal",
        points: [
          "Have I taken what belongs to others, cheated at work or school, or refused to repay debts?",
          "Have I ignored the needs of the poor and vulnerable?"
        ]
      },
      {
        number: 8,
        commandment: "You shall not bear false witness against your neighbor",
        points: [
          "Have I lied, gossiped, ruined someone's reputation, or judged others rashly?"
        ]
      },
      {
        number: 9,
        commandment: "You shall not covet your neighbor's wife",
        points: [
          "Have I willfully entertained impure thoughts, lustful desires, or emotional infidelity?"
        ]
      },
      {
        number: 10,
        commandment: "You shall not covet your neighbor's goods",
        points: [
          "Have I been jealous or envious of others' possessions, gifts, or achievements instead of thanking God?"
        ]
      }
    ],
    actOfContritionTitle: "Act of Contrition",
    actOfContrition: "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of thy just punishments, but most of all because they offend Thee, my God, Who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen.",
    absolutionNote: "Approach the confessional with filial trust: Christ the Good Shepherd waits to embrace you with endless mercy.",
    closeBtn: "Close Examination"
  },
  pt: {
    title: "Preparação para a Confissão",
    subtitle: "Sacramento da Reconciliação e Penitência (Catecismo da Igreja Católica)",
    stepsTitle: "Os 5 Passos para uma Boa Confissão",
    steps: [
      { number: 1, title: "Exame de Consciência", desc: "Recordar com sincera humildade os pecados cometidos diante de Deus." },
      { number: 2, title: "Contrição e Arrependimento", desc: "Verdadeira dor do coração por ter ofendido a Deus infinitamente bom." },
      { number: 3, title: "Propósito de Emenda", desc: "Firme resolução de não pecar mais e evitar as ocasiões de pecado." },
      { number: 4, title: "Confissão ao Sacerdote", desc: "Acusar todos os pecados graves com inteireza e sinceridade." },
      { number: 5, title: "Cumprir a Penitência", desc: "Rezar ou realizar a reparação prescrita pelo confessor." }
    ],
    examinationTitle: "Exame de Consciência sobre os 10 Mandamentos",
    commandments: [
      { number: 1, commandment: "Amar a Deus sobre todas as coisas", points: ["Descuidei da oração ou coloquei o dinheiro, vaidade ou poder antes de Deus?", "Recorri a superstições ou adivinhações?"] },
      { number: 2, commandment: "Não tomar seu Santo Nome em vão", points: ["Pronunciei o Nome de Deus com desrespeito ou quebrei promessas feitas a Ele?"] },
      { number: 3, commandment: "Guardar domingos e festas de preceito", points: ["Faltei à Santa Missa aos domingos sem motivo grave?", "Vivi o domingo no descanso e em família?"] },
      { number: 4, commandment: "Honrar pai e mãe", points: ["Fui desobediente, ingrato ou desrespeitoso com meus pais e idosos?"] },
      { number: 5, commandment: "Não matar", points: ["Guardei ódio, rancor ou ofendi os outros com palavras duras e violência?"] },
      { number: 6, commandment: "Não pecar contra a castidade", points: ["Cometi atos impuros ou consumi pornografia, violando o templo do Espírito Santo?"] },
      { number: 7, commandment: "Não furtar", points: ["Tomei coisas alheias, trapaceei nos estudos ou no trabalho?"] },
      { number: 8, commandment: "Não levantar falso testemunho", points: ["Menti, fiz fofocas ou prejudiquei a boa fama do próximo?"] },
      { number: 9, commandment: "Não desejar a mulher do próximo", points: ["Consenti pensamentos ou desejos impuros em meu coração?"] },
      { number: 10, commandment: "Não cobiçar as coisas alheias", points: ["Tive inveja dos bens ou talentos dos outros em vez de agradecer a Deus?"] }
    ],
    actOfContritionTitle: "Ato de Contrição",
    actOfContrition: "Meu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois infinitamente bom e o pecado vos desagrada. Prometo firmemente, com a vossa graça, nunca mais pecar e evitar as ocasiões de pecado. Amém.",
    absolutionNote: "Aproxime-se com confiança do confessor: Cristo Bom Pastor acolhe sua alma com infinita misericórdia.",
    closeBtn: "Fechar Exame"
  },
  it: {
    title: "Preparazione alla Confessione",
    subtitle: "Sacramento della Riconciliazione e Penitenza (Catechismo della Chiesa Cattolica)",
    stepsTitle: "I 5 Passi per una Buona Confessione",
    steps: [
      { number: 1, title: "Esame di Coscienza", desc: "Riconoscere con sincera umiltà i peccati commessi davanti a Dio." },
      { number: 2, title: "Dolore dei Peccati", desc: "Vero dolore dell'anima per aver offeso Dio infinitamente buono." },
      { number: 3, title: "Proposito di Non Peccare Più", desc: "Fermezza nel non ricadere e nell'evitare le occasioni di peccato." },
      { number: 4, title: "Confessione al Sacerdote", desc: "Accusa sincera e integra dei propri peccati gravi al confessore." },
      { number: 5, title: "Soddisfazione e Penitenza", desc: "Compiere l'opera di riparazione indicata dal sacerdote." }
    ],
    examinationTitle: "Esame di Coscienza sui 10 Comandamenti",
    commandments: [
      { number: 1, commandment: "Io sono il Signore tuo Dio: Non avrai altro Dio all'infuori di Me", points: ["Ho trascurato la preghiera o messo idoli materiali al primo posto?", "Ho fatto ricorso a superstizioni o pratiche occulte?"] },
      { number: 2, commandment: "Non nominare il Nome di Dio invano", points: ["Ho pronunciato il Nome di Dio con rabbia, leggerezza o bestemmia?"] },
      { number: 3, commandment: "Ricordati di santificare le feste", points: ["Ho mancato alla Santa Messa domenicale senza grave motivo?"] },
      { number: 4, commandment: "Onora il padre e la madre", points: ["Sono stato irrispettoso o indifferente verso i genitori e la famiglia?"] },
      { number: 5, commandment: "Non uccidere", points: ["Ho serbato rancore, odio, desideri di vendetta o ferito col prossimo?"] },
      { number: 6, commandment: "Non commettere atti impuri", points: ["Ho commesso atti impuri o cercato la pornografia contro la purezza?"] },
      { number: 7, commandment: "Non rubare", points: ["Ho preso cose altrui o imbrogliato sul lavoro o a scuola?"] },
      { number: 8, commandment: "Non dire falsa testimonianza", points: ["Ho mentito, calunniato o diffuso pettegolezzi dannosi?"] },
      { number: 9, commandment: "Non desiderare la donna d'altri", points: ["Ho coltivato fantasie o desideri impuri nel cuore?"] },
      { number: 10, commandment: "Non desiderare la roba d'altri", points: ["Ho provato invidia per i beni o il successo degli altri?"] }
    ],
    actOfContritionTitle: "Atto di Dolore",
    actOfContrition: "Mio Dio, mi pento e mi dolgo con tutto il cuore dei miei peccati, perché peccando ho meritato i tuoi castighi e molto più perché ho offeso Te, infinitamente buono e degno di essere amato sopra ogni cosa. Propongo con il tuo santo aiuto di non offenderti mai più e di fuggire le occasioni prossime di peccato. Amen.",
    absolutionNote: "Accostati con fiducia filiale al confessore: Cristo Buon Pastore ti attende per donarti la Sua pace.",
    closeBtn: "Chiudi Esame"
  },
  fr: {
    title: "Préparation à la Confession",
    subtitle: "Sacrement de Réconciliation et de Pénitence (Catéchisme de l'Église Catholique)",
    stepsTitle: "Les 5 Étapes pour une Bonne Confession",
    steps: [
      { number: 1, title: "Examen de Conscience", desc: "Regarder avec humilité et vérité ses péchés devant Dieu." },
      { number: 2, title: "Contrition du Cœur", desc: "Vraie douleur d'avoir blessé l'Amour de Dieu et ses frères." },
      { number: 3, title: "Ferme Propos", desc: "Résolution sincère de ne plus pécher et d'éviter les occasions de chute." },
      { number: 4, title: "Aveu des Péchés au Prêtre", desc: "Confesser humblement et intégralement tous ses péchés graves." },
      { number: 5, title: "Pénitence et Réparation", desc: "Accomplir la prière ou l'action réparatrice demandée par le prêtre." }
    ],
    examinationTitle: "Examen de Conscience selon les 10 Commandements",
    commandments: [
      { number: 1, commandment: "Un seul Dieu tu aimeras", points: ["Ai-je négligé la prière ou mis l'argent et le plaisir avant Dieu ?"] },
      { number: 2, commandment: "Son saint Nom tu respecteras", points: ["Ai-je prononcé le Nom de Dieu avec colère ou légèreté ?"] },
      { number: 3, commandment: "Le Jour du Seigneur tu sanctifieras", points: ["Ai-je manqué la Messe le dimanche sans motif sérieux ?"] },
      { number: 4, commandment: "Tes père et mère honoreras", points: ["Ai-je manqué de respect ou d'amour envers mes parents ?"] },
      { number: 5, commandment: "Tu ne tueras point", points: ["Ai-je gardé rancune, blessé par des paroles ou cultivé la haine ?"] },
      { number: 6, commandment: "La pureté tu garderas", points: ["Ai-je péché contre la chasteté ou consommé de la pornographie ?"] },
      { number: 7, commandment: "Tu ne voleras point", points: ["Ai-je pris le bien d'autrui ou triché au travail ou aux études ?"] },
      { number: 8, commandment: "Tu ne mentiras point", points: ["Ai-je menti, médit ou détruit la réputation de quelqu'un ?"] },
      { number: 9, commandment: "La pureté du cœur tu préserveras", points: ["Ai-je consenti à des pensées ou désirs impurs ?"] },
      { number: 10, commandment: "Les biens d'autrui tu ne convoiteras point", points: ["Ai-je éprouvé de la jalousie ou de l'avidité envers les autres ?"] }
    ],
    actOfContritionTitle: "Acte de Contrition",
    actOfContrition: "Mon Dieu, j'ai un très grand regret de t'avoir offensé, parce que tu es infiniment bon et que le péché te déplaît. Je prends la ferme résolution, avec le secours de ta sainte grâce, de ne plus t'offenser et de faire pénitence. Amen.",
    absolutionNote: "Avancez avec confiance : dans le confessionnal, c'est le Christ Bon Pasteur qui vous accueille avec miséricorde.",
    closeBtn: "Fermer l'Examen"
  },
  pl: {
    title: "Przygotowanie do Spowiedzi Świętej",
    subtitle: "Sakrament Pojednania i Pokuty (Katechizm Kościoła Katolickiego)",
    stepsTitle: "5 Warunków Dobrej Spowiedzi",
    steps: [
      { number: 1, title: "Rachunek Sumienia", desc: "Przypomnienie sobie w świetle Bożym wszystkich popełnionych grzechów." },
      { number: 2, title: "Żal za Grzechy", desc: "Szczery ból serca z powodu obrażenia nieskończenie dobrego Boga." },
      { number: 3, title: "Mocne Postanowienie Poprawy", desc: "Wola unikania grzechu i okazji do grzechu na przyszłość." },
      { number: 4, title: "Szczera Spowiedź", desc: "Wyznanie wszystkich grzechów ciężkich przed kapłanem." },
      { number: 5, title: "Zadośćuczynienie Bogu i Bliźniemu", desc: "Wypełnienie zadanej pokuty i naprawienie wyrządzonego zła." }
    ],
    examinationTitle: "Rachunek Sumienia według 10 Przykazań Bożych",
    commandments: [
      { number: 1, commandment: "Nie będziesz miał cudzych bogów przede Mną", points: ["Czy zaniedbywałem modlitwę lub stawiałem dobra materialne ponad Boga?"] },
      { number: 2, commandment: "Nie będziesz brał Imienia Pana Boga twego nadaremno", points: ["Czy używałem Imienia Bożego w gniewie, żartach lub przysięgałem fałszywie?"] },
      { number: 3, commandment: "Pamiętaj, abyś dzień święty święcił", points: ["Czy opuściłem Mszę Świętą w niedzielę lub święto bez ważnego powodu?"] },
      { number: 4, commandment: "Czcij ojca swego i matkę swoją", points: ["Czy okazywałem brak szacunku, niewdzięczność lub nieposłuszeństwo rodzicom?"] },
      { number: 5, commandment: "Nie zabijaj", points: ["Czy nosiłem w sercu gniew, nienawiść, chęć zemsty lub raniłem słowem?"] },
      { number: 6, commandment: "Nie cudzołóż", points: ["Czy zgrzeszyłem przeciw czystości uczynkiem lub oglądaniem pornografii?"] },
      { number: 7, commandment: "Nie kradnij", points: ["Czy przywłaszczyłem sobie cudzą własność lub oszukiwałem w pracy/nauce?"] },
      { number: 8, commandment: "Nie mów fałszywego świadectwa przeciw bliźniemu swemu", points: ["Czy kłamałem, obmawiałem lub niszczyłem dobre imię innych?"] },
      { number: 9, commandment: "Nie pożądaj żony bliźniego swego", points: ["Czy dobrowolnie podtrzymywałem nieczyste myśli i pragnienia?"] },
      { number: 10, commandment: "Nie pożądaj żadnej rzeczy, która jego jest", points: ["Czy zazdrościłem innym sukcesów, talentów lub dóbr materialnych?"] }
    ],
    actOfContritionTitle: "Akt Żalu",
    actOfContrition: "Ach, żałuję za me złości jedynie dla Twej miłości. Boże, bądź miłościw mnie grzesznemu, dla Najświętszego Serca Jezusowego. Postanawiam mocno z pomocą łaski Twojej poprawić się i więcej nie grzeszyć. Amen.",
    absolutionNote: "Podejdź do konfesjonału z ufnością dziecka: Chrystus Dobry Pasterz czeka, by obdarzyć cię swoim miłosierdziem.",
    closeBtn: "Zamknij Rachunek"
  },
  de: {
    title: "Vorbereitung auf die Beichte",
    subtitle: "Sakrament der Versöhnung und Buße (Katechismus der Katholischen Kirche)",
    stepsTitle: "Die 5 Schritte zu einer guten Beichte",
    steps: [
      { number: 1, title: "Gewissenserforschung", desc: "Sich im Lichte Gottes aller begangenen Sünden bewusst werden." },
      { number: 2, title: "Reue", desc: "Aufrichtiger Schmerz über die Beleidigung des gütigen Gottes." },
      { number: 3, title: "Guter Vorsatz", desc: "Fester Entschluss, nicht mehr zu sündigen und Sündenanlässe zu meiden." },
      { number: 4, title: "Bekenntnis der Sünden", desc: "Vollständiges und aufrichtiges Bekenntnis vor dem Priester." },
      { number: 5, title: "Genugtuung und Buße", desc: "Erfüllung der Buße und Wiedergutmachung des Unrechts." }
    ],
    examinationTitle: "Gewissenserforschung nach den 10 Geboten",
    commandments: [
      { number: 1, commandment: "Du sollst keine anderen Götter neben mir haben", points: ["Habe ich das tägliche Gebet vernachlässigt oder Götzen wie Geld oder Eitelkeit gedient?"] },
      { number: 2, commandment: "Du sollst den Namen des Herrn nicht missbrauchen", points: ["Habe ich Gottes Namen leichtfertig oder im Zorn ausgesprochen?"] },
      { number: 3, commandment: "Du sollst den Feiertag heiligen", points: ["Habe ich sonntags ohne schwerwiegenden Grund die heilige Messe versäumt?"] },
      { number: 4, commandment: "Du sollst Vater und Mutter ehren", points: ["War ich undankbar, ungehorsam oder lieblos gegenüber meinen Eltern?"] },
      { number: 5, commandment: "Du sollst nicht töten", points: ["Habe ich Zorn, Groll oder Rachegedanken in meinem Herzen gehegt?"] },
      { number: 6, commandment: "Du sollst nicht die Ehe brechen", points: ["Habe ich gegen die Reinheit und Keuschheit gefehlt?"] },
      { number: 7, commandment: "Du sollst nicht stehlen", points: ["Habe ich fremdes Gut genommen oder bei der Arbeit betrogen?"] },
      { number: 8, commandment: "Du sollst kein falsches Zeugnis ablegen", points: ["Habe ich gelogen, geklatscht oder den Ruf anderer geschädigt?"] },
      { number: 9, commandment: "Du sollst nicht begehren deines Nächsten Frau", points: ["Habe ich unkeusche Gedanken und Begierden genährt?"] },
      { number: 10, commandment: "Du sollst nicht begehren deines Nächsten Gut", points: ["War ich neidisch auf den Erfolg oder Besitz meiner Mitmenschen?"] }
    ],
    actOfContritionTitle: "Reuegebet",
    actOfContrition: "Mein Gott, von ganzem Herzen bereue ich alle meine Sünden, weil ich durch sie Deine Liebe verletzt habe. Ich nehme mir fest vor, mit Deiner Gnade mein Leben zu bessern und die Sünde zu meiden. Amen.",
    absolutionNote: "Gehe voll Vertrauen zum Beichtstuhl: Christus, der Gute Hirt, schenkt dir Seine verzeihende Barmherzigkeit.",
    closeBtn: "Schließen"
  },
  tl: {
    title: "Paghahanda para sa Kumpisal",
    subtitle: "Sakramento ng Pakikipagkasundo at Penitensiya (Katesismo ng Simbahang Katolika)",
    stepsTitle: "Ang 5 Hakbang para sa Mabuting Pangungumpisal",
    steps: [
      { number: 1, title: "Pagsusuri ng Budhi", desc: "Matiyagang alalahanin sa liwanag ng Diyos ang lahat ng nagawang kasalanan." },
      { number: 2, title: "Pagsisisi", desc: "Tunay na lungkot sa puso dahil sa pagkakasala sa Diyos na walang hanggang kabutihan." },
      { number: 3, title: "Matatag na Pasiya na Magbago", desc: "Taimtim na kapasiyahang hindi na muling magkasala at umiwas sa tukso." },
      { number: 4, title: "Pangungumpisal sa Pari", desc: "Tapat at buong pusong pag-amin ng mga kasalanan sa pari." },
      { number: 5, title: "Pagtupad sa Penitentsiya", desc: "Pagsasagawa ng itinakdang panalangin o gawaing itinakda ng pari." }
    ],
    examinationTitle: "Pagsusuri ng Budhi ayon sa 10 Utos ng Diyos",
    commandments: [
      { number: 1, commandment: "Ibigin mo ang Diyos nang higit sa lahat", points: ["Pinabayaan ko ba ang panalangin o inuna ang kayamanan at luho kaysa sa Diyos?"] },
      { number: 2, commandment: "Huwag kang magpahamak manumpa sa Ngalan ng Diyos", points: ["Ginamit ko ba ang Banal na Ngalan ng Diyos sa galit o biro?"] },
      { number: 3, commandment: "Mangilin ka kung Linggo at pista opisyal", points: ["Lumiban ba ako sa Banal na Misa kung Linggo nang walang mabigat na dahilan?"] },
      { number: 4, commandment: "Igalang mo ang iyong ama at ina", points: ["Naging suwail o walang galang ba ako sa aking mga magulang?"] },
      { number: 5, commandment: "Huwag kang papatay", points: ["Nagtanim ba ako ng poot, galit, o nanakit sa kapwa sa salita o gawa?"] },
      { number: 6, commandment: "Huwag kang makikiapid", points: ["Nagkasala ba ako sa kalinisan ng katawan o nanood ng kahalayan?"] },
      { number: 7, commandment: "Huwag kang magnanakaw", points: ["Kumuha ba ako ng hindi sa akin o nandaya sa trabaho at pag-aaral?"] },
      { number: 8, commandment: "Huwag kang magbintang o magsinungaling", points: ["Nagsinungaling ba ako o nanira sa puri at karangalan ng iba?"] },
      { number: 9, commandment: "Huwag kang magnasa sa hindi mo asawa", points: ["Nagpatangay ba ako sa maruruming pag-iisip at pagnanasa?"] },
      { number: 10, commandment: "Huwag kang magnasa sa ari-arian ng iba", points: ["Naiinggit ba ako sa tagumpay o pag-aari ng aking kapwa?"] }
    ],
    actOfContritionTitle: "Pagsisisi (Act of Contrition)",
    actOfContrition: "Panginoon kong Hesukristo, Diyos na totoo at Tao namang totoo, gumawa at sumakop sa akin; pinagsisisihan kong masakit sa tanang loob ko ang dilang pagkakasala ko sa Iyo, Ikaw nga ang Diyos ko, Panginoon ko at Ama ko, na iniibig ko nang lalo sa lahat. Nagtitika akong matibay na matibay na di na muling magkakasala sa Iyo, at magkukumpisal ako ng lahat ng kasalanan ko. Amen.",
    absolutionNote: "Lumapit nang may tiwala sa kumpisalan: naghihintay si Kristong Mabuting Pastol upang yakapin ka ng Kanyang habag.",
    closeBtn: "Isara ang Pagsusuri"
  }
};

export function getConfessionGuide(locale: string = 'es'): ConfessionGuideData {
  return CONFESSION_GUIDES[locale] || CONFESSION_GUIDES.es;
}
