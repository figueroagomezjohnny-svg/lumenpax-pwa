import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findCustodianByKey,
  normalizeKey,
  generateInvitationKey,
  reclaimStaleKeysForOwner,
  getPoolUsage,
  getPoolCapacity,
  isParishRole,
  type KeyPool,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat } from '@/lib/security';

/**
 * POST /api/keys/generate  { owner_key, pool? }
 * Genera (o reutiliza una pendiente no canjeada) una llave de acompañamiento LP-
 * para un custodio (5 fijas familiares o 10 rotativas de 45 días) o sacerdote activo.
 * Protegido con Rate Limiting: Máximo 10 peticiones por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_generate', 10, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const ownerKey = normalizeKey(body.owner_key);
    const requestedPool = body.pool as KeyPool | undefined;

    if (!ownerKey || !isValidKeyFormat(ownerKey)) {
      return NextResponse.json(
        { ok: false, error: 'Formato de llave titular inválido.' },
        { status: 400 }
      );
    }

    const rawOwner = await findCustodianByKey(ownerKey);
    const isAuthorizedRole =
      rawOwner &&
      rawOwner.is_active &&
      (rawOwner.role === 'custodio' ||
        rawOwner.role === 'custodian' ||
        rawOwner.role === 'parish' ||
        rawOwner.role === 'pastoral');

    if (!isAuthorizedRole || !rawOwner) {
      return NextResponse.json(
        { ok: false, error: 'Las llaves de acompañamiento son un beneficio exclusivo para custodios activos.' },
        { status: 403 }
      );
    }

    // Restituir llaves caducadas (45 días) o inactivas (21 días pastoral) antes de evaluar cupo
    const owner = await reclaimStaleKeysForOwner(rawOwner);

    const available = owner.max_keys - owner.redeemed_keys;
    if (available <= 0) {
      return NextResponse.json(
        { ok: false, error: 'Has alcanzado el límite de llaves de acompañamiento disponibles.', available: 0 },
        { status: 409 }
      );
    }

    // Determinar la bolsa adecuada (family_fixed o provisional_45d para custodios, pastoral para párrocos)
    let targetPool: KeyPool = 'family_fixed';
    if (isParishRole(owner.role)) {
      targetPool = 'pastoral';
    } else {
      const usage = await getPoolUsage(owner);
      const capFamily = getPoolCapacity(owner, 'family_fixed');
      const capProv = getPoolCapacity(owner, 'provisional_45d');

      if (requestedPool === 'family_fixed' && usage.family_fixed < capFamily) {
        targetPool = 'family_fixed';
      } else if (requestedPool === 'provisional_45d' && usage.provisional_45d < capProv) {
        targetPool = 'provisional_45d';
      } else if (usage.family_fixed < capFamily) {
        targetPool = 'family_fixed';
      } else if (usage.provisional_45d < capProv) {
        targetPool = 'provisional_45d';
      } else {
        return NextResponse.json(
          { ok: false, error: 'No quedan cupos disponibles en las bolsas de llaves.', available: 0 },
          { status: 409 }
        );
      }
    }

    // Reutilizar una invitación aún no canjeada de la misma bolsa para no dispersar cupos
    let pendingQuery = supabaseAdmin
      .from('shared_custodian_keys')
      .select('key_code, key_pool')
      .eq('creator_token', owner.restoration_key)
      .eq('is_redeemed', false)
      .eq('is_expired_or_reclaimed', false);

    if (!isParishRole(owner.role)) {
      pendingQuery = pendingQuery.eq('key_pool', targetPool);
    }

    const { data: pending } = await pendingQuery.limit(1).maybeSingle();

    if (pending?.key_code) {
      return NextResponse.json({
        ok: true,
        key: pending.key_code,
        reused: true,
        available,
        pool: pending.key_pool || targetPool,
      });
    }

    // Crear una nueva llave única LP-
    for (let attempt = 0; attempt < 3; attempt++) {
      const key = generateInvitationKey();
      const { error } = await supabaseAdmin
        .from('shared_custodian_keys')
        .insert({
          key_code: key,
          creator_token: owner.restoration_key,
          role_granted: 'custodian',
          is_redeemed: false,
          key_pool: targetPool,
          is_expired_or_reclaimed: false,
        });

      if (!error) {
        return NextResponse.json({
          ok: true,
          key,
          reused: false,
          available,
          pool: targetPool,
        });
      }
      if (error.code !== '23505') throw new Error(error.message);
    }

    return NextResponse.json({ ok: false, error: 'No se pudo generar la llave.' }, { status: 500 });
  } catch (err) {
    console.error('[keys/generate]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al generar la llave.' }, { status: 500 });
  }
}
