import fs from 'fs';
import path from 'path';
import {
  formatSaintTitle,
  formatSaintBiography,
  formatSaintPatronage,
  formatSaintPrayer,
  formatFeastDate
} from '../src/lib/saints';

const LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl', 'ko', 'vi', 'ml', 'id', 'sw', 'hr', 'ht'];

interface RawDevotion {
  id: string;
  feast_date: string;
  canonical_name: string;
  category: string;
  image_url: string;
  titles?: Record<string, string>;
  es_title?: string;
  es_bio?: string;
  es_patronage?: string;
  es_prayer?: string;
}

function escapeSql(str: string | null | undefined): string {
  if (!str) return "''";
  return "'" + str.replace(/'/g, "''") + "'";
}

async function run() {
  console.log('--- Construyendo Catálogo Canónico y Migración SQL 366 Días ---');

  const rawData: RawDevotion[] = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'completeCanonical500.json'), 'utf8')
  );

  console.log(`Leídos ${rawData.length} registros canónicos.`);

  // 1. Construir estructura para canonicalSaints366.ts
  // Para cada santo, precalcular títulos para los 15 idiomas para máxima velocidad y fidelidad
  const processedSaints = rawData.map(item => {
    const titles: Record<string, string> = {};
    for (const loc of LOCALES) {
      const explicit = item.titles?.[loc];
      const baseForFormatting = explicit || item.titles?.['es'] || item.es_title || item.canonical_name;
      titles[loc] = explicit || formatSaintTitle(baseForFormatting, loc);
    }

    return {
      id: item.id,
      canonical_name: item.canonical_name,
      feast_date: item.feast_date,
      category: item.category,
      image_url: item.image_url || (item.category === 'mariana' ? '/images/marian_default.jpg' : '/images/saint_default.jpg'),
      titles,
      es_bio: item.es_bio || null,
      es_patronage: item.es_patronage || null,
      es_prayer: item.es_prayer || null
    };
  });

  // 2. Generar src/lib/canonicalSaints366.ts
  const tsContent = `// Catálogo Litúrgico Canónico Perpetuo - Cobertura Total 366 Días (Offline-First)
// Datos puros de las 557 devociones canónicas universales sin dependencias circulares

export interface CanonicalSaintDef {
  id: string
  canonical_name: string
  feast_date: string // 'MM-DD'
  category: 'mariana' | 'apostol' | 'martir' | 'doctor' | 'contemporaneo' | string
  image_url: string | null
  titles: Record<string, string>
  es_bio: string | null
  es_patronage: string | null
  es_prayer: string | null
}

export const CANONICAL_SAINTS_366: CanonicalSaintDef[] = ${JSON.stringify(processedSaints, null, 2)};
`;

  fs.writeFileSync(path.join(__dirname, '../src/lib/canonicalSaints366.ts'), tsContent, 'utf8');
  console.log('✅ Archivo src/lib/canonicalSaints366.ts escrito con éxito (sin dependencias circulares).');

  // 3. Generar migración SQL idempotente supabase/migrations/20261109_complete_366_santoral_offline.sql
  console.log('Construyendo migración SQL para Supabase...');
  let sql = `-- ==============================================================================
-- LUMENPAX: CATÁLOGO CANÓNICO COMPLETO DE LOS 366 DÍAS DEL AÑO (557 DEVOCIONES)
-- Cobertura 100% de los 366 días (incluyendo 02-29) con 1-2 santos principales y advocaciones marianas.
-- Idempotente: Actualiza sin sobreescribir imágenes ya curadas (COALESCE).
-- ==============================================================================

-- 1. Asegurar tablas e índices
CREATE TABLE IF NOT EXISTS saints_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_name TEXT NOT NULL UNIQUE,
  feast_date VARCHAR(5) NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saints_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  saint_id UUID REFERENCES saints_catalog(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL,
  title TEXT NOT NULL,
  biography TEXT,
  patronage TEXT,
  prayer TEXT,
  UNIQUE(saint_id, language_code)
);

CREATE INDEX IF NOT EXISTS idx_saints_catalog_feast ON saints_catalog(feast_date);
CREATE INDEX IF NOT EXISTS idx_saints_catalog_category ON saints_catalog(category);
CREATE INDEX IF NOT EXISTS idx_saints_translations_lang ON saints_translations(language_code);
CREATE INDEX IF NOT EXISTS idx_saints_translations_composite ON saints_translations(saint_id, language_code);

-- 2. Inserción / Actualización por bloques PL/pgSQL
DO $$
DECLARE
  v_saint_id UUID;
BEGIN
`;

  let count = 0;
  for (const s of processedSaints) {
    count++;
    const canonEsc = escapeSql(s.canonical_name);
    const feastEsc = escapeSql(s.feast_date);
    const catEsc = escapeSql(s.category);
    const imgEsc = escapeSql(s.image_url);

    sql += `
  -- [${count}/557] ${s.canonical_name} (${s.feast_date})
  INSERT INTO saints_catalog (canonical_name, feast_date, category, image_url)
  VALUES (${canonEsc}, ${feastEsc}, ${catEsc}, ${imgEsc})
  ON CONFLICT (canonical_name) DO UPDATE SET
    feast_date = EXCLUDED.feast_date,
    category = EXCLUDED.category,
    image_url = COALESCE(saints_catalog.image_url, EXCLUDED.image_url)
  RETURNING id INTO v_saint_id;

  IF v_saint_id IS NULL THEN
    SELECT id INTO v_saint_id FROM saints_catalog WHERE canonical_name = ${canonEsc};
  END IF;
`;

    for (const loc of LOCALES) {
      const title = s.titles[loc] || s.titles['es'] || s.canonical_name;
      const bio = formatSaintBiography(s.id, title, s.es_bio, loc);
      const pat = formatSaintPatronage(s.id, title, s.es_patronage, loc);
      const pray = formatSaintPrayer(s.id, title, s.es_prayer, loc);

      const titleEsc = escapeSql(title);
      const bioEsc = escapeSql(bio);
      const patEsc = escapeSql(pat);
      const prayEsc = escapeSql(pray);

      sql += `  INSERT INTO saints_translations (saint_id, language_code, title, biography, patronage, prayer)
  VALUES (v_saint_id, '${loc}', ${titleEsc}, ${bioEsc}, ${patEsc}, ${prayEsc})
  ON CONFLICT (saint_id, language_code) DO UPDATE SET
    title = EXCLUDED.title,
    biography = COALESCE(EXCLUDED.biography, saints_translations.biography),
    patronage = COALESCE(EXCLUDED.patronage, saints_translations.patronage),
    prayer = COALESCE(EXCLUDED.prayer, saints_translations.prayer);
`;
    }
  }

  sql += `
END $$;
`;

  const migrationPath = path.join(__dirname, '../supabase/migrations/20261109_complete_366_santoral_offline.sql');
  fs.writeFileSync(migrationPath, sql, 'utf8');
  console.log(`✅ Migración escrita en ${migrationPath} (${(fs.statSync(migrationPath).size / 1024 / 1024).toFixed(2)} MB).`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
