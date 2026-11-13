#!/usr/bin/env node
/**
 * LumenPax — Seed de los 100 registros pendientes en cola de Curaduría (/admin)
 * Requiere haber ejecutado supabase/migrations/20261113_saints_single_source_curation.sql.
 * Inserta exclusivamente devociones que no existan ya publicadas en saints_catalog.
 */
import { sb, fetchAll, LANGS } from './_db.mjs';
import { PENDING_RAW_DEVOTIONS } from '../src/lib/pendingCurationSaints.ts';
import { formatSaintBiography, formatSaintPatronage, formatSaintPrayer, formatSaintTitle } from '../src/lib/saints.ts';

async function main() {
  const existing = await fetchAll('saints_catalog', 'id, canonical_name');
  const existingSet = new Set(existing.map((e) => e.canonical_name.trim().toLowerCase()));

  let inserted = 0;
  for (const p of PENDING_RAW_DEVOTIONS) {
    if (existingSet.has(p.canonical_name.trim().toLowerCase())) {
      continue;
    }

    const { data: ins, error: insErr } = await sb
      .from('saints_catalog')
      .insert({
        canonical_name: p.canonical_name,
        feast_date: p.feast_date,
        category: p.category,
        image_url: p.image_url,
        is_published: false,
        curation_status: 'pending_review',
      })
      .select('id')
      .single();

    if (insErr) {
      if (insErr.code === '42703' || (insErr.message || '').includes('is_published')) {
        console.error('❌ Faltan columnas is_published/curation_status. Ejecuta supabase/migrations/20261113_saints_single_source_curation.sql en Supabase primero.');
        process.exit(1);
      }
      throw insErr;
    }

    const trRows = LANGS.map((lang) => {
      const title = p.titles[lang] || formatSaintTitle(p.canonical_name, lang);
      return {
        saint_id: ins.id,
        language_code: lang,
        title,
        biography: lang === 'es' ? p.bio_base : formatSaintBiography(ins.id, title, null, lang),
        patronage: lang === 'es' ? p.patronage_base : formatSaintPatronage(ins.id, title, null, lang),
        prayer: lang === 'es' ? p.prayer_base : formatSaintPrayer(ins.id, title, null, lang),
      };
    });

    const { error: trErr } = await sb
      .from('saints_translations')
      .upsert(trRows, { onConflict: 'saint_id,language_code' });
    if (trErr) throw trErr;

    inserted++;
  }

  console.log(`✅ Lote en cola de Curaduría (/admin): ${inserted} registros insertados como pending_review (is_published = false).`);
}

main().catch((err) => {
  console.error('❌ Error:', err);
  process.exit(1);
});
