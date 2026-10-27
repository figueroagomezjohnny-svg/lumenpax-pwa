// Uso exclusivo en servidor (route handlers de /api/keys). Nunca importar desde componentes cliente.
import { supabaseAdmin } from '@/lib/supabase/server';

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
}

// En LumenPax existen ÚNICAMENTE 3 asignaciones canónicas de cupo (max_keys):
// 1. Custodio Titular ($10 USD / mes): role = 'custodian', max_keys = 15
// 2. Ministerio Sacerdotal / Parroquia: role = 'parish', max_keys = 50
// 3. Beneficiario Invitado / Fondo Misionero: role = 'custodian', max_keys = 0
export const CUSTODIO_MAX_KEYS = 15;
export const PARISH_MAX_KEYS = 50;
export const PASTORAL_MAX_KEYS = 50; // Alias para retrocompatibilidad
export const BENEFICIARY_MAX_KEYS = 0;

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
