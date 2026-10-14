export type SupportedLocale = 'es' | 'en' | 'pt' | 'it' | 'fr' | 'pl';

export interface CustodyTexts {
  countriesList: string;
  // Aviso Solemne de Bienvenida en el Altar (para usuarios sostenidos por el Fondo Fraterno)
  altarModal: {
    badge: string;
    title: string;
    message: string;
    btnAction: string;
  };
  // Variante A: Usuario sin llave
  variantA: {
    title: string;
    description: string;
    missionary: string;
    familyKeys: string;
    candle: string;
    audio: string;
    intentions: string;
    media: string;
    btn5: string;
    btn10: string;
  };
  // Variante B: Usuario sostenido por la bondad fraterna (max_keys === 0)
  variantB: {
    title: string;
    description: string;
    upgradeQuestion: string;
    optionalCustody: string;
    benefitFamily: string;
    benefitMissionary: string;
    btnUpgrade: string;
    btn5: string;
    btn10: string;
  };
  // Variante C: Pastoral (Sacerdotes)
  variantC: {
    panelTitle: (available: number, max: number) => string;
    panelClarification: string;
    personalNote: string;
    btnUpgrade: string;
  };
  // Panel Custodio Donante Activo
  donorPanel: {
    availableHeader: (available: number, max: number) => string;
    directUseReminder: string;
    btnShare: string;
    missionaryTitle: string;
    missionaryDesc: string;
    donateLabel: string;
    btnDonate: string;
    donating: string;
    donateSuccess: (count: number) => string;
  };
}

