-- ============================================================
-- LumenPax · Llaves de Custodia, Pastorales e Invitaciones
-- ============================================================
-- kind:
--   'custodio'   -> llave LUMEN-  (max_keys = 5)
--   'pastoral'   -> llave PASTOR- emitida por el admin (max_keys = 50)
--   'invitacion' -> llave LP-     generada por un custodio/pastoral (max_keys = 0)

create table if not exists public.custody_keys (
  key            text primary key,
  kind           text not null check (kind in ('custodio', 'pastoral', 'invitacion')),
  parent_key     text references public.custody_keys(key) on delete set null,
  max_keys       integer not null default 0,
  redeemed_keys  integer not null default 0,
  redeemed       boolean not null default false,
  redeemed_by    text,
  redeemed_at    timestamptz,
  created_at     timestamptz not null default now()
);

create index if not exists custody_keys_parent_idx on public.custody_keys (parent_key);

-- Toda la escritura se hace desde el servidor con service_role.
alter table public.custody_keys enable row level security;

-- Emitir una llave pastoral manualmente (ejemplo):
-- insert into public.custody_keys (key, kind, max_keys) values ('PASTOR-SANJOSE-0001', 'pastoral', 50);
