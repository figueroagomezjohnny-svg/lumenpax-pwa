-- ============================================================
-- LumenPax · Purga de terminología: 'pastoral' -> 'parish'
-- Actualización de rol sacerdotal y llaves parroquiales (PARROQ-)
-- ============================================================

-- 1. Actualizar check constraint en custody_keys para admitir 'parish' y mantener retrocompatibilidad con 'pastoral'
ALTER TABLE IF EXISTS public.custody_keys DROP CONSTRAINT IF EXISTS custody_keys_kind_check;
ALTER TABLE IF EXISTS public.custody_keys ADD CONSTRAINT custody_keys_kind_check 
  CHECK (kind IN ('custodio', 'parish', 'pastoral', 'invitacion'));

-- 2. Migrar registros de llaves históricas
UPDATE public.custody_keys
SET kind = 'parish'
WHERE kind = 'pastoral';

-- 3. Migrar registros en tabla custodians
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_schema = 'public' AND table_name = 'custodians'
  ) THEN
    UPDATE public.custodians
    SET role = 'parish'
    WHERE role = 'pastoral';
  END IF;
END $$;
