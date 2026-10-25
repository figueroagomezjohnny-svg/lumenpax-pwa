#!/usr/bin/env node

/**
 * LumenPax - Script de Sincronización Automática por Lotes de Imágenes del Santoral
 * 
 * Uso:
 *   node scripts/sync-saints-images.mjs          -> Procesa solo santos sin imagen
 *   node scripts/sync-saints-images.mjs --force  -> Reprocesa todos los santos del catálogo
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Cargar variables de entorno desde .env.local si no están en process.env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../.env.local');

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

import {
  getSupabaseAdminClient,
  fetchAndProcessSaintImageCore,
} from '../src/lib/saintImageProcessorCore.mjs';

const isForce = process.argv.includes('--force');
const DELAY_MS = 500;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log('================================================================');
  console.log('🕊️  LUMENPAX - SINCRONIZACIÓN DE IMÁGENES SAGRADAS DEL SANTORAL');
  console.log(`Modo: ${isForce ? 'FORZADO (--force: procesar todos)' : 'FALTANTES (image_url IS NULL o vacía)'}`);
  console.log('================================================================\n');

  const supabase = getSupabaseAdminClient();

  let query = supabase
    .from('saints_catalog')
    .select('id, canonical_name, category, image_url')
    .order('canonical_name', { ascending: true });

  if (!isForce) {
    query = query.or('image_url.is.null,image_url.eq.');
  }

  const { data: saints, error } = await query;

  if (error) {
    console.error('❌ Error consultando saints_catalog:', error.message);
    process.exit(1);
  }

  if (!saints || saints.length === 0) {
    console.log('✅ Todos los santos ya cuentan con imagen oficial optimizada. Nada que procesar.');
    process.exit(0);
  }

  console.log(`📋 Se encontraron ${saints.length} santos para procesar.\n`);

  let successCount = 0;
  let missingCount = 0;
  let errorCount = 0;

  for (let i = 0; i < saints.length; i++) {
    const saint = saints[i];
    const indexStr = `[${i + 1}/${saints.length}]`;

    try {
      const res = await fetchAndProcessSaintImageCore(saint.id, saint.canonical_name);

      if (res.success) {
        successCount++;
        console.log(`${indexStr} [✔] ${saint.canonical_name} -> Optimizado y subido (${res.sizeKb} KB) [${res.source}]`);
      } else if (res.error && res.error.includes('No se halló imagen pública')) {
        missingCount++;
        console.log(`${indexStr} [!] No se halló imagen automática para: ${saint.canonical_name} (requiere URL manual en /admin)`);
      } else {
        errorCount++;
        console.log(`${indexStr} [✗] Error en ${saint.canonical_name}: ${res.error}`);
      }
    } catch (err) {
      errorCount++;
      const msg = err instanceof Error ? err.message : String(err);
      console.log(`${indexStr} [✗] Excepción en ${saint.canonical_name}: ${msg}`);
    }

    if (i < saints.length - 1) {
      await sleep(DELAY_MS);
    }
  }

  console.log('\n================================================================');
  console.log('📊 RESUMEN DE LA SINCRONIZACIÓN:');
  console.log(`   - Total evaluados: ${saints.length}`);
  console.log(`   - Optimizados y subidos con éxito: ${successCount}`);
  console.log(`   - Sin imagen encontrada (requieren URL manual): ${missingCount}`);
  console.log(`   - Errores de descarga/procesamiento: ${errorCount}`);
  console.log('================================================================\n');
}

main().catch((err) => {
  console.error('❌ Error fatal en el script:', err);
  process.exit(1);
});
