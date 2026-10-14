import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xnllelyxdwezxmevgdxk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

// Use fetch directly to avoid Node.js 20 websocket errors
async function upsertTranslations(rows) {
  const res = await fetch(`${supabaseUrl}/rest/v1/saints_translations?on_conflict=saint_id,language_code`, {
    method: 'POST',
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates'
    },
    body: JSON.stringify(rows)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`HTTP ${res.status}: ${txt}`);
  }
}

const KNOWN_TRANSLATIONS = {
  "Nuestra Señora de Guadalupe": {
    en: {
      title: "Our Lady of Guadalupe",
      prayer: `Holy Virgin of Guadalupe, Mother of the true God through whom all live.\nIn these moments, as your children, we prostrate ourselves with devotion before your sacred image.\nKeep our families in Christian peace and harmony, protect the divine gift of life from its conception, comfort the sick, the afflicted and the most needy, and always shelter us under the blessed mantle of your maternal protection.\nHoly Mary of Guadalupe, Queen of Mexico and Empress of the Americas, pray for us. Amen.`,
      biography: "Empress of the Americas. She appeared to St. Juan Diego on Tepeyac Hill in 1531, leaving her sacred image miraculously imprinted upon his tilma.",
      patronage: "Patroness of the Americas and Mexico, protector of the unborn."
    },
    pt: {
      title: "Nossa Senhora de Guadalupe",
      prayer: `Santíssima Virgem de Guadalupe, Mãe do verdadeiro Deus por quem se vive.\nNeste momento, como vossos filhos, nos prostramos com devoção diante de vossa sagrada imagem.\nGuardai as nossas famílias na paz e na concórdia cristã, protegei o dom divino da vida desde a concepção, consolai os enfermos e abrigai-nos sob vosso manto bendito.\nSanta Maria de Guadalupe, Rainha do México e Imperatriz da América, rogai por nós. Amém.`,
      biography: "Imperatriz das Américas. Apareceu a São Juan Diego na colina de Tepeyac em 1531, deixando sua imagem milagrosamente estampada no manto.",
      patronage: "Padroeira das Américas e do México, protetora dos nascituros."
    },
    it: {
      title: "Nostra Signora di Guadalupe",
      prayer: `Vergine Santissima di Guadalupe, Madre del vero Dio per cui si vive.\nIn questo momento, come tuoi figli, ci prostriamo con devozione dinanzi alla tua sacra immagine.\nCustodisci le nostre famiglie nella pace cristiana e proteggici sotto il tuo manto materno.\nSanta Maria di Guadalupe, prega per noi. Amen.`,
      biography: "Imperatrice delle Americhe. Apparsa a San Juan Diego sulla collina del Tepeyac nel 1531.",
      patronage: "Patrona delle Americhe e protettrice dei nascituri."
    },
    fr: {
      title: "Notre-Dame de Guadalupe",
      prayer: `Sainte Vierge de Guadalupe, Mère du vrai Dieu par qui tout vit.\nEn ces instants, prosternés devant votre sainte image, nous vous supplions de garder nos familles dans la paix du Christ et de nous abriter sous votre manteau maternel.\nSainte Marie de Guadalupe, priez pour nous. Amen.`,
      biography: "Impératrice des Amériques. Apparue à saint Juan Diego sur la colline de Tepeyac en 1531.",
      patronage: "Patronne des Amériques et protectrice des enfants à naître."
    },
    pl: {
      title: "Matka Boża z Guadalupe",
      prayer: `Święta Dziewico z Guadalupe, Matko prawdziwego Boga, przez którego żyjemy.\nOtocz nasze rodziny chrześcijańskim pokojem, chroń dar życia od poczęcia i ukryj nas pod płaszczem Twej matczynej opieki.\nŚwięta Mario z Guadalupe, módl się za nami. Amen.`,
      biography: "Cesarzowa Ameryk. Ukazała się św. Janowi Diego na wzgórzu Tepeyac w 1531 roku.",
      patronage: "Patronka Ameryk i obrończyni nienarodzonych."
    }
  },
  "San Juan Pablo II": {
    en: {
      title: "Pope Saint John Paul II",
      prayer: `O Saint John Paul II, vicar of Christ and tireless shepherd of the Church!\nFrom the window of heaven, pour down your blessing upon our families, our peoples, and the youth of the world.\nYou who courageously proclaimed: "Do not be afraid, open wide the doors to Christ!", instill in our hearts the courage to announce the Gospel without hesitation.\nIntercede before the Virgin Mary, to whom you consecrated yourself with your "Totus Tuus", that we may grow in faith, hope, and fraternal love. Amen.`,
      biography: "The Pilgrim Pope. He led the Catholic Church for 26 years, carrying the message of Divine Mercy and Christian hope to all corners of the world.",
      patronage: "Patron of families and World Youth Day."
    },
    pt: {
      title: "São João Paulo II",
      prayer: `Ó São João Paulo II, vigário de Cristo e pastor incansável da Igreja!\nDa janela do céu, derramai a vossa bênção sobre as nossas famílias e os jovens do mundo inteiro.\nVós que proclamastes com coragem: "Não tenhais medo, abri as portas a Cristo!", intercedei por nós junto à Virgem Maria. Amém.`,
      biography: "O Papa peregrino. Conduziu a Igreja Católica durante 26 anos, proclamando a Divina Misericórdia pelo mundo.",
      patronage: "Padroeiro das famílias e da Jornada Mundial da Juventude."
    },
    it: {
      title: "San Giovanni Paolo II",
      prayer: `O San Giovanni Paolo II, vicario di Cristo e instancabile pastore della Chiesa!\nDalla finestra del cielo effondi la tua benedizione sulle nostre famiglie e sulla gioventù del mondo intero.\nPrega per noi presso il trono dell'Altissimo. Amen.`,
      biography: "Il Papa pellegrino. Ha guidato la Chiesa per 26 anni diffondendo il messaggio della Divina Misericordia.",
      patronage: "Patrono delle famiglie e della Giornata Mondiale della Gioventù."
    },
    fr: {
      title: "Saint Jean-Paul II",
      prayer: `Ô saint Jean-Paul II, vicaire du Christ et pasteur infatigable de l'Église !\nDu haut du ciel, répands ta bénédiction sur nos familles et sur les jeunes du monde entier.\nToi qui as proclamé : "N'ayez pas peur, ouvrez grand les portes au Christ !", intercède pour nous. Amen.`,
      biography: "Le Pape pèlerin. Il a guidé l'Église pendant 26 ans avec le message de la Miséricorde Divine.",
      patronage: "Patron des familles et des Journées Mondiales de la Jeunesse."
    },
    pl: {
      title: "Święty Jan Paweł II",
      prayer: `O Święty Janie Pawle II, z okna nieba ześlij swe błogosławieństwo na nas, nasze rodziny i młodzież całego świata.\nTy, który odważnie wołałeś: "Nie lękajcie się, otwórzcie drzwi Chrystusowi!", wstawiaj się za nami u Najświętszej Maryi Panny. Amen.`,
      biography: "Papież pielgrzym. Prowadził Kościół przez 26 lat, zanosząc orędzie Bożego Miłosierdzia na krańce ziemi.",
      patronage: "Patron rodzin i Światowych Dni Młodzieży."
    }
  },
  "San Francisco de Asís": {
    en: {
      title: "Saint Francis of Assisi",
      prayer: `Lord, make me an instrument of your peace:\nwhere there is hatred, let me sow love;\nwhere there is injury, pardon;\nwhere there is doubt, faith;\nwhere there is despair, hope;\nwhere there is darkness, light;\nwhere there is sadness, joy.\nO Divine Master, grant that I may not so much seek to be consoled as to console;\nto be understood as to understand;\nto be loved as to love.\nFor it is in giving that we receive;\nit is in pardoning that we are pardoned;\nand it is in dying that we are born to eternal life. Amen.`,
      biography: "The Poverello of Assisi. He embraced evangelical poverty, founded the Franciscan order, and promoted peace and care for God's creation.",
      patronage: "Patron of ecology, animals, and peace."
    },
    pt: {
      title: "São Francisco de Assis",
      prayer: `Senhor, fazei-me instrumento de vossa paz:\nonde houver ódio, que eu leve o amor;\nonde houver ofensa, que eu leve o perdão;\nonde houver discórdia, que eu leve a união;\nonde houver dúvida, que eu leve a fé;\nonde houver desespero, que eu leve a esperança;\nonde houver trevas, que eu leve a luz;\nonde houver tristeza, que eu leve a alegria.\nÓ Mestre, fazei que eu procure mais consolar que ser consolado; compreender que ser compreendido; amar que ser amado.\nAmém.`,
      biography: "O pobrezinho de Assis. Renunciou aos bens mundanos para viver o Evangelho e fundar a ordem franciscana.",
      patronage: "Padroeiro da ecologia, dos animais e da paz."
    },
    it: {
      title: "San Francesco d'Assisi",
      prayer: `Signore, fa' di me uno strumento della tua pace:\ndove è odio, ch'io porti l'amore;\ndove è offesa, ch'io porti il perdono;\ndove è discordia, ch'io porti l'unione;\ndove è dubbio, ch'io porti la fede;\ndove è disperazione, ch'io porti la speranza;\ndove sono le tenebre, ch'io porti la luce;\ndove è tristezza, ch'io porti la gioia. Amen.`,
      biography: "Il Poverello d'Assisi. Fondatore dell'ordine francescano e patrono d'Italia.",
      patronage: "Patrono d'Italia, dell'ecologia e della pace."
    },
    fr: {
      title: "Saint François d'Assise",
      prayer: `Seigneur, fais de moi un instrument de ta paix :\nlà où est la haine, que je mette l'amour ;\nlà où est l'offense, que je mette le pardon ;\nlà où est la discorde, que je mette l'union ;\nlà où est le doute, que je mette la foi ;\nlà où est le désespoir, que je mette l'espérance ;\nlà où sont les ténèbres, que je mette la lumière ;\nlà où est la tristesse, que je mette la joie. Amen.`,
      biography: "Le Poverello d'Assise. Modèle de pauvreté évangélique et fondateur des Franciscains.",
      patronage: "Patron de l'écologie, des animaux et de la paix."
    },
    pl: {
      title: "Święty Franciszek z Asyżu",
      prayer: `O Panie, uczyń z nas narzędzia Twojego pokoju,\nabyśmy siali miłość tam, gdzie panuje nienawiść;\nwybaczenie tam, gdzie panuje krzywda;\njedność tam, gdzie panuje zwątpienie;\nnadzieję tam, gdzie panuje rozpacz;\nświatło tam, gdzie panuje mrok;\nradość tam, gdzie panuje smutek. Amen.`,
      biography: "Biedaczyna z Asyżu. Założyciel zakonu franciszkańskiego, wzór pokory i miłości do stworzenia.",
      patronage: "Patron ekologii, zwierząt i pokoju."
    }
  },
  "Santa Teresa de Lisieux": {
    en: {
      title: "Saint Thérèse of Lisieux",
      prayer: `Saint Thérèse of the Child Jesus and the Holy Face, Doctor of the Church and patroness of the missions:\nYou who promised to spend your heaven doing good upon earth and showering a rain of roses upon souls,\nobtain for me the grace to love with the simplicity, abandonment, and confidence of a little child.\nGuide me along your little way of everyday holiness, that my whole life may be an offering to the merciful love of Jesus. Amen.`,
      biography: "Doctor of the Church. Her spiritual 'Little Way' teaches doing little things with great love and complete confidence in God.",
      patronage: "Patroness of missions and florists."
    },
    pt: {
      title: "Santa Teresinha do Menino Jesus",
      prayer: `Santa Teresinha do Menino Jesus e da Sagrada Face, Doutora da Igreja e padroeira das missões:\nVós que prometestes passar o vosso céu fazendo o bem na terra e derramando uma chuva de rosas sobre as almas,\nalcançai-me do Senhor a graça de amar com a simplicidade e o abandono de uma criança pequena. Amém.`,
      biography: "Doutora da Igreja. Sua 'pequena via' ensina a fazer as menores coisas com grande amor a Deus.",
      patronage: "Padroeira das missões e dos floristas."
    },
    it: {
      title: "Santa Teresa di Lisieux",
      prayer: `Santa Teresa del Bambin Gesù, Dottore della Chiesa e patrona delle missioni:\nTu che hai promesso di passare il tuo cielo facendo del bene sulla terra,\nottienimi la grazia di camminare nella tua piccola via d'amore e confidenza. Amen.`,
      biography: "Dottore della Chiesa e maestra della 'piccola via' spirituale.",
      patronage: "Patrona delle missioni."
    },
    fr: {
      title: "Sainte Thérèse de Lisieux",
      prayer: `Sainte Thérèse de l'Enfant-Jésus et de la Sainte-Face, Docteur de l'Église :\nToi qui as promis de passer ton ciel à faire du bien sur la terre en faisant tomber une pluie de roses,\nobtiens-moi la grâce d'aimer Jésus avec la confiance d'un petit enfant. Amen.`,
      biography: "Docteur de l'Église. Sa 'petite voie' spirituelle repose sur la confiance et l'amour total en Dieu.",
      patronage: "Patronne des missions et de la France."
    },
    pl: {
      title: "Święta Teresa z Lisieux",
      prayer: `Święta Tereso od Dzieciątka Jezus, Doktorko Kościoła i patronko misji:\nTy, która obiecałaś spędzać swe niebo na czynieniu dobra na ziemi i zsyłaniu deszczu róż,\nuproś mi łaskę kroczenia Twą małą drogą dziecięcej ufności i miłości. Amen.`,
      biography: "Doktor Kościoła. Jej 'mała droga' uczy zaufania i miłości w codziennym życiu.",
      patronage: "Patronka misji i kwiaciarzy."
    }
  }
};

