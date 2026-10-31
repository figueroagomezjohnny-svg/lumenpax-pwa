/**
 * LumenPax · Sistema de Códigos QR Institucionales y Parroquiales por Lote
 * Revocabilidad Pastoral: Permite a parroquias, colegios y diócesis emitir códigos QR por lote (LOTE-PARROQUIA-X).
 * Si un lote es rotado o revocado en el Centro de Mando, los feligreses que ya lo canjearon
 * conservan intacto su acceso personal sin verse afectados.
 */

import { supabaseAdmin } from '@/lib/supabase/server';

export interface ParishBatch {
  id?: string;
  batch_code: string;
  parish_name: string;
  creator_key?: string | null;
  is_active: boolean;
  created_at: string;
  revoked_at?: string | null;
  redemptions_count?: number;
}

// Almacén seguro en memoria para resiliencia ante entornos sin migración de tabla
const inMemoryBatches = new Map<string, ParishBatch>([
  [
    'LOTE-PARROQUIA-SANJOSE',
    {
      batch_code: 'LOTE-PARROQUIA-SANJOSE',
      parish_name: 'Parroquia San José',
      creator_key: 'PARROQ-SANJOSE-001',
      is_active: true,
      created_at: new Date().toISOString(),
      redemptions_count: 0,
    },
  ],
  [
    'LOTE-SANTUARIOPAZ-CATEDRAL',
    {
      batch_code: 'LOTE-SANTUARIOPAZ-CATEDRAL',
      parish_name: 'Catedral Metropolitana',
      creator_key: 'PARROQ-CATEDRAL-001',
      is_active: true,
      created_at: new Date().toISOString(),
      redemptions_count: 0,
    },
  ],
]);

export function normalizeBatchCode(code: string): string {
  return (code || '').trim().toUpperCase();
}

/**
 * Consulta un lote institucional por su código.
 */
export async function findParishBatch(rawCode: string): Promise<ParishBatch | null> {
  const code = normalizeBatchCode(rawCode);
  if (!code) return null;

  // 1. Intentar consultar en Supabase (si existe la tabla parish_batches)
  try {
    const { data, error } = await supabaseAdmin
      .from('parish_batches')
      .select('*')
      .eq('batch_code', code)
      .maybeSingle();

    if (!error && data) {
      return {
        id: data.id,
        batch_code: data.batch_code,
        parish_name: data.parish_name,
        creator_key: data.creator_key,
        is_active: data.is_active,
        created_at: data.created_at,
        revoked_at: data.revoked_at,
        redemptions_count: data.redemptions_count || 0,
      };
    }
  } catch {
    // Continuar con respaldo en memoria
  }

  // 2. Consulta en almacén de resguardo
  return inMemoryBatches.get(code) || null;
}

/**
 * Crea o registra un nuevo código de lote institucional.
 */
export async function registerParishBatch(batch: {
  batch_code: string;
  parish_name: string;
  creator_key?: string;
}): Promise<ParishBatch> {
  const code = normalizeBatchCode(batch.batch_code);
  const newBatch: ParishBatch = {
    batch_code: code,
    parish_name: batch.parish_name.trim(),
    creator_key: batch.creator_key?.trim() || null,
    is_active: true,
    created_at: new Date().toISOString(),
    redemptions_count: 0,
  };

  inMemoryBatches.set(code, newBatch);

  try {
    await supabaseAdmin.from('parish_batches').upsert(
      {
        batch_code: newBatch.batch_code,
        parish_name: newBatch.parish_name,
        creator_key: newBatch.creator_key,
        is_active: true,
      },
      { onConflict: 'batch_code' }
    );
  } catch {
    // Respaldo en memoria activo
  }

  return newBatch;
}

/**
 * Revoca o rota un código de lote institucional.
 * Los feligreses que ya lo canjearon NO pierden su acceso, pero nuevos escaneos del lote anterior son bloqueados.
 */
export async function revokeOrRotateParishBatch(
  batchCode: string,
  newCode?: string
): Promise<{ ok: boolean; newBatchCode?: string }> {
  const code = normalizeBatchCode(batchCode);
  const existing = await findParishBatch(code);
  if (!existing) {
    return { ok: false };
  }

  existing.is_active = false;
  existing.revoked_at = new Date().toISOString();
  inMemoryBatches.set(code, existing);

  try {
    await supabaseAdmin
      .from('parish_batches')
      .update({ is_active: false, revoked_at: existing.revoked_at })
      .eq('batch_code', code);
  } catch {}

  let replacementCode: string | undefined;
  if (newCode) {
    replacementCode = normalizeBatchCode(newCode);
    await registerParishBatch({
      batch_code: replacementCode,
      parish_name: existing.parish_name,
      creator_key: existing.creator_key || undefined,
    });
  }

  return { ok: true, newBatchCode: replacementCode };
}

/**
 * Lista todos los lotes para el panel de administración
 */
export async function listAllParishBatches(): Promise<ParishBatch[]> {
  try {
    const { data } = await supabaseAdmin
      .from('parish_batches')
      .select('*')
      .order('created_at', { ascending: false });

    if (data && data.length > 0) {
      return data;
    }
  } catch {}

  return Array.from(inMemoryBatches.values());
}