const TEXTS: Record<SupportedLocale, CustodyTexts> = {
  es: {
    countriesList: 'Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela',
    altarModal: {
      badge: 'LumenPax · Comunión Fraterna',
      title: 'Tu Altar está Plenamente Sostenido por la Caridad Fraterna',
      message: 'Por encontrarte en una zona bajo conflicto o emergencia humanitaria, dispones de acceso total e irrestricto a todas las herramientas de LumenPax: acompañamiento en audio coral del Santo Rosario (incluso con pantalla bloqueada), lámpara votiva continua y arte sacro. No requieres realizar aportes económicos, donaciones ni asumir compromisos de custodia para rezar con plenitud.',
      btnAction: '[ Entrar en Oración ]',
    },
    variantA: {
      title: 'Custodia Continua del Santuario',
      description: 'Asume el compromiso fraterno de sostener este altar digital mes a mes, cuidando que la luz siga encendida para miles de hermanos en comunión orante.',
      missionary: 'Mecenazgo Misionero: Opción de destinar llaves al Fondo Fraterno para sostener el altar de hermanos en zonas de guerra y crisis humanitaria (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      familyKeys: 'Llaves de Acompañamiento Familiar: Entrega 5 llaves ($5/mes) o 15 llaves ($10/mes) para tus familiares y amigos (cada llave recibida es de uso directo y no genera nuevas llaves derivadas).',
      candle: 'Cirio encendido continuo (Lámpara Votiva sin caducidad de 7 días).',
      audio: 'Acompañamiento coral en segundo plano para el Santo Rosario.',
      intentions: 'Hasta 3 intenciones en oración permanente simultánea.',
      media: 'Material gráfico litúrgico diario para estados de redes sociales.',
      btn5: '[ Comprometerme como Custodio ($5/mes — 5 llaves) ]',
      btn10: '[ Custodia Comunitaria ($10/mes — 15 llaves) ]',
    },
    variantB: {
      title: 'Tu Altar está Plenamente Sostenido por la Caridad Fraterna',
      description: 'Por encontrarte en una zona bajo conflicto o emergencia humanitaria, dispones de acceso total e irrestricto a todas las herramientas de LumenPax: acompañamiento en audio coral del Santo Rosario (incluso con pantalla bloqueada), lámpara votiva continua y arte sacro. No requieres realizar aportes económicos, donaciones ni asumir compromisos de custodia para rezar con plenitud.',
      upgradeQuestion: '¿Deseas asumir una custodia voluntaria para compartir con tus familiares?',
      optionalCustody: 'Este altar es sostenido por la bondad de custodios de otros países. Si en algún momento tu condición te lo permite y deseas asumir una custodia voluntaria para generar llaves propias y compartirlas con tus familiares, puedes hacerlo libremente.',
      benefitFamily: 'Habilita la entrega de 5 llaves ($5/mes) o 15 llaves ($10/mes) de uso directo para bendecir a tus familiares y amigos (quienes las reciben no generan nuevas llaves).',
      benefitMissionary: 'Permite sumar tu propio apoyo al Fondo Fraterno para hermanos en países en guerra y crisis humanitaria (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      btnUpgrade: '[ Asumir Compromiso de Custodio para Compartir Llaves ]',
      btn5: '[ Custodia Personal ($5/mes — 5 llaves) ]',
      btn10: '[ Custodia Comunitaria ($10/mes — 15 llaves) ]',
    },
    variantC: {
      panelTitle: (available, max) => `Llaves Pastorales Parroquiales (${available} de ${max} disponibles)`,
      panelClarification: 'Llaves de uso directo para los fieles y enfermos de tu comunidad (quienes las reciben no generan sub-llaves).',
      personalNote: 'El Ministerio Pastoral está dedicado a tu parroquia y no incluye las llaves personales para familiares. Si a título personal deseas generar llaves para tu familia o aportar al Fondo Misionero, puedes asumir un compromiso de Custodio.',
      btnUpgrade: '[ Activar Custodia Familiar ($5 o $10/mes) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Llaves de Acompañamiento Familiar (${available} de ${max} disponibles)`,
      directUseReminder: 'Quienes reciben tus llaves acceden a todos los beneficios del altar, sin generar llaves derivadas.',
      btnShare: 'Compartir Llave de Acompañamiento a un Familiar',
      missionaryTitle: 'Mecenazgo Misionero & Fondo Fraterno',
      missionaryDesc: 'Ofrenda parte de tus cupos de llaves al Fondo Fraterno para sostener el altar de hermanos en países en guerra activa y crisis humanitaria (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      donateLabel: 'Cantidad de llaves a ofrendar:',
      btnDonate: '[ Ofrendar al Fondo Fraterno ]',
      donating: 'Ofrendando...',
      donateSuccess: (count) => `¡Has ofrendado ${count} llave(s) al Fondo Fraterno! Que Dios multiplique tu caridad litúrgica.`,
    },
  },
  en: {
    countriesList: 'Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela',
    altarModal: {
      badge: 'LumenPax · Fraternal Communion',
      title: 'Your Altar is Fully Sustained by Fraternal Charity',
      message: 'Because you are in an area experiencing conflict or humanitarian crisis, you have full and unrestricted access to all LumenPax tools: choral audio accompaniment for the Holy Rosary (even with your screen locked), perpetual votive lamp, and sacred art. You are not required to make financial contributions, donations, or take on custody commitments to pray in fullness.',
      btnAction: '[ Enter into Prayer ]',
    },
    variantA: {
      title: 'Continuous Custody of the Sanctuary',
      description: 'Take on the fraternal commitment to sustain this digital altar month by month, keeping the light burning for thousands of brothers and sisters in prayerful communion.',
      missionary: 'Missionary Patronage: Option to dedicate keys to the Fraternal Fund to sustain the altar of brothers and sisters in zones of war and humanitarian crisis (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      familyKeys: 'Family Accompaniment Keys: Gift 5 keys ($5/month) or 15 keys ($10/month) for your family and friends (each key received is for direct use and does not generate further keys).',
      candle: 'Continuous votive candle (Perpetual Lamp without 7-day expiration).',
      audio: 'Choral background audio for the Holy Rosary.',
      intentions: 'Up to 3 simultaneous permanent prayer intentions.',
      media: 'Daily liturgical artwork for mobile and social media.',
      btn5: '[ Commit as a Custodian ($5/mo — 5 keys) ]',
      btn10: '[ Community Custody ($10/mo — 15 keys) ]',
    },
    variantB: {
      title: 'Your Altar is Fully Sustained by Fraternal Charity',
      description: 'Because you are in an area experiencing conflict or humanitarian crisis, you have full and unrestricted access to all LumenPax tools: choral audio accompaniment for the Holy Rosary (even with your screen locked), perpetual votive lamp, and sacred art. You are not required to make financial contributions, donations, or take on custody commitments to pray in fullness.',
      upgradeQuestion: 'Would you like to take on voluntary custody to share with your family?',
      optionalCustody: 'This altar is sustained by the kindness of custodians from other countries. If at any point your circumstances allow and you wish to take on voluntary custody to generate your own keys and share them with family members, you are free to do so.',
      benefitFamily: 'Enables gifting 5 keys ($5/month) or 15 keys ($10/month) for direct use to bless your family and friends (recipients do not generate further keys).',
      benefitMissionary: 'Allows adding your own support to the Fraternal Fund for brothers and sisters in countries facing war and humanitarian crisis (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      btnUpgrade: '[ Commit as a Custodian to Share Keys ]',
      btn5: '[ Personal Custody ($5/mo — 5 keys) ]',
      btn10: '[ Community Custody ($10/mo — 15 keys) ]',
    },
    variantC: {
      panelTitle: (available, max) => `Parish Pastoral Keys (${available} of ${max} available)`,
      panelClarification: 'Keys for direct use by the faithful and the sick of your parish community (receivers do not generate sub-keys).',
      personalNote: 'Pastoral Ministry is dedicated to your parish flock and does not include personal family keys. If you personally wish to generate keys for your family or contribute to the Missionary Fund, you can commit as a Custodian.',
      btnUpgrade: '[ Activate Family Custody ($5 or $10/mo) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Family Accompaniment Keys (${available} of ${max} available)`,
      directUseReminder: 'Those who receive your keys access all altar blessings without generating derivative keys.',
      btnShare: 'Share Accompaniment Key with a Relative',
      missionaryTitle: 'Missionary Patronage & Fraternal Fund',
      missionaryDesc: 'Offer part of your key quotas to the Fraternal Fund to sustain the altar of brothers and sisters in active war and humanitarian crisis countries (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      donateLabel: 'Number of keys to offer:',
      btnDonate: '[ Offer to the Fraternal Fund ]',
      donating: 'Offering...',
      donateSuccess: (count) => `You have offered ${count} key(s) to the Fraternal Fund! May God multiply your liturgical charity.`,
    },
  },
  pt: {
    countriesList: 'Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela',
    altarModal: {
      badge: 'LumenPax · Comunhão Fraterna',
      title: 'Seu Altar está Plenamente Sustentado pela Caridade Fraterna',
      message: 'Por você estar em uma região em conflito ou emergência humanitária, você dispõe de acesso total e irrestrito a todas as ferramentas do LumenPax: acompanhamento em áudio coral do Santo Rosário (mesmo com a tela bloqueada), lâmpada votiva contínua e arte sacra. Você não precisa fazer contribuições financeiras, doações nem assumir compromissos de custódia para rezar plenamente.',
      btnAction: '[ Entrar em Oração ]',
    },
    variantA: {
      title: 'Custódia Contínua do Santuário',
      description: 'Assuma o compromisso fraterno de sustentar este altar digital mês a mês, cuidando para que a luz permaneça acesa para milhares de irmãos em comunhão de oração.',
      missionary: 'Mecenato Missionário: Opção de destinar chaves ao Fundo Fraterno para sustentar o altar de irmãos em zonas de guerra e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      familyKeys: 'Chaves de Acompanhamento Familiar: Entregue 5 chaves ($5/mês) ou 15 chaves ($10/mês) para seus familiares e amigos (cada chave recebida é de uso direto e não gera novas chaves).',
      candle: 'Vela acesa contínua (Lâmpada Votiva sem expiração de 7 dias).',
      audio: 'Acompanhamento coral em segundo plano para o Santo Terço.',
      intentions: 'Até 3 intenções em oração permanente simultânea.',
      media: 'Material gráfico litúrgico diário para redes sociais.',
      btn5: '[ Comprometer-me como Custódio ($5/mês — 5 chaves) ]',
      btn10: '[ Custódia Comunitária ($10/mês — 15 chaves) ]',
    },
    variantB: {
      title: 'Seu Altar está Plenamente Sustentado pela Caridade Fraterna',
      description: 'Por você estar em uma região em conflito ou emergência humanitária, você dispõe de acesso total e irrestrito a todas as ferramentas do LumenPax: acompanhamento em áudio coral do Santo Rosário (mesmo com a tela bloqueada), lâmpada votiva contínua e arte sacra. Você não precisa fazer contribuições financeiras, doações nem assumir compromissos de custódia para rezar plenamente.',
      upgradeQuestion: 'Deseja assumir uma custódia voluntária para compartilhar com seus familiares?',
      optionalCustody: 'Este altar é sustentado pela bondade de custódios de outros países. Se em algum momento sua condição permitir e você desejar assumir uma custódia voluntária para gerar chaves próprias e compartilhá-las com seus familiares, sinta-se livre para fazê-lo.',
      benefitFamily: 'Habilita a entrega de 5 chaves ($5/mês) ou 15 chaves ($10/mês) de uso direto para abençoar seus familiares e amigos (os que as recebem não geram novas chaves).',
      benefitMissionary: 'Permite somar seu próprio apoio ao Fundo Fraterno para irmãos em países em guerra e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      btnUpgrade: '[ Assumir Compromisso de Custódio para Compartilhar Chaves ]',
      btn5: '[ Custódia Pessoal ($5/mês — 5 chaves) ]',
      btn10: '[ Custódia Comunitária ($10/mês — 15 chaves) ]',
    },
    variantC: {
      panelTitle: (available, max) => `Chaves Pastorais Paroquiais (${available} de ${max} disponíveis)`,
      panelClarification: 'Chaves de uso direto para os fiéis e enfermos da sua comunidade (os receptores não geram subchaves).',
      personalNote: 'O Ministério Pastoral é dedicado à sua paróquia e não inclui chaves pessoais para familiares. Se pessoalmente deseja gerar chaves para sua família ou contribuir com o Fundo Missionário, pode assumir um compromisso de Custódio.',
      btnUpgrade: '[ Ativar Custódia Familiar ($5 ou $10/mês) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chaves de Acompanhamento Familiar (${available} de ${max} disponíveis)`,
      directUseReminder: 'Aqueles que recebem suas chaves têm acesso a todas as graças do altar sem gerar chaves derivadas.',
      btnShare: 'Compartilhar Chave de Acompanhamento com um Familiar',
      missionaryTitle: 'Mecenato Missionário & Fundo Fraterno',
      missionaryDesc: 'Ofereça parte das suas cotas de chaves ao Fundo Fraterno para sustentar o altar de irmãos em países em guerra ativa e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      donateLabel: 'Quantidade de chaves a doar:',
      btnDonate: '[ Doar ao Fundo Fraterno ]',
      donating: 'Doando...',
      donateSuccess: (count) => `Você doou ${count} chave(s) ao Fundo Fraterno! Que Deus multiplique sua caridade litúrgica.`,
    },
  },
  it: {
    countriesList: 'Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela',
    altarModal: {
      badge: 'LumenPax · Comunione Fraterna',
      title: 'Il tuo Altare è Pienamente Sostenuto dalla Carità Fraterna',
      message: 'Trovandoti in una zona colpita da conflitto o emergenza umanitaria, hai accesso totale e illimitato a tutti gli strumenti di LumenPax: accompagnamento audio corale del Santo Rosario (anche a schermo bloccato), lampada votiva perpetua e arte sacra. Non è richiesto alcun contributo economico, donazione o impegno di custodia per pregare in pienezza.',
      btnAction: '[ Entra in Preghiera ]',
    },
    variantA: {
      title: 'Custodia Continua del Santuario',
      description: 'Assumi l\'impegno fraterno di sostenere questo altare digitale mese dopo mese, affinché la luce rimanga accesa per migliaia di fratelli in preghiera.',
      missionary: 'Mecenatismo Missionario: Opzione per destinare chiavi al Fondo Fraterno per sostenere l\'altare di fratelli in zone di guerra e crisi umanitaria (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      familyKeys: 'Chiavi di Accompagnamento Familiare: Consegna 5 chiavi ($5/mese) o 15 chiavi ($10/mese) a familiari e amici (ogni chiave ricevuta è per uso diretto e non genera nuove chiavi).',
      candle: 'Cero perpetuo acceso (Lampada Votiva senza scadenza di 7 giorni).',
      audio: 'Accompagnamento corale in sottofondo per il Santo Rosario.',
      intentions: 'Fino a 3 intenzioni in preghiera permanente simultanea.',
      media: 'Materiale grafico liturgico quotidiano per i social network.',
      btn5: '[ Impegnati come Custode ($5/mese — 5 chiavi) ]',
      btn10: '[ Custodia Comunitaria ($10/mese — 15 chiavi) ]',
    },
    variantB: {
      title: 'Il tuo Altare è Pienamente Sostenuto dalla Carità Fraterna',
      description: 'Trovandoti in una zona colpita da conflitto o emergenza umanitaria, hai accesso totale e illimitato a tutti gli strumenti di LumenPax: accompagnamento audio corale del Santo Rosario (anche a schermo bloccato), lampada votiva perpetua e arte sacra. Non è richiesto alcun contributo economico, donazione o impegno di custodia per pregare in pienezza.',
      upgradeQuestion: 'Desideri assumere una custodia volontaria per condividere con i tuoi familiari?',
      optionalCustody: 'Questo altare è sostenuto dalla bontà dei custodi di altri paesi. Se in qualsiasi momento la tua situazione lo permetterà e desideri assumere una custodia volontaria per generare chiavi proprie e condividerle con i tuoi familiari, puoi farlo liberamente.',
      benefitFamily: 'Abilita la consegna di 5 chiavi ($5/mese) o 15 chiavi ($10/mese) di uso diretto per benedire familiari e amici (coloro che le ricevono non generano nuove chiavi).',
      benefitMissionary: 'Permette di unire il tuo sostegno al Fondo Fraterno per i fratelli in paesi in guerra e crisi umanitaria (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      btnUpgrade: '[ Assumi l\'Impegno di Custode per Condividere Chiavi ]',
      btn5: '[ Custodia Personale ($5/mese — 5 chiavi) ]',
      btn10: '[ Custodia Comunitaria ($10/mese — 15 chiavi) ]',
    },
    variantC: {
      panelTitle: (available, max) => `Chiavi Pastorali Parrocchiali (${available} di ${max} disponibili)`,
      panelClarification: 'Chiavi per uso diretto dei fedeli e dei malati della tua comunità parrocchiale (chi le riceve non genera sotto-chiavi).',
      personalNote: 'Il Ministero Pastorale è dedicato alla tua parrocchia e non include chiavi personali per i familiari. Se desideri generare chiavi per la tua famiglia o contribuire al Fondo Missionario, puoi assumere un impegno di Custode.',
      btnUpgrade: '[ Attiva Custodia Familiare ($5 o $10/mese) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chiavi di Accompagnamento Familiare (${available} di ${max} disponibili)`,
      directUseReminder: 'Chi riceve le tue chiavi accede a tutti i doni dell\'altare senza generare ulteriori chiavi.',
      btnShare: 'Condividi Chiave di Accompagnamento con un Familiare',
      missionaryTitle: 'Mecenatismo Missionario & Fondo Fraterno',
      missionaryDesc: 'Dona parte delle tue quote di chiavi al Fondo Fraterno per sostenere l\'altare di fratelli in paesi in guerra attiva e crisi umanitaria (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      donateLabel: 'Numero di chiavi da donare:',
      btnDonate: '[ Dona al Fondo Fraterno ]',
      donating: 'Donazione in corso...',
      donateSuccess: (count) => `Hai donato ${count} chiave(i) al Fondo Fraterno! Che Dio moltiplichi la tua carità liturgica.`,
    },
  },
  fr: {
    countriesList: 'Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela',
    altarModal: {
      badge: 'LumenPax · Communion Fraternelle',
      title: 'Votre Autel est Pleinement Soutenu par la Charité Fraternelle',
      message: 'Parce que vous vous trouvez dans une région en conflit ou en situation d\'urgence humanitaire, vous bénéficiez d\'un accès total et sans restriction à tous les outils de LumenPax : accompagnement en audio choral du Saint Rosaire (même écran verrouillé), lampe votive perpétuelle et art sacré. Aucun apport financier, don ou engagement de custodie n\'est requis pour prier en plénitude.',
      btnAction: '[ Entrer en Prière ]',
    },
    variantA: {
      title: 'Custodie Continue du Sanctuaire',
      description: 'Prenez l\'engagement fraternel de soutenir cet autel numérique mois après mois, veillant à ce que la lumière reste allumée pour des milliers de frères et sœurs en prière.',
      missionary: 'Mécénat Missionnaire : Possibilité d\'offrir des clés au Fonds Fraternel pour soutenir l\'autel de frères dans les zones de guerre et de crise humanitaire (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      familyKeys: 'Clés d\'Accompagnement Familial : Offrez 5 clés (5 $/mois) ou 15 clés (10 $/mois) pour votre famille et vos amis (chaque clé reçue est réservée à un usage direct et ne génère pas de clés dérivées).',
      candle: 'Cierge perpétuel allumé (Lampe Votive sans expiration de 7 jours).',
      audio: 'Accompagnement choral en fond sonore pour le Saint Rosaire.',
      intentions: 'Jusqu\'à 3 intentions en prière permanente simultanée.',
      media: 'Visuels liturgiques quotidiens pour les réseaux sociaux.',
      btn5: '[ S\'engager comme Custode (5 $/mois — 5 clés) ]',
      btn10: '[ Custodie Communautaire (10 $/mois — 15 clés) ]',
    },
    variantB: {
      title: 'Votre Autel est Pleinement Soutenu par la Charité Fraternelle',
      description: 'Parce que vous vous trouvez dans une région en conflit ou en situation d\'urgence humanitaire, vous bénéficiez d\'un accès total et sans restriction à tous les outils de LumenPax : accompagnement en audio choral du Saint Rosaire (même écran verrouillé), lampe votive perpétuelle et art sacré. Aucun apport financier, don ou engagement de custodie n\'est requis pour prier en plénitude.',
      upgradeQuestion: 'Souhaitez-vous souscrire une custodie volontaire pour partager avec vos proches ?',
      optionalCustody: 'Cet autel est soutenu par la bonté des custodes d\'autres pays. Si à tout moment votre situation vous le permet et que vous souhaitez souscrire une custodie volontaire pour générer vos propres clés et les partager avec vos proches, vous pouvez le faire librement.',
      benefitFamily: 'Permet d\'offrir 5 clés (5 $/mois) ou 15 clés (10 $/mois) d\'usage direct pour bénir votre famille et vos proches (les bénéficiaires ne génèrent pas de clés dérivées).',
      benefitMissionary: 'Permet d\'apporter votre propre soutien au Fonds Fraternel pour les frères dans les pays en guerre et crise humanitaire (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      btnUpgrade: '[ S\'engager comme Custode pour Partager des Clés ]',
      btn5: '[ Custodie Personnelle (5 $/mois — 5 clés) ]',
      btn10: '[ Custodie Communautaire (10 $/mois — 15 clés) ]',
    },
    variantC: {
      panelTitle: (available, max) => `Clés Pastorales Paroissiales (${available} sur ${max} disponibles)`,
      panelClarification: 'Clés d\'usage direct pour les fidèles et les malades de votre communauté paroissiale (les personnes qui les reçoivent ne génèrent pas de sous-clés).',
      personalNote: 'Le Ministère Pastoral est dédié à votre paroisse et ne comprend pas les clés familiales personnelles. Si vous désirez personnellement générer des clés familiales ou soutenir le Fonds Missionnaire, vous pouvez souscrire un engagement de Custode.',
      btnUpgrade: '[ Activer la Custodie Familiale (5 $ ou 10 $/mois) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Clés d\'Accompagnement Familial (${available} sur ${max} disponibles)`,
      directUseReminder: 'Ceux qui reçoivent vos clés accèdent à toutes les grâces de l\'autel sans générer de clés dérivées.',
      btnShare: 'Partager une Clé d\'Accompagnement avec un Proche',
      missionaryTitle: 'Mécénat Missionnaire & Fonds Fraternel',
      missionaryDesc: 'Offrez une partie de vos quotas de clés au Fonds Fraternel pour soutenir l\'autel de frères dans les pays en guerre et crise humanitaire (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      donateLabel: 'Nombre de clés à offrir :',
      btnDonate: '[ Faire une Offrande au Fonds Fraternel ]',
      donating: 'Offrande en cours...',
      donateSuccess: (count) => `Vous avez offert ${count} clé(s) au Fonds Fraternel ! Que Dieu bénisse votre charité liturgique.`,
    },
  },
  pl: {
    countriesList: 'Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela',
    altarModal: {
      badge: 'LumenPax · Wspólnota Braterska',
      title: 'Twój Ołtarz jest w Pełni Podtrzymywany przez Braterską Miłość',
      message: 'Ponieważ znajdujesz się w rejonie objętym konfliktem zbrojnym lub kryzysem humanitarnym, masz pełny i nieograniczony dostęp do wszystkich narzędzi LumenPax: chóralnego towarzyszenia audio w Świętym Różańcu (nawet przy zablokowanym ekranie), wiecznej lampki wotywnej i sztuki sakralnej. Nie wymaga się od Ciebie żadnych wpłat, darowizn ani podejmowania zobowiązań kustosza, by modlić się w pełni.',
      btnAction: '[ Wejdź w Modlitwę ]',
    },
    variantA: {
      title: 'Ciągła Kustodia Sanktuarium',
      description: 'Podejmij braterskie zobowiązanie podtrzymywania tego cyfrowego ołtarza miesiąc po miesiącu, dbając o to, by światło płonęło dla tysięcy braci i sióstr we wspólnocie modlitewnej.',
      missionary: 'Mecenat Misyjny: Możliwość przekazania kluczy do Funduszu Braterskiego, aby podtrzymać ołtarz braci w strefach wojennych i kryzysu humanitarnego (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      familyKeys: 'Klucze Towarzyszenia Rodzinnego: Przekaż 5 kluczy ($5/miesiąc) lub 15 kluczy ($10/miesiąc) dla rodziny i przyjaciół (każdy otrzymany klucz służy do bezpośredniego użytku i nie tworzy kolejnych kluczy).',
      candle: 'Niegasnący znicz wotywny (Wieczna Lampka bez 7-dniowego wygasania).',
      audio: 'Chóralne tło dźwiękowe do Świętego Różańca.',
      intentions: 'Do 3 jednoczesnych stałych intencji modlitewnych.',
      media: 'Codzienne materiały liturgiczne na telefony i media społecznościowe.',
      btn5: '[ Podejmij Zobowiązanie Kustosza ($5/miesiąc — 5 kluczy) ]',
      btn10: '[ Kustodia Wspólnotowa ($10/miesiąc — 15 kluczy) ]',
    },
    variantB: {
      title: 'Twój Ołtarz jest w Pełni Podtrzymywany przez Braterską Miłość',
      description: 'Ponieważ znajdujesz się w rejonie objętym konfliktem zbrojnym lub kryzysem humanitarnym, masz pełny i nieograniczony dostęp do wszystkich narzędzi LumenPax: chóralnego towarzyszenia audio w Świętym Różańcu (nawet przy zablokowanym ekranie), wiecznej lampki wotywnej i sztuki sakralnej. Nie wymaga się od Ciebie żadnych wpłat, darowizn ani podejmowania zobowiązań kustosza, by modlić się w pełni.',
      upgradeQuestion: 'Czy chcesz podjąć dobrowolną kustodię, aby podzielić się z bliskimi?',
      optionalCustody: 'Ten ołtarz jest podtrzymywany dzięki dobroci kustoszów z innych krajów. Jeśli kiedykolwiek Twoje możliwości na to pozwolą i zechcesz podjąć dobrowolną kustodię, aby wygenerować własne klucze i podzielić się nimi z rodziną, możesz to uczynić w pełni swobodnie.',
      benefitFamily: 'Umożliwia przekazanie 5 kluczy ($5/miesiąc) lub 15 kluczy ($10/miesiąc) bezpośredniego użytku, aby pobłogosławić bliskich (odbiorcy nie generują kolejnych kluczy).',
      benefitMissionary: 'Pozwala dołączyć Twoje wsparcie do Funduszu Braterskiego dla braci w krajach ogarniętych wojną i kryzysem humanitarnym (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      btnUpgrade: '[ Podejmij Zobowiązanie Kustosza, aby Dzielić się Kluczami ]',
      btn5: '[ Kustodia Osobista ($5/miesiąc — 5 kluczy) ]',
      btn10: '[ Kustodia Wspólnotowa ($10/miesiąc — 15 kluczy) ]',
    },
    variantC: {
      panelTitle: (available, max) => `Parafialne Klucze Duszpasterskie (${available} z ${max} dostępnych)`,
      panelClarification: 'Klucze do bezpośredniego użytku dla wiernych i chorych Twojej parafii (odbiorcy nie generują podkluczy).',
      personalNote: 'Posługa duszpasterska jest dedykowana Twojej wspólnocie parafialnej i nie obejmuje osobistych kluczy rodzinnych. Jeśli osobiście pragniesz dzielić się kluczami z rodziną lub wesprzeć Fundusz Misyjny, możesz podjąć zobowiązanie Kustosza.',
      btnUpgrade: '[ Aktywuj Kustodię Rodzinną ($5 lub $10/miesiąc) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Klucze Towarzyszenia Rodzinnego (${available} z ${max} dostępnych)`,
      directUseReminder: 'Osoby, które otrzymują Twoje klucze, korzystają ze wszystkich łask ołtarza, nie generując kluczy pochodnych.',
      btnShare: 'Podziel się Kluczem Towarzyszenia z Bliskim',
      missionaryTitle: 'Mecenat Misyjny & Fundusz Braterski',
      missionaryDesc: 'Ofiaruj część swoich kluczy do Funduszu Braterskiego, aby podtrzymać ołtarz braci w krajach ogarniętych wojną i kryzysem humanitarnym (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      donateLabel: 'Liczba kluczy do ofiarowania:',
      btnDonate: '[ Ofiaruj do Funduszu Braterskiego ]',
      donating: 'Składanie ofiary...',
      donateSuccess: (count) => `Ofiarowałeś ${count} klucz(y) do Funduszu Braterskiego! Niech Bóg pomnoży Twoją miłość liturgiczną.`,
    },
  },
};

export function getCustodyTexts(locale: string): CustodyTexts {
  const norm = (locale || 'es').toLowerCase().slice(0, 2) as SupportedLocale;
  return TEXTS[norm] || TEXTS.es;
}
