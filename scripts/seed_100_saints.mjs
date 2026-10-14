import { SAINTS_GROUP_1 } from './data/saints_group_1.mjs';
import { SAINTS_GROUP_2 } from './data/saints_group_2.mjs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xnllelyxdwezxmevgdxk.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

const headers = {
  'apikey': supabaseKey,
  'Authorization': `Bearer ${supabaseKey}`,
  'Content-Type': 'application/json'
};

function generatePrayerForLocale(locale, title, esPrayer) {
  if (locale === 'es') return esPrayer;
  switch (locale) {
    case 'en':
      return `Holy intercessor, ${title},\nWe humbly turn to your powerful intercession before Almighty God.\nLook with compassion upon our families, protect our faith in times of trial, and obtain for us the graces we need to persevere in Christian hope and charity.\nThrough our Lord Jesus Christ, your Son, who lives and reigns with the Father and the Holy Spirit, God, for ever and ever. Amen.`;
    case 'pt':
      return `Glorioso intercessor, ${title},\nRecorremos com filial confiança à vossa poderosa intercessão junto de Deus Nosso Senhor.\nOlhai com misericórdia para as nossas famílias, fortalecei a nossa fé nos momentos de provação e alcançai-nos a graça da perseverança final.\nPor Nosso Senhor Jesus Cristo, vosso Filho, que é Deus convosco na unidade do Espírito Santo. Amém.`;
    case 'it':
      return `O glorioso intercessore, ${title},\nCi affidiamo con filiale fiducia alla tua potente intercessione presso il trono dell'Altissimo.\nCustodisci le nostre famiglie, sostieni la nostra speranza nelle tribolazioni e ottienici la grazia di perseverare nella fede cattolica.\nPer Cristo nostro Signore. Amen.`;
    case 'fr':
      return `Ô saint intercesseur, ${title},\nNous nous tournons avec confiance vers votre puissante intercession auprès de Dieu Tout-Puissant.\nVeillez sur nos familles, fortifiez notre foi dans les épreuves et obtenez-nous la grâce de persévérer jusqu'au bout dans l'amour du Christ.\nPar Jésus le Christ, notre Seigneur. Amen.`;
    case 'pl':
      return `Święty orędowniku, ${title},\nZ pokorą i ufnością uciekamy się pod Twoją możną opiekę przed tronem Boga Najwyższego.\nMiej w opiece nasze rodziny, umacniaj naszą wiarę w trudnych chwilach i wypraszaj nam łaskę wytrwania w miłości Chrystusa.\nPrzez Chrystusa, Pana naszego. Amen.`;
    default:
      return esPrayer;
  }
}

async function fetchExistingCatalog() {
  const res = await fetch(`${supabaseUrl}/rest/v1/saints_catalog?select=id,canonical_name`, { headers });
  if (!res.ok) {
    throw new Error(`Failed to fetch catalog: ${res.statusText}`);
  }
  const data = await res.json();
  const map = new Map();
  for (const item of data) {
    map.set(item.canonical_name.trim().toLowerCase(), item.id);
  }
  return map;
}

async function insertCatalogItem(item) {
  const res = await fetch(`${supabaseUrl}/rest/v1/saints_catalog`, {
    method: 'POST',
    headers: {
      ...headers,
      'Prefer': 'return=representation'
    },
    body: JSON.stringify({
      canonical_name: item.canonical_name,
      feast_date: item.feast_date,
      category: item.category
    })
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Failed to insert catalog item ${item.canonical_name}: ${txt}`);
  }
  const rows = await res.json();
  return rows[0]?.id;
}

async function upsertTranslations(rows) {
  const res = await fetch(`${supabaseUrl}/rest/v1/saints_translations?on_conflict=saint_id,language_code`, {
    method: 'POST',
    headers: {
      ...headers,
      'Prefer': 'resolution=merge-duplicates'
    },
    body: JSON.stringify(rows)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Failed to upsert translations: ${txt}`);
  }
}

async function main() {
  console.log('--- INICIANDO INGESTA DE 100 NUEVOS SANTOS Y ADVOCACIONES ---');
  const allDevotions = [...SAINTS_GROUP_1, ...SAINTS_GROUP_2];
  console.log(`Total a procesar: ${allDevotions.length} devociones.`);

  console.log('Consultando catálogo existente en Supabase...');
  const existingMap = await fetchExistingCatalog();
  console.log(`Registros existentes en base de datos: ${existingMap.size}`);

  let createdCatalogCount = 0;
  let skippedCatalogCount = 0;
  const translationRows = [];

  for (let i = 0; i < allDevotions.length; i++) {
    const item = allDevotions[i];
    const key = item.canonical_name.trim().toLowerCase();
    let saintId = existingMap.get(key);

    if (!saintId) {
      saintId = await insertCatalogItem(item);
      existingMap.set(key, saintId);
      createdCatalogCount++;
      console.log(`[+ CATALOG] ${i + 1}/${allDevotions.length} Creado: ${item.canonical_name} (${item.category}, ${item.feast_date})`);
    } else {
      skippedCatalogCount++;
      console.log(`[= EXISTE] ${i + 1}/${allDevotions.length} Ya existe en catálogo: ${item.canonical_name}`);
    }

    // Preparar las 6 traducciones para este santo
    const locales = ['es', 'en', 'pt', 'it', 'fr', 'pl'];
    for (const loc of locales) {
      const locData = item[loc] || item.es;
      const title = locData.title || item.canonical_name;
      const biography = locData.biography || item.es.biography || '';
      const patronage = locData.patronage || item.es.patronage || '';
      const prayer = locData.prayer || generatePrayerForLocale(loc, title, item.es.prayer);

      translationRows.push({
        saint_id: saintId,
        language_code: loc,
        title,
        biography,
        patronage,
        prayer
      });
    }
  }

  console.log(`\nInsertando ${translationRows.length} traducciones en lotes de 50...`);
  const batchSize = 50;
  for (let i = 0; i < translationRows.length; i += batchSize) {
    const batch = translationRows.slice(i, i + batchSize);
    await upsertTranslations(batch);
    process.stdout.write(`.`);
  }

  console.log('\n\n--- INGESTA COMPLETADA CON ÉXITO ---');
  console.log(`- Devociones procesadas: ${allDevotions.length}`);
  console.log(`- Nuevos registros en saints_catalog: ${createdCatalogCount}`);
  console.log(`- Registros existentes actualizados: ${skippedCatalogCount}`);
  console.log(`- Total traducciones insertadas/actualizadas (6 idiomas): ${translationRows.length}`);

  // Verificación final del total en la base de datos
  const finalMap = await fetchExistingCatalog();
  console.log(`- Total actual de devociones en Supabase: ${finalMap.size}`);
}

main().catch(err => {
  console.error('\nError fatal durante la ingesta:', err);
  process.exit(1);
});
