import { NextResponse } from 'next/server';
import { checkAndClaimMissionaryKey } from '@/lib/geo-missionary';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidUserToken, sanitizeText } from '@/lib/security';

/**
 * POST /api/custodians/claim-missionary
 * Evalúa el país del visitante y, si califica y hay llaves en el pozo,
 * otorga una llave misionera de consumo directo y único (max_keys = 0).
 * Protegido con Rate Limiting: Máximo 5 peticiones por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'claim_missionary', 5, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const rawCountry = typeof body.country === 'string' ? sanitizeText(body.country, 5).toUpperCase() : '';
    const userToken = typeof body.user_token === 'string' && isValidUserToken(body.user_token) ? body.user_token.trim() : '';

    if (!rawCountry || !userToken) {
      return NextResponse.json(
        { ok: false, error: 'Parámetros country y user_token válidos son requeridos.' },
        { status: 400 }
      );
    }

    const result = await checkAndClaimMissionaryKey(rawCountry, userToken);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('[claim-missionary]', err);
    return NextResponse.json(
      { ok: false, error: 'Error del servidor al procesar el reclamo misionero.' },
      { status: 500 }
    );
  }
}