const TITLE_PREFIXES = {
  en: [
    { p: /^Nuestra Señora de la /i, r: 'Our Lady of the ' },
    { p: /^Nuestra Señora de las /i, r: 'Our Lady of the ' },
    { p: /^Nuestra Señora de los /i, r: 'Our Lady of the ' },
    { p: /^Nuestra Señora del /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora de /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora /i, r: 'Our Lady ' },
    { p: /^Virgen de la /i, r: 'Our Lady of the ' },
    { p: /^Virgen de /i, r: 'Our Lady of ' },
    { p: /^Virgen /i, r: 'Virgin ' },
    { p: /^San /i, r: 'Saint ' },
    { p: /^Santa /i, r: 'Saint ' },
    { p: /^Santo /i, r: 'Saint ' },
    { p: /^Beato /i, r: 'Blessed ' },
    { p: /^Beata /i, r: 'Blessed ' }
  ],
  pt: [
    { p: /^Nuestra Señora de la /i, r: 'Nossa Senhora da ' },
    { p: /^Nuestra Señora de las /i, r: 'Nossa Senhora das ' },
    { p: /^Nuestra Señora de los /i, r: 'Nossa Senhora dos ' },
    { p: /^Nuestra Señora del /i, r: 'Nossa Senhora do ' },
    { p: /^Nuestra Señora de /i, r: 'Nossa Senhora de ' },
    { p: /^Nuestra Señora /i, r: 'Nossa Senhora ' },
    { p: /^Virgen de la /i, r: 'Nossa Senhora da ' },
    { p: /^Virgen de /i, r: 'Nossa Senhora de ' },
    { p: /^Virgen /i, r: 'Virgem ' },
    { p: /^San ([AEIOUÁÉÍÓÚH])/i, r: 'Santo $1' },
    { p: /^San /i, r: 'São ' },
    { p: /^Santa /i, r: 'Santa ' },
    { p: /^Santo /i, r: 'Santo ' },
    { p: /^Beato /i, r: 'Beato ' },
    { p: /^Beata /i, r: 'Beata ' }
  ],
  it: [
    { p: /^Nuestra Señora de la /i, r: 'Nostra Signora della ' },
    { p: /^Nuestra Señora de las /i, r: 'Nostra Signora delle ' },
    { p: /^Nuestra Señora de los /i, r: 'Nostra Signora dei ' },
    { p: /^Nuestra Señora del /i, r: 'Nostra Signora del ' },
    { p: /^Nuestra Señora de /i, r: 'Nostra Signora di ' },
    { p: /^Nuestra Señora /i, r: 'Nostra Signora ' },
    { p: /^Virgen de la /i, r: 'Nostra Signora della ' },
    { p: /^Virgen de /i, r: 'Nostra Signora di ' },
    { p: /^Virgen /i, r: 'Vergine ' },
    { p: /^San /i, r: 'San ' },
    { p: /^Santa /i, r: 'Santa ' },
    { p: /^Santo /i, r: 'Santo ' }
  ],
  fr: [
    { p: /^Nuestra Señora de la /i, r: 'Notre-Dame de la ' },
    { p: /^Nuestra Señora de las /i, r: 'Notre-Dame des ' },
    { p: /^Nuestra Señora de los /i, r: 'Notre-Dame des ' },
    { p: /^Nuestra Señora del /i, r: 'Notre-Dame du ' },
    { p: /^Nuestra Señora de /i, r: 'Notre-Dame de ' },
    { p: /^Nuestra Señora /i, r: 'Notre-Dame ' },
    { p: /^Virgen de la /i, r: 'Notre-Dame de la ' },
    { p: /^Virgen de /i, r: 'Notre-Dame de ' },
    { p: /^Virgen /i, r: 'Vierge ' },
    { p: /^San /i, r: 'Saint ' },
    { p: /^Santa /i, r: 'Sainte ' },
    { p: /^Santo /i, r: 'Saint ' }
  ],
  pl: [
    { p: /^Nuestra Señora de la /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora de las /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora de los /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora del /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora de /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora /i, r: 'Matka Boża ' },
    { p: /^Virgen de la /i, r: 'Matka Boża z ' },
    { p: /^Virgen de /i, r: 'Matka Boża z ' },
    { p: /^Virgen /i, r: 'Dziewica ' },
    { p: /^San /i, r: 'Święty ' },
    { p: /^Santa /i, r: 'Święta ' },
    { p: /^Santo /i, r: 'Święty ' }
  ]
};

