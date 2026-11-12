export interface DevocionarioRoutineConfig {
  signum_crucis?: boolean;
  morning_offering?: boolean;
  pater_noster?: boolean;
  ave_maria?: boolean;
  gloria_patri?: boolean;
  credo?: boolean;
  salve_regina?: boolean;
  guardian_angel?: boolean;
  act_of_contrition?: boolean;
  angelus?: boolean;
  anima_christi?: boolean;
  veni_sancte_spiritus?: boolean;
  sub_tuum_praesidium?: boolean;
  patron_saint?: boolean;
  marian_devotion?: boolean;
  examination_conscience?: boolean;
  night_rest?: boolean;
  psalm_91?: boolean;
  [key: string]: boolean | undefined;
}

export interface DevocionarioConfig {
  morning: DevocionarioRoutineConfig;
  night: DevocionarioRoutineConfig;
  youth?: DevocionarioRoutineConfig;
}

export const DEFAULT_DEVOCIONARIO_CONFIG: DevocionarioConfig = {
  morning: {
    signum_crucis: true,
    patron_saint: true,
    marian_devotion: true,
    morning_offering: true,
    pater_noster: true,
    ave_maria: true,
    gloria_patri: true,
    guardian_angel: true,
    sub_tuum_praesidium: true,
    credo: false,
    salve_regina: false,
    act_of_contrition: false,
    angelus: false,
    anima_christi: false,
    veni_sancte_spiritus: false,
    oratio_ante_studium: false,
    nada_te_turbe: false,
    oratio_puritatis_acutis: false,
  },
  night: {
    signum_crucis: true,
    patron_saint: true,
    marian_devotion: true,
    act_of_contrition: true,
    pater_noster: true,
    ave_maria: true,
    gloria_patri: true,
    guardian_angel: true,
    salve_regina: true,
    examination_conscience: false,
    night_rest: false,
    psalm_91: false,
    credo: false,
    angelus: false,
    anima_christi: false,
    veni_sancte_spiritus: false,
    sub_tuum_praesidium: false,
    oratio_ante_studium: false,
    nada_te_turbe: false,
    oratio_puritatis_acutis: false,
  },
  youth: {
    signum_crucis: true,
    oratio_ante_studium: true,
    nada_te_turbe: true,
    oratio_puritatis_acutis: true,
    gloria_patri: true,
  },
};

export const DEVOCIONARIO_STORAGE_KEY = "lumenpax_devocionario_config";

export function getDevocionarioConfig(): DevocionarioConfig {
  if (typeof window === "undefined") return DEFAULT_DEVOCIONARIO_CONFIG;
  try {
    const raw = localStorage.getItem(DEVOCIONARIO_STORAGE_KEY);
    if (!raw) return DEFAULT_DEVOCIONARIO_CONFIG;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return DEFAULT_DEVOCIONARIO_CONFIG;
    }
    return {
      morning: {
        ...DEFAULT_DEVOCIONARIO_CONFIG.morning,
        ...(parsed.morning || {}),
      },
      night: {
        ...DEFAULT_DEVOCIONARIO_CONFIG.night,
        ...(parsed.night || {}),
      },
    };
  } catch {
    return DEFAULT_DEVOCIONARIO_CONFIG;
  }
}

export function saveDevocionarioConfig(config: DevocionarioConfig): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DEVOCIONARIO_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Silencioso ante cuotas de almacenamiento o bloqueos en navegación privada
  }
}

export interface DevocionarioLocaleTexts {
  morningTitle: string;
  morningSubtitle: string;
  nightTitle: string;
  nightSubtitle: string;
  configureBtn: string;
  manageTitle: string;
  catechismTitle: string;
  catechismSubtitle: string;
  morningRoutine: string;
  nightRoutine: string;
  saveBtn: string;
  savedToast: string;
  closeBtn: string;
  goToSaintsBtn: string;
  patronFallbackTitle: string;
  marianFallbackTitle: string;
  amen: string;
  latinSwitch: string;
  tabReader: string;
  tabCatechism: string;
  tabConfigure: string;
  addMorningBtn: string;
  removeMorningBtn: string;
  addNightBtn: string;
  removeNightBtn: string;
  inMorningBadge: string;
  inNightBadge: string;
  altarDevotionsTitle: string;
  altarDevotionsSubtitle: string;
  patronDevotionLabel: string;
  marianDevotionLabel: string;
  morningPrayers: {
    morning_offering: { title: string; content: string };
    guardian_angel: { title: string; content: string };
    patron_saint: { titleTemplate: string; defaultContent: string };
  };
  nightPrayers: {
    examination_conscience: { title: string; content: string };
    night_rest: { title: string; content: string };
    psalm_91: { title: string; content: string };
    marian_devotion: { titleTemplate: string; defaultContent: string };
  };
}

