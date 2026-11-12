import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin, generateLumenKey, UNLIMITED_KEYS, releaseKeysForConvertedBeneficiary } from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidUserToken } from '@/lib/security';

export const dynamic = 'force-dynamic';

/**
 * Validador criptográfico de firma HMAC para NOWPayments (SHA-512)
 */
function verifyNowpaymentsSignature(
  rawBody: string,
  parsedBody: Record<string, unknown>,
  secret: string,
  headerSig: string
): boolean {
  if (!headerSig || !secret) return false;

  // 1. Estándar oficial de NOWPayments IPN: ordenar alfabéticamente las claves
  try {
    const sortedKeys = Object.keys(parsedBody).sort();
    const sortedObj: Record<string, unknown> = {};
    for (const key of sortedKeys) {
      sortedObj[key] = parsedBody[key];
    }
    const sortedStr = JSON.stringify(sortedObj);
    const hmacSorted = crypto.createHmac('sha512', secret).update(sortedStr).digest('hex');
    const sigBuf = Buffer.from(headerSig.toLowerCase(), 'utf8');
    const compBuf = Buffer.from(hmacSorted.toLowerCase(), 'utf8');
    if (sigBuf.length === compBuf.length && crypto.timingSafeEqual(sigBuf, compBuf)) {
      return true;
    }
  } catch {}

  // 2. Fallback con raw body directo
  try {
    const hmacRaw = crypto.createHmac('sha512', secret).update(rawBody).digest('hex');
    const sigBuf = Buffer.from(headerSig.toLowerCase(), 'utf8');
    const compBuf = Buffer.from(hmacRaw.toLowerCase(), 'utf8');
    if (sigBuf.length === compBuf.length && crypto.timingSafeEqual(sigBuf, compBuf)) {
      return true;
    }
  } catch {}

  return false;
}

/**
 * Validador criptográfico de firma para Stripe Checkout Sessions (SHA-256)
 */
function verifyStripeSignature(rawBody: string, headerSig: string, secret: string): boolean {
  if (!headerSig || !secret) return false;
  try {
    const parts = headerSig.split(',');
    let timestamp = '';
    let signature = '';
    for (const part of parts) {
      const [k, v] = part.split('=');
      if (k === 't') timestamp = v;
      if (k === 'v1') signature = v;
    }
    if (!timestamp || !signature) return false;
    const payload = `${timestamp}.${rawBody}`;
    const hmac = crypto.createHmac('sha256', secret).update(payload).digest('hex');
    const sigBuf = Buffer.from(signature.toLowerCase(), 'utf8');
    const compBuf = Buffer.from(hmac.toLowerCase(), 'utf8');
    if (sigBuf.length !== compBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, compBuf);
  } catch {
    return false;
  }
}

/**
 * Extrae de forma segura el user_token anónimo del pedido
 */
