import { safeGetItem, safeSetItem } from "@/lib/safeStorage";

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
  carlo_acutis_original?: boolean;
  pier_giorgio_frassati?: boolean;
  purity_inner_peace?: boolean;
  jesus_jose_maria_family?: boolean;
  children_morning_awakening?: boolean;
  family_meal_blessing?: boolean;
  first_communion_jesus_visit?: boolean;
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
    carlo_acutis_original: false,
    pier_giorgio_frassati: false,
    purity_inner_peace: false,
    jesus_jose_maria_family: false,
    children_morning_awakening: false,
    family_meal_blessing: false,
    first_communion_jesus_visit: false,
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
    carlo_acutis_original: false,
    pier_giorgio_frassati: false,
    purity_inner_peace: false,
    jesus_jose_maria_family: false,
    children_morning_awakening: false,
    family_meal_blessing: false,
    first_communion_jesus_visit: false,
  },
  youth: {
    signum_crucis: true,
    oratio_ante_studium: true,
    nada_te_turbe: true,
    oratio_puritatis_acutis: true,
    carlo_acutis_original: true,
    pier_giorgio_frassati: true,
    purity_inner_peace: true,
    gloria_patri: true,
  },
};

export const DEVOCIONARIO_STORAGE_KEY = "lumenpax_devocionario_config";

export function getDevocionarioConfig(): DevocionarioConfig {
  if (typeof window === "undefined") return DEFAULT_DEVOCIONARIO_CONFIG;
  try {
    const raw = safeGetItem(DEVOCIONARIO_STORAGE_KEY);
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
  safeSetItem(DEVOCIONARIO_STORAGE_KEY, JSON.stringify(config));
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
  },
  la: {
    morningTitle: "Oratio Matutina",
    morningSubtitle: "Mane surgens",
    nightTitle: "Oratio Vespertina",
    nightSubtitle: "Ante somnum",
    configureBtn: "Disponere",
    manageTitle: "Ordinarium Orationum",
    catechismTitle: "Orationes Catechismi",
    catechismSubtitle: "XII orationes traditae Ecclesiae Catholicae",
    morningRoutine: "Ordo Matutinus",
    nightRoutine: "Ordo Vespertinus",
    saveBtn: "Servare",
    savedToast: "Ordinarium feliciter renovatum est",
    closeBtn: "Claudere",
    goToSaintsBtn: "Vide orationes in Martyrologio",
    patronFallbackTitle: "Sanctus Patronus",
    marianFallbackTitle: "Beata Virgo Maria",
    amen: "Amen.",
    latinSwitch: "Latina",
    tabReader: "Lector",
    tabCatechism: "Catechismus",
    tabConfigure: "Disponere",
    addMorningBtn: "+ Mane",
    removeMorningBtn: "✓ In Matutino",
    addNightBtn: "+ Vespere",
    removeNightBtn: "✓ In Vespertino",
    inMorningBadge: "In Matutino",
    inNightBadge: "In Vespertino",
    altarDevotionsTitle: "Devotiones Altaris Mei",
    altarDevotionsSubtitle: "Duae devotiones tuae consecratae in Triptycho Altaris tui.",
    patronDevotionLabel: "Sanctus Patronus",
    marianDevotionLabel: "Devotio Mariana",
    morningPrayers: {
      morning_offering: {
        title: "Oblatio Diei",
        content: "Domine Deus meus, in silentio huius novi diei venio ad Te petens pacem, sapientiam et fortitudinem. Offero Tibi cogitationes, verba, opera, gaudia et dolores huius diei, in unione cum Sacrificio Christi in Sancta Missa."
      },
      guardian_angel: {
        title: "Angele Dei",
        content: "Angele Dei, qui custos es mei, me, tibi commissum pietate superna, illumina, custodi, rege et guberna hac die. Amen."
      },
      patron_saint: {
        titleTemplate: "Oratio ad {name}",
        defaultContent: "Gloriose intercessor, qui Dei vultum in caelis intueris: commendo tuae custodiae vocationem, familiam et laborem meum hodie. Impetra mihi gratiam imitandi fidem et humilitatem tuam."
      }
    },
    nightPrayers: {
      examination_conscience: {
        title: "Breve Examen Conscientiae",
        content: "Domine Iesu, Lux mundi, adveniente nocte in conspectu Tuo sto. Gratias Tibi ago pro vita et omnibus beneficiis huius diei, et veniam peto pro defectibus caritatis et patientiae."
      },
      night_rest: {
        title: "Oratio pro Quiete Noctis",
        content: "In manus Tuas, Domine, commendo spiritum meum; redemisti nos, Domine, Deus veritatis. Custodi nos vigilantes et protege dormientes, ut vigilemus cum Christo et requiescamus in pace."
      },
      psalm_91: {
        title: "Psalmus 90 (91) — Qui habitat in adiutorio Altissimi",
        content: "Qui habitat in adiutorio Altissimi, in protectione Dei caeli commorabitur. Dicet Domino: «Susceptor meus es Tu et refugium meum, Deus meus, sperabo in eum»."
      },
      marian_devotion: {
        titleTemplate: "Oratio ad {name}",
        defaultContent: "Sub tuum praesidium confugimus, Sancta Dei Genitrix; nostras deprecationes ne despicias in necessitatibus, sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta."
      }
    }
  }
};

export interface PastoralPrayerTranslation {
  title: string;
  subtitle: string;
  content: string;
}

export interface PastoralPrayerItem {
  id: string;
  module: "youth" | "children_family";
  canonical_name: string;
  latin_name: string;
  suggestedMoment: "morning" | "evening" | "anytime";
  translations: Record<string, PastoralPrayerTranslation>;
}

