import type { SupportedLocale } from '@/i18n';
export type { SupportedLocale };

export interface PastoralBenefits {
  keys15: string;
  votiveLamp: string;
  sacredArt: string;
  fraternalFund: string;
}

export interface OfflineSanctuaryTexts {
  title: string;
  desc: string;
  btnSave: string;
  saving: string;
  savedBadge: string;
  updateBtn: string;
  benefit: string;
}

export interface CustodyTexts {
  countriesList: string;
  connecting: string;
  shareTitle: string;
  shareMessage: string;
  shareFallbackCopied: string;
  pastoralBenefits: PastoralBenefits;
  offlineSanctuary: OfflineSanctuaryTexts;
  // Aviso Solemne de Bienvenida en el Altar (para usuarios sostenidos por el Fondo Fraterno)
  altarModal: {
    badge: string;
    title: string;
    message: string;
    btnAction: string;
  };
  // Variante A: Compromiso de Custodio
  variantA: {
    badge: string;
    title: string;
    description: string;
    benefitsHeader: string;
    pastoralBenefits: PastoralBenefits;
    missionary: string;
    familyKeys: string;
    devotional: string;
    closedCircles: string;
    candle: string;
    audio: string;
    intentions: string;
    media: string;
    planTitle: string;
    planBadge: string;
    planDesc: string;
    planKeys: string;
    btnCommit: string;
    tierCommunityTitle: string;
    tierCommunityBadge: string;
    tierCommunityDesc: string;
    tierCommunityKeys: string;
    btn10: string;
  };
  // Variante B: Usuario sostenido por la bondad fraterna (max_keys === 0)
  variantB: {
    badge: string;
    freeAccess: string;
    title: string;
    description: string;
    upgradeQuestion: string;
    optionalCustody: string;
    benefitFamily: string;
    benefitMissionary: string;
    btnUpgrade: string;
    btnCommit: string;
    btn10: string;
  };
  // Variante C: Pastoral (Sacerdotes)
  variantC: {
    badge: string;
    panelTitle: (available: number, max: number) => string;
    panelClarification: string;
    quotaLabel: string;
    quotaStats: (redeemed: number, max: number) => string;
    availableBadge: (available: number, max: number) => string;
    btnShareAvailable: string;
    btnShareEmpty: string;
    personalNote: string;
    btnUpgrade: string;
    btnCommit: string;
    tierCommunityBtn: string;
  };
  // Panel Custodio Donante Activo
  donorPanel: {
    availableHeader: (available: number, max: number) => string;
    badge: string;
    availableBadge: (available: number, max: number) => string;
    quotaLabel: string;
    quotaStats: (redeemed: number, max: number) => string;
    directUseReminder: string;
    btnShare: string;
    btnShareEmpty: string;
    missionaryTitle: string;
    missionarySubtitle: string;
    missionaryDesc: string;
    missionaryReflection: string;
    donateLabel: string;
    availableOf: (available: number) => string;
    btnDonate: string;
    donating: string;
    donateSuccess: (count: number) => string;
  };
}

