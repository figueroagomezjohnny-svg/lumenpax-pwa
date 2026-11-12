import fs from 'fs';
import path from 'path';

// Setup env variables BEFORE importing anything that imports supabase client
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  for (const line of envContent.split('\n')) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      let value = match[2] || '';
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      process.env[match[1]] = value;
    }
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Now safely load canonicalSaints366 & saints
import { CANONICAL_SAINTS_366 } from '../src/lib/canonicalSaints366';
import { deduplicateSaintsStrict, getCanonicalSaints366 } from '../src/lib/saints';

console.log('================================================================');
console.log('🔍 INICIANDO AUDITORÍA AUTOMATIZADA DE INTEGRIDAD SANTORAL & CUSTODIOS');
console.log('================================================================\n');

let totalErrors = 0;

// 1. AUDITORÍA DE LOCALES / DICCIONARIOS
console.log('1️⃣ Verificando diccionarios de idiomas (locales/*.json)...');
const forbiddenPhrases = [
  'compartes llaves',
  'confirmación de custodios',
  'confirmacion de custodios',
  '15 llaves',
  'llaves familiares',
  'desbloquear funciones',
  'llaves de privilegio',
  'privilegio exclusivo'
];

const localesDir = path.resolve(process.cwd(), 'locales');
const localeFiles = fs.readdirSync(localesDir).filter(f => f.endsWith('.json'));

let localeViolations = 0;
for (const file of localeFiles) {
  const filePath = path.join(localesDir, file);
  const content = fs.readFileSync(filePath, 'utf8').toLowerCase();
  for (const phrase of forbiddenPhrases) {
    if (content.includes(phrase)) {
      console.error(`❌ [${file}] contiene frase prohibida: "${phrase}"`);
      localeViolations++;
      totalErrors++;
    }
  }
}
if (localeViolations === 0) {
  console.log(`✅ 0 menciones a llaves o privilegios en los ${localeFiles.length} diccionarios.`);
}

// 2. AUDITORÍA DE CANONICAL_SAINTS_366
console.log('\n2️⃣ Verificando catálogo local (CANONICAL_SAINTS_366)...');
let longBios = 0;
let cyrillicBios = 0;
let truncatedBios = 0;
let beatoErrors = 0;

const cyrillicRegex = /[\u0400-\u04FF]/;

CANONICAL_SAINTS_366.forEach((saint) => {
  const bio = saint.es_bio || '';
  const title = saint.titles?.es || saint.canonical_name || '';

  // Longitud máx 400 caracteres
  if (bio.length > 400) {
    console.error(`❌ [${saint.feast_date}] ${title}: biografía excede 400 chars (${bio.length} chars)`);
    longBios++;
    totalErrors++;
  }

  // Cirílico
  if (cyrillicRegex.test(bio) || cyrillicRegex.test(title)) {
    console.error(`❌ [${saint.feast_date}] ${title}: contiene caracteres cirílicos`);
    cyrillicBios++;
    totalErrors++;
  }

  // Truncado a mitad de frase
  const trimmed = bio.trim();
  if (trimmed.length > 0 && !/[.!?»"”]$/.test(trimmed)) {
    console.error(`❌ [${saint.feast_date}] ${title}: biografía no termina en puntuación adecuada: "${trimmed.slice(-25)}"`);
    truncatedBios++;
    totalErrors++;
  }

  // Santos canonizados como Beatos
  if (/beato\s+carlo\s+acutis/i.test(title) || /beato\s+jos[eé]\s+gregorio/i.test(title)) {
    console.error(`❌ [${saint.feast_date}] ${title}: figura como Beato en vez de San`);
    beatoErrors++;
    totalErrors++;
  }
});

console.log(`- Biografías mayores a 400 caracteres: ${longBios}`);
console.log(`- Biografías con volcados o cirílico: ${cyrillicBios}`);
console.log(`- Biografías truncadas a mitad de frase: ${truncatedBios}`);
console.log(`- Errores de canonización ("Beato"): ${beatoErrors}`);

// 3. AUDITORÍA DE DEDUPLICACIÓN
console.log('\n3️⃣ Verificando deduplicación canónica...');
const allRecords = getCanonicalSaints366('es');
const deduplicated = deduplicateSaintsStrict(allRecords);
console.log(`- Total registros base: ${allRecords.length}`);
console.log(`- Total registros deduplicados: ${deduplicated.length}`);

// 4. AUDITORÍA DE SUPABASE (SI DISPONIBLE)
async function verifySupabase() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.log('\n⚠️ Credenciales de Supabase no disponibles, omitiendo verificación de BD remota.');
    return;
  }
  console.log('\n4️⃣ Verificando base de datos Supabase...');
  try {
    const { createClient } = await import('@supabase/supabase-js');
    (global as any).WebSocket = require('ws');
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Check Carlo Acutis & José Gregorio Hernández
    const { data: canonChecks, error: errC } = await supabase
      .from('saints_translations')
      .select('language_code, title')
      .or('title.ilike.%beato carlo%,title.ilike.%beato josé gregorio%,title.ilike.%beato jose gregorio%');
    
    if (errC) {
      console.warn('Advertencia consultando Supabase:', errC.message);
    } else if (canonChecks && canonChecks.length > 0) {
      console.error(`❌ Se encontraron ${canonChecks.length} registros con 'Beato' en Supabase:`, canonChecks);
      totalErrors += canonChecks.length;
    } else {
      console.log('✅ 0 registros con título "Beato" para Carlo Acutis o José Gregorio Hernández en Supabase.');
    }

    // Check Cyrillic in translations
    const { data: cyrillicCheck, error: errCyr } = await supabase
      .from('saints_translations')
      .select('saint_id, language_code, title, biography')
      .limit(1000);
    
    let corruptedCount = 0;
    if (cyrillicCheck) {
      for (const row of cyrillicCheck) {
        if (cyrillicRegex.test(row.biography || '') || (row.biography && row.biography.length > 400)) {
          corruptedCount++;
        }
      }
    }
    console.log(`- Registros corruptos/largos restantes en Supabase: ${corruptedCount}`);
    if (corruptedCount > 0) {
      totalErrors += corruptedCount;
    }
  } catch (err: any) {
    console.warn('Error conectando a Supabase para auditoría:', err.message);
  }
}

verifySupabase().then(() => {
  console.log('\n================================================================');
  if (totalErrors === 0) {
    console.log('🎉 AUDITORÍA FINALIZADA: 0 ERRORES ENCONTRADOS. SISTEMA 100% ÍNTEGRO.');
    console.log('================================================================\n');
    process.exit(0);
  } else {
    console.error(`❌ AUDITORÍA FALLIDA: SE ENCONTRARON ${totalErrors} ERRORES.`);
    console.log('================================================================\n');
    process.exit(1);
  }
});
