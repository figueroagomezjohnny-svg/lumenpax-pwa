import { NextResponse } from 'next/server';
import { checkAndClaimMissionaryKey } from '@/lib/geo-missionary';

/**
 * POST /api/custodians/claim-missionary
 * Evalúa el país del visitante y, si califica y hay llaves en el pozo,
 * otorga una llave misionera de consumo directo y único (max_keys = 0).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const country = typeof body.country === 'string' ? body.country : '';
    const userToken = typeof body.user_token === 'string' ? body.user_token : '';

    if (!country || !userToken) {
      return NextResponse.json(
        { ok: false, error: 'Parámetros country y user_token son requeridos.' },
        { status: 400 }
      );
    }

    const result = await checkAndClaimMissionaryKey(country, userToken);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('[claim-missionary]', err);
    return NextResponse.json(
      { ok: false, error: 'Error del servidor al procesar el reclamo misionero.' },
      { status: 500 }
    );
  }
}
