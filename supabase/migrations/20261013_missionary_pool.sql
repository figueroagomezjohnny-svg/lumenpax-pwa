-- Migración: Mecenazgo Misionero / Fondo Fraterno
-- Agrega soporte para el pozo fraterno de llaves misioneras en shared_custodian_keys

ALTER TABLE shared_custodian_keys
  ADD COLUMN IF NOT EXISTS is_missionary_pool BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS claimed_by_country TEXT;

CREATE INDEX IF NOT EXISTS idx_shared_keys_missionary 
  ON shared_custodian_keys (is_missionary_pool, is_redeemed);
