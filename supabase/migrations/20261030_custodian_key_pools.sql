-- ============================================================
-- LumenPax · Modelo de Custodios: 5 Llaves Familiares Fijas + 10 Llaves de 45 días
--            y reciclaje por inactividad (21 días) en llaves pastorales
-- ============================================================

-- 1. Bolsa a la que pertenece cada llave compartida
--    family_fixed    -> 5 llaves del núcleo familiar (sin caducidad mientras el Custodio mantenga su compromiso)
--    provisional_45d -> 10 llaves reutilizables de amigos (beneficios totales durante 45 días)
--    pastoral        -> llaves del Ministerio Pastoral (50), recuperables tras 21 días sin uso
ALTER TABLE shared_custodian_keys
  ADD COLUMN IF NOT EXISTS key_pool TEXT NOT NULL DEFAULT 'family_fixed',
  ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS is_expired_or_reclaimed BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS reclaimed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reclaim_reason TEXT;

ALTER TABLE shared_custodian_keys DROP CONSTRAINT IF EXISTS shared_custodian_keys_key_pool_check;
ALTER TABLE shared_custodian_keys ADD CONSTRAINT shared_custodian_keys_key_pool_check
  CHECK (key_pool IN ('family_fixed', 'provisional_45d', 'pastoral'));

CREATE INDEX IF NOT EXISTS idx_shared_keys_creator_active
  ON shared_custodian_keys (creator_token, is_expired_or_reclaimed);
CREATE INDEX IF NOT EXISTS idx_shared_keys_redeemed_by
  ON shared_custodian_keys (redeemed_by_token);

-- 2. Aviso pastoral: cantidad de llaves recuperadas por inactividad pendientes de mostrar al sacerdote
ALTER TABLE custodians
  ADD COLUMN IF NOT EXISTS reclaimed_keys_notice INTEGER NOT NULL DEFAULT 0;
