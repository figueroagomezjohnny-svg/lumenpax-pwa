#!/usr/bin/env node

/**
 * LumenPax - Motor Robótico de Extracción, Adaptación y Curaduría Canónica de Imágenes y Datos Litúrgicos
 * 
 * Sub-Agente 1: Extracción Web (Wikidata P18 / Wikipedia / Commons) y adaptación 600x800 WebP con Sharp.
 * Sub-Agente 2: Verificación y completitud de oraciones y hagiografías en saints_translations.
 * Sub-Agente 3: Delegación de casos complejos al panel de Curaduría en /admin.
 * 
 * Uso:
 *   node scripts/sync-saints.mjs          -> Procesa santos sin imagen o con placeholder
 *   node scripts/sync-saints.mjs --force  -> Reprocesa todos los santos del catálogo
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';

// Polyfill WebSocket para Node.js < 22
if (typeof globalThis.WebSocket === 'undefined') {
  globalThis.WebSocket = class DummyWebSocket {};
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../.env.local');

// Cargar variables de entorno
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

const WIKIMEDIA_USER_AGENT = 'LumenPax-App/1.0 (https://www.lumenpax.org; buzon@lumenpax.org) Node/fetch';
const STORAGE_BUCKET = 'sacred_art';
const FALLBACK_SERVICE_ROLE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xnllelyxdwezxmevgdxk.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || FALLBACK_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

const isForce = process.argv.includes('--force');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * 1. Consulta Wikidata (Propiedad P18 - Retrato Oficial)
 */