export const EXTRA_YOUTH_PRAYERS: PastoralPrayerItem[] = [
  {
    id: "carlo_acutis_original",
    module: "youth",
    canonical_name: "Oración de San Carlo Acutis",
    latin_name: "Oratio Sancti Caroli Acutis",
    suggestedMoment: "morning",
    translations: {
      es: {
        title: "Oración de San Carlo Acutis («Ser original, no una fotocopia»)",
        subtitle: "Vocación, Mundo Digital y Eucaristía",
        content:
          "Señor Jesús, Tú que encendiste en el corazón joven de San Carlo Acutis un amor ardiente por la Eucaristía como autopista hacia el Cielo: concédeme la gracia de descubrir mi vocación siendo original y no una fotocopia.\n\nIlumina mi mente y mi voluntad en el mundo digital para usar la tecnología con sabiduría, templanza y caridad, buscando siempre lo eterno por encima de lo pasajero.\n\n℣. San Carlo Acutis, amigo de los jóvenes y apóstol de la Eucaristía.\n℟. Ruega por nosotros para que vivamos siempre unidos a Jesús. Amén."
      },
      en: {
        title: "Prayer of St. Carlo Acutis («Be an Original, Not a Photocopy»)",
        subtitle: "Vocation, Digital World & the Eucharist",
        content:
          "Lord Jesus, You who kindled in the young heart of St. Carlo Acutis an ardent love for the Eucharist as his highway to Heaven: grant me the grace to discover my vocation by being an original and not a photocopy.\n\nEnlighten my mind and will in the digital world so that I may use technology with wisdom, temperance, and charity, always seeking what is eternal above what passes away.\n\n℣. St. Carlo Acutis, friend of the young and apostle of the Eucharist.\n℟. Pray for us that we may always live united to Jesus. Amen."
      },
      pt: {
        title: "Oração de São Carlo Acutis («Ser original, não uma fotocópia»)",
        subtitle: "Vocação, Mundo Digital e Eucaristia",
        content:
          "Senhor Jesus, Vós que acendestes no jovem coração de São Carlo Acutis um amor ardente pela Eucaristia como autoestrada para o Céu: concedei-me a graça de descobrir a minha vocação sendo original e não uma fotocópia.\n\nIluminai a minha mente e vontade no mundo digital para usar a tecnologia com sabedoria, temperança e caridade, buscando sempre o eterno acima do passageiro.\n\n℣. São Carlo Acutis, amigo dos jovens e apóstolo da Eucaristia.\n℟. Rogai por nós para que vivamos sempre unidos a Jesus. Amém."
      },
      it: {
        title: "Preghiera di San Carlo Acutis («Essere originali, non fotocopie»)",
        subtitle: "Vocazione, Mondo Digitale ed Eucaristia",
        content:
          "Signore Gesù, Tu che hai acceso nel giovane cuore di San Carlo Acutis un amore ardente per l'Eucaristia come autostrada per il Cielo: concedimi la grazia di scoprire la mia vocazione restando originale e non una fotocopia.\n\nIllumina la mia mente e la mia volontà nel mondo digitale affinché usi la tecnologia con sapienza, temperanza e carità, cercando sempre ciò che è eterno sopra ciò che passa.\n\n℣. San Carlo Acutis, amico dei giovani e apostolo dell'Eucaristia.\n℟. Prega per noi affinché viviamo sempre uniti a Gesù. Amen."
      },
      fr: {
        title: "Prière de Saint Carlo Acutis (« Être original, pas une photocopie »)",
        subtitle: "Vocation, Monde Numérique et Eucharistie",
        content:
          "Seigneur Jésus, Toi qui as allumé dans le jeune cœur de Saint Carlo Acutis un amour ardent pour l'Eucharistie comme autoroute vers le Ciel : accorde-moi la grâce de découvrir ma vocation en étant un original et non une photocopie.\n\nÉclaire mon esprit et ma volonté dans le monde numérique afin d'user de la technologie avec sagesse, tempérance et charité, en cherchant toujours l'éternel au-dessus de l'éphémère.\n\n℣. Saint Carlo Acutis, ami des jeunes et apôtre de l'Eucharistie.\n℟. Priez pour nous afin que nous vivions toujours unis à Jésus. Amen."
      },
      pl: {
        title: "Modlitwa św. Carla Acutisa («Być oryginałem, nie fotokopią»)",
        subtitle: "Powołanie, Świat Cyfrowy i Eucharystia",
        content:
          "Panie Jezu, Ty, który w młodym sercu świętego Carla Acutisa rozpaliłeś żarliwą miłość do Eucharystii jako autostrady do Nieba: udziel mi łaski odkrycia mojego powołania, bym był oryginałem, a nie fotokopią.\n\nOświecaj mój umysł i wolę w świecie cyfrowym, abym korzystał z technologii z mądrością, umiarkowaniem i miłością, zawsze szukając tego, co wieczne, ponad tym, co przemija.\n\n℣. Święty Carlo Acutisie, przyjacielu młodych i apostole Eucharystii.\n℟. Módl się za nami, abyśmy zawsze żyli w zjednoczeniu z Jezusem. Amen."
      },
      de: {
        title: "Gebet des hl. Carlo Acutis («Ein Original sein, keine Fotokopie»)",
        subtitle: "Berufung, Digitale Welt & Eucharistie",
        content:
          "Herr Jesus, Du hast im jungen Herzen des heiligen Carlo Acutis eine brennende Liebe zur Eucharistie als Autobahn in den Himmel entfacht: Schenke mir die Gnade, meine Berufung zu entdecken, indem ich ein Original bin und keine Fotokopie.\n\nErleuchte meinen Geist und Willen in der digitalen Welt, damit ich die Technik mit Weisheit, Maß und Nächstenliebe nutze und stets das Ewige über das Vergängliche stelle.\n\n℣. Heiliger Carlo Acutis, Freund der Jugend und Apostel der Eucharistie.\n℟. Bitte für uns, damit wir allezeit mit Jesus verbunden leben. Amen."
      },
      tl: {
        title: "Panalangin ni San Carlo Acutis («Maging Orihinal, Hindi Fotokopya»)",
        subtitle: "Bokasyon, Mundong Digital at Eukaristiya",
        content:
          "Panginoong Hesus, Ikaw na nagpaalab sa batang puso ni San Carlo Acutis ng maalab na pag-ibig sa Eukaristiya bilang daan patungong Langit: ipagkaloob Mo sa akin ang biyayang matuklasan ang aking bokasyon bilang orihinal at hindi fotokopya.\n\nLiwanagan Mo ang aking isip at kalooban sa mundong digital upang magamit ko ang teknolohiya nang may karunungan, pagtitimpi at pag-ibig, na laging hinahanap ang walang hanggan.\n\n℣. San Carlo Acutis, kaibigan ng kabataan at apostol ng Eukaristiya.\n℟. Ipanalangin mo kami upang laging manatiling kaisa ni Hesus. Amen."
      },
      ko: {
        title: "성 카를로 아쿠티스 기도 («복사본이 아닌 원본으로 살기»)",
        subtitle: "성소 식별, 디지털 세계와 성체성사",
        content:
          "주 예수님, 성 카를로 아쿠티스의 젊은 마음 안에 천국으로 가는 고속도로인 성체성사에 대한 뜨거운 사랑을 불어넣어 주셨으니, 저도 복사본이 아니라 주님께서 만드신 원본으로서 제 성소를 발견할 은총을 주소서.\n\n디지털 세상에서도 지혜와 절제와 사랑으로 기술을 사용하여, 스러지는 것보다 영원한 것을 먼저 찾도록 제 마음과 의지를 비추어 주소서.\n\n℣. 젊은이들의 친구이며 성체성사의 사도인 성 카를로 아쿠티스여,\n℟. 저희가 언제나 예수님과 일치하여 살아가도록 빌어 주소서. 아멘."
      },
      vi: {
        title: "Kinh Thánh Carlo Acutis («Sống Bản Gốc, Đừng Làm Bản Sao»)",
        subtitle: "Ơn Gọi, Thế Giới Kỹ Thuật Số và Thánh Thể",
        content:
          "Lạy Chúa Giêsu, Đấng đã thắp lên trong tâm hồn trẻ trung của Thánh Carlo Acutis lòng yêu mến nồng nàn đối với Bí tích Thánh Thể như con đường cao tốc dẫn về Thiên Đàng: xin ban cho con ơn nhận ra ơn gọi của mình để sống như một bản gốc chứ không phải bản sao.\n\nXin soi sáng trí tuệ và ý chí con giữa thế giới kỹ thuật số, biết sử dụng công nghệ cách khôn ngoan, tiết độ và bác ái.\n\n℣. Lạy Thánh Carlo Acutis, bạn của giới trẻ và tông đồ Thánh Thể.\n℟. Xin cầu cho chúng con luôn sống kết hiệp với Chúa Giêsu. Amen."
      },
      ml: {
        title: "വി. കാർലോ അക്യുട്ടിസിന്റെ പ്രാർത്ഥന («പകർപ്പല്ല, ഒറിജിനലായിരിക്കുക»)",
        subtitle: "ദൈവവിളി, ഡിജിറ്റൽ ലോകം, ദിവ്യകാരുണ്യം",
        content:
          "കർത്താവായ യേശുവേ, സ്വർഗ്ഗത്തിലേക്കുള്ള രാജപാതയായി ദിവ്യകാരുണ്യത്തെ സ്നേഹിക്കാൻ വി. കാർലോ അക്യുട്ടിസിന്റെ യുവഹൃദയത്തിൽ തീക്ഷ്ണത നിറച്ചവനേ, ഒരു പകർപ്പാകാതെ അവിടുത്തെ യഥാർത്ഥ സൃഷ്ടിയായി എന്റെ ദൈവവിളി തിരിച്ചറിയാൻ കൃപ തരേണമേ.\n\nഡിജിറ്റൽ ലോകത്ത് വിവേകത്തോടും ആത്മസംയമനത്തോടും ഉപവിയോടും കൂടി സാങ്കേതികവിദ്യ ഉപയോഗിക്കാൻ എന്നെ നയിക്കേണമേ.\n\n℣. യുവജനങ്ങളുടെ സുഹൃത്തും ദിവ്യകാരുണ്യ പ്രേഷിതനുമായ വി. കാർലോ അക്യുട്ടിസേ,\n℟. ഞങ്ങൾ എപ്പോഴും യേശുവിനോട് ചേർന്നു ജീവിക്കാൻ ഞങ്ങൾക്കായി പ്രാർത്ഥിക്കേണമേ. ആമേൻ."
      },
      id: {
        title: "Doa St. Carlo Acutis («Menjadi Asli, Bukan Fotokopi»)",
        subtitle: "Panggilan Hidup, Dunia Digital & Ekaristi",
        content:
          "Tuhan Yesus, Engkau yang menyalakan cinta yang berkobar akan Ekaristi sebagai jalan tol menuju Surga dalam hati muda Santo Carlo Acutis: anugerahkanlah aku rahmat untuk menemukan panggilanku dengan menjadi pribadi yang asli dan bukan fotokopi.\n\nTerangilah akal budi dan kehendakku di dunia digital agar menggunakan teknologi dengan bijaksana, penguasaan diri, dan kasih.\n\n℣. Santo Carlo Acutis, sahabat kaum muda dan rasul Ekaristi.\n℟. Doakanlah kami agar selalu hidup bersatu dengan Yesus. Amin."
      },
      sw: {
        title: "Sala ya Mt. Carlo Acutis («Kuwa Asili, Si Nakala»)",
        subtitle: "Wito, Ulimwengu wa Kidijitali na Ekaristi",
        content:
          "Bwana Yesu, uliyewasha upendo mkuu wa Ekaristi kama barabara kuu ya kwenda Mbinguni ndani ya moyo wa kijana Mtakatifu Carlo Acutis: nijalie neema ya kutambua wito wangu kwa kuwa asili na si nakala.\n\nAngaza akili na utashi wangu katika ulimwengu wa kidijitali ili nitumie teknolojia kwa hekima, kiasi na upendo.\n\n℣. Mtakatifu Carlo Acutis, rafiki wa vijana na mtume wa Ekaristi.\n℟. Utuombee ili tuishi daima tukiwa tumeungana na Yesu. Amina."
      },
      hr: {
        title: "Molitva sv. Carla Acutisa («Biti original, a ne fotokopija»)",
        subtitle: "Poziv, Digitalni Svijet i Euharistija",
        content:
          "Gospodine Isuse, Ti koji si u mladom srcu svetog Carla Acutisa zapalio žarku ljubav prema Euharistiji kao autocesti prema Nebu: udijeli mi milost da otkrijem svoj poziv kao original, a ne fotokopija.\n\nProsvijetli moj um i volju u digitalnom svijetu da tehnologiju koristim mudro, umjereno i s ljubavlju, tražeći vječno iznad prolaznog.\n\n℣. Sveti Carlo Acutis, prijatelju mladih i apostole Euharistije.\n℟. Moli za nas da uvijek živimo sjedinjeni s Isusom. Amen."
      },
      ht: {
        title: "Lapriyè Sen Carlo Acutis («Vin orijinal, pa yon fotokopi»)",
        subtitle: "Vokasyon, Monn Dijital ak Ekaristi",
        content:
          "Granmèt Jezi, ou menm ki te limen nan jèn kè Sen Carlo Acutis yon gwo lanmou pou Ekaristi a kòm gran wout pou ale nan Syèl la: ban mwen gras pou m dekouvri vokasyon mwen kòm yon orijinal, pa yon fotokopi.\n\nKlere lespri mwen ak volonte mwen nan monn dijital la pou m sèvi ak teknoloji avèk sajès, metriz ak charite.\n\n℣. Sen Carlo Acutis, zanmi jèn yo ak apot Ekaristi a.\n℟. Lapriyè pou nou pou n toujou viv ini ak Jezi. Amèn."
      },
      la: {
        title: "Oratio Sancti Caroli Acutis («Originalis, non Exemplar»)",
        subtitle: "Vocatio, Mundus Digitalis et Eucharistia",
        content:
          "Domine Iesu, qui in iuvenili corde Sancti Caroli Acutis ardentem amorem erga Sanctissimam Eucharistiam velut viam rectam ad caelum accendisti: da mihi gratiam vocationem meam cognoscendi ut sim originalis, non exemplar.\n\nIllumina mentem et voluntatem meam in mundo digitali, ut instrumentis technicis cum sapientia, temperantia et caritate utar, semper aeterna prae caducis quaerens.\n\n℣. Sancte Carole Acutis, amice iuvenum et apostole Eucharistiae.\n℟. Ora pro nobis, ut semper cum Iesu coniuncti vivamus. Amen."
      }
    }
  },
  {
    id: "pier_giorgio_frassati",
    module: "youth",
    canonical_name: "Oración de San Pier Giorgio Frassati",
    latin_name: "Oratio Sancti Petri Georgii Frassati",
    suggestedMoment: "anytime",
    translations: {
      es: {
        title: "Oración de San Pier Giorgio Frassati («Verso l'alto — Hacia lo alto»)",
        subtitle: "Amistad Verdadera, Caridad y Valentía Cristiana",
        content:
          "Señor y Dios nuestro, que diste a San Pier Giorgio Frassati un corazón alegre, fuerte y compasivo para servir a los pobres y mirar siempre hacia lo alto: fortalece nuestra amistad en la verdad y el bien.\n\nDanos valentía cristiana para defender nuestra fe sin respeto humano, alegría para escalar las cumbres de la santidad y manos generosas para socorrer a quien más lo necesita.\n\n℣. San Pier Giorgio Frassati, testigo de caridad y esperanza.\n℟. Alcánzanos la gracia de vivir con el alma orientada hacia lo alto. Amén."
      },
      en: {
        title: "Prayer of St. Pier Giorgio Frassati («Verso l'alto — To the Heights»)",
        subtitle: "True Friendship, Charity & Christian Courage",
        content:
          "Lord our God, who gave St. Pier Giorgio Frassati a joyful, strong, and compassionate heart to serve the poor and always look to the heights: strengthen our friendships in truth and goodness.\n\nGrant us Christian courage to profess our faith openly, joy to climb the peaks of holiness, and generous hands to assist all those in greatest need.\n\n℣. St. Pier Giorgio Frassati, witness of charity and hope.\n℟. Obtain for us the grace to live with our souls aimed ever higher. Amen."
      },
      pt: {
        title: "Oração de São Pier Giorgio Frassati («Verso l'alto — Para o Alto»)",
        subtitle: "Amizade Verdadeira, Caridade e Coragem Cristã",
        content:
          "Senhor nosso Deus, que destes a São Pier Giorgio Frassati um coração alegre, forte e compassivo para servir os pobres e olhar sempre para o alto: fortalecei a nossa amizade na verdade e no bem.\n\nDai-nos coragem cristã para testemunhar a nossa fé sem medo, alegria para escalar os cumes da santidade e mãos generosas para socorrer os mais necessitados.\n\n℣. São Pier Giorgio Frassati, testemunha de caridade e esperança.\n℟. Alcançai-nos a graça de viver com a alma voltada para o alto. Amém."
      },
      it: {
        title: "Preghiera di San Pier Giorgio Frassati («Verso l'alto»)",
        subtitle: "Amicizia Vera, Carità e Coraggio Cristiano",
        content:
          "Signore nostro Dio, che hai donato a San Pier Giorgio Frassati un cuore lieto, forte e compassionevole per servire i poveri e guardare sempre verso l'alto: fortifica la nostra amicizia nella verità e nel bene.\n\nDonaci coraggio cristiano per testimoniare la fede senza timore, gioia per scalare le vette della santità e mani generose per soccorrere i più bisognosi.\n\n℣. San Pier Giorgio Frassati, testimone di carità e speranza.\n℟. Ottienici la grazia di vivere con l'anima rivolta verso l'alto. Amen."
      },
      fr: {
        title: "Prière de Saint Pier Giorgio Frassati (« Verso l'alto — Vers les sommets »)",
        subtitle: "Amitié Véritable, Charité et Courage Chrétien",
        content:
          "Seigneur notre Dieu, qui as donné à Saint Pier Giorgio Frassati un cœur joyeux, fort et compatissant pour servir les pauvres et regarder toujours vers les sommets : affermis nos amitiés dans la vérité et le bien.\n\nDonne-nous le courage chrétien de témoigner de notre foi sans crainte, la joie de gravir les cimes de la sainteté et des mains généreuses pour secourir les plus démunis.\n\n℣. Saint Pier Giorgio Frassati, témoin de charité et d'espérance.\n℟. Obtiens-nous la grâce de vivre l'âme tournée vers les hauteurs. Amen."
      },
      pl: {
        title: "Modlitwa św. Piotra Jerzego Frassatiego («Verso l'alto — Ku górze»)",
        subtitle: "Prawdziwa Przyjaźń, Miłosierdzie i Odwaga Chrześcijańska",
        content:
          "Panie nasz Boże, który obdarzyłeś świętego Piotra Jerzego Frassatiego radosnym, silnym i współczującym sercem do służby ubogim i nieustannego patrzenia ku górze: umocnij naszą przyjaźń w prawdzie i dobru.\n\nDaj nam chrześcijańską odwagę do wyznawania wiary bez lęku, radość w zdobywaniu szczytów świętości oraz hojne dłonie do niesienia pomocy potrzebującym.\n\n℣. Święty Piotrze Jerzy Frassati, świadku miłości i nadziei.\n℟. Wyproś nam łaskę życia z duszą skierowaną ku górze. Amen."
      },
      de: {
        title: "Gebet des hl. Pier Giorgio Frassati («Verso l'alto — Hinauf in die Höhe»)",
        subtitle: "Wahre Freundschaft, Nächstenliebe & Christlicher Mut",
        content:
          "Herr, unser Gott, Du hast dem heiligen Pier Giorgio Frassati ein frohes, starkes und barmherziges Herz geschenkt, um den Armen zu dienen und stets nach oben zu blicken: Stärke unsere Freundschaften in Wahrheit und Güte.\n\nSchenke uns christlichen Mut, unseren Glauben offen zu bezeugen, Freude beim Aufstieg zu den Gipfeln der Heiligkeit und großzügige Hände für die Notleidenden.\n\n℣. Heiliger Pier Giorgio Frassati, Zeuge der Liebe und Hoffnung.\n℟. Erbitte uns die Gnade, mit nach oben gerichtetem Herzen zu leben. Amen."
      },
      tl: {
        title: "Panalangin ni San Pier Giorgio Frassati («Verso l'alto — Paitaas»)",
        subtitle: "Tunay na Pagkakaibigan, Pagkakawanggawa at Tapang",
        content:
          "Panginoon naming Diyos, na nagbigay kay San Pier Giorgio Frassati ng masaya, matatag at mahabaging puso upang maglingkod sa mga dukha at laging tumingin sa itaas: patibayin Mo ang aming pagkakaibigan sa katotohanan at kabutihan.\n\nPagkalooban Mo kami ng tapang na Kristiyano upang ipagtanggol ang aming pananampalataya, kagalakan sa pag-akyat sa kabanalan, at bukas-palad na pagtulong sa nangangailangan.\n\n℣. San Pier Giorgio Frassati, saksi ng pag-ibig at pag-asa.\n℟. Ipagtamo mo kami ng biyayang mamuhay nang nakatuon sa itaas. Amen."
      },
      ko: {
        title: "성 피에르 조르조 프라사티 기도 («Verso l'alto — 높은 곳을 향하여»)",
        subtitle: "참된 우정, 가난한 이들을 향한 사랑과 용기",
        content:
          "주 우리 하느님, 가난한 이들을 섬기고 언제나 높은 곳을 바라보도록 성 피에르 조르조 프라사티에게 기쁘고 강하며 자비로운 마음을 주셨으니, 진리와 선 안에서 저희의 우정을 굳건히 하소서.\n\n사람의 시선을 두려워하지 않고 신앙을 증언하는 용기와 성덕의 정상을 오르는 기쁨, 가장 어려운 이웃을 돕는 관대한 손을 주소서.\n\n℣. 사랑과 희망의 증인인 성 피에르 조르조 프라사티여,\n℟. 저희 영혼이 언제나 높은 곳을 향하여 살아가도록 빌어 주소서. 아멘."
      },
      vi: {
        title: "Kinh Thánh Pier Giorgio Frassati («Verso l'alto — Hướng Về Đỉnh Cao»)",
        subtitle: "Tình Bạn Chân Thành, Bác Ái và Can Đảm Kitô Giáo",
        content:
          "Lạy Chúa là Thiên Chúa chúng con, Đấng đã ban cho Thánh Pier Giorgio Frassati một trái tim vui tươi, mạnh mẽ và giàu lòng trắc ẩn để phục vụ người nghèo và luôn hướng lên cao: xin củng cố tình bạn của chúng con trong chân lý và điều thiện.\n\nXin ban cho chúng con lòng can đảm để làm chứng cho đức tin và đôi tay quảng đại biết nâng đỡ những ai thiếu thốn.\n\n℣. Lạy Thánh Pier Giorgio Frassati, chứng nhân của đức ái và niềm hy vọng.\n℟. Xin cầu cho chúng con biết sống với tâm hồn luôn hướng về đỉnh cao. Amen."
      },
      ml: {
        title: "വി. പിയർ ജോർജിയോ ഫ്രസാത്തിയുടെ പ്രാർത്ഥന («Verso l'alto — ഉന്നതങ്ങളിലേക്ക്»)",
        subtitle: "യഥാർത്ഥ സൗഹൃദം, കാരുണ്യം, ക്രൈസ്തവ ധൈര്യം",
        content:
          "ഞങ്ങളുടെ കർത്താവായ ദൈവമേ, ദരിദ്രരെ സേവിക്കാനും എപ്പോഴും ഉന്നതങ്ങളിലേക്ക് നോക്കാനും വി. പിയർ ജോർജിയോ ഫ്രസാത്തിക്ക് സന്തോഷവും ശക്തിയും കരുണയുമുള്ള ഹൃദയം നൽകിയവനേ, സത്യത്തിലും നന്മയിലും ഞങ്ങളുടെ സൗഹൃദങ്ങളെ ഉറപ്പിക്കേണമേ.\n\nവിശ്വാസം ധീരമായി പ്രഘോഷിക്കാനുള്ള ശക്തിയും ആവശ്യക്കാരെ സഹായിക്കാനുള്ള ഉദാരമായ കരങ്ങളും ഞങ്ങൾക്ക് നൽകേണമേ.\n\n℣. ഉപവിയുടെയും പ്രത്യാശയുടെയും സാക്ഷിയായ വി. പിയർ ജോർജിയോ ഫ്രസാത്തീ,\n℟. ഉന്നതങ്ങളിലേക്ക് മനസ്സുയർത്തി ജീവിക്കാൻ ഞങ്ങൾക്കായി പ്രാർത്ഥിക്കേണമേ. ആമേൻ."
      },
      id: {
        title: "Doa St. Pier Giorgio Frassati («Verso l'alto — Menuju Ketinggian»)",
        subtitle: "Persahabatan Sejati, Kasih & Keberanian Kristiani",
        content:
          "Tuhan Allah kami, yang menganugerahkan kepada Santo Pier Giorgio Frassati hati yang gembira, kuat, dan penuh belas kasih untuk melayani kaum miskin dan selalu memandang ke atas: kuatkanlah persahabatan kami dalam kebenaran dan kebaikan.\n\nBerilah kami keberanian Kristiani untuk bersaksi tentang iman serta tangan yang murah hati bagi mereka yang berkekurangan.\n\n℣. Santo Pier Giorgio Frassati, saksi kasih dan pengharapan.\n℟. Doakanlah kami agar hidup dengan jiwa yang selalu mengarah ke atas. Amin."
      },
      sw: {
        title: "Sala ya Mt. Pier Giorgio Frassati («Verso l'alto — Kuelekea Juu»)",
        subtitle: "Urafiki wa Kweli, Upendo na Ujasiri wa Kikristo",
        content:
          "Bwana Mungu wetu, uliyempa Mtakatifu Pier Giorgio Frassati moyo wa furaha, nguvu na huruma kuwahudumia maskini na kutazama juu daima: imarisha urafiki wetu katika kweli na wema.\n\nUtujalie ujasiri wa Kikristo wa kushuhudia imani yetu na mikono ya ukarimu kwa wale walio na uhitaji.\n\n℣. Mtakatifu Pier Giorgio Frassati, shahidi wa upendo na matumaini.\n℟. Utuombee tuishi tukiwa na roho zetu zikielekea juu. Amina."
      },
      hr: {
        title: "Molitva sv. Piera Giorgia Frassatija («Verso l'alto — Prema visinama»)",
        subtitle: "Pravo Prijateljstvo, Ljubav i Kršćanska Hrabrost",
        content:
          "Gospodine Bože naš, koji si svetom Pieru Giorgiu Frassatiju dao radosno, snažno i suosjećajno srce da služi siromasima i uvijek gleda prema visinama: učvrsti naša prijateljstva u istini i dobru.\n\nPodari nam kršćansku hrabrost za svjedočenje vjere, radost u usponu prema svetosti i velikodušne ruke za pomoć potrebitima.\n\n℣. Sveti Pier Giorgio Frassati, svjedoče ljubavi i nade.\n℟. Isprosi nam milost da živimo s dušom usmjerenom prema visinama. Amen."
      },
      ht: {
        title: "Lapriyè Sen Pier Giorgio Frassati («Verso l'alto — Nan direksyon wotè yo»)",
        subtitle: "Vrè Zanmitay, Charite ak Kouraj Kretyen",
        content:
          "Granmèt Bondye nou an, ou menm ki te bay Sen Pier Giorgio Frassati yon kè kontan, fò ak plen konpasyon pou sèvi pòv yo epi toujou gade anwo: fòtifye zanmitay nou nan laverite ak nan sa ki byen.\n\nBan nou kouraj kretyen pou nou temwaye lafwa nou san pè ak men jenere pou ede moun ki nan bezwen.\n\n℣. Sen Pier Giorgio Frassati, temwen charite ak esperans.\n℟. Jwenn gras pou nou viv ak nanm nou vire anwo nèt. Amèn."
      },
      la: {
        title: "Oratio Sancti Petri Georgii Frassati («Verso l'alto — Ad Excelsa»)",
        subtitle: "Vera Amicitia, Caritas et Fortitudo Christiana",
        content:
          "Domine Deus noster, qui Sancto Petro Georgio Frassati cor laetum, forte et misericors dedisti ad pauperes iuvandos et ad excelsa semper aspicienda: confirma amicitiam nostram in veritate et bono.\n\nDa nobis fortitudinem christianam ad fidem sine timore testificandam, gaudium in ascendendis sanctitatis culmine et manus largas ad egenos sublevandos.\n\n℣. Sancte Petre Georgi Frassati, testis caritatis et spei.\n℟. Impetra nobis gratiam vivendi animo ad excelsa intento. Amen."
      }
    }
  },
  {
    id: "purity_inner_peace",
    module: "youth",
    canonical_name: "Oración por la Pureza del Corazón y la Paz Interior",
    latin_name: "Oratio pro Puritate Cordis et Pace",
    suggestedMoment: "evening",
    translations: {
      es: {
        title: "Oración por la Pureza del Corazón y la Paz Interior",
        subtitle: "Dominio Propio, Serenidad Digital y Alegría Sana",
        content:
          "Señor Jesús, manso y humilde de corazón, calma el ruido de mis pensamientos y apacigua mi alma ante la prisa, la comparación y la ansiedad digital.\n\nConcédeme un corazón puro, dominio propio en mis ojos y deseos, y la serenidad de quien sabe que es amado por Ti. Haz que mi descanso y mi alegría sean sanos, luminosos y fecundos.\n\n℣. Crea en mí, oh Dios, un corazón puro.\n℟. Y renueva dentro de mí un espíritu firme y sereno. Amén."
      },
      en: {
        title: "Prayer for Purity of Heart and Inner Peace",
        subtitle: "Self-Mastery, Digital Serenity & Wholesome Joy",
        content:
          "Lord Jesus, meek and humble of heart, quiet the noise of my thoughts and soothe my soul amid haste, comparison, and digital anxiety.\n\nGrant me a pure heart, self-mastery over my eyes and desires, and the serenity of one who knows he is loved by You. Keep my rest and my joy wholesome, bright, and fruitful.\n\n℣. Create in me a clean heart, O God.\n℟. And renew a steadfast, peaceful spirit within me. Amen."
      },
      pt: {
        title: "Oração pela Pureza do Coração e Paz Interior",
        subtitle: "Domínio Próprio, Serenidade Digital e Alegria Sadia",
        content:
          "Senhor Jesus, manso e humilde de coração, acalmai o ruído dos meus pensamentos e pacificai a minha alma diante da pressa, da comparação e da ansiedade digital.\n\nConcedei-me um coração puro, domínio próprio nos meus olhos e desejos, e a serenidade de quem se sabe amado por Vós. Fazei que o meu descanso e a minha alegria sejam sadios e luminosos.\n\n℣. Criai em mim, ó Deus, um coração puro.\n℟. E renovai em mim um espírito firme e sereno. Amém."
      },
      it: {
        title: "Preghiera per la Purezza del Cuore e la Pace Interiore",
        subtitle: "Dominio di Sé, Serenità Digitale e Gioia Sana",
        content:
          "Signore Gesù, mite e umile di cuore, placa il rumore dei miei pensieri e dona pace alla mia anima davanti alla fretta, al confronto e all'ansia digitale.\n\nConcedimi un cuore puro, dominio sui miei occhi e desideri, e la serenità di chi si sa amato da Te. Rendi sani e luminosi il mio riposo e la mia gioia.\n\n℣. Crea in me, o Dio, un cuore puro.\n℟. E rinnova in me uno spirito saldo e sereno. Amen."
      },
      fr: {
        title: "Prière pour la Pureté du Cœur et la Paix Intérieure",
        subtitle: "Maîtrise de Soi, Sérénité Numérique et Joie Saine",
        content:
          "Seigneur Jésus, doux et humble de cœur, apaise le bruit de mes pensées et calme mon âme face à la hâte, à la comparaison et à l'anxiété numérique.\n\nAccorde-moi un cœur pur, la maîtrise de mes yeux et de mes désirs, et la sérénité de celui qui se sait aimé de Toi. Rends mon repos et ma joie sains et lumineux.\n\n℣. Crée en moi un cœur pur, ô Dieu.\n℟. Et renouvelle en moi un esprit ferme et serein. Amen."
      },
      pl: {
        title: "Modlitwa o Czystość Serca i Pokój Wewnętrzny",
        subtitle: "Panowanie nad Sobą, Spokój Cyfrowy i Zdrowa Radość",
        content:
          "Panie Jezu, cichy i pokornego serca, wycisz zgiełk moich myśli i ukoj moją duszę wobec pośpiechu, porównań oraz cyfrowego niepokoju.\n\nUdziel mi czystego serca, panowania nad wzrokiem i pragnieniami oraz pogody ducha płynącej z pewności Twojej miłości. Spraw, by mój odpoczynek i radość były zdrowe i pełne światła.\n\n℣. Stwórz, o Boże, we mnie serce czyste.\n℟. I odnów we mnie ducha prawego i spokojnego. Amen."
      },
      de: {
        title: "Gebet um Reinheit des Herzens und Inneren Frieden",
        subtitle: "Selbstbeherrschung, Digitale Gelassenheit & Gesunde Freude",
        content:
          "Herr Jesus, sanftmütig und von Herzen demütig, stille den Lärm meiner Gedanken und beruhige meine Seele angesichts von Eile, Vergleich und digitaler Unruhe.\n\nSchenke mir ein reines Herz, Selbstbeherrschung über meine Augen und Wünsche sowie den Frieden dessen, der sich von Dir geliebt weiß.\n\n℣. Erschaffe mir, Gott, ein reines Herz.\n℟. Und gib mir neu einen festen, ruhigen Geist. Amen."
      },
      tl: {
        title: "Panalangin para sa Kalinisan ng Puso at Kapayapaan",
        subtitle: "Pagpipigil sa Sarili, Katahimikang Digital at Malusog na Galak",
        content:
          "Panginoong Hesus, maamo at mababang-loob, patahimikin Mo ang ingay ng aking mga iniisip at payapain ang aking kaluluwa sa gitna ng pagmamadali at pagkabalisa sa digital na mundo.\n\nBigyan Mo ako ng dalisay na puso, pagpipigil sa sarili sa aking paningin at hangarin, at ang kapanatagan ng taong alam niyang mahal Mo siya.\n\n℣. Likhain Mo sa akin ang isang pusong dalisay, O Diyos.\n℟. At baguhin Mo sa loob ko ang isang matatag at payapang espiritu. Amen."
      },
      ko: {
        title: "마음의 순결과 내적 평화를 청하는 기도",
        subtitle: "절제, 디지털 불안에서의 평온과 건강한 기쁨",
        content:
          "온유하고 겸손하신 주 예수님, 조급함과 비교 의식, 디지털 세상의 불안 속에서 제 생각의 소음을 잠재우시고 영혼을 고요하게 하소서.\n\n시선과 욕망을 다스리는 절제와 순결한 마음, 주님께 사랑받고 있음을 아는 평온함을 주시어 저의 쉼과 기쁨이 맑고 건강하게 하소서.\n\n℣. 하느님, 제 안에 깨끗한 마음을 창조하소서.\n℟. 제 안에 굳건하고 평온한 영을 새롭게 하소서. 아멘."
      },
      vi: {
        title: "Kinh Cầu Xin Lòng Trong Sạch và Bình An Nội Tâm",
        subtitle: "Làm Chủ Bản Thân, Bình Thản Trước Lo Âu Kỹ Thuật Số",
        content:
          "Lạy Chúa Giêsu hiền lành và khiêm nhường trong lòng, xin làm dịu đi những ồn ào trong tâm trí con và xoa dịu tâm hồn con trước sự vội vã, so sánh và lo âu nơi thế giới mạng.\n\nXin ban cho con trái tim tinh tuyền, biết làm chủ ánh nhìn và ước muốn, cùng niềm bình an của người biết mình được Chúa yêu thương.\n\n℣. Lạy Chúa, xin tạo dựng trong con một tấm lòng trong sạch.\n℟. Và đổi mới tinh thần vững vàng bình an trong con. Amen."
      },
      ml: {
        title: "ഹൃദയശുദ്ധിക്കും ആന്തരിക സമാധാനത്തിനുമുള്ള പ്രാർത്ഥന",
        subtitle: "ആത്മസംയമനം, ഡിജിറ്റൽ സമാധാനം, ആരോഗ്യകരമായ സന്തോഷം",
        content:
          "സൗമ്യനും വിനീതഹൃദയനുമായ കർത്താവായ യേശുവേ, തിരക്കിലും താരതമ്യപ്പെടുത്തലുകളിലും ഡിജിറ്റൽ ഉത്കണ്ഠകളിലും പെട്ട എന്റെ മനസ്സിന്റെ ബഹളത്തെ ശാന്തമാക്കേണമേ.\n\nകണ്ണുകളിലും ആഗ്രഹങ്ങളിലും ആത്മസംയമനവും നിർമ്മലമായ ഹൃദയവും അവിടുത്തെ സ്നേഹത്താലുള്ള സമാധാനവും എനിക്ക് നൽകേണമേ.\n\n℣. ദൈവമേ, നിർമ്മലമായ ഒരു ഹൃദയം എന്നിൽ സൃഷ്ടിക്കേണമേ.\n℟. സ്ഥിരവും ശാന്തവുമായ ഒരു ചൈതന്യം എന്നിൽ നവീകരിക്കേണമേ. ആമേൻ."
      },
      id: {
        title: "Doa untuk Kemurnian Hati dan Kedamaian Batin",
        subtitle: "Penguasaan Diri, Ketenangan Digital & Sukacita Sehat",
        content:
          "Tuhan Yesus yang lemah lembut dan rendah hati, tenangkanlah bising pikiranku dan damaikanlah jiwaku di tengah ketergesa-gesaan, perbandingan diri, dan kecemasan digital.\n\nAnugerahkanlah aku hati yang murni, penguasaan diri atas mata dan keinginanku, serta ketenangan karena tahu aku dikasihi oleh-Mu.\n\n℣. Ciptakanlah hati yang murni dalam diriku, ya Allah.\n℟. Dan perbaruilah batinku dengan roh yang teguh dan tenang. Amin."
      },
      sw: {
        title: "Sala ya Usafi wa Moyo na Amani ya Ndani",
        subtitle: "Kujitawala, Utulivu wa Kidijitali na Furaha Njema",
        content:
          "Bwana Yesu, mpole na mnyenyekevu wa moyo, tuliza kelele za mawazo yangu na utulize roho yangu katikati ya haraka na wasiwasi wa kidijitali.\n\nNijalie moyo safi, kujitawala katika macho na tamaa zangu, na amani ya kujua kuwa ninapendwa nawe.\n\n℣. Ee Mungu, uniumbie moyo safi.\n℟. Na uifanye upya roho iliyo imara na tulivu ndani yangu. Amina."
      },
      hr: {
        title: "Molitva za Čistoću Srca i Unutarnji Mir",
        subtitle: "Samokontrola, Digitalni Mir i Zdrava Radost",
        content:
          "Gospodine Isuse, blaga i ponizna srca, utišaj buku mojih misli i umiri moju dušu pred žurbom, uspoređivanjem i digitalnom tjeskobom.\n\nUdijeli mi čisto srce, vladanje nad očima i željama te vedrinu onoga tko zna da je ljubljen od Tebe. Neka moj odmor i radost budu zdravi i plodni.\n\n℣. Čisto srce stvori mi, Bože.\n℟. I duh postojan i miran obnovi u meni. Amen."
      },
      ht: {
        title: "Lapriyè pou Pite Kè ak Lapè Anndan",
        subtitle: "Metriz Tèt Ou, Trankilite Dijital ak Bon Kè Kontan",
        content:
          "Granmèt Jezi, ou menm ki dou ak kè pòv, kalme bri ki nan panse mwen yo epi apeze nanm mwen devan prese, konparezon ak enkyetid dijital la.\n\nBan mwen yon kè pwòp, metriz sou je mwen ak dezi mwen yo, ak lapè moun ki konnen ou renmen l. Fè repo mwen ak lajwa mwen sen e klere.\n\n℣. Kreye nan mwen yon kè pwòp, o Bondye.\n℟. Epi renouvle anndan mwen yon lespri fèm ak trankil. Amèn."
      },
      la: {
        title: "Oratio pro Puritate Cordis et Pace Interna",
        subtitle: "Continentia, Serenitas Digitalis et Gaudium Sanum",
        content:
          "Domine Iesu, mitis et humilis corde, seda strepitum cogitationum mearum et pacifica animam meam inter festinationem, comparationes et anxietatem digitalem.\n\nDa mihi cor mundum, continentiam in oculis et desideriis meis, ac serenitatem eius qui se a Te amari novit.\n\n℣. Cor mundum crea in me, Deus.\n℟. Et spiritum rectum et tranquillum innova in visceribus meis. Amen."
      }
    }
  }
];

