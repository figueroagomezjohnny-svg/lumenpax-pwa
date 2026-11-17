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
  },
  ko: {
    title: "고해성사 준비",
    subtitle: "화해와 참회의 성사 (가톨릭 교회 교리서)",
    stepsTitle: "합당한 고해성사를 위한 5단계",
    steps: [
      { number: 1, title: "양심 성찰", desc: "마지막으로 잘 본 고해성사 이후에 지은 모든 죄를 하느님 앞에서 겸손히 성찰합니다." },
      { number: 2, title: "통회 (죄에 대한 아픔)", desc: "무한히 선하신 하느님을 거스르고 이웃에게 상처를 준 것에 대해 진심으로 아파하고 뉘우칩니다." },
      { number: 3, title: "정개 (굳은 결심)", desc: "다시는 죄를 짓지 않고 죄의 가까운 기회를 피하겠다고 굳게 결심합니다." },
      { number: 4, title: "사제에게 고백", desc: "그리스도의 대리자인 사제에게 모든 대죄를 진실하고 겸손하게 고백합니다." },
      { number: 5, title: "보속 이행", desc: "영적 회복과 보상을 위해 사제가 정해 준 기도나 선행을 성실히 실천합니다." }
    ],
    examinationTitle: "십계명에 따른 양심 성찰",
    commandments: [
      { number: 1, commandment: "한 분이신 하느님을 흠숭하여라", points: ["매일의 기도를 소홀히 하거나 재물, 허영, 권력을 하느님보다 앞세우지 않았습니까?", "미신이나 점술에 의지한 적이 있습니까?"] },
      { number: 2, commandment: "하느님의 이름을 함부로 부르지 마라", points: ["하느님의 거룩하신 이름을 분노나 경솔함으로 부르거나 하느님께 드린 서약을 어기지 않았습니까?"] },
      { number: 3, commandment: "주일을 거룩히 지내라", points: ["중대한 이유 없이 주일이나 의무 축일 미사에 빠지지 않았습니까?", "주일을 하느님과 가정을 위해 거룩히 보냈습니까?"] },
      { number: 4, commandment: "부모에게 효도하여라", points: ["부모님이나 어른들께 불순종하거나 무례하게 대하고 감사를 잊지 않았습니까?", "가족의 영적·물질적 돌봄을 소홀히 하지 않았습니까?"] },
      { number: 5, commandment: "살인하지 마라", points: ["마음속에 미움, 원한, 복수심을 품거나 말과 행동으로 남에게 상처를 주지 않았습니까?", "자신의 건강을 해치거나 무고한 생명을 존중하지 않은 적이 있습니까?"] },
      { number: 6, commandment: "간음하지 마라", points: ["성령의 성전인 몸의 순결을 거스르는 행위를 하거나 음란물을 보지 않았습니까?"] },
      { number: 7, commandment: "도둑질하지 마라", points: ["남의 물건을 탐내어 가지거나 직장과 학업에서 부정행위를 하지 않았습니까?", "가난하고 소외된 이웃에게 인색하지 않았습니까?"] },
      { number: 8, commandment: "거짓 증언하지 마라", points: ["거짓말을 하거나 험담, 비방, 경솔한 판단으로 타인의 명예를 훼손하지 않았습니까?"] },
      { number: 9, commandment: "남의 배우자를 탐내지 마라", points: ["마음속으로 불순한 생각이나 정욕을 일부러 품지 않았습니까?"] },
      { number: 10, commandment: "남의 재물을 탐내지 마라", points: ["하느님께 감사하기보다 타인의 재물이나 재능, 성공을 시기하고 질투하지 않았습니까?"] }
    ],
    actOfContritionTitle: "통회기도",
    actOfContrition: "오 저의 하느님, 제가 주님을 거슬러 지은 모든 죄를 진심으로 통회하나이다. 주님은 지극히 선하시고 마땅히 모든 사랑과 공경을 받으실 분이시기에 제 죄를 미워하며, 주님의 은총으로 다시는 죄를 짓지 않고 죄의 기회를 멀리하기로 굳게 결심하나이다. 아멘.",
    absolutionNote: "자녀다운 신뢰로 고해소로 나아가십시오. 착하신 목자 그리스도께서 끝없는 자비로 당신을 안아주십니다.",
    closeBtn: "성찰 닫기"
  },
  vi: {
    title: "Chuẩn Bị Xưng Tội",
    subtitle: "Bí tích Hòa Giải và Sám Hối (Giáo Lý Hội Thánh Công Giáo)",
    stepsTitle: "5 Bước Để Xưng Tội Nên",
    steps: [
      { number: 1, title: "Xét Mình", desc: "Khiêm tốn nhìn lại trước mặt Chúa tất cả những tội lỗi đã phạm từ lần xưng tội thành sự cuối cùng." },
      { number: 2, title: "Ăn Năn Dốc Lòng Chừa", desc: "Thành thật đau buồn trong tâm hồn vì đã xúc phạm đến Thiên Chúa nhân lành vô cùng và làm tổn thương anh chị em." },
      { number: 3, title: "Quyết Tâm Chừa Cải", desc: "Dốc lòng vững chắc không tái phạm và xa lánh các dịp tội gần." },
      { number: 4, title: "Xưng Tội Với Linh Mục", desc: "Thành tâm, khiêm nhường và trọn vẹn thú nhận mọi tội trọng với vị đại diện Chúa Kitô." },
      { number: 5, title: "Làm Việc Đền Tội", desc: "Thực hiện các kinh nguyện hoặc việc lành do linh mục chỉ định để đền bù và phục hồi đức ái." }
    ],
    examinationTitle: "Xét Mình Theo Mười Điều Răn Đức Chúa Trời",
    commandments: [
      { number: 1, commandment: "Thờ phượng một Đức Chúa Trời và kính mến Người trên hết mọi sự", points: ["Con có xao nhãng kinh nguyện hằng ngày hoặc đặt tiền bạc, danh vọng, thú vui lên trên Thiên Chúa không?", "Con có tin theo mê tín dị đoan hay bói toán không?"] },
      { number: 2, commandment: "Chớ kêu tên Đức Chúa Trời vô cớ", points: ["Con có gọi Danh Thánh Chúa cách thiếu tôn kính, lúc tức giận hay lỗi lời hứa với Chúa không?"] },
      { number: 3, commandment: "Giữ ngày Chúa Nhật", points: ["Con có bỏ lễ Chúa Nhật hoặc lễ trọng buộc mà không có lý do chính đáng không?", "Con có dành ngày Chúa Nhật cho Chúa và gia đình không?"] },
      { number: 4, commandment: "Thảo kính cha mẹ", points: ["Con có bất hiếu, vô lễ, thiếu vâng lời hoặc thiếu biết ơn đối với cha mẹ và người trên không?"] },
      { number: 5, commandment: "Chớ giết người", points: ["Con có nuôi lòng thù hận, giận dữ, báo thù hoặc làm tổn thương người khác bằng lời nói và hành động không?"] },
      { number: 6, commandment: "Chớ làm sự dâm dục", points: ["Con có phạm tội lỗi đức khiết tịnh hoặc xem văn hóa phẩm đồi trụy, xúc phạm đền thờ Chúa Thánh Thần không?"] },
      { number: 7, commandment: "Chớ lấy của người", points: ["Con có lấy của người khác, gian lận trong công việc, học tập hoặc thiếu bác ái với người nghèo không?"] },
      { number: 8, commandment: "Chớ làm chứng dối", points: ["Con có nói dối, vu khống, nói hành hoặc làm hại thanh danh của người khác không?"] },
      { number: 9, commandment: "Chớ muốn vợ chồng người", points: ["Con có cố tình chiều theo những tư tưởng và ước muốn bất khiết trong lòng không?"] },
      { number: 10, commandment: "Chớ tham của người", points: ["Con có ganh tị, đố kỵ với tài sản hay thành công của tha nhân thay vì tạ ơn Chúa không?"] }
    ],
    actOfContritionTitle: "Kinh Ăn Năn Tội",
    actOfContrition: "Lạy Chúa Giêsu, Chúa con và Đấng Cứu Chuộc con, con hết lòng ăn năn thống hối mọi tội lỗi con đã phạm cho đến nay, vì con đã xúc phạm đến Chúa là Đấng vô cùng nhân lành và đáng mến trên hết mọi sự. Nhờ ơn Chúa giúp, con quyết tâm chừa cải, không dám phạm tội nữa và lánh xa các dịp tội. Amen.",
    absolutionNote: "Hãy đến tòa giải tội với lòng tín thác của người con: Chúa Kitô Mục Tử Nhân Lành đang chờ đón bạn bằng lòng thương xót vô biên.",
    closeBtn: "Đóng Bản Xét Mình"
  },
  ml: {
    title: "കുമ്പസാരത്തിനുള്ള ഒരുക്കം",
    subtitle: "അനുരഞ്ജനത്തിന്റെയും അനുതാപത്തിന്റെയും കൂദാശ (കത്തോലിക്കാ സഭയുടെ മതബോധന ഗ്രന്ഥം)",
    stepsTitle: "നല്ല കുമ്പസാരത്തിനുള്ള 5 പടികൾ",
    steps: [
      { number: 1, title: "ആത്മശോധന", desc: "കഴിഞ്ഞ നല്ല കുമ്പസാരത്തിനുശേഷം വന്നുപോയ എല്ലാ പാപങ്ങളും ദൈവവചനം മുൻനിർത്തി എളിമയോടെ ഓർമ്മിക്കുക." },
      { number: 2, title: "മനസ്താപം", desc: "അനന്തനന്മയായ ദൈവത്തെ വേദനിപ്പിച്ചതിലും സഹോദരങ്ങളെ ദ്രോഹിച്ചതിലും ഹൃദയപൂർവ്വം ദുഃഖിക്കുക." },
      { number: 3, title: "മനോനിയോഗം", desc: "ഇനിമേൽ പാപം ചെയ്യുകയില്ലെന്നും പാപസാഹചര്യങ്ങൾ ഉപേക്ഷിക്കുമെന്നും ദൃഢമായി തീരുമാനിക്കുക." },
      { number: 4, title: "പാപസങ്കീർത്തനം", desc: "വൈദികന്റെ പക്കൽ എല്ലാ ഗൗരവമായ പാപങ്ങളും സത്യസന്ധതയോടെയും എളിമയോടെയും ഏറ്റുപറയുക." },
      { number: 5, title: "പ്രായശ്ചിത്തം നിറവേറ്റൽ", desc: "വൈദികൻ നിർദ്ദേശിക്കുന്ന പ്രാർത്ഥനകളോ സുകൃതങ്ങളോ ഭക്തിയോടെ നിറവേറ്റുക." }
    ],
    examinationTitle: "പത്തു കല്പനകളെ ആസ്പദമാക്കിയുള്ള ആത്മശോധന",
    commandments: [
      { number: 1, commandment: "നിന്റെ കർത്താവായ ദൈവം ഞാനാകുന്നു; മറ്റൊരു ദൈവം നിനക്കുണ്ടാകരുത്", points: ["ഞാൻ അനുദിന പ്രാർത്ഥനകൾ മുടക്കുകയോ സമ്പത്തിനും അഹങ്കാരത്തിനും ദൈവത്തേക്കാൾ പ്രാധാന്യം നൽകുകയോ ചെയ്തിട്ടുണ്ടോ?", "അന്ധവിശ്വാസങ്ങളിലോ ജ്യോതിഷത്തിലോ ആശ്രയിച്ചിട്ടുണ്ടോ?"] },
      { number: 2, commandment: "ദൈവത്തിന്റെ തിരുനാമം വൃഥാ പ്രയോഗിക്കരുത്", points: ["ദൈവത്തിന്റെ പരിശുദ്ധ നാമം അനാദരവോടെയോ കോപത്തോടെയോ ഉപയോഗിച്ചിട്ടുണ്ടോ?"] },
      { number: 3, commandment: "കർത്താവിന്റെ ദിവസം പരിശുദ്ധമായി ആചരിക്കണം", points: ["ഗൗരവമായ കാരണമില്ലാതെ ഞായറാഴ്ചകളിലോ കടമുള്ള ദിവസങ്ങളിലോ വിശുദ്ധ കുർബാന മുടക്കിയിട്ടുണ്ടോ?"] },
      { number: 4, commandment: "മാതാപിതാക്കന്മാരെ ബഹുമാനിക്കുക", points: ["മാതാപിതാക്കളോടും മുതിർന്നവരോടും അനാദരവോ അനുസരണക്കേടോ കാണിച്ചിട്ടുണ്ടോ?"] },
      { number: 5, commandment: "കൊല്ലരുത്", points: ["മനസ്സിൽ വിദ്വേഷമോ പകയോ സൂക്ഷിക്കുകയോ വാക്കുകൊണ്ടോ പ്രവൃത്തികൊണ്ടോ മറ്റുള്ളവരെ മുറിപ്പെടുത്തുകയോ ചെയ്തിട്ടുണ്ടോ?"] },
      { number: 6, commandment: "വ്യഭിചാരം ചെയ്യരുത്", points: ["പരിശുദ്ധാത്മാവിന്റെ ആലയമായ ശരീരത്തിന്റെ വിശുദ്ധിക്ക് വിരുദ്ധമായി പാപം ചെയ്യുകയോ അശ്ലീല ദൃശ്യങ്ങൾ കാണുകയോ ചെയ്തിട്ടുണ്ടോ?"] },
      { number: 7, commandment: "മോഷ്ടിക്കരുത്", points: ["അന്യന്റെ മുതൽ അപഹരിക്കുകയോ ജോലിയിലും പഠനത്തിലും വഞ്ചന കാണിക്കുകയോ ചെയ്തിട്ടുണ്ടോ?"] },
      { number: 8, commandment: "കള്ളസാക്ഷ്യം പറയരുത്", points: ["നുണ പറയുകയോ പരദൂഷണം വഴി മറ്റുള്ളവരുടെ സത്കീർത്തി നശിപ്പിക്കുകയോ ചെയ്തിട്ടുണ്ടോ?"] },
      { number: 9, commandment: "അന്യന്റെ ഭാര്യയെ മോഹിക്കരുത്", points: ["മനസ്സിൽ അശുദ്ധമായ ചിന്തകളും ആഗ്രഹങ്ങളും മനഃപൂർവ്വം താലോലിച്ചിട്ടുണ്ടോ?"] },
      { number: 10, commandment: "അന്യന്റെ വസ്തുക്കൾ മോഹിക്കരുത്", points: ["മറ്റുള്ളവരുടെ നേട്ടങ്ങളിലും സമ്പത്തിലും അസൂയപ്പെട്ടിട്ടുണ്ടോ?"] }
    ],
    actOfContritionTitle: "മനസ്താപപ്രകരണം",
    actOfContrition: "എന്റെ ദൈവമേ, ഏറ്റവും നല്ലവനും എല്ലാറ്റിനുമുപരി സ്നേഹിക്കപ്പെടുവാൻ യോഗ്യനുമായ അങ്ങേക്കെതിരായി പാപം ചെയ്തുപോയതിനാൽ പൂർണ്ണഹൃദയത്തോടെ ഞാൻ മനസ്തപിക്കുന്നു. അങ്ങയുടെ തിരുവുള്ളത്തെ ദ്രോഹിച്ചതിനാൽ എന്റെ പാപങ്ങളെ ഞാൻ വെറുക്കുന്നു. അങ്ങയുടെ പ്രസാദവരത്തിന്റെ സഹായത്താൽ ഇനിമേൽ പാപം ചെയ്യുകയില്ലെന്നും പാപസാഹചര്യങ്ങളെ ഉപേക്ഷിക്കുമെന്നും ഞാൻ ദൃഢമായി പ്രതിജ്ഞ ചെയ്യുന്നു. ആമ്മേൻ.",
    absolutionNote: "മക്കളുടെ ആശ്രയബോധത്തോടെ കുമ്പസാരക്കൂട്ടിലേക്ക് അടുക്കുക: നല്ല ഇടയനായ ക്രിസ്തു അനന്തമായ കരുണയോടെ നിങ്ങളെ കാത്തിരിക്കുന്നു.",
    closeBtn: "ആത്മശോധന അടയ്ക്കുക"
  },
  id: {
    title: "Persiapan Pengakuan Dosa",
    subtitle: "Sakramen Tobat dan Rekonsiliasi (Katekismus Gereja Katolik)",
    stepsTitle: "5 Langkah Pengakuan Dosa yang Baik",
    steps: [
      { number: 1, title: "Pemeriksaan Batin", desc: "Mengingat dengan rendah hati di hadapan Allah semua dosa yang telah diperbuat sejak pengakuan dosa terakhir yang sah." },
      { number: 2, title: "Penyesalan Dosa (Kontrisi)", desc: "Kesedihan hati yang tulus karena telah melukai kasih Allah yang Mahabaik dan sesama." },
      { number: 3, title: "Niat untuk Memperbaiki Diri", desc: "Keputusan teguh untuk tidak berdosa lagi dan menjauhi kesempatan-kesempatan terdekat untuk berdosa." },
      { number: 4, title: "Mengaku Dosa kepada Imam", desc: "Menyatakan semua dosa berat dengan jujur, rendah hati, dan utuh kepada imam." },
      { number: 5, title: "Melaksanakan Penitensi (Silih)", desc: "Melakukan doa atau karya silih yang diberikan oleh imam untuk pemulihan rohani." }
    ],
    examinationTitle: "Pemeriksaan Batin Berdasarkan 10 Perintah Allah",
    commandments: [
      { number: 1, commandment: "Jangan menyembah berhala, berbaktilah kepada-Ku saja dan cintailah Aku lebih dari segala sesuatu", points: ["Apakah saya melalaikan doa harian atau menempatkan uang, kesombongan, dan kuasa di atas Allah?", "Apakah saya terlibat dalam takhayul, ramalan, atau okultisme?"] },
      { number: 2, commandment: "Jangan menyebut nama Tuhan Allahmu dengan tidak hormat", points: ["Apakah saya menggunakan Nama Kudus Allah dengan marah, sembarangan, atau mengingkari janji kepada-Nya?"] },
      { number: 3, commandment: "Kuduskanlah hari Tuhan", points: ["Apakah saya meninggalkan Misa Kudus pada hari Minggu atau hari raya wajib tanpa alasan berat?"] },
      { number: 4, commandment: "Hormatilah ibu-bapamu", points: ["Apakah saya tidak hormat, tidak taat, atau mengabaikan kebutuhan orang tua dan keluarga?"] },
      { number: 5, commandment: "Jangan membunuh", points: ["Apakah saya menyimpan dendam, kebencian, kemarahan, atau melukai sesama dengan kata-kata kasar dan kekerasan?"] },
      { number: 6, commandment: "Jangan berzinah", points: ["Apakah saya berdosa melawan kemurnian atau mengonsumsi pornografi yang mencemari bait Roh Kudus?"] },
      { number: 7, commandment: "Jangan mencuri", points: ["Apakah saya mengambil milik orang lain, berlaku curang dalam pekerjaan/studi, atau tidak peduli pada orang miskin?"] },
      { number: 8, commandment: "Jangan bersaksi dusta tentang sesamamu", points: ["Apakah saya berbohong, memfitnah, bergosip, atau merusak nama baik sesama?"] },
      { number: 9, commandment: "Jangan mengingini istri atau suami sesamamu", points: ["Apakah saya dengan sengaja membiarkan pikiran dan keinginan tidak murni di dalam hati?"] },
      { number: 10, commandment: "Jangan mengingini milik sesamamu secara tidak adil", points: ["Apakah saya merasa iri hati atau dengki terhadap keberhasilan dan milik orang lain?"] }
    ],
    actOfContritionTitle: "Doa Tobat",
    actOfContrition: "Ya Allahku, aku menyesal dengan segenap hati atas semua dosaku, dan aku membenci dosa-dosaku itu karena aku telah menghina Engkau, Tuhan yang Mahabaik dan patut dicintai di atas segala sesuatu. Dengan bantuan rahmat-Mu, aku berniat teguh untuk tidak berbuat dosa lagi dan menghindari segala kesempatan berdosa. Amin.",
    absolutionNote: "Datanglah ke ruang pengakuan dengan kepercayaan seorang anak: Kristus Gembala Baik menanti untuk merangkul Anda dengan kerahiman-Nya.",
    closeBtn: "Tutup Pemeriksaan"
  },
  sw: {
    title: "Maandalizi ya Kitubio (Maungamo)",
    subtitle: "Sakramenti ya Upatanisho na Kitubio (Katekisimu ya Kanisa Katoliki)",
    stepsTitle: "Hatua 5 za Maungamo Mema",
    steps: [
      { number: 1, title: "Uchunguzi wa Dhamiri", desc: "Kukumbuka kwa unyenyekevu mbele za Mungu dhambi zote zilizotendwa tangu maungamo ya mwisho yaliyofanywa vyema." },
      { number: 2, title: "Majuto ya Dhambi", desc: "Huzuni ya kweli moyoni kwa kumchukiza Mungu aliye mwema kabisa na kuwajeruhi jirani." },
      { number: 3, title: "Kusudi Imara la Kuacha Dhambi", desc: "Azimio thabiti la kutotenda dhambi tena na kuepuka nafasi za karibu za dhambi." },
      { number: 4, title: "Kuungama Dhambi kwa Padre", desc: "Kutaja kwa unyenyekevu na uaminifu dhambi zote za mauti kwa kuhani wa Kristo." },
      { number: 5, title: "Kutimizia Malipizi (Kitubio)", desc: "Kusali au kutenda matendo ya malipizi uliyopewa na padre ili kurudisha upendo wa kiroho." }
    ],
    examinationTitle: "Uchunguzi wa Dhamiri Kulingana na Amri 10 za Mungu",
    commandments: [
      { number: 1, commandment: "Mimi ni Bwana Mungu wako: usiwe na miungu mingine ila Mimi", points: ["Je, nimepuuza sala ya kila siku au kuweka mali, kiburi au mamlaka mbele ya Mungu?", "Je, nimeshiriki katika ushirikina au ramli?"] },
      { number: 2, commandment: "Usilitaje bure Jina la Bwana Mungu wako", points: ["Je, nimelitaja Jina Takatifu la Mungu kwa hasira, mzaha au kuvunja viapo nilivyomwekea?"] },
      { number: 3, commandment: "Ikumbuke siku ya Bwana uaitakase", points: ["Je, nimekosa Misa Takatifu siku ya Jumapili au sikukuu za amri bila sababu nzito?"] },
      { number: 4, commandment: "Waheshimu baba yako na mama yako", points: ["Je, nimekosa adabu, utii au shukrani kwa wazazi na wazee wangu?"] },
      { number: 5, commandment: "Usiue", points: ["Je, nimeweka chuki, kinyongo, hasira au kuwadhuru wengine kwa maneno makali au vitendo?"] },
      { number: 6, commandment: "Usizini", points: ["Je, nimetenda dhambi za uchafu au kutazama ponografia na kulichafua hekalu la Roho Mtakatifu?"] },
      { number: 7, commandment: "Usiibe", points: ["Je, nimechukua mali ya wengine, kudanganya kazini au masomoni, au kuwapuuza maskini?"] },
      { number: 8, commandment: "Usishuhudie uongo", points: ["Je, nimesema uongo, kusengenya, au kuharibu sifa njema ya jirani?"] },
      { number: 9, commandment: "Usitamani mke au mume wa jirani yako", points: ["Je, nimeruhusu kwa makusudi mawazo na tamaa chafu moyoni mwangu?"] },
      { number: 10, commandment: "Usitamani mali ya jirani yako", points: ["Je, nimeona wivu au kijicho juu ya mafanikio au mali ya wengine badala ya kumshukuru Mungu?"] }
    ],
    actOfContritionTitle: "Sala ya Majuto",
    actOfContrition: "Mungu wangu, najuta kwa moyo wote kwa sababu ya dhambi zangu zote, na nazichukia kwa sababu zimekuchukiza Wewe, Mungu wangu, uliye mwema kabisa na unayestahili kupendwa kuliko vyote. Nakusudia kwa dhati, kwa msaada wa neema yako, kutotenda dhambi tena na kuepuka nafasi za dhambi. Amina.",
    absolutionNote: "Jongea kwenye kitubio kwa imani ya kitoto: Kristo Mchungaji Mwema anakungoja kukukumbatia kwa huruma yake isiyo na mwisho.",
    closeBtn: "Funga Uchunguzi"
  },
  hr: {
    title: "Priprema za Svetu Ispovijed",
    subtitle: "Sakrament Pomirenja i Pokore (Katekizam Katoličke Crkve)",
    stepsTitle: "5 Koraka za Dobru Ispovijed",
    steps: [
      { number: 1, title: "Ispit Savjesti", desc: "Ponizno pred Bogom prepoznati sve grijehe počinjene od posljednje valjane ispovijedi." },
      { number: 2, title: "Kajanje za Grijehe", desc: "Iskrena bol duše što smo uvrijedili neizmjerno dobroga Boga i povrijedili bližnje." },
      { number: 3, title: "Čvrsta Odluka", desc: "Odlučna nakana da više nećemo griješiti te da ćemo izbjegavati grešne prigode." },
      { number: 4, title: "Ispovijed Svećeniku", desc: "Iskreno, ponizno i cjelovito očitovanje svih teških grijeha ispovjedniku." },
      { number: 5, title: "Izvršenje Pokore", desc: "Izmoliti ili izvršiti djelo zadovoljštine koje nam je svećenik odredio." }
    ],
    examinationTitle: "Ispit Savjesti prema 10 Božjih Zapovijedi",
    commandments: [
      { number: 1, commandment: "Ja sam Gospodin, Bog tvoj: nemaj drugih bogova uz mene", points: ["Jesam li zanemario svakodnevnu molitvu ili stavio novac, taštinu i moć ispred Boga?", "Jesam li se bavio praznovjerjem, horoskopima ili okultizmom?"] },
      { number: 2, commandment: "Ne izusti imena Gospodina, Boga svoga, uzalud", points: ["Jesam li izgovarao sveto Ime Božje u srdžbi, psovci ili prekršio obećanja dana Bogu?"] },
      { number: 3, commandment: "Spomeni se da svetkuješ dan Gospodnji", points: ["Jesam li bez teškoga razloga propustio svetu Misu nedjeljom ili zapovjednim blagdanom?"] },
      { number: 4, commandment: "Poštuj oca i majku da dugo živiš i dobro ti bude na zemlji", points: ["Jesam li bio neposlušan, nezahvalan ili bez poštovanja prema roditeljima i starijima?"] },
      { number: 5, commandment: "Ne ubij", points: ["Jesam li u srcu gajio mržnju, srdžbu, osvetu ili vrijeđao druge riječima i djelima?"] },
      { number: 6, commandment: "Ne sagriješi bludno", points: ["Jesam li griješio protiv čistoće ili gledao pornografiju, vrijeđajući hram Duha Svetoga?"] },
      { number: 7, commandment: "Ne ukradi", points: ["Jesam li uzeo tuđe, varao na poslu ili u školi, ili bio neosjetljiv za potrebe siromašnih?"] },
      { number: 8, commandment: "Ne reci lažna svjedočanstva", points: ["Jesam li lagao, ogovarao, klevetao ili narušio dobar glas bližnjega?"] },
      { number: 9, commandment: "Ne poželi tuđeg ženidbenog druga", points: ["Jesam li svjesno pristajao na nečiste misli i želje u srcu?"] },
      { number: 10, commandment: "Ne poželi nikakve tuđe stvari", points: ["Jesam li bio zavidan na tuđem uspjehu, darovima ili imetku umjesto da zahvaljujem Bogu?"] }
    ],
    actOfContritionTitle: "Čin Kajanja",
    actOfContrition: "Moj Bože, kajem se od svega srca za sve svoje grijehe i mrzim ih, jer sam griješeći uvrijedio Tebe, koji si neizmjerno dobar i dostojan svake ljubavi. Čvrsto odlučujem, uz pomoć Tvoje milosti, da više neću griješiti i da ću bježati od svake grešne prigode. Amen.",
    absolutionNote: "Pristupite ispovjedaonici sa sinovskim pouzdanjem: Krist Dobri Pastir čeka vas da vas zagrli svojim neizmjernim milosrđem.",
    closeBtn: "Zatvori Ispit"
  },
  ht: {
    title: "Preparasyon pou Konfesyon",
    subtitle: "Sakreman Rekonsilyasyon ak Penitans (Katechis Legliz Katolik)",
    stepsTitle: "5 Etap pou yon Bon Konfesyon",
    steps: [
      { number: 1, title: "Egzamen Konsyans", desc: "Sonje avèk imilite devan Bondye tout peche nou fè depi dènye bon konfesyon nou an." },
      { number: 2, title: "Lapenn pou Peche yo (Kontrisyon)", desc: "Vre doulè nan nanm nou paske nou te ofanse Bondye ki infiniman bon epi nou te blese frè ak sè nou yo." },
      { number: 3, title: "Fèm Rezolisyon pou Chanje", desc: "Yon desizyon fèm pou nou pa peche ankò epi pou nou evite tout okazyon peche." },
      { number: 4, title: "Konfese Peche yo bay Pè a", desc: "Deklare tout peche grav yo avèk imilite, senserite ak verite bay pè a." },
      { number: 5, title: "Akonpli Penitans la", desc: "Fè lapriyè oswa aksyon reparasyon pè a ba nou an pou nou repare tò espiritwèl nou." }
    ],
    examinationTitle: "Egzamen Konsyans sou 10 Kòmandman Bondye yo",
    commandments: [
      { number: 1, commandment: "Se pou ou renmen Bondye plis pase tout bagay", points: ["Èske mwen te neglije lapriyè chak jou oswa mete lajan, lògèy ak pouvwa anvan Bondye?", "Èske mwen te mele nan sipèstisyon oswa divinò?"] },
      { number: 2, commandment: "Pa sèvi ak non Bondye anven", points: ["Èske mwen te itilize Non Sen Bondye a nan kòlè, san respè, oswa kase pwomès mwen te fè Li?"] },
      { number: 3, commandment: "Sonje sanktifye jou Granmèt la", points: ["Èske mwen te manke Lamès Dimanch oswa jou fèt obligasyon san gwo rezon?"] },
      { number: 4, commandment: "Onore papa ou ak manman ou", points: ["Èske mwen te manke respè, dezobeyi oswa neglije ede paran mwen ak granmoun yo?"] },
      { number: 5, commandment: "Pa touye", points: ["Èske mwen te kenbe rankin, rayisman, anvi vanjans nan kè mwen oswa blese lòt moun ak pawòl?"] },
      { number: 6, commandment: "Pa fè aksyon malpwòp", points: ["Èske mwen te peche kont chastete oswa gade pònografi ki sal tanp Sentespri a?"] },
      { number: 7, commandment: "Pa vòlè", points: ["Èske mwen te pran sa ki pa pou mwen, triche nan travay oswa lekòl, oswa fèmen kè mwen devan pòv yo?"] },
      { number: 8, commandment: "Pa bay fo temwayaj ni fè manti", points: ["Èske mwen te bay manti, fè tripotay, kalomni oswa detwi repitasyon pwochen mwen?"] },
      { number: 9, commandment: "Pa anvi madanm oswa mari pwochen ou", points: ["Èske mwen te aksepte panse oswa dezi malpwòp nan kè mwen?"] },
      { number: 10, commandment: "Pa anvi byen pwochen ou", points: ["Èske mwen te gen jalouzi oswa anvi sou byen ak siksè lòt moun olye mwen remèsye Bondye?"] }
    ],
    actOfContritionTitle: "Ak Kontrisyon",
    actOfContrition: "Bondye mwen, mwen gen gwo lapenn ak tout kè mwen poutèt tout peche mwen fè, epi mwen rayi yo paske lè mwen peche mwen ofanse ou, ou menm ki tou bon epi ki merite tout lanmou mwen. Mwen pran gwo rezolisyon, avèk sekou gras ou a, pou mwen pa peche ankò epi pou mwen kouri lwen tout okazyon peche. Amèn.",
    absolutionNote: "Pwoche bò konfesyonèl la ak konfyans yon pitit: Kris Bon Bèje a ap tann ou pou li anbrase ou ak mizèrikòd li ki pa gen finisman.",
    closeBtn: "Fèmen Egzamen an"
  },
  la: {
    title: "Praeparatio ad Confessionem",
    subtitle: "Sacramentum Paenitentiae et Reconciliationis (Catechismus Ecclesiae Catholicae)",
    stepsTitle: "Quinque Gradus ad Bonam Confessionem",
    steps: [
      { number: 1, title: "Examen Conscientiae", desc: "Cum sincera humilitate et lumine Dei peccata ab ultima bona confessione commissa recognoscere." },
      { number: 2, title: "Dolor Peccatorum (Contritio)", desc: "Verus animi dolor de Deo infinite bono offenso atque de proximis laesis." },
      { number: 3, title: "Propositum Emendationis", desc: "Firma voluntas non amplius peccandi et proximas peccati occasiones vitandi." },
      { number: 4, title: "Confessio Peccatorum Sacerdoti", desc: "Omnia peccata gravia humiliter, sincere et integre confessario manifestare." },
      { number: 5, title: "Satisfactio Operis (Paenitentia)", desc: "Orationem vel opus satisfactionis a sacerdote impositum ad reparationem spiritualem implere." }
    ],
    examinationTitle: "Examen Conscientiae iuxta Decem Praecepta",
    commandments: [
      { number: 1, commandment: "Diliges Dominum Deum tuum super omnia", points: ["Num orationem cotidianam vel vitam gratiae neglexi?", "Num pecuniam, voluptatem, vanitatem aut potestatem loco Dei posui?", "Num superstitionibus, horoscopis aut divinationibus usus sum?"] },
      { number: 2, commandment: "Non assumes nomen Domini Dei tui in vanum", points: ["Num sanctum nomen Dei vel sanctorum leviter, iracunde aut irrisorie protuli?", "Num falso iuravi vel promissa Deo facta fregi?"] },
      { number: 3, commandment: "Memento ut diem sabbati sanctifices", points: ["Num Sanctam Missam diebus dominicis vel festis de praecepto sine gravi causa omisi?", "Num Missae cum voluntaria distractione vel irreverentia interfui?"] },
      { number: 4, commandment: "Honora patrem tuum et matrem tuam", points: ["Num parentibus aut senioribus inoboedientiam, contemptum vel irreverentiam ostendi?", "Num familiam meam auxilio materiali vel spirituali adiuvare neglexi?"] },
      { number: 5, commandment: "Non occides", points: ["Num odium, rancorem, vindictae cupiditatem aut iram in corde meo servavi?", "Num verbis, contumeliis aut vi corporali alios laesi, vel vitae innocenti nocui?"] },
      { number: 6, commandment: "Non moechaberis", points: ["Num contra castitatem et puritatem in actibus peccavi?", "Num pornographiam adhibui vel alios ad peccatum induxi?"] },
      { number: 7, commandment: "Non furtum facies", points: ["Num aliena abstuli, in opere aut studiis fraudavi, vel debita reddere neglexi?", "Num erga pauperes et egenos cor meum clausi?"] },
      { number: 8, commandment: "Non loqueris contra proximum tuum falsum testimonium", points: ["Num scienter mentitus sum aut alios decepi?", "Num susurrationibus, calumniis, iudiciis temerariis aut detractione famam proximi laesi?"] },
      { number: 9, commandment: "Non concupisces uxorem proximi tui", points: ["Num cogitationes, aspectus aut desideria impura in corde meo fovi?"] },
      { number: 10, commandment: "Non concupisces rem proximi tui", points: ["Num invidiam, avaritiam aut cupiditatem bonorum alienorum alui?"] }
    ],
    actOfContritionTitle: "Actus Contritionis",
    actOfContrition: "Deus meus, ex toto corde paenitet me omnium meorum peccatorum, eaque detestor, quia peccando, non solum poenas a Te iuste statutas promeritus sum, sed praesertim quia offendi Te, summum bonum, ac dignum qui super omnia diligaris. Ideo firmiter propono, adiuvante gratia tua, de cetero me non peccaturum peccandique occasiones proximas fugiturum. Amen.",
    absolutionNote: "Accede ad tribunal paenitentiae cum fiducia filiali: Christus Bonus Pastor te exspectat ut infinita misericordia sua te amplectatur.",
    closeBtn: "Claude Examen"
  }
};

export function getConfessionGuide(locale: string = 'es'): ConfessionGuideData {
  return CONFESSION_GUIDES[locale] || CONFESSION_GUIDES.es;
}