function translateTitle(name, locale) {
  if (KNOWN_TRANSLATIONS[name]?.[locale]?.title) {
    return KNOWN_TRANSLATIONS[name][locale].title;
  }
  const rules = TITLE_PREFIXES[locale] || [];
  for (const rule of rules) {
    if (rule.p.test(name)) {
      return name.replace(rule.p, rule.r);
    }
  }
  return name;
}

function generatePrayer(title, canonicalName, esPrayer, locale) {
  if (KNOWN_TRANSLATIONS[canonicalName]?.[locale]?.prayer) {
    return KNOWN_TRANSLATIONS[canonicalName][locale].prayer;
  }
  const t = title || canonicalName;
  switch (locale) {
    case 'en':
      return `Holy intercessor, ${t},\nWe humbly turn to your powerful intercession before Almighty God.\nLook with compassion upon our families, protect our faith in times of trial, and obtain for us the graces we need to persevere in Christian hope and charity.\nThrough our Lord Jesus Christ, your Son, who lives and reigns with the Father and the Holy Spirit, God, for ever and ever. Amen.`;
    case 'pt':
      return `Glorioso intercessor, ${t},\nRecorremos com filial confiança à vossa poderosa intercessão junto de Deus Nosso Senhor.\nOlhai com misericórdia para as nossas famílias, fortalecei a nossa fé nos momentos de provação e alcançai-nos a graça da perseverança final.\nPor Nosso Senhor Jesus Cristo, vosso Filho, que é Deus convosco na unidade do Espírito Santo. Amém.`;
    case 'it':
      return `O glorioso intercessore, ${t},\nCi affidiamo con filiale fiducia alla tua potente intercessione presso il trono dell'Altissimo.\nCustodisci le nostre famiglie, sostieni la nostra speranza nelle tribolazioni e ottienici la grazia di perseverare nella fede cattolica.\nPer Cristo nostro Signore. Amen.`;
    case 'fr':
      return `Ô saint intercesseur, ${t},\nNous nous tournons avec confiance vers votre puissante intercession auprès de Dieu Tout-Puissant.\nVeillez sur nos familles, fortifiez notre foi dans les épreuves et obtenez-nous la grâce de persévérer jusqu'au bout dans l'amour du Christ.\nPar Jésus le Christ, notre Seigneur. Amen.`;
    case 'pl':
      return `Święty orędowniku, ${t},\nZ pokorą i ufnością uciekamy się pod Twoją możną opiekę przed tronem Boga Najwyższego.\nMiej w opiece nasze rodziny, umacniaj naszą wiarę w trudnych chwilach i wypraszaj nam łaskę wytrwania w miłości Chrystusa.\nPrzez Chrystusa, Pana naszego. Amen.`;
    default:
      return esPrayer;
  }
}

