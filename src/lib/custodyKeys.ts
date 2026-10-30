// Uso exclusivo en servidor (route handlers de /api/keys). Nunca importar desde componentes cliente.
import { supabaseAdmin } from '@/lib/supabase/server';

export type KeyPool = 'family_fixed' | 'provisional_45d' | 'pastoral';
export type ReclaimReason = 'expired_45d' | 'inactive_21d' | 'converted_to_custodian';

export type CustodyKind = 'custodio' | 'parish' | 'pastoral' | 'invitacion' | 'free';

export interface CustodianRow {
  id: string;
  user_token: string | null;
  restoration_key: string;
  is_active: boolean;
  valid_until: string | null;
  created_at: string;
  role: string;
  max_keys: number;
  redeemed_keys: number;
  reclaimed_keys_notice?: number | null;
  preferences_json?: Record<string, unknown> | null;
}

export interface SharedKeyRow {
  id: string;
  creator_token: string | null;
  key_code: string;
  role_granted: string;
  is_redeemed: boolean;
  redeemed_by_token: string | null;
  created_at: string;
  redeemed_at: string | null;
  key_pool?: KeyPool | null;
  expires_at?: string | null;
  last_active_at?: string | null;
  is_expired_or_reclaimed?: boolean | null;
}

// En LumenPax existen ÚNICAMENTE 3 asignaciones canónicas de cupo (max_keys):
// 1. Custodio Titular ($10 USD / mes): role = 'custodian', max_keys = 15
// 2. Ministerio Sacerdotal / Parroquia: role = 'parish', max_keys = 50
// 3. Beneficiario Invitado / Fondo Misionero: role = 'custodian', max_keys = 0
export const CUSTODIO_MAX_KEYS = 15;
export const PARISH_MAX_KEYS = 50;
export const PASTORAL_MAX_KEYS = 50; // Alias para retrocompatibilidad
export const BENEFICIARY_MAX_KEYS = 0;

// Modelo del Custodio Titular: las 15 llaves se dividen en dos bolsas
export const FAMILY_FIXED_KEYS = 5; // núcleo familiar, sin caducidad mientras el custodio mantenga su compromiso
export const PROVISIONAL_KEYS = 10; // llaves de amigos: beneficios totales durante 45 días y luego se restituyen
export const PROVISIONAL_KEY_DAYS = 45;
// Ministerio Pastoral: una llave sin uso durante 21 días se devuelve al cupo del sacerdote
export const PASTORAL_INACTIVITY_DAYS = 21;

const DAY_MS = 24 * 60 * 60 * 1000;

export { supabaseAdmin };

export function normalizeKey(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim().toUpperCase() : '';
}

const KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generatePrefixedKey(prefix: string): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const chars = Array.from(bytes, (b) => KEY_ALPHABET[b % KEY_ALPHABET.length]).join('');
  return `${prefix}-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

export function generateInvitationKey(): string {
  return generatePrefixedKey('LP');
}

export function generateLumenKey(): string {
  return generatePrefixedKey('LUMEN');
}

export function generateParishKey(): string {
  return generatePrefixedKey('PARROQ');
}

export function generatePastorKey(): string {
  return generateParishKey();
}

/** Busca un custodio por su restoration_key */
export async function findCustodianByKey(key: string): Promise<CustodianRow | null> {
  const { data, error } = await supabaseAdmin
    .from('custodians')
    .select('*')
    .eq('restoration_key', key)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as CustodianRow) || null;
}

/** Busca un custodio por su user_token o restoration_key */
export async function findCustodianByTokenOrKey(token?: string | null, key?: string | null): Promise<CustodianRow | null> {
  if (!token && !key) return null;
  
  if (key) {
    const byKey = await findCustodianByKey(key);
    if (byKey) return byKey;
  }

  if (token) {
    const { data, error } = await supabaseAdmin
      .from('custodians')
      .select('*')
      .eq('user_token', token)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (data) return data as CustodianRow;
  }

  return null;
}

/** Busca un custodio titular a partir del creator_token guardado en shared_custodian_keys */
export async function findCustodianByCreatorToken(creatorToken: string): Promise<CustodianRow | null> {
  if (!creatorToken) return null;
  // El creator_token puede ser la restoration_key del titular o su user_token
  return findCustodianByTokenOrKey(creatorToken, creatorToken);
}

/** Busca una llave de acompañamiento compartida por su key_code */
export async function findSharedKey(keyCode: string): Promise<SharedKeyRow | null> {
  const { data, error } = await supabaseAdmin
    .from('shared_custodian_keys')
    .select('*')
    .eq('key_code', keyCode)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as SharedKeyRow) || null;
}

export function isParishRole(role?: string | null): boolean {
  return role === 'parish' || role === 'pastoral';
}

/** Capacidad de cada bolsa según el rol y el cupo total del titular */
export function getPoolCapacity(owner: Pick<CustodianRow, 'role' | 'max_keys'>, pool: KeyPool): number {
  if (isParishRole(owner.role)) return pool === 'pastoral' ? owner.max_keys : 0;
  if (pool === 'family_fixed') return Math.min(FAMILY_FIXED_KEYS, owner.max_keys);
  if (pool === 'provisional_45d') return Math.min(PROVISIONAL_KEYS, Math.max(0, owner.max_keys - FAMILY_FIXED_KEYS));
  return 0;
}

export interface PoolUsage {
  family_fixed: number;
  provisional_45d: number;
  pastoral: number;
}

/** Algunos entornos aún no aplicaron la migración 20261030: se degrada sin romper el flujo */
function isMissingColumnError(error: { message?: string; code?: string } | null): boolean {
  return Boolean(error && (error.code === '42703' || /column .* does not exist|schema cache/i.test(error.message || '')));
}

/** Llaves vigentes (canjeadas u ofrendadas al Fondo Fraterno) por bolsa */
export async function getPoolUsage(owner: Pick<CustodianRow, 'restoration_key'>): Promise<PoolUsage> {
  const usage: PoolUsage = { family_fixed: 0, provisional_45d: 0, pastoral: 0 };
  const { data, error } = await supabaseAdmin
    .from('shared_custodian_keys')
    .select('key_pool, is_redeemed, key_code')
    .eq('creator_token', owner.restoration_key)
    .eq('is_expired_or_reclaimed', false);
  if (error) {
    if (isMissingColumnError(error)) return usage;
    throw new Error(error.message);
  }
  for (const row of data || []) {
    if (!row.is_redeemed && !String(row.key_code).startsWith('LP-MIS-')) continue;
    const pool = (row.key_pool as KeyPool) || 'family_fixed';
    usage[pool] = (usage[pool] || 0) + 1;
  }
  return usage;
}

/** Determina si una llave canjeada debe liberarse por caducidad (45 días) o inactividad (21 días pastoral) */
export function getStaleReason(
  row: Pick<SharedKeyRow, 'key_pool' | 'expires_at' | 'last_active_at' | 'redeemed_at' | 'is_expired_or_reclaimed' | 'is_redeemed'>,
  ownerRole: string,
  now: number = Date.now()
): ReclaimReason | null {
  if (!row.is_redeemed || row.is_expired_or_reclaimed) return null;
  if (isParishRole(ownerRole)) {
    const last = row.last_active_at || row.redeemed_at;
    if (last && now - new Date(last).getTime() > PASTORAL_INACTIVITY_DAYS * DAY_MS) return 'inactive_21d';
    return null;
  }
  if (row.key_pool === 'provisional_45d' && row.expires_at && new Date(row.expires_at).getTime() < now) {
    return 'expired_45d';
  }
  return null;
}

/**
 * Libera llaves (sin bloquear al beneficiario, que pasa al nivel libre básico) y las restablece en el cupo del titular.
 * `notify` suma al aviso pastoral `reclaimed_keys_notice`.
 */
export async function releaseSharedKeys(
  owner: CustodianRow,
  rows: Array<Pick<SharedKeyRow, 'id' | 'key_code'>>,
  reason: ReclaimReason,
  notify = false
): Promise<CustodianRow> {
  if (rows.length === 0) return owner;

  const { error: releaseError } = await supabaseAdmin
    .from('shared_custodian_keys')
    .update({
      is_expired_or_reclaimed: true,
      reclaimed_at: new Date().toISOString(),
      reclaim_reason: reason,
    })
    .in('id', rows.map((r) => r.id));
  if (releaseError) throw new Error(releaseError.message);

  // Beneficiarios del Fondo Fraterno (LP-MIS-) pierden la custodia sostenida pero conservan su Altar en nivel libre
  const missionaryKeys = rows.map((r) => r.key_code).filter((k) => k.startsWith('LP-MIS-'));
  if (missionaryKeys.length > 0) {
    await supabaseAdmin.from('custodians').update({ is_active: false }).in('restoration_key', missionaryKeys);
  }

  const nextRedeemed = Math.max(0, owner.redeemed_keys - rows.length);
  const nextNotice = (owner.reclaimed_keys_notice || 0) + (notify ? rows.length : 0);
  const { error: ownerError } = await supabaseAdmin
    .from('custodians')
    .update({ redeemed_keys: nextRedeemed, reclaimed_keys_notice: nextNotice })
    .eq('id', owner.id);
  if (ownerError) throw new Error(ownerError.message);

  return { ...owner, redeemed_keys: nextRedeemed, reclaimed_keys_notice: nextNotice };
}

/** Barrido silencioso: restituye al titular las llaves vencidas (45 días) o inactivas (21 días pastoral) */
export async function reclaimStaleKeysForOwner(owner: CustodianRow): Promise<CustodianRow> {
  const { data, error } = await supabaseAdmin
    .from('shared_custodian_keys')
    .select('id, key_code, key_pool, expires_at, last_active_at, redeemed_at, is_redeemed, is_expired_or_reclaimed')
    .eq('creator_token', owner.restoration_key)
    .eq('is_redeemed', true)
    .eq('is_expired_or_reclaimed', false);
  if (error) {
    if (isMissingColumnError(error)) return owner;
    throw new Error(error.message);
  }

  const now = Date.now();
  const byReason = new Map<ReclaimReason, Array<{ id: string; key_code: string }>>();
  for (const row of (data || []) as SharedKeyRow[]) {
    const reason = getStaleReason(row, owner.role, now);
    if (!reason) continue;
    byReason.set(reason, [...(byReason.get(reason) || []), { id: row.id, key_code: row.key_code }]);
  }

  let current = owner;
  for (const [reason, rows] of byReason) {
    current = await releaseSharedKeys(current, rows, reason, reason === 'inactive_21d');
  }
  return current;
}

/** Cuando un beneficiario se convierte en Custodio, su llave vuelve al cupo de quien se la entregó */
export async function releaseKeysForConvertedBeneficiary(userToken: string): Promise<void> {
  if (!userToken) return;
  const { data, error } = await supabaseAdmin
    .from('shared_custodian_keys')
    .select('id, key_code, creator_token')
    .eq('redeemed_by_token', userToken)
    .eq('is_redeemed', true)
    .eq('is_expired_or_reclaimed', false);
  if (error) {
    if (isMissingColumnError(error)) return;
    throw new Error(error.message);
  }

  const byCreator = new Map<string, Array<{ id: string; key_code: string }>>();
  for (const row of data || []) {
    if (!row.creator_token) continue;
    byCreator.set(row.creator_token, [...(byCreator.get(row.creator_token) || []), { id: row.id, key_code: row.key_code }]);
  }
  for (const [creatorToken, rows] of byCreator) {
    const parent = await findCustodianByCreatorToken(creatorToken);
    if (parent) await releaseSharedKeys(parent, rows, 'converted_to_custodian', false);
  }
}

export function addDays(days: number, from: number = Date.now()): string {
  return new Date(from + days * DAY_MS).toISOString();
}
