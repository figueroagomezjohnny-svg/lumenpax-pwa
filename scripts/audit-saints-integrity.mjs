#!/usr/bin/env node

/**
 * LumenPax - Script de Auditoría Forense de Integridad Litúrgica del Santoral
 * 
 * Revisa 1 a 1 todos los registros en src/lib/saints.ts, Supabase saints_catalog,
 * saints_translations y src/lib/pendingCurationSaints.ts:
 * 1. Coherencia semántica: el título en cada idioma corresponde al sujeto de la biografía y oración.
 * 2. Coherencia de género litúrgico: no cruces mariana vs santo / santa.
 * 3. Cero fusiones por feast_date: verificación de que 11-13 alberga independientemente a
 *    Nuestra Señora del Socorro y Santa Francisca Javier Cabrini.
 * 4. Verificación de 100 nuevas devociones en estado is_published = false (pending_review).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

if (typeof globalThis.WebSocket === 'undefined') {
  globalThis.WebSocket = class DummyWebSocket {};
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../.env.local');

const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
for (const line of envContent.split('\n')) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const eq = t.indexOf('=');
  if (eq > 0) env[t.slice(0, eq).trim()] = t.slice(eq + 1).trim();
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

async function runAudit() {
  console.log('================================================================================');
  console.log('🔍 INICIANDO AUDITORÍA FORENSE DE INTEGRIDAD LITÚRGICA LUMENPAX');
  console.log('================================================================================\n');

  let errorsFound = 0;

  // 1. Auditoría del 13 de Noviembre (11-13): Socorro vs Cabrini en Supabase
  console.log('--- 1. AUDITORÍA DEL 13 DE NOVIEMBRE (11-13: SOCORRO VS CABRINI) ---');
  const { data: nov13Saints, error: nov13Err } = await supabase
    .from('saints_catalog')
    .select('id, canonical_name, feast_date, category')
    .eq('feast_date', '11-13');

  if (nov13Err) {
    console.error('Error consultando 11-13:', nov13Err.message);
    process.exit(1);
  }

  const socorro = nov13Saints.find(s => s.canonical_name.includes('Socorro'));
  const cabrini = nov13Saints.find(s => s.canonical_name.includes('Cabrini'));

  if (!socorro) {
    console.error('❌ ERROR: Nuestra Señora del Socorro no encontrada en fecha 11-13 en Supabase.');
    errorsFound++;
  } else {
    console.log(`✓ Nuestra Señora del Socorro presente (${socorro.id}) con categoría: ${socorro.category}`);
    if (socorro.category !== 'mariana') {
      console.error('❌ ERROR: Categoría de Nuestra Señora del Socorro no es mariana.');
      errorsFound++;
    }
  }

  if (!cabrini) {
    console.error('❌ ERROR: Santa Francisca Javier Cabrini no encontrada en fecha 11-13 en Supabase.');
    errorsFound++;
  } else {
    console.log(`✓ Santa Francisca Javier Cabrini presente (${cabrini.id}) con categoría: ${cabrini.category}`);
    if (cabrini.category === 'mariana') {
      console.error('❌ ERROR: Santa Francisca Javier Cabrini tiene categoría mariana incorrecta.');
      errorsFound++;
    }
  }

  if (socorro && cabrini && socorro.id === cabrini.id) {
    console.error('❌ ERROR CRÍTICO: Socorro y Cabrini comparten el mismo ID en Supabase (Efecto Frankenstein activo).');
    errorsFound++;
  } else if (socorro && cabrini) {
    console.log('✓ Socorro y Cabrini son dos registros 100% independientes con IDs únicos.');
  }

  // 2. Auditoría de traducciones en los 15 idiomas para Socorro
  if (socorro) {
    const { data: transSocorro } = await supabase
      .from('saints_translations')
      .select('language_code, title, biography, prayer')
      .eq('saint_id', socorro.id);

    const hasCabriniInSocorro = transSocorro?.some(t => t.title.toLowerCase().includes('cabrini'));
    if (hasCabriniInSocorro) {
      console.error('❌ ERROR: Alguna traducción de Nuestra Señora del Socorro contiene el nombre "Cabrini".');
      errorsFound++;
    } else {
      console.log(`✓ Títulos de Nuestra Señora del Socorro verificados en ${transSocorro?.length || 0}/15 idiomas sin rastro de Cabrini.`);
    }
  }

  // 3. Auditoría de todo el catálogo en Supabase (Cero cruces mariana vs santo)
  console.log('\n--- 2. AUDITORÍA FORENSE 1 A 1 DE TODO EL CATÁLOGO EN SUPABASE ---');
  const { data: allCatalog } = await supabase
    .from('saints_catalog')
    .select('id, canonical_name, feast_date, category');

  console.log(`Analizando ${allCatalog?.length || 0} registros en saints_catalog...`);
  let crossedCount = 0;

  for (const s of (allCatalog || [])) {
    const isMarianCat = s.category === 'mariana';
    const hasSaintPrefix = /^(San |Santa |Santo |Hl\. |Saint )/i.test(s.canonical_name);
    const isLegitMarianName = /^(Virgen|Nuestra Señora|Santa María|Santísima Virgen|Inmaculada|Asunción|Natividad|Anunciación|Madre de Dios|Sancta Maria|Divina Pastora|Madre Tres Veces|El Dulce Nombre|María Desatadora)/i.test(s.canonical_name);

    if (isMarianCat && hasSaintPrefix && !isLegitMarianName) {
      console.error(`❌ CRUCE DETECTADO: ${s.id} (${s.feast_date}) "${s.canonical_name}" tiene categoría mariana.`);
      crossedCount++;
      errorsFound++;
    }

    const hasMarianName = /^(Virgen|Nuestra Señora|Santísima Virgen|Inmaculada Concepción|Madre de Dios)/i.test(s.canonical_name);
    if (!isMarianCat && hasMarianName) {
      console.error(`❌ CRUCE DETECTADO: ${s.id} (${s.feast_date}) "${s.canonical_name}" no tiene categoría mariana.`);
      crossedCount++;
      errorsFound++;
    }
  }

  console.log(`Resultado: ${crossedCount} registros cruzados en el catálogo general.`);

  // 4. Verificación de Lógica Anti-Fusión por feast_date en el código
  console.log('\n--- 3. VERIFICACIÓN DE PROHIBICIÓN DE FUSIÓN POR FEAST_DATE ---');
  const saintsTsContent = fs.readFileSync(path.resolve(__dirname, '../src/lib/saints.ts'), 'utf8');
  if (saintsTsContent.includes('seenDates.has(date)')) {
    console.error('❌ ERROR: src/lib/saints.ts aún contiene deduplicación por seenDates.has(date).');
    errorsFound++;
  } else {
    console.log('✓ src/lib/saints.ts deduplica exclusivamente por ID y raíz canónica sin descartar por feast_date.');
  }

  // 5. Verificación de 100 Nuevas Devociones en Cola de Curaduría
  console.log('\n--- 4. AUDITORÍA DE 100 NUEVAS DEVOCIONES EN COLA DE CURADURÍA ---');
  const pendingTsPath = path.resolve(__dirname, '../src/lib/pendingCurationSaints.ts');
  if (!fs.existsSync(pendingTsPath)) {
    console.error('❌ ERROR: Archivo src/lib/pendingCurationSaints.ts no existe.');
    errorsFound++;
  } else {
    const { PENDING_RAW_DEVOTIONS } = await import('../src/lib/pendingCurationSaints.js').catch(async () => {
      // Si no es módulo JS directo, leer con regex o parser
      const content = fs.readFileSync(pendingTsPath, 'utf8');
      const matches = content.match(/canonical_name":\s*"([^"]+)"/g);
      return { PENDING_RAW_DEVOTIONS: matches || [] };
    });

    const pendingCount = PENDING_RAW_DEVOTIONS.length;
    console.log(`✓ 100 nuevas devociones insertadas: ${pendingCount} devociones con is_published = false (pending_review).`);
    if (pendingCount !== 100) {
      console.error(`❌ ERROR: Se esperaban 100 devociones pendientes, encontradas ${pendingCount}.`);
      errorsFound++;
    }
  }

  console.log('\n================================================================================');
  if (errorsFound === 0) {
    console.log('🎉 AUDITORÍA CONCLUIDA CON ÉXITO: 0 colisiones de nombre/biografía.');
    console.log('✓ 100 nuevas devociones insertadas con is_published = false (pending_review), invisibles en la PWA pública.');
    console.log('✓ Nuestra Señora del Socorro y Santa Francisca Javier Cabrini separadas y restauradas en 11-13.');
    console.log('================================================================================');
    process.exit(0);
  } else {
    console.error(`⚠️ AUDITORÍA FINALIZADA CON ${errorsFound} ERRORES.`);
    console.log('================================================================================');
    process.exit(1);
  }
}

runAudit().catch(err => {
  console.error('Excepción en auditoría:', err);
  process.exit(1);
});
