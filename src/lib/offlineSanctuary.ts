/**
 * Re-exportación limpia para compatibilidad hacia atrás.
 * La fuente canónica es src/lib/offlineCache.ts ('lumenpax-sanctuary-v1').
 */

export {
  SANCTUARY_CACHE_NAME,
  SANCTUARY_CACHE_NAME as OFFLINE_CACHE_NAME,
  SANCTUARY_AUDIO_FILES,
  SANCTUARY_AUDIO_FILES as OFFLINE_AUDIO_FILES,
  saveSanctuaryOffline,
  checkSanctuaryOffline,
} from './offlineCache';

export type { SaveSanctuaryResult } from './offlineCache';
