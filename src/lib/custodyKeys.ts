// Uso exclusivo en servidor (route handlers de /api/keys). Nunca importar desde componentes cliente.
import { supabaseAdmin } from '@/lib/supabase/server';

export type KeyPool = 'invitacion' | 'pastoral' | 'family_fixed' | 'provisional_45d';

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
  device_fingerprint?: string | null;
}

// En LumenPax 2.0 (Santuario Abierto), todas las funciones son 100% libres y gratuitas.
// Las invitaciones fraternas son ilimitadas para todo fiel sin cuotas ni expiración.
export const UNLIMITED_KEYS = 999999;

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

/**
 * En el modelo de Santuario Abierto, el cupo de invitaciones fraternas es ilimitado.
 */
export function getPoolCapacity(_owner?: Pick<CustodianRow, 'role' | 'max_keys'>, _pool?: KeyPool): number {
  void _owner;
  void _pool;
  return UNLIMITED_KEYS;
}

export interface PoolUsage {
  family_fixed: number;
  provisional_45d: number;
  pastoral: number;
}

export async function getPoolUsage(_owner?: Pick<CustodianRow, 'restoration_key'>): Promise<PoolUsage> {
  void _owner;
  return { family_fixed: 0, provisional_45d: 0, pastoral: 0 };
}

/**
 * Función no-op de retrocompatibilidad: las llaves fraternas ya no caducan ni se reciclan.
 */
export async function reclaimStaleKeysForOwner(owner: CustodianRow): Promise<CustodianRow> {
  return owner;
}

/**
 * Función no-op de retrocompatibilidad: las llaves no se revocan.
 */
export async function releaseKeysForConvertedBeneficiary(_userToken?: string): Promise<void> {
  void _userToken;
  // Las invitaciones son permanentes y de acceso libre.
}
