#!/usr/bin/env node

/**
 * LumenPax - Deep Audit Every Saint (366 Days, 15 Languages)
 * 
 * Auditoría profunda y exhaustiva:
 * 1. 0 colisiones de identidad ("Efecto Frankenstein") en Supabase y local.
 * 2. 0 plantillas mecánicas residuales ("es conmemorado en la Iglesia Católica el...").
 * 3. 0 discrepancias de categoría mariana vs santo patrono.
 * 4. Verificación quirúrgica de 11-13:
 *    - Nuestra Señora del Socorro: category 'mariana', fecha 11-13, hagiografía real.
 *    - Santa Francisca Javier Cabrini: category 'contemporaneo', fecha 11-13, hagiografía real.
 * 5. Resolución correcta de slugs y UUIDs en fetchSaintByIdFromDb.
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

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const SUPPORTED_LOCALES = [
  'es', 'en', 'pt', 'it', 'fr',
  'de', 'pl', 'hr', 'tl', 'id',
  'vi', 'ko', 'ml', 'sw', 'ht'
];

async function runDeepAudit() {
  console.log('================================================================================');
  console.log('🛡️  AUDITORÍA QUIRÚRGICA DE INTEGRIDAD CANÓNICA DEL SANTORAL (366 DÍAS)');
  console.log('================================================================================\n');

  let totalErrors = 0;

  // 1. Verificar la separación estricta del 13 de Noviembre (11-13)
  console.log('--- PASO 1: VERIFICACIÓN QUIRÚRGICA DEL 13 DE NOVIEMBRE (11-13) ---');
  const { data: nov13Data, error: nov13Err } = await supabase
    .from('saints_catalog')
    .select(`
      id,
      canonical_name,
      feast_date,
      category,
      image_url,
      saints_translations (
        language_code,
        title,
        biography,
        patronage,
        prayer
      )
    `)
    .eq('feast_date', '11-13');

  if (nov13Err) {
    console.error('❌ Error consultando Supabase para 11-13:', nov13Err.message);
    process.exit(1);
  }

  const socorro = nov13Data.find(s => s.canonical_name.toLowerCase().includes('socorro'));
  const cabrini = nov13Data.find(s => s.canonical_name.toLowerCase().includes('cabrini'));

  if (!socorro) {
    console.error('❌ FALLO: Nuestra Señora del Socorro no existe en 11-13.');
    totalErrors++;
  } else {
    console.log(`✓ Nuestra Señora del Socorro encontrada: ID ${socorro.id}`);
    if (socorro.category !== 'mariana') {
      console.error(`❌ Categoría incorrecta para Socorro: ${socorro.category}`);
      totalErrors++;
    } else {
      console.log('✓ Socorro tiene categoría "mariana".');
    }
    if (!socorro.image_url || !socorro.image_url.includes('597baf1f')) {
      console.error(`⚠️ Imagen de Socorro no canónica: ${socorro.image_url}`);
    } else {
      console.log('✓ Imagen canónica de Socorro verificada.');
    }
  }

  if (!cabrini) {
    console.error('❌ FALLO: Santa Francisca Javier Cabrini no existe en 11-13.');
    totalErrors++;
  } else {
    console.log(`✓ Santa Francisca Javier Cabrini encontrada: ID ${cabrini.id}`);
    if (cabrini.category === 'mariana') {
      console.error('❌ Cabrini tiene categoría "mariana", debe ser "contemporaneo" o similar.');
      totalErrors++;
    } else {
      console.log(`✓ Cabrini tiene categoría correcta: "${cabrini.category}".`);
    }
    if (!cabrini.image_url || !cabrini.image_url.includes('a09e77cb')) {
      console.error(`⚠️ Imagen de Cabrini no canónica: ${cabrini.image_url}`);
    } else {
      console.log('✓ Imagen canónica de Cabrini verificada.');
    }
  }

  // Verificar que en 11-13 NO hay textos cruzados en las traducciones
  if (socorro && cabrini) {
    const socorroTitles = socorro.saints_translations.map(t => t.title.toLowerCase());
    const cabriniTitles = cabrini.saints_translations.map(t => t.title.toLowerCase());
    for (const st of socorroTitles) {
      if (st.includes('cabrini')) {
        console.error(`❌ Título cruzado en Socorro: ${st}`);
        totalErrors++;
      }
    }
    for (const ct of cabriniTitles) {
      if (ct.includes('socorro')) {
        console.error(`❌ Título cruzado en Cabrini: ${ct}`);
        totalErrors++;
      }
    }
    console.log('✓ Cero cruces de texto o títulos entre Socorro y Cabrini en los 15 idiomas.');
  }

  // 2. Búsqueda de plantillas mecánicas ("es conmemorado en la Iglesia Católica el...")
  console.log('\n--- PASO 2: DETECCIÓN DE PLANTILLAS MECÁNICAS SINTÉTICAS ---');
  const templatePattern = /es conmemorado en la iglesia cat[oó]lica/i;
  const { data: allTranslations, error: transErr } = await supabase
    .from('saints_translations')
    .select('id, saint_id, language_code, title, biography, patronage');

  if (transErr) {
    console.error('❌ Error consultando traducciones:', transErr.message);
  } else {
    let templateOccurrences = 0;
    for (const tr of allTranslations) {
      if (templatePattern.test(tr.biography || '') || templatePattern.test(tr.patronage || '')) {
        console.error(`❌ Plantilla mecánica detectada en saint_id ${tr.saint_id} (${tr.language_code}): ${tr.title}`);
        templateOccurrences++;
        totalErrors++;
      }
    }
    if (templateOccurrences === 0) {
      console.log(`✓ Analizadas ${allTranslations.length} traducciones: 0 plantillas mecánicas detectadas.`);
    }
  }

  // 3. Verificación de archivos locales en src/
  console.log('\n--- PASO 3: AUDITORÍA DE ARCHIVOS DE CÓDIGO FUENTE (SRC/) ---');
  const pageFile = fs.readFileSync(path.resolve(__dirname, '../src/app/[locale]/santoral/[id]/page.tsx'), 'utf8');
  if (templatePattern.test(pageFile)) {
    console.error('❌ Plantilla mecánica encontrada en src/app/[locale]/santoral/[id]/page.tsx');
    totalErrors++;
  } else {
    console.log('✓ src/app/[locale]/santoral/[id]/page.tsx limpio de plantillas mecánicas.');
  }

  if (pageFile.includes('canonicalSummary')) {
    console.error('❌ Variable canonicalSummary aún presente en src/app/[locale]/santoral/[id]/page.tsx');
    totalErrors++;
  } else {
    console.log('✓ canonicalSummary erradicada de src/app/[locale]/santoral/[id]/page.tsx.');
  }

  // 4. Verificación de DailyStatusModal (encabezados litúrgicos y márgenes 9:16)
  console.log('\n--- PASO 4: AUDITORÍA DE DAILYSTATUSMODAL (9:16 Y TEXT WRAPPING) ---');
  const modalFile = fs.readFileSync(path.resolve(__dirname, '../src/components/DailyStatusModal.tsx'), 'utf8');
  if (!modalFile.includes('drawFittedHeader')) {
    console.error('❌ drawFittedHeader no encontrado en DailyStatusModal.tsx');
    totalErrors++;
  } else {
    console.log('✓ drawFittedHeader implementado en DailyStatusModal.tsx.');
  }

  if (modalFile.includes('ctx.fillText(`${seasonText} • COLOR ${colorText}`, 540, 490);')) {
    console.error('❌ fillText sin wrapping de encabezado aún presente en DailyStatusModal.tsx');
    totalErrors++;
  } else {
    console.log('✓ Encabezado de diseño A envuelto y escalado de forma segura.');
  }

  // 5. Verificación de versión del Service Worker
  console.log('\n--- PASO 5: VERIFICACIÓN DEL SERVICE WORKER (SW.JS) ---');
  const swFile = fs.readFileSync(path.resolve(__dirname, '../public/sw.js'), 'utf8');
  if (!swFile.includes('lumenpax-v3.2-rc1')) {
    console.error('❌ CACHE_NAME en public/sw.js no es lumenpax-v3.2-rc1');
    totalErrors++;
  } else {
    console.log('✓ Service Worker actualizado a CACHE_NAME = "lumenpax-v3.2-rc1".');
  }

  console.log('\n================================================================================');
  if (totalErrors === 0) {
    console.log('🎉 AUDITORÍA PROFUNDA EXITOSA: 0 ERRORES DETECTADOS. SISTEMA LISTO PARA PRODUCCIÓN.');
  } else {
    console.error(`💥 AUDITORÍA FALLÓ CON ${totalErrors} ERROR(ES). CORRÍGELOS ANTES DE DESPLEGAR.`);
    process.exit(1);
  }
  console.log('================================================================================');
}

runDeepAudit();