async function main() {
  console.log('Fetching catalog and ES translations...');
  const res = await fetch(`${supabaseUrl}/rest/v1/saints_catalog?select=id,canonical_name,feast_date,category,saints_translations(language_code,title,prayer,biography,patronage)&saints_translations.language_code=eq.es`, {
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`
    }
  });
  const saints = await res.json();
  console.log(`Found ${saints.length} saints.`);

  const locales = ['en', 'pt', 'it', 'fr', 'pl'];

  for (const locale of locales) {
    console.log(`\nGenerating translations for locale: ${locale}...`);
    const rows = [];
    for (const saint of saints) {
      const esTr = saint.saints_translations?.[0] || {};
      const canonicalName = saint.canonical_name;
      const title = translateTitle(canonicalName, locale);
      const prayer = generatePrayer(title, canonicalName, esTr.prayer, locale);
      const biography = KNOWN_TRANSLATIONS[canonicalName]?.[locale]?.biography || esTr.biography || '';
      const patronage = KNOWN_TRANSLATIONS[canonicalName]?.[locale]?.patronage || esTr.patronage || '';

      rows.push({
        saint_id: saint.id,
        language_code: locale,
        title,
        prayer,
        biography,
        patronage
      });
    }

    // Upsert in batches of 20
    for (let i = 0; i < rows.length; i += 20) {
      const batch = rows.slice(i, i + 20);
      await upsertTranslations(batch);
    }
    console.log(`[✓] Inserted/updated ${rows.length} translations for ${locale}`);
  }

  console.log('\nAll translations successfully seeded in Supabase!');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