function extractUserToken(data: Record<string, unknown>): string | null {
  // 1. De metadata explícito
  if (data.metadata && typeof data.metadata === 'object') {
    const meta = data.metadata as Record<string, unknown>;
    if (typeof meta.user_token === 'string' && isValidUserToken(meta.user_token)) {
      return meta.user_token.trim();
    }
  }

  // 2. De client_reference_id (Stripe)
  if (typeof data.client_reference_id === 'string' && isValidUserToken(data.client_reference_id)) {
    return data.client_reference_id.trim();
  }

  // 3. De order_id formato LP_<user_token>_<timestamp>
  if (typeof data.order_id === 'string') {
    const match = data.order_id.match(/^LP_([a-zA-Z0-9_-]{8,128})_\d+$/);
    if (match && match[1] && isValidUserToken(match[1])) {
      return match[1];
    }
  }

  // 4. De order_description formato ... token:<user_token>
  if (typeof data.order_description === 'string') {
    const match = data.order_description.match(/token:([a-zA-Z0-9_-]{8,128})/);
    if (match && match[1] && isValidUserToken(match[1])) {
      return match[1];
    }
  }

  // 5. De campo directo user_token
  if (typeof data.user_token === 'string' && isValidUserToken(data.user_token)) {
    return data.user_token.trim();
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'webhooks_payments', 30, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const rawBody = await request.text();
    let data: Record<string, unknown> = {};
    try {
      data = JSON.parse(rawBody);
    } catch {
      return new Response('Invalid JSON payload', { status: 400 });
    }

    const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET;

    // 1. VERIFICACIÓN CRIPTOGRÁFICA DE FIRMA
    const nowpaymentsSig = request.headers.get('x-nowpayments-sig');
    const stripeSig = request.headers.get('stripe-signature');
    const binanceSig = request.headers.get('binancepay-signature');

    let isSignatureValid = false;

    if (webhookSecret && webhookSecret.trim().length > 0) {
      if (nowpaymentsSig) {
        isSignatureValid = verifyNowpaymentsSignature(rawBody, data, webhookSecret.trim(), nowpaymentsSig);
      } else if (stripeSig) {
        isSignatureValid = verifyStripeSignature(rawBody, stripeSig, webhookSecret.trim());
      } else if (binanceSig) {
        // Validación HMAC-SHA512 para Binance Pay
        const computed = crypto.createHmac('sha512', webhookSecret.trim()).update(rawBody).digest('hex');
        const sigBuf = Buffer.from(binanceSig.toLowerCase(), 'utf8');
        const compBuf = Buffer.from(computed.toLowerCase(), 'utf8');
        if (sigBuf.length === compBuf.length && crypto.timingSafeEqual(sigBuf, compBuf)) {
          isSignatureValid = true;
        }
      }

      if (!isSignatureValid) {
        console.error('[Webhooks/Payments] Firma criptográfica inválida o cabecera no coincidente.');
        return new Response('Unauthorized: Invalid or missing webhook signature', { status: 401 });
      }
    } else {
      // Si el webhookSecret no está configurado en el entorno de desarrollo/staging
      console.warn('[Webhooks/Payments] ADVERTENCIA: PAYMENT_WEBHOOK_SECRET no configurado. Operando en modo desarrollo.');
    }

    // 2. VALIDACIÓN DE ESTADO Y MONTO DEL COMPROMISO ($10 USD)
    // NOWPayments: payment_status = 'finished' o 'confirmed'
    // Stripe: type = 'checkout.session.completed' o payment_status = 'paid'
    // Binance: status = 'PAID' o bizStatus = 'PAY_SUCCESS'
    const status = String(
      data.payment_status ||
      data.status ||
      data.type ||
      data.bizStatus ||
      ''
    ).toLowerCase();

    const isConfirmed = [
      'finished',
      'confirmed',
      'paid',
      'checkout.session.completed',
      'pay_success',
      'success',
    ].some((s) => status.includes(s));

    if (!isConfirmed) {
      // Notificación de estado preliminar (ej. 'waiting', 'confirming')
      return NextResponse.json({ ok: true, status: 'pending_confirmation', received_status: status });
    }

    // Comprobar monto ($10 USD)
    const priceAmount = Number(
      data.price_amount ||
      data.amount ||
      (typeof data.amount_total === 'number' ? data.amount_total / 100 : 0)
    );

    // Tolerancia por fluctuación mínima de cambio o fees si se especifica
    if (priceAmount > 0 && priceAmount < 9.0) {
      console.warn('[Webhooks/Payments] Monto inferior al compromiso canónico de Custodio ($10 USD):', priceAmount);
      return new Response('Invalid payment amount: minimum 10 USD required for Custodian plan.', { status: 400 });
    }

    // 3. EXTRACCIÓN DEL USER_TOKEN ANÓNIMO
    const userToken = extractUserToken(data);
    if (!userToken) {
      console.error('[Webhooks/Payments] No se pudo resolver user_token en la orden:', data.order_id);
      return new Response('Missing or invalid user_token in payment metadata', { status: 400 });
    }

    // Identificador único de transacción para idempotencia
    const paymentId = String(
      data.payment_id ||
      data.id ||
      data.order_id ||
      Date.now()
    );

    // 4. ACTIVACIÓN AUTOMÁTICA E IDEMPOTENTE EN SUPABASE
    const { data: existing, error: findError } = await supabaseAdmin
      .from('custodians')
      .select('*')
      .eq('user_token', userToken)
      .maybeSingle();

    if (findError) {
      console.error('[Webhooks/Payments] Error consultando custodians:', findError);
      return new Response('Database error during custodian lookup', { status: 500 });
    }

    const validUntilDate = new Date(Date.now() + 30 * 86400 * 1000).toISOString();
    let finalKey = '';

    if (existing) {
      // Idempotencia: Verificar si este pago ya fue procesado
      const processed: string[] = existing.preferences_json?.processed_payments || [];
      if (processed.includes(paymentId)) {
        return Response.json({
          ok: true,
          status: 'already_processed',
          key: existing.restoration_key,
        });
      }

      // Conservar llave LUMEN- existente si ya es canónica; si no, emitir una nueva
      finalKey = (existing.restoration_key && existing.restoration_key.startsWith('LUMEN-'))
        ? existing.restoration_key
        : generateLumenKey();

      const updatedPrefs = {
        ...(existing.preferences_json || {}),
        processed_payments: [...processed, paymentId],
        last_payment_at: new Date().toISOString(),
        plan: 'custodian_15_keys',
        amount_usd: 10.0,
      };

      const { error: updateError } = await supabaseAdmin
        .from('custodians')
        .update({
          restoration_key: finalKey,
          is_active: true,
          role: 'custodian',
          max_keys: UNLIMITED_KEYS,
          valid_until: validUntilDate,
          preferences_json: updatedPrefs,
        })
        .eq('id', existing.id);

      if (updateError) {
        console.error('[Webhooks/Payments] Error actualizando custodio:', updateError);
        return new Response('Database error during custodian update', { status: 500 });
      }
    } else {
      // Crear nuevo registro de Custodio de Honor con invitaciones ilimitadas
      finalKey = generateLumenKey();

      const { error: insertError } = await supabaseAdmin
        .from('custodians')
        .insert({
          user_token: userToken,
          restoration_key: finalKey,
          is_active: true,
          role: 'custodian',
          max_keys: UNLIMITED_KEYS,
          redeemed_keys: 0,
          valid_until: validUntilDate,
          preferences_json: {
            synced_at: new Date().toISOString(),
            processed_payments: [paymentId],
            last_payment_at: new Date().toISOString(),
            plan: 'custodian_unlimited_keys',
            amount_usd: 10.0,
          },
        });

      if (insertError) {
        console.error('[Webhooks/Payments] Error registrando custodio:', insertError);
        return new Response('Database error during custodian creation', { status: 500 });
      }
    }

    // Si el usuario tenía una llave pastoral o fraterna prestada, se restituye a su titular
    void releaseKeysForConvertedBeneficiary(userToken);

    // 5. REGISTRAR EVENTO ANÓNIMO EN MÉTRICAS
    try {
      const today = new Date().toISOString().slice(0, 10);
      const { data: metric } = await supabaseAdmin
        .from('daily_metrics')
        .select('*')
        .eq('date', today)
        .maybeSingle();

      if (metric) {
        await supabaseAdmin
          .from('daily_metrics')
          .update({
            intentions_created: (metric.intentions_created || 0) + 1,
          })
          .eq('date', today);
      }
    } catch {
      // Registro de telemetría no bloqueante
    }

    return NextResponse.json({
      ok: true,
      activated: true,
      key: finalKey,
      role: 'custodian',
      max_keys: UNLIMITED_KEYS,
      valid_until: validUntilDate,
    });
  } catch (err: unknown) {
    console.error('[Webhooks/Payments] Excepción crítica:', err);
    return new Response('Internal Server Error in payment webhook processing', { status: 500 });
  }
}
