import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { sanitizeOrCreateUserToken, isValidUserToken } from '@/lib/security';
import { isSupportedLocale } from '@/i18n';

export const dynamic = 'force-dynamic';

const CUSTODIAN_PRICE_USD = 10.0;

interface CheckoutRequestBody {
  user_token?: string;
  locale?: string;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'payments_checkout', 5, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body: CheckoutRequestBody = await request.json().catch(() => ({}));
    const rawLocale = typeof body.locale === 'string' ? body.locale.toLowerCase().trim() : 'es';
    const locale = isSupportedLocale(rawLocale) ? rawLocale : 'es';

    const cleanUserToken = sanitizeOrCreateUserToken(body.user_token);
    if (!isValidUserToken(cleanUserToken)) {
      return NextResponse.json(
        { ok: false, error: 'Identificador anónimo de dispositivo inválido.' },
        { status: 400 }
      );
    }

    // Resolver URL base de la aplicación de forma segura
    const forwardedHost = request.headers.get('x-forwarded-host');
    const origin =
      request.headers.get('origin') ||
      (forwardedHost ? `https://${forwardedHost}` : null) ||
      process.env.NEXT_PUBLIC_APP_URL ||
      'https://www.lumenpax.org';

    const orderId = `LP_${cleanUserToken}_${Date.now()}`;
    const orderDescription = `LumenPax Custodio - Plan Único (15 Llaves) | token:${cleanUserToken}`;

    const provider = (process.env.PAYMENT_PROVIDER || 'nowpayments').toLowerCase();
    const apiKey = process.env.PAYMENT_API_KEY;

    // MODO SIMULACIÓN CONTROLADA: Si las claves de pasarela en producción aún no están activas en .env.local
    if (!apiKey || apiKey.trim().length === 0) {
      return NextResponse.json({
        ok: true,
        mode: 'preview_simulation',
        provider,
        amount: CUSTODIAN_PRICE_USD,
        currency: 'USD',
        plan: 'Custodio Titular (15 Llaves)',
        user_token: cleanUserToken,
        order_id: orderId,
        order_description: orderDescription,
        message: 'Pasarela en modo preparación. Las credenciales de producción (PAYMENT_API_KEY) aún no están configuradas en el servidor.',
        simulation_payload: {
          price_amount: CUSTODIAN_PRICE_USD,
          price_currency: 'usd',
          order_id: orderId,
          order_description: orderDescription,
          ipn_callback_url: `${origin}/api/webhooks/payments`,
          success_url: `${origin}/${locale}/ajustes?payment=success&token=${cleanUserToken}`,
          cancel_url: `${origin}/${locale}/ajustes?payment=cancel`,
        },
        // Enlace controlado para retorno en entorno local o de pruebas
        checkout_url: `${origin}/${locale}/ajustes?payment=success&token=${cleanUserToken}`,
      });
    }

    // PASARELA 1: NOWPayments (Cripto y pagos descentralizados sin KYC)
    if (provider === 'nowpayments') {
      try {
        const nowRes = await fetch('https://api.nowpayments.io/v1/invoice', {
          method: 'POST',
          headers: {
            'x-api-key': apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            price_amount: CUSTODIAN_PRICE_USD,
            price_currency: 'usd',
            order_id: orderId,
            order_description: orderDescription,
            ipn_callback_url: `${origin}/api/webhooks/payments`,
            success_url: `${origin}/${locale}/ajustes?payment=success&token=${cleanUserToken}`,
            cancel_url: `${origin}/${locale}/ajustes?payment=cancel`,
          }),
        });

        const nowData = await nowRes.json();
        if (nowRes.ok && nowData?.invoice_url) {
          return NextResponse.json({
            ok: true,
            provider: 'nowpayments',
            order_id: orderId,
            checkout_url: nowData.invoice_url,
          });
        }

        console.error('[Payments/Checkout] Error en NOWPayments API:', nowData);
      } catch (npErr) {
        console.error('[Payments/Checkout] Excepción en llamada a NOWPayments:', npErr);
      }
    }

    // PASARELA 2: Stripe Checkout Sessions
    if (provider === 'stripe') {
      try {
        const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            'payment_method_types[0]': 'card',
            'line_items[0][price_data][currency]': 'usd',
            'line_items[0][price_data][unit_amount]': '1000', // $10.00 USD
            'line_items[0][price_data][product_data][name]': 'LumenPax Custodio (15 Llaves de Acompañamiento)',
            'line_items[0][price_data][product_data][description]': 'Compromiso de Custodio y sostenimiento fraterno.',
            'line_items[0][quantity]': '1',
            mode: 'payment',
            client_reference_id: cleanUserToken,
            'metadata[user_token]': cleanUserToken,
            'metadata[order_id]': orderId,
            success_url: `${origin}/${locale}/ajustes?payment=success&token=${cleanUserToken}`,
            cancel_url: `${origin}/${locale}/ajustes?payment=cancel`,
          }).toString(),
        });

        const stripeData = await stripeRes.json();
        if (stripeRes.ok && stripeData?.url) {
          return NextResponse.json({
            ok: true,
            provider: 'stripe',
            order_id: orderId,
            checkout_url: stripeData.url,
          });
        }

        console.error('[Payments/Checkout] Error en Stripe API:', stripeData);
      } catch (stripeErr) {
        console.error('[Payments/Checkout] Excepción en Stripe:', stripeErr);
      }
    }

    // Fallback informativo si el proveedor remoto rechazó la llamada
    return NextResponse.json({
      ok: true,
      mode: 'fallback_simulation',
      provider,
      order_id: orderId,
      checkout_url: `${origin}/${locale}/ajustes?payment=success&token=${cleanUserToken}`,
      message: 'Redirección controlada activada.',
    });
  } catch (err) {
    console.error('[Payments/Checkout] Excepción global:', err);
    return NextResponse.json(
      { ok: false, error: 'Error interno al inicializar la pasarela de pago.' },
      { status: 500 }
    );
  }
}
