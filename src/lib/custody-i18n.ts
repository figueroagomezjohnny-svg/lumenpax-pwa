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
    pastoralRecycleNotice: (count: number) => string;
    pastoralInactivityNote: string;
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
    familyFixedTitle: string;
    familyFixedDesc: string;
    familyFixedShare: string;
    provisionalTitle: string;
    provisionalDesc: string;
    provisionalShare: string;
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

const BASE_TEXTS: Record<string, CustodyTexts> = {
  es: {
    countriesList: 'Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela',
    connecting: 'Conectando...',
    shareTitle: 'LumenPax · Llave de Custodia',
    shareMessage: 'Te comparto una llave de custodia para acompañar este altar en oración:',
    shareFallbackCopied: 'Enlace de invitación copiado al portapapeles para compartir.',
    altarModal: {
      badge: 'LumenPax · Comunión Fraterna',
      title: 'Tu Altar está Plenamente Sostenido por la Caridad Fraterna',
      message: 'Por encontrarte en una zona bajo conflicto o emergencia humanitaria, dispones de acceso total e irrestricto a todas las herramientas de LumenPax: acompañamiento en audio coral continuo con pantalla activa del Santo Rosario, lámpara votiva continua y arte sacro. No requieres realizar aportes económicos, donaciones ni asumir compromisos de custodia para rezar con plenitud.',
      btnAction: 'Entrar en Oración',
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
      audio: 'Acompañamiento en Audio Coral continuo con pantalla activa para el Santo Rosario.',
      intentions: 'Hasta 3 intenciones simultáneas en oración permanente en tu altar.',
      media: 'Descarga diaria de Arte Sacro en alta definición (1080x2400 px) para estados de WhatsApp/Instagram y acceso al Taller Abierto Textil mensual.',
      planTitle: 'Custodio de Fraternidad — $10 USD / mes',
      planBadge: 'Sostenimiento & Comunión',
      planDesc: 'Ofrenda voluntaria para el sostenimiento del santuario, el Fondo Fraterno y la comunión en oración.',
      planKeys: '15 Llaves Fraternas de Acompañamiento',
      btnCommit: 'Comprometerme como Custodio de Fraternidad ($10 USD / mes)',
      tierCommunityTitle: 'Custodio de Fraternidad — $10 USD / mes',
      tierCommunityBadge: 'Sostenimiento & Comunión',
      tierCommunityDesc: 'Ofrenda voluntaria para el sostenimiento del santuario, el Fondo Fraterno y la comunión en oración.',
      tierCommunityKeys: '15 Llaves Fraternas de Acompañamiento',
      btn10: 'Comprometerme como Custodio de Fraternidad ($10 USD / mes)',
    },
    variantB: {
      badge: 'Fondo Fraterno Activo',
      freeAccess: 'Acceso Pleno & 100% Libre',
      title: 'Tu Altar está Sostenido por la Comunión Fraterna',
      description: 'Tu altar cuenta con acceso libre gracias a la comunión fraterna. Tienes habilitado el Audio Coral, Lámpara Continua y Arte Sacro de uso personal.',
      upgradeQuestion: '¿Deseas compartir este santuario con tu familia?',
      optionalCustody: 'Si asumes el compromiso de Custodio, habilitarás la capacidad exclusiva de generar y compartir llaves de acceso directo con tus familiares y aportar al Fondo Fraterno mundial.',
      benefitFamily: 'Habilita 15 llaves de uso directo para tu familia',
      benefitMissionary: 'Permite aportar llaves al Fondo Fraterno para países en guerra.',
      btnUpgrade: 'Asumir Custodia para Compartir Llaves',
      btnCommit: 'Asumir Custodia para Compartir Llaves',
      btn10: 'Asumir Custodia para Compartir Llaves',
    },
    variantC: {
      badge: 'Uso Directo Parroquial',
      panelTitle: (available, max) => `Llaves Parroquiales (${available} de ${max} disponibles)`,
      panelClarification: 'Llaves de uso directo para los fieles y enfermos de tu comunidad (quienes las reciben no generan sub-llaves). Las llaves sin actividad por más de 21 días se recuperan automáticamente para ser reasignadas.',
      pastoralRecycleNotice: (count) => `Aviso Pastoral: ${count} llaves entregadas anteriormente llevaban más de 21 días sin actividad. Esos hermanos conservan su acceso libre, y sus llaves han sido restablecidas en su cupo pastoral para ser reasignadas.`,
      pastoralInactivityNote: 'Reciclaje Fraterno: Si una llave pastoral no registra actividad durante 21 días consecutivos, vuelve automáticamente a tu cupo pastoral sin bloquear al feligrés (quien conserva su altar en el nivel libre), permitiendo atender a otros enfermos.',
            quotaLabel: 'Cupos Parroquiales',
      quotaStats: (redeemed, max) => `${redeemed} compartidas / ${max} totales`,
      availableBadge: (available, max) => `${available} de ${max} disponibles`,
      btnShareAvailable: 'Compartir Llave Parroquial a un Fiel o Enfermo',
      btnShareEmpty: 'Cupos Parroquiales Agotados',
      personalNote: 'El Ministerio Sacerdotal está dedicado a tu parroquia. Si a título personal deseas generar llaves para tu familia o aportar al Fondo Misionero, puedes asumir un compromiso de Custodio.',
      btnUpgrade: 'Activar Custodia Familiar ($10/mes)',
      btnCommit: 'Comprometerme como Custodio ($10/mes — 15 llaves)',
      tierCommunityBtn: 'Activar Custodia Familiar ($10/mes)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Llaves de Acompañamiento Familiar (${available} de ${max} disponibles)`,
      badge: 'Custodia Titular Activa',
      availableBadge: (available, max) => `${available} de ${max} disponibles`,
      quotaLabel: 'Llaves Fraternas para Familiares',
      quotaStats: (redeemed, max) => `${redeemed} compartidas / ${max} totales`,
      directUseReminder: 'Tu plan de 15 llaves se divide en 5 Llaves Familiares Fijas (sin caducidad para tu hogar directo) y 10 Llaves de Acompañamiento de 45 días (reutilizables).',
      familyFixedTitle: '5 Llaves Familiares Fijas (Núcleo Directo)',
      familyFixedDesc: 'Para cónyuge, hijos o padres. No caducan a los 45 días; están activas mientras mantengas tu compromiso.',
      familyFixedShare: 'Compartir Llave Familiar Fija',
      provisionalTitle: '10 Llaves de Acompañamiento (45 Días — Reutilizables)',
      provisionalDesc: 'Para amigos y enfermos. Gozan de beneficios plenos por 45 días. Al concluir, conservan su acceso libre y la llave se libera automáticamente a tu cupo.',
      provisionalShare: 'Compartir Llave de 45 Días',
            btnShare: 'Compartir Llave de Acompañamiento a un Familiar',
      btnShareEmpty: 'Cupos de Acompañamiento Agotados',
      missionaryTitle: 'Mecenazgo Misionero & Fondo Fraterno',
      missionarySubtitle: 'Comunión con Iglesias Sufrientes',
      missionaryDesc: 'Ofrenda parte de tus cupos de llaves al Fondo Fraterno para sostener el altar de hermanos en países en guerra activa y crisis humanitaria (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      missionaryReflection: 'Cada llave que ofrendas al Fondo Fraterno enciende silenciosamente la oración guiada y el Cirio para un hermano que hoy sufre bajo el rigor de la prueba.',
      donateLabel: 'Cantidad de llaves a ofrendar:',
      availableOf: (available) => `de ${available} llave(s) disponibles`,
      btnDonate: 'Ofrendar al Fondo Fraterno',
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
      btnSave: '📥 Guardar Oraciones y Audios sin Conexión (~3 MB)',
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
      btnAction: 'Enter into Prayer',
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
      audio: 'Continuous Choral Audio accompaniment with active screen for the Holy Rosary.',
      intentions: 'Up to 3 simultaneous intentions in permanent prayer at your altar.',
      media: 'Daily high-definition Sacred Art download (1080x2400 px) for WhatsApp/Instagram stories and access to the monthly Open Textile Workshop.',
      planTitle: 'Custodio de Fraternidad — $10 USD / month',
      planBadge: 'Stewardship & Communion',
      planDesc: 'Voluntary offering to sustain the sanctuary, the Fraternal Fund, and prayer communion.',
      planKeys: '15 Fraternal Accompaniment Keys',
      btnCommit: 'Commit as Fraternity Custodian ($10 USD / mo)',
      tierCommunityTitle: 'Custodio de Fraternidad — $10 USD / month',
      tierCommunityBadge: 'Stewardship & Communion',
      tierCommunityDesc: 'Voluntary offering to sustain the sanctuary, the Fraternal Fund, and prayer communion.',
      tierCommunityKeys: '15 Fraternal Accompaniment Keys',
      btn10: 'Commit as Fraternity Custodian ($10 USD / mo)',
    },
    variantB: {
      badge: 'Fraternal Fund Active',
      freeAccess: 'Full & 100% Free Access',
      title: 'Your Altar is Sustained by Fraternal Communion',
      description: 'Your altar has free access thanks to fraternal communion. You have Choral Audio, Perpetual Lamp, and Sacred Art enabled for direct personal use.',
      upgradeQuestion: 'Do you wish to share this sanctuary with your family?',
      optionalCustody: 'If you undertake the Custodian commitment, you will enable the exclusive ability to generate and share direct access keys with your family and contribute to the worldwide Fraternal Fund.',
      benefitFamily: 'Enables 15 direct-use keys for your family',
      benefitMissionary: 'Allows offering keys to the Fraternal Fund for countries in crisis.',
      btnUpgrade: 'Undertake Custody to Share Keys',
      btnCommit: 'Undertake Custody to Share Keys',
      btn10: 'Undertake Custody to Share Keys',
    },
    variantC: {
      badge: 'Parish Direct Use',
      panelTitle: (available, max) => `Parish Keys (${available} of ${max} available)`,
      panelClarification: 'Direct-use keys for the faithful and sick of your community (recipients cannot create sub-keys). Keys inactive for over 21 days are automatically restored to be reassigned.',
      pastoralRecycleNotice: (count) => `Pastoral Notice: ${count} keys previously given out had no activity for over 21 days. Those brothers and sisters retain their free access, and their keys have been restored to your pastoral quota to be reassigned.`,
      pastoralInactivityNote: 'Fraternal Recycling: If a pastoral key records no activity for 21 consecutive days, it automatically returns to your pastoral quota without blocking the parishioner (who retains their altar in the free tier), allowing you to care for other sick or faithful members.',
            quotaLabel: 'Parish Quotas',
      quotaStats: (redeemed, max) => `${redeemed} shared / ${max} total`,
      availableBadge: (available, max) => `${available} of ${max} available`,
      btnShareAvailable: 'Share Parish Key with a Parishioner or Sick Person',
      btnShareEmpty: 'Parish Quotas Exhausted',
      personalNote: 'Priestly Ministry is dedicated to your parish. If you personally wish to generate keys for your family or contribute to the Missionary Fund, you may undertake a Custodian commitment.',
      btnUpgrade: 'Activate Family Custody ($10/mo)',
      btnCommit: 'Commit as Custodian ($10/mo — 15 keys)',
      tierCommunityBtn: 'Activate Family Custody ($10/mo)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Family Accompaniment Keys (${available} of ${max} available)`,
      badge: 'Active Titular Custody',
      availableBadge: (available, max) => `${available} of ${max} available`,
      quotaLabel: 'Fraternal Keys for Family Members',
      quotaStats: (redeemed, max) => `${redeemed} shared / ${max} total`,
      directUseReminder: 'Your 15-key plan is divided into 5 Fixed Family Keys (no expiration for direct household) and 10 Accompaniment Keys of 45 days (reusable).',
      familyFixedTitle: '5 Fixed Family Keys (Direct Core)',
      familyFixedDesc: 'For spouse, children, or parents. They do not expire in 45 days; they stay active as long as you maintain your custody.',
      familyFixedShare: 'Share Fixed Family Key',
      provisionalTitle: '10 Accompaniment Keys (45 Days — Reusable)',
      provisionalDesc: 'For friends and the sick. Full benefits for 45 days. Upon completion, they retain free access and the key is automatically restored to your quota.',
      provisionalShare: 'Share 45-Day Key',
            btnShare: 'Share Accompaniment Key with a Family Member',
      btnShareEmpty: 'Accompaniment Quotas Exhausted',
      missionaryTitle: 'Missionary Patronage & Fraternal Fund',
      missionarySubtitle: 'Communion with Suffering Churches',
      missionaryDesc: 'Offer part of your key quotas to the Fraternal Fund to sustain the altars of brothers and sisters in active war and humanitarian emergency zones (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      missionaryReflection: 'Every key you offer to the Fraternal Fund silently ignites guided prayer and vigil for a brother or sister suffering under the rigor of trial.',
      donateLabel: 'Number of keys to offer:',
      availableOf: (available) => `of ${available} key(s) available`,
      btnDonate: 'Offer to the Fraternal Fund',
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
      btnSave: '📥 Save Prayers and Audios Offline (~3 MB)',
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
      message: 'Por você estar em uma região em conflito ou emergência humanitária, você dispõe de acesso total e irrestrito a todas as ferramentas do LumenPax: acompanhamento em áudio coral contínuo com tela ativa do Santo Rosário, lâmpada votiva contínua e arte sacra. Você não precisa fazer contribuições financeiras, doações nem assumir compromissos de custódia para rezar plenamente.',
      btnAction: 'Entrar em Oração',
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
      audio: 'Acompanhamento em Áudio Coral contínuo com tela ativa para o Santo Rosário.',
      intentions: 'Até 3 intenções simultâneas em oração permanente no seu altar.',
      media: 'Download diário de Arte Sacra em alta definição (1080x2400 px) para status de WhatsApp/Instagram e acesso ao Workshop Têxtil Aberto mensal.',
      planTitle: 'Custódio de Fraternidade — $10 USD / mês',
      planBadge: 'Sustento & Comunhão',
      planDesc: 'Oferta voluntária para sustentação do santuário, do Fundo Fraterno e da oração comunitária.',
      planKeys: '15 Chaves Fraternas de Acompanhamento',
      btnCommit: 'Comprometer-me como Custódio de Fraternidade ($10 USD / mês)',
      tierCommunityTitle: 'Custódio de Fraternidade — $10 USD / mês',
      tierCommunityBadge: 'Sustento & Comunhão',
      tierCommunityDesc: 'Oferta voluntária para sustentação do santuário, do Fundo Fraterno e da oração comunitária.',
      tierCommunityKeys: '15 Chaves Fraternas de Acompanhamento',
      btn10: 'Comprometer-me como Custódio de Fraternidade ($10 USD / mês)',
    },
    variantB: {
      badge: 'Fundo Fraterno Ativo',
      freeAccess: 'Acesso Pleno & 100% Livre',
      title: 'Seu Altar é Sustentado pela Comunhão Fraterna',
      description: 'Seu altar conta com acesso livre graças à comunhão fraterna. Você tem Áudio Coral, Lâmpada Perpétua e Arte Sacra habilitados para uso pessoal.',
      upgradeQuestion: 'Deseja compartilhar este santuário com sua família?',
      optionalCustody: 'Se você assumir o compromisso de Custódio, habilitará a capacidade exclusiva de gerar e compartilhar chaves de acesso direto com seus familiares e contribuir com o Fundo Fraterno mundial.',
      benefitFamily: 'Habilita 15 chaves de uso direto para sua família',
      benefitMissionary: 'Permite doar chaves ao Fundo Fraterno para países em guerra.',
      btnUpgrade: 'Assumir Custódia para Compartilhar Chaves',
      btnCommit: 'Assumir Custódia para Compartilhar Chaves',
      btn10: 'Assumir Custódia para Compartilhar Chaves',
    },
    variantC: {
      badge: 'Uso Direto Paroquial',
      panelTitle: (available, max) => `Chaves Paroquiais (${available} de ${max} disponíveis)`,
      panelClarification: 'Chaves de uso direto para os fiéis e enfermos de sua comunidade (quem as recebe não gera subchaves). Chaves inativas por mais de 21 dias são automaticamente recuperadas para reatribuição.',
      pastoralRecycleNotice: (count) => `Aviso Pastoral: ${count} chaves entregues anteriormente estavam há mais de 21 dias sem atividade. Esses irmãos mantêm seu acesso livre, e suas chaves foram restabelecidas na sua cota pastoral para serem reatribuídas.`,
      pastoralInactivityNote: 'Reciclagem Fraterna: Se uma chave pastoral não registrar atividade por 21 dias consecutivos, ela retorna automaticamente à sua cota pastoral sem bloquear o paroquiano (que conserva seu altar no nível livre), permitindo acolher outros enfermos.',
            quotaLabel: 'Cotas Paroquiais',
      quotaStats: (redeemed, max) => `${redeemed} compartilhadas / ${max} totais`,
      availableBadge: (available, max) => `${available} de ${max} disponíveis`,
      btnShareAvailable: 'Compartilhar Chave Paroquial com um Fiel ou Enfermo',
      btnShareEmpty: 'Cotas Paroquiais Esgotadas',
      personalNote: 'O Ministério Sacerdotal é dedicado à sua paróquia. Se a título pessoal deseja gerar chaves para sua família ou apoiar o Fundo Missionário, você pode assumir um compromisso de Custódio.',
      btnUpgrade: 'Ativar Custódia Familiar ($10/mês)',
      btnCommit: 'Comprometer-me como Custódio ($10/mês — 15 chaves)',
      tierCommunityBtn: 'Ativar Custódia Familiar ($10/mês)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chaves de Acompanhamento Familiar (${available} de ${max} disponíveis)`,
      badge: 'Custódia Titular Activa',
      availableBadge: (available, max) => `${available} de ${max} disponíveis`,
      quotaLabel: 'Chaves Fraternas para Familiares',
      quotaStats: (redeemed, max) => `${redeemed} compartilhadas / ${max} totais`,
      directUseReminder: 'Seu plano de 15 chaves se divide em 5 Chaves Familiares Fixas (sem expiração para o lar direto) e 10 Chaves de Acompanhamento de 45 dias (reutilizáveis).',
      familyFixedTitle: '5 Chaves Familiares Fixas (Núcleo Direto)',
      familyFixedDesc: 'Para cônjuge, filhos ou pais. Não expiram em 45 dias; permanecem ativas enquanto você mantiver seu compromisso.',
      familyFixedShare: 'Compartilhar Chave Familiar Fixa',
      provisionalTitle: '10 Chaves de Acompanhamento (45 Dias — Reutilizáveis)',
      provisionalDesc: 'Para amigos e enfermos. Benefícios totais por 45 dias. Ao término, conservam seu acesso livre e a chave retorna automaticamente à sua cota.',
      provisionalShare: 'Compartilhar Chave de 45 Dias',
            btnShare: 'Compartilhar Chave de Acompanhamento com um Familiar',
      btnShareEmpty: 'Cotas de Acompanhamento Esgotadas',
      missionaryTitle: 'Mecenato Missionário & Fundo Fraterno',
      missionarySubtitle: 'Comunhão com Igrejas Sofredoras',
      missionaryDesc: 'Ofereça parte das suas cotas de chaves ao Fundo Fraterno para sustentar o altar de irmãos em países em guerra ativa e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      missionaryReflection: 'Cada chave que você oferta ao Fundo Fraterno acende silenciosamente a oração guiada e a vigília para um irmão que hoje sofre sob o rigor da provação.',
      donateLabel: 'Quantidade de chaves a doar:',
      availableOf: (available) => `de ${available} chave(s) disponíveis`,
      btnDonate: 'Doar ao Fundo Fraterno',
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
      btnSave: '📥 Guardar Orações e Áudios sem Conexão (~3 MB)',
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
      message: 'Trovandoti in una zona colpita da conflitto o emergenza umanitaria, hai accesso totale e illimitato a tutti gli strumenti di LumenPax: accompagnamento audio corale del Santo Rosario (a schermo attivo continuo), lampada votiva perpetua e arte sacra. Non è richiesto alcun contributo economico, donazione o impegno di custodia per pregare in pienezza.',
      btnAction: 'Entra in Preghiera',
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
      audio: 'Accompagnamento in Audio Corale continuo a schermo attivo per il Santo Rosario.',
      intentions: 'Fino a 3 intenzioni simultanee in preghiera permanente sul tuo altare.',
      media: 'Download quotidiano di Arte Sacra in alta definizione (1080x2400 px) per gli stati di WhatsApp/Instagram e accesso al Laboratorio Tessile Aperto mensile.',
      planTitle: 'Custodio de Fraternidad — $10 USD / mese',
      planBadge: 'Sostegno & Comunione',
      planDesc: 'Offerta volontaria per il sostegno del santuario, del Fondo Fraterno e della comunione in preghiera.',
      planKeys: '15 Chiavi Fraterne di Accompagnamento',
      btnCommit: 'Impegnarmi come Custode di Fraternità ($10 USD / mese)',
      tierCommunityTitle: 'Custodio de Fraternidad — $10 USD / mese',
      tierCommunityBadge: 'Sostegno & Comunione',
      tierCommunityDesc: 'Offerta volontaria per il sostegno del santuario, del Fondo Fraterno e della comunione in preghiera.',
      tierCommunityKeys: '15 Chiavi Fraterne di Accompagnamento',
      btn10: 'Impegnarmi come Custode di Fraternità ($10 USD / mese)',
    },
    variantB: {
      badge: 'Fondo Fraterno Attivo',
      freeAccess: 'Accesso Pieno & 100% Libero',
      title: 'Il tuo Altare è Sostenuto dalla Comunione Fraterna',
      description: 'Il tuo altare ha accesso libero grazie alla comunione fraterna. Hai Audio Corale, Lampada Continua e Arte Sacra abilitati per uso personale.',
      upgradeQuestion: 'Desideri condividere questo santuario con la tua famiglia?',
      optionalCustody: 'Se assumi l\'impegno di Custode, abiliterai la capacità esclusiva di generare e condividere chiavi di accesso diretto con i tuoi familiari e contribuire al Fondo Fraterno mondiale.',
      benefitFamily: 'Abilita 15 chiavi di uso diretto per la tua famiglia',
      benefitMissionary: 'Permette di offrire chiavi al Fondo Fraterno per i paesi in guerra.',
      btnUpgrade: 'Assumere la Custodia per Condividere Chiavi',
      btnCommit: 'Assumere la Custodia per Condividere Chiavi',
      btn10: 'Assumere la Custodia per Condividere Chiavi',
    },
    variantC: {
      badge: 'Uso Diretto Parrocchiale',
      panelTitle: (available, max) => `Chiavi Parrocchiali (${available} di ${max} disponibili)`,
      panelClarification: 'Chiavi di uso diretto per i fedeli e i malati della tua comunità (chi le riceve non genera sotto-chiavi). Le chiavi inattive per oltre 21 giorni vengono recuperate automaticamente per essere riassegnate.',
      pastoralRecycleNotice: (count) => `Avviso Pastorale: ${count} chiavi precedentemente distribuite non registravano attività da oltre 21 giorni. Quei fedeli conservano il loro accesso libero e le loro chiavi sono state ripristinate nella tua quota pastorale per essere riassegnate.`,
      pastoralInactivityNote: 'Riciclo Fraterno: Se una chiave pastorale non registra attività per 21 giorni consecutivi, ritorna automaticamente alla tua quota pastorale senza bloccare il fedele (che mantiene il suo altare nel livello libero), consentendo di assistere altri malati.',
            quotaLabel: 'Quote Parrocchiali',
      quotaStats: (redeemed, max) => `${redeemed} condivise / ${max} totali`,
      availableBadge: (available, max) => `${available} di ${max} disponibili`,
      btnShareAvailable: 'Condividi Chiave Parrocchiale con un Fedele o Malato',
      btnShareEmpty: 'Quote Parrocchiali Esaurite',
      personalNote: 'Il Ministero Sacerdotale è dedicato alla tua parrocchia. Se a titolo personale desideri generare chiavi per la tua famiglia o sostenere il Fondo Missionario, puoi assumere un impegno di Custode.',
      btnUpgrade: 'Attiva Custodia Familiare ($10/mese)',
      btnCommit: 'Impegnarmi come Custode ($10/mese — 15 chiavi)',
      tierCommunityBtn: 'Attiva Custodia Familiare ($10/mese)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chiavi di Accompagnamento Familiare (${available} di ${max} disponibili)`,
      badge: 'Custodia Titolare Attiva',
      availableBadge: (available, max) => `${available} di ${max} disponibili`,
      quotaLabel: 'Chiavi Fraterne per Familiari',
      quotaStats: (redeemed, max) => `${redeemed} condivise / ${max} totali`,
      directUseReminder: 'Il tuo piano di 15 chiavi si divide in 5 Chiavi Familiari Fisse (senza scadenza per la famiglia diretta) e 10 Chiavi di Accompagnamento da 45 giorni (riutilizzabili).',
      familyFixedTitle: '5 Chiavi Familiari Fisse (Nucleo Diretto)',
      familyFixedDesc: 'Per coniuge, figli o genitori. Non scadono dopo 45 giorni; rimangono attive finché mantieni la tua custodia.',
      familyFixedShare: 'Condividi Chiave Familiare Fissa',
      provisionalTitle: '10 Chiavi di Accompagnamento (45 Giorni — Riutilizzabili)',
      provisionalDesc: 'Per amici e malati. Benefici completi per 45 giorni. Al termine, conservano il loro accesso libero e la chiave viene automaticamente restituita alla tua quota.',
      provisionalShare: 'Condividi Chiave di 45 Giorni',
            btnShare: 'Condividi Chiave di Accompagnamento con un Familiare',
      btnShareEmpty: 'Quote di Accompagnamento Esaurite',
      missionaryTitle: 'Mecenatismo Missionario & Fondo Fraterno',
      missionarySubtitle: 'Comunione con le Chiese Sofferenti',
      missionaryDesc: 'Dona parte delle tue quote di chiavi al Fondo Fraterno per sostenere l\'altare di fratelli in paesi in guerra attiva e crisi umanitaria (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      missionaryReflection: 'Ogni chiave che doni al Fondo Fraterno accende silenziosamente la preghiera guidata e la veglia per un fratello che oggi soffre sotto il rigore della prova.',
      donateLabel: 'Numero di chiavi da donare:',
      availableOf: (available) => `di ${available} chiave(i) disponibili`,
      btnDonate: 'Dona al Fondo Fraterno',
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
      btnSave: '📥 Salva Preghiere e Audio Senza Connessione (~3 MB)',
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
      message: 'Parce que vous vous trouvez dans une région en conflit ou en situation d\'urgence humanitaire, vous bénéficiez d\'un accès total et sans restriction à tous les outils de LumenPax : accompagnement en audio choral du Saint Rosaire (avec écran actif continu), lampe votive perpétuelle et art sacré. Aucun apport financier, don ou engagement de custodie n\'est requis pour prier en plénitude.',
      btnAction: 'Entrer en Prière',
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
      audio: 'Accompagnement en Audio Choral continu avec écran actif pour le Saint Rosaire.',
      intentions: 'Jusqu\'à 3 intentions simultanées en prière permanente sur votre autel.',
      media: 'Téléchargement quotidien d\'Art Sacré en haute définition (1080x2400 px) pour statuts WhatsApp/Instagram et accès à l\'Atelier Textile Ouvert mensuel.',
      planTitle: 'Custodio de Fraternidad — 10 $ USD / mois',
      planBadge: 'Soutien & Communion',
      planDesc: 'Offrande volontaire pour le soutien du sanctuaire, le Fonds Fraternel et la communion de prière.',
      planKeys: '15 Clés Fraternelles d\'Accompagnement',
      btnCommit: 'M\'engager comme Custode de Fraternité (10 $ USD / mois)',
      tierCommunityTitle: 'Custodio de Fraternidad — 10 $ USD / mois',
      tierCommunityBadge: 'Soutien & Communion',
      tierCommunityDesc: 'Offrande volontaire pour le soutien du sanctuaire, le Fonds Fraternel et la communion de prière.',
      tierCommunityKeys: '15 Clés Fraternelles d\'Accompagnement',
      btn10: 'M\'engager comme Custode de Fraternité (10 $ USD / mois)',
    },
    variantB: {
      badge: 'Fonds Fraternel Actif',
      freeAccess: 'Accès Total & 100% Libre',
      title: 'Votre Autel est Soutenu par la Communion Fraternelle',
      description: 'Votre autel bénéficie d\'un accès libre grâce à la communion fraternelle. Vous avez l\'Audio Choral, la Lampe Perpétuelle et l\'Art Sacré activés pour un usage personnel.',
      upgradeQuestion: 'Souhaitez-vous partager ce sanctuaire avec votre famille ?',
      optionalCustody: 'Si vous assumez l\'engagement de Gardien, vous activerez la capacité exclusive de générer et de partager des clés d\'accès direct avec vos proches et de contribuer au Fonds Fraternel mondial.',
      benefitFamily: 'Permet d\'activer 15 clés d\'usage direct pour votre famille',
      benefitMissionary: 'Permet d\'offrir des clés au Fonds Fraternel pour les pays en guerre.',
      btnUpgrade: 'Assumer la Garde pour Partager des Clés',
      btnCommit: 'Assumer la Garde pour Partager des Clés',
      btn10: 'Assumer la Garde pour Partager des Clés',
    },
    variantC: {
      badge: 'Usage Direct Paroissial',
      panelTitle: (available, max) => `Clés Paroissiales (${available} sur ${max} disponibles)`,
      panelClarification: 'Clés d\'usage direct pour les fidèles et malades de votre communauté (les bénéficiaires ne génèrent pas de sous-clés). Les clés inactives depuis plus de 21 jours sont automatiquement récupérées pour être réassignées.',
      pastoralRecycleNotice: (count) => `Avis Pastoral : ${count} clés distribuées précédemment n\'avaient aucune activité depuis plus de 21 jours. Ces fidèles conservent leur accès gratuit, et leurs clés ont été rétablies dans votre quota pastoral pour être réattribuées.`,
      pastoralInactivityNote: 'Recyclage Fraternel : Si une clé pastorale n\'enregistre aucune activité pendant 21 jours consécutifs, elle retourne automatiquement à votre quota pastoral sans bloquer le fidèle (qui conserve son autel en accès gratuit), permettant d\'accompagner d\'autres malades.',
            quotaLabel: 'Quotas Paroissiaux',
      quotaStats: (redeemed, max) => `${redeemed} partagées / ${max} au total`,
      availableBadge: (available, max) => `${available} sur ${max} disponibles`,
      btnShareAvailable: 'Partager une Clé Paroissiale avec un Fidèle ou Malade',
      btnShareEmpty: 'Quotas Paroissiaux Épuisés',
      personalNote: 'Le Ministère Sacerdotal est dédié à votre paroisse. Si à titre personnel vous désirez générer des clés pour votre famille ou soutenir le Fonds Missionnaire, vous pouvez assumer un engagement de Custode.',
      btnUpgrade: 'Activer la Custodie Familiale (10 $/mois)',
      btnCommit: 'M\'engager comme Custode (10 $/mois — 15 clés)',
      tierCommunityBtn: 'Activer la Custodie Familiale (10 $/mois)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Clés d\'Accompagnement Familial (${available} sur ${max} disponibles)`,
      badge: 'Custodie Titulaire Active',
      availableBadge: (available, max) => `${available} sur ${max} disponibles`,
      quotaLabel: 'Clés Fraternelles pour les Proches',
      quotaStats: (redeemed, max) => `${redeemed} partagées / ${max} au total`,
      directUseReminder: 'Votre plan de 15 clés se divise en 5 Clés Familiales Fixes (sans expiration pour le foyer direct) et 10 Clés d\'Accompagnement de 45 jours (réutilisables).',
      familyFixedTitle: '5 Clés Familiales Fixes (Noyau Direct)',
      familyFixedDesc: 'Pour le conjoint, les enfants ou les parents. N\'expirent pas après 45 jours ; restent actives tant que vous maintenez votre garde.',
      familyFixedShare: 'Partager la Clé Familiale Fixe',
      provisionalTitle: '10 Clés d\'Accompagnement (45 Jours — Réutilisables)',
      provisionalDesc: 'Pour les amis et malades. Pleins bénéfices pendant 45 jours. À l\'issue, ils conservent leur accès gratuit et la clé est automatiquement restituée à votre quota.',
      provisionalShare: 'Partager la Clé de 45 Jours',
            btnShare: 'Partager une Clé d\'Accompagnement avec un Proche',
      btnShareEmpty: 'Quotas d\'Accompagnement Épuisés',
      missionaryTitle: 'Mécénat Missionnaire & Fonds Fraternel',
      missionarySubtitle: 'Communion avec les Églises Souffrantes',
      missionaryDesc: 'Offrez une partie de vos quotas de clés au Fonds Fraternel pour soutenir l\'autel de frères dans les pays en guerre et crise humanitaire (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      missionaryReflection: 'Chaque clé que vous offrez au Fonds Fraternel allume silencieusement la prière guidée et la vigile pour un frère qui souffre aujourd\'hui sous la rigueur de l\'épreuve.',
      donateLabel: 'Nombre de clés à offrir :',
      availableOf: (available) => `sur ${available} clé(s) disponible(s)`,
      btnDonate: 'Faire une Offrande au Fonds Fraternel',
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
      btnSave: '📥 Enregistrer Prières et Audios Hors Ligne (~3 Mo)',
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
      message: 'Ponieważ znajdujesz się w rejonie objętym konfliktem zbrojnym lub kryzysem humanitarnym, masz pełny i nieograniczony dostęp do wszystkich narzędzi LumenPax: chóralnego towarzyszenia audio w Świętym Różańcu (przy aktywnym ekranie), wiecznej lampki wotywnej i sztuki sakralnej. Nie wymaga się od Ciebie żadnych wpłat, darowizn ani podejmowania zobowiązań kustosza, by modlić się w pełni.',
      btnAction: 'Wejdź w Modlitwę',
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
      audio: 'Ciągłe chóralne towarzyszenie audio przy aktywnym ekranie w Świętym Różańcu.',
      intentions: 'Do 3 jednoczesnych intencji w stałej modlitwie na twoim ołtarzu.',
      media: 'Codzienne pobieranie Sztuki Sakralnej w wysokiej rozdzielczości (1080x2400 px) na statusy WhatsApp/Instagram oraz dostęp do comiesięcznych Otwartych Warsztatów Tekstylnych.',
      planTitle: 'Custodio de Fraternidad — 10 USD / mies.',
      planBadge: 'Podtrzymanie & Komunia',
      planDesc: 'Dobrowolna ofiara na podtrzymanie sanktuarium, Funduszu Braterskiego i komunii modlitewnej.',
      planKeys: '15 Braterskich Kluczy Towarzyszenia',
      btnCommit: 'Zobowiąż się jako Kustosz Braterstwa (10 USD / mies.)',
      tierCommunityTitle: 'Custodio de Fraternidad — 10 USD / mies.',
      tierCommunityBadge: 'Podtrzymanie & Komunia',
      tierCommunityDesc: 'Dobrowolna ofiara na podtrzymanie sanktuarium, Funduszu Braterskiego i komunii modlitewnej.',
      tierCommunityKeys: '15 Braterskich Kluczy Towarzyszenia',
      btn10: 'Zobowiąż się jako Kustosz Braterstwa (10 USD / mies.)',
    },
    variantB: {
      badge: 'Fundusz Braterski Aktywny',
      freeAccess: 'Pełny i w 100% Wolny Dostęp',
      title: 'Twój Ołtarz jest Wspierany przez Wspólnotę Braterską',
      description: 'Twój ołtarz ma bezpłatny dostęp dzięki braterskiej wspólnocie. Masz włączony chorał audio, wieczną lampkę i sztukę sakralną do użytku osobistego.',
      upgradeQuestion: 'Czy chcesz dzielić się tym sanktuarium ze swoją rodziną?',
      optionalCustody: 'Jeśli podejmiesz zobowiązanie Kustosza, odblokujesz wyłączną możliwość generowania i udostępniania bezpośrednich kluczy dostępu dla swoich bliskich oraz wspierania światowego Funduszu Braterskiego.',
      benefitFamily: 'Umożliwia 15 kluczy bezpośredniego użytku dla Twojej rodziny',
      benefitMissionary: 'Pozwala ofiarować klucze do Funduszu Braterskiego dla krajów ogarniętych wojną.',
      btnUpgrade: 'Podejmij Kustodię, aby Dzielić się Kluczami',
      btnCommit: 'Podejmij Kustodię, aby Dzielić się Kluczami',
      btn10: 'Podejmij Kustodię, aby Dzielić się Kluczami',
    },
    variantC: {
      badge: 'Bezpośredni Użytek Parafialny',
      panelTitle: (available, max) => `Parafialne Klucze Kapłańskie (${available} z ${max} dostępnych)`,
      panelClarification: 'Klucze bezpośredniego użytku dla wiernych i chorych Twojej wspólnoty (odbiorcy nie tworzą podkluczy). Klucze nieaktywne przez ponad 21 dni są automatycznie odzyskiwane do ponownego przydzielenia.',
      pastoralRecycleNotice: (count) => `Ogłoszenie Duszpasterskie: ${count} przekazanych wcześniej kluczy nie wykazywało aktywności przez ponad 21 dni. Wierni ci zachowują darmowy dostęp, a ich klucze zostały przywrócone do puli parafialnej w celu ponownego przydzielenia.`,
      pastoralInactivityNote: 'Braterski Recykling: Jeśli klucz duszpasterski nie odnotuje aktywności przez 21 kolejnych dni, automatycznie wraca do Twojej puli parafialnej bez blokowania parafianina (który zachowuje darmowy dostęp do ołtarza), umożliwiając objęcie opieką innych chorych.',
            quotaLabel: 'Pule Parafialne Kapłańskie',
      quotaStats: (redeemed, max) => `${redeemed} przekazanych / ${max} łącznie`,
      availableBadge: (available, max) => `${available} z ${max} dostępnych`,
      btnShareAvailable: 'Przekaż Klucz Parafialny Parafianinowi lub Choremu',
      btnShareEmpty: 'Pula Parafialna Wykorzystana',
      personalNote: 'Posługa kapłańska jest dedykowana Twojej parafii. Jeśli osobiście pragniesz generować klucze dla rodziny lub wesprzeć Fundusz Misyjny, możesz podjąć zobowiązanie Kustosza.',
      btnUpgrade: 'Aktywuj Kustodię Rodzinną ($10/miesiąc)',
      btnCommit: 'Zobowiąż się jako Kustosz ($10/miesiąc — 15 kluczy)',
      tierCommunityBtn: 'Aktywuj Kustodię Rodzinną ($10/miesiąc)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Klucze Towarzyszenia Rodzinnego (${available} z ${max} dostępnych)`,
      badge: 'Aktywna Kustodia Tytularna',
      availableBadge: (available, max) => `${available} z ${max} dostępnych`,
      quotaLabel: 'Braterskie Klucze dla Rodziny',
      quotaStats: (redeemed, max) => `${redeemed} przekazanych / ${max} łącznie`,
      directUseReminder: 'Twój plan 15 kluczy dzieli się na 5 Stałych Kluczy Rodzinnych (bez wygasania dla najbliższych) oraz 10 Kluczy Towarzyszenia na 45 dni (odnawialnych).',
      familyFixedTitle: '5 Stałych Kluczy Rodzinnych (Najbliższa Rodzina)',
      familyFixedDesc: 'Dla małżonka, dzieci lub rodziców. Nie wygasają po 45 dniach; pozostają aktywne tak długo, jak utrzymujesz kustodię.',
      familyFixedShare: 'Udostępnij Stały Klucz Rodzinny',
      provisionalTitle: '10 Kluczy Towarzyszenia (45 Dni — Odnawialne)',
      provisionalDesc: 'Dla przyjaciół i chorych. Pełne korzyści przez 45 dni. Po tym czasie zachowują darmowy dostęp, a klucz automatycznie wraca do Twojej puli.',
      provisionalShare: 'Udostępnij Klucz na 45 Dni',
            btnShare: 'Podziel się Kluczem Towarzyszenia z Bliskim',
      btnShareEmpty: 'Pula Towarzyszenia Wykorzystana',
      missionaryTitle: 'Mecenat Misyjny & Fundusz Braterski',
      missionarySubtitle: 'Komunia z Kościołami Cierpiącymi',
      missionaryDesc: 'Ofiaruj część swoich kluczy do Funduszu Braterskiego, aby podtrzymać ołtarz braci w krajach ogarniętych wojną i kryzysem humanitarnym (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      missionaryReflection: 'Każdy klucz, który ofiarujesz do Funduszu Braterskiego, po cichu rozpala modlitwę prowadzoną i czuwanie dla brata, który cierpi dziś pod ciężarem próby.',
      donateLabel: 'Liczba kluczy do ofiarowania:',
      availableOf: (available) => `z ${available} dostępnych kluczy`,
      btnDonate: 'Ofiaruj do Funduszu Braterskiego',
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
      btnSave: '📥 Zapisz Modlitwy i Nagrania Offline (~3 MB)',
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
      message: 'Da du dich in einem Gebiet unter Konflikt oder humanitärer Notlage befindest, hast du uneingeschränkten Vollzugriff auf alle Werkzeuge von LumenPax: Chorbegleitung des Heiligen Rosenkranzes (bei aktivem Bildschirm), ewige Opferkerze und Sakralkunst. Du musst keine finanziellen Beiträge leisten, um in voller Andacht zu beten.',
      btnAction: 'Ins Gebet eintreten',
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
      audio: 'Kontinuierliche Chorbegleitung bei aktivem Bildschirm für den Heiligen Rosenkranz.',
      intentions: 'Bis zu 3 gleichzeitige Anliegen im dauerhaften Gebet an deinem Altar.',
      media: 'Täglicher Download von Sakralkunst in hoher Auflösung (1080x2400 px) für WhatsApp/Instagram-Statusmeldungen und monatlicher Zugang zur Offenen Textilwerkstatt.',
      planTitle: 'Hüterschaft der Brüderlichkeit — $10 USD / Monat',
      planBadge: 'Erhaltung & Gemeinschaft',
      planDesc: 'Freiwillige Opfergabe zur Erhaltung des Heiligtums, des Hilfsfonds und der Gebetsgemeinschaft.',
      planKeys: '15 brüderliche Begleitschlüssel',
      btnCommit: 'Als Hüter der Brüderlichkeit verpflichten ($10 USD / Monat)',
      tierCommunityTitle: 'Hüterschaft der Brüderlichkeit — $10 USD / Monat',
      tierCommunityBadge: 'Erhaltung & Gemeinschaft',
      tierCommunityDesc: 'Freiwillige Opfergabe zur Erhaltung des Heiligtums, des Hilfsfonds und der Gebetsgemeinschaft.',
      tierCommunityKeys: '15 brüderliche Begleitschlüssel',
      btn10: 'Als Hüter der Brüderlichkeit verpflichten ($10 USD / Monat)',
    },
    variantB: {
      badge: 'Brüderlicher Hilfsfonds aktiv',
      freeAccess: 'Vollständiger & 100% freier Zugang',
      title: 'Dein Altar wird von der brüderlichen Gemeinschaft getragen',
      description: 'Dein Altar hat dank brüderlicher Gemeinschaft freien Zugang. Dir stehen Choral-Audio, Ewiges Licht und sakrale Kunst für den persönlichen Gebrauch zur Verfügung.',
      upgradeQuestion: 'Möchtest du dieses Heiligtum mit deiner Familie teilen?',
      optionalCustody: 'Wenn du die Verpflichtung eines Hüters übernimmst, schaltest du die exklusive Fähigkeit frei, direkte Zugangsschlüssel für deine Familie zu erstellen und zum weltweiten Brüderlichen Fonds beizutragen.',
      benefitFamily: 'Schaltet 15 Schlüssel zur direkten Nutzung für deine Familie frei',
      benefitMissionary: 'Ermöglicht das Spenden von Schlüsseln an den Hilfsfonds für Länder im Krieg.',
      btnUpgrade: 'Hüterschaft übernehmen, um Schlüssel zu teilen',
      btnCommit: 'Hüterschaft übernehmen, um Schlüssel zu teilen',
      btn10: 'Hüterschaft übernehmen, um Schlüssel zu teilen',
    },
    variantC: {
      badge: 'Direkte pfarreiliche Nutzung',
      panelTitle: (available, max) => `Pfarreiliche Schlüssel (${available} von ${max} verfügbar)`,
      panelClarification: 'Schlüssel zur direkten Nutzung für Gläubige und Kranke deiner Gemeinde. Schlüssel, die länger als 21 Tage inaktiv sind, werden automatisch wiederhergestellt.',
      pastoralRecycleNotice: (count) => `Pastoraler Hinweis: ${count} Schlüssel waren über 21 Tage inaktiv und wurden wiederhergestellt.`,
      pastoralInactivityNote: 'Brüderliches Recycling: Wenn ein pastoraler Schlüssel 21 Tage lang inaktiv ist, kehrt er automatisch zurück, ohne den Gläubigen zu blockieren.',
            quotaLabel: 'Pfarreiliche Kontingente',
      quotaStats: (redeemed, max) => `${redeemed} geteilt / ${max} insgesamt`,
      availableBadge: (available, max) => `${available} von ${max} verfügbar`,
      btnShareAvailable: 'Pfarreischlüssel mit Gläubigem oder Kranken teilen',
      btnShareEmpty: 'Pfarreikontingente erschöpft',
      personalNote: 'Der priesterliche Dienst ist deiner Pfarrei gewidmet. Wenn du persönlich Schlüssel für deine Familie erzeugen oder den Missionsfonds unterstützen möchtest, kannst du eine Hüterschaft übernehmen.',
      btnUpgrade: 'Familienhüterschaft aktivieren ($10/Monat)',
      btnCommit: 'Als Hüter verpflichten ($10/Monat — 15 Schlüssel)',
      tierCommunityBtn: 'Familienhüterschaft aktivieren ($10/Monat)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Familiäre Begleitschlüssel (${available} von ${max} verfügbar)`,
      badge: 'Aktive Haupthüterschaft',
      availableBadge: (available, max) => `${available} von ${max} verfügbar`,
      quotaLabel: 'Brüderliche Schlüssel für Angehörige',
      quotaStats: (redeemed, max) => `${redeemed} geteilt / ${max} insgesamt`,
      directUseReminder: 'Dein Plan mit 15 Schlüsseln ist unterteilt in 5 feste Familienschlüssel und 10 Begleitschlüssel für 45 Tage (wiederverwendbar).',
      familyFixedTitle: '5 Feste Familienschlüssel',
      familyFixedDesc: 'Für Ehepartner, Kinder oder Eltern. Keine 45-Tage-Ablauffrist.',
      familyFixedShare: 'Festen Familienschlüssel teilen',
      provisionalTitle: '10 Begleitschlüssel (45 Tage)',
      provisionalDesc: 'Für Freunde und Kranke. 45 Tage volle Vorteile, danach automatische Rückkehr.',
      provisionalShare: '45-Tage-Schlüssel teilen',
            btnShare: 'Begleitschlüssel mit einem Angehörigen teilen',
      btnShareEmpty: 'Begleitkontingente erschöpft',
      missionaryTitle: 'Missionspatronat & Brüderlicher Hilfsfonds',
      missionarySubtitle: 'Gemeinschaft mit leidenden Kirchen',
      missionaryDesc: 'Bringe einen Teil deiner Schlüsselkontingente dem Brüderlichen Hilfsfonds dar, um den Altar von Brüdern in Ländern mit aktivem Krieg und humanitärer Krise zu tragen (Palästina, Ukraine, Sudan, Kuba, Libanon, DR Kongo, Syrien, Nicaragua, Südsudan, Haiti, Mosambik und Venezuela).',
      missionaryReflection: 'Jeder Schlüssel, den du dem Brüderlichen Hilfsfonds darbringst, entzündet im Stillen das begleitete Gebet und die Gebetswache für einen Bruder oder eine Schwester im schweren Leid der Prüfung.',
      donateLabel: 'Anzahl der darzubringenden Schlüssel:',
      availableOf: (available) => `von ${available} verfügbaren Schlüssel(n)`,
      btnDonate: 'Dem Brüderlichen Hilfsfonds darbringen',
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
      btnSave: '📥 Gebete und Audios offline speichern (~3 MB)',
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
      btnAction: 'Pumasok sa Panalangin',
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
      audio: 'Tuloy-tuloy na kasaliw na koro na may aktibong screen para sa Banal na Rosaryo.',
      intentions: 'Hanggang 3 sabay-sabay na intensiyon sa palagiang panalangin sa iyong dambana.',
      media: 'Pang-araw-araw na pag-download ng Sagradong Sining sa mataas na resolusyon (1080x2400 px) para sa status ng WhatsApp/Instagram at paglahok sa buwanang Bukas na Pagawaan ng Tela.',
      planTitle: 'Tagapangalaga ng Kapatiran — $10 USD / buwan',
      planBadge: 'Pagpapanatili at Pakikipagkaisa',
      planDesc: 'Kusang-loob na alay para sa pagtataguyod ng santuwaryo, ng Pondong Kapatiran, at ng pakikiisa sa panalangin.',
      planKeys: '15 Susi ng Kapatiran sa Pagsama',
      btnCommit: 'Mangako bilang Tagapangalaga ng Kapatiran ($10 USD / buwan)',
      tierCommunityTitle: 'Tagapangalaga ng Kapatiran — $10 USD / buwan',
      tierCommunityBadge: 'Pagpapanatili at Pakikipagkaisa',
      tierCommunityDesc: 'Kusang-loob na alay para sa pagtataguyod ng santuwaryo, ng Pondong Kapatiran, at ng pakikiisa sa panalangin.',
      tierCommunityKeys: '15 Susi ng Kapatiran sa Pagsama',
      btn10: 'Mangako bilang Tagapangalaga ng Kapatiran ($10 USD / buwan)',
    },
    variantB: {
      badge: 'Aktibo ang Pondong Kapatiran',
      freeAccess: 'Buo at 100% Libreng Paggamit',
      title: 'Ang Iyong Dambana ay Itinataguyod ng Kapatirang Kristiyano',
      description: 'Ang iyong altar ay may libreng access salamat sa kapatirang pakikiisa. Naka-enable ang Choral Audio, Perpetual Lamp, at Sagradong Sining para sa pansariling paggamit.',
      upgradeQuestion: 'Nais mo bang ibahagi ang santuwaryong ito sa iyong pamilya?',
      optionalCustody: 'Kung tatanggapin mo ang pangako ng Tagapangalaga, paganahin mo ang eksklusibong kakayahang bumuo at magbahagi ng mga direktang susi sa pag-access sa iyong mga kapamilya at mag-ambag sa pandaigdigang Fraternal Fund.',
      benefitFamily: 'Nagpapagana ng 15 susi para sa direktang paggamit ng iyong pamilya',
      benefitMissionary: 'Nagpapahintulot na mag-alay ng mga susi sa Pondong Kapatiran para sa mga bansang may digmaan.',
      btnUpgrade: 'Tanggapin ang Pangangalaga upang Magbahagi ng mga Susi',
      btnCommit: 'Tanggapin ang Pangangalaga upang Magbahagi ng mga Susi',
      btn10: 'Tanggapin ang Pangangalaga upang Magbahagi ng mga Susi',
    },
    variantC: {
      badge: 'Direktang Paggamit sa Parokya',
      panelTitle: (available, max) => `Mga Susing Parokyal (${available} sa ${max} ang magagamit)`,
      panelClarification: 'Mga susi para sa mga mananampalataya at may sakit sa iyong komunidad. Ang mga susing hindi aktibo nang mahigit 21 araw ay awtomatikong ibinabalik.',
      pastoralRecycleNotice: (count) => `Pansimbahang Abiso: ${count} susi ang walang aktibidad nang higit sa 21 araw at naibalik sa iyong quota.`,
      pastoralInactivityNote: 'Pagbabalik: Kung ang susi ay hindi nagamit sa loob ng 21 araw, awtomatiko itong babalik sa iyong quota nang hindi bina-block ang kapatid.',
            quotaLabel: 'Mga Puwestong Parokyal',
      quotaStats: (redeemed, max) => `${redeemed} naibahagi / ${max} kabuuan`,
      availableBadge: (available, max) => `${available} sa ${max} ang magagamit`,
      btnShareAvailable: 'Ibahagi ang Susing Parokyal sa Mananampalataya o May-sakit',
      btnShareEmpty: 'Ubos na ang Puwestong Parokyal',
      personalNote: 'Ang Parihang Ministeryo ay nakalaan sa iyong parokya. Kung nais mong lumikha ng mga susi para sa iyong pamilya o mag-ambag sa Pondong Misyonero, maaari kang mangako bilang Tagapangalaga.',
      btnUpgrade: 'Paganahin ang Pangangalaga sa Pamilya ($10/buwan)',
      btnCommit: 'Mangako bilang Tagapangalaga ($10/buwan — 15 susi)',
      tierCommunityBtn: 'Paganahin ang Pangangalaga sa Pamilya ($10/buwan)',
    },
    donorPanel: {
      availableHeader: (available, max) => `Mga Susi ng Pagsama sa Pamilya (${available} sa ${max} ang magagamit)`,
      badge: 'Aktibong Pangunahing Tagapangalaga',
      availableBadge: (available, max) => `${available} sa ${max} ang magagamit`,
      quotaLabel: 'Mga Susi ng Kapatiran para sa Pamilya',
      quotaStats: (redeemed, max) => `${redeemed} naibahagi / ${max} kabuuan`,
      directUseReminder: 'Ang iyong 15 susi ay nahahati sa 5 Nakatakdang Susi ng Pamilya at 10 Susi ng Pakikisama para sa 45 araw.',
      familyFixedTitle: '5 Nakatakdang Susi ng Pamilya',
      familyFixedDesc: 'Para sa asawa, mga anak, o magulang. Walang expiration na 45 araw.',
      familyFixedShare: 'Ibahagi ang Susi ng Pamilya',
      provisionalTitle: '10 Susi ng Pakikisama (45 Araw)',
      provisionalDesc: 'Para sa mga kaibigan at may sakit. Buong benepisyo sa loob ng 45 araw, pagkatapos ay awtomatikong babalik.',
      provisionalShare: 'Ibahagi ang Susi ng 45 Araw',
            btnShare: 'Ibahagi ang Susi ng Pagsama sa Kapamilya',
      btnShareEmpty: 'Ubos na ang Puwesto sa Pagsama',
      missionaryTitle: 'Patronatong Misyonero at Pondong Kapatiran',
      missionarySubtitle: 'Pakikipagkaisa sa mga Naghihirap na Simbahan',
      missionaryDesc: 'Ihandog ang bahagi ng iyong mga susi sa Pondong Kapatiran upang suportahan ang dambana ng mga kapatid sa mga bansang may aktibong digmaan at krisis (Palestina, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, Timog Sudan, Haiti, Mozambique at Venezuela).',
      missionaryReflection: 'Bawat susi na iyong iniaalay sa Pondong Kapatiran ay tahimik na nagsisindi ng ginagabayang panalangin at pagbabantay para sa isang kapatid na nagdurusa sa ilalim ng pagsubok.',
      donateLabel: 'Bilang ng susi na ihahandog:',
      availableOf: (available) => `mula sa ${available} na magagamit na susi`,
      btnDonate: 'Ihandog sa Pondong Kapatiran',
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
      btnSave: '📥 I-save ang mga Panalangin at Audio Offline (~3 MB)',
      saving: 'Inililigtas ang mga audio at panalangin...',
      savedBadge: '✓ Magagamit 100% nang walang internet',
      updateBtn: 'I-update',
      benefit: 'Santuwaryo Offline: Mga panalangin at audio 100% magagamit nang walang internet',
    },
  },
};

