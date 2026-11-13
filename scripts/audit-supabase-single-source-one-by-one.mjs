#!/usr/bin/env node
/**
 * FASE 2 — SUB-AGENTES 4 Y 5: AUDITORÍA FORENSE EXHAUSTIVA 1 POR 1 EN SUPABASE
 * Recorre día por día (01-01 al 12-31) y registro por registro en saints_catalog y saints_translations.
 */
import fs from 'node:fs';
import path from 'node:path';
import { sb, fetchAll, LANGS } from './_db.mjs';
import { PENDING_RAW_DEVOTIONS } from '../src/lib/pendingCurationSaints.ts';

const SAN_PIO_EXPECTED = {
  es: 'San Pío de Pietrelcina',
  en: 'Saint Pius of Pietrelcina',
  pt: 'São Pio de Pietrelcina',
  it: 'San Pio da Pietrelcina',
  fr: 'Saint Pie de Pietrelcina',
  pl: 'Święty Ojciec Pio z Pietrelciny',
  de: 'Heiliger Pio von Pietrelcina',
  tl: 'San Pio ng Pietrelcina',
  ko: '성 비오 (피에트렐치나의)',
  vi: 'Thánh Piô Năm Dấu',
  ml: 'വിശുദ്ധ പാദ്രെ പിയോ',
  id: 'Santo Pio dari Pietrelcina',
  sw: 'Mtakatifu Pio wa Pietrelcina',
  hr: 'Sveti Pio iz Pietrelcine',
  ht: 'Sen Pyo nan Pietrelcina',
};

const VALID_PREFIX_REGEX = {
  es: /^(San |Santo |Santa |Santos |Santas |Beato |Beata |Beatos |Nuestra Señora|Santísima |Virgen |Natividad |Martirio |Conversión |Cátedra |Conmemoración |La Anunciación|La Inmaculada|El Nazareno|Señor |Jesús |Santísimo )/i,
  en: /^(Saint |Saints |Blessed |Our Lady|Virgin |Immaculate |The |Nativity |Martyrdom |Conversion |Chair |Commemoration |Lord |Holy |Black |Annunciation)/i,
  pt: /^(São |Santo |Santa |Santos |Santas |Beato |Beata |Beatos |Nossa Senhora|Virgem |Imaculado |Natividade |Martírio |Conversão |Cátedra |Comemoração |Anunciação|Senhor |Menino |Santíssimo )/i,
  it: /^(San |Santo |Santa |Santi |Sante |Beato |Beata |Beati |Nostra Signora|Maria |Vergine |Cuore |Immacolata |Natività |Martirio |Conversione |Cattedra |Commemorazione |Annunciazione|Signore |Gesù |Santissimo )/i,
  fr: /^(Saint |Sainte |Saints |Saintes |Bienheureux |Bienheureuse |Notre-Dame|Vierge |Cœur |Immaculée |Nativité |Martyre |Conversion |Chaire |Commémoration |Annonciation|Seigneur |Jésus |Très Saint )/i,
  pl: /^(Święty |Święta |Święci |Święte |Błogosławiony |Błogosławiona |Matka Boża|Najświętsza |Najświętsze |Dziewica |Niepokalane |Narodzenie |Męczeństwo |Nawrócenie |Katedra |Wspomnienie |Zwiastowanie|Pan |Dzieciątko )/i,
  de: /^(Heiliger |Heilige |Heiliges |Seliger |Selige |Unsere Liebe Frau|Jungfrau |Unbeflecktes |Geburt |Martyrium |Bekehrung |Kathedra |Allerseelen|Verkündigung|Herr |Jesus )/i,
  tl: /^(San |Santa |Santo |Mga Banal |Pinagpalang |Mahal na Birhen|Kalinis-linisang |Pagkatao |Pagkamartir |Pagbabalik-loob |Luklukan |Paggunita |Pagbabalita|Panginoon |Poong |Santo Niño)/i,
  ko: /(성 |성녀 |복자 |복녀 |성모|마리아|예수|주님|아기|원죄|평화의|티없이|위령의 날)/,
  vi: /^(Thánh |Các Thánh |Chân phước |Đức Mẹ|Đức Trinh Nữ|Tổng Lãnh Thiên Thần|Trái Tim |Sinh Nhật |Tử Đạo |Trở Lại |Tông Tòa |Cầu Hồn|Truyền Tin|Chúa |Hài Đồng )/i,
  ml: /(വിശുദ്ധ|വാഴ്ത്തപ്പെട്ട|പരിശുദ്ധ|മാതാവ്|രാജ്ഞി|കർത്താവായ|കർത്താവ്|ഉണ്ണിയീശോ|മംഗളവാർത്ത|അമലോത്ഭവ|സകല )/,
  id: /^(Santo |Santa |Para Kudus |Beato |Beata |Bunda Maria|Perawan |Hati Tak Bernoda|Kelahiran |Kemartiran |Pertobatan |Takhta |Arwah |Kabar Sukacita|Tuhan |Kanak-Kanak )/i,
  sw: /^(Mtakatifu |Watakatifu |Mwenyeheri |Bikira Maria|Moyo Safi|Kuzaliwa |Kifodini |Kuongoka |Kiti |Marehemu |Kupashwa Habari|Bwana |Mtoto )/i,
  hr: /^(Sveti |Sveta |Blaženi |Blažena |Gospa |Majka Božja|Blažena Djevica|Bezgrešno |Rođenje |Mučeništvo |Obraćenje |Katedra |Dušni |Navještenje|Gospodin |Mali )/i,
  ht: /^(Sen |Sent |Byenere |Nòtre-Dam|Nòtredam|Vyèj |Kè Imakile|Nesans |Mati |Konvèsyon |Chèz |Tout Fidèl|Anonsyasyon|Seyè |Jezi |Ti Jezi )/i,
};