const TEXTS: Record<SupportedLocale, CustodyTexts> = {
  es: {
    countriesList: 'Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela',
    connecting: 'Conectando...',
    shareTitle: 'LumenPax · Llave de Custodia',
    shareMessage: 'Te comparto una llave de custodia para acompañar este altar en oración:',
    shareFallbackCopied: 'Enlace de invitación copiado al portapapeles para compartir.',
    altarModal: {
      badge: 'LumenPax · Comunión Fraterna',
      title: 'Tu Altar está Plenamente Sostenido por la Caridad Fraterna',
      message: 'Por encontrarte en una zona bajo conflicto o emergencia humanitaria, dispones de acceso total e irrestricto a todas las herramientas de LumenPax: acompañamiento en audio coral del Santo Rosario (incluso con pantalla bloqueada), lámpara votiva continua y arte sacro. No requieres realizar aportes económicos, donaciones ni asumir compromisos de custodia para rezar con plenitud.',
      btnAction: '[ Entrar en Oración ]',
    },
    variantA: {
      badge: 'Compromiso Fraterno',
      title: 'Compromiso de Custodio',
      description: 'Al asumir la custodia de LumenPax, no solo sostienes este santuario y compartes llaves con los tuyos: tu generosidad se convierte en un acto vivo de caridad cristiana que sostiene gratuitamente el altar de hermanos en territorios bajo guerra, persecución y emergencia humanitaria. Gracias a tu compromiso, ellos acceden de forma libre a todas las herramientas de oración.',
      benefitsHeader: 'Pilares y Beneficios del Compromiso de Custodio:',
      pastoralBenefits: {
        keys15: 'Entrega inmediata de 15 Llaves Fraternas para habilitar todas las funciones a familiares y amigos sin que ellos paguen ni se registren.',
        votiveLamp: 'Lámpara Votiva perpetuamente encendida en el Altar y presencia destacada en la comunidad.',
        sacredArt: 'Descarga diaria de Arte Sacro en alta definición (1080x2400 px) para estados de WhatsApp/Instagram y acceso al Taller Abierto Textil mensual.',
        fraternalFund: 'Sostenimiento del Fondo Fraterno para países en crisis humanitaria.',
      },
      missionary: 'Sostenimiento del Fondo Fraterno para países en crisis humanitaria.',
      familyKeys: 'Entrega inmediata de 15 Llaves Fraternas para habilitar todas las funciones a familiares y amigos sin que ellos paguen ni se registren.',
      devotional: 'Devocionario Personal (Alba y Ocaso): Modo de lectura inmersiva con letra grande y oraciones predilectas para la mañana y la noche.',
      closedCircles: 'Creación de Círculos Cerrados de Oración para compartir de forma privada.',
      candle: 'Lámpara Votiva perpetuamente encendida en el Altar y presencia destacada en la comunidad.',
      audio: 'Acompañamiento coral asistido en segundo plano para el Santo Rosario.',
      intentions: 'Hasta 3 intenciones simultáneas en oración permanente en tu altar.',
      media: 'Descarga diaria de Arte Sacro en alta definición (1080x2400 px) para estados de WhatsApp/Instagram y acceso al Taller Abierto Textil mensual.',
      planTitle: 'Custodio de Fraternidad — $10 USD / mes',
      planBadge: 'Sostenimiento & Comunión',
      planDesc: 'Ofrenda voluntaria para el sostenimiento del santuario, el Fondo Fraterno y la comunión en oración.',
      planKeys: '15 Llaves Fraternas de Acompañamiento',
      btnCommit: '[ Comprometerme como Custodio de Fraternidad ($10 USD / mes) ]',
      tierCommunityTitle: 'Custodio de Fraternidad — $10 USD / mes',
      tierCommunityBadge: 'Sostenimiento & Comunión',
      tierCommunityDesc: 'Ofrenda voluntaria para el sostenimiento del santuario, el Fondo Fraterno y la comunión en oración.',
      tierCommunityKeys: '15 Llaves Fraternas de Acompañamiento',
      btn10: '[ Comprometerme como Custodio de Fraternidad ($10 USD / mes) ]',
    },
    variantB: {
      badge: 'Fondo Fraterno Activo',
      freeAccess: 'Acceso Pleno & 100% Libre',
      title: 'Tu Altar está Sostenido por la Comunión Fraterna',
      description: 'Disfrutas de acceso libre al Audio Coral, Lámpara Continua y Devocionario. Este beneficio es un regalo de uso personal directo y no incluye la generación de llaves para terceros.',
      upgradeQuestion: '¿Deseas apadrinar a otros o compartir llaves con tu familia?',
      optionalCustody: 'Este altar es sostenido por la bondad de custodios de otros países. Si en algún momento tu condición te lo permite y deseas asumir una custodia voluntaria para generar llaves propias y compartirlas con tus familiares, puedes hacerlo libremente.',
      benefitFamily: 'Habilita 15 llaves de uso directo para tu familia',
      benefitMissionary: 'Permite aportar llaves al Fondo Fraterno para países en guerra.',
      btnUpgrade: '[ Asumir Compromiso de Custodio para Compartir Llaves ]',
      btnCommit: '[ Comprometerme como Custodio ($10/mes — 15 llaves) ]',
      btn10: '[ Comprometerme como Custodio ($10/mes — 15 llaves) ]',
    },
    variantC: {
      badge: 'Uso Directo Parroquial',
      panelTitle: (available, max) => `Llaves Pastorales Parroquiales (${available} de ${max} disponibles)`,
      panelClarification: 'Llaves de uso directo para los fieles y enfermos de tu comunidad (quienes las reciben no generan sub-llaves).',
      quotaLabel: 'Cupos Pastorales Parroquiales',
      quotaStats: (redeemed, max) => `${redeemed} compartidas / ${max} totales`,
      availableBadge: (available, max) => `${available} de ${max} disponibles`,
      btnShareAvailable: 'Compartir Llave Pastoral a un Fiel o Enfermo',
      btnShareEmpty: 'Cupos Pastorales Agotados',
      personalNote: 'El Ministerio Pastoral está dedicado a tu parroquia. Si a título personal deseas generar llaves para tu familia o aportar al Fondo Misionero, puedes asumir un compromiso de Custodio.',
      btnUpgrade: '[ Activar Custodia Familiar ($10/mes) ]',
      btnCommit: '[ Comprometerme como Custodio ($10/mes — 15 llaves) ]',
      tierCommunityBtn: '[ Activar Custodia Familiar ($10/mes) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Llaves de Acompañamiento Familiar (${available} de ${max} disponibles)`,
      badge: 'Custodia Titular Activa',
      availableBadge: (available, max) => `${available} de ${max} disponibles`,
      quotaLabel: 'Llaves Fraternas para Familiares',
      quotaStats: (redeemed, max) => `${redeemed} compartidas / ${max} totales`,
      directUseReminder: 'Quienes reciben tus llaves acceden a todos los beneficios del altar, sin generar llaves derivadas.',
      btnShare: 'Compartir Llave de Acompañamiento a un Familiar',
      btnShareEmpty: 'Cupos de Acompañamiento Agotados',
      missionaryTitle: 'Mecenazgo Misionero & Fondo Fraterno',
      missionarySubtitle: 'Comunión con Iglesias Sufrientes',
      missionaryDesc: 'Ofrenda parte de tus cupos de llaves al Fondo Fraterno para sostener el altar de hermanos en países en guerra activa y crisis humanitaria (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      missionaryReflection: 'Cada llave que ofrendas al Fondo Fraterno enciende silenciosamente la oración guiada y la vigilia para un hermano que hoy sufre bajo el rigor de la prueba.',
      donateLabel: 'Cantidad de llaves a ofrendar:',
      availableOf: (available) => `de ${available} llave(s) disponibles`,
      btnDonate: '[ Ofrendar al Fondo Fraterno ]',
      donating: 'Ofrendando...',
      donateSuccess: (count) => `¡Has ofrendado ${count} llave(s) al Fondo Fraterno! Que Dios multiplique tu caridad litúrgica.`,
    },
    pastoralBenefits: {
      keys15: 'Entrega inmediata de 15 Llaves Fraternas para habilitar todas las funciones a familiares y amigos sin que ellos paguen ni se registren.',
      votiveLamp: 'Lámpara Votiva perpetuamente encendida en el Altar y presencia destacada en la comunidad.',
      sacredArt: 'Descarga diaria de Arte Sacro en alta definición (1080x2400 px) para estados de WhatsApp/Instagram y acceso al Taller Abierto Textil mensual.',
      fraternalFund: 'Sostenimiento del Fondo Fraterno para países en crisis humanitaria.',
    },
    offlineSanctuary: {
      title: 'Santuario sin Conexión (Offline)',
      desc: 'Almacena localmente las pistas de audio modulares del Rosario, la Coronilla, las 12 oraciones del Catecismo y los 5 Salmos en la memoria de tu dispositivo.',
      btnSave: '[ 📥 Guardar Oraciones y Audios sin Conexión (~3 MB) ]',
      saving: 'Guardando audios y oraciones...',
      savedBadge: '✓ Disponible 100% sin internet',
      updateBtn: 'Actualizar',
      benefit: 'Santuario sin Conexión: Oraciones y audios disponibles 100% sin internet',
    },
  },
  en: {
    countriesList: 'Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela',
    connecting: 'Connecting...',
    shareTitle: 'LumenPax · Custody Key',
    shareMessage: 'I share a custody key with you to accompany this altar in prayer:',
    shareFallbackCopied: 'Invitation link copied to clipboard to share.',
    altarModal: {
      badge: 'LumenPax · Fraternal Communion',
      title: 'Your Altar is Fully Sustained by Fraternal Charity',
      message: 'Because you are in an area experiencing conflict or humanitarian crisis, you have full and unrestricted access to all LumenPax tools: choral audio accompaniment for the Holy Rosary (even with your screen locked), perpetual votive lamp, and sacred art. You are not required to make financial contributions, donations, or take on custody commitments to pray in fullness.',
      btnAction: '[ Enter into Prayer ]',
    },
    variantA: {
      badge: 'Fraternal Commitment',
      title: 'Custodian Commitment',
      description: 'By taking on the custody of LumenPax, you not only sustain this sanctuary and share keys with your loved ones: your generosity becomes a living act of Christian charity that freely sustains the altars of brothers and sisters in lands facing war, persecution, and humanitarian emergency. Thanks to your commitment, they receive free access to all prayer tools.',
      benefitsHeader: 'Stewardship Pillars & Custodian Blessings:',
      pastoralBenefits: {
        keys15: 'Immediate delivery of 15 Fraternal Keys to enable all features for family and friends without them paying or registering.',
        votiveLamp: 'Perpetual Votive Lamp lit on the Altar and featured presence in the community.',
        sacredArt: 'Daily high-definition Sacred Art download (1080x2400 px) for WhatsApp/Instagram stories and access to the monthly Open Textile Workshop.',
        fraternalFund: 'Support for the Fraternal Fund for countries facing humanitarian crises.',
      },
      missionary: 'Support for the Fraternal Fund for countries facing humanitarian crises.',
      familyKeys: 'Immediate delivery of 15 Fraternal Keys to enable all features for family and friends without them paying or registering.',
      devotional: 'Personal Devotional (Dawn & Dusk): Immersive reading mode with large font and cherished prayers for morning and night.',
      closedCircles: 'Creation of Closed Prayer Circles to share privately.',
      candle: 'Perpetual Votive Lamp lit on the Altar and featured presence in the community.',
      audio: 'Assisted background choral accompaniment for the Holy Rosary.',
      intentions: 'Up to 3 simultaneous intentions in permanent prayer at your altar.',
      media: 'Daily high-definition Sacred Art download (1080x2400 px) for WhatsApp/Instagram stories and access to the monthly Open Textile Workshop.',
      planTitle: 'Custodio de Fraternidad — $10 USD / month',
      planBadge: 'Stewardship & Communion',
      planDesc: 'Voluntary offering to sustain the sanctuary, the Fraternal Fund, and prayer communion.',
      planKeys: '15 Fraternal Accompaniment Keys',
      btnCommit: '[ Commit as Fraternity Custodian ($10 USD / mo) ]',
      tierCommunityTitle: 'Custodio de Fraternidad — $10 USD / month',
      tierCommunityBadge: 'Stewardship & Communion',
      tierCommunityDesc: 'Voluntary offering to sustain the sanctuary, the Fraternal Fund, and prayer communion.',
      tierCommunityKeys: '15 Fraternal Accompaniment Keys',
      btn10: '[ Commit as Fraternity Custodian ($10 USD / mo) ]',
    },
    variantB: {
      badge: 'Fraternal Fund Active',
      freeAccess: 'Full & 100% Free Access',
      title: 'Your Altar is Sustained by Fraternal Communion',
      description: 'You enjoy free access to Choral Audio, Continuous Lamp, and the Devotional. This grace is a direct personal gift and does not include generating keys for others.',
      upgradeQuestion: 'Do you wish to sponsor others or share keys with your family?',
      optionalCustody: 'This altar is sustained by the kindness of custodians from other countries. If at any point your circumstances allow and you wish to take on voluntary custody to generate your own keys and share them with family members, you are free to do so.',
      benefitFamily: 'Enables 15 direct-use keys for your family',
      benefitMissionary: 'Allows offering keys to the Fraternal Fund for countries in war.',
      btnUpgrade: '[ Undertake Custodian Commitment to Share Keys ]',
      btnCommit: '[ Commit as Custodian ($10/mo — 15 keys) ]',
      btn10: '[ Commit as Custodian ($10/mo — 15 keys) ]',
    },
    variantC: {
      badge: 'Parish Direct Use',
      panelTitle: (available, max) => `Parish Pastoral Keys (${available} of ${max} available)`,
      panelClarification: 'Keys for direct use by the faithful and the sick in your community (recipients do not generate sub-keys).',
      quotaLabel: 'Parish Pastoral Quotas',
      quotaStats: (redeemed, max) => `${redeemed} shared / ${max} total`,
      availableBadge: (available, max) => `${available} of ${max} available`,
      btnShareAvailable: 'Share Pastoral Key with a Parishioner or Sick Person',
      btnShareEmpty: 'Pastoral Quotas Exhausted',
      personalNote: 'Pastoral Ministry is dedicated to your parish. If you personally wish to generate keys for your family or contribute to the Missionary Fund, you may undertake a Custodian commitment.',
      btnUpgrade: '[ Activate Family Custody ($10/mo) ]',
      btnCommit: '[ Commit as Custodian ($10/mo — 15 keys) ]',
      tierCommunityBtn: '[ Activate Family Custody ($10/mo) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Family Accompaniment Keys (${available} of ${max} available)`,
      badge: 'Active Titular Custody',
      availableBadge: (available, max) => `${available} of ${max} available`,
      quotaLabel: 'Fraternal Keys for Family Members',
      quotaStats: (redeemed, max) => `${redeemed} shared / ${max} total`,
      directUseReminder: 'Those who receive your keys enjoy all the altar graces without generating derivative keys.',
      btnShare: 'Share Accompaniment Key with a Family Member',
      btnShareEmpty: 'Accompaniment Quotas Exhausted',
      missionaryTitle: 'Missionary Patronage & Fraternal Fund',
      missionarySubtitle: 'Communion with Suffering Churches',
      missionaryDesc: 'Offer part of your key quotas to the Fraternal Fund to sustain the altars of brothers and sisters in active war and humanitarian emergency zones (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      missionaryReflection: 'Every key you offer to the Fraternal Fund silently ignites guided prayer and vigil for a brother or sister suffering under the rigor of trial.',
      donateLabel: 'Number of keys to offer:',
      availableOf: (available) => `of ${available} key(s) available`,
      btnDonate: '[ Offer to the Fraternal Fund ]',
      donating: 'Offering in progress...',
      donateSuccess: (count) => `You have offered ${count} key(s) to the Fraternal Fund! May God multiply your liturgical charity.`,
    },
    pastoralBenefits: {
      keys15: 'Immediate delivery of 15 Fraternal Keys to enable all features for family and friends without them paying or registering.',
      votiveLamp: 'Perpetual Votive Lamp lit on the Altar and featured presence in the community.',
      sacredArt: 'Daily high-definition Sacred Art download (1080x2400 px) for WhatsApp/Instagram stories and access to the monthly Open Textile Workshop.',
      fraternalFund: 'Support for the Fraternal Fund for countries facing humanitarian crises.',
    },
    offlineSanctuary: {
      title: 'Offline Sanctuary',
      desc: 'Locally store modular audio tracks of the Holy Rosary, Divine Mercy Chaplet, the 12 Catechism prayers, and 5 Psalms on your device memory.',
      btnSave: '[ 📥 Save Prayers and Audios Offline (~3 MB) ]',
      saving: 'Saving audios and prayers...',
      savedBadge: '✓ Available 100% offline',
      updateBtn: 'Update',
      benefit: 'Offline Sanctuary: Prayers and audios available 100% offline',
    },
  },
  pt: {
    countriesList: 'Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela',
    connecting: 'Conectando...',
    shareTitle: 'LumenPax · Chave de Custódia',
    shareMessage: 'Compartilho com você uma chave de custódia para acompanhar este altar em oração:',
    shareFallbackCopied: 'Link de convite copiado para a área de transferência.',
    altarModal: {
      badge: 'LumenPax · Comunhão Fraterna',
      title: 'Seu Altar está Plenamente Sustentado pela Caridade Fraterna',
      message: 'Por você estar em uma região em conflito ou emergência humanitária, você dispõe de acesso total e irrestrito a todas as ferramentas do LumenPax: acompanhamento em áudio coral do Santo Rosário (mesmo com a tela bloqueada), lâmpada votiva contínua e arte sacra. Você não precisa fazer contribuições financeiras, doações nem assumir compromissos de custódia para rezar plenamente.',
      btnAction: '[ Entrar em Oração ]',
    },
    variantA: {
      badge: 'Compromisso Fraterno',
      title: 'Compromisso de Custódio',
      description: 'Ao assumir a custódia do LumenPax, você não apenas sustenta este santuário e compartilha chaves com os seus: sua generosidade se torna um ato vivo de caridade cristã que sustenta gratuitamente o altar de irmãos em territórios sob guerra, perseguição e emergência humanitária. Graças ao seu compromisso, eles acessam de forma livre todas as ferramentas de oração.',
      benefitsHeader: 'Pilares e Benefícios do Compromisso de Custódio:',
      pastoralBenefits: {
        keys15: 'Entrega imediata de 15 Chaves Fraternas para habilitar todas as funções a familiares e amigos sem que eles paguem nem se cadastrem.',
        votiveLamp: 'Lâmpada Votiva perpetuamente acesa no Altar e presença de destaque na comunidade.',
        sacredArt: 'Download diário de Arte Sacra em alta definição (1080x2400 px) para status de WhatsApp/Instagram e acesso ao Workshop Têxtil Aberto mensal.',
        fraternalFund: 'Sustento do Fundo Fraterno para países em crise humanitária.',
      },
      missionary: 'Sustento do Fundo Fraterno para países em crise humanitária.',
      familyKeys: 'Entrega imediata de 15 Chaves Fraternas para habilitar todas as funções a familiares e amigos sem que eles paguem nem se cadastrem.',
      devotional: 'Devocionário Pessoal (Alvorecer e Entardecer): Modo de leitura imersiva com letras grandes e orações prediletas para a manhã e a noite.',
      closedCircles: 'Criação de Círculos Fechados de Oração para compartilhar de forma privada.',
      candle: 'Lâmpada Votiva perpetuamente acesa no Altar e presença de destaque na comunidade.',
      audio: 'Acompanhamento coral assistido em segundo plano para o Santo Rosário.',
      intentions: 'Até 3 intenções simultâneas em oração permanente no seu altar.',
      media: 'Download diário de Arte Sacra em alta definição (1080x2400 px) para status de WhatsApp/Instagram e acesso ao Workshop Têxtil Aberto mensal.',
      planTitle: 'Custódio de Fraternidade — $10 USD / mês',
      planBadge: 'Sustento & Comunhão',
      planDesc: 'Oferta voluntária para sustentação do santuário, do Fundo Fraterno e da oração comunitária.',
      planKeys: '15 Chaves Fraternas de Acompanhamento',
      btnCommit: '[ Comprometer-me como Custódio de Fraternidade ($10 USD / mês) ]',
      tierCommunityTitle: 'Custódio de Fraternidade — $10 USD / mês',
      tierCommunityBadge: 'Sustento & Comunhão',
      tierCommunityDesc: 'Oferta voluntária para sustentação do santuário, do Fundo Fraterno e da oração comunitária.',
      tierCommunityKeys: '15 Chaves Fraternas de Acompanhamento',
      btn10: '[ Comprometer-me como Custódio de Fraternidade ($10 USD / mês) ]',
    },
    variantB: {
      badge: 'Fondo Fraterno Activo',
      freeAccess: 'Acesso Pleno & 100% Livre',
      title: 'Seu Altar está Sustentado pela Comunhão Fraterna',
      description: 'Você desfruta de acesso livre ao Áudio Coral, Lâmpada Contínua e Devocionário. Este benefício é um dom de uso pessoal direto e não inclui a geração de chaves para terceiros.',
      upgradeQuestion: 'Deseja apadrinhar outros ou compartilhar chaves com sua família?',
      optionalCustody: 'Este altar é sustentado pela bondade de custódios de outros países. Se em algum momento sua condição permitir e você desejar assumir uma custódia voluntária para gerar chaves próprias e compartilhá-las com seus familiares, sinta-se livre para fazê-lo.',
      benefitFamily: 'Habilita 15 chaves de uso direto para sua família',
      benefitMissionary: 'Permite doar chaves ao Fundo Fraterno para países em guerra.',
      btnUpgrade: '[ Assumir Compromisso de Custódio para Compartilhar Chaves ]',
      btnCommit: '[ Comprometer-me como Custódio ($10/mês — 15 chaves) ]',
      btn10: '[ Comprometer-me como Custódio ($10/mês — 15 chaves) ]',
    },
    variantC: {
      badge: 'Uso Direto Paroquial',
      panelTitle: (available, max) => `Chaves Pastorais Paroquiais (${available} de ${max} disponíveis)`,
      panelClarification: 'Chaves de uso direto para os fiéis e enfermos da sua comunidade (quem as recebe não gera subchaves).',
      quotaLabel: 'Cotas Pastorais Paroquiais',
      quotaStats: (redeemed, max) => `${redeemed} compartilhadas / ${max} totais`,
      availableBadge: (available, max) => `${available} de ${max} disponíveis`,
      btnShareAvailable: 'Compartilhar Chave Pastoral com um Fiel ou Enfermo',
      btnShareEmpty: 'Cotas Pastorais Esgotadas',
      personalNote: 'O Ministério Pastoral é dedicado à sua paróquia. Se a título pessoal deseja gerar chaves para sua família ou apoiar o Fundo Missionário, você pode assumir um compromisso de Custódio.',
      btnUpgrade: '[ Ativar Custódia Familiar ($10/mês) ]',
      btnCommit: '[ Comprometer-me como Custódio ($10/mês — 15 chaves) ]',
      tierCommunityBtn: '[ Ativar Custódia Familiar ($10/mês) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chaves de Acompanhamento Familiar (${available} de ${max} disponíveis)`,
      badge: 'Custódia Titular Activa',
      availableBadge: (available, max) => `${available} de ${max} disponíveis`,
      quotaLabel: 'Chaves Fraternas para Familiares',
      quotaStats: (redeemed, max) => `${redeemed} compartilhadas / ${max} totais`,
      directUseReminder: 'Aqueles que recebem suas chaves têm acesso a todas as graças do altar sem gerar chaves derivadas.',
      btnShare: 'Compartilhar Chave de Acompanhamento com um Familiar',
      btnShareEmpty: 'Cotas de Acompanhamento Esgotadas',
      missionaryTitle: 'Mecenato Missionário & Fundo Fraterno',
      missionarySubtitle: 'Comunhão com Igrejas Sofredoras',
      missionaryDesc: 'Ofereça parte das suas cotas de chaves ao Fundo Fraterno para sustentar o altar de irmãos em países em guerra ativa e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      missionaryReflection: 'Cada chave que você oferta ao Fundo Fraterno acende silenciosamente a oração guiada e a vigília para um irmão que hoje sofre sob o rigor da provação.',
      donateLabel: 'Quantidade de chaves a doar:',
      availableOf: (available) => `de ${available} chave(s) disponíveis`,
      btnDonate: '[ Doar ao Fundo Fraterno ]',
      donating: 'Doando...',
      donateSuccess: (count) => `Você doou ${count} chave(s) ao Fundo Fraterno! Que Deus multiplique sua caridade litúrgica.`,
    },
    pastoralBenefits: {
      keys15: 'Entrega imediata de 15 Chaves Fraternas para habilitar todas as funções a familiares e amigos sem que eles paguem nem se cadastrem.',
      votiveLamp: 'Lâmpada Votiva perpetuamente acesa no Altar e presença de destaque na comunidade.',
      sacredArt: 'Download diário de Arte Sacra em alta definição (1080x2400 px) para status de WhatsApp/Instagram e acesso ao Workshop Têxtil Aberto mensal.',
      fraternalFund: 'Sustento do Fundo Fraterno para países em crise humanitária.',
    },
    offlineSanctuary: {
      title: 'Santuário sem Conexão (Offline)',
      desc: 'Armazene localmente as faixas de áudio modulares do Rosário, Terço da Misericórdia, 12 orações do Catecismo e 5 Salmos no dispositivo.',
      btnSave: '[ 📥 Guardar Orações e Áudios sem Conexão (~3 MB) ]',
      saving: 'Guardando áudios e orações...',
      savedBadge: '✓ Disponível 100% sem internet',
      updateBtn: 'Atualizar',
      benefit: 'Santuário sem Conexão: Orações e áudios disponíveis 100% sem internet',
    },
  },
  it: {
    countriesList: 'Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela',
    connecting: 'Connessione in corso...',
    shareTitle: 'LumenPax · Chiave di Custodia',
    shareMessage: 'Condivido con te una chiave di custodia per accompagnare questo altare in preghiera:',
    shareFallbackCopied: 'Link di invito copiato negli appunti per la condivisione.',
    altarModal: {
      badge: 'LumenPax · Comunione Fraterna',
      title: 'Il tuo Altare è Pienamente Sostenuto dalla Carità Fraterna',
      message: 'Trovandoti in una zona colpita da conflitto o emergenza umanitaria, hai accesso totale e illimitato a tutti gli strumenti di LumenPax: accompagnamento audio corale del Santo Rosario (anche a schermo bloccato), lampada votiva perpetua e arte sacra. Non è richiesto alcun contributo economico, donazione o impegno di custodia per pregare in pienezza.',
      btnAction: '[ Entra in Preghiera ]',
    },
    variantA: {
      badge: 'Impegno Fraterno',
      title: 'Impegno di Custode',
      description: 'Assumendo la custodia di LumenPax, non solo sostieni questo santuario e condividi chiavi con i tuoi cari: la tua generosità diventa un atto vivo di carità cristiana che sostiene gratuitamente l\'altare di fratelli in terre colpite da guerra, persecuzione ed emergenza umanitaria. Grazie al tuo impegno, essi accedono liberamente a tutti gli strumenti di preghiera.',
      benefitsHeader: 'Pilastri e Benefici dell\'Impegno di Custode:',
      pastoralBenefits: {
        keys15: 'Consegna immediata di 15 Chiavi Fraterne per abilitare tutte le funzioni a familiari e amici senza pagamento né registrazione.',
        votiveLamp: 'Lampada Votiva perpetuamente accesa sull\'Altare e presenza in rilievo nella comunità.',
        sacredArt: 'Download quotidiano di Arte Sacra in alta definizione (1080x2400 px) per gli stati di WhatsApp/Instagram e accesso al Laboratorio Tessile Aperto mensile.',
        fraternalFund: 'Sostegno del Fondo Fraterno per i paesi in crisi umanitaria.',
      },
      missionary: 'Sostegno del Fondo Fraterno per i paesi in crisi umanitaria.',
      familyKeys: 'Consegna immediata di 15 Chiavi Fraterne per abilitare tutte le funzioni a familiari e amici senza pagamento né registrazione.',
      devotional: 'Devozionario Personale (Alba e Tramonto): Modalità di lettura immersiva a grandi caratteri e preghiere predilette per il mattino e la sera.',
      closedCircles: 'Creazione di Cerchi Chiusi di Preghiera da condividere privatamente.',
      candle: 'Lampada Votiva perpetuamente accesa sull\'Altare e presenza in rilievo nella comunità.',
      audio: 'Accompagnamento corale assistito in sottofondo per il Santo Rosario.',
      intentions: 'Fino a 3 intenzioni simultanee in preghiera permanente sul tuo altare.',
      media: 'Download quotidiano di Arte Sacra in alta definizione (1080x2400 px) per gli stati di WhatsApp/Instagram e accesso al Laboratorio Tessile Aperto mensile.',
      planTitle: 'Custodio de Fraternidad — $10 USD / mese',
      planBadge: 'Sostegno & Comunione',
      planDesc: 'Offerta volontaria per il sostegno del santuario, del Fondo Fraterno e della comunione in preghiera.',
      planKeys: '15 Chiavi Fraterne di Accompagnamento',
      btnCommit: '[ Impegnarmi come Custode di Fraternità ($10 USD / mese) ]',
      tierCommunityTitle: 'Custodio de Fraternidad — $10 USD / mese',
      tierCommunityBadge: 'Sostegno & Comunione',
      tierCommunityDesc: 'Offerta volontaria per il sostegno del santuario, del Fondo Fraterno e della comunione in preghiera.',
      tierCommunityKeys: '15 Chiavi Fraterne di Accompagnamento',
      btn10: '[ Impegnarmi come Custode di Fraternità ($10 USD / mese) ]',
    },
    variantB: {
      badge: 'Fondo Fraterno Attivo',
      freeAccess: 'Accesso Pieno & 100% Libero',
      title: 'Il tuo Altare è Sostenuto dalla Comunione Fraterna',
      description: 'Goditi l\'accesso libero all\'Audio Corale, alla Lampada Continua e al Devozionario. Questo beneficio è un dono a uso personale diretto e non include la generazione di chiavi per terzi.',
      upgradeQuestion: 'Desideri fare da padrino ad altri o condividere chiavi con la tua famiglia?',
      optionalCustody: 'Questo altare è sostenuto dalla bontà dei custodi di altri paesi. Se in qualsiasi momento la tua situazione lo permetterà e desideri assumere una custodia volontaria per generare chiavi proprie e condividerle con i tuoi familiari, puoi farlo liberamente.',
      benefitFamily: 'Abilita 15 chiavi di uso diretto per la tua famiglia',
      benefitMissionary: 'Permette di offrire chiavi al Fondo Fraterno per i paesi in guerra.',
      btnUpgrade: '[ Assumi l\'Impegno di Custode per Condividere Chiavi ]',
      btnCommit: '[ Impegnarmi come Custode ($10/mese — 15 chiavi) ]',
      btn10: '[ Impegnarmi come Custode ($10/mese — 15 chiavi) ]',
    },
    variantC: {
      badge: 'Uso Diretto Parrocchiale',
      panelTitle: (available, max) => `Chiavi Pastorali Parrocchiali (${available} di ${max} disponibili)`,
      panelClarification: 'Chiavi di uso diretto per i fedeli e i malati della tua comunità (chi le riceve non genera sotto-chiavi).',
      quotaLabel: 'Quote Pastorali Parrocchiali',
      quotaStats: (redeemed, max) => `${redeemed} condivise / ${max} totali`,
      availableBadge: (available, max) => `${available} di ${max} disponibili`,
      btnShareAvailable: 'Condividi Chiave Pastorale con un Fedele o Malato',
      btnShareEmpty: 'Quote Pastorali Esaurite',
      personalNote: 'Il Ministero Pastorale è dedicato alla tua parrocchia. Se a titolo personale desideri generare chiavi per la tua famiglia o sostenere il Fondo Missionario, puoi assumere un impegno di Custode.',
      btnUpgrade: '[ Attiva Custodia Familiare ($10/mese) ]',
      btnCommit: '[ Impegnarmi come Custode ($10/mese — 15 chiavi) ]',
      tierCommunityBtn: '[ Attiva Custodia Familiare ($10/mese) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chiavi di Accompagnamento Familiare (${available} di ${max} disponibili)`,
      badge: 'Custodia Titolare Attiva',
      availableBadge: (available, max) => `${available} di ${max} disponibili`,
      quotaLabel: 'Chiavi Fraterne per Familiari',
      quotaStats: (redeemed, max) => `${redeemed} condivise / ${max} totali`,
      directUseReminder: 'Chi riceve le tue chiavi accede a tutti i doni dell\'altare senza generare ulteriori chiavi.',
      btnShare: 'Condividi Chiave di Accompagnamento con un Familiare',
      btnShareEmpty: 'Quote di Accompagnamento Esaurite',
      missionaryTitle: 'Mecenatismo Missionario & Fondo Fraterno',
      missionarySubtitle: 'Comunione con le Chiese Sofferenti',
      missionaryDesc: 'Dona parte delle tue quote di chiavi al Fondo Fraterno per sostenere l\'altare di fratelli in paesi in guerra attiva e crisi umanitaria (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      missionaryReflection: 'Ogni chiave che doni al Fondo Fraterno accende silenziosamente la preghiera guidata e la veglia per un fratello che oggi soffre sotto il rigore della prova.',
      donateLabel: 'Numero di chiavi da donare:',
      availableOf: (available) => `di ${available} chiave(i) disponibili`,
      btnDonate: '[ Dona al Fondo Fraterno ]',
      donating: 'Donazione in corso...',
      donateSuccess: (count) => `Hai donato ${count} chiave(i) al Fondo Fraterno! Che Dio moltiplichi la tua carità liturgica.`,
    },
    pastoralBenefits: {
      keys15: 'Consegna immediata di 15 Chiavi Fraterne per abilitare tutte le funzioni a familiari e amici senza pagamento né registrazione.',
      votiveLamp: 'Lampada Votiva perpetuamente accesa sull\'Altare e presenza in rilievo nella comunità.',
      sacredArt: 'Download quotidiano di Arte Sacra in alta definizione (1080x2400 px) per gli stati di WhatsApp/Instagram e accesso al Laboratorio Tessile Aperto mensile.',
      fraternalFund: 'Sostegno del Fondo Fraterno per i paesi in crisi umanitaria.',
    },
    offlineSanctuary: {
      title: 'Santuario Senza Connessione (Offline)',
      desc: 'Memorizza localmente le tracce audio modulari del Rosario, Coroncina, 12 preghiere del Catechismo e 5 Salmi sul tuo dispositivo.',
      btnSave: '[ 📥 Salva Preghiere e Audio Senza Connessione (~3 MB) ]',
      saving: 'Salvataggio di audio e preghiere...',
      savedBadge: '✓ Disponibile 100% senza internet',
      updateBtn: 'Aggiorna',
      benefit: 'Santuario Senza Connessione: Preghiere e audio disponibili al 100% senza internet',
    },
  },
  fr: {
    countriesList: 'Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela',
    connecting: 'Connexion en cours...',
    shareTitle: 'LumenPax · Clé de Custodie',
    shareMessage: 'Je partage avec vous une clé de custodie pour accompagner cet autel en prière :',
    shareFallbackCopied: 'Lien d\'invitation copié dans le presse-papiers pour le partage.',
    altarModal: {
      badge: 'LumenPax · Communion Fraternelle',
      title: 'Votre Autel est Pleinement Soutenu par la Charité Fraternelle',
      message: 'Parce que vous vous trouvez dans une région en conflit ou en situation d\'urgence humanitaire, vous bénéficiez d\'un accès total et sans restriction à tous les outils de LumenPax : accompagnement en audio choral du Saint Rosaire (même écran verrouillé), lampe votive perpétuelle et art sacré. Aucun apport financier, don ou engagement de custodie n\'est requis pour prier en plénitude.',
      btnAction: '[ Entrer en Prière ]',
    },
    variantA: {
      badge: 'Engagement Fraternel',
      title: 'Engagement de Custode',
      description: 'En assumant la custodie de LumenPax, vous ne soutenez pas seulement ce sanctuaire et ne partagez pas seulement des clés avec les vôtres : votre générosité devient un acte vivant de charité chrétienne qui soutient gratuitement l\'autel de frères dans des territoires en guerre, sous la persécution et en urgence humanitaire. Grâce à votre engagement, ils accèdent librement à tous les outils de prière.',
      benefitsHeader: 'Piliers et Bienfaits de l\'Engagement de Custode :',
      pastoralBenefits: {
        keys15: 'Remise immédiate de 15 Clés Fraternelles pour ouvrir toutes les fonctionnalités à vos proches et amis sans paiement ni inscription.',
        votiveLamp: 'Lampe Votive perpétuellement allumée sur l\'Autel et présence remarquée dans la communauté.',
        sacredArt: 'Téléchargement quotidien d\'Art Sacré en haute définition (1080x2400 px) pour statuts WhatsApp/Instagram et accès à l\'Atelier Textile Ouvert mensuel.',
        fraternalFund: 'Soutien du Fonds Fraternel pour les pays en crise humanitaire.',
      },
      missionary: 'Soutien du Fonds Fraternel pour les pays en crise humanitaire.',
      familyKeys: 'Remise immédiate de 15 Clés Fraternelles pour ouvrir toutes les fonctionnalités à vos proches et amis sans paiement ni inscription.',
      devotional: 'Dévotionnaire Personnel (Aube et Crépuscule) : Mode de lecture immersive en grands caractères avec prières choisies pour le matin et le soir.',
      closedCircles: 'Création de Cercles Fermés de Prière à partager en toute intimité.',
      candle: 'Lampe Votive perpétuellement allumée sur l\'Autel et présence remarquée dans la communauté.',
      audio: 'Accompagnement choral assisté en arrière-plan pour le Saint Rosaire.',
      intentions: 'Jusqu\'à 3 intentions simultanées en prière permanente sur votre autel.',
      media: 'Téléchargement quotidien d\'Art Sacré en haute définition (1080x2400 px) pour statuts WhatsApp/Instagram et accès à l\'Atelier Textile Ouvert mensuel.',
      planTitle: 'Custodio de Fraternidad — 10 $ USD / mois',
      planBadge: 'Soutien & Communion',
      planDesc: 'Offrande volontaire pour le soutien du sanctuaire, le Fonds Fraternel et la communion de prière.',
      planKeys: '15 Clés Fraternelles d\'Accompagnement',
      btnCommit: '[ M\'engager comme Custode de Fraternité (10 $ USD / mois) ]',
      tierCommunityTitle: 'Custodio de Fraternidad — 10 $ USD / mois',
      tierCommunityBadge: 'Soutien & Communion',
      tierCommunityDesc: 'Offrande volontaire pour le soutien du sanctuaire, le Fonds Fraternel et la communion de prière.',
      tierCommunityKeys: '15 Clés Fraternelles d\'Accompagnement',
      btn10: '[ M\'engager comme Custode de Fraternité (10 $ USD / mois) ]',
    },
    variantB: {
      badge: 'Fonds Fraternel Actif',
      freeAccess: 'Accès Total & 100% Libre',
      title: 'Votre Autel est Soutenu par la Communion Fraternelle',
      description: 'Vous bénéficiez d\'un accès libre à l\'Audio Choral, à la Lampe Continue et au Dévotionnaire. Ce bienfait est un don d\'usage personnel direct et n\'inclut pas la création de clés pour des tiers.',
      upgradeQuestion: 'Désirez-vous parrainer d\'autres fidèles ou partager des clés avec votre famille ?',
      optionalCustody: 'Cet autel est soutenu par la bonté des custodes d\'autres pays. Si à tout moment votre situation vous le permet et que vous souhaitez souscrire une custodie volontaire pour générer vos propres clés et les partager avec vos proches, vous pouvez le faire librement.',
      benefitFamily: 'Permet d\'activer 15 clés d\'usage direct pour votre famille',
      benefitMissionary: 'Permet d\'offrir des clés au Fonds Fraternel pour les pays en guerre.',
      btnUpgrade: '[ Assumer l\'Engagement de Custode pour Partager des Clés ]',
      btnCommit: '[ M\'engager comme Custode (10 $/mois — 15 clés) ]',
      btn10: '[ M\'engager comme Custode (10 $/mois — 15 clés) ]',
    },
    variantC: {
      badge: 'Usage Direct Paroissial',
      panelTitle: (available, max) => `Clés Pastorales Paroissiales (${available} sur ${max} disponibles)`,
      panelClarification: 'Clés d\'usage direct pour les fidèles et les malades de votre communauté (les bénéficiaires ne génèrent pas de sous-clés).',
      quotaLabel: 'Quotas Pastoraux Paroissiaux',
      quotaStats: (redeemed, max) => `${redeemed} partagées / ${max} au total`,
      availableBadge: (available, max) => `${available} sur ${max} disponibles`,
      btnShareAvailable: 'Partager une Clé Pastorale avec un Fidèle ou Malade',
      btnShareEmpty: 'Quotas Pastoraux Épuisés',
      personalNote: 'Le Ministère Pastoral est dédié à votre paroisse. Si à titre personnel vous désirez générer des clés pour votre famille ou soutenir le Fonds Missionnaire, vous pouvez assumer un engagement de Custode.',
      btnUpgrade: '[ Activer la Custodie Familiale (10 $/mois) ]',
      btnCommit: '[ M\'engager comme Custode (10 $/mois — 15 clés) ]',
      tierCommunityBtn: '[ Activer la Custodie Familiale (10 $/mois) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Clés d\'Accompagnement Familial (${available} sur ${max} disponibles)`,
      badge: 'Custodie Titulaire Active',
      availableBadge: (available, max) => `${available} sur ${max} disponibles`,
      quotaLabel: 'Clés Fraternelles pour les Proches',
      quotaStats: (redeemed, max) => `${redeemed} partagées / ${max} au total`,
      directUseReminder: 'Ceux qui reçoivent vos clés accèdent à toutes les grâces de l\'autel sans générer de clés dérivées.',
      btnShare: 'Partager une Clé d\'Accompagnement avec un Proche',
      btnShareEmpty: 'Quotas d\'Accompagnement Épuisés',
      missionaryTitle: 'Mécénat Missionnaire & Fonds Fraternel',
      missionarySubtitle: 'Communion avec les Églises Souffrantes',
      missionaryDesc: 'Offrez une partie de vos quotas de clés au Fonds Fraternel pour soutenir l\'autel de frères dans les pays en guerre et crise humanitaire (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      missionaryReflection: 'Chaque clé que vous offrez au Fonds Fraternel allume silencieusement la prière guidée et la vigile pour un frère qui souffre aujourd\'hui sous la rigueur de l\'épreuve.',
      donateLabel: 'Nombre de clés à offrir :',
      availableOf: (available) => `sur ${available} clé(s) disponible(s)`,
      btnDonate: '[ Faire une Offrande au Fonds Fraternel ]',
      donating: 'Offrande en cours...',
      donateSuccess: (count) => `Vous avez offert ${count} clé(s) au Fonds Fraternel ! Que Dieu bénisse votre charité liturgique.`,
    },
    pastoralBenefits: {
      keys15: 'Remise immédiate de 15 Clés Fraternelles pour ouvrir toutes les fonctionnalités à vos proches et amis sans paiement ni inscription.',
      votiveLamp: 'Lampe Votive perpétuellement allumée sur l\'Autel et présence remarquée dans la communauté.',
      sacredArt: 'Téléchargement quotidien d\'Art Sacré en haute définition (1080x2400 px) pour statuts WhatsApp/Instagram et accès à l\'Atelier Textile Ouvert mensuel.',
      fraternalFund: 'Soutien du Fonds Fraternel pour les pays en crise humanitaire.',
    },
    offlineSanctuary: {
      title: 'Sanctuaire Hors Ligne (Offline)',
      desc: 'Stockez localement les pistes audio modulaires du Rosaire, Chapelet, 12 prières du Catéchisme et 5 Psaumes sur votre appareil.',
      btnSave: '[ 📥 Enregistrer Prières et Audios Hors Ligne (~3 Mo) ]',
      saving: 'Enregistrement des audios et prières...',
      savedBadge: '✓ Disponible 100% sans internet',
      updateBtn: 'Mettre à jour',
      benefit: 'Sanctuaire Hors-Ligne : Prières et audios disponibles 100% sans internet',
    },
  },
  pl: {
    countriesList: 'Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela',
    connecting: 'Łączenie...',
    shareTitle: 'LumenPax · Klucz Kustosza',
    shareMessage: 'Dzielę się z Tobą kluczem kustosza, aby towarzyszyć temu ołtarzowi w modlitwie:',
    shareFallbackCopied: 'Link z zaproszeniem został skopiowany do schowka.',
    altarModal: {
      badge: 'LumenPax · Wspólnota Braterska',
      title: 'Twój Ołtarz jest w Pełni Podtrzymywany przez Braterską Miłość',
      message: 'Ponieważ znajdujesz się w rejonie objętym konfliktem zbrojnym lub kryzysem humanitarnym, masz pełny i nieograniczony dostęp do wszystkich narzędzi LumenPax: chóralnego towarzyszenia audio w Świętym Różańcu (nawet przy zablokowanym ekranie), wiecznej lampki wotywnej i sztuki sakralnej. Nie wymaga się od Ciebie żadnych wpłat, darowizn ani podejmowania zobowiązań kustosza, by modlić się w pełni.',
      btnAction: '[ Wejdź w Modlitwę ]',
    },
    variantA: {
      badge: 'Zobowiązanie Braterskie',
      title: 'Zobowiązanie Kustosza',
      description: 'Podejmując kustodię LumenPax, nie tylko wspierasz to sanktuarium i dzielisz się kluczami z bliskimi: twoja hojność staje się żywym aktem chrześcijańskiej miłości, która bezpłatnie podtrzymuje ołtarz braci na terenach ogarniętych wojną, prześladowaniami i kryzysem humanitarnym. Dzięki twojemu zaangażowaniu uzyskują oni wolny dostęp do wszystkich narzędzi modlitwy.',
      benefitsHeader: 'Filary i Owoce Zobowiązania Kustosza:',
      pastoralBenefits: {
        keys15: 'Natychmiastowe przekazanie 15 Braterskich Kluczy, aby odblokować wszystkie funkcje dla rodziny i przyjaciół bez opłat i rejestracji.',
        votiveLamp: 'Wieczna Lampka Wotywna płonąca na Ołtarzu i wyróżniona obecność we wspólnocie.',
        sacredArt: 'Codzienne pobieranie Sztuki Sakralnej w wysokiej rozdzielczości (1080x2400 px) na statusy WhatsApp/Instagram oraz dostęp do comiesięcznych Otwartych Warsztatów Tekstylnych.',
        fraternalFund: 'Wsparcie Funduszu Braterskiego dla krajów dotkniętych kryzysem humanitarnym.',
      },
      missionary: 'Wsparcie Funduszu Braterskiego dla krajów dotkniętych kryzysem humanitarnym.',
      familyKeys: 'Natychmiastowe przekazanie 15 Braterskich Kluczy, aby odblokować wszystkie funkcje dla rodziny i przyjaciół bez opłat i rejestracji.',
      devotional: 'Osobisty Modlitewnik (Świt i Zmierzch): Tryb immersyjnego czytania dużą czcionką z ulubionymi modlitwami na rano i wieczór.',
      closedCircles: 'Tworzenie Zamkniętych Kręgów Modlitewnych do prywatnego dzielenia się.',
      candle: 'Wieczna Lampka Wotywna płonąca na Ołtarzu i wyróżniona obecność we wspólnocie.',
      audio: 'Chóralne towarzyszenie w tle w Świętym Różańcu.',
      intentions: 'Do 3 jednoczesnych intencji w stałej modlitwie na twoim ołtarzu.',
      media: 'Codzienne pobieranie Sztuki Sakralnej w wysokiej rozdzielczości (1080x2400 px) na statusy WhatsApp/Instagram oraz dostęp do comiesięcznych Otwartych Warsztatów Tekstylnych.',
      planTitle: 'Custodio de Fraternidad — 10 USD / mies.',
      planBadge: 'Podtrzymanie & Komunia',
      planDesc: 'Dobrowolna ofiara na podtrzymanie sanktuarium, Funduszu Braterskiego i komunii modlitewnej.',
      planKeys: '15 Braterskich Kluczy Towarzyszenia',
      btnCommit: '[ Zobowiąż się jako Kustosz Braterstwa (10 USD / mies.) ]',
      tierCommunityTitle: 'Custodio de Fraternidad — 10 USD / mies.',
      tierCommunityBadge: 'Podtrzymanie & Komunia',
      tierCommunityDesc: 'Dobrowolna ofiara na podtrzymanie sanktuarium, Funduszu Braterskiego i komunii modlitewnej.',
      tierCommunityKeys: '15 Braterskich Kluczy Towarzyszenia',
      btn10: '[ Zobowiąż się jako Kustosz Braterstwa (10 USD / mies.) ]',
    },
    variantB: {
      badge: 'Fundusz Braterski Aktywny',
      freeAccess: 'Pełny i w 100% Wolny Dostęp',
      title: 'Twój Ołtarz jest Podtrzymywany przez Wspólnotę Braterską',
      description: 'Cieszysz się darmowym dostępem do Audio Chóralnego, Wiecznej Lampki i Modlitewnika. Ten dar jest przeznaczony do bezpośredniego użytku osobistego i nie obejmuje tworzenia kluczy dla innych.',
      upgradeQuestion: 'Czy pragniesz wspierać innych lub dzielić się kluczami z rodziną?',
      optionalCustody: 'Ten ołtarz jest podtrzymywany dzięki dobroci kustoszów z innych krajów. Jeśli kiedykolwiek Twoje możliwości na to pozwolą i zechcesz podjąć dobrowolną kustodię, aby wygenerować własne klucze i podzielić się nimi z rodziną, możesz to uczynić w pełni swobodnie.',
      benefitFamily: 'Umożliwia 15 kluczy bezpośredniego użytku dla Twojej rodziny',
      benefitMissionary: 'Pozwala ofiarować klucze do Funduszu Braterskiego dla krajów ogarniętych wojną.',
      btnUpgrade: '[ Podejmij Zobowiązanie Kustosza, aby Dzielić się Kluczami ]',
      btnCommit: '[ Zobowiąż się jako Kustosz ($10/miesiąc — 15 kluczy) ]',
      btn10: '[ Zobowiąż się jako Kustosz ($10/miesiąc — 15 kluczy) ]',
    },
    variantC: {
      badge: 'Bezpośredni Użytek Parafialny',
      panelTitle: (available, max) => `Parafialne Klucze Duszpasterskie (${available} z ${max} dostępnych)`,
      panelClarification: 'Klucze do bezpośredniego użytku dla wiernych i chorych Twojej wspólnoty (odbiorcy nie generują podkluczy).',
      quotaLabel: 'Pule Duszpasterstwa Parafialnego',
      quotaStats: (redeemed, max) => `${redeemed} przekazanych / ${max} łącznie`,
      availableBadge: (available, max) => `${available} z ${max} dostępnych`,
      btnShareAvailable: 'Przekaż Klucz Duszpasterski Parafianinowi lub Choremu',
      btnShareEmpty: 'Pula Duszpasterska Wykorzystana',
      personalNote: 'Posługa duszpasterska jest dedykowana Twojej parafii. Jeśli osobiście pragniesz generować klucze dla rodziny lub wesprzeć Fundusz Misyjny, możesz podjąć zobowiązanie Kustosza.',
      btnUpgrade: '[ Aktywuj Kustodię Rodzinną ($10/miesiąc) ]',
      btnCommit: '[ Zobowiąż się jako Kustosz ($10/miesiąc — 15 kluczy) ]',
      tierCommunityBtn: '[ Aktywuj Kustodię Rodzinną ($10/miesiąc) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Klucze Towarzyszenia Rodzinnego (${available} z ${max} dostępnych)`,
      badge: 'Aktywna Kustodia Tytularna',
      availableBadge: (available, max) => `${available} z ${max} dostępnych`,
      quotaLabel: 'Braterskie Klucze dla Rodziny',
      quotaStats: (redeemed, max) => `${redeemed} przekazanych / ${max} łącznie`,
      directUseReminder: 'Osoby, które otrzymują Twoje klucze, korzystają ze wszystkich łask ołtarza, nie generując kluczy pochodnych.',
      btnShare: 'Podziel się Kluczem Towarzyszenia z Bliskim',
      btnShareEmpty: 'Pula Towarzyszenia Wykorzystana',
      missionaryTitle: 'Mecenat Misyjny & Fundusz Braterski',
      missionarySubtitle: 'Komunia z Kościołami Cierpiącymi',
      missionaryDesc: 'Ofiaruj część swoich kluczy do Funduszu Braterskiego, aby podtrzymać ołtarz braci w krajach ogarniętych wojną i kryzysem humanitarnym (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      missionaryReflection: 'Każdy klucz, który ofiarujesz do Funduszu Braterskiego, po cichu rozpala modlitwę prowadzoną i czuwanie dla brata, który cierpi dziś pod ciężarem próby.',
      donateLabel: 'Liczba kluczy do ofiarowania:',
      availableOf: (available) => `z ${available} dostępnych kluczy`,
      btnDonate: '[ Ofiaruj do Funduszu Braterskiego ]',
      donating: 'Składanie ofiary...',
      donateSuccess: (count) => `Ofiarowałeś ${count} klucz(y) do Funduszu Braterskiego! Niech Bóg pomnoży Twoją miłość liturgiczną.`,
    },
    pastoralBenefits: {
      keys15: 'Natychmiastowe przekazanie 15 Braterskich Kluczy, aby odblokować wszystkie funkcje dla rodziny i przyjaciół bez opłat i rejestracji.',
      votiveLamp: 'Wieczna Lampka Wotywna płonąca na Ołtarzu i wyróżniona obecność we wspólnocie.',
      sacredArt: 'Codzienne pobieranie Sztuki Sakralnej w wysokiej rozdzielczości (1080x2400 px) na statusy WhatsApp/Instagram oraz dostęp do comiesięcznych Otwartych Warsztatów Tekstylnych.',
      fraternalFund: 'Wsparcie Funduszu Braterskiego dla krajów dotkniętych kryzysem humanitarnym.',
    },
    offlineSanctuary: {
      title: 'Sanktuarium Offline',
      desc: 'Zapisz lokalnie modularne ścieżki audio Różańca, Koronki, 12 modlitw Katechizmu i 5 Psalmów w pamięci urządzenia.',
      btnSave: '[ 📥 Zapisz Modlitwy i Nagrania Offline (~3 MB) ]',
      saving: 'Zapisywanie audio i modlitw...',
      savedBadge: '✓ Dostępne w 100% bez internetu',
      updateBtn: 'Zaktualizuj',
      benefit: 'Sanktuarium Offline: Modlitwy i nagrania dostępne w 100% bez internetu',
    },
  },
  de: {
    countriesList: 'Palästina, Ukraine, Sudan, Kuba, Libanon, DR Kongo, Syrien, Nicaragua, Südsudan, Haiti, Mosambik und Venezuela',
    connecting: 'Wird verbunden...',
    shareTitle: 'LumenPax · Hüterschlüssel',
    shareMessage: 'Ich teile einen Hüterschlüssel mit dir, um diesen Altar im Gebet zu begleiten:',
    shareFallbackCopied: 'Einladungslink zum Teilen in die Zwischenablage kopiert.',
    altarModal: {
      badge: 'LumenPax · Brüderliche Gemeinschaft',
      title: 'Dein Altar wird vollumfänglich von der brüderlichen Nächstenliebe getragen',
      message: 'Da du dich in einem Gebiet unter Konflikt oder humanitärer Notlage befindest, hast du uneingeschränkten Vollzugriff auf alle Werkzeuge von LumenPax: Chorbegleitung des Heiligen Rosenkranzes (auch bei gesperrtem Bildschirm), ewige Opferkerze und Sakralkunst. Du musst keine finanziellen Beiträge leisten, um in voller Andacht zu beten.',
      btnAction: '[ Ins Gebet eintreten ]',
    },
    variantA: {
      badge: 'Brüderliches Bekenntnis',
      title: 'Hüterschaft der Brüderlichkeit — $10 USD / Monat',
      description: 'Mit der Hüterschaft für LumenPax trägst du nicht nur dieses Heiligtum und teilst Schlüssel mit deinen Lieben: Deine Großzügigkeit wird zu einem lebendigen Akt christlicher Nächstenliebe, der den Altar von Brüdern und Schwestern in Gebieten unter Krieg, Verfolgung und humanitärer Notlage kostenlos trägt. Dank deines Einsatzes erhalten sie freien Zugang zu allen Gebetswerkzeugen.',
      benefitsHeader: 'Säulen und Gnadengaben der Hüterschaft:',
      pastoralBenefits: {
        keys15: 'Sofortige Bereitstellung von 15 brüderlichen Schlüsseln, um alle Funktionen für Familie und Freunde ohne Gebühren und Registrierung freizuschalten.',
        votiveLamp: 'Ewig brennende Opferkerze am Altar und hervorgehobene Gegenwart in der Gemeinschaft.',
        sacredArt: 'Täglicher Download von Sakralkunst in hoher Auflösung (1080x2400 px) für WhatsApp/Instagram-Statusmeldungen und monatlicher Zugang zur Offenen Textilwerkstatt.',
        fraternalFund: 'Tragung des Brüderlichen Hilfsfonds für Länder in humanitärer Krise.',
      },
      missionary: 'Tragung des Brüderlichen Hilfsfonds für Länder in humanitärer Krise.',
      familyKeys: 'Sofortige Bereitstellung von 15 brüderlichen Schlüsseln, um alle Funktionen für Familie und Freunde ohne Gebühren und Registrierung freizuschalten.',
      devotional: 'Persönliches Andachtsbuch (Morgen- und Abendlob): Vertiefter Lesemodus mit großer Schrift und ausgewählten Gebeten für Tag und Nacht.',
      closedCircles: 'Erstellung geschlossener Gebetskreise zum privaten Teilen.',
      candle: 'Ewig brennende Opferkerze am Altar und hervorgehobene Gegenwart in der Gemeinschaft.',
      audio: 'Begleitendes Chor-Audio im Hintergrund für den Heiligen Rosenkranz.',
      intentions: 'Bis zu 3 gleichzeitige Anliegen im dauerhaften Gebet an deinem Altar.',
      media: 'Täglicher Download von Sakralkunst in hoher Auflösung (1080x2400 px) für WhatsApp/Instagram-Statusmeldungen und monatlicher Zugang zur Offenen Textilwerkstatt.',
      planTitle: 'Hüterschaft der Brüderlichkeit — $10 USD / Monat',
      planBadge: 'Erhaltung & Gemeinschaft',
      planDesc: 'Freiwillige Opfergabe zur Erhaltung des Heiligtums, des Hilfsfonds und der Gebetsgemeinschaft.',
      planKeys: '15 brüderliche Begleitschlüssel',
      btnCommit: '[ Als Hüter der Brüderlichkeit verpflichten ($10 USD / Monat) ]',
      tierCommunityTitle: 'Hüterschaft der Brüderlichkeit — $10 USD / Monat',
      tierCommunityBadge: 'Erhaltung & Gemeinschaft',
      tierCommunityDesc: 'Freiwillige Opfergabe zur Erhaltung des Heiligtums, des Hilfsfonds und der Gebetsgemeinschaft.',
      tierCommunityKeys: '15 brüderliche Begleitschlüssel',
      btn10: '[ Als Hüter der Brüderlichkeit verpflichten ($10 USD / Monat) ]',
    },
    variantB: {
      badge: 'Brüderlicher Hilfsfonds aktiv',
      freeAccess: 'Vollständiger & 100% freier Zugang',
      title: 'Dein Altar wird von der brüderlichen Gemeinschaft getragen',
      description: 'Du genießt freien Zugang zu Chor-Audio, ewiger Opferkerze und Andachtsbuch. Diese Gnade ist ein persönliches Geschenk und schließt die Erzeugung von Schlüsseln für Dritte aus.',
      upgradeQuestion: 'Möchtest du andere unterstützen oder Schlüssel mit deiner Familie teilen?',
      optionalCustody: 'Dieser Altar wird von der Güte der Hüter aus anderen Ländern getragen. Wenn deine Umstände es erlauben und du eine freiwillige Hüterschaft übernehmen möchtest, um eigene Schlüssel zu teilen, kannst du dies frei tun.',
      benefitFamily: 'Schaltet 15 Schlüssel zur direkten Nutzung für deine Familie frei',
      benefitMissionary: 'Ermöglicht das Spenden von Schlüsseln an den Hilfsfonds für Länder im Krieg.',
      btnUpgrade: '[ Hüterschaft übernehmen, um Schlüssel zu teilen ]',
      btnCommit: '[ Als Hüter verpflichten ($10/Monat — 15 Schlüssel) ]',
      btn10: '[ Als Hüter verpflichten ($10/Monat — 15 Schlüssel) ]',
    },
    variantC: {
      badge: 'Direkte pfarreiliche Nutzung',
      panelTitle: (available, max) => `Pfarreiliche Pastoralschlüssel (${available} von ${max} verfügbar)`,
      panelClarification: 'Schlüssel zur direkten Nutzung für Gläubige und Kranke deiner Gemeinde (Empfänger erzeugen keine Unter-Schlüssel).',
      quotaLabel: 'Pfarreiliche Pastoralkontingente',
      quotaStats: (redeemed, max) => `${redeemed} geteilt / ${max} insgesamt`,
      availableBadge: (available, max) => `${available} von ${max} verfügbar`,
      btnShareAvailable: 'Pastoralschlüssel mit Gläubigem oder Kranken teilen',
      btnShareEmpty: 'Pastoralkontingente erschöpft',
      personalNote: 'Der pastorale Dienst ist deiner Pfarrei gewidmet. Wenn du persönlich Schlüssel für deine Familie erzeugen oder den Missionsfonds unterstützen möchtest, kannst du eine Hüterschaft übernehmen.',
      btnUpgrade: '[ Familienhüterschaft aktivieren ($10/Monat) ]',
      btnCommit: '[ Als Hüter verpflichten ($10/Monat — 15 Schlüssel) ]',
      tierCommunityBtn: '[ Familienhüterschaft aktivieren ($10/Monat) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Familiäre Begleitschlüssel (${available} von ${max} verfügbar)`,
      badge: 'Aktive Haupthüterschaft',
      availableBadge: (available, max) => `${available} von ${max} verfügbar`,
      quotaLabel: 'Brüderliche Schlüssel für Angehörige',
      quotaStats: (redeemed, max) => `${redeemed} geteilt / ${max} insgesamt`,
      directUseReminder: 'Empfänger deiner Schlüssel erhalten alle Gnadenrechte des Altars, ohne Unter-Schlüssel zu erzeugen.',
      btnShare: 'Begleitschlüssel mit einem Angehörigen teilen',
      btnShareEmpty: 'Begleitkontingente erschöpft',
      missionaryTitle: 'Missionspatronat & Brüderlicher Hilfsfonds',
      missionarySubtitle: 'Gemeinschaft mit leidenden Kirchen',
      missionaryDesc: 'Bringe einen Teil deiner Schlüsselkontingente dem Brüderlichen Hilfsfonds dar, um den Altar von Brüdern in Ländern mit aktivem Krieg und humanitärer Krise zu tragen (Palästina, Ukraine, Sudan, Kuba, Libanon, DR Kongo, Syrien, Nicaragua, Südsudan, Haiti, Mosambik und Venezuela).',
      missionaryReflection: 'Jeder Schlüssel, den du dem Brüderlichen Hilfsfonds darbringst, entzündet im Stillen das begleitete Gebet und die Gebetswache für einen Bruder oder eine Schwester im schweren Leid der Prüfung.',
      donateLabel: 'Anzahl der darzubringenden Schlüssel:',
      availableOf: (available) => `von ${available} verfügbaren Schlüssel(n)`,
      btnDonate: '[ Dem Brüderlichen Hilfsfonds darbringen ]',
      donating: 'Wird dargebracht...',
      donateSuccess: (count) => `Du hast ${count} Schlüssel dem Brüderlichen Hilfsfonds dargebracht! Möge Gott deine liturgische Nächstenliebe vergelten.`,
    },
    pastoralBenefits: {
      keys15: 'Sofortige Bereitstellung von 15 brüderlichen Schlüsseln, um alle Funktionen für Familie und Freunde ohne Gebühren und Registrierung freizuschalten.',
      votiveLamp: 'Ewig brennende Opferkerze am Altar und hervorgehobene Gegenwart in der Gemeinschaft.',
      sacredArt: 'Täglicher Download von Sakralkunst in hoher Auflösung (1080x2400 px) für WhatsApp/Instagram-Statusmeldungen und monatlicher Zugang zur Offenen Textilwerkstatt.',
      fraternalFund: 'Tragung des Brüderlichen Hilfsfonds für Länder in humanitärer Krise.',
    },
    offlineSanctuary: {
      title: 'Heiligtum offline',
      desc: 'Speichere die modularen Audiospuren des Rosenkranzes, der Barmherzigkeits-Korona, der 12 Katechismusgebete und der 5 Psalmen lokal im Gerätespeicher.',
      btnSave: '[ 📥 Gebete und Audios offline speichern (~3 MB) ]',
      saving: 'Audios und Gebete werden gespeichert...',
      savedBadge: '✓ 100% ohne Internet verfügbar',
      updateBtn: 'Aktualisieren',
      benefit: 'Offline-Heiligtum: Gebete und Audios 100% ohne Internet verfügbar',
    },
  },
  tl: {
    countriesList: 'Palestina, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, Timog Sudan, Haiti, Mozambique at Venezuela',
    connecting: 'Kumukonekta...',
    shareTitle: 'LumenPax · Susi ng Tagapangalaga',
    shareMessage: 'Ibinabahagi ko sa iyo ang isang susi ng tagapangalaga upang samahan ang dambanang ito sa panalangin:',
    shareFallbackCopied: 'Nai-kopya sa clipboard ang link ng paanyaya upang ibahagi.',
    altarModal: {
      badge: 'LumenPax · Kapatirang Kristiyano',
      title: 'Ang Iyong Dambana ay Buong Itinataguyod ng Kawanggawang Kristiyano',
      message: 'Dahil ikaw ay nasa lugar na may tunggalian o krisis, mayroon kang buo at walang-bayad na paggamit sa lahat ng kagamitan ng LumenPax: kasaliw na koro sa Banal na Rosaryo (kahit nakakandado ang screen), patuloy na kandila, at sagradong sining. Hindi mo kailangang magbigay ng anumang bayad o mangako ng pangangalaga upang makapanalangin nang lubos.',
      btnAction: '[ Pumasok sa Panalangin ]',
    },
    variantA: {
      badge: 'Pangakong Pangkapatiran',
      title: 'Tagapangalaga ng Kapatiran — $10 USD / buwan',
      description: 'Sa pagiging tagapangalaga ng LumenPax, hindi mo lamang itinataguyod ang santuwaryong ito at nagbabahagi ng mga susi sa iyong mga mahal sa buhay: ang iyong kagandahang-loob ay nagiging isang buhay na gawa ng Kristiyanong kawanggawa na libreng sumusuporta sa dambana ng mga kapatid sa mga lugar ng digmaan, pag-uusig, at krisis. Dahil sa iyong pangako, malaya silang nakagagamit ng lahat ng kagamitan sa panalangin.',
      benefitsHeader: 'Mga Haligi at Biyaya ng Pangako ng Tagapangalaga:',
      pastoralBenefits: {
        keys15: 'Agad na pagkakaloob ng 15 Susi ng Kapatiran upang paganahin ang lahat ng tungkulin para sa pamilya at kaibigan nang walang bayad at pagpapatala.',
        votiveLamp: 'Patuloy na Kandilang Votiva na laging may sindi sa Dambana at natatanging presensya sa pamayanan.',
        sacredArt: 'Pang-araw-araw na pag-download ng Sagradong Sining sa mataas na resolusyon (1080x2400 px) para sa status ng WhatsApp/Instagram at paglahok sa buwanang Bukas na Pagawaan ng Tela.',
        fraternalFund: 'Pagsuporta sa Pondong Kapatiran para sa mga bansang may krisis.',
      },
      missionary: 'Pagsuporta sa Pondong Kapatiran para sa mga bansang may krisis.',
      familyKeys: 'Agad na pagkakaloob ng 15 Susi ng Kapatiran upang paganahin ang lahat ng tungkulin para sa pamilya at kaibigan nang walang bayad at pagpapatala.',
      devotional: 'Pansariling Aklat ng Panalangin (Bukang-liwayway at Takipsilim): Maaliwalas na pagbasa na may malalaking titik at mga piling panalangin sa umaga at gabi.',
      closedCircles: 'Paggawa ng mga Pribadong Lupon ng Panalangin para sa lihim na pagbabahagi.',
      candle: 'Patuloy na Kandilang Votiva na laging may sindi sa Dambana at natatanging presensya sa pamayanan.',
      audio: 'Kasaliw na koro sa background para sa Banal na Rosaryo.',
      intentions: 'Hanggang 3 sabay-sabay na intensiyon sa palagiang panalangin sa iyong dambana.',
      media: 'Pang-araw-araw na pag-download ng Sagradong Sining sa mataas na resolusyon (1080x2400 px) para sa status ng WhatsApp/Instagram at paglahok sa buwanang Bukas na Pagawaan ng Tela.',
      planTitle: 'Tagapangalaga ng Kapatiran — $10 USD / buwan',
      planBadge: 'Pagpapanatili at Pakikipagkaisa',
      planDesc: 'Kusang-loob na alay para sa pagtataguyod ng santuwaryo, ng Pondong Kapatiran, at ng pakikiisa sa panalangin.',
      planKeys: '15 Susi ng Kapatiran sa Pagsama',
      btnCommit: '[ Mangako bilang Tagapangalaga ng Kapatiran ($10 USD / buwan) ]',
      tierCommunityTitle: 'Tagapangalaga ng Kapatiran — $10 USD / buwan',
      tierCommunityBadge: 'Pagpapanatili at Pakikipagkaisa',
      tierCommunityDesc: 'Kusang-loob na alay para sa pagtataguyod ng santuwaryo, ng Pondong Kapatiran, at ng pakikiisa sa panalangin.',
      tierCommunityKeys: '15 Susi ng Kapatiran sa Pagsama',
      btn10: '[ Mangako bilang Tagapangalaga ng Kapatiran ($10 USD / buwan) ]',
    },
    variantB: {
      badge: 'Aktibo ang Pondong Kapatiran',
      freeAccess: 'Buo at 100% Libreng Paggamit',
      title: 'Ang Iyong Dambana ay Itinataguyod ng Kapatirang Kristiyano',
      description: 'Tinatamasa mo ang libreng paggamit ng Koro, Patuloy na Kandila, at Aklat ng Panalangin. Ang biyayang ito ay personal na handog at hindi kabilang ang paglikha ng mga susi para sa iba.',
      upgradeQuestion: 'Nais mo bang mag-ambag sa iba o magbahagi ng mga susi sa iyong pamilya?',
      optionalCustody: 'Ang dambanang ito ay itinataguyod ng kabutihan ng mga tagapangalaga mula sa ibang bansa. Kung ipahintulot ng iyong kalagayan at nais mong maging kusang-loob na tagapangalaga upang magbahagi ng mga susi sa iyong pamilya, malaya mo itong magagawa.',
      benefitFamily: 'Nagpapagana ng 15 susi para sa direktang paggamit ng iyong pamilya',
      benefitMissionary: 'Nagpapahintulot na mag-alay ng mga susi sa Pondong Kapatiran para sa mga bansang may digmaan.',
      btnUpgrade: '[ Maging Tagapangalaga upang Magbahagi ng mga Susi ]',
      btnCommit: '[ Mangako bilang Tagapangalaga ($10/buwan — 15 susi) ]',
      btn10: '[ Mangako bilang Tagapangalaga ($10/buwan — 15 susi) ]',
    },
    variantC: {
      badge: 'Direktang Paggamit sa Parokya',
      panelTitle: (available, max) => `Mga Susing Pastoral ng Parokya (${available} sa ${max} ang magagamit)`,
      panelClarification: 'Mga susi para sa direktang paggamit ng mga mananampalataya at may-sakit sa iyong pamayanan (ang mga tumatanggap ay hindi lumilikha ng mga sub-susi).',
      quotaLabel: 'Mga Puwestong Pastoral ng Parokya',
      quotaStats: (redeemed, max) => `${redeemed} naibahagi / ${max} kabuuan`,
      availableBadge: (available, max) => `${available} sa ${max} ang magagamit`,
      btnShareAvailable: 'Ibahagi ang Susing Pastoral sa Mananampalataya o May-sakit',
      btnShareEmpty: 'Ubos na ang Puwestong Pastoral',
      personalNote: 'Ang Ministeryong Pastoral ay nakalaan sa iyong parokya. Kung nais mong lumikha ng mga susi para sa iyong pamilya o mag-ambag sa Pondong Misyonero, maaari kang mangako bilang Tagapangalaga.',
      btnUpgrade: '[ Paganahin ang Pangangalaga sa Pamilya ($10/buwan) ]',
      btnCommit: '[ Mangako bilang Tagapangalaga ($10/buwan — 15 susi) ]',
      tierCommunityBtn: '[ Paganahin ang Pangangalaga sa Pamilya ($10/buwan) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Mga Susi ng Pagsama sa Pamilya (${available} sa ${max} ang magagamit)`,
      badge: 'Aktibong Pangunahing Tagapangalaga',
      availableBadge: (available, max) => `${available} sa ${max} ang magagamit`,
      quotaLabel: 'Mga Susi ng Kapatiran para sa Pamilya',
      quotaStats: (redeemed, max) => `${redeemed} naibahagi / ${max} kabuuan`,
      directUseReminder: 'Ang mga tumatanggap ng iyong susi ay nakagagamit ng lahat ng biyaya ng dambana nang hindi lumilikha ng mga bagong susi.',
      btnShare: 'Ibahagi ang Susi ng Pagsama sa Kapamilya',
      btnShareEmpty: 'Ubos na ang Puwesto sa Pagsama',
      missionaryTitle: 'Patronatong Misyonero at Pondong Kapatiran',
      missionarySubtitle: 'Pakikipagkaisa sa mga Naghihirap na Simbahan',
      missionaryDesc: 'Ihandog ang bahagi ng iyong mga susi sa Pondong Kapatiran upang suportahan ang dambana ng mga kapatid sa mga bansang may aktibong digmaan at krisis (Palestina, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, Timog Sudan, Haiti, Mozambique at Venezuela).',
      missionaryReflection: 'Bawat susi na iyong iniaalay sa Pondong Kapatiran ay tahimik na nagsisindi ng ginagabayang panalangin at pagbabantay para sa isang kapatid na nagdurusa sa ilalim ng pagsubok.',
      donateLabel: 'Bilang ng susi na ihahandog:',
      availableOf: (available) => `mula sa ${available} na magagamit na susi`,
      btnDonate: '[ Ihandog sa Pondong Kapatiran ]',
      donating: 'Inihahandog...',
      donateSuccess: (count) => `Naihandog mo ang ${count} susi sa Pondong Kapatiran! Pagpalain nawa ng Diyos ang iyong liturhikong pagkakawanggawa.`,
    },
    pastoralBenefits: {
      keys15: 'Agad na pagkakaloob ng 15 Susi ng Kapatiran upang paganahin ang lahat ng tungkulin para sa pamilya at kaibigan nang walang bayad at pagpapatala.',
      votiveLamp: 'Patuloy na Kandilang Votiva na laging may sindi sa Dambana at natatanging presensya sa pamayanan.',
      sacredArt: 'Pang-araw-araw na pag-download ng Sagradong Sining sa mataas na resolusyon (1080x2400 px) para sa status ng WhatsApp/Instagram at paglahok sa buwanang Bukas na Pagawaan ng Tela.',
      fraternalFund: 'Pagsuporta sa Pondong Kapatiran para sa mga bansang may krisis.',
    },
    offlineSanctuary: {
      title: 'Santuwaryong Offline',
      desc: 'I-save sa memorya ng iyong device ang mga audio track ng Rosaryo, Koronilya, 12 panalangin ng Katekismo, at 5 Salmo.',
      btnSave: '[ 📥 I-save ang mga Panalangin at Audio Offline (~3 MB) ]',
      saving: 'Inililigtas ang mga audio at panalangin...',
      savedBadge: '✓ Magagamit 100% nang walang internet',
      updateBtn: 'I-update',
      benefit: 'Santuwaryo Offline: Mga panalangin at audio 100% magagamit nang walang internet',
    },
  },
};

export function getCustodyTexts(locale: string): CustodyTexts {
  const norm = (locale || 'es').toLowerCase().slice(0, 2) as SupportedLocale;
  return TEXTS[norm] || TEXTS.es;
}
