"use server";

import { headers } from 'next/headers';
import { supabaseAdmin } from '@/lib/supabase/server';

/**
 * Registra eventos de oración anónimos y sin cookies en daily_metrics.
 * Cumple con RLS y la política estricta de privacidad de LumenPax.
 */
export async function trackNovenaStart(mode: 'solo' | 'rosario') {
  return recordDailyMetric('prayer_joined');
}

export async function trackPrayerJoined(customCountry?: string) {
  return recordDailyMetric('prayer_joined', customCountry);
}

export async function trackCandleLit(customCountry?: string) {
  return recordDailyMetric('candle_lit', customCountry);
}

async function recordDailyMetric(type: 'prayer_joined' | 'candle_lit', customCountry?: string) {
  try {
    const headersList = await headers();
    const rawCountry =
      customCountry ||
      headersList.get('x-vercel-ip-country') ||
      headersList.get('cf-ipcountry') ||
      'ES';
    const country = rawCountry.toUpperCase().trim().slice(0, 5) || 'ES';
    const today = new Date().toISOString().split('T')[0];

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
