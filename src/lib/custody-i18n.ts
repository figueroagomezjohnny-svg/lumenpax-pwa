export type SupportedLocale = 'es' | 'en' | 'pt' | 'it' | 'fr' | 'pl';

export interface CustodyTexts {
  countriesList: string;
  connecting: string;
  shareTitle: string;
  shareMessage: string;
  shareFallbackCopied: string;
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
      missionary: 'Mecenazgo Misionero & Fondo Fraterno: Tu aporte garantiza el acceso 100% libre a la plataforma para comunidades en zonas de conflicto (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      familyKeys: 'Llaves de Acompañamiento Familiar: 15 llaves fraternas ($10/mes) de uso directo para bendecir a familiares y círculos de oración (quienes las reciben no generan llaves derivadas).',
      devotional: 'Devocionario Personal (Alba y Ocaso): Modo de lectura inmersiva con letra grande y oraciones predilectas para la mañana y la noche.',
      closedCircles: 'Creación de Círculos Cerrados de Oración para compartir de forma privada.',
      candle: 'Lámpara Votiva Continua (Cirio encendido perpetuo sin caducidad de 7 días).',
      audio: 'Acompañamiento coral asistido en segundo plano para el Santo Rosario.',
      intentions: 'Hasta 3 intenciones simultáneas en oración permanente en tu altar.',
      media: 'Acervo gráfico litúrgico diario para estados de redes sociales.',
      planTitle: 'Compromiso de Custodio',
      planBadge: 'Sostenimiento & Comunión',
      planDesc: 'Ofrenda voluntaria para el sostenimiento del santuario, el Fondo Fraterno y la comunión en oración.',
      planKeys: '15 Llaves de Acompañamiento',
      btnCommit: '[ Comprometerme como Custodio ($10/mes — 15 llaves) ]',
      tierCommunityTitle: 'Compromiso de Custodio',
      tierCommunityBadge: 'Sostenimiento & Comunión',
      tierCommunityDesc: 'Ofrenda voluntaria para el sostenimiento del santuario, el Fondo Fraterno y la comunión en oración.',
      tierCommunityKeys: '15 Llaves de Acompañamiento',
      btn10: '[ Comprometerme como Custodio ($10/mes — 15 llaves) ]',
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
      missionary: 'Missionary Patronage & Fraternal Fund: Your contribution guarantees 100% free access to the platform for communities in conflict zones (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      familyKeys: 'Family Accompaniment Keys: 15 fraternal keys ($10/mo) for direct use to bless family and prayer circles (recipients do not generate derivative keys).',
      devotional: 'Personal Devotional (Dawn & Dusk): Immersive reading mode with large font and cherished prayers for morning and night.',
      closedCircles: 'Creation of Closed Prayer Circles to share privately.',
      candle: 'Continuous Votive Lamp (Perpetually lit candle without 7-day expiration).',
      audio: 'Assisted background choral accompaniment for the Holy Rosary.',
      intentions: 'Up to 3 simultaneous intentions in permanent prayer at your altar.',
      media: 'Daily liturgical graphic assets for social media stories.',
      planTitle: 'Custodian Commitment',
      planBadge: 'Stewardship & Communion',
      planDesc: 'Voluntary offering to sustain the sanctuary, the Fraternal Fund, and prayer communion.',
      planKeys: '15 Accompaniment Keys',
      btnCommit: '[ Commit as Custodian ($10/mo — 15 keys) ]',
      tierCommunityTitle: 'Custodian Commitment',
      tierCommunityBadge: 'Stewardship & Communion',
      tierCommunityDesc: 'Voluntary offering to sustain the sanctuary, the Fraternal Fund, and prayer communion.',
      tierCommunityKeys: '15 Accompaniment Keys',
      btn10: '[ Commit as Custodian ($10/mo — 15 keys) ]',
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
      missionary: 'Mecenato Missionário & Fundo Fraterno: Seu apoio garante acesso 100% livre à plataforma para comunidades em zonas de conflito (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      familyKeys: 'Chaves de Acompanhamento Familiar: 15 chaves fraternas ($10/mês) de uso direto para abençoar familiares e círculos de oração (quem as recebe não gera chaves derivadas).',
      devotional: 'Devocionário Pessoal (Alvorecer e Entardecer): Modo de leitura imersiva com letras grandes e orações prediletas para a manhã e a noite.',
      closedCircles: 'Criação de Círculos Fechados de Oração para compartilhar de forma privada.',
      candle: 'Lâmpada Votiva Contínua (Cirio aceso perpétuo sem caducidade de 7 dias).',
      audio: 'Acompanhamento coral assistido em segundo plano para o Santo Rosário.',
      intentions: 'Até 3 intenções simultâneas em oração permanente no seu altar.',
      media: 'Acervo gráfico litúrgico diário para status de redes sociais.',
      planTitle: 'Compromisso de Custódio',
      planBadge: 'Sustento & Comunhão',
      planDesc: 'Oferta voluntária para sustentação do santuário, do Fundo Fraterno e da oração comunitária.',
      planKeys: '15 Chaves de Acompanhamento',
      btnCommit: '[ Comprometer-me como Custódio ($10/mês — 15 chaves) ]',
      tierCommunityTitle: 'Compromisso de Custódio',
      tierCommunityBadge: 'Sustento & Comunhão',
      tierCommunityDesc: 'Oferta voluntária para sustentação do santuário, do Fundo Fraterno e da oração comunitária.',
      tierCommunityKeys: '15 Chaves de Acompanhamento',
      btn10: '[ Comprometer-me como Custódio ($10/mês — 15 chaves) ]',
    },
    variantB: {
      badge: 'Fundo Fraterno Ativo',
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
      missionary: 'Mecenatismo Missionario & Fondo Fraterno: Il tuo contributo garantisce l\'accesso 100% gratuito alla piattaforma per comunità in zone di conflitto (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      familyKeys: 'Chiavi di Accompagnamento Familiare: 15 chiavi fraterne ($10/mese) di uso diretto per benedire familiari e cerchi di preghiera (chi le riceve non genera chiavi derivate).',
      devotional: 'Devozionario Personale (Alba e Tramonto): Modalità di lettura immersiva a grandi caratteri e preghiere predilette per il mattino e la sera.',
      closedCircles: 'Creazione di Cerchi Chiusi di Preghiera da condividere privatamente.',
      candle: 'Lampada Votiva Continua (Cero acceso perpetuo senza scadenza di 7 giorni).',
      audio: 'Accompagnamento corale assistito in sottofondo per il Santo Rosario.',
      intentions: 'Fino a 3 intenzioni simultanee in preghiera permanente sul tuo altare.',
      media: 'Patrimonio grafico liturgico quotidiano per gli stati dei social network.',
      planTitle: 'Impegno di Custode',
      planBadge: 'Sostegno & Comunione',
      planDesc: 'Offerta volontaria per il sostegno del santuario, del Fondo Fraterno e della comunione in preghiera.',
      planKeys: '15 Chiavi di Accompagnamento',
      btnCommit: '[ Impegnarmi come Custode ($10/mese — 15 chiavi) ]',
      tierCommunityTitle: 'Impegno di Custode',
      tierCommunityBadge: 'Sostegno & Comunione',
      tierCommunityDesc: 'Offerta volontaria per il sostegno del santuario, del Fondo Fraterno e della comunione in preghiera.',
      tierCommunityKeys: '15 Chiavi di Accompagnamento',
      btn10: '[ Impegnarmi come Custode ($10/mese — 15 chiavi) ]',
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
      missionary: 'Mécénat Missionnaire & Fonds Fraternel : Votre soutien garantit un accès 100% libre à la plateforme pour les communautés en zones de conflit (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      familyKeys: 'Clés d\'Accompagnement Familial : 15 clés fraternelles (10 $/mois) d\'usage direct pour bénir vos proches et cercles de prière (les bénéficiaires ne génèrent pas de clés dérivées).',
      devotional: 'Dévotionnaire Personnel (Aube et Crépuscule) : Mode de lecture immersive en grands caractères avec prières choisies pour le matin et le soir.',
      closedCircles: 'Création de Cercles Fermés de Prière à partager en toute intimité.',
      candle: 'Lampe Votive Continue (Cierge allumé perpétuel sans expiration de 7 jours).',
      audio: 'Accompagnement choral assisté en arrière-plan pour le Saint Rosaire.',
      intentions: 'Jusqu\'à 3 intentions simultanées en prière permanente sur votre autel.',
      media: 'Fonds graphique liturgique quotidien pour les statuts de réseaux sociaux.',
      planTitle: 'Engagement de Custode',
      planBadge: 'Soutien & Communion',
      planDesc: 'Offrande volontaire pour le soutien du sanctuaire, le Fonds Fraternel et la communion de prière.',
      planKeys: '15 Clés d\'Accompagnement',
      btnCommit: '[ M\'engager comme Custode (10 $/mois — 15 clés) ]',
      tierCommunityTitle: 'Engagement de Custode',
      tierCommunityBadge: 'Soutien & Communion',
      tierCommunityDesc: 'Offrande volontaire pour le soutien du sanctuaire, le Fonds Fraternel et la communion de prière.',
      tierCommunityKeys: '15 Clés d\'Accompagnement',
      btn10: '[ M\'engager comme Custode (10 $/mois — 15 clés) ]',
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
      missionary: 'Mecenat Misyjny & Fundusz Braterski: Twój wkład gwarantuje w 100% wolny dostęp do platformy dla wspólnot w strefach konfliktów (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      familyKeys: 'Klucze Towarzyszenia Rodzinnego: 15 braterskich kluczy ($10/miesiąc) bezpośredniego użytku, aby pobłogosławić bliskich i kręgi modlitewne (odbiorcy nie generują kluczy pochodnych).',
      devotional: 'Osobisty Modlitewnik (Świt i Zmierzch): Tryb immersyjnego czytania dużą czcionką z ulubionymi modlitwami na rano i wieczór.',
      closedCircles: 'Tworzenie Zamkniętych Kręgów Modlitewnych do prywatnego dzielenia się.',
      candle: 'Niegasnąca Lampka Wotywna (Znicz płonący wiecznie bez 7-dniowego limitu).',
      audio: 'Chóralne towarzyszenie w tle w Świętym Różańcu.',
      intentions: 'Do 3 jednoczesnych intencji w stałej modlitwie na twoim ołtarzu.',
      media: 'Codzienne graficzne zasoby liturgiczne na relacje w mediach społecznościowych.',
      planTitle: 'Zobowiązanie Kustosza',
      planBadge: 'Podtrzymanie & Komunia',
      planDesc: 'Dobrowolna ofiara na podtrzymanie sanktuarium, Funduszu Braterskiego i komunii modlitewnej.',
      planKeys: '15 Kluczy Towarzyszenia',
      btnCommit: '[ Zobowiąż się jako Kustosz ($10/miesiąc — 15 kluczy) ]',
      tierCommunityTitle: 'Zobowiązanie Kustosza',
      tierCommunityBadge: 'Podtrzymanie & Komunia',
      tierCommunityDesc: 'Dobrowolna ofiara na podtrzymanie sanktuarium, Funduszu Braterskiego i komunii modlitewnej.',
      tierCommunityKeys: '15 Kluczy Towarzyszenia',
      btn10: '[ Zobowiąż się jako Kustosz ($10/miesiąc — 15 kluczy) ]',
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
  },
};

export function getCustodyTexts(locale: string): CustodyTexts {
  const norm = (locale || 'es').toLowerCase().slice(0, 2) as SupportedLocale;
  return TEXTS[norm] || TEXTS.es;
}