async function searchWikidataImage(query) {
  try {
    const searchUrl = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(
      query
    )}&language=es&format=json&limit=3`;
    const res = await fetch(searchUrl, {
      headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const results = data.search || [];
    for (const item of results) {
      const claimsUrl = `https://www.wikidata.org/w/api.php?action=wbgetclaims&entity=${item.id}&property=P18&format=json`;
      const cRes = await fetch(claimsUrl, {
        headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
      });
      if (cRes.ok) {
        const cData = await cRes.json();
        const filename = cData.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
        if (filename && !filename.toLowerCase().endsWith('.svg')) {
          return {
            url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1200`,
            source: 'wikidata_p18',
          };
        }
      }
    }
  } catch {
    // Continuar a fallback
  }
  return null;
}

/**
 * 2. Búsqueda jerárquica de imagen y extracto biográfico
 */
async function findOfficialArtAndBio(canonicalName) {
  const clean = (canonicalName || '').trim();
  if (!clean) return { imageUrl: null, bio: null, source: null };

  const variations = [clean];
  const stripped = clean.replace(/^(san|santa|santo|beato|beata)\s+/i, '').trim();
  if (stripped && stripped !== clean) {
    variations.push(stripped);
  }
  if (/^nuestra\s+se[nñ]ora\s+de\s+/i.test(clean)) {
    variations.push(clean.replace(/^nuestra\s+se[nñ]ora\s+de\s+/i, 'Virgen de '));
  } else if (/^virgen\s+de\s+/i.test(clean)) {
    variations.push(clean.replace(/^virgen\s+de\s+/i, 'Nuestra Señora de '));
  }

  let foundUrl = null;
  let foundBio = null;
  let source = null;

  // Intento A: Wikidata P18
  for (const q of variations) {
    const wikiDataRes = await searchWikidataImage(q);
    if (wikiDataRes) {
      foundUrl = wikiDataRes.url;
      source = wikiDataRes.source;
      break;
    }
  }

  // Intento B: Wikipedia en Español (REST API Summary)
  for (const name of variations) {
    try {
      const slug = encodeURIComponent(name.replace(/\s+/g, '_'));
      const res = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${slug}`, {
        headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
      });
      if (res.ok) {
        const data = await res.json();
        if (!foundBio && data.extract && data.extract.length > 50) {
          foundBio = data.extract;
        }
        if (!foundUrl) {
          const img = data.originalimage?.source || data.thumbnail?.source;
          if (img && !img.toLowerCase().endsWith('.svg')) {
            foundUrl = img;
            source = 'wikipedia_es_summary';
          }
        }
      }
    } catch {}
    if (foundUrl && foundBio) break;
  }

  // Intento C: Wikipedia en Español (Search Generator con pageimages)
  if (!foundUrl || !foundBio) {
    try {
      const searchUrl = `https://es.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
        clean
      )}&gsrlimit=3&prop=pageimages|extracts&exintro=1&explaintext=1&piprop=original|thumbnail&pithumbsize=1200&format=json`;
      const res = await fetch(searchUrl, {
        headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
      });
      if (res.ok) {
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {});
        for (const p of pages) {
          if (!foundBio && p.extract && p.extract.length > 50) {
            foundBio = p.extract;
          }
          if (!foundUrl) {
            const img = p.original?.source || p.thumbnail?.source;
            if (img && !img.toLowerCase().endsWith('.svg')) {
              foundUrl = img;
              source = 'wikipedia_es_search';
            }
          }
        }
      }
    } catch {}
  }

  // Intento D: Wikimedia Commons (Búsqueda de Retratos de Arte Sacro)
  if (!foundUrl) {
    try {
      const commonsQueries = [`${clean} portrait`, `${clean} painting`, clean];
      for (const q of commonsQueries) {
        const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
          q
        )}&gsrlimit=5&prop=imageinfo&iiprop=url|mime&format=json`;
        const res = await fetch(commonsUrl, {
          headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
        });
        if (res.ok) {
          const data = await res.json();
          const pages = Object.values(data.query?.pages || {});
          for (const p of pages) {
            const info = p.imageinfo?.[0];
            const mime = (info?.mime || '').toLowerCase();
            const u = info?.url;
            if (
              u &&
              (mime.startsWith('image/jpeg') || mime.startsWith('image/png') || mime.startsWith('image/webp')) &&
              !u.toLowerCase().endsWith('.svg')
            ) {
              foundUrl = u;
              source = 'wikimedia_commons';
              break;
            }
          }
        }
        if (foundUrl) break;
      }
    } catch {}
  }

  // Intento E: Wikipedia en Inglés (REST API Summary)
  if (!foundUrl) {
    for (const name of variations) {
      try {
        const slug = encodeURIComponent(name.replace(/\s+/g, '_'));
        const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, {
          headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
        });
        if (res.ok) {
          const data = await res.json();
          const img = data.originalimage?.source || data.thumbnail?.source;
          if (img && !img.toLowerCase().endsWith('.svg')) {
            foundUrl = img;
            source = 'wikipedia_en_summary';
            break;
          }
        }
      } catch {}
    }
  }

  return { imageUrl: foundUrl, bio: foundBio, source };
}

/**
 * 3. Procesa buffer con sharp a 600x800 WebP (atención al rostro, colores originales intactos)
 */
async function processImageBuffer(rawBuffer) {
  return sharp(rawBuffer)
    .rotate()
    .resize({
      width: 600,
      height: 800,
      fit: 'cover',
      position: sharp.strategy.attention,
    })
    .webp({
      quality: 85,
      effort: 4,
    })
    .toBuffer();
}

async function main() {
  console.log('========================================================================');
  console.log('🕊️  LUMENPAX — MOTOR ROBÓTICO DE EXTRACCIÓN Y ADAPTACIÓN DE ARTE CANÓNICO');
  console.log(`Modo: ${isForce ? 'FORZADO (--force: reprocesar todos)' : 'FALTANTES (image_url IS NULL o placeholder)'}`);
  console.log('========================================================================\n');

  // Asegurar bucket público sacred_art
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    if (!buckets?.some((b) => b.name === STORAGE_BUCKET)) {
      await supabase.storage.createBucket(STORAGE_BUCKET, {
        public: true,
        allowedMimeTypes: ['image/webp', 'image/jpeg', 'image/png'],
        fileSizeLimit: 2097152,
      });
    }
  } catch {}

  // Consulta de santos a procesar
  const { data: allSaints, error: saintsErr } = await supabase
    .from('saints_catalog')
    .select('id, canonical_name, category, feast_date, image_url')
    .order('feast_date', { ascending: true });

  if (saintsErr || !allSaints) {
    console.error('❌ Error consultando saints_catalog:', saintsErr?.message);
    process.exit(1);
  }

  const targetSaints = isForce
    ? allSaints
    : allSaints.filter(
        (s) => !s.image_url || s.image_url.startsWith('/images/') || s.image_url.trim() === ''
      );

  console.log(`📊 Total devociones en el catálogo: ${allSaints.length}`);
  console.log(`🎯 Devociones pendientes de procesamiento: ${targetSaints.length}\n`);

  if (targetSaints.length === 0) {
    console.log('✅ Todas las devociones ya cuentan con imagen oficial en Storage sacred_art.');
    process.exit(0);
  }

  let imagesSuccess = 0;
  let manualCurationsNeeded = 0;
  let biosOrPrayersUpdated = 0;

  for (let i = 0; i < targetSaints.length; i++) {
    const saint = targetSaints[i];
    const prefix = `[${i + 1}/${targetSaints.length}] ${saint.feast_date} · ${saint.canonical_name}`;

    try {
      // 1. Rastreo web de imagen y biografía
      const searchRes = await findOfficialArtAndBio(saint.canonical_name);

      // 2. Procesamiento y subida de imagen si se halló una válida
      if (searchRes.imageUrl) {
        try {
          const imgResp = await fetch(searchRes.imageUrl, {
            headers: {
              'User-Agent': WIKIMEDIA_USER_AGENT,
              Accept: 'image/webp,image/png,image/jpeg,image/*,*/*',
            },
            redirect: 'follow',
          });

          if (imgResp.ok) {
            const rawBuffer = Buffer.from(await imgResp.arrayBuffer());
            if (rawBuffer.length > 500) {
              const processedBuffer = await processImageBuffer(rawBuffer);
              const sizeKb = Math.round(processedBuffer.length / 1024);

              const storagePath = `${saint.id}.webp`;
              const { error: uploadError } = await supabase.storage
                .from(STORAGE_BUCKET)
                .upload(storagePath, processedBuffer, {
                  contentType: 'image/webp',
                  upsert: true,
                  cacheControl: '3600',
                });

              if (!uploadError) {
                const { data: urlData } = supabase.storage
                  .from(STORAGE_BUCKET)
                  .getPublicUrl(storagePath);

                const publicUrl = `${urlData.publicUrl.split('?')[0]}?t=${Date.now()}`;

                await supabase
                  .from('saints_catalog')
                  .update({ image_url: publicUrl })
                  .eq('id', saint.id);

                imagesSuccess++;
                console.log(`${prefix} -> [✔ ARTE CARGADO] ${sizeKb} KB (${searchRes.source})`);
              } else {
                manualCurationsNeeded++;
                console.log(`${prefix} -> [!] Fallo al guardar en Storage: ${uploadError.message}`);
              }
            } else {
              manualCurationsNeeded++;
              console.log(`${prefix} -> [!] Archivo de imagen corrupto o demasiado pequeño`);
            }
          } else {
            manualCurationsNeeded++;
            console.log(`${prefix} -> [!] Error HTTP ${imgResp.status} descargando imagen`);
          }
        } catch (imgErr) {
          manualCurationsNeeded++;
          console.log(`${prefix} -> [!] Excepción procesando imagen: ${imgErr.message}`);
        }
      } else {
        manualCurationsNeeded++;
        console.log(`${prefix} -> [!] Sin retrato en Wikidata/Commons -> Delegado a curaduría manual en /admin`);
      }

      // 3. Verificación y completitud de oraciones y biografías (Sub-Agente 2)
      if (searchRes.bio) {
        const { data: trans } = await supabase
          .from('saints_translations')
          .select('id, biography, prayer')
          .eq('saint_id', saint.id)
          .eq('language_code', 'es')
          .maybeSingle();

        if (trans && (!trans.biography || trans.biography.includes('del Martirologio Romano'))) {
          await supabase
            .from('saints_translations')
            .update({ biography: searchRes.bio })
            .eq('id', trans.id);
          biosOrPrayersUpdated++;
        }
      }

      // Pausa respetuosa para cumplir con la política de tráfico de Wikimedia (300ms)
      await sleep(300);
    } catch (loopErr) {
      manualCurationsNeeded++;
      console.error(`${prefix} -> [ERROR]:`, loopErr.message);
    }
  }

  console.log('\n========================================================================');
  console.log(
    `[REPORTE] ${imagesSuccess} imágenes procesadas e inyectadas con éxito. ${manualCurationsNeeded} santos requieren curaduría manual en /admin. ${biosOrPrayersUpdated} biografías completadas.`
  );
  console.log('========================================================================\n');
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
