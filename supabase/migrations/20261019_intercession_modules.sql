-- ============================================================
-- LumenPax · Módulo [3.0] Intercesión & Causas Globales
-- ============================================================

ALTER TABLE IF EXISTS public.intentions 
  ADD COLUMN IF NOT EXISTS is_global_cause BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS translations_json JSONB DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_intentions_global_cause 
  ON public.intentions (is_global_cause, is_public, prayers_count DESC);

CREATE INDEX IF NOT EXISTS idx_intentions_private_circles 
  ON public.intentions (is_public, is_global_cause, id);
