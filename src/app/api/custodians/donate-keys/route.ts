import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import type { CustodianRow } from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken } from '@/lib/security';

/**
 * POST /api/custodians/donate-keys
 * Permite a un custodio activo ofrendar parte de sus cupos de llaves al Fondo Fraterno / Mecenazgo Misionero.
 * Protegido con Rate Limiting: Máximo 10 peticiones por minuto por IP.
 * Recibe: { user_token, keys_count, owner_key? }
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'custodians_donate', 10, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const rawUserToken = typeof body.user_token === 'string' ? body.user_token.trim() : '';
    const rawOwnerKey = typeof body.owner_key === 'string' ? body.owner_key.trim().toUpperCase() : '';
    const userToken = rawUserToken && isValidUserToken(rawUserToken) ? rawUserToken : '';
    const ownerKey = rawOwnerKey && isValidKeyFormat(rawOwnerKey) ? rawOwnerKey : '';
    const keysCount = Math.floor(Number(body.keys_count) || 0);

    if (keysCount <= 0 || keysCount > 50) {
      return NextResponse.json(
        { success: false, error: 'La cantidad de llaves a ofrendar debe estar entre 1 y 50.' },
        { status: 400 }
      );
    }

    if (!userToken && !ownerKey) {
      return NextResponse.json(
        { success: false, error: 'Identificador de custodio no válido o no proporcionado.' },
        { status: 400 }
      );
    }

    // 1. Buscar custodio donante por user_token o por restoration_key
    let donor: CustodianRow | null = null;

    if (ownerKey) {
      const { data, error } = await supabaseAdmin
        .from('custodians')
        .select('*')
        .eq('restoration_key', ownerKey)
        .maybeSingle();
      if (!error && data) donor = data as CustodianRow;
    }

    if (!donor && userToken) {
      const { data, error } = await supabaseAdmin
        .from('custodians')
        .select('*')
        .eq('user_token', userToken)
        .maybeSingle();
      if (!error && data) donor = data as CustodianRow;
    }

    if (!donor || !donor.is_active || (donor.role !== 'custodian' && donor.role !== 'custodio')) {
      return NextResponse.json(
        { success: false, error: 'Solo los custodios activos pueden ofrendar llaves al Fondo Fraterno.' },
        { status: 403 }
      );
    }

    // 2. Validar que redeemed_keys + keys_count <= max_keys
    const available = donor.max_keys - donor.redeemed_keys;
    if (available < keysCount) {
      return NextResponse.json(
        {
          success: false,
          error: `No dispones de suficientes llaves. Disponibles: ${Math.max(0, available)}, solicitadas: ${keysCount}.`,
          available: Math.max(0, available),
        },
        { status: 409 }
      );
    }

    // 3. Generar e insertar registros en shared_custodian_keys
    const newRecords = Array.from({ length: keysCount }, () => {
      const uniquePart = crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
      const secondPart = crypto.randomUUID().replace(/-/g, '').slice(8, 12).toUpperCase();
      return {
        creator_token: donor.restoration_key || donor.user_token,
        key_code: `LP-MIS-${uniquePart}-${secondPart}`,
        role_granted: 'missionary',
        is_redeemed: false,
        is_missionary_pool: true,
      };
    });

    // Intentamos insertar con is_missionary_pool
    let { error: insertError } = await supabaseAdmin
      .from('shared_custodian_keys')
      .insert(newRecords);

    if (insertError) {
      // Fallback sin is_missionary_pool si la columna aún no existe
      const fallbackRecords = newRecords.map(({ is_missionary_pool, ...rest }) => rest);
      const { error: fbErr } = await supabaseAdmin
        .from('shared_custodian_keys')
        .insert(fallbackRecords);
      if (fbErr) {
        throw new Error(fbErr.message);
      }
    }

    // 4. Incrementar redeemed_keys en el custodio donante
    const nextRedeemed = donor.redeemed_keys + keysCount;
    const { error: updateError } = await supabaseAdmin
      .from('custodians')
      .update({ redeemed_keys: nextRedeemed })
      .eq('id', donor.id);

    if (updateError) {
      throw new Error(updateError.message);
    }

    return NextResponse.json({
      success: true,
      donated: keysCount,
      available: donor.max_keys - nextRedeemed,
    });
  } catch (err) {
    console.error('[custodians/donate-keys]', err);
    return NextResponse.json(
      { success: false, error: 'Error del servidor al ofrendar las llaves al fondo fraterno.' },
      { status: 500 }
    );
  }
}
