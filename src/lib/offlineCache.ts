/**
 * Santuario sin Conexión (Offline Cache Utility)
 * 
 * Almacena en la Cache Storage API ('lumenpax-sanctuary-v1') las rutas
 * de oración y las pistas de audio disponibles para el locale activo.
 */

import { safeGetItem, safeSetItem } from '@/lib/safeStorage';

export const SANCTUARY_CACHE_NAME = 'lumenpax-sanctuary-v2.7-i18n-pure';

/** Lista canónica de pistas modulares requeridas por el Santuario */
export const SANCTUARY_AUDIO_FILES: string[] = [
  // Santo Rosario canónico
  'signum_crucis.mp3',
  'credo.mp3',
  'pater_noster.mp3',
  'ave_maria.mp3',
  'gloria.mp3',
  'fatima_jaculatory.mp3',
  'salve_regina.mp3',

  // Misterios Gozosos
  'mystery_joyful_1.mp3',
  'mystery_joyful_2.mp3',
  'mystery_joyful_3.mp3',
  'mystery_joyful_4.mp3',
  'mystery_joyful_5.mp3',

  // Misterios Dolorosos
  'mystery_sorrowful_1.mp3',
  'mystery_sorrowful_2.mp3',
  'mystery_sorrowful_3.mp3',
  'mystery_sorrowful_4.mp3',
  'mystery_sorrowful_5.mp3',

  // Misterios Gloriosos
  'mystery_glorious_1.mp3',
  'mystery_glorious_2.mp3',
  'mystery_glorious_3.mp3',
  'mystery_glorious_4.mp3',
  'mystery_glorious_5.mp3',

  // Misterios Luminosos
  'mystery_luminous_1.mp3',
  'mystery_luminous_2.mp3',
  'mystery_luminous_3.mp3',
  'mystery_luminous_4.mp3',
  'mystery_luminous_5.mp3',

  // Coronilla de la Divina Misericordia
  'padre_eterno.mp3',
  'por_su_dolorosa_pasion.mp3',
  'santo_dios.mp3',
  'misericordia_opening.mp3',
  'misericordia_blood_water.mp3',
  'misericordia_conclusion.mp3',

  // 12 Oraciones del Catecismo
  'guardian_angel.mp3',
  'act_of_contrition.mp3',
  'angelus.mp3',
  'anima_christi.mp3',
  'veni_sancte_spiritus.mp3',
  'sub_tuum_praesidium.mp3',

  // 5 Salmos de Refugio
  'psalm_91.mp3',
  'psalm_23.mp3',
  'psalm_51.mp3',
  'psalm_121.mp3',
  'psalm_130.mp3',
];

export interface SaveSanctuaryResult {
  success: boolean;
  cachedCount: number;
  totalCount: number;
}

/**
 * Guarda en la Cache Storage API ('lumenpax-sanctuary-v1') todas las pistas modulares
 * y vistas de oración para el idioma activo del usuario.
 */
export async function saveSanctuaryOffline(
  locale: string,
  onProgress?: (progressPercent: number) => void
): Promise<SaveSanctuaryResult | void> {
  // Early return exigido para entornos sin ventana o sin soporte de caches
  if (typeof window === 'undefined' || !('caches' in window)) return;

  const normLocale = (locale || 'es').toLowerCase().slice(0, 2);
  let cache: Cache;
  try {
    cache = await caches.open(SANCTUARY_CACHE_NAME);
  } catch {
    return { success: false, cachedCount: 0, totalCount: 0 };
  }

  // Rutas HTML de rezo, devocionario, intercesión y santoral
  const urls: string[] = [
    `/${normLocale}`,
    `/${normLocale}/rezo`,
    `/${normLocale}/devocionario`,
    `/${normLocale}/intercesion`,
    `/${normLocale}/santoral`,
  ];

  // Pistas de audio en el idioma del usuario
  for (const filename of SANCTUARY_AUDIO_FILES) {
    urls.push(`/audio/rosario/${normLocale}/${filename}`);
  }

  // Fallback en latín si aplica
  if (normLocale !== 'la') {
    urls.push('/audio/rosario/la/pater_noster.mp3');
    urls.push('/audio/rosario/la/ave_maria.mp3');
    urls.push('/audio/rosario/la/gloria.mp3');
    urls.push('/audio/rosario/la/salve_regina.mp3');
  }

  let cachedCount = 0;
  const total = urls.length;

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (res.ok) {
        await cache.put(url, res.clone());
        cachedCount++;
      }
    } catch {
      // Ignorar fallos de archivos individuales opcionales
    }

    if (onProgress) {
      const pct = Math.round(((i + 1) / total) * 100);
      onProgress(pct);
    }
  }

  safeSetItem(`lumenpax_offline_sanctuary_${normLocale}`, 'true');
  safeSetItem(`lumenpax_offline_sanctuary_ts_${normLocale}`, String(Date.now()));

  return { success: true, cachedCount, totalCount: total };
}

/**
 * Comprueba si el Santuario sin Conexión ya se encuentra guardado en el dispositivo.
 */
export async function checkSanctuaryOffline(locale: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  const normLocale = (locale || 'es').toLowerCase().slice(0, 2);

  try {
    const marked = safeGetItem(`lumenpax_offline_sanctuary_${normLocale}`) === 'true';
    const cache = await caches.open(SANCTUARY_CACHE_NAME);
    const match = await cache.match(`/audio/rosario/${normLocale}/ave_maria.mp3`);
    return Boolean(match || marked);
  } catch {
    return false;
  }
}
