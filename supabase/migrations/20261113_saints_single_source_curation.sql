-- ==============================================================================
-- LUMENPAX: FUENTE ÚNICA DE VERDAD DEL SANTORAL (20261113)
-- Columnas de control editorial en saints_catalog. Supabase es la única fuente
-- de datos del Santoral y del Altar:
--   * PWA pública  -> is_published = true  AND curation_status = 'published'
--   * /admin cola  -> is_published = false AND curation_status = 'pending_review'
-- Idempotente: puede ejecutarse varias veces sin efectos secundarios.
-- ==============================================================================

ALTER TABLE IF EXISTS public.saints_catalog
  ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS curation_status TEXT NOT NULL DEFAULT 'published';

UPDATE public.saints_catalog
SET is_published = true, curation_status = 'published'
WHERE is_published IS NULL OR curation_status IS NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'saints_catalog_curation_status_check'
  ) THEN
    ALTER TABLE public.saints_catalog
      ADD CONSTRAINT saints_catalog_curation_status_check
      CHECK (curation_status IN ('published', 'pending_review', 'needs_correction'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_saints_catalog_published
  ON public.saints_catalog (is_published, curation_status);

-- Un mismo nombre canónico no puede existir dos veces (cero duplicados)
CREATE UNIQUE INDEX IF NOT EXISTS uq_saints_catalog_canonical_name
  ON public.saints_catalog (lower(canonical_name));

-- Una sola fila por santo e idioma
CREATE UNIQUE INDEX IF NOT EXISTS uq_saints_translations_saint_lang
  ON public.saints_translations (saint_id, language_code);

-- Tras ejecutar esta migración:
--   node scripts/seed-pending-curation-100.mjs   (inyecta los 100 pendientes en Supabase)