const TEXTS: Record<SupportedLocale, CustodyTexts> = {
  es: BASE_TEXTS.es,
  en: BASE_TEXTS.en,
  pt: BASE_TEXTS.pt,
  it: BASE_TEXTS.it,
  fr: BASE_TEXTS.fr,
  pl: BASE_TEXTS.pl,
  de: BASE_TEXTS.de,
  tl: BASE_TEXTS.tl,
  ml: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · സഹോദര കൂട്ടായ്മ',
    shareMessage: 'ഈ അൾത്താരയിൽ പ്രാർത്ഥനയിൽ ഒന്നാകാൻ ഞാൻ നിങ്ങൾക്ക് ഒരു ക്ഷണം പങ്കിടുന്നു:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · സഭാ കൂട്ടായ്മ',
      title: 'നിങ്ങളുടെ അൾത്താര സ്നേഹപൂർവ്വം പരിപാലിക്കപ്പെടുന്നു',
      btnAction: 'പ്രാർത്ഥനയിലേക്ക് പ്രവേശിക്കുക'
    }
  },
  id: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · Kunci Persaudaraan',
    shareMessage: 'Saya membagikan undangan persaudaraan untuk menemani altar ini dalam doa:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · Persekutuan Persaudaraan',
      title: 'Altar Anda Sepenuhnya Didukung oleh Kasih Persaudaraan',
      btnAction: 'Masuk ke dalam Doa'
    }
  },
  vi: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · Khóa Canh Giữ Huynh Đệ',
    shareMessage: 'Tôi chia sẻ lời mời huynh đệ để đồng hành cùng bàn thờ này dalam lời cầu nguyện:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · Hiệp Thông Huynh Đệ',
      title: 'Bàn Thờ Của Bạn Được Nâng Đỡ Trọn Vẹn Nhờ Lòng Bác Ái Huynh Đệ',
      btnAction: 'Bước Vào Cầu Nguyện'
    }
  },
  ko: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · 형제애의 열쇠',
    shareMessage: '기도 안에서 이 제대와 함께하기 위한 형제적 초대를 나눕니다:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · 형제적 일치',
      title: '당신의 제대는 형제적 사랑으로 온전히 지탱되고 있습니다',
      btnAction: '기도에 들어가기'
    }
  },
  sw: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · Ufunguo wa Kifamilia',
    shareMessage: 'Ninakushirikisha mwaliko wa kidugu kuandamana na madhabahu hii katika sala:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · Ushirika wa Kidugu',
      title: 'Madhabahu Yako Inategemezwa Kikamilifu na Upendo wa Kidugu',
      btnAction: 'Ingia Katika Sala'
    }
  },
  hr: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · Bratovštinski Ključ',
    shareMessage: 'Dijelim s vama bratski poziv da pratite ovaj oltar u molitvi:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · Bratsko Zajedništvo',
      title: 'Vaš Oltar je u Potpunosti Podržan Bratskom Ljubavlju',
      btnAction: 'Uđi u Molitvu'
    }
  },
  ht: {
    ...BASE_TEXTS.en,
    shareTitle: 'LumenPax · Kle Koustòd Fratènèl',
    shareMessage: 'M ap pataje yon envitasyon fratènèl avèk ou pou akonpaye lotèl sa a nan lapriyè:',
    altarModal: {
      ...BASE_TEXTS.en.altarModal,
      badge: 'LumenPax · Kominon Fratènèl',
      title: 'Lotèl Ou a Soutni Nèt pa Karite Fratènèl',
      btnAction: 'Antre nan Lapriyè'
    }
  },
};

export function getCustodyTexts(locale: string): CustodyTexts {
  const norm = (locale || 'es').toLowerCase().slice(0, 2) as SupportedLocale;
  return TEXTS[norm] || TEXTS.es;
}
