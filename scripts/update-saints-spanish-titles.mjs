// Polyfill para WebSocket en Node.js < 22
if (typeof globalThis.WebSocket === 'undefined') {
  globalThis.WebSocket = class DummyWebSocket {};
}

import { createClient } from '@supabase/supabase-js';
import { CANONICAL_SAINTS_366 } from '../src/lib/canonicalSaints366.js';

const SERVICE_ROLE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xnllelyxdwezxmevgdxk.supabase.co';

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

// Mapa de normalización de prefijos latinos y arcaicos
function normalizeSpanishTitle(name) {
  if (!name) return name;
  let clean = name.trim();

  // Reemplazo de prefijos latinos
  clean = clean
    .replace(/^Sanctus\s+/i, 'San ')
    .replace(/^Sancta\s+/i, 'Santa ')
    .replace(/^Sancti\s+/i, 'Santos ')
    .replace(/^Sanctae\s+/i, 'Santas ')
    .replace(/^Beatus\s+/i, 'Beato ')
    .replace(/^Beati\s+/i, 'Beatos ');

  // Ajustes de terminaciones latinas comunes en el Martirologio
  clean = clean
    .replace(/Apostolus$/i, 'Apóstol')
    .replace(/Episcopus$/i, 'Obispo')
    .replace(/Presbyter$/i, 'Presbítero')
    .replace(/Martyr$/i, 'Mártir')
    .replace(/Papa$/i, 'Papa');

  return clean;
}

async function run() {
  console.log('[LumenPax] Iniciando estandarización canónica de nombres y prefijos San/Santa en Supabase...');

  const { data: dbSaints, error: fetchErr } = await supabase
    .from('saints_catalog')
    .select('id, canonical_name, feast_date, category');

  if (fetchErr || !dbSaints) {
    console.error('Error obteniendo devociones de saints_catalog:', fetchErr);
    process.exit(1);
  }

  console.log(`Analizando ${dbSaints.length} devociones en saints_catalog...`);

  // Construir mapa de CANONICAL_SAINTS_366 por feast_date
  const canonicalByDate = new Map();
  for (const item of CANONICAL_SAINTS_366) {
    if (!canonicalByDate.has(item.feast_date)) {
      canonicalByDate.set(item.feast_date, []);
    }
    canonicalByDate.get(item.feast_date).push(item);
  }

  let updatedCount = 0;

  for (const saint of dbSaints) {
    let targetTitle = null;

    // Buscar coincidencia en CANONICAL_SAINTS_366
    const candidates = canonicalByDate.get(saint.feast_date) || [];

    if (candidates.length === 1) {
      // Coincidencia unívoca en esa fecha
      targetTitle = candidates[0].titles?.es;
    } else if (candidates.length > 1) {
      // Intentar coincidencia semántica
      const normDb = saint.canonical_name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const match = candidates.find(c => {
        const normCan = (c.titles?.es || c.canonical_name).toLowerCase().replace(/[^a-z0-9]/g, '');
        return normDb.includes(normCan) || normCan.includes(normDb);
      });
      targetTitle = match ? match.titles?.es : candidates[0].titles?.es;
    }

    if (!targetTitle) {
      targetTitle = normalizeSpanishTitle(saint.canonical_name);
    }

    // Si aún no tiene prefijo devocional ("San", "Santa", "Santo", "Beato", "Beata", "Nuestra Señora", "Virgen", "Jesús", "Cristo", "Divina", "Señor")
    const hasPrefix = /^(San |Santa |Santo |Santos |Santas |Beato |Beata |Beatos |Nuestra Señora|Virgen|Jesús|Cristo|Divina|Divino|Señor|Archidiócesis|Venerable)/i.test(targetTitle);

    if (!hasPrefix) {
      if (saint.category === 'mariana') {
        targetTitle = `Virgen ${targetTitle}`;
      } else if (saint.category === 'martir' || saint.category === 'doctor' || saint.category === 'apostol') {
        targetTitle = `San ${targetTitle}`;
      }
    }

    if (targetTitle && targetTitle !== saint.canonical_name) {
      // Actualizar en saints_catalog
      const { error: upErr } = await supabase
        .from('saints_catalog')
        .update({ canonical_name: targetTitle })
        .eq('id', saint.id);

      if (!upErr) {
        // También actualizar o asegurar traducción en español en saints_translations
        await supabase
          .from('saints_translations')
          .update({ title: targetTitle })
          .eq('saint_id', saint.id)
          .eq('language_code', 'es');

        console.log(`[✓ ${saint.feast_date}] "${saint.canonical_name}" ➔ "${targetTitle}"`);
        updatedCount++;
      }
    }
  }

  console.log(`\nProceso completado exitosamente: ${updatedCount} devociones renombradas con títulos oficiales.`);
}

run().catch(console.error);
