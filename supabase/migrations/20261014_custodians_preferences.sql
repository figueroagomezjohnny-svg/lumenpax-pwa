-- ============================================================
-- Sincronización silenciosa de preferencias y respaldo anónimo
-- ============================================================

ALTER TABLE IF EXISTS public.custodians 
ADD COLUMN IF NOT EXISTS preferences_json jsonb DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_custodians_user_token ON public.custodians(user_token);
CREATE INDEX IF NOT EXISTS idx_custodians_restoration_key ON public.custodians(restoration_key);

CREATE INDEX IF NOT EXISTS idx_shared_custodian_keys_creator_token ON public.shared_custodian_keys(creator_token);
CREATE INDEX IF NOT EXISTS idx_shared_custodian_keys_key_code ON public.shared_custodian_keys(key_code);