export const CHILDREN_FAMILY_PRAYERS: PastoralPrayerItem[] = [
  {
    id: "jesus_jose_maria_family",
    module: "children_family",
    canonical_name: "Jesús, José y María",
    latin_name: "Iesu, Ioseph et Maria",
    suggestedMoment: "evening",
    translations: {
      es: {
        title: "Jesús, José y María (Jaculatoria de la Sagrada Familia antes de dormir)",
        subtitle: "Sagrada Familia · Oración de la Noche",
        content:
          "Jesús, José y María,\nos doy el corazón y el alma mía.\nJesús, José y María,\nasistidme en mi última agonía.\nJesús, José y María,\ndescanse en paz con Vos el alma mía.\n\nSeñor, bendice esta noche a nuestra familia, guarda nuestro hogar bajo el manto de la Virgen María y la custodia de San José.\n\n℣. Sagrada Familia de Nazaret, modelo de amor y paz.\n℟. Velad sobre nuestro sueño y guardad nuestro hogar. Amén."
      },
      en: {
        title: "Jesus, Joseph, and Mary (Holy Family Bedtime Aspiration)",
        subtitle: "Holy Family · Nighttime Prayer",
        content:
          "Jesus, Joseph, and Mary,\nI give you my heart and my soul.\nJesus, Joseph, and Mary,\nassist me in my last agony.\nJesus, Joseph, and Mary,\nmay I breathe forth my soul in peace with you.\n\nLord, bless our family tonight and keep our home beneath the mantle of the Virgin Mary and the protection of St. Joseph.\n\n℣. Holy Family of Nazareth, model of love and peace.\n℟. Watch over our sleep and guard our home. Amen."
      },
      pt: {
        title: "Jesus, José e Maria (Jaculatória da Sagrada Família antes de dormir)",
        subtitle: "Sagrada Família · Oração da Noite",
        content:
          "Jesus, José e Maria,\neu vos dou o meu coração e a minha alma.\nJesus, José e Maria,\nassisti-me na minha última agonia.\nJesus, José e Maria,\ndescanse em paz convosco a minha alma.\n\nSenhor, abençoai esta noite a nossa família e guardai o nosso lar sob o manto de Maria e a guarda de São José.\n\n℣. Sagrada Família de Nazaré, modelo de amor e paz.\n℟. Velai pelo nosso sono e guardai a nossa casa. Amém."
      },
      it: {
        title: "Gesù, Giuseppe e Maria (Giaculatoria della Santa Famiglia prima di dormire)",
        subtitle: "Santa Famiglia · Preghiera della Notte",
        content:
          "Gesù, Giuseppe e Maria,\nvi dono il cuore e l'anima mia.\nGesù, Giuseppe e Maria,\nassistetemi nell'ultima mia agonia.\nGesù, Giuseppe e Maria,\nspiri in pace con voi l'anima mia.\n\nSignore, benedici stanotte la nostra famiglia e custodisci la nostra casa sotto il manto di Maria e la protezione di San Giuseppe.\n\n℣. Santa Famiglia di Nazareth, modello d'amore e di pace.\n℟. Vegliate sul nostro riposo e custodite la nostra casa. Amen."
      },
      fr: {
        title: "Jésus, Joseph et Marie (Oraison jaculatoire avant le sommeil)",
        subtitle: "Sainte Famille · Prière du Soir",
        content:
          "Jésus, Joseph et Marie,\nje vous donne mon cœur et mon âme.\nJésus, Joseph et Marie,\nassistez-moi dans ma dernière agonie.\nJésus, Joseph et Marie,\nque mon âme repose en paix avec vous.\n\nSeigneur, bénis notre famille cette nuit et garde notre foyer sous le manteau de la Vierge Marie et la garde de Saint Joseph.\n\n℣. Sainte Famille de Nazareth, modèle d'amour et de paix.\n℟. Veillez sur notre sommeil et gardez notre maison. Amen."
      },
      pl: {
        title: "Jezu, Józefie i Maryjo (Akt strzelisty Świętej Rodziny przed snem)",
        subtitle: "Święta Rodzina · Modlitwa Wieczorna",
        content:
          "Jezu, Józefie i Maryjo,\nofiaruję Wam serce i duszę moją.\nJezu, Józefie i Maryjo,\nwspomagajcie mnie w ostatniej godzinie.\nJezu, Józefie i Maryjo,\nniech z Wami w pokoju odpoczywa dusza moja.\n\nPanie, pobłogosław tej nocy naszą rodzinę i strzeż naszego domu pod opieką Maryi i świętego Józefa.\n\n℣. Święta Rodzino z Nazaretu, wzorze miłości i pokoju.\n℟. Czuwaj nad naszym snem i strzeż naszego domu. Amen."
      },
      de: {
        title: "Jesus, Josef und Maria (Stoßgebet der Heiligen Familie zur Nacht)",
        subtitle: "Heilige Familie · Abendgebet",
        content:
          "Jesus, Josef und Maria,\nEuch schenk ich mein Herz und meine Seele.\nJesus, Josef und Maria,\nsteht mir bei in meiner letzten Stunde.\nJesus, Josef und Maria,\nmit Euch möge meine Seele in Frieden ruhen.\n\nHerr, segne heute Nacht unsere Familie und behüte unser Heim unter dem Schutz Mariens und des heiligen Josef.\n\n℣. Heilige Familie von Nazaret, Vorbild der Liebe und des Friedens.\n℟. Wacht über unseren Schlaf und behütet unser Haus. Amen."
      },
      tl: {
        title: "Hesus, Jose at Maria (Maikling Panalangin ng Banal na Pamilya sa Gabi)",
        subtitle: "Banal na Pamilya · Bago Matulog",
        content:
          "Hesus, Jose at Maria,\niniaalay ko sa inyo ang aking puso at kaluluwa.\nHesus, Jose at Maria,\ntulungan ninyo ako sa aking huling sandali.\nHesus, Jose at Maria,\nmahimlay nawa sa kapayapaan ang aking kaluluwa kasama ninyo.\n\nPanginoon, pagpalain Mo ang aming pamilya ngayong gabi at ingatan ang aming tahanan.\n\n℣. Banal na Pamilya ng Nazaret, huwaran ng pag-ibig at kapayapaan.\n℟. Bantayan ninyo ang aming pagtulog at ingatan ang aming tahanan. Amen."
      },
      ko: {
        title: "예수, 마리아, 요셉 (잠들기 전 성가정 화살기도)",
        subtitle: "성가정 · 밤 기도",
        content:
          "예수, 마리아, 요셉이여,\n제 마음과 영혼을 당신께 바치나이다.\n예수, 마리아, 요셉이여,\n제 임종 때에 저를 도와주소서.\n예수, 마리아, 요셉이여,\n제 영혼이 당신과 함께 평안히 쉬게 하소서.\n\n주님, 오늘 밤 저희 가정을 축복하시고 성모 마리아와 성 요셉의 보호 아래 지켜 주소서.\n\n℣. 사랑과 평화의 모범이신 나자렛의 성가정이여,\n℟. 저희의 잠을 보살피시고 가정을 지켜 주소서. 아멘."
      },
      vi: {
        title: "Giêsu, Giuse, Maria (Lời Nguyện Tắt Thánh Gia Trước Khi Ngủ)",
        subtitle: "Thánh Gia Thất · Kinh Tối Gia Đình",
        content:
          "Lạy Chúa Giêsu, Đức Mẹ Maria và Thánh Cả Giuse,\ncon xin dâng trái tim và linh hồn con cho Ba Đấng.\nLạy Chúa Giêsu, Đức Mẹ Maria và Thánh Cả Giuse,\nxin nâng đỡ con trong giờ lâm tử.\nLạy Chúa Giêsu, Đức Mẹ Maria và Thánh Cả Giuse,\nxin cho linh hồn con được bình an trong tay Ba Đấng.\n\nLạy Chúa, xin chúc lành cho gia đình chúng con đêm nay.\n\n℣. Lạy Thánh Gia Thất Nadarét, gương mẫu yêu thương và bình an.\n℟. Xin gìn giữ giấc ngủ và che chở gia đình chúng con. Amen."
      },
      ml: {
        title: "ഈശോ, മറിയം, യൗസേപ്പേ (ഉറങ്ങുന്നതിന് മുമ്പുള്ള തിരുക്കുടുംബ പ്രാർത്ഥന)",
        subtitle: "തിരുക്കുടുംബം · രാത്രി പ്രാർത്ഥന",
        content:
          "ഈശോ, മറിയം, യൗസേപ്പേ,\nഎന്റെ ഹൃദയവും ആത്മാവും ഞാൻ അങ്ങേയ്ക്ക് സമർപ്പിക്കുന്നു.\nഈശോ, മറിയം, യൗസേപ്പേ,\nഎന്റെ അന്ത്യസമയത്ത് എന്നെ സഹായിക്കേണമേ.\nഈശോ, മറിയം, യൗസേപ്പേ,\nനിങ്ങളോടുകൂടെ എന്റെ ആത്മാവ് സമാധാനത്തിൽ വിശ്രമിക്കട്ടെ.\n\nകർത്താവേ, ഈ രാത്രിയിൽ ഞങ്ങളുടെ കുടുംബത്തെ അനുഗ്രഹിക്കേണമേ.\n\n℣. സ്നേഹത്തിന്റെയും സമാധാനത്തിന്റെയും മാതൃകയായ നസ്രത്തിലെ തിരുക്കുടുംബമേ,\n℟. ഞങ്ങളുടെ ഉറക്കത്തെ കാത്തുസൂക്ഷിക്കുകയും ഭവനത്തെ സംരക്ഷിക്കുകയും ചെയ്യേണമേ. ആമേൻ."
      },
      id: {
        title: "Yesus, Yusuf, dan Maria (Doa Singkat Keluarga Kudus Sebelum Tidur)",
        subtitle: "Keluarga Kudus · Doa Malam",
        content:
          "Yesus, Yusuf, dan Maria,\nkuserahkan hati dan jiwaku kepada-Mu.\nYesus, Yusuf, dan Maria,\ndampingilah aku pada saat ajalku.\nYesus, Yusuf, dan Maria,\nsemoga jiwaku beristirahat dalam damai bersama-Mu.\n\nTuhan, berkatilah keluarga kami malam ini dan jagalah rumah kami.\n\n℣. Keluarga Kudus Nazaret, teladan kasih dan damai.\n℟. Jagalah tidur kami dan lindungilah rumah kami. Amin."
      },
      sw: {
        title: "Yesu, Yosefu na Maria (Sala Fupi ya Familia Takatifu Kabla ya Kulala)",
        subtitle: "Familia Takatifu · Sala ya Usiku",
        content:
          "Yesu, Yosefu na Maria,\nnawatolea moyo wangu na roho yangu.\nYesu, Yosefu na Maria,\nnisaidieni katika saa yangu ya mwisho.\nYesu, Yosefu na Maria,\nroho yangu ipumzike kwa amani pamoja nanyi.\n\nBwana, ibariki familia yetu usiku huu na ulinde nyumba yetu.\n\n℣. Familia Takatifu ya Nazareti, kielelezo cha upendo na amani.\n℟. Lindeni usingizi wetu na mhifadhi nyumba yetu. Amina."
      },
      hr: {
        title: "Isuse, Josipe i Marijo (Strelovita molitva Svete Obitelji prije spavanja)",
        subtitle: "Sveta Obitelj · Večernja Molitva",
        content:
          "Isuse, Josipe i Marijo,\ndajem vam srce i dušu svoju.\nIsuse, Josipe i Marijo,\npomozite mi u zadnjem času mom.\nIsuse, Josipe i Marijo,\nu miru s vama nek otpočine duša moja.\n\nGospodine, blagoslovi noćas našu obitelj i čuvaj naš dom pod zaštitom Marije i svetog Josipa.\n\n℣. Sveta Obitelji iz Nazareta, uzore ljubavi i mira.\n℟. Bdijte nad našim snom i čuvajte naš dom. Amen."
      },
      ht: {
        title: "Jezi, Jozèf ak Mari (Ti Lapriyè Sent Fanmi an Anvan Dòmi)",
        subtitle: "Sent Fanmi · Lapriyè Aswè",
        content:
          "Jezi, Jozèf ak Mari,\nmwen ba nou kè mwen ak nanm mwen.\nJezi, Jozèf ak Mari,\nede mwen nan dènye moman mwen.\nJezi, Jozèf ak Mari,\nse pou nanm mwen repoze nan lapè avèk nou.\n\nGranmèt, beni fanmi nou aswè a epi pwoteje kay nou.\n\n℣. Sent Fanmi Nazarèt la, modèl lanmou ak lapè.\n℟. Veye sou dòmi nou epi pwoteje kay nou. Amèn."
      },
      la: {
        title: "Iesu, Ioseph et Maria (Iaculatoria Sacrae Familiae ante somnum)",
        subtitle: "Sacra Familia · Oratio Vespertina",
        content:
          "Iesu, Ioseph et Maria,\nvobis cor et animam meam dono.\nIesu, Ioseph et Maria,\nin extrema agonia mihi adstate.\nIesu, Ioseph et Maria,\nin pace vobiscum anima mea quiescat.\n\nDomine, benedic hac nocte familiam nostram et custodi domum nostram sub protectione Virginis Mariae et Sancti Ioseph.\n\n℣. Sacra Familia Nazarethana, exemplar amoris et pacis.\n℟. Vigila super somnum nostrum et custodi domum nostram. Amen."
      }
    }
  },
  {
    id: "children_morning_awakening",
    module: "children_family",
    canonical_name: "Oración de los Niños al Despertar",
    latin_name: "Oratio Puerorum Matutina",
    suggestedMoment: "morning",
    translations: {
      es: {
        title: "Oración de los Niños al Despertar («Buenos días, Señor Jesús»)",
        subtitle: "Ofrecimiento Infantil de la Mañana",
        content:
          "Buenos días, Señor Jesús,\ngracias te doy por este nuevo sol y por mi familia.\nTe ofrezco mis juegos, mis estudios, mi alegría y mi obediencia de hoy.\n\nAyúdame a ser amable, decir siempre la verdad y compartir con los demás, tomado de la mano de mi Ángel de la Guarda y de Mamá María.\n\n℣. Señor Jesús, amigo de los niños.\n℟. Camina conmigo durante todo este día. Amén."
      },
      en: {
        title: "Children's Morning Prayer upon Waking («Good Morning, Lord Jesus»)",
        subtitle: "Children's Morning Offering",
        content:
          "Good morning, Lord Jesus,\nthank You for this bright new day and for my family.\nI offer You my play, my schoolwork, my joy, and my kindness today.\n\nHelp me to be gentle, always tell the truth, and share with others, holding the hand of my Guardian Angel and Mother Mary.\n\n℣. Lord Jesus, friend of little children.\n℟. Walk beside me all through this day. Amen."
      },
      pt: {
        title: "Oração das Crianças ao Acordar («Bom dia, Senhor Jesus»)",
        subtitle: "Oferecimento Infantil da Manhã",
        content:
          "Bom dia, Senhor Jesus,\nobrigado por este novo dia e pela minha família.\nOfereço-Vos as minhas brincadeiras, os meus estudos, a minha alegria e obediência de hoje.\n\nAjudai-me a ser gentil, dizer sempre a verdade e partilhar com os outros, de mãos dadas com o meu Anjo da Guarda e com Mamãe Maria.\n\n℣. Senhor Jesus, amigo das crianças.\n℟. Caminhai comigo durante todo este dia. Amém."
      },
      it: {
        title: "Preghiera dei Bambini al Risveglio («Buongiorno, Signore Gesù»)",
        subtitle: "Offerta del Mattino per i Bambini",
        content:
          "Buongiorno, Signore Gesù,\nti ringrazio per questo nuovo giorno e per la mia famiglia.\nTi offro i miei giochi, lo studio, la mia gioia e la mia bontà di oggi.\n\nAiutami a essere gentile, a dire sempre la verità e a condividere con gli altri, per mano con il mio Angelo Custode e Mamma Maria.\n\n℣. Signore Gesù, amico dei bambini.\n℟. Cammina con me per tutto questo giorno. Amen."
      },
      fr: {
        title: "Prière des Enfants au Réveil (« Bonjour, Seigneur Jésus »)",
        subtitle: "Offrande du Matin des Enfants",
        content:
          "Bonjour, Seigneur Jésus,\nmerci pour ce nouveau soleil et pour ma famille.\nJe t'offre aujourd'hui mes jeux, mon travail d'école, ma joie et mon obéissance.\n\nAide-moi à être gentil, à toujours dire la vérité et à partager avec les autres, la main dans celle de mon Ange Gardien et de Maman Marie.\n\n℣. Seigneur Jésus, ami des enfants.\n℟. Marche avec moi tout au long de cette journée. Amen."
      },
      pl: {
        title: "Poranna Modlitwa Dzieci po Przebudzeniu («Dzień dobry, Panie Jezu»)",
        subtitle: "Dziecięce Ofiarowanie Poranka",
        content:
          "Dzień dobry, Panie Jezu,\ndziękuję Ci za to nowe słońce i za moją rodzinę.\nOfiaruję Ci dzisiaj moje zabawy, naukę, radość i posłuszeństwo.\n\nPomóż mi być dobrym, zawsze mówić prawdę i dzielić się z innymi, idąc za rękę z moim Aniołem Stróżem i Matką Maryją.\n\n℣. Panie Jezu, przyjacielu dzieci.\n℟. Idź ze mną przez cały dzisiejszy dzień. Amen."
      },
      de: {
        title: "Morgengebet der Kinder beim Aufwachen («Guten Morgen, Herr Jesus»)",
        subtitle: "Morgenopfer für Kinder",
        content:
          "Guten Morgen, Herr Jesus,\nich danke Dir für diesen neuen Tag und für meine Familie.\nIch schenke Dir heute mein Spielen, mein Lernen, meine Freude und meinen Gehorsam.\n\nHilf mir, freundlich zu sein, immer die Wahrheit zu sagen und mit anderen zu teilen, an der Hand meines Schutzengels und der Mutter Maria.\n\n℣. Herr Jesus, Freund der Kinder.\n℟. Geh mit mir durch diesen ganzen Tag. Amen."
      },
      tl: {
        title: "Panalangin ng mga Bata sa Paggising («Magandang Umaga, Panginoong Hesus»)",
        subtitle: "Pag-aalay ng mga Bata sa Umaga",
        content:
          "Magandang umaga, Panginoong Hesus,\nsalamat po sa bagong araw na ito at sa aking pamilya.\nIniaalay ko po sa Iyo ang aking paglalaro, pag-aaral, kasiyahan at pagsunod ngayong araw.\n\nTulungan Mo akong maging mabait, laging magsabi ng totoo at magbahagi sa iba, kasama ang aking Anghel na Tagatanod at si Inang Maria.\n\n℣. Panginoong Hesus, kaibigan ng mga bata.\n℟. Samahan Mo ako sa buong araw na ito. Amen."
      },
      ko: {
        title: "일어나며 바치는 어린이 아침 기도 («예수님, 좋은 아침이에요»)",
        subtitle: "어린이 아침 봉헌 기도",
        content:
          "예수님, 좋은 아침이에요.\n새 아침의 햇살과 사랑하는 가족을 주셔서 감사합니다.\n오늘 저의 놀이와 공부와 기쁨과 순종을 예수님께 바칩니다.\n\n수호천사와 성모 마리아의 손을 잡고, 언제나 진실을 말하며 친구들과 나누는 착한 어린이가 되게 도와주세요.\n\n℣. 어린이들의 친구이신 주 예수님,\n℟. 오늘 하루 온종일 저와 함께 걸어 주세요. 아멘."
      },
      vi: {
        title: "Kinh Thức Dậy Dành Cho Thiếu Nhi («Chào Buổi Sáng Chúa Giêsu»)",
        subtitle: "Lời Dâng Ngày Mới Của Trẻ Em",
        content:
          "Chào buổi sáng Chúa Giêsu,\ncon cảm ơn Chúa vì ánh nắng mới và gia đình yêu thương của con.\nCon xin dâng lên Chúa giờ vui chơi, việc học, niềm vui và lòng vâng lời hôm nay.\n\nXin giúp con luôn hiền hòa, nói thật và biết sẻ chia, tay nắm tay cùng Thiên Thần Bản Mệnh và Mẹ Maria.\n\n℣. Lạy Chúa Giêsu, bạn hiền của trẻ nhỏ.\n℟. Xin đồng hành cùng con suốt ngày hôm nay. Amen."
      },
      ml: {
        title: "കുട്ടികളുടെ പ്രഭാത പ്രാർത്ഥന («സുപ്രഭാതം, കർത്താവായ യേശുവേ»)",
        subtitle: "കുട്ടികളുടെ പ്രഭാത സമർപ്പണം",
        content:
          "സുപ്രഭാതം, കർത്താവായ യേശുവേ,\nഈ പുതിയ പ്രഭാതത്തിനും എന്റെ കുടുംബത്തിനും നന്ദി പറയുന്നു.\nഇന്നത്തെ എന്റെ കളികളും പഠനവും സന്തോഷവും അനുസരണവും അങ്ങേയ്ക്ക് സമർപ്പിക്കുന്നു.\n\nഎന്റെ കാവൽ മാലാഖയുടെയും മാതാവായ മറിയത്തിന്റെയും കൈപിടിച്ച് എപ്പോഴും സത്യം പറയാനും സ്നേഹത്തോടെ പങ്കുവെക്കാനും എന്നെ സഹായിക്കേണമേ.\n\n℣. കുഞ്ഞുങ്ങളുടെ സ്നേഹിതനായ കർത്താവായ യേശുവേ,\n℟. ഈ ദിവസം മുഴുവൻ എന്നോടൊപ്പം നടക്കേണമേ. ആമേൻ."
      },
      id: {
        title: "Doa Anak-Anak Saat Bangun Pagi («Selamat Pagi, Tuhan Yesus»)",
        subtitle: "Persembahan Pagi Anak",
        content:
          "Selamat pagi, Tuhan Yesus,\nterima kasih atas hari baru yang cerah ini dan atas keluargaku.\nKupersembahkan kepada-Mu permainanku, belajarku, sukacitaku, dan ketaatanku hari ini.\n\nBantulah aku bersikap ramah, selalu berkata jujur, dan berbagi dengan sesama bersama Malaikat Pelindungku dan Bunda Maria.\n\n℣. Tuhan Yesus, sahabat anak-anak.\n℟. Berjalanlah bersamaku sepanjang hari ini. Amin."
      },
      sw: {
        title: "Sala ya Watoto Wanapoamka («Habari za Asubuhi, Bwana Yesu»)",
        subtitle: "Sadaka ya Asubuhi ya Watoto",
        content:
          "Habari za asubuhi, Bwana Yesu,\nnakushukuru kwa siku hii mpya na kwa familia yangu.\nNakutolea michezo yangu, masomo yangu, furaha yangu na utii wangu leo.\n\nNisaidie kuwa mpole, kusema kweli daima na kushirikiana na wengine, nikishikwa mkono na Malaika Mlinzi wangu na Mama Maria.\n\n℣. Bwana Yesu, rafiki wa watoto.\n℟. Tembea nami siku hii yote. Amina."
      },
      hr: {
        title: "Dječja Jutarnja Molitva pri Buđenju («Dobro jutro, Gospodine Isuse»)",
        subtitle: "Dječje Jutarnje Prikazanje",
        content:
          "Dobro jutro, Gospodine Isuse,\nhvala Ti za ovaj novi dan i za moju obitelj.\nPrikazujem Ti danas svoju igru, učenje, radost i poslušnost.\n\nPomozi mi biti dobar, uvijek govoriti istinu i dijeliti s drugima, držeći se za ruku svog Anđela Čuvara i Majke Marije.\n\n℣. Gospodine Isuse, prijatelju djece.\n℟. Hodaj sa mnom kroz cijeli ovaj dan. Amen."
      },
      ht: {
        title: "Lapriyè Timoun yo Lè yo Reveye («Bonjou, Granmèt Jezi»)",
        subtitle: "Ofrann Maten pou Timoun yo",
        content:
          "Bonjou, Granmèt Jezi,\nmèsi pou bèl nouvo jou sa a ak pou fanmi mwen.\nMwen ofri w jwèt mwen yo, etid mwen, lajwa mwen ak obeyisans mwen jodia.\n\nEde mwen pou m janti, toujou di laverite epi pataje ak lòt yo, men nan men ak Zanj Gadyen mwen ak Manman Mari.\n\n℣. Granmèt Jezi, zanmi timoun yo.\n℟. Mache avèk mwen pandan tout jounen sa a. Amèn."
      },
      la: {
        title: "Oratio Puerorum Matutina («Bonum mane, Domine Iesu»)",
        subtitle: "Oblatio Matutina Puerorum",
        content:
          "Bonum mane, Domine Iesu,\ngratias Tibi ago pro hoc novo die et pro familia mea.\nOffero Tibi ludos meos, studia, gaudium et oboedientiam hodiernam.\n\nAdiuva me ut sim benignus, semper veritatem dicam et cum aliis partiar, manu tenta ab Angelo Custode meo et Matre Maria.\n\n℣. Domine Iesu, amice parvulorum.\n℟. Ambula mecum per totum hunc diem. Amen."
      }
    }
  },
  {
    id: "family_meal_blessing",
    module: "children_family",
    canonical_name: "Bendición de los Alimentos en Familia",
    latin_name: "Benedictio Mensae",
    suggestedMoment: "anytime",
    translations: {
      es: {
        title: "Bendición de los Alimentos en Familia",
        subtitle: "Acción de Gracias en la Mesa",
        content:
          "℣. Bendice, Señor, a nosotros y a estos alimentos que de tu generosidad vamos a recibir, por Cristo nuestro Señor.\n℟. Amén.\n\nGracias, Padre bueno, por el pan de cada día, por las manos que lo prepararon y por el amor que nos reúne en esta mesa. Acuérdate de las familias que hoy pasan necesidad y enséñanos a compartir con alegría. Amén."
      },
      en: {
        title: "Family Blessing Before Meals",
        subtitle: "Thanksgiving at the Table",
        content:
          "℣. Bless us, O Lord, and these Thy gifts, which we are about to receive from Thy bounty, through Christ our Lord.\n℟. Amen.\n\nThank You, loving Father, for our daily bread, for the hands that prepared it, and for the love that gathers us at this table. Remember families in need today and teach us to share joyfully. Amen."
      },
      pt: {
        title: "Bênção dos Alimentos em Família",
        subtitle: "Ação de Graças à Mesa",
        content:
          "℣. Abençoai, Senhor, a nós e a estes alimentos que da Vossa generosidade vamos receber, por Cristo nosso Senhor.\n℟. Amém.\n\nObrigado, Pai bondoso, pelo pão de cada dia, pelas mãos que o prepararam e pelo amor que nos reúne nesta mesa. Lembrai-Vos das famílias necessitadas e ensinai-nos a partilhar com alegria. Amém."
      },
      it: {
        title: "Benedizione dei Cibi in Famiglia",
        subtitle: "Ringraziamento a Tavola",
        content:
          "℣. Benedici, Signore, noi e questi doni che dalla Tua provvidenza stiamo per ricevere, per Cristo nostro Signore.\n℟. Amen.\n\nGrazie, Padre buono, per il pane quotidiano, per le mani che lo hanno preparato e per l'amore che ci riunisce a questa mensa. Ricordati di chi oggi è nel bisogno e insegnaci a condividere con gioia. Amen."
      },
      fr: {
        title: "Bénédiction des Repas en Famille (Bénédicité)",
        subtitle: "Action de Grâce à Table",
        content:
          "℣. Bénis-nous, Seigneur, et bénis ces aliments que nous allons recevoir de Ta bonté, par le Christ notre Seigneur.\n℟. Amen.\n\nMerci, Père très bon, pour le pain de chaque jour, pour les mains qui l'ont préparé et pour l'amour qui nous rassemble autour de cette table. Souviens-Toi des familles dans le besoin et apprends-nous à partager avec joie. Amen."
      },
      pl: {
        title: "Rodzinne Błogosławieństwo Posiłku",
        subtitle: "Dziękczynienie przy Stole",
        content:
          "℣. Pobłogosław, Panie, nas i te dary, które z Twej szczodrobliwości spożywać będziemy, przez Chrystusa, Pana naszego.\n℟. Amen.\n\nDziękujemy Ci, dobry Ojcze, za chleb powszedni, za ręce, które go przygotowały, i za miłość łączącą nas przy tym stole. Pamiętaj o potrzebujących rodzinach i naucz nas dzielić się z radością. Amen."
      },
      de: {
        title: "Tischgebet der Familie",
        subtitle: "Dank am Familientisch",
        content:
          "℣. Segne, o Herr, uns und diese Gaben, die wir von Deiner Güte empfangen werden, durch Christus, unseren Herrn.\n℟. Amen.\n\nDanke, gütiger Vater, für das tägliche Brot, für die Hände, die es bereitet haben, und für die Liebe, die uns an diesem Tisch vereint. Gedenke der notleidenden Familien und lehre uns, froh zu teilen. Amen."
      },
      tl: {
        title: "Pagbabasbas ng Pagkain ng Pamilya",
        subtitle: "Pasasalamat sa Hapag-kainan",
        content:
          "℣. Pagpalain Mo kami, Panginoon, at ang pagkaing ito na aming tatanggapin mula sa Iyong kabutihan, sa pamamagitan ni Kristo na aming Panginoon.\n℟. Amen.\n\nSalamat po, mabuting Ama, sa aming pang-araw-araw na tinapay, sa mga kamay na naghanda nito, at sa pag-ibig na nagbubuklod sa amin sa hapag na ito. Amen."
      },
      ko: {
        title: "가족 식사 전 축복 기도",
        subtitle: "식탁에서의 감사 기도",
        content:
          "℣. 주님, 은혜로이 저희에게 내려 주신 이 음식과 저희에게 강복하소서. 우리 주 그리스도를 통하여 비나이다.\n℟. 아멘.\n\n좋으신 아버지, 오늘의 일용할 양식과 음식을 정성껏 마련한 손길, 이 식탁에 모인 가족의 사랑에 감사드리며, 굶주린 이웃과 기꺼이 나누는 마음을 주소서. 아멘."
      },
      vi: {
        title: "Kinh Làm Phép Bữa Ăn Trong Gia Đình",
        subtitle: "Tạ Ơn Chúa Nơi Bàn Ăn",
        content:
          "℣. Lạy Chúa, xin chúc lành cho chúng con và những thực phẩm chúng con sắp dùng đây, nhờ Đức Kitô Chúa chúng con.\n℟. Amen.\n\nCảm tạ Cha nhân lành vì lương thực hằng ngày, vì đôi tay đã chuẩn bị và tình yêu quy tụ gia đình chúng con quanh bàn ăn này. Xin nhớ đến những gia đình túng thiếu hôm nay. Amen."
      },
      ml: {
        title: "കുടുംബ ഭക്ഷണത്തിന് മുമ്പുള്ള ആശീർവാദ പ്രാർത്ഥന",
        subtitle: "ഭക്ഷണമേശയിലെ കൃതജ്ഞത",
        content:
          "℣. കർത്താവേ, ഞങ്ങളെയും അങ്ങയുടെ ദാനമായി ഞങ്ങൾ സ്വീകരിക്കാൻ പോകുന്ന ഈ ഭക്ഷണത്തെയും ഞങ്ങളുടെ കർത്താവായ ക്രിസ്തു വഴി ആശീർവദിക്കേണമേ.\n℟. ആമേൻ.\n\nനല്ലവനായ പിതാവേ, ഇന്നത്തെ അപ്പത്തിനും ഇതു തയ്യാറാക്കിയ കൈകൾക്കും ഈ മേശയ്ക്ക് ചുറ്റും ഞങ്ങളെ ഒന്നിപ്പിക്കുന്ന സ്നേഹത്തിനും നന്ദി പറയുന്നു. ആമേൻ."
      },
      id: {
        title: "Doa Berkat Makanan Keluarga",
        subtitle: "Syukur di Meja Makan",
        content:
          "℣. Ya Tuhan, berkatilah kami dan makanan yang akan kami terima dari kemurahan-Mu ini, demi Kristus, Tuhan kami.\n℟. Amin.\n\nTerima kasih, Bapa yang baik, atas rezeki hari ini, atas tangan yang menyiapkannya, dan atas kasih yang mempersatukan kami di meja ini. Ingatlah keluarga yang berkekurangan dan ajarilah kami berbagi dengan sukacita. Amin."
      },
      sw: {
        title: "Baraka ya Chakula cha Familia",
        subtitle: "Shukrani Mezani",
        content:
          "℣. Utubariki, ee Bwana, sisi na chakula hiki tutakachopokea kwa ukarimu wako, kwa njia ya Kristo Bwana wetu.\n℟. Amina.\n\nAsante, Baba mwema, kwa mkate wetu wa kila siku, kwa mikono iliyouandaa na kwa upendo unaotukusanya mezani hapa. Kumbuka familia zenye uhitaji leo. Amina."
      },
      hr: {
        title: "Obiteljski Blagoslov Jela",
        subtitle: "Zahvala za Obiteljskim Stolom",
        content:
          "℣. Blagoslovi, Gospodine, nas i ove darove koje ćemo po Tvojoj dobroti blagovati, po Kristu Gospodinu našem.\n℟. Amen.\n\nHvala Ti, dobri Oče, za kruh svagdašnji, za ruke koje su ga pripremile i za ljubav koja nas okuplja za ovim stolom. Sjeti se potrebitih obitelji i nauči nas radosno dijeliti. Amen."
      },
      ht: {
        title: "Benediksyon Manje an Fanmi",
        subtitle: "Remèsiman sou Tab la",
        content:
          "℣. Beni nou, Granmèt, ak manje sa yo nou pral resevwa nan bonte ou la, pa Jezikri Granmèt nou an.\n℟. Amèn.\n\nMèsi, bon Papa, pou pen chak jou a, pou men ki prepare l yo ak pou lanmou ki rasanble nou sou tab sa a. Sonje fanmi ki nan bezwen yo jodia epi aprann nou pataje ak kè kontan. Amèn."
      },
      la: {
        title: "Benedictio Mensae in Familia",
        subtitle: "Gratiarum Actio ad Mensam",
        content:
          "℣. Benedic, Domine, nos et haec Tua dona, quae de Tua largitate sumus sumpturi, per Christum Dominum nostrum.\n℟. Amen.\n\nGratias Tibi agimus, Pater bone, pro pane cotidiano, pro manibus quae eum paraverunt et pro caritate quae nos ad hanc mensam congregat. Memento egenorum et doce nos cum gaudio partiri. Amen."
      }
    }
  },
  {
    id: "first_communion_jesus_visit",
    module: "children_family",
    canonical_name: "Oración de Preparación para la Primera Comunión",
    latin_name: "Praeparatio ad Primam Communionem",
    suggestedMoment: "anytime",
    translations: {
      es: {
        title: "Oración de Preparación para la Primera Comunión / Visita a Jesús",
        subtitle: "Encuentro Eucarístico Infantil y Familiar",
        content:
          "Señor Jesús, creo con todo mi corazón que estás vivo y presente en el Sagrario y en la Santa Hostia, esperándome con amor.\n\nPrepara mi corazón para recibirte con pureza, humildad y alegría. Quédate conmigo, con mis padres y hermanos, y enséñame a amarte cada día más en la Santa Misa.\n\n℣. Oh Jesús, Pan de Vida y amigo fiel.\n℟. Ven a mi corazón y hazlo semejante al tuyo. Amén."
      },
      en: {
        title: "Prayer of Preparation for First Communion / Visit to Jesus",
        subtitle: "Children's & Family Eucharistic Encounter",
        content:
          "Lord Jesus, I believe with all my heart that You are alive and truly present in the Tabernacle and in the Sacred Host, waiting for me with love.\n\nPrepare my heart to receive You with purity, humility, and joy. Stay with me, my parents, and my family, and teach me to love You more each day at Holy Mass.\n\n℣. O Jesus, Bread of Life and faithful friend.\n℟. Come into my heart and make it like Yours. Amen."
      },
      pt: {
        title: "Oração de Preparação para a Primeira Comunhão / Visita a Jesus",
        subtitle: "Encontro Eucarístico Infantil e Familiar",
        content:
          "Senhor Jesus, creio com todo o meu coração que estais vivo e presente no Sacrário e na Hóstia Santa, esperando por mim com amor.\n\nPreparai o meu coração para Vos receber com pureza, humildade e alegria. Ficai comigo, com os meus pais e irmãos, e ensinai-me a amar-Vos cada dia mais na Santa Missa.\n\n℣. Ó Jesus, Pão da Vida e amigo fiel.\n℟. Vinde ao meu coração e tornai-o semelhante ao Vosso. Amém."
      },
      it: {
        title: "Preghiera di Preparazione alla Prima Comunione / Visita a Gesù",
        subtitle: "Incontro Eucaristico dei Bambini e della Famiglia",
        content:
          "Signore Gesù, credo con tutto il cuore che sei vivo e presente nel Tabernacolo e nell'Ostia Santa, e mi aspetti con amore.\n\nPrepara il mio cuore a riceverti con purezza, umiltà e gioia. Resta con me, con i miei genitori e fratelli, e insegnami ad amarti ogni giorno di più nella Santa Messa.\n\n℣. O Gesù, Pane di Vita e amico fedele.\n℟. Vieni nel mio cuore e rendilo simile al Tuo. Amen."
      },
      fr: {
        title: "Prière de Préparation à la Première Communion / Visite à Jésus",
        subtitle: "Rencontre Eucharistique des Enfants et de la Famille",
        content:
          "Seigneur Jésus, je crois de tout mon cœur que Tu es vivant et présent dans le Tabernacle et dans la Sainte Hostie, m'attendant avec amour.\n\nPrépare mon cœur à Te recevoir avec pureté, humilité et joie. Reste avec moi, mes parents et ma famille, et apprends-moi à T'aimer chaque jour davantage à la Sainte Messe.\n\n℣. Ô Jésus, Pain de Vie et ami fidèle.\n℟. Viens dans mon cœur et rends-le semblable au Tien. Amen."
      },
      pl: {
        title: "Modlitwa Przygotowania do Pierwszej Komunii / Nawiedzenie Jezusa",
        subtitle: "Dziecięce i Rodzinne Spotkanie Eucharystyczne",
        content:
          "Panie Jezu, wierzę z całego serca, że jesteś żywy i obecny w Tabernakulum oraz w Najświętszej Hostii, czekając na mnie z miłością.\n\nPrzygotuj moje serce na przyjęcie Ciebie w czystości, pokorze i radości. Zostań ze mną, moimi rodzicami i rodziną, i ucz mnie kochać Cię coraz bardziej na Mszy Świętej.\n\n℣. O Jezu, Chlebie Życia i wierny przyjacielu.\n℟. Przyjdź do mego serca i uczyń je podobnym do Twego. Amen."
      },
      de: {
        title: "Gebet zur Vorbereitung auf die Erstkommunion / Besuch bei Jesus",
        subtitle: "Eucharistische Begegnung für Kinder und Familie",
        content:
          "Herr Jesus, ich glaube von ganzem Herzen, dass Du lebendig und gegenwärtig bist im Tabernakel und in der Heiligen Hostie und voller Liebe auf mich wartest.\n\nBereite mein Herz darauf vor, Dich mit Reinheit, Demut und Freude zu empfangen. Bleibe bei mir, meinen Eltern und Geschwistern, und lehre mich, Dich in der Heiligen Messe täglich mehr zu lieben.\n\n℣. O Jesus, Brot des Lebens und treuer Freund.\n℟. Komm in mein Herz und mache es Deinem ähnlich. Amen."
      },
      tl: {
        title: "Panalangin sa Paghahanda sa Unang Komunyon / Pagbisita kay Hesus",
        subtitle: "Pakikipagtagpo kay Hesus sa Eukaristiya",
        content:
          "Panginoong Hesus, naniniwala ako nang buong puso na Ikaw ay buhay at naroroon sa Tabernakulo at sa Banal na Ostiya, naghihintay sa akin nang may pag-ibig.\n\nIhanda Mo ang aking puso upang tanggapin Ka nang may kalinisan, kababaang-loob at kagalakan. Manatili Ka sa akin at sa aking pamilya.\n\n℣. O Hesus, Tinapay ng Buhay at tapat na kaibigan.\n℟. Halika sa aking puso at gawin itong katulad ng sa Iyo. Amen."
      },
      ko: {
        title: "첫영성체 준비와 예수님 방문 기도",
        subtitle: "어린이와 가정을 위한 성체 만남 기도",
        content:
          "주 예수님, 감실과 거룩한 성체 안에 주님께서 살아 계시며 사랑으로 저를 기다리고 계심을 온 마음으로 믿습니다.\n\n깨끗하고 겸손하며 기쁜 마음으로 주님을 모실 수 있도록 제 마음을 준비시켜 주소서. 부모님과 가족 곁에 머무르시며 미사 안에서 주님을 날마다 더 사랑하게 하소서.\n\n℣. 생명의 빵이시며 충실한 친구이신 예수님,\n℟. 제 마음 안에 오시어 주님 마음을 닮게 하소서. 아멘."
      },
      vi: {
        title: "Kinh Chuẩn Bị Rước Lễ Lần Đầu / Viếng Chúa Giêsu",
        subtitle: "Cuộc Gặp Gỡ Thánh Thể Cho Thiếu Nhi và Gia Đình",
        content:
          "Lạy Chúa Giêsu, con hết lòng tin Chúa đang sống và hiện diện thật trong Nhà Tạm và trong Bánh Thánh, đang yêu thương chờ đợi con.\n\nXin chuẩn bị tâm hồn con để rước Chúa với lòng trong sạch, khiêm nhường và vui tươi. Xin ở lại với con cùng cha mẹ và gia đình con.\n\n℣. Lạy Chúa Giêsu là Bánh Hằng Sống và người bạn trung tín.\n℟. Xin ngự vào lòng con và biến đổi lòng con nên giống Chúa. Amen."
      },
      ml: {
        title: "പ്രഥമ ദിവ്യകാരുണ്യ സ്വീകരണ ഒരുക്ക പ്രാർത്ഥന / ഈശോയെ സന്ദർശിക്കൽ",
        subtitle: "കുട്ടികളുടെയും കുടുംബത്തിന്റെയും ദിവ്യകാരുണ്യ സംഗമം",
        content:
          "കർത്താവായ യേശുവേ, സക്രാരിയിലും തിരുവോസ്തിയിലും അങ്ങ് ജീവനോടെ സന്നിഹിതനാണെന്നും എന്നെ സ്നേഹത്തോടെ കാത്തിരിക്കുന്നുവെന്നും ഞാൻ പൂർണ്ണഹൃദയത്തോടെ വിശ്വസിക്കുന്നു.\n\nവിശുദ്ധിയോടും എളിമയോടും സന്തോഷത്തോടും കൂടെ അങ്ങയെ സ്വീകരിക്കാൻ എന്റെ ഹൃദയത്തെ ഒരുക്കേണമേ.\n\n℣. ജീവന്റെ അപ്പവും വിശ്വസ്ത സ്നേഹിതനുമായ ഈശോയേ,\n℟. എന്റെ ഹൃദയത്തിലേക്ക് വന്ന് അതിനെ അങ്ങയുടേതുപോലെയാക്കേണമേ. ആമേൻ."
      },
      id: {
        title: "Doa Persiapan Komuni Pertama / Mengunjungi Yesus",
        subtitle: "Perjumpaan Ekaristi Anak dan Keluarga",
        content:
          "Tuhan Yesus, aku percaya dengan segenap hatiku bahwa Engkau hidup dan hadir di dalam Tabernakel dan Hosti Kudus, menantiku dengan kasih.\n\nSiapkanlah hatiku untuk menyambut-Mu dengan kemurnian, kerendahan hati, dan sukacita. Tinggallah bersamaku dan keluargaku, dan ajarilah aku semakin mengasihi-Mu dalam Misa Kudus.\n\n℣. Ya Yesus, Roti Hidup dan sahabat setia.\n℟. Datanglah ke dalam hatiku dan jadikanlah hatiku seperti hati-Mu. Amin."
      },
      sw: {
        title: "Sala ya Maandalizi ya Komunyo ya Kwanza / Kumtembelea Yesu",
        subtitle: "Mkutano wa Ekaristi wa Watoto na Familia",
        content:
          "Bwana Yesu, naamini kwa moyo wangu wote kwamba upo hai na upo katika Tabernakulo na Hostia Takatifu, ukinisubiri kwa upendo.\n\nAndaa moyo wangu kukupokea kwa usafi, unyenyekevu na furaha. Kaa nami na wazazi wangu na familia yangu.\n\n℣. Ee Yesu, Mkate wa Uzima na rafiki mwaminifu.\n℟. Njoo moyoni mwangu na uufanye ufanane na wako. Amina."
      },
      hr: {
        title: "Molitva Pripreme za Prvu Pričest / Pohod Isusu",
        subtitle: "Euharistijski Susret Djece i Obitelji",
        content:
          "Gospodine Isuse, svim srcem vjerujem da si živ i prisutan u Svetohraništu i u Svetoj Hostiji te da me s ljubavlju čekaš.\n\nPripremi moje srce da Te primim u čistoći, poniznosti i radosti. Ostani sa mnom, s mojim roditeljima i obitelji i uči me ljubiti Te sve više na svetoj Misi.\n\n℣. O Isuse, Kruše Života i vjerni prijatelju.\n℟. Dođi u moje srce i učini ga sličnim Tvome. Amen."
      },
      ht: {
        title: "Lapriyè Preparasyon pou Premye Kominyon / Vizit bay Jezi",
        subtitle: "Rankont Ekaristik Timoun ak Fanmi yo",
        content:
          "Granmèt Jezi, mwen kwè ak tout kè mwen ou vivan e ou prezan nan Tabènak la ak nan Osti Sakre a, k ap tann mwen ak lanmou.\n\nPrepare kè mwen pou m resevwa ou ak pite, imilite ak lajwa. Rete avèk mwen, ak paran mwen ak fanmi mwen, epi aprann mwen renmen ou plis chak jou nan Lamès.\n\n℣. O Jezi, Pen Lavi ak zanmi fidèl.\n℟. Vini nan kè mwen epi fè l sanble ak pa ou la. Amèn."
      },
      la: {
        title: "Oratio Praeparationis ad Primam Communionem / Visitatio ad Iesum",
        subtitle: "Occursus Eucharisticus Puerorum et Familiae",
        content:
          "Domine Iesu, toto corde credo Te vivum et praesentem esse in Tabernaculo et in Sancta Hostia, me cum amore exspectantem.\n\nPraepara cor meum ut Te cum puritate, humilitate et gaudio accipiam. Mane mecum, cum parentibus et fratribus meis, et doce me Te in Sancta Missa cotidie magis amare.\n\n℣. O Iesu, Panis Vitae et amice fidelis.\n℟. Veni in cor meum et fac illud simile Tui. Amen."
      }
    }
  }
];

