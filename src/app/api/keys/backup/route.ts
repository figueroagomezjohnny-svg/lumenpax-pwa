import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findCustodianByTokenOrKey,
  generateLumenKey,
  getKeyPrefix,
  isValidCustodyKey,
  normalizeKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { 
  sanitizeOrCreateUserToken, 
  validateAndSanitizePreferences 
} from '@/lib/security';

/**
 * POST /api/keys/backup
 * Sincronización silenciosa en segundo plano de las preferencias del Altar y Devocionario.
 * Protegido con Rate Limiting: Máximo 10 peticiones por minuto por IP.
 * Valida esquema estricto (máx 4KB, solo campos litúrgicos permitidos).
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_backup', 10, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const userToken = sanitizeOrCreateUserToken(body.user_token);
    const rawKey = normalizeKey(body.restoration_key || body.key);
    const key = rawKey && isValidCustodyKey(rawKey) ? rawKey : '';

    const { isValid, sanitized: preferences, error: prefError } = validateAndSanitizePreferences(body.preferences);
    if (!isValid) {
      return NextResponse.json({ ok: false, error: prefError || 'Preferencias inválidas.' }, { status: 400 });
    }

    const custodian = await findCustodianByTokenOrKey(userToken, key);

    if (custodian) {
      // Actualizar registro existente preservando y combinando preferencias
      const updatedPrefs = {
        ...(custodian.preferences_json || {}),
        ...preferences,
        synced_at: new Date().toISOString(),
      };

      const { error: updErr } = await supabaseAdmin
        .from('custodians')
        .update({
          preferences_json: updatedPrefs,
          ...(custodian.user_token ? {} : { user_token: userToken })
        })
        .eq('id', custodian.id);

      if (updErr) throw new Error(updErr.message);

      return NextResponse.json({
        ok: true,
        restoration_key: custodian.restoration_key,
        role: custodian.role,
        is_active: custodian.is_active,
        preferences: updatedPrefs,
      });
    }

    // Si aún es usuario gratuito y no existe en custodians, creamos el respaldo silencioso
    let generatedKey = key && getKeyPrefix(key) === 'LUMEN-' ? key : generateLumenKey();
    
    // Garantizar unicidad de la llave LUMEN-
    for (let attempt = 0; attempt < 3; attempt++) {
      const newPrefs = {
        ...preferences,
        synced_at: new Date().toISOString(),
      };

      const { data: created, error: insErr } = await supabaseAdmin
        .from('custodians')
        .insert({
          user_token: userToken,
          restoration_key: generatedKey,
          is_active: false,
          role: 'free',
          max_keys: 0,
          redeemed_keys: 0,
          preferences_json: newPrefs,
        })
        .select('*')
        .single();

      if (!insErr && created) {
        return NextResponse.json({
          ok: true,
          created: true,
          restoration_key: generatedKey,
          role: 'free',
          is_active: false,
          preferences: newPrefs,
        });
      }

      if (insErr && insErr.code === '23505') {
        // Conflicto de unicidad en restoration_key, regenerar y reintentar
        generatedKey = generateLumenKey();
        continue;
      }

      if (insErr) throw new Error(insErr.message);
    }

    return NextResponse.json({ ok: false, error: 'No se pudo crear el respaldo anónimo.' }, { status: 500 });
  } catch (err) {
    console.error('[keys/backup]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al respaldar preferencias.' }, { status: 500 });
  }
}
