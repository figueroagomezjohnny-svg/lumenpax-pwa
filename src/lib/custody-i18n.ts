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
  // Variante A: Compromiso de Custodio
  variantA: {
    badge: string;
    title: string;
    description: string;
    benefitsHeader: string;
    missionary: string;
    familyKeys: string;
    candle: string;
    audio: string;
    devotional: string;
    intentions: string;
    media: string;
    tierPersonalTitle: string;
    tierPersonalDesc: string;
    tierPersonalKeys: string;
    tierCommunityTitle: string;
    tierCommunityBadge: string;
    tierCommunityDesc: string;
    tierCommunityKeys: string;
    btn5: string;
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
    btn5: string;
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
    tierPersonalBtn: string;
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
    altarModal: {
      badge: 'LumenPax · Comunión Fraterna',
      title: 'Tu Altar está Plenamente Sostenido por la Caridad Fraterna',
      message: 'Por encontrarte en una zona bajo conflicto o emergencia humanitaria, dispones de acceso total e irrestricto a todas las herramientas de LumenPax: acompañamiento en audio coral del Santo Rosario (incluso con pantalla bloqueada), lámpara votiva continua y arte sacro. No requieres realizar aportes económicos, donaciones ni asumir compromisos de custodia para rezar con plenitud.',
      btnAction: '[ Entrar en Oración ]',
    },
    variantA: {
      badge: 'Compromiso Fraterno',
      title: 'Compromiso de Custodio',
      description: 'Al asumir la custodia de LumenPax, no solo sostienes este santuario y compartes llaves con tus seres queridos: tu generosidad se convierte en un acto vivo de caridad cristiana que sostiene gratuitamente el altar de hermanos en territorios bajo guerra, persecución y emergencia humanitaria. Gracias a tu compromiso, ellos acceden de forma libre y plena a todas las herramientas de oración.',
      benefitsHeader: 'Beneficios del Compromiso de Custodio:',
      missionary: 'Mecenazgo Misionero & Fondo Fraterno: Tu aporte garantiza el acceso 100% libre al audio coral, lámpara continua y arte sacro para comunidades en zonas de conflicto y crisis (Palestina, Ucrania, Sudán, Cuba, Líbano, R. D. del Congo, Siria, Nicaragua, Sudán del Sur, Haití, Mozambique y Venezuela).',
      familyKeys: 'Llaves de Acompañamiento Familiar: 5 llaves ($5/mes) o 15 llaves ($10/mes) de uso directo para bendecir a tus familiares y círculos de oración (quienes las reciben no generan llaves derivadas).',
      candle: 'Lámpara Votiva Continua (Cirio encendido perpetuo sin caducidad de 7 días).',
      audio: 'Audio coral asistido en segundo plano para el Santo Rosario (incluso con pantalla bloqueada).',
      devotional: 'Devocionario Personal (Alba y Ocaso): Modo de lectura inmersiva para oraciones matutinas y nocturnas. Diseñado para el recogimiento de mayores y enfermos, y como una herramienta ideal para cultivar el hábito de oración en niños y adolescentes.',
      intentions: 'Hasta 3 intenciones simultáneas en oración permanente en tu altar.',
      media: 'Acervo gráfico litúrgico diario para estados de redes sociales y recogimiento.',
      tierPersonalTitle: 'Custodia Personal',
      tierPersonalDesc: 'Ofrenda voluntaria para el sostenimiento del altar y oración continua.',
      tierPersonalKeys: '5 Llaves de Acompañamiento',
      tierCommunityTitle: 'Custodia Comunitaria',
      tierCommunityBadge: 'Recomendada',
      tierCommunityDesc: 'Ofrenda fraterna para familias extendidas y pequeños grupos de oración.',
      tierCommunityKeys: '15 Llaves de Acompañamiento',
      btn5: '[ Comprometerme como Custodio ($5/mes — 5 llaves) ]',
      btn10: '[ Custodia Comunitaria ($10/mes — 15 llaves) ]',
    },
    variantB: {
      badge: 'Fondo Fraterno Activo',
      freeAccess: 'Acceso Pleno & 100% Libre',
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
      badge: 'Uso Directo Parroquial',
      panelTitle: (available, max) => `Llaves Pastorales Parroquiales (${available} de ${max} disponibles)`,
      panelClarification: 'Llaves de uso directo para los fieles y enfermos de tu comunidad (quienes las reciben no generan sub-llaves).',
      quotaLabel: 'Cupos Pastorales Parroquiales',
      quotaStats: (redeemed, max) => `${redeemed} compartidas / ${max} totales`,
      availableBadge: (available, max) => `${available} de ${max} disponibles`,
      btnShareAvailable: 'Compartir Llave Pastoral a un Feligrés o Enfermo',
      btnShareEmpty: 'Cupos Pastorales Agotados',
      personalNote: 'El Ministerio Pastoral está dedicado a tu parroquia y no incluye las llaves personales para familiares. Si a título personal deseas generar llaves para tu familia o aportar al Fondo Misionero, puedes asumir un compromiso de Custodio.',
      btnUpgrade: '[ Activar Custodia Familiar ($5 o $10/mes) ]',
      tierPersonalBtn: '[ Custodia Personal · 5 llaves ($5/mes) ]',
      tierCommunityBtn: '[ Custodia Comunitaria · 15 llaves ($10/mes) ]',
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
      missionaryReflection: 'Cada llave que ofrendas al Fondo Fraterno es un acto de amor fraterno: enciende silenciosamente la oración guiada y el cirio de oración para un hermano que hoy sufre en soledad o bajo el rigor de la prueba.',
      donateLabel: 'Cantidad de llaves a ofrendar:',
      availableOf: (available) => `de ${available} llave(s) disponibles`,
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
      badge: 'Fraternal Commitment',
      title: 'Custodian Commitment',
      description: 'By taking on the custody of LumenPax, you not only sustain this sanctuary and share keys with your loved ones: your generosity becomes a living act of Christian charity that freely sustains the altars of brothers and sisters in lands facing war, persecution, and humanitarian emergency. Thanks to your commitment, they receive full and free access to all prayer tools.',
      benefitsHeader: 'Custodian Commitment Blessings & Features:',
      missionary: 'Missionary Patronage & Fraternal Fund: Your contribution guarantees 100% free access to choral audio, continuous votive lamp, and sacred art for communities in conflict and crisis zones (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      familyKeys: 'Family Accompaniment Keys: 5 keys ($5/month) or 15 keys ($10/month) for direct use to bless your family and prayer circles (recipients do not generate derivative keys).',
      candle: 'Perpetual Votive Lamp (Continuous burning candle without 7-day expiration).',
      audio: 'Background choral assistance for the Holy Rosary (even with your screen locked).',
      devotional: 'Personal Devotional (Dawn & Dusk): Immersive reading mode for morning and evening prayers. Ideal for the elderly and sick, and for building daily prayer habits in children and teens.',
      intentions: 'Up to 3 simultaneous permanent prayer intentions on your altar.',
      media: 'Daily liturgical artwork for social media and spiritual recollection.',
      tierPersonalTitle: 'Personal Custody',
      tierPersonalDesc: 'Voluntary offering to sustain the digital altar and perpetual prayer.',
      tierPersonalKeys: '5 Accompaniment Keys',
      tierCommunityTitle: 'Community Custody',
      tierCommunityBadge: 'Recommended',
      tierCommunityDesc: 'Fraternal offering for extended families and small prayer groups.',
      tierCommunityKeys: '15 Accompaniment Keys',
      btn5: '[ Commit as a Custodian ($5/month — 5 keys) ]',
      btn10: '[ Community Custody ($10/month — 15 keys) ]',
    },
    variantB: {
      badge: 'Fraternal Fund Active',
      freeAccess: 'Full & 100% Free Access',
      title: 'Your Altar is Fully Sustained by Fraternal Charity',
      description: 'Because you are in an area experiencing conflict or humanitarian crisis, you have full and unrestricted access to all LumenPax tools: choral audio accompaniment for the Holy Rosary (even with your screen locked), perpetual votive lamp, and sacred art. You are not required to make financial contributions, donations, or take on custody commitments to pray in fullness.',
      upgradeQuestion: 'Would you like to undertake voluntary custody to share with your family?',
      optionalCustody: 'This altar is sustained by the kindness of custodians from other countries. If at any point your circumstances allow and you wish to take on voluntary custody to generate your own keys and share them with family members, you are free to do so.',
      benefitFamily: 'Enables giving 5 keys ($5/mo) or 15 keys ($10/mo) for direct use to bless your family and friends (recipients do not generate derivative keys).',
      benefitMissionary: 'Allows you to join your support to the Fraternal Fund for brothers and sisters in countries facing war and humanitarian crisis (Palestine, Ukraine, Sudan, Cuba, Lebanon, DR Congo, Syria, Nicaragua, South Sudan, Haiti, Mozambique, and Venezuela).',
      btnUpgrade: '[ Undertake Custodian Commitment to Share Keys ]',
      btn5: '[ Personal Custody ($5/month — 5 keys) ]',
      btn10: '[ Community Custody ($10/month — 15 keys) ]',
    },
    variantC: {
      badge: 'Parish Direct Use',
      panelTitle: (available, max) => `Parish Pastoral Keys (${available} of ${max} available)`,
      panelClarification: 'Keys for direct use by the faithful and the sick in your parish community (recipients do not generate sub-keys).',
      quotaLabel: 'Parish Pastoral Quotas',
      quotaStats: (redeemed, max) => `${redeemed} shared / ${max} total`,
      availableBadge: (available, max) => `${available} of ${max} available`,
      btnShareAvailable: 'Share Pastoral Key with a Parishioner or Sick Person',
      btnShareEmpty: 'Pastoral Quotas Exhausted',
      personalNote: 'Pastoral Ministry is dedicated to your parish community and does not include personal family keys. If you personally wish to generate keys for your family or contribute to the Missionary Fund, you may undertake a Custodian commitment.',
      btnUpgrade: '[ Activate Family Custody ($5 or $10/month) ]',
      tierPersonalBtn: '[ Personal Custody · 5 keys ($5/month) ]',
      tierCommunityBtn: '[ Community Custody · 15 keys ($10/month) ]',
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
      missionaryReflection: 'Every key you offer to the Fraternal Fund is an act of fraternal love: it silently ignites guided prayer and the prayer candle for a brother or sister who suffers today in solitude or under trial.',
      donateLabel: 'Number of keys to offer:',
      availableOf: (available) => `of ${available} key(s) available`,
      btnDonate: '[ Offer to the Fraternal Fund ]',
      donating: 'Offering in progress...',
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
      badge: 'Compromisso Fraterno',
      title: 'Compromisso de Custódio',
      description: 'Ao assumir a custódia do LumenPax, você não apenas sustenta este santuário e compartilha chaves com seus entes queridos: sua generosidade se torna um ato vivo de caridade cristã que sustenta gratuitamente o altar de irmãos em territórios sob guerra, perseguição e emergência humanitária. Graças ao seu compromisso, eles acessam de forma livre e plena todas as ferramentas de oração.',
      benefitsHeader: 'Benefícios do Compromisso de Custódio:',
      missionary: 'Mecenato Missionário & Fundo Fraterno: Sua contribuição garante o acesso 100% livre ao áudio coral, lâmpada contínua e arte sacra para comunidades em zonas de conflito e crise (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      familyKeys: 'Chaves de Acompanhamento Familiar: 5 chaves ($5/mês) ou 15 chaves ($10/mês) de uso direto para abençoar seus familiares e círculos de oração (quem as recebe não gera chaves derivadas).',
      candle: 'Lâmpada Votiva Contínua (Vela acesa perpétua sem expiração de 7 dias).',
      audio: 'Áudio coral assistido em segundo plano para o Santo Rosário (mesmo com tela bloqueada).',
      devotional: 'Devocionário Pessoal (Alvorecer e Entardecer): Modo de leitura imersiva para orações da manhã e da noite. Ideal para idosos e enfermos, e para cultivar o hábito de oração em crianças e jovens.',
      intentions: 'Até 3 intenções simultâneas em oração permanente no seu altar.',
      media: 'Acervo gráfico litúrgico diário para status de redes sociais e recolhimento.',
      tierPersonalTitle: 'Custódia Pessoal',
      tierPersonalDesc: 'Oferta voluntária para sustentação do altar e oração contínua.',
      tierPersonalKeys: '5 Chaves de Acompanhamento',
      tierCommunityTitle: 'Custódia Comunitária',
      tierCommunityBadge: 'Recomendada',
      tierCommunityDesc: 'Oferta fraterna para famílias ampliadas e pequenos grupos de oração.',
      tierCommunityKeys: '15 Chaves de Acompanhamento',
      btn5: '[ Comprometer-me como Custódio ($5/mês — 5 chaves) ]',
      btn10: '[ Custódia Comunitária ($10/mês — 15 chaves) ]',
    },
    variantB: {
      badge: 'Fundo Fraterno Ativo',
      freeAccess: 'Acesso Pleno & 100% Livre',
      title: 'Seu Altar está Plenamente Sustentado pela Caridade Fraterna',
      description: 'Por você estar em uma região em conflito ou emergência humanitária, você dispõe de acesso total e irrestrito a todas as ferramentas do LumenPax: acompanhamento em áudio coral do Santo Rosário (mesmo com a tela bloqueada), lâmpada votiva contínua e arte sacra. Você não precisa fazer contribuições financeiras, doações nem assumir compromissos de custódia para rezar plenamente.',
      upgradeQuestion: 'Deseja assumir uma custódia voluntária para compartilhar com seus familiares?',
      optionalCustody: 'Este altar é sustentado pela bondade de custódios de outros países. Se em algum momento sua condição permitir e você desejar assumir uma custódia voluntária para gerar chaves próprias e compartilhá-las com seus familiares, sinta-se livre para fazê-lo.',
      benefitFamily: 'Permite entregar 5 chaves ($5/mês) ou 15 chaves ($10/mês) de uso direto para abençoar seus familiares e amigos (quem as recebe não gera novas chaves).',
      benefitMissionary: 'Permite unir seu próprio apoio ao Fundo Fraterno para irmãos em países em guerra e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      btnUpgrade: '[ Assumir Compromisso de Custódio para Compartilhar Chaves ]',
      btn5: '[ Custódia Pessoal ($5/mês — 5 chaves) ]',
      btn10: '[ Custódia Comunitária ($10/mês — 15 chaves) ]',
    },
    variantC: {
      badge: 'Uso Direto Paroquial',
      panelTitle: (available, max) => `Chaves Pastorais Paroquiais (${available} de ${max} disponíveis)`,
      panelClarification: 'Chaves de uso direto para os fiéis e enfermos da sua comunidade (os receptores não geram subchaves).',
      quotaLabel: 'Cotas Pastorais Paroquiais',
      quotaStats: (redeemed, max) => `${redeemed} compartilhadas / ${max} totais`,
      availableBadge: (available, max) => `${available} de ${max} disponíveis`,
      btnShareAvailable: 'Compartilhar Chave Pastoral com um Fiel ou Enfermo',
      btnShareEmpty: 'Cotas Pastorais Esgotadas',
      personalNote: 'O Ministério Pastoral é dedicado à sua paróquia e não inclui chaves pessoais para familiares. Se pessoalmente deseja gerar chaves para sua família ou contribuir com o Fundo Missionário, pode assumir um compromisso de Custódio.',
      btnUpgrade: '[ Ativar Custódia Familiar ($5 ou $10/mês) ]',
      tierPersonalBtn: '[ Custódia Pessoal · 5 chaves ($5/mês) ]',
      tierCommunityBtn: '[ Custódia Comunitária · 15 chaves ($10/mês) ]',
    },
    donorPanel: {
      availableHeader: (available, max) => `Chaves de Acompanhamento Familiar (${available} de ${max} disponíveis)`,
      badge: 'Custódia Titular Ativa',
      availableBadge: (available, max) => `${available} de ${max} disponíveis`,
      quotaLabel: 'Chaves Fraternas para Familiares',
      quotaStats: (redeemed, max) => `${redeemed} compartilhadas / ${max} totais`,
      directUseReminder: 'Aqueles que recebem suas chaves têm acesso a todas as graças do altar sem gerar chaves derivadas.',
      btnShare: 'Compartilhar Chave de Acompanhamento com um Familiar',
      btnShareEmpty: 'Cotas de Acompanhamento Esgotadas',
      missionaryTitle: 'Mecenato Missionário & Fundo Fraterno',
      missionarySubtitle: 'Comunhão com Igrejas Sofredoras',
      missionaryDesc: 'Ofereça parte das suas cotas de chaves ao Fundo Fraterno para sustentar o altar de irmãos em países em guerra ativa e crise humanitária (Palestina, Ucrânia, Sudão, Cuba, Líbano, R. D. do Congo, Síria, Nicarágua, Sudão do Sul, Haiti, Moçambique e Venezuela).',
      missionaryReflection: 'Cada chave que você oferta ao Fundo Fraterno é um ato de amor fraterno: acende silenciosamente a oração guiada e o cirio de oração para um irmão que hoje sofre em solidão ou sob o rigor da provação.',
      donateLabel: 'Quantidade de chaves a doar:',
      availableOf: (available) => `de ${available} chave(s) disponíveis`,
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
      badge: 'Impegno Fraterno',
      title: 'Impegno di Custode',
      description: 'Assumendo la custodia di LumenPax, non solo sostieni questo santuario e condividi chiavi con i tuoi cari: la tua generosità diventa un atto vivo di carità cristiana che sostiene gratuitamente l\'altare di fratelli in terre colpite da guerra, persecuzione ed emergenza umanitaria. Grazie al tuo impegno, essi accedono in modo libero e pieno a tutti gli strumenti di preghiera.',
      benefitsHeader: 'Benefici dell\'Impegno di Custode:',
      missionary: 'Mecenatismo Missionario & Fondo Fraterno: Il tuo contributo garantisce l\'accesso 100% libero all\'audio corale, lampada perpetua e arte sacra per le comunità in zone di conflitto e crisi (Palestina, Ucraina, Sudan, Cuba, Libano, R. D. del Congo, Siria, Nicaragua, Sud Sudan, Haiti, Mozambico e Venezuela).',
      familyKeys: 'Chiavi di Accompagnamento Familiare: 5 chiavi ($5/mese) o 15 chiavi ($10/mese) per uso diretto a favore di familiari e gruppi di preghiera (chi le riceve non genera chiavi derivate).',
      candle: 'Lampada Votiva Perpetua (Cero acceso continuo senza scadenza di 7 giorni).',
      audio: 'Audio corale assistito in sottofondo per il Santo Rosario (anche a schermo bloccato).',
      devotional: 'Devozionario Personale (Alba e Tramonto): Modalità di lettura immersiva per le preghiere del mattino e della sera. Ideale per anziani e malati, e per coltivare l\'abitudine alla preghiera in bambini e adolescenti.',
      intentions: 'Fino a 3 intenzioni simultanee in preghiera permanente sul tuo altare.',
      media: 'Materiale grafico liturgico quotidiano per i social e il raccoglimento.',
      tierPersonalTitle: 'Custodia Personale',
      tierPersonalDesc: 'Offerta volontaria per il sostegno dell\'altare e la preghiera continua.',
      tierPersonalKeys: '5 Chiavi di Accompagnamento',
      tierCommunityTitle: 'Custodia Comunitaria',
      tierCommunityBadge: 'Consigliata',
      tierCommunityDesc: 'Offerta fraterna per famiglie allargate e piccoli gruppi di preghiera.',
      tierCommunityKeys: '15 Chiavi di Accompagnamento',
      btn5: '[ Impegnati come Custode ($5/mese — 5 chiavi) ]',
      btn10: '[ Custodia Comunitaria ($10/mese — 15 chiavi) ]',
    },
    variantB: {
      badge: 'Fondo Fraterno Attivo',
      freeAccess: 'Accesso Pieno & 100% Libero',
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
      badge: 'Uso Diretto Parrocchiale',
      panelTitle: (available, max) => `Chiavi Pastorali Parrocchiali (${available} di ${max} disponibili)`,
      panelClarification: 'Chiavi per uso diretto dei fedeli e dei malati della tua comunità parrocchiale (chi le riceve non genera sotto-chiavi).',
      quotaLabel: 'Quote Pastorali Parrocchiali',
      quotaStats: (redeemed, max) => `${redeemed} condivise / ${max} totali`,
      availableBadge: (available, max) => `${available} di ${max} disponibili`,
      btnShareAvailable: 'Condividi Chiave Pastorale con un Fedele o Malato',
      btnShareEmpty: 'Quote Pastorali Esaurite',
      personalNote: 'Il Ministero Pastorale è dedicato alla tua parrocchia e non include chiavi personali per i familiari. Se desideri generare chiavi per la tua famiglia o contribuire al Fondo Missionario, puoi assumere un impegno di Custode.',
      btnUpgrade: '[ Attiva Custodia Familiare ($5 o $10/mese) ]',
      tierPersonalBtn: '[ Custodia Personale · 5 chiavi ($5/mese) ]',
      tierCommunityBtn: '[ Custodia Comunitaria · 15 chiavi ($10/mese) ]',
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
      missionaryReflection: 'Ogni chiave che doni al Fondo Fraterno è un atto di amore fraterno: accende silenziosamente la preghiera guidata e il cero di preghiera per un fratello che oggi soffre nella solitudine o sotto il peso della prova.',
      donateLabel: 'Numero di chiavi da donare:',
      availableOf: (available) => `di ${available} chiave(i) disponibili`,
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
      badge: 'Engagement Fraternel',
      title: 'Engagement de Custode',
      description: 'En assumant la custodie de LumenPax, vous ne soutenez pas seulement ce sanctuaire et ne partagez pas seulement des clés avec vos proches : votre générosité devient un acte vivant de charité chrétienne qui soutient gratuitement l\'autel de frères et sœurs dans des territoires en guerre, sous la persécution et en situation d\'urgence humanitaire. Grâce à votre engagement, ils accèdent librement et pleinement à tous les outils de prière.',
      benefitsHeader: 'Bénéfices de l\'Engagement de Custode :',
      missionary: 'Mécénat Missionnaire & Fonds Fraternel : Votre apport garantit l\'accès 100% libre à l\'audio choral, à la lampe perpétuelle et à l\'art sacré pour les communautés en zones de conflit et de crise (Palestine, Ukraine, Soudan, Cuba, Liban, R. D. du Congo, Syrie, Nicaragua, Soudan du Sud, Haïti, Mozambique et Venezuela).',
      familyKeys: 'Clés d\'Accompagnement Familial : 5 clés (5 $/mois) ou 15 clés (10 $/mois) d\'usage direct pour bénir votre famille et vos groupes de prière (les bénéficiaires ne génèrent pas de clés dérivées).',
      candle: 'Lampe Votive Perpétuelle (Cierge allumé en continu sans expiration de 7 jours).',
      audio: 'Audio choral assisté en arrière-plan pour le Saint Rosaire (même avec l\'écran verrouillé).',
      devotional: 'Dévotionnaire Personnel (Aube et Crépuscule): Mode de lecture immersive pour les prières du matin et du soir. Idéal pour les aînés et malades, et pour ancrer l\'habitude de la prière chez les enfants et adolescents.',
      intentions: 'Jusqu\'à 3 intentions simultanées en prière permanente sur votre autel.',
      media: 'Fonds graphiques liturgiques quotidiens pour les réseaux sociaux et le recueillement.',
      tierPersonalTitle: 'Custodie Personnelle',
      tierPersonalDesc: 'Offrande volontaire pour le soutien de l\'autel et la prière continue.',
      tierPersonalKeys: '5 Clés d\'Accompagnement',
      tierCommunityTitle: 'Custodie Communautaire',
      tierCommunityBadge: 'Recommandée',
      tierCommunityDesc: 'Offrande fraternelle pour les familles élargies et les groupes de prière.',
      tierCommunityKeys: '15 Clés d\'Accompagnement',
      btn5: '[ S\'engager comme Custode (5 $/mois — 5 clés) ]',
      btn10: '[ Custodie Communautaire (10 $/mois — 15 clés) ]',
    },
    variantB: {
      badge: 'Fonds Fraternel Actif',
      freeAccess: 'Accès Total & 100% Libre',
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
      badge: 'Usage Direct Paroissial',
      panelTitle: (available, max) => `Clés Pastorales Paroissiales (${available} sur ${max} disponibles)`,
      panelClarification: 'Clés d\'usage direct pour les fidèles et les malades de votre communauté paroissiale (les personnes qui les reçoivent ne génèrent pas de sous-clés).',
      quotaLabel: 'Quotas Pastoraux Paroissiaux',
      quotaStats: (redeemed, max) => `${redeemed} partagées / ${max} au total`,
      availableBadge: (available, max) => `${available} sur ${max} disponibles`,
      btnShareAvailable: 'Partager une Clé Pastorale avec un Fidèle ou Malade',
      btnShareEmpty: 'Quotas Pastoraux Épuisés',
      personalNote: 'Le Ministère Pastoral est dédié à votre paroisse et ne comprend pas les clés familiales personnelles. Si vous désirez personnellement générer des clés familiales ou soutenir le Fonds Missionnaire, vous pouvez souscrire un engagement de Custode.',
      btnUpgrade: '[ Activer la Custodie Familiale (5 $ ou 10 $/mois) ]',
      tierPersonalBtn: '[ Custodie Personnelle · 5 clés (5 $/mois) ]',
      tierCommunityBtn: '[ Custodie Communautaire · 15 clés (10 $/mois) ]',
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
      missionaryReflection: 'Chaque clé que vous offrez au Fonds Fraternel est un acte d\'amour fraternel : elle allume silencieusement la prière guidée et le cierge de prière pour un frère ou une sœur qui souffre aujourd\'hui dans la solitude ou sous le poids de l\'épreuve.',
      donateLabel: 'Nombre de clés à offrir :',
      availableOf: (available) => `sur ${available} clé(s) disponible(s)`,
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
      badge: 'Zobowiązanie Braterskie',
      title: 'Zobowiązanie Kustosza',
      description: 'Podejmując kustodię LumenPax, nie tylko wspierasz to sanktuarium i dzielisz się kluczami z bliskimi: twoja hojność staje się żywym aktem chrześcijańskiej miłości, która bezpłatnie podtrzymuje ołtarz braci na terenach ogarniętych wojną, prześladowaniami i kryzysem humanitarnym. Dzięki twojemu zaangażowaniu uzyskują oni wolny i pełny dostęp do wszystkich narzędzi modlitwy.',
      benefitsHeader: 'Owoce Zobowiązania Kustosza:',
      missionary: 'Mecenat Misyjny & Fundusz Braterski: Twój wkład gwarantuje 100% bezpłatny dostęp do śpiewu chóralnego, wiecznej lampki i sztuki sakralnej dla wspólnot w strefach konfliktów i kryzysów (Palestyna, Ukraina, Sudan, Kuba, Liban, DR Konga, Syria, Nikaragua, Sudan Południowy, Haiti, Mozambik i Wenezuela).',
      familyKeys: 'Klucze Towarzyszenia Rodzinnego: 5 kluczy ($5/miesiąc) lub 15 kluczy ($10/miesiąc) do bezpośredniego użytku, aby pobłogosławić rodzinę i kręgi modlitewne (odbiorcy nie tworzą kolejnych kluczy).',
      candle: 'Wieczna Lampka Wotywna (Niegasnący znicz bez 7-dniowego wygasania).',
      audio: 'Wspomagający podkład chóralny w tle do Świętego Różańca (nawet przy zablokowanym ekranie).',
      devotional: 'Osobisty Modlitewnik (Świt i Zmierzch): Tryb czytania modlitw porannych i wieczornych. Idealny dla osób starszych i chorych oraz do budowania nawyku modlitwy u dzieci i młodzieży.',
      intentions: 'Do 3 jednoczesnych intencji w stałej modlitwie na twoim ołtarzu.',
      media: 'Codzienne liturgiczne zbiory graficzne do mediów społecznościowych i skupienia.',
      tierPersonalTitle: 'Kustodia Osobista',
      tierPersonalDesc: 'Dobrowolna ofiara na podtrzymanie ołtarza i nieustanną modlitwę.',
      tierPersonalKeys: '5 Kluczy Towarzyszenia',
      tierCommunityTitle: 'Kustodia Wspólnotowa',
      tierCommunityBadge: 'Polecana',
      tierCommunityDesc: 'Ofiara braterska dla rodzin i małych wspólnot modlitewnych.',
      tierCommunityKeys: '15 Kluczy Towarzyszenia',
      btn5: '[ Podejmij Zobowiązanie Kustosza ($5/miesiąc — 5 kluczy) ]',
      btn10: '[ Kustodia Wspólnotowa ($10/miesiąc — 15 kluczy) ]',
    },
    variantB: {
      badge: 'Fundusz Braterski Aktywny',
      freeAccess: 'Pełny i w 100% Wolny Dostęp',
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
      badge: 'Bezpośredni Użytek Parafialny',
      panelTitle: (available, max) => `Parafialne Klucze Duszpasterskie (${available} z ${max} dostępnych)`,
      panelClarification: 'Klucze do bezpośredniego użytku dla wiernych i chorych Twojej parafii (odbiorcy nie generują podkluczy).',
      quotaLabel: 'Pule Duszpasterstwa Parafialnego',
      quotaStats: (redeemed, max) => `${redeemed} przekazanych / ${max} łącznie`,
      availableBadge: (available, max) => `${available} z ${max} dostępnych`,
      btnShareAvailable: 'Przekaż Klucz Duszpasterski Parafianinowi lub Choremu',
      btnShareEmpty: 'Pula Duszpasterska Wykorzystana',
      personalNote: 'Posługa duszpasterska jest dedykowana Twojej wspólnocie parafialnej i nie obejmuje osobistych kluczy rodzinnych. Jeśli osobiście pragniesz dzielić się kluczami z rodziną lub wesprzeć Fundusz Misyjny, możesz podjąć zobowiązanie Kustosza.',
      btnUpgrade: '[ Aktywuj Kustodię Rodzinną ($5 lub $10/miesiąc) ]',
      tierPersonalBtn: '[ Kustodia Osobista · 5 kluczy ($5/miesiąc) ]',
      tierCommunityBtn: '[ Kustodia Wspólnotowa · 15 kluczy ($10/miesiąc) ]',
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
      missionaryReflection: 'Każdy klucz, który ofiarujesz do Funduszu Braterskiego, jest aktem braterskiej miłości: po cichu rozpala modlitwę prowadzoną i świecę modlitewną dla brata lub siostry cierpiących dziś w samotności lub pod ciężarem próby.',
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