export const CHILDREN_FAMILY_MODULE_LABELS: Record<
  string,
  { tab: string; title: string; subtitle: string }
> = {
  es: {
    tab: "Niños y Familia",
    title: "Oraciones de Niños y Familia",
    subtitle: "Oraciones sencillas y entrañables para rezar en familia al despertar, antes de los alimentos, antes de dormir y en la preparación para la Primera Comunión.",
  },
  en: {
    tab: "Children & Family",
    title: "Children & Family Prayers",
    subtitle: "Simple, heartfelt prayers for families and children upon waking, before meals, at bedtime, and in preparation for First Holy Communion.",
  },
  pt: {
    tab: "Crianças e Família",
    title: "Orações de Crianças e Família",
    subtitle: "Orações simples e acolhedoras para rezar em família ao acordar, antes das refeições, antes de dormir e na preparação para a Primeira Comunhão.",
  },
  it: {
    tab: "Bambini e Famiglia",
    title: "Preghiere per Bambini e Famiglia",
    subtitle: "Preghiere semplici e affettuose per pregare in famiglia al risveglio, prima dei pasti, prima di dormire e in preparazione alla Prima Comunione.",
  },
  fr: {
    tab: "Enfants et Famille",
    title: "Prières des Enfants et de la Famille",
    subtitle: "Prières simples et touchantes pour prier en famille au réveil, avant les repas, avant de dormir et en préparation à la Première Communion.",
  },
  pl: {
    tab: "Dzieci i Rodzina",
    title: "Modlitwy Dzieci i Rodziny",
    subtitle: "Proste i serdeczne modlitwy dla dzieci i rodzin na przebudzenie, przed posiłkiem, przed snem oraz w przygotowaniu do Pierwszej Komunii Świętej.",
  },
  de: {
    tab: "Kinder & Familie",
    title: "Kinder- und Familiengebete",
    subtitle: "Einfache, herzliche Gebete für Kinder und Familien beim Aufwachen, vor dem Essen, vor dem Schlafengehen und zur Vorbereitung auf die Erstkommunion.",
  },
  tl: {
    tab: "Mga Bata at Pamilya",
    title: "Panalangin ng mga Bata at Pamilya",
    subtitle: "Mga simple at taos-pusong panalangin para sa mga bata at pamilya sa paggising, bago kumain, bago matulog at sa paghahanda sa Unang Komunyon.",
  },
  ko: {
    tab: "어린이와 가정",
    title: "어린이와 가정을 위한 기도",
    subtitle: "기상 후, 식사 전, 잠들기 전, 그리고 첫영성체를 준비하며 온 가족이 함께 바치는 따뜻하고 소박한 기도입니다.",
  },
  vi: {
    tab: "Thiếu Nhi & Gia Đình",
    title: "Kinh Nguyện Thiếu Nhi và Gia Đình",
    subtitle: "Những lời kinh đơn sơ và ấm áp để gia đình và thiếu nhi cùng cầu nguyện khi thức dậy, trước bữa ăn, trước khi ngủ và chuẩn bị Rước Lễ Lần Đầu.",
  },
  ml: {
    tab: "കുട്ടികളും കുടുംബവും",
    title: "കുട്ടികളുടെയും കുടുംബത്തിന്റെയും പ്രാർത്ഥനകൾ",
    subtitle: "ഉണരുമ്പോഴും ഭക്ഷണത്തിന് മുമ്പും ഉറങ്ങുന്നതിന് മുമ്പും പ്രഥമ ദിവ്യകാരുണ്യ സ്വീകരണ ഒരുക്കത്തിലും കുടുംബത്തോടൊപ്പം ചൊല്ലാവുന്ന ലളിതമായ പ്രാർത്ഥനകൾ.",
  },
  id: {
    tab: "Anak & Keluarga",
    title: "Doa Anak dan Keluarga",
    subtitle: "Doa-doa sederhana dan hangat bagi anak dan keluarga saat bangun tidur, sebelum makan, sebelum tidur, dan persiapan Komuni Pertama.",
  },
  sw: {
    tab: "Watoto na Familia",
    title: "Sala za Watoto na Familia",
    subtitle: "Sala rahisi na za dhati kwa watoto na familia wanapoamka, kabla ya chakula, kabla ya kulala na katika maandalizi ya Komunyo ya Kwanza.",
  },
  hr: {
    tab: "Djeca i Obitelj",
    title: "Molitve za Djecu i Obitelj",
    subtitle: "Jednostavne i tople molitve za djecu i obitelji pri buđenju, prije jela, prije spavanja i u pripremi za Prvu Pričest.",
  },
  ht: {
    tab: "Timoun ak Fanmi",
    title: "Lapriyè pou Timoun ak Fanmi yo",
    subtitle: "Lapriyè senp epi plen lanmou pou fanmi ak timoun yo lè yo leve, anvan yo manje, anvan yo dòmi ak nan preparasyon pou Premye Kominyon.",
  },
  la: {
    tab: "Pueri et Familia",
    title: "Orationes Puerorum et Familiae",
    subtitle: "Simplices et tenerae orationes pro pueris et familiis mane, ante mensam, ante somnum et in praeparatione ad Primam Communionem.",
  },
};

export function getExtraPastoralPrayerData(
  id: string,
  locale: string = "es",
  forceLatin: boolean = false
): PastoralPrayerTranslation | null {
  const item =
    EXTRA_YOUTH_PRAYERS.find((p) => p.id === id) ||
    CHILDREN_FAMILY_PRAYERS.find((p) => p.id === id);
  if (!item) return null;
  if (forceLatin) return item.translations.la || item.translations.en || item.translations.es || null;
  return item.translations[locale] || item.translations.en || item.translations.es || item.translations.la || null;
}