const STOP = new Set(['sanctus','sancta','sancti','sanctae','beatus','beata','beati','san','santa','santo','santos','santas','saint','beato','nuestra','senora','virgen','solemnidad','martir','martires','obispo','doctor','iglesia','papa','abad','apostol','presbitero','sacerdote','diacono','confesor','rey','reina','del','de','la','los','las','y','e','et','a','el','por','en','con','fundador','patron','patrono','patrona','companeros','compañeros']);
function tokens(s) {
  return new Set((s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(w=>w.length>2 && !STOP.has(w)));
}

function getAll366Days() {
  const days = [];
  const dim = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  for (let m = 1; m <= 12; m++) {
    for (let d = 1; d <= dim[m - 1]; d++) {
      days.push(`${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
  }
  return days;
}

function countRuntimeStaticSources() {
  const srcRoot = path.resolve(process.cwd(), 'src');
  const ignore = new Set(['canonicalSaints366.ts', 'romanMartyrology365.ts', 'pendingCurationSaints.ts']);
  const pattern = /\b(BASE_SAINTS_FALLBACK|CANONICAL_SAINTS_366|ROMAN_MARTYROLOGY_366|PENDING_RAW_DEVOTIONS|getLocalizedFallback|getCanonicalSaints366)\b/;
  const hits = [];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(ent.name) && !ignore.has(ent.name)) {
        // api/admin/sync-saints is an admin-only seed endpoint, not public PWA runtime; still report if any
        if (full.endsWith(path.join('api', 'admin', 'sync-saints', 'route.ts'))) continue;
        const txt = fs.readFileSync(full, 'utf8');
        if (pattern.test(txt)) hits.push(path.relative(process.cwd(), full));
      }
    }
  }
  walk(srcRoot);
  return hits;
}

async function main() {
  const staticHits = countRuntimeStaticSources();
  const allCatalog = await fetchAll('saints_catalog', '*');
  const catalog = allCatalog.filter((c) => c.is_published !== false);
  const pendingInDb = allCatalog.filter((c) => c.is_published === false);
  const translations = await fetchAll('saints_translations', '*');
  const trBySaint = new Map();
  for (const t of translations) {
    if (!trBySaint.has(t.saint_id)) trBySaint.set(t.saint_id, {});
    trBySaint.get(t.saint_id)[t.language_code] = t;
  }

  // 1. Cobertura 366 días
  const all366 = getAll366Days();
  const byDay = new Map();
  for (const c of catalog) {
    if (!byDay.has(c.feast_date)) byDay.set(c.feast_date, []);
    byDay.get(c.feast_date).push(c);
  }
  const missingDays = all366.filter((d) => !(byDay.get(d)?.length > 0));

  // 2. Verificar 11-14 (San Serapio Mártir único) y 11-16
  const nov14 = byDay.get('11-14') || [];
  const serapioOk = nov14.length === 1 && /serapio/i.test(nov14[0].canonical_name);

  // 3. Detección 1 a 1 de duplicados (mismo día y todo el año)
  const items = catalog.map((c) => {
    const esTitle = trBySaint.get(c.id)?.es?.title || c.canonical_name;
    return { id: c.id, feast_date: c.feast_date, canonical_name: c.canonical_name, esTitle, tok: tokens(esTitle) };
  });
  const dupPairs = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      const inter = [...a.tok].filter((x) => b.tok.has(x));
      const minLen = Math.min(a.tok.size, b.tok.size);
      // Excluir homónimos reales distintos (Juan de la Cruz vs Juan José de la Cruz, Matilde Sajonia vs Hackeborn, Gregorio X vs Narek, Claret vs Pucci, San José vs María de San José)
      const joined = `${a.esTitle} || ${b.esTitle}`.toLowerCase();
      if (/juan de la cruz.*juan josé|matilde de sajonia.*hackeborn|gregorio x.*narek|claret.*pucci|san josé.*maría de san josé|maría antonia de san josé.*maría de san josé/.test(joined)) continue;
      if (minLen >= 2 && inter.length / minLen >= 0.8) {
        dupPairs.push(`[${a.feast_date}] ${a.esTitle}  <==>  [${b.feast_date}] ${b.esTitle}`);
      }
    }
  }

  // 4. Paridad 15 idiomas, 0 campos vacíos y prefijos canónicos
  let missingLangCount = 0;
  let emptyFieldCount = 0;
  const missingPrefixList = [];
  let sanPioOk = true;

  for (const c of catalog) {
    const trMap = trBySaint.get(c.id) || {};
    if (!VALID_PREFIX_REGEX.es.test(c.canonical_name)) {
      missingPrefixList.push(`catalog:${c.id.slice(0, 8)}:${c.canonical_name}`);
    }
    for (const lang of LANGS) {
      const t = trMap[lang];
      if (!t) {
        missingLangCount++;
        continue;
      }
      for (const field of ['title', 'biography', 'patronage', 'prayer']) {
        if (!t[field] || !String(t[field]).trim()) emptyFieldCount++;
      }
      if (!VALID_PREFIX_REGEX[lang].test(t.title || '')) {
        missingPrefixList.push(`${lang}:${c.id.slice(0, 8)}:${t.title}`);
      }
      if (c.id === '02ef8435-85a3-4e37-8748-7d57f0189864' && t.title !== SAN_PIO_EXPECTED[lang]) {
        sanPioOk = false;
        missingPrefixList.push(`san_pio_mismatch:${lang}:${t.title}`);
      }
    }
  }

  // 5. Cola de Curaduría (100 pendientes vs publicados)
  const pubCanon = new Set(catalog.map((c) => c.canonical_name.trim().toLowerCase()));
  const pendingUnique = PENDING_RAW_DEVOTIONS.filter((p) => !pubCanon.has(p.canonical_name.trim().toLowerCase()));
  const pendingDup = PENDING_RAW_DEVOTIONS.length - pendingUnique.length;

  console.log('================================================================================');
  console.log('📊 AUDITORÍA FORENSE 1 POR 1 — LUMENPAX (SUPABASE FUENTE ÚNICA)');
  console.log('================================================================================');
  console.log(`Fuentes de datos activas en código: ${staticHits.length === 0 ? '1 (Exclusivamente Supabase)' : `ERROR (${staticHits.join(', ')})`}`);
  console.log(`Cobertura litúrgica en Supabase: ${366 - missingDays.length}/366 días (Registros publicados: ${catalog.length})`);
  console.log(`Día 11-14 (San Serapio Mártir único): ${serapioOk ? 'OK (1 registro)' : 'FALLO'}`);
  console.log(`Santos duplicados en el mismo día o en el año: ${dupPairs.length}`);
  console.log(`Registros sin los 15 idiomas completos: ${missingLangCount}`);
  console.log(`Campos vacíos (title/biography/patronage/prayer): ${emptyFieldCount}`);
  console.log(`Santos sin prefijo canónico (San/Santa/Beato/Nuestra Señora) en los 15 idiomas: ${missingPrefixList.length}`);
  console.log(`San Pío de Pietrelcina canónico en 15 idiomas: ${sanPioOk ? 'OK' : 'FALLO'}`);
  console.log(`Lote en cola de Curaduría (/admin): ${pendingUnique.length} registros limpios y únicos en definición, ${pendingInDb.length} en Supabase pending_review (duplicados vs publicados: ${pendingDup})`);
  console.log('================================================================================');

  if (dupPairs.length > 0) console.log('Duplicados:', dupPairs);
  if (missingPrefixList.length > 0) console.log('Sin prefijo:', missingPrefixList.slice(0, 20));
  if (missingDays.length > 0) console.log('Días vacíos:', missingDays);

  if (
    staticHits.length > 0 ||
    missingDays.length > 0 ||
    !serapioOk ||
    dupPairs.length > 0 ||
    missingLangCount > 0 ||
    emptyFieldCount > 0 ||
    missingPrefixList.length > 0 ||
    !sanPioOk ||
    pendingUnique.length !== 100
  ) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('❌ Error:', err);
  process.exit(1);
});