export const DEVOCIONARIO_TEXTS: Record<string, DevocionarioLocaleTexts> = {
  es: {
    morningTitle: "Oración de la Mañana",
    morningSubtitle: "Al despertar",
    nightTitle: "Oración de la Noche",
    nightSubtitle: "Antes de dormir",
    configureBtn: "Configurar",
    manageTitle: "Gestionar mi Devocionario",
    catechismTitle: "Oraciones del Catecismo",
    catechismSubtitle: "Las 12 oraciones tradicionales de la Iglesia Católica",
    morningRoutine: "Rutina del Alba",
    nightRoutine: "Rutina del Ocaso",
    saveBtn: "Guardar Cambios",
    savedToast: "Devocionario actualizado con éxito",
    closeBtn: "Cerrar",
    goToSaintsBtn: "Ver oraciones en el Santoral",
    patronFallbackTitle: "Santo Patrono",
    marianFallbackTitle: "Santísima Virgen María",
    amen: "Amén.",
    latinSwitch: "Latín",
    tabReader: "Lector",
    tabCatechism: "Catecismo",
    tabConfigure: "Configurar",
    addMorningBtn: "+ Mañana",
    removeMorningBtn: "✓ En Mañana",
    addNightBtn: "+ Noche",
    removeNightBtn: "✓ En Noche",
    inMorningBadge: "En Mañana",
    inNightBadge: "En Noche",
    altarDevotionsTitle: "Mis Devociones del Altar",
    altarDevotionsSubtitle: "Tus dos devociones consagradas en el Tríptico personal de tu Altar.",
    patronDevotionLabel: "Santo Patrono",
    marianDevotionLabel: "Advocación Mariana",
    morningPrayers: {
      morning_offering: {
        title: "Ofrecimiento del Día",
        content: "Señor mío y Dios mío, en el silencio de este nuevo día que nace, vengo a pedirte paz, sabiduría y fortaleza. Te ofrezco mis pensamientos, palabras, trabajos, alegrías y sufrimientos de esta jornada, en unión con el Sacrificio de Cristo en la Santa Misa. Concédeme vivirla bajo tu santa mirada y en caridad con mis hermanos."
      },
      guardian_angel: {
        title: "Ángel de la Guarda",
        content: "Ángel de Dios, que eres mi custodio, pues la piedad divina me ha encomendado a ti: ilumíname, guárdame, rígeme y gobiérname en este día. Líbrame del pecado y guíame en el camino del Señor."
      },
      patron_saint: {
        titleTemplate: "Oración a {name}",
        defaultContent: "Glorioso intercesor mío, que gozas de la presencia celestial de Dios: encomiendo a tu custodia mi vocación, mi familia y mi trabajo en este día. Alcánzame la gracia de imitar tus virtudes de fidelidad, humildad y devoción, y asísteme en la hora de la dificultad."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Breve Examen de Conciencia",
        content: "Señor Jesús, Luz del mundo, al caer la noche me pongo en tu presencia. Te doy gracias por la vida, el pan y las bendiciones de hoy. Pido humildemente tu perdón por las faltas de amor, paciencia, perdón o fidelidad que haya cometido. Purifica mi corazón y renueva en mí un espíritu recto."
      },
      night_rest: {
        title: "Oración de Descanso",
        content: "En tus manos, Señor, encomiendo mi espíritu; Tú nos has redimido, Señor, Dios fiel. Guarda, Señor, nuestro sueño; vela sobre nosotros mientras descansamos, para que velemos con Cristo y descansemos en su paz. Concédenos una noche tranquila y una santa muerte."
      },
      psalm_91: {
        title: "Salmo 91 — El Amparo del Altísimo",
        content: "Tú que habitas al amparo del Altísimo, y resides a la sombra del Todopoderoso, di al Señor: «Refugio mío, alcázar mío, Dios mío en quien confío». Te cubrirá con sus plumas, bajo sus alas te refugiarás: su fidelidad es escudo y armadura. No temerás el espanto nocturno ni la flecha que vuela de día."
      },
      marian_devotion: {
        titleTemplate: "Oración a {name}",
        defaultContent: "Bajo tu amparo nos acogemos, Santa Madre de Dios; no desprecies las súplicas que te dirigimos en nuestras necesidades, antes bien, líbranos de todo peligro, ¡oh Virgen gloriosa y bendita! Ruega por nosotros para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo."
      }
    }
  },
  en: {
    morningTitle: "Morning Prayer",
    morningSubtitle: "Upon waking",
    nightTitle: "Night Prayer",
    nightSubtitle: "Before sleeping",
    configureBtn: "Configure",
    manageTitle: "Manage Devotional",
    catechismTitle: "Catechism Prayers",
    catechismSubtitle: "The 12 traditional prayers of the Catholic Church",
    morningRoutine: "Dawn Routine",
    nightRoutine: "Dusk Routine",
    saveBtn: "Save Changes",
    savedToast: "Devotional updated successfully",
    closeBtn: "Close",
    goToSaintsBtn: "Explore prayers in the Saints Catalog",
    patronFallbackTitle: "Patron Saint",
    marianFallbackTitle: "Blessed Virgin Mary",
    amen: "Amen.",
    latinSwitch: "Latin",
    tabReader: "Reader",
    tabCatechism: "Catechism",
    tabConfigure: "Configure",
    addMorningBtn: "+ Morning",
    removeMorningBtn: "✓ In Morning",
    addNightBtn: "+ Night",
    removeNightBtn: "✓ In Night",
    inMorningBadge: "In Morning",
    inNightBadge: "In Night",
    altarDevotionsTitle: "My Altar Devotions",
    altarDevotionsSubtitle: "Your two consecrated devotions from your personal Altar Triptych.",
    patronDevotionLabel: "Patron Saint",
    marianDevotionLabel: "Marian Devotion",
    morningPrayers: {
      morning_offering: {
        title: "Morning Offering",
        content: "My Lord and my God, in the stillness of this new day, I come to ask You for peace, wisdom, and strength. I offer You all my prayers, works, joys, and sufferings of this day, united with the Sacrifice of Christ in the Holy Mass. Grant that I may walk throughout this day in Your holy presence and in charity toward all."
      },
      guardian_angel: {
        title: "Guardian Angel",
        content: "Angel of God, my guardian dear, to whom God's love commits me here: ever this day be at my side, to light and guard, to rule and guide. Deliver me from all sin and direct my steps along the way of the Lord."
      },
      patron_saint: {
        titleTemplate: "Prayer to {name}",
        defaultContent: "Glorious intercessor, standing in the heavenly presence of God: I entrust to your care my vocation, my home, and my work this day. Obtain for me the grace to imitate your faith, humility, and steadfast love, and assist me in every moment of need."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Brief Examination of Conscience",
        content: "Lord Jesus, Light of the world, as darkness falls I place myself in Your holy presence. I thank You for life, bread, and every grace bestowed today. I humbly ask forgiveness for any failure of charity, patience, or faith. Cleanse my heart and renew within me a steadfast spirit."
      },
      night_rest: {
        title: "Night Rest Prayer",
        content: "Into Your hands, Lord, I commend my spirit; You have redeemed us, Lord, faithful God. Protect us, Lord, while awake, and watch over us while asleep, that we may keep watch with Christ and rest in His peace. Grant us a quiet night and a holy death."
      },
      psalm_91: {
        title: "Psalm 91 — Shelter of the Most High",
        content: "You who dwell in the shelter of the Most High, who abide in the shadow of the Almighty, say to the Lord, «My refuge, my fortress, my God in whom I trust». He will conceal you with His pinions, and under His wings you will find refuge: His faithfulness is a shield and buckler. You will not fear the terror of the night nor the arrow that flies by day."
      },
      marian_devotion: {
        titleTemplate: "Prayer to {name}",
        defaultContent: "We fly to thy protection, O Holy Mother of God; despise not our petitions in our necessities, but deliver us always from all dangers, O glorious and blessed Virgin. Pray for us, that we may be made worthy of the promises of Christ."
      }
    }
  },
  pt: {
    morningTitle: "Oração da Manhã",
    morningSubtitle: "Ao acordar",
    nightTitle: "Oração da Noite",
    nightSubtitle: "Antes de dormir",
    configureBtn: "Configurar",
    manageTitle: "Gerenciar Devocionário",
    catechismTitle: "Orações do Catecismo",
    catechismSubtitle: "As 12 orações tradicionais da Igreja Católica",
    morningRoutine: "Rotina da Manhã",
    nightRoutine: "Rotina da Noite",
    saveBtn: "Salvar Alterações",
    savedToast: "Devocionário atualizado com sucesso",
    closeBtn: "Fechar",
    goToSaintsBtn: "Ver orações no Santoral",
    patronFallbackTitle: "Santo Padroeiro",
    marianFallbackTitle: "Santíssima Virgem Maria",
    amen: "Amém.",
    latinSwitch: "Latim",
    tabReader: "Leitor",
    tabCatechism: "Catecismo",
    tabConfigure: "Configurar",
    addMorningBtn: "+ Manhã",
    removeMorningBtn: "✓ Na Manhã",
    addNightBtn: "+ Noite",
    removeNightBtn: "✓ Na Noite",
    inMorningBadge: "Na Manhã",
    inNightBadge: "Na Noite",
    altarDevotionsTitle: "Minhas Devoções do Altar",
    altarDevotionsSubtitle: "Suas duas devoções consagradas no Tríptico pessoal do seu Altar.",
    patronDevotionLabel: "Santo Padroeiro",
    marianDevotionLabel: "Devoção Mariana",
    morningPrayers: {
      morning_offering: {
        title: "Oferecimento do Dia",
        content: "Meu Senhor e meu Deus, no silêncio deste novo dia, venho pedir-Vos paz, sabedoria e fortaleza. Ofereço-Vos meus pensamentos, palavras, obras, alegrias e sofrimentos deste dia, em união com o Santo Sacrifício de Cristo no altar. Concedei-me viver sob Vosso olhar paterno e em caridade para com o próximo."
      },
      guardian_angel: {
        title: "Santo Anjo da Guarda",
        content: "Santo Anjo do Senhor, meu zeloso guardião, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Afasta-me do pecado e conduz meus passos no caminho da salvação."
      },
      patron_saint: {
        titleTemplate: "Oração a {name}",
        defaultContent: "Glorioso intercessor, que contemplais a face de Deus no Céu: entrego aos vossos cuidados minha família, meu trabalho e minha vida neste dia. Alcançai-me a graça de seguir vosso exemplo de fé e santidade, e socorrei-me em minhas provações."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Breve Exame de Consciência",
        content: "Senhor Jesus, Luz do mundo, ao cair da noite coloco-me em Vossa santa presença. Dou-Vos graças pela vida, pelo sustento e pelas bênçãos deste dia. Peço perdão por todas as minhas faltas de amor, paciência e pureza. Lavai o meu coração e dai-me a Vossa graça."
      },
      night_rest: {
        title: "Oração de Descanso",
        content: "Em vossas mãos, Senhor, entrego o meu espírito; Vós nos redimistes, Senhor, Deus fiel. Guardai-nos, Senhor, ao despertar e protegei-nos ao dormir, para que vigiemos com Cristo e descansemos na sua paz. Concedei-nos uma noite tranquila e um fim abençoado."
      },
      psalm_91: {
        title: "Salmo 91 — Refúgio do Altíssimo",
        content: "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará. Direi do Senhor: «Ele é o meu refúgio e a minha fortaleza, o meu Deus, em quem confio». Ele te cobrirá com as suas penas, e debaixo das suas asas te confiarás: a sua verdade é escudo e broquel. Não terás medo do terror da noite nem da seta que voa de dia."
      },
      marian_devotion: {
        titleTemplate: "Oração a {name}",
        defaultContent: "À vossa proteção recorremos, Santa Mãe de Deus; não desprezeis as nossas súplicas em nossas necessidades, mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Rogai por nós, para que sejamos dignos das promessas de Cristo."
      }
    }
  },
  it: {
    morningTitle: "Preghiera del Mattino",
    morningSubtitle: "Al risveglio",
    nightTitle: "Preghiera della Notte",
    nightSubtitle: "Prima di dormire",
    configureBtn: "Configura",
    manageTitle: "Gestisci Devozionale",
    catechismTitle: "Preghiere del Catechismo",
    catechismSubtitle: "Le 12 preghiere tradizionali della Chiesa Cattolica",
    morningRoutine: "Routine dell'Alba",
    nightRoutine: "Routine del Tramonto",
    saveBtn: "Salva Modifiche",
    savedToast: "Devozionale aggiornato con successo",
    closeBtn: "Chiudi",
    goToSaintsBtn: "Vedi preghiere nel Santorale",
    patronFallbackTitle: "Santo Patrono",
    marianFallbackTitle: "Beata Vergine Maria",
    amen: "Amen.",
    latinSwitch: "Latino",
    tabReader: "Lettore",
    tabCatechism: "Catechismo",
    tabConfigure: "Configura",
    addMorningBtn: "+ Mattino",
    removeMorningBtn: "✓ Al Mattino",
    addNightBtn: "+ Notte",
    removeNightBtn: "✓ Alla Notte",
    inMorningBadge: "Al Mattino",
    inNightBadge: "Alla Notte",
    altarDevotionsTitle: "Le Mie Devozioni dell'Altare",
    altarDevotionsSubtitle: "Le tue due devozioni consacrate nel Trittico personale del tuo Altare.",
    patronDevotionLabel: "Santo Patrono",
    marianDevotionLabel: "Devozione Mariana",
    morningPrayers: {
      morning_offering: {
        title: "Offerta del Giorno",
        content: "Signore mio e Dio mio, nel silenzio di questo nuovo giorno vengo a chiederti pace, sapienza e forza. Ti offro i miei pensieri, le mie parole, le mie azioni, le gioie e le sofferenze di questa giornata, unito al Santo Sacrificio di Cristo. Donami di vivere oggi sotto il tuo sguardo di misericordia e in fraterna carità."
      },
      guardian_angel: {
        title: "Angelo di Dio",
        content: "Angelo di Dio, che sei il mio custode, illumina, custodisci, reggi e governa me, che ti fui affidato dalla pietà celeste. Proteggimi da ogni male e guidami per i sentieri del Signore."
      },
      patron_saint: {
        titleTemplate: "Preghiera a {name}",
        defaultContent: "Glorioso mio intercessore, che contempli la luce di Dio nel Cielo: affido alla tua protezione la mia vita, la mia casa e le mie fatiche di oggi. Ottienimi la grazia di camminare sulle tue orme di santità e umiltà, e assistimi in ogni necessità."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Breve Esame di Coscienza",
        content: "Signore Gesù, Luce vera, al tramonto del sole mi pongo davanti a Te. Ti ringrazio per i doni e le grazie che oggi mi hai elargito. Ti chiedo perdono per ogni mancanza di amore, di pazienza e di speranza. Rinnova il mio cuore e custodiscimi nella tua pace."
      },
      night_rest: {
        title: "Preghiera di Riposo",
        content: "Nelle tue mani, Signore, raccomando il mio spirito; Tu ci hai redenti, Signore, Dio di verità. Custodiscici, Signore, nel vegliare e proteggici nel dormire, per vegliare con Cristo e riposare nella pace. Donaci una notte serena e un riposo ristoratore."
      },
      psalm_91: {
        title: "Salmo 91 — Il Rifugio dell'Altissimo",
        content: "Tu che abiti al riparo dell'Altissimo e dimori all'ombra dell'Onnipotente, di' al Signore: «Mio rifugio e mia fortezza, mio Dio in cui confido». Egli ti coprirà con le sue penne, sotto le sue ali troverai rifugio: la sua fedeltà è scudo e corazza. Non temerai il terrore della notte né la freccia che vola di giorno."
      },
      marian_devotion: {
        titleTemplate: "Preghiera a {name}",
        defaultContent: "Sotto la tua protezione cerchiamo rifugio, Santa Madre di Dio; non disprezzare le suppliche di noi che siamo nella prova, ma liberaci da ogni pericolo, o Vergine gloriosa e benedetta. Prega per noi, affinché siamo resi degni delle promesse di Cristo."
      }
    }
  },
  fr: {
    morningTitle: "Prière du Matin",
    morningSubtitle: "Au réveil",
    nightTitle: "Prière du Soir",
    nightSubtitle: "Avant de dormir",
    configureBtn: "Configurer",
    manageTitle: "Gérer le Dévotionnaire",
    catechismTitle: "Prières du Catéchisme",
    catechismSubtitle: "Les 12 prières traditionnelles de l'Église Catholique",
    morningRoutine: "Routine de l'Aube",
    nightRoutine: "Routine du Crépuscule",
    saveBtn: "Enregistrer les modifications",
    savedToast: "Dévotionnaire mis à jour avec succès",
    closeBtn: "Fermer",
    goToSaintsBtn: "Voir les prières dans le Sanctoral",
    patronFallbackTitle: "Saint Patron",
    marianFallbackTitle: "Très Sainte Vierge Marie",
    amen: "Amen.",
    latinSwitch: "Latin",
    tabReader: "Lecteur",
    tabCatechism: "Catéchisme",
    tabConfigure: "Configurer",
    addMorningBtn: "+ Matin",
    removeMorningBtn: "✓ Au Matin",
    addNightBtn: "+ Soir",
    removeNightBtn: "✓ Au Soir",
    inMorningBadge: "Au Matin",
    inNightBadge: "Au Soir",
    altarDevotionsTitle: "Mes Dévotions de l'Autel",
    altarDevotionsSubtitle: "Vos deux dévotions consacrées dans le Triptyque personnel de votre Autel.",
    patronDevotionLabel: "Saint Patron",
    marianDevotionLabel: "Dévotion Mariale",
    morningPrayers: {
      morning_offering: {
        title: "Offrande du Jour",
        content: "Mon Seigneur et mon Dieu, dans le silence de ce jour naissant, je viens te demander la paix, la sagesse et la force. Je t'offre mes pensées, mes paroles, mes travaux, mes joies et mes peines de cette journée, en union avec le Sacrifice du Christ à la Messe. Accorde-moi de vivre cette journée sous ton regard d'amour et dans la charité."
      },
      guardian_angel: {
        title: "Ange Gardien",
        content: "Ange de Dieu, qui es mon gardien, et à qui la bonté divine m'a confié: éclaire-moi, protège-moi, guide-moi et gouverne-moi en ce jour. Préserve-moi de tout péché et conduis-moi vers le Seigneur."
      },
      patron_saint: {
        titleTemplate: "Prière à {name}",
        defaultContent: "Glorieux intercesseur, qui contemplez la gloire de Dieu au Ciel: je confie à votre bienveillante garde ma journée, mes proches et mes devoirs. Obtenez-moi la grâce d'imiter votre ferveur et votre fidélité, et soutenez-moi dans l'épreuve."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Bref Examen de Conscience",
        content: "Seigneur Jésus, Lumière du monde, au terme de ce jour je me place devant Toi. Je te rends grâce pour la vie, le pain et chaque bienfait reçu aujourd'hui. Je te demande humblement pardon pour mes manquements à l'amour, à la patience et à la vérité. Purifie mon cœur et donne-moi ta paix."
      },
      night_rest: {
        title: "Prière de Repos",
        content: "En tes mains, Seigneur, je remets mon esprit; Tu nous as rachetés, Seigneur, Dieu de vérité. Garde-nous, Seigneur, éveillés et protège-nous endormis, pour veiller avec le Christ et reposer en paix. Accorde-nous une nuit calme et une fin sainte."
      },
      psalm_91: {
        title: "Psaume 91 — L'Abri du Très-Haut",
        content: "Toi qui habites sous l'abri du Très-Haut et reposes à l'ombre du Tout-Puissant, dis au Seigneur: «Mon refuge, mon rempart, mon Dieu en qui je me confie». Il te couvrira de ses ailes, tu trouveras un refuge sous ses plumes: sa fidélité est une armure et un bouclier. Tu ne craindras ni les terreurs de la nuit, ni la flèche qui vole de jour."
      },
      marian_devotion: {
        titleTemplate: "Prière à {name}",
        defaultContent: "Sous l'abri de ta miséricorde, nous nous réfugions, Sainte Mère de Dieu; ne méprise pas nos prières dans nos détresses, mais délivre-nous toujours de tout danger, ô Vierge glorieuse et bénie. Prie pour nous, afin que nous devenions dignes des promesses du Christ."
      }
    }
  },
  pl: {
    morningTitle: "Modlitwa Poranna",
    morningSubtitle: "Po przebudzeniu",
    nightTitle: "Modlitwa Wieczorna",
    nightSubtitle: "Przed snem",
    configureBtn: "Konfiguruj",
    manageTitle: "Zarządzaj Modlitewnikiem",
    catechismTitle: "Modlitwy Katechizmu",
    catechismSubtitle: "12 tradycyjnych modlitw Kościoła Katolickiego",
    morningRoutine: "Modlitwy Świtu",
    nightRoutine: "Modlitwy Zmierzchu",
    saveBtn: "Zapisz Zmiany",
    savedToast: "Modlitewnik został pomyślnie zaktualizowany",
    closeBtn: "Zamknij",
    goToSaintsBtn: "Zobacz modlitwy w Kalendarzu Świętych",
    patronFallbackTitle: "Święty Patron",
    marianFallbackTitle: "Najświętsza Maryja Panna",
    amen: "Amen.",
    latinSwitch: "Łacina",
    tabReader: "Czytnik",
    tabCatechism: "Katechizm",
    tabConfigure: "Konfiguruj",
    addMorningBtn: "+ Poranek",
    removeMorningBtn: "✓ W Poranku",
    addNightBtn: "+ Wieczór",
    removeNightBtn: "✓ W Wieczorze",
    inMorningBadge: "W Poranku",
    inNightBadge: "W Wieczorze",
    altarDevotionsTitle: "Moje Nabożeństwa Ołtarza",
    altarDevotionsSubtitle: "Twoje dwa nabożeństwa konsekrowane w osobistym Tryptyku Ołtarza.",
    patronDevotionLabel: "Święty Patron",
    marianDevotionLabel: "Nabożeństwo Maryjne",
    morningPrayers: {
      morning_offering: {
        title: "Ofiarowanie Dnia",
        content: "Panie mój i Boże mój, w ciszy rozpoczynającego się dnia przychodzę prosić Cię o pokój, mądrość i siłę. Ofiaruję Ci moje myśli, słowa, czyny, radości i cierpienia tego dnia w zjednoczeniu z Ofiarą Chrystusa we Mszy Świętej. Spraw, abym żył dzisiaj w Twojej świętej obecności i w miłości ku bliźnim."
      },
      guardian_angel: {
        title: "Anioł Stróż",
        content: "Aniele Boży, Stróżu mój, Ty zawsze przy mnie stój. Rano, w wieczór, we dnie, w nocy bądź mi zawsze ku pomocy. Strzeż duszy i ciała mego i zaprowadź mnie do żywota wiecznego."
      },
      patron_saint: {
        titleTemplate: "Modlitwa do {name}",
        defaultContent: "Chwalebny orędowniku mój, przebywający przed tronem Boga w Niebie: powierzam Twojej opiece moje powołanie, moją rodzinę i moją pracę w tym dniu. Uproś mi łaskę naśladowania Twoich cnót wiary, pokory i miłości, i wspieraj mnie w chwilach próby."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Krótki Rachunek Sumienia",
        content: "Panie Jezu, Światłości świata, gdy zapada noc staję w Twojej obecności. Dziękuję Ci za dar życia, chleb powszedni i wszelkie dobro otrzymane dzisiaj. Pokornie przepraszam za moje grzechy przeciwko miłości, cierpliwości i wierze. Oczyść moje serce i obdarz mnie swoim pokojem."
      },
      night_rest: {
        title: "Modlitwa o Spoczynek",
        content: "W ręce Twoje, Panie, powierzam ducha mojego; Ty nas odkupiłeś, Panie, Boże wierny. Strzeż nas, Panie, gdy czuwamy, chroń nas, gdy śpimy, abyśmy czuwali z Chrystusem i odpoczywali w Jego pokoju. Udziel nam spokojnej nocy i świętej śmierci."
      },
      psalm_91: {
        title: "Psalm 91 — Pod Osłoną Najwyższego",
        content: "Kto mieszka pod osłoną Najwyższego i w cieniu Wszechmocnego spoczywa, mówi do Pana: «Ucieczko moja i twierdzo moja, Boże mój, w którym pokładam nadzieję». On sam cię wyzwoli z sideł myśliwego i od zgubnego słowa. Okryje cię swymi piórami i schronisz się pod Jego skrzydła. Nie ulękniesz się strachu nocnego ani strzały lecącej we dnie."
      },
      marian_devotion: {
        titleTemplate: "Modlitwa do {name}",
        defaultContent: "Pod Twoją obronę uciekamy się, Święta Boża Rodzicielko, naszymi prośbami racz nie gardzić w potrzebach naszych, ale od wszelakich złych przygód racz nas zawsze wybawiać, Panno chwalebna i błogosławiona. Módl się za nami, abyśmy się stali godnymi obietnic Chrystusowych."
      }
    }
  },
  de: {
    morningTitle: "Morgengebet",
    morningSubtitle: "Beim Aufwachen",
    nightTitle: "Abendgebet",
    nightSubtitle: "Vor dem Schlafen",
    configureBtn: "Konfigurieren",
    manageTitle: "Andachtsbuch verwalten",
    catechismTitle: "Gebete des Katechismus",
    catechismSubtitle: "Die 12 traditionellen Gebete der katholischen Kirche",
    morningRoutine: "Morgenroutine",
    nightRoutine: "Abendroutine",
    saveBtn: "Änderungen speichern",
    savedToast: "Andachtsbuch erfolgreich aktualisiert",
    closeBtn: "Schließen",
    goToSaintsBtn: "Gebete im Heiligenkalender ansehen",
    patronFallbackTitle: "Schutzpatron",
    marianFallbackTitle: "Selige Jungfrau Maria",
    amen: "Amen.",
    latinSwitch: "Latein",
    tabReader: "Leser",
    tabCatechism: "Katechismus",
    tabConfigure: "Konfigurieren",
    addMorningBtn: "+ Morgen",
    removeMorningBtn: "✓ Am Morgen",
    addNightBtn: "+ Abend",
    removeNightBtn: "✓ Am Abend",
    inMorningBadge: "Am Morgen",
    inNightBadge: "Am Abend",
    altarDevotionsTitle: "Meine Altar-Andachten",
    altarDevotionsSubtitle: "Deine zwei geweihten Andachten aus dem persönlichen Triptychon deines Altars.",
    patronDevotionLabel: "Schutzpatron",
    marianDevotionLabel: "Marianische Andacht",
    morningPrayers: {
      morning_offering: {
        title: "Tagesaufopferung",
        content: "Mein Herr und mein Gott, in der Stille dieses neuen Tages bitte ich Dich um Frieden, Weisheit und Kraft. Ich opfere Dir alle meine Gebete, Werke, Freuden und Leiden dieses Tages auf, in Vereinigung mit dem heiligen Opfer Christi in der heiligen Messe. Schenke mir, den Tag in Deiner heiligen Gegenwart zu leben."
      },
      guardian_angel: {
        title: "Schutzengelgebet",
        content: "Heiliger Schutzengel mein, lass mich dir empfohlen sein. In allen Nöten steh mir bei, und leite mich zu Gott getreu. Bewahre mich vor aller Sünde und führe meine Schritte auf dem Weg des Herrn."
      },
      patron_saint: {
        titleTemplate: "Gebet zu {name}",
        defaultContent: "Glorreicher Fürsprecher, der du vor dem Angesicht Gottes im Himmel stehst: Ich empfehle deiner Obhut meine Berufung, mein Heim und meine Arbeit an diesem Tag. Erflehe mir die Gnade treuer Gottesliebe und stehe mir bei in jeder Not."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Kurze Gewissenserforschung",
        content: "Herr Jesus Christus, Licht der Welt, am Abend trete ich vor Dein Angesicht. Ich danke Dir für das Leben und jede Gnade des heutigen Tages. Demütig bitte ich um Verzeihung für alle Verfehlungen gegen die Liebe, Geduld und Treue. Erneuere mein Herz in Deinem Frieden."
      },
      night_rest: {
        title: "Nachtruhe-Gebet",
        content: "In Deine Hände, Herr, befehle ich meinen Geist; Du hast uns erlöst, Herr, Du treuer Gott. Behüte uns, Herr, wenn wir wachen, und bewahre uns, wenn wir schlafen, damit wir wachen mit Christus und ruhen in Seinem Frieden. Gewähre uns eine ruhige Nacht und ein seliges Ende."
      },
      psalm_91: {
        title: "Psalm 91 — Schutz des Höchsten",
        content: "Wer im Schutz des Höchsten wohnt und ruht im Schatten des Allmächtigen, der sagt zum Herrn: «Meine Zuflucht und meine Burg, mein Gott, auf den ich vertraue». Er beschirmt dich mit seinen Flügeln, unter seinen Schwingen findest du Zuflucht: Seine Treue ist Schutz und Schild. Du fürchtest dich nicht vor dem Schrecken der Nacht noch vor dem Pfeil, der am Tage fliegt."
      },
      marian_devotion: {
        titleTemplate: "Gebet zu {name}",
        defaultContent: "Unter deinen Schutz und Schirm fliehen wir, o heilige Gottesmutter; verschmähe nicht unser Gebet in unseren Nöten, sondern erlöse uns jederzeit von allen Gefahren, o du glorreiche und gebenedeite Jungfrau. Bitte für uns, auf dass wir würdig werden der Verheißungen Christi."
      }
    }
  },
  tl: {
    morningTitle: "Panalangin sa Umaga",
    morningSubtitle: "Sa paggising",
    nightTitle: "Panalangin sa Gabi",
    nightSubtitle: "Bago matulog",
    configureBtn: "Isaayos",
    manageTitle: "Pamahalaan ang Debosyonaryo",
    catechismTitle: "Mga Panalangin ng Katekismo",
    catechismSubtitle: "Ang 12 tradisyunal na panalangin ng Simbahang Katolika",
    morningRoutine: "Gawi sa Umaga",
    nightRoutine: "Gawi sa Gabi",
    saveBtn: "I-save ang mga Pagbabago",
    savedToast: "Matagumpay na na-update ang debosyonaryo",
    closeBtn: "Isara",
    goToSaintsBtn: "Tingnan ang mga panalangin sa Talaan ng mga Santo",
    patronFallbackTitle: "Santong Patron",
    marianFallbackTitle: "Mahal na Birheng Maria",
    amen: "Amen.",
    latinSwitch: "Latin",
    tabReader: "Mambabasa",
    tabCatechism: "Katekismo",
    tabConfigure: "Isaayos",
    addMorningBtn: "+ Umaga",
    removeMorningBtn: "✓ Sa Umaga",
    addNightBtn: "+ Gabi",
    removeNightBtn: "✓ Sa Gabi",
    inMorningBadge: "Sa Umaga",
    inNightBadge: "Sa Gabi",
    altarDevotionsTitle: "Aking mga Debosyon sa Dambana",
    altarDevotionsSubtitle: "Ang iyong dalawang banal na debosyon mula sa Triptiko ng iyong Dambana.",
    patronDevotionLabel: "Santong Patron",
    marianDevotionLabel: "Marianong Debosyon",
    morningPrayers: {
      morning_offering: {
        title: "Pag-aalay sa Umaga",
        content: "Panginoon ko at Diyos ko, sa katahimikan nitong bagong araw, lumalapit ako upang humingi ng kapayapaan, karunungan, at lakas. Iniaalay ko sa Iyo ang aking mga pag-iisip, salita, gawain, kagalakan, at paghihirap sa araw na ito, kaisa ng Banal na Sakripisyo ni Kristo sa Misa. Ipagkaloob mong mabuhay ako sa Iyong banal na presensya."
      },
      guardian_angel: {
        title: "Anghel na Tagatanod",
        content: "Anghel ng Diyos, tagatanod kong mahal, dahil sa pag-ibig ng Diyos ay ipinagkatiwala ako sa iyo: sa araw na ito ay lagi kang sumiping sa akin, upang magliwanag at magbantay, mamahala at gumabay. Iligtas mo ako sa kasalanan at gabayan sa landas ng Panginoon."
      },
      patron_saint: {
        titleTemplate: "Panalangin kay {name}",
        defaultContent: "Maluwalhating tagapamagitan ko, na nakatayo sa banal na presensya ng Diyos: ipinagkakatiwala ko sa iyong pangangalaga ang aking bokasyon, pamilya, at gawain sa araw na ito. Ipagtamo mo ako ng biyayang tularan ang iyong pananampalataya at kababaang-loob, at saklolohan sa bawat pagsubok."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Maikling Pagsusuri ng Budhi",
        content: "Panginoong Hesus, Ilaw ng sanlibutan, sa paglubog ng araw ay inilalagay ko ang aking sarili sa Iyong banal na harapan. Nagpapasalamat ako sa buhay at sa lahat ng biyayang natanggap ko ngayong araw. Mapagkumbaba akong humihingi ng tawad sa lahat ng aking pagkukulang sa pag-ibig at pasensya. Linisin Mo ang aking puso."
      },
      night_rest: {
        title: "Panalangin sa Pagpapahinga",
        content: "Sa Iyong mga kamay, Panginoon, inihahabilin ko ang aking espiritu; tinubos Mo kami, Panginoon, tapat na Diyos. Ingatan Mo kami sa aming paggising at bantayan sa aming pagtulog, upang kami ay magbantay kasama ni Kristo at magpahinga sa Kanyang kapayapaan. pagkalooban Mo kami ng mapayapang gabi."
      },
      psalm_91: {
        title: "Salmo 91 — Kanlungan ng Kataas-taasan",
        content: "Siyang nananahan sa kanlungan ng Kataas-taasan ay mananatili sa ilalim ng lilim ng Makapangyarihan sa lahat. Sasabihin ko sa Panginoon, «Aking kanlungan at aking muog, aking Diyos, na aking pinagkakatiwalaan». Kanyang tatakpan ka ng Kanyang mga pakpak, at sa ilalim ng Kanyang mga bagwis ikaw ay masisilungan. Hindi ka matatakot sa sindak sa gabi o sa palasong lumilipad sa araw."
      },
      marian_devotion: {
        titleTemplate: "Panalangin kay {name}",
        defaultContent: "Sa iyong pagkupkop kami ay lumalapit, Banal na Ina ng Diyos; huwag mong tanggihan ang aming mga kahilingan sa aming mga pangangailangan, bagkus ay iligtas mo kami sa lahat ng panganib, O maluwalhati at pinagpalang Birhen. Ipanalangin mo kami, upang kami ay maging dapat sa mga pangako ni Kristo."
      }
    }
  },
  hr: {
    morningTitle: "Jutarnja Molitva",
    morningSubtitle: "Pri buđenju",
    nightTitle: "Večernja Molitva",
    nightSubtitle: "Prije spavanja",
    configureBtn: "Prilagodi",
    manageTitle: "Uredi Molitvenik",
    catechismTitle: "Molitve Katekizma",
    catechismSubtitle: "12 tradicionalnih molitava Katoličke Crkve",
    morningRoutine: "Jutarnja Rutina",
    nightRoutine: "Večernja Rutina",
    saveBtn: "Spremi Promjene",
    savedToast: "Molitvenik je uspješno ažuriran",
    closeBtn: "Zatvori",
    goToSaintsBtn: "Pregledaj molitve u Kalendaru Svetaca",
    patronFallbackTitle: "Svetac Zaštitnik",
    marianFallbackTitle: "Blažena Djevica Marija",
    amen: "Amen.",
    latinSwitch: "Latinski",
    tabReader: "Čitač",
    tabCatechism: "Katekizam",
    tabConfigure: "Prilagodi",
    addMorningBtn: "+ Jutro",
    removeMorningBtn: "✓ Ujutro",
    addNightBtn: "+ Večer",
    removeNightBtn: "✓ Navečer",
    inMorningBadge: "Ujutro",
    inNightBadge: "Navečer",
    altarDevotionsTitle: "Moje Pobožnosti Oltara",
    altarDevotionsSubtitle: "Tvoje dvije pobožnosti posvećene u osobnom Triptihu Oltara.",
    patronDevotionLabel: "Svetac Zaštitnik",
    marianDevotionLabel: "Marijanska Pobožnost",
    morningPrayers: {
      morning_offering: {
        title: "Jutarnje Prikazanje",
        content: "Gospodine i Bože moj, u tišini ovoga novoga dana dolazim k Tebi moleći mir, mudrost i snagu. Prikazujem Ti svoje misli, riječi, rad, radosti i trpljenja ovoga dana, u jedinstvu s Kristovom žrtvom na svetoj Misi. Daj da živim pod Tvojim svetim pogledom i u ljubavi prema bližnjima."
      },
      guardian_angel: {
        title: "Anđeo Čuvar",
        content: "Anđele Božji, čuvaru moj, koga mi je Božja dobrota dala za zaštitu: prosvjetljuj me, čuvaj me, vodi me i upravljaj sa mnom u ovom danu. Sačuvaj me od grijeha i prati na putu Gospodnjem."
      },
      patron_saint: {
        titleTemplate: "Molitva: {name}",
        defaultContent: "Slavni moj zagovorniče, koji uživaš nebesku prisutnost Božju: preporučujem tvojoj zaštiti svoje zvanje, svoju obitelj i svoj rad u ovom danu. Isprosi mi milost da nasljedujem tvoju vjernost, poniznost i pobožnost."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Kratki Ispit Savjesti",
        content: "Gospodine Isuse, Svjetlo svijeta, na kraju dana dolazim pred Tvoje lice. Zahvaljujem Ti za život, kruh i sve današnje blagoslove. Ponizno Te molim za oproštenje propusta u ljubavi, strpljivosti i vjernosti. Očisti moje srce i obnovi u meni duh postojan."
      },
      night_rest: {
        title: "Molitva za Miran San",
        content: "U ruke Tvoje, Gospodine, predajem duh svoj; Ti si nas otkupio, Gospodine, Bože vjerni. Čuvaj nas dok bdimo i bdij nad nama dok spavamo, da bdijemo s Kristom i počivamo u Njegovu miru. Daruj nam mirnu noć i sretan završetak."
      },
      psalm_91: {
        title: "Psalam 91 — Pod Zaštitom Svevišnjega",
        content: "Ti što prebivaš pod zaštitom Višnjega, što počivaš u sjeni Svemogućega, reci Gospodinu: «Zaklone moj, utvrdo moja, Bože moj u koga se uzdam!» Pokrit će te svojim krilima i pod okriljem Njegovim naći ćeš utočište; nećeš se bojati strašila noćnoga."
      },
      marian_devotion: {
        titleTemplate: "Molitva: {name}",
        defaultContent: "Pod obranu se Tvoju utječemo, sveta Bogorodice; ne odbij nam molbe u potrebama našim, nego nas od svih pogibli uvijek oslobodi, Djevice slavna i blagoslovljena. Moli za nas da dostojni postanemo obećanja Kristovih."
      }
    }
  },
  id: {
    morningTitle: "Doa Pagi",
    morningSubtitle: "Saat bangun tidur",
    nightTitle: "Doa Malam",
    nightSubtitle: "Sebelum tidur",
    configureBtn: "Atur",
    manageTitle: "Kelola Buku Doa",
    catechismTitle: "Doa Katekismus",
    catechismSubtitle: "12 doa tradisional Gereja Katolik",
    morningRoutine: "Rutinitas Pagi",
    nightRoutine: "Rutinitas Malam",
    saveBtn: "Simpan Perubahan",
    savedToast: "Buku doa berhasil diperbarui",
    closeBtn: "Tutup",
    goToSaintsBtn: "Lihat doa di Kalender Santo",
    patronFallbackTitle: "Santo Pelindung",
    marianFallbackTitle: "Santa Perawan Maria",
    amen: "Amin.",
    latinSwitch: "Latin",
    tabReader: "Pembaca",
    tabCatechism: "Katekismus",
    tabConfigure: "Atur",
    addMorningBtn: "+ Pagi",
    removeMorningBtn: "✓ Di Pagi",
    addNightBtn: "+ Malam",
    removeNightBtn: "✓ Di Malam",
    inMorningBadge: "Di Pagi",
    inNightBadge: "Di Malam",
    altarDevotionsTitle: "Devosi Altar Saya",
    altarDevotionsSubtitle: "Dua devosi suci Anda yang terpasang di Triptik Altar pribadi Anda.",
    patronDevotionLabel: "Santo Pelindung",
    marianDevotionLabel: "Devosi Maria",
    morningPrayers: {
      morning_offering: {
        title: "Persembahan Pagi",
        content: "Tuhanku dan Allahku, dalam keheningan hari baru ini, aku datang memohon damai, kebijaksanaan, dan kekuatan. Kupersembahkan kepada-Mu pikiran, perkataan, pekerjaan, sukacita, dan penderitaanku hari ini, bersatu dengan Kurban Kristus dalam Misa Kudus."
      },
      guardian_angel: {
        title: "Malaikat Pelindung",
        content: "Malaikat Allah, pelindungku yang kudus, karena belas kasih ilahi aku dipercayakan kepadamu: terangilah, jagalah, bimbinglah, dan tuntunlah aku sepanjang hari ini."
      },
      patron_saint: {
        titleTemplate: "Doa kepada {name}",
        defaultContent: "Pendoa syafaatku yang mulia, yang menikmati hadirat Allah di surga: kuserahkan dalam perlindunganmu panggilan, keluarga, dan pekerjaanku hari ini. Doakanlah agar aku meneladani kesetiaan dan kerendahan hatimu."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Pemeriksaan Batin Singkat",
        content: "Tuhan Yesus, Terang dunia, saat malam tiba aku hadir di hadapan-Mu. Aku bersyukur atas kehidupan dan segala berkat hari ini. Dengan rendah hati aku memohon ampun atas segala kekuranganku dalam kasih dan kesabaran. Sucikanlah hatiku."
      },
      night_rest: {
        title: "Doa Istirahat Malam",
        content: "Ke dalam tangan-Mu, ya Tuhan, kuserahkan jiwaku; Engkau telah menebus kami, ya Tuhan, Allah yang setia. Jagalah tidur kami agar kami berjaga bersama Kristus dan beristirahat dalam damai-Nya."
      },
      psalm_91: {
        title: "Mazmur 91 — Dalam Lindungan Yang Mahatinggi",
        content: "Orang yang duduk dalam lindungan Yang Mahatinggi dan bermalam dalam naungan Yang Mahakuasa akan berkata kepada Tuhan: «Tempat perlindunganku dan kubu pertahananku, Allahku yang kupercayai.» Dengan kepak-Nya Ia akan menudungi engkau."
      },
      marian_devotion: {
        titleTemplate: "Doa kepada {name}",
        defaultContent: "Kami berlindung di bawah naunganmu, ya Bunda Allah yang kudus; janganlah menolak permohonan kami dalam kesesakan kami, melainkan bebaskanlah kami selalu dari segala bahaya, ya Perawan yang mulia dan terberkati."
      }
    }
  },
  vi: {
    morningTitle: "Kinh Sáng",
    morningSubtitle: "Khi thức dậy",
    nightTitle: "Kinh Tối",
    nightSubtitle: "Trước khi ngủ",
    configureBtn: "Tùy chỉnh",
    manageTitle: "Quản Lý Sách Nguyện",
    catechismTitle: "Kinh Giáo Lý",
    catechismSubtitle: "12 kinh truyền thống của Giáo Hội Công Giáo",
    morningRoutine: "Giờ Kinh Sáng",
    nightRoutine: "Giờ Kinh Tối",
    saveBtn: "Lưu Thay Đổi",
    savedToast: "Đã cập nhật sách nguyện thành công",
    closeBtn: "Đóng",
    goToSaintsBtn: "Xem kinh trong Lịch Các Thánh",
    patronFallbackTitle: "Thánh Bổn Mạng",
    marianFallbackTitle: "Đức Trinh Nữ Maria",
    amen: "Amen.",
    latinSwitch: "Tiếng Latinh",
    tabReader: "Đọc Kinh",
    tabCatechism: "Giáo Lý",
    tabConfigure: "Tùy Chỉnh",
    addMorningBtn: "+ Sáng",
    removeMorningBtn: "✓ Giờ Sáng",
    addNightBtn: "+ Tối",
    removeNightBtn: "✓ Giờ Tối",
    inMorningBadge: "Giờ Sáng",
    inNightBadge: "Giờ Tối",
    altarDevotionsTitle: "Lòng Sùng Kính Trên Bàn Thờ",
    altarDevotionsSubtitle: "Hai tước hiệu kính nhớ trên bộ Tam Thánh Tích bàn thờ cá nhân của bạn.",
    patronDevotionLabel: "Thánh Bổn Mạng",
    marianDevotionLabel: "Tước Hiệu Đức Mẹ",
    morningPrayers: {
      morning_offering: {
        title: "Kinh Dâng Ngày Mới",
        content: "Lạy Chúa, trong sự thinh lặng của ngày mới vừa bắt đầu, con đến xin Chúa ban bình an, khôn ngoan và sức mạnh. Con xin dâng lên Chúa mọi tư tưởng, lời nói, việc làm, niềm vui và nỗi khổ hôm nay, hiệp cùng Hy Tế Thánh Lễ của Đức Kitô."
      },
      guardian_angel: {
        title: "Thiên Thần Bản Mệnh",
        content: "Lạy Thiên Thần Chúa, là đấng gìn giữ con, vì lòng Chúa thương đã phó thác con cho Ngài: xin soi sáng, giữ gìn, hướng dẫn và cai quản con suốt ngày hôm nay."
      },
      patron_saint: {
        titleTemplate: "Kinh Kính {name}",
        defaultContent: "Lạy Đấng chuyển cầu vinh hiển đang hưởng nhan thánh Chúa trên trời: con xin phó thác ơn gọi, gia đình và công việc hôm nay dưới sự che chở của Ngài. Xin cầu cho con biết noi gương trung tín và khiêm nhường của Ngài."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Xét Mình Ngắn Cuối Ngày",
        content: "Lạy Chúa Giêsu, Ánh Sáng trần gian, khi màn đêm buông xuống con đặt mình trước nhan thánh Chúa. Con tạ ơn Chúa vì sự sống và muôn ơn lành hôm nay, và khiêm tốn xin lỗi vì những thiếu sót trong đức ái và lòng kiên nhẫn."
      },
      night_rest: {
        title: "Kinh Phó Thác Ban Đêm",
        content: "Lạy Chúa, trong tay Chúa con xin phó thác hồn con; lạy Chúa là Thiên Chúa trung tín, Chúa đã cứu chuộc chúng con. Xin gìn giữ giấc ngủ chúng con được an bình trong Đức Kitô."
      },
      psalm_91: {
        title: "Thánh Vịnh 91 — Nơi Nương Náu Đấng Tối Cao",
        content: "Bạn là người ở dưới sự che chở của Đấng Tối Cao, và lưu trú dưới bóng Đấng Toàn Năng, hãy thưa với Chúa: «Ngài là nơi con trú ẩn, là thành lũy của con, là Thiên Chúa con tin cậy.»"
      },
      marian_devotion: {
        titleTemplate: "Kinh Kính {name}",
        defaultContent: "Lạy Thánh Mẫu Thiên Chúa, chúng con chạy đến nương nhờ dưới bóng che chở của Mẹ; xin đừng chê bỏ lời khẩn cầu khi chúng con gặp gian truân, nhưng luôn cứu chúng con khỏi mọi hiểm nguy."
      }
    }
  },
  ko: {
    morningTitle: "아침 기도",
    morningSubtitle: "일어나며",
    nightTitle: "밤 기도",
    nightSubtitle: "잠들기 전",
    configureBtn: "설정",
    manageTitle: "기도서 관리",
    catechismTitle: "교리 기도문",
    catechismSubtitle: "가톨릭 교회의 12가지 전통 기도문",
    morningRoutine: "아침 루틴",
    nightRoutine: "밤 루틴",
    saveBtn: "변경 사항 저장",
    savedToast: "기도서가 성공적으로 업데이트되었습니다",
    closeBtn: "닫기",
    goToSaintsBtn: "성인록에서 기도문 보기",
    patronFallbackTitle: "주보 성인",
    marianFallbackTitle: "복되신 동정 마리아",
    amen: "아멘.",
    latinSwitch: "라틴어",
    tabReader: "읽기",
    tabCatechism: "교리 기도",
    tabConfigure: "설정",
    addMorningBtn: "+ 아침",
    removeMorningBtn: "✓ 아침에 포함",
    addNightBtn: "+ 밤",
    removeNightBtn: "✓ 밤에 포함",
    inMorningBadge: "아침",
    inNightBadge: "밤",
    altarDevotionsTitle: "제대의 신심",
    altarDevotionsSubtitle: "개인 제대 삼면화에 봉헌된 두 가지 신심입니다.",
    patronDevotionLabel: "주보 성인",
    marianDevotionLabel: "성모 신심",
    morningPrayers: {
      morning_offering: {
        title: "아침 봉헌 기도",
        content: "저의 주님, 저의 하느님, 새로 밝아오는 이 날의 침묵 속에서 평화와 지혜와 힘을 청합니다. 미사 성제의 그리스도 희생과 일치하여 오늘의 생각과 말과 일과 기쁨과 고통을 모두 주님께 봉헌합니다."
      },
      guardian_angel: {
        title: "수호천사 기도",
        content: "하느님의 사랑으로 저를 지켜 주시는 수호천사여, 오늘 하루 저를 비추시고 지켜 주시며 이끌어 주시고 다스려 주소서. 죄에서 지켜 주시고 주님의 길로 인도하소서."
      },
      patron_saint: {
        titleTemplate: "{name}께 바치는 기도",
        defaultContent: "하느님 대전에서 영광을 누리시는 나의 위대한 중재자여, 오늘 저의 소명과 가정과 일을 당신의 보호에 맡겨 드립니다. 당신의 충실함과 겸손을 본받을 은총을 빌어 주소서."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "짧은 양심 성찰",
        content: "세상의 빛이신 주 예수님, 밤이 내리는 지금 주님 앞에 나아옵니다. 오늘 주신 생명과 모든 은총에 감사드리며, 사랑과 인내에서 부족했던 잘못을 겸손히 용서 청합니다. 제 마음을 깨끗이 씻어 주소서."
      },
      night_rest: {
        title: "평안한 밤을 위한 기도",
        content: "주님, 제 영혼을 주님 손에 맡기나이다. 진실하신 주 하느님, 주님께서 저희를 구원하셨나이다. 깨어 있을 때나 잠들 때나 저희를 지켜 주시어 그리스도와 함께 평안히 쉬게 하소서."
      },
      psalm_91: {
        title: "시편 91 — 지극히 높으신 분의 보호",
        content: "지극히 높으신 분의 보호 아래 사는 이, 전능하신 분의 그늘 아래 머무는 이여, 주님께 아뢰어라. «당신은 저의 피난처, 저의 산성, 제가 신뢰하는 하느님.» 주님께서 당신의 깃으로 너를 덮어 주시리라."
      },
      marian_devotion: {
        titleTemplate: "{name}께 바치는 기도",
        defaultContent: "천주의 성모님, 저희가 어려움 중에 당신의 보호 아래 피신하오니, 저희의 간구를 물리치지 마시고 온갖 위험에서 언제나 저희를 구하소서. 영광스럽고 복되신 동정녀여, 저희를 위하여 빌어 주소서."
      }
    }
  },
  ml: {
    morningTitle: "പ്രഭാത പ്രാർത്ഥന",
    morningSubtitle: "ഉണരുമ്പോൾ",
    nightTitle: "രാത്രി പ്രാർത്ഥന",
    nightSubtitle: "ഉറങ്ങുന്നതിന് മുമ്പ്",
    configureBtn: "ക്രമീകരിക്കുക",
    manageTitle: "പ്രാർത്ഥനാ പുസ്തകം ക്രമീകരിക്കുക",
    catechismTitle: "മതബോധന പ്രാർത്ഥനകൾ",
    catechismSubtitle: "കത്തോലിക്കാ സഭയിലെ 12 പരമ്പരാഗത പ്രാർത്ഥനകൾ",
    morningRoutine: "പ്രഭാത ക്രമം",
    nightRoutine: "രാത്രി ക്രമം",
    saveBtn: "മാറ്റങ്ങൾ സംരക്ഷിക്കുക",
    savedToast: "പ്രാർത്ഥനാ പുസ്തകം വിജയകരമായി പുതുക്കി",
    closeBtn: "അടയ്ക്കുക",
    goToSaintsBtn: "വിശുദ്ധരുടെ പട്ടികയിൽ പ്രാർത്ഥനകൾ കാണുക",
    patronFallbackTitle: "മധ്യസ്ഥ വിശുദ്ധൻ",
    marianFallbackTitle: "പരിശുദ്ധ കന്യകാമറിയം",
    amen: "ആമേൻ.",
    latinSwitch: "ലത്തീൻ",
    tabReader: "വായന",
    tabCatechism: "മതബോധനം",
    tabConfigure: "ക്രമീകരിക്കുക",
    addMorningBtn: "+ രാവിലെ",
    removeMorningBtn: "✓ രാവിലെ ചേർത്തു",
    addNightBtn: "+ രാത്രി",
    removeNightBtn: "✓ രാത്രി ചേർത്തു",
    inMorningBadge: "രാവിലെ",
    inNightBadge: "രാത്രി",
    altarDevotionsTitle: "എന്റെ ബലിപീഠ ഭക്തിമാർഗ്ഗങ്ങൾ",
    altarDevotionsSubtitle: "നിങ്ങളുടെ വ്യക്തിഗത ബലിപീഠത്തിൽ സമർപ്പിച്ച രണ്ട് വിശുദ്ധ ഭക്തികൾ.",
    patronDevotionLabel: "മധ്യസ്ഥ വിശുദ്ധൻ",
    marianDevotionLabel: "മരിയൻ ഭക്തി",
    morningPrayers: {
      morning_offering: {
        title: "പ്രഭാത സമർപ്പണം",
        content: "എന്റെ കർത്താവും എന്റെ ദൈവവുമായവനേ, ഈ പുതിയ ദിവസത്തിന്റെ നിശബ്ദതയിൽ സമാധാനവും ജ്ഞാനവും ശക്തിയും യാചിച്ച് ഞാൻ അങ്ങയുടെ സന്നിധിയിൽ വരുന്നു. ഇന്നത്തെ എന്റെ ചിന്തകളും വാക്കുകളും പ്രവൃത്തികളും ക്രിസ്തുവിന്റെ ബലിയോട് ചേർത്ത് അങ്ങേയ്ക്ക് സമർപ്പിക്കുന്നു."
      },
      guardian_angel: {
        title: "കാവൽ മാലാഖ",
        content: "എന്റെ കാവൽക്കാരനായ ദൈവത്തിന്റെ മാലാഖേ, ദൈവകരുണയാൽ എന്നെ നിനക്ക് ഭരമേൽപ്പിച്ചിരിക്കുന്നുവല്ലോ; ഈ ദിവസം എന്നെ പ്രകാശിപ്പിക്കുകയും കാക്കുകയും നയിക്കുകയും ചെയ്യേണമേ."
      },
      patron_saint: {
        titleTemplate: "{name}-നോടുള്ള പ്രാർത്ഥന",
        defaultContent: "ദൈവസന്നിധിയിൽ വസിക്കുന്ന എന്റെ മഹത്തായ മധ്യസ്ഥനേ, ഇന്നത്തെ എന്റെ വിളിയും കുടുംബവും ജോലിയും അങ്ങയുടെ സംരക്ഷണത്തിൽ സമർപ്പിക്കുന്നു. അങ്ങയുടെ വിശ്വസ്തതയും എളിമയും അനുകരിക്കാൻ എനിക്കായി പ്രാർത്ഥിക്കേണമേ."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "ഹ്രസ്വ മനസ്സാക്ഷി പരിശോധന",
        content: "ലോകത്തിന്റെ പ്രകാശമായ കർത്താവായ യേശുവേ, രാത്രിയാകുമ്പോൾ ഞാൻ അങ്ങയുടെ സന്നിധിയിൽ നിൽക്കുന്നു. ഇന്നത്തെ ജീവനും എല്ലാ അനുഗ്രഹങ്ങൾക്കും നന്ദി പറയുന്നു. സ്നേഹത്തിലും ക്ഷമയിലും വന്ന കുറവുകൾക്ക് മാപ്പപേക്ഷിക്കുന്നു."
      },
      night_rest: {
        title: "ശാന്തമായ ഉറക്കത്തിനായുള്ള പ്രാർത്ഥന",
        content: "കർത്താവേ, അങ്ങയുടെ കരങ്ങളിൽ എന്റെ ആത്മാവിനെ ഞാൻ സമർപ്പിക്കുന്നു; വിശ്വസ്തനായ ദൈവമേ, അങ്ങ് ഞങ്ങളെ വീണ്ടെടുത്തു. ക്രിസ്തുവിന്റെ സമാധാനത്തിൽ ഞങ്ങൾ വിശ്രമിക്കുമാറാകട്ടെ."
      },
      psalm_91: {
        title: "സങ്കീർത്തനം 91 — അത്യുന്നതന്റെ സംരക്ഷണം",
        content: "അത്യുന്നതന്റെ മറവിൽ വസിക്കുകയും സർവ്വശക്തന്റെ തണലിൽ വിശ്രമിക്കുകയും ചെയ്യുന്നവനേ, കർത്താവിനോടു പറയുക: «അവിടുന്ന് എന്റെ സങ്കേതവും കോട്ടയും ഞാൻ ആശ്രയിക്കുന്ന എന്റെ ദൈവവുമാണ്.»"
      },
      marian_devotion: {
        titleTemplate: "{name}-നോടുള്ള പ്രാർത്ഥന",
        defaultContent: "ദൈവത്തിന്റെ പരിശുദ്ധ അമ്മേ, അങ്ങയുടെ സംരക്ഷണത്തിൽ ഞങ്ങൾ അഭയം പ്രാപിക്കുന്നു; ഞങ്ങളുടെ ആവശ്യങ്ങളിൽ അപേക്ഷകൾ തള്ളിക്കളയാതെ സകല ആപത്തുകളിൽ നിന്നും ഞങ്ങളെ കാത്തുകൊള്ളേണമേ."
      }
    }
  },
  sw: {
    morningTitle: "Sala ya Asubuhi",
    morningSubtitle: "Unapoamka",
    nightTitle: "Sala ya Usiku",
    nightSubtitle: "Kabla ya kulala",
    configureBtn: "Sanidi",
    manageTitle: "Dhibiti Kitabu cha Sala",
    catechismTitle: "Sala za Katekisimu",
    catechismSubtitle: "Sala 12 za jadi za Kanisa Katoliki",
    morningRoutine: "Ratiba ya Asubuhi",
    nightRoutine: "Ratiba ya Usiku",
    saveBtn: "Hifadhi Mabadiliko",
    savedToast: "Kitabu cha sala kimesasishwa kikamilifu",
    closeBtn: "Funga",
    goToSaintsBtn: "Tazama sala katika Kalenda ya Watakatifu",
    patronFallbackTitle: "Mtakatifu Mlinzi",
    marianFallbackTitle: "Bikira Maria Mbarikiwa",
    amen: "Amina.",
    latinSwitch: "Kilatini",
    tabReader: "Msomaji",
    tabCatechism: "Katekisimu",
    tabConfigure: "Sanidi",
    addMorningBtn: "+ Asubuhi",
    removeMorningBtn: "✓ Katika Asubuhi",
    addNightBtn: "+ Usiku",
    removeNightBtn: "✓ Katika Usiku",
    inMorningBadge: "Asubuhi",
    inNightBadge: "Usiku",
    altarDevotionsTitle: "Ibada Zangu za Madhabahu",
    altarDevotionsSubtitle: "Ibada zako mbili takatifu zilizowekwa wakfu katika Madhabahu yako.",
    patronDevotionLabel: "Mtakatifu Mlinzi",
    marianDevotionLabel: "Ibada ya Maria",
    morningPrayers: {
      morning_offering: {
        title: "Sadaka ya Asubuhi",
        content: "Bwana wangu na Mungu wangu, katika ukimya wa siku hii mpya, naja kuomba amani, hekima na nguvu. Nakutolea mawazo yangu, maneno, kazi, furaha na mateso ya leo pamoja na Sadaka ya Kristo katika Misa Takatifu."
      },
      guardian_angel: {
        title: "Malaika Mlinzi",
        content: "Malaika wa Mungu, mlinzi wangu, niliyekabidhiwa kwako kwa huruma ya Mungu: niangaze, unilinde, uniongoze na unitawale siku hii ya leo."
      },
      patron_saint: {
        titleTemplate: "Sala kwa {name}",
        defaultContent: "Mwombezi wangu mtukufu unayeishi mbele za Mungu mbinguni: nakabidhi ulinzi wako wito wangu, familia yangu na kazi yangu leo. Niombee neema ya kuiga uaminifu na unyenyekevu wako."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Uchunguzi Mfupi wa Dhamiri",
        content: "Bwana Yesu, Mwanga wa ulimwengu, usiku unapoingia nasimama mbele zako. Nakushukuru kwa uhai na baraka za leo. Naomba msamaha kwa mapungufu yangu katika upendo na uvumilivu."
      },
      night_rest: {
        title: "Sala ya Mapumziko ya Usiku",
        content: "Mikononi mwako, ee Bwana, naiweka roho yangu; umetukomboa, ee Bwana, Mungu mwaminifu. Tulinde tukikesha na utuangalie tukilala ili tupumzike katika amani ya Kristo."
      },
      psalm_91: {
        title: "Zaburi 91 — Chini ya Ulinzi wa Aliye Juu",
        content: "Akaye mahali pa siri pake Aliye Juu atakaa katika uvuli wake Mwenyezi. Nitasema: «Bwana ndiye kimbilio langu na ngome yangu, Mungu wangu ninayemtumaini.»"
      },
      marian_devotion: {
        titleTemplate: "Sala kwa {name}",
        defaultContent: "Chini ya ulinzi wako tunakimbilia, ee Mama Mtakatifu wa Mungu; usizidharau maombi yetu katika shida zetu, bali utuokoe daima na hatari zote, ee Bikira mtukufu na mbarikiwa."
      }
    }
  },
  ht: {
    morningTitle: "Lapriyè Maten",
    morningSubtitle: "Lè w reveye",
    nightTitle: "Lapriyè Aswè",
    nightSubtitle: "Anvan w al dòmi",
    configureBtn: "Konfigire",
    manageTitle: "Jere Liv Lapriyè mwen",
    catechismTitle: "Lapriyè Katechis yo",
    catechismSubtitle: "12 lapriyè tradisyonèl Legliz Katolik la",
    morningRoutine: "Woutin Maten",
    nightRoutine: "Woutin Aswè",
    saveBtn: "Anrejistre Chanjman yo",
    savedToast: "Liv lapriyè a mete ajou ak siksè",
    closeBtn: "Fèmen",
    goToSaintsBtn: "Gade lapriyè nan Kalendriye Sen yo",
    patronFallbackTitle: "Sen Patwon",
    marianFallbackTitle: "Sent Vyèj Mari",
    amen: "Amèn.",
    latinSwitch: "Laten",
    tabReader: "Lektè",
    tabCatechism: "Katechis",
    tabConfigure: "Konfigire",
    addMorningBtn: "+ Maten",
    removeMorningBtn: "✓ Nan Maten",
    addNightBtn: "+ Aswè",
    removeNightBtn: "✓ Nan Aswè",
    inMorningBadge: "Nan Maten",
    inNightBadge: "Nan Aswè",
    altarDevotionsTitle: "Devosyon Lotèl Mwen yo",
    altarDevotionsSubtitle: "De devosyon sakre ou yo ki konsakre nan Triptik Lotèl pèsonèl ou a.",
    patronDevotionLabel: "Sen Patwon",
    marianDevotionLabel: "Devosyon Maryal",
    morningPrayers: {
      morning_offering: {
        title: "Ofrann Jounen an",
        content: "Granmèt mwen ak Bondye mwen, nan silans nouvo jou sa a k ap leve, mwen vin mande w lapè, sajès ak fòs. Mwen ofri w panse m, pawòl mwen, travay mwen, lajwa ak soufrans mwen jodia, ansanm ak Sakrifis Kris la nan Lamès."
      },
      guardian_angel: {
        title: "Zanj Gadyen",
        content: "Zanj Bondye, ki se gadyen mwen, paske bonte diven an konfye m ba ou: klere m, veye sou mwen, dirije m epi gouvène m jodia."
      },
      patron_saint: {
        titleTemplate: "Lapriyè pou {name}",
        defaultContent: "Glòrye entèsesè mwen, ou menm k ap jwi prezans Bondye nan syèl la: mwen konfye w vokasyon mwen, fanmi mwen ak travay mwen jodia. Jwenn gras pou mwen pou m imite fidelite ak imilite ou."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Kout Egzamen Konsyans",
        content: "Granmèt Jezi, Limyè lemonn, lè lannwit rive mwen mete tèt mwen devan prezans ou. Mwen di w mèsi pou lavi a ak benediksyon jodia, epi mwen mande padon ak tout kè m pou mank lanmou ak pasyans mwen."
      },
      night_rest: {
        title: "Lapriyè pou Repo Lannwit",
        content: "Nan men ou, Granmèt, mwen remèt lespri mwen; ou menm ki delivre nou, Granmèt, Bondye fidèl. Veye dòmi nou pou nou ka repoze nan lapè Kris la."
      },
      psalm_91: {
        title: "Sòm 91 — Anba Pwoteksyon Sila a ki Pi Wo a",
        content: "Moun ki rete anba pwoteksyon Sila a ki Pi Wo a, ki repoze anba lonbraj Toupisan an, di Granmèt la: «Ou se refij mwen ak fòtrès mwen, Bondye mwen kote mwen mete konfyans mwen.»"
      },
      marian_devotion: {
        titleTemplate: "Lapriyè pou {name}",
        defaultContent: "Anba pwoteksyon w nou vin kache, Sent Manman Bondye; pa meprize priyè nou yo nan nesesite nou yo, men delivre nou anba tout danje, o Vyèj glòryez ak beni."
      }
    }
  }
};
