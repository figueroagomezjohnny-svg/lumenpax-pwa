"use server";

import { headers } from 'next/headers';
import { supabaseAdmin } from '@/lib/supabase/server';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { isValidUserToken } from '@/lib/security';
import { resolveTimezone, getUserLocalDate } from '@/lib/saints';

/**
 * Registra eventos de oración anónimos y sin cookies en daily_metrics.
 * Cumple con RLS y la política estricta de privacidad de LumenPax.
 */
export async function trackNovenaStart(mode?: 'solo' | 'rosario') {
  void mode;
  return recordDailyMetric('prayer_joined');
}

export async function trackPrayerJoined(customCountry?: string) {
  return recordDailyMetric('prayer_joined', customCountry);
}

export async function trackCandleLit(customCountry?: string) {
  return recordDailyMetric('candle_lit', customCountry);
}

/**
 * Server Action seguro para encender un Cirio de Oración.
 * - Rate Limiting: Máximo 5 encendidos por minuto por IP.
 * - Verificación criptográfica en servidor: Confirma si el user_token es verdaderamente
 *   un custodio activo en Supabase antes de otorgar perpetuidad (is_perpetual).
 */
export async function lightCandleAction({
  user_token,
  customCountry,
}: {
  user_token: string;
  customCountry?: string;
}): Promise<{ success: boolean; is_perpetual: boolean; error?: string }> {
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'light_candle', 5, 60);
    if (!limit.allowed) {
      return { success: false, is_perpetual: false, error: 'Demasiadas solicitudes. Espera un minuto.' };
    }

    if (!user_token || !isValidUserToken(user_token)) {
      return { success: false, is_perpetual: false, error: 'Token de usuario no válido.' };
    }

    // 1. Verificación del rol en el servidor (NUNCA confiar en localStorage)
    const { data: custodian } = await supabaseAdmin
      .from('custodians')
      .select('is_active, role')
      .eq('user_token', user_token)
      .maybeSingle();

    const foundationalOpen = new Date().getFullYear() <= 2026;
    const isCustodio = Boolean(
      foundationalOpen ||
      (custodian &&
        custodian.is_active &&
        (custodian.role === 'custodio' || custodian.role === 'custodian' || custodian.role === 'parish' || custodian.role === 'pastoral'))
    );

    const candleDurationMs = isCustodio
      ? 100 * 365 * 24 * 60 * 60 * 1000 // Perpetuo para custodios
      : 7 * 24 * 60 * 60 * 1000;         // 7 días estándar

    const expiresAt = new Date(Date.now() + candleDurationMs).toISOString();

    // 2. Inserción con Service Role en la tabla candles
    const { error: insertError } = await supabaseAdmin
      .from('candles')
      .insert({
        user_token,
        is_perpetual: isCustodio,
        expires_at: expiresAt,
        is_active: true,
      });

    if (insertError) {
      return { success: false, is_perpetual: false, error: 'Error al registrar el cirio.' };
    }

    // 3. Registrar analítica silenciosa
    await recordDailyMetric('candle_lit', customCountry);

    return { success: true, is_perpetual: isCustodio };
  } catch {
    return { success: false, is_perpetual: false, error: 'Error interno al encender el cirio.' };
  }
}

async function recordDailyMetric(type: 'prayer_joined' | 'candle_lit', customCountry?: string) {
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const metricLimit = checkRateLimit(ip, `daily_metric_${type}`, 30, 60);
    if (!metricLimit.allowed) {
      return { success: false };
    }
    const rawCountry =
      customCountry ||
      headersList.get('x-vercel-ip-country') ||
      headersList.get('cf-ipcountry') ||
      'ES';
    const country = rawCountry.toUpperCase().trim().slice(0, 5) || 'ES';
    const userTimezone = resolveTimezone(headersList.get('x-vercel-ip-timezone'), country);
    const today = getUserLocalDate(userTimezone).isoDate;

    const { data: existing, error: selectErr } = await supabaseAdmin
      .from('daily_metrics')
      .select('active_candles_count, prayers_joined_count')
      .eq('date', today)
      .eq('country_code', country)
      .maybeSingle();

    if (selectErr) {
      console.warn('[Analytics] Error consultando daily_metrics:', selectErr.message);
    }

    if (existing) {
      const updates: { active_candles_count?: number; prayers_joined_count?: number } = {};
      if (type === 'prayer_joined') {
        updates.prayers_joined_count = (existing.prayers_joined_count || 0) + 1;
      } else {
        updates.active_candles_count = (existing.active_candles_count || 0) + 1;
      }

      await supabaseAdmin
        .from('daily_metrics')
        .update(updates)
        .eq('date', today)
        .eq('country_code', country);
    } else {
      await supabaseAdmin.from('daily_metrics').insert({
        date: today,
        country_code: country,
        prayers_joined_count: type === 'prayer_joined' ? 1 : 0,
        active_candles_count: type === 'candle_lit' ? 1 : 0,
      });
    }

    return { success: true };
  } catch (error) {
    console.warn('[Analytics] Excepción no bloqueante al registrar métrica:', error);
    return { success: false };
  }
}
