#!/usr/bin/env node
/**
 * Pre-build Content & Translation Contracts Verifier
 *
 * Validates:
 *  a) All 16 locale JSON files under `locales/*.json` (valid JSON, exact key parity,
 *     no empty strings, no undefined/NaN, no Beta / 0.3.1-beta in values).
 *  b) All prayer collections across all 16 locales (15 living + Latin `la`):
 *     - CATECHISM_PRAYERS (12)
 *     - YOUTH_PASTORAL_PRAYERS (4)
 *     - EXTRA_YOUTH_PRAYERS (3)
 *     - CHILDREN_FAMILY_PRAYERS (4)
 *     - REFUGE_PSALMS (5 per locale)
 *     - DEVOCIONARIO_TEXTS (UI strings + morning/night prayers)
 *     - CATECHISM_CATEGORY_LABELS, PRAYERS, DIVINE_MERCY_PRAYERS
 *     - Resolver helpers (getCatechismPrayerData, getExtraPastoralPrayerData)
 *  c) Static mapping contracts in SantoralClient.tsx and DevocionarioClient.tsx
 *     (no `'translations' in prayer` in isPastoralPrayerItem, proper pastoral/catechism mapping).
 *
 * Runs directly on Node 20+ ESM using only Node built-ins and `typescript` from node_modules.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const require = createRequire(path.join(ROOT, 'package.json'));
const ts = require('typescript');

const EXPECTED_LOCALES = [
  'de', 'en', 'es', 'fr', 'hr', 'ht', 'id', 'it',
  'ko', 'la', 'ml', 'pl', 'pt', 'sw', 'tl', 'vi',
];

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function validateText(ctx, value, { minLen = 1, forbidEllipsis = true, forbidBeta = false } = {}) {
  if (typeof value !== 'string') {
    fail(`${ctx}: expected string, got ${value === null ? 'null' : typeof value}`);
    return false;
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    fail(`${ctx}: empty string`);
    return false;
  }
  if (/\bundefined\b/.test(trimmed) || /\bNaN\b/.test(trimmed)) {
    fail(`${ctx}: contains forbidden literal undefined/NaN -> ${JSON.stringify(trimmed.slice(0, 80))}`);
    return false;
  }
  if (forbidEllipsis && (trimmed.includes('...') || trimmed.includes('…'))) {
    fail(`${ctx}: contains truncation ellipsis -> ${JSON.stringify(trimmed.slice(0, 80))}`);
    return false;
  }
  if (forbidBeta && (/\bbeta\b/i.test(trimmed) || /0\.3\.1-beta/i.test(trimmed))) {
    fail(`${ctx}: contains forbidden Beta/0.3.1-beta marker -> ${JSON.stringify(trimmed.slice(0, 80))}`);
    return false;
  }
  if (trimmed.length < minLen) {
    fail(`${ctx}: length ${trimmed.length} < ${minLen} -> ${JSON.stringify(trimmed)}`);
    return false;
  }
  return true;
}

function loadTsModule(relPath, mocks = {}, cache = new Map()) {
  const fullPath = path.resolve(ROOT, relPath);
  if (cache.has(fullPath)) return cache.get(fullPath).exports;

  const src = fs.readFileSync(fullPath, 'utf8');
  const compiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: fullPath,
  });

  const mod = { exports: {} };
  cache.set(fullPath, mod);

  const customRequire = (id) => {
    if (Object.prototype.hasOwnProperty.call(mocks, id)) {
      return mocks[id];
    }
    let resolvedBase = null;
    if (id.startsWith('@/')) {
      resolvedBase = path.join(ROOT, 'src', id.slice(2));
    } else if (id.startsWith('./') || id.startsWith('../')) {
      resolvedBase = path.resolve(path.dirname(fullPath), id);
    }

    if (resolvedBase) {
      for (const candidate of [resolvedBase + '.ts', resolvedBase + '.tsx', path.join(resolvedBase, 'index.ts')]) {
        if (fs.existsSync(candidate)) {
          return loadTsModule(path.relative(ROOT, candidate), mocks, cache);
        }
      }
      if (fs.existsSync(resolvedBase)) {
        return require(resolvedBase);
      }
    }
    return require(id);
  };

  const fn = new Function('exports', 'require', 'module', '__filename', '__dirname', compiled.outputText);
  fn(mod.exports, customRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

function flattenObject(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      flattenObject(v, key, out);
    } else {
      out[key] = v;
    }
  }
  return out;
}

// ============================================================================
// A) VALIDATE locales/*.json (16 locales)
// ============================================================================
function verifyLocalesJson() {
  const localesDir = path.join(ROOT, 'locales');
  const files = fs.existsSync(localesDir)
    ? fs.readdirSync(localesDir).filter((f) => f.endsWith('.json')).sort()
    : [];

  const expectedFiles = EXPECTED_LOCALES.map((l) => `${l}.json`).sort();
  for (const ef of expectedFiles) {
    if (!files.includes(ef)) fail(`locales: missing file locales/${ef}`);
  }
  for (const f of files) {
    if (!expectedFiles.includes(f)) fail(`locales: unexpected extra file locales/${f}`);
  }

  const parsedMaps = {};
  for (const loc of EXPECTED_LOCALES) {
    const filePath = path.join(localesDir, `${loc}.json`);
    if (!fs.existsSync(filePath)) continue;
    let json;
    try {
      json = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      fail(`locales/${loc}.json: invalid JSON (${err.message})`);
      continue;
    }
    if (!json || typeof json !== 'object' || Array.isArray(json)) {
      fail(`locales/${loc}.json: root must be a JSON object`);
      continue;
    }
    const flat = flattenObject(json);
    parsedMaps[loc] = flat;

    for (const [key, val] of Object.entries(flat)) {
      validateText(`locales/${loc}.json[${key}]`, val, {
        minLen: 1,
        forbidEllipsis: false,
        forbidBeta: true,
      });
    }
  }

  const referenceLocale = parsedMaps.es ? 'es' : Object.keys(parsedMaps)[0];
  const refKeys = referenceLocale ? Object.keys(parsedMaps[referenceLocale]).sort() : [];
  for (const loc of EXPECTED_LOCALES) {
    if (!parsedMaps[loc]) continue;
    const keys = Object.keys(parsedMaps[loc]).sort();
    const missing = refKeys.filter((k) => !Object.prototype.hasOwnProperty.call(parsedMaps[loc], k));
    const extra = keys.filter((k) => !Object.prototype.hasOwnProperty.call(parsedMaps[referenceLocale], k));
    if (missing.length > 0) {
      fail(`locales/${loc}.json: missing ${missing.length} keys vs ${referenceLocale}.json (${missing.slice(0, 5).join(', ')})`);
    }
    if (extra.length > 0) {
      fail(`locales/${loc}.json: has ${extra.length} extra keys vs ${referenceLocale}.json (${extra.slice(0, 5).join(', ')})`);
    }
  }

  return {
    localeCount: Object.keys(parsedMaps).length,
    keysPerLocale: refKeys.length,
  };
}

// ============================================================================
// B) VALIDATE PRAYER COLLECTIONS IN 16 LOCALES
// ============================================================================
function verifyPrayerList(name, list, expectedCount) {
  if (!Array.isArray(list)) {
    fail(`${name}: expected array`);
    return { items: 0, entries: 0 };
  }
  if (list.length !== expectedCount) {
    fail(`${name}: expected ${expectedCount} items, got ${list.length}`);
  }
  let entries = 0;
  for (const item of list) {
    if (!item || typeof item.id !== 'string' || !item.id.trim()) {
      fail(`${name}: item missing valid id`);
      continue;
    }
    for (const loc of EXPECTED_LOCALES) {
      const tr = item.translations?.[loc];
      if (!tr) {
        fail(`${name}[${item.id}][${loc}]: missing translation`);
        continue;
      }
      const okTitle = validateText(`${name}[${item.id}][${loc}].title`, tr.title, { minLen: 1 });
      const okBody = validateText(`${name}[${item.id}][${loc}].content`, tr.content, { minLen: 25 });
      if (okTitle && okBody) entries++;
    }
  }
  return { items: list.length, entries };
}

function verifyDevocionarioTexts(devMod) {
  const texts = devMod.DEVOCIONARIO_TEXTS;
  if (!texts || typeof texts !== 'object') {
    fail('DEVOCIONARIO_TEXTS: missing export');
    return { locales: 0, uiKeys: 0, prayersVerified: 0 };
  }

  const refFlat = texts.es ? flattenObject(texts.es) : {};
  const refKeys = Object.keys(refFlat).sort();
  let verifiedLocales = 0;
  let prayersVerified = 0;

  for (const loc of EXPECTED_LOCALES) {
    const entry = texts[loc];
    if (!entry) {
      fail(`DEVOCIONARIO_TEXTS[${loc}]: missing locale`);
      continue;
    }
    verifiedLocales++;

    const flat = flattenObject(entry);
    for (const k of refKeys) {
      if (!Object.prototype.hasOwnProperty.call(flat, k)) {
        fail(`DEVOCIONARIO_TEXTS[${loc}]: missing key ${k}`);
      } else {
        validateText(`DEVOCIONARIO_TEXTS[${loc}].${k}`, flat[k], { minLen: 1 });
      }
    }

    for (const key of ['morning_offering', 'guardian_angel']) {
      const p = entry.morningPrayers?.[key];
      if (!p) {
        fail(`DEVOCIONARIO_TEXTS[${loc}].morningPrayers.${key}: missing`);
      } else {
        const tOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].morningPrayers.${key}.title`, p.title, { minLen: 1 });
        const cOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].morningPrayers.${key}.content`, p.content, { minLen: 25 });
        if (tOk && cOk) prayersVerified++;
      }
    }

    const ps = entry.morningPrayers?.patron_saint;
    if (!ps) {
      fail(`DEVOCIONARIO_TEXTS[${loc}].morningPrayers.patron_saint: missing`);
    } else {
      const tOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].morningPrayers.patron_saint.titleTemplate`, ps.titleTemplate, { minLen: 1 });
      const cOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].morningPrayers.patron_saint.defaultContent`, ps.defaultContent, { minLen: 25 });
      if (tOk && cOk) prayersVerified++;
    }

    for (const key of ['examination_conscience', 'night_rest', 'psalm_91']) {
      const p = entry.nightPrayers?.[key];
      if (!p) {
        fail(`DEVOCIONARIO_TEXTS[${loc}].nightPrayers.${key}: missing`);
      } else {
        const tOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].nightPrayers.${key}.title`, p.title, { minLen: 1 });
        const cOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].nightPrayers.${key}.content`, p.content, { minLen: 25 });
        if (tOk && cOk) prayersVerified++;
      }
    }

    const md = entry.nightPrayers?.marian_devotion;
    if (!md) {
      fail(`DEVOCIONARIO_TEXTS[${loc}].nightPrayers.marian_devotion: missing`);
    } else {
      const tOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].nightPrayers.marian_devotion.titleTemplate`, md.titleTemplate, { minLen: 1 });
      const cOk = validateText(`DEVOCIONARIO_TEXTS[${loc}].nightPrayers.marian_devotion.defaultContent`, md.defaultContent, { minLen: 25 });
      if (tOk && cOk) prayersVerified++;
    }
  }

  return { locales: verifiedLocales, uiKeys: refKeys.length, prayersVerified };
}

function verifyRefugePsalms(prayersMod) {
  const psalmsByLocale = prayersMod.REFUGE_PSALMS;
  if (!psalmsByLocale || typeof psalmsByLocale !== 'object') {
    fail('REFUGE_PSALMS: missing export');
    return { locales: 0, entries: 0 };
  }

  let locales = 0;
  let entries = 0;
  for (const loc of EXPECTED_LOCALES) {
    const list = psalmsByLocale[loc];
    if (!Array.isArray(list)) {
      fail(`REFUGE_PSALMS[${loc}]: missing or not array`);
      continue;
    }
    locales++;
    if (list.length !== 5) {
      fail(`REFUGE_PSALMS[${loc}]: expected 5 psalms, got ${list.length}`);
    }
    for (const psalm of list) {
      const okTitle = validateText(`REFUGE_PSALMS[${loc}][${psalm.id}].title`, psalm.title, { minLen: 1 });
      validateText(`REFUGE_PSALMS[${loc}][${psalm.id}].subtitle`, psalm.subtitle, { minLen: 1 });
      validateText(`REFUGE_PSALMS[${loc}][${psalm.id}].latinTitle`, psalm.latinTitle, { minLen: 1 });
      validateText(`REFUGE_PSALMS[${loc}][${psalm.id}].antiphon`, psalm.antiphon, { minLen: 10 });
      if (!Array.isArray(psalm.verses) || psalm.verses.length === 0) {
        fail(`REFUGE_PSALMS[${loc}][${psalm.id}].verses: missing or empty`);
        continue;
      }
      psalm.verses.forEach((v, idx) => {
        if (typeof v?.num !== 'number' || !Number.isFinite(v.num)) {
          fail(`REFUGE_PSALMS[${loc}][${psalm.id}].verses[${idx}].num: invalid`);
        }
        validateText(`REFUGE_PSALMS[${loc}][${psalm.id}].verses[${idx}].text`, v?.text, { minLen: 5 });
      });
      const fullBody = psalm.verses.map((v) => v.text).join(' ');
      const okBody = validateText(`REFUGE_PSALMS[${loc}][${psalm.id}].body`, fullBody, { minLen: 25 });
      if (okTitle && okBody) entries++;
    }
  }
  return { locales, entries };
}

function verifyRosaryAndDivineMercy(prayersMod, catMod) {
  let categoryLocales = 0;
  for (const loc of EXPECTED_LOCALES) {
    const labels = catMod.CATECHISM_CATEGORY_LABELS?.[loc];
    if (!labels) {
      fail(`CATECHISM_CATEGORY_LABELS[${loc}]: missing`);
    } else {
      categoryLocales++;
      for (const [k, v] of Object.entries(labels)) {
        validateText(`CATECHISM_CATEGORY_LABELS[${loc}].${k}`, v, { minLen: 1 });
      }
    }
  }

  let prayersLocales = 0;
  const prayerRefKeys = Object.keys(prayersMod.PRAYERS?.es || {});
  for (const loc of EXPECTED_LOCALES) {
    const p = prayersMod.PRAYERS?.[loc];
    if (!p) {
      fail(`PRAYERS[${loc}]: missing`);
      continue;
    }
    prayersLocales++;
    for (const k of prayerRefKeys) {
      if (p[k] === undefined) {
        fail(`PRAYERS[${loc}].${k}: missing`);
        continue;
      }
      if (k === 'mysteries') {
        for (const m of ['joyful', 'sorrowful', 'glorious', 'luminous']) {
          const arr = p.mysteries?.[m];
          if (!Array.isArray(arr) || arr.length !== 5) {
            fail(`PRAYERS[${loc}].mysteries.${m}: expected 5 items`);
          } else {
            arr.forEach((item, idx) => {
              validateText(`PRAYERS[${loc}].mysteries.${m}[${idx}].title`, item?.title, { minLen: 1 });
              validateText(`PRAYERS[${loc}].mysteries.${m}[${idx}].fruit`, item?.fruit, { minLen: 1 });
            });
          }
        }
      } else {
        const minLen = (k === 'title' || k === 'popeIntentionsTitle' || k === 'signOfCross') ? 1 : 25;
        validateText(`PRAYERS[${loc}].${k}`, p[k], { minLen });
      }
    }
  }

  let mercyLocales = 0;
  const dmRefKeys = Object.keys(prayersMod.DIVINE_MERCY_PRAYERS?.es || {});
  for (const loc of EXPECTED_LOCALES) {
    const dm = prayersMod.DIVINE_MERCY_PRAYERS?.[loc];
    if (!dm) {
      fail(`DIVINE_MERCY_PRAYERS[${loc}]: missing`);
      continue;
    }
    mercyLocales++;
    for (const k of dmRefKeys) {
      if (dm[k] === undefined) {
        fail(`DIVINE_MERCY_PRAYERS[${loc}].${k}: missing`);
        continue;
      }
      if (k === 'decades') {
        if (!Array.isArray(dm.decades) || dm.decades.length !== 5) {
          fail(`DIVINE_MERCY_PRAYERS[${loc}].decades: expected 5 items`);
        } else {
          dm.decades.forEach((d, idx) => validateText(`DIVINE_MERCY_PRAYERS[${loc}].decades[${idx}]`, d, { minLen: 5 }));
        }
      } else {
        const minLen = ['title', 'jesusITrustInYou', 'signOfCross'].includes(k) ? 1 : 25;
        validateText(`DIVINE_MERCY_PRAYERS[${loc}].${k}`, dm[k], { minLen });
      }
    }
  }

  return { categoryLocales, prayersLocales, mercyLocales };
}

function verifyResolverFunctions(catMod, devMod) {
  for (const p of [...catMod.CATECHISM_PRAYERS, ...catMod.YOUTH_PASTORAL_PRAYERS]) {
    for (const loc of EXPECTED_LOCALES) {
      const data = catMod.getCatechismPrayerData(p.id, loc, false);
      if (!data) fail(`getCatechismPrayerData(${p.id}, ${loc}): returned empty`);
      else {
        validateText(`getCatechismPrayerData(${p.id}, ${loc}).title`, data.title, { minLen: 1 });
        validateText(`getCatechismPrayerData(${p.id}, ${loc}).content`, data.content, { minLen: 25 });
      }
    }
    const latin = catMod.getCatechismPrayerData(p.id, 'es', true);
    if (!latin || latin.title !== p.translations.la.title) {
      fail(`getCatechismPrayerData(${p.id}, 'es', true): failed to resolve Latin translation`);
    }
  }

  for (const p of [...devMod.EXTRA_YOUTH_PRAYERS, ...devMod.CHILDREN_FAMILY_PRAYERS]) {
    for (const loc of EXPECTED_LOCALES) {
      const data = devMod.getExtraPastoralPrayerData(p.id, loc, false);
      if (!data) fail(`getExtraPastoralPrayerData(${p.id}, ${loc}): returned empty`);
      else {
        validateText(`getExtraPastoralPrayerData(${p.id}, ${loc}).title`, data.title, { minLen: 1 });
        validateText(`getExtraPastoralPrayerData(${p.id}, ${loc}).content`, data.content, { minLen: 25 });
      }
    }
    const latin = devMod.getExtraPastoralPrayerData(p.id, 'es', true);
    if (!latin || latin.title !== p.translations.la.title) {
      fail(`getExtraPastoralPrayerData(${p.id}, 'es', true): failed to resolve Latin translation`);
    }
  }
}

// ============================================================================
// C) STATIC MAPPING CHECKS: SantoralClient.tsx & DevocionarioClient.tsx
// ============================================================================
function verifyStaticClientMappings() {
  const santoralPath = path.join(ROOT, 'src/app/[locale]/santoral/SantoralClient.tsx');
  const devocionarioPath = path.join(ROOT, 'src/app/[locale]/devocionario/DevocionarioClient.tsx');

  if (!fs.existsSync(santoralPath)) {
    fail('SantoralClient.tsx: file not found');
  } else {
    const src = fs.readFileSync(santoralPath, 'utf8');
    if (/'translations'\s+in\s+prayer/.test(src)) {
      fail("SantoralClient.tsx: forbidden `'translations' in prayer` check found");
    }
    const fnMatch = src.match(/function\s+isPastoralPrayerItem\s*\([^)]*\)[^{]*\{([\s\S]*?)\n\}/);
    if (!fnMatch) {
      fail('SantoralClient.tsx: isPastoralPrayerItem function not found');
    } else {
      const body = fnMatch[1];
      if (/'translations'\s+in/.test(body)) {
        fail("SantoralClient.tsx: isPastoralPrayerItem must not use `'translations' in`");
      }
      if (!/'module'\s+in\s+prayer/.test(body) || !body.includes("'youth'") || !body.includes("'children_family'")) {
        fail("SantoralClient.tsx: isPastoralPrayerItem must check `'module' in prayer` for `'youth'` and `'children_family'`");
      }
    }
    if (!src.includes('getExtraPastoralPrayerData') || !src.includes('getCatechismPrayerData')) {
      fail('SantoralClient.tsx: must use both getExtraPastoralPrayerData and getCatechismPrayerData');
    }
    for (const sym of ['CATECHISM_PRAYERS', 'YOUTH_PASTORAL_PRAYERS', 'EXTRA_YOUTH_PRAYERS', 'CHILDREN_FAMILY_PRAYERS', 'DEVOCIONARIO_TEXTS']) {
      if (!src.includes(sym)) fail(`SantoralClient.tsx: missing expected import/reference ${sym}`);
    }
  }

  if (!fs.existsSync(devocionarioPath)) {
    fail('DevocionarioClient.tsx: file not found');
  } else {
    const src = fs.readFileSync(devocionarioPath, 'utf8');
    if (/'translations'\s+in\s+/.test(src)) {
      fail("DevocionarioClient.tsx: forbidden `'translations' in` check found");
    }
    const fnMatch = src.match(/function\s+resolveRoutinePrayerData\s*\([^)]*\)[^{]*\{([\s\S]*?)\n\}/);
    if (!fnMatch) {
      fail('DevocionarioClient.tsx: resolveRoutinePrayerData function not found');
    } else {
      const body = fnMatch[1];
      if (!body.includes('getCatechismPrayerData') || !body.includes('getExtraPastoralPrayerData')) {
        fail('DevocionarioClient.tsx: resolveRoutinePrayerData must delegate to getCatechismPrayerData and getExtraPastoralPrayerData');
      }
    }
    for (const sym of ['CATECHISM_PRAYERS', 'YOUTH_PASTORAL_PRAYERS', 'EXTRA_YOUTH_PRAYERS', 'CHILDREN_FAMILY_PRAYERS', 'DEVOCIONARIO_TEXTS', 'REFUGE_PSALMS']) {
      if (!src.includes(sym)) fail(`DevocionarioClient.tsx: missing expected import/reference ${sym}`);
    }
  }
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================
const localeStats = verifyLocalesJson();

const catMod = loadTsModule('src/lib/catechismPrayers.ts');
const devMod = loadTsModule('src/lib/devocionario.ts', {
  '@/lib/safeStorage': { safeGetItem: () => null, safeSetItem: () => {} },
  './safeStorage': { safeGetItem: () => null, safeSetItem: () => {} },
});
const prayersMod = loadTsModule('src/app/[locale]/rezo/prayers.ts');

const catStats = verifyPrayerList('CATECHISM_PRAYERS', catMod.CATECHISM_PRAYERS, 12);
const youthStats = verifyPrayerList('YOUTH_PASTORAL_PRAYERS', catMod.YOUTH_PASTORAL_PRAYERS, 4);
const extraYouthStats = verifyPrayerList('EXTRA_YOUTH_PRAYERS', devMod.EXTRA_YOUTH_PRAYERS, 3);
const childrenStats = verifyPrayerList('CHILDREN_FAMILY_PRAYERS', devMod.CHILDREN_FAMILY_PRAYERS, 4);
const devStats = verifyDevocionarioTexts(devMod);
const psalmStats = verifyRefugePsalms(prayersMod);
const rosaryStats = verifyRosaryAndDivineMercy(prayersMod, catMod);
verifyResolverFunctions(catMod, devMod);
verifyStaticClientMappings();

console.log('=== LumenPax Content & Translation Contracts Summary ===');
console.log(`Locales JSON           : ${localeStats.localeCount}/16 locales, ${localeStats.keysPerLocale} keys/locale`);
console.log(`CATECHISM_PRAYERS      : ${catStats.items}/12 prayers, ${catStats.entries}/${12 * 16} locale entries verified`);
console.log(`YOUTH_PASTORAL_PRAYERS : ${youthStats.items}/4 prayers, ${youthStats.entries}/${4 * 16} locale entries verified`);
console.log(`EXTRA_YOUTH_PRAYERS    : ${extraYouthStats.items}/3 prayers, ${extraYouthStats.entries}/${3 * 16} locale entries verified`);
console.log(`CHILDREN_FAMILY_PRAYERS: ${childrenStats.items}/4 prayers, ${childrenStats.entries}/${4 * 16} locale entries verified`);
console.log(`REFUGE_PSALMS          : ${psalmStats.locales}/16 locales, ${psalmStats.entries}/${5 * 16} psalm entries verified`);
console.log(`DEVOCIONARIO_TEXTS     : ${devStats.locales}/16 locales, ${devStats.uiKeys} UI keys, ${devStats.prayersVerified}/${7 * 16} routine prayer entries verified`);
console.log(`ROSARY & MERCY         : ${rosaryStats.prayersLocales}/16 PRAYERS, ${rosaryStats.mercyLocales}/16 DIVINE_MERCY_PRAYERS, ${rosaryStats.categoryLocales}/16 CATECHISM_CATEGORY_LABELS`);
console.log(`STATIC CLIENT MAPPINGS : SantoralClient.tsx & DevocionarioClient.tsx checked`);

if (errors.length > 0) {
  console.error(`\n[FAILED] ${errors.length} contract violation(s) detected:`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('\n[PASS] All 16-language content and static mapping contracts passed 100%.');
process.exit(0);
