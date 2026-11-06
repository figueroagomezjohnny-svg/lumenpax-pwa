/**
 * Mapa de audios corales del Santo Rosario.
 *
 * Estructura física en disco:
 *   public/audio/rosario/<locale>/<key>.mp3
 *
 *   <locale> ∈ es | en | pt | it | fr | pl | de | tl | ko | vi | ml | id | sw | hr | ht | la
 *
 * Las claves coinciden exactamente con las definidas en scripts/rosary-texts.json.
 * Cada oración se reproduce como un archivo corto y se encadena a la siguiente cuenta.
 * Si el archivo del idioma no existe, se intenta con la versión en latín (`la`);
 * si tampoco existe, el reproductor se silencia con elegancia sin detener la oración táctil.
 */

export const AUDIO_BASE_PATH = '/audio/rosario';

export const AUDIO_LOCALES = [
  'es',
  'en',
  'pt',
  'it',
  'fr',
  'pl',
  'de',
  'tl',
  'ko',
  'vi',
  'ml',
  'id',
  'sw',
  'hr',
  'ht',
  'la',
] as const;
export type AudioLocale = (typeof AUDIO_LOCALES)[number];

/** Claves canónicas del Santo Rosario, Coronilla y Catecismo según scripts/rosary-texts.json */
export type RosaryCanonicalAudioKey =
  | 'signum_crucis'
  | 'credo'
  | 'pater_noster'
  | 'ave_maria'
  | 'gloria'
  | 'fatima_jaculatory'
  | 'salve_regina'
  | 'mystery_joyful_1'
  | 'mystery_joyful_2'
  | 'mystery_joyful_3'
  | 'mystery_joyful_4'
  | 'mystery_joyful_5'
  | 'mystery_sorrowful_1'
  | 'mystery_sorrowful_2'
  | 'mystery_sorrowful_3'
  | 'mystery_sorrowful_4'
  | 'mystery_sorrowful_5'
  | 'mystery_glorious_1'
  | 'mystery_glorious_2'
  | 'mystery_glorious_3'
  | 'mystery_glorious_4'
  | 'mystery_glorious_5'
  | 'mystery_luminous_1'
  | 'mystery_luminous_2'
  | 'mystery_luminous_3'
  | 'mystery_luminous_4'
  | 'mystery_luminous_5'
  | 'guardian_angel'
  | 'act_of_contrition'
  | 'angelus'
  | 'anima_christi'
  | 'veni_sancte_spiritus'
  | 'sub_tuum_praesidium'
  | 'padre_eterno'
  | 'por_su_dolorosa_pasion'
  | 'santo_dios'
  | 'misericordia_opening'
  | 'misericordia_blood_water'
  | 'misericordia_conclusion';

/** Identificadores de oración usados por el Rosario y Catecismo (canónicos + alias). */
export type PrayerAudioKey =
  | RosaryCanonicalAudioKey
  | 'signOfCross'
  | 'creed'
  | 'ourFather'
  | 'hailMary'
  | 'gloryBe'
  | 'fatima'
  | 'salveRegina'
  | 'litany'
  | 'gloria_patri'
  | 'guardian_angel'
  | 'act_of_contrition'
  | 'angelus'
  | 'anima_christi'
  | 'veni_sancte_spiritus'
  | 'sub_tuum_praesidium'
  | 'padre_eterno'
  | 'por_su_dolorosa_pasion'
  | 'santo_dios'
  | 'chaplet_eternal_father'
  | 'chaplet_sorrowful_passion'
  | 'chaplet_holy_god'
  | 'misericordia_opening'
  | 'misericordia_blood_water'
  | 'misericordia_conclusion'
  | 'psalm_91'
  | 'psalm_23'
  | 'psalm_51'
  | 'psalm_121'
  | 'psalm_130';

/** Nombre de archivo .mp3 exacto esperado para cada clave. */
export const AUDIO_FILES: Record<PrayerAudioKey, string> = {
  // Claves canónicas exactas de scripts/rosary-texts.json y Catecismo
  signum_crucis: 'signum_crucis.mp3',
  credo: 'credo.mp3',
  pater_noster: 'pater_noster.mp3',
  ave_maria: 'ave_maria.mp3',
  gloria: 'gloria.mp3',
  gloria_patri: 'gloria.mp3',
  fatima_jaculatory: 'fatima_jaculatory.mp3',
  salve_regina: 'salve_regina.mp3',
  guardian_angel: 'guardian_angel.mp3',
  act_of_contrition: 'act_of_contrition.mp3',
  angelus: 'angelus.mp3',
  anima_christi: 'anima_christi.mp3',
  veni_sancte_spiritus: 'veni_sancte_spiritus.mp3',
  sub_tuum_praesidium: 'sub_tuum_praesidium.mp3',

  // Coronilla de la Divina Misericordia
  padre_eterno: 'padre_eterno.mp3',
  por_su_dolorosa_pasion: 'por_su_dolorosa_pasion.mp3',
  santo_dios: 'santo_dios.mp3',
  chaplet_eternal_father: 'padre_eterno.mp3',
  chaplet_sorrowful_passion: 'por_su_dolorosa_pasion.mp3',
  chaplet_holy_god: 'santo_dios.mp3',
  misericordia_opening: 'misericordia_opening.mp3',
  misericordia_blood_water: 'misericordia_blood_water.mp3',
  misericordia_conclusion: 'misericordia_conclusion.mp3',

  // Salmos de Consuelo y Protección
  psalm_91: 'psalm_91.mp3',
  psalm_23: 'psalm_23.mp3',
  psalm_51: 'psalm_51.mp3',
  psalm_121: 'psalm_121.mp3',
  psalm_130: 'psalm_130.mp3',

  // Misterios
  mystery_joyful_1: 'mystery_joyful_1.mp3',
  mystery_joyful_2: 'mystery_joyful_2.mp3',
  mystery_joyful_3: 'mystery_joyful_3.mp3',
  mystery_joyful_4: 'mystery_joyful_4.mp3',
  mystery_joyful_5: 'mystery_joyful_5.mp3',
  mystery_sorrowful_1: 'mystery_sorrowful_1.mp3',
  mystery_sorrowful_2: 'mystery_sorrowful_2.mp3',
  mystery_sorrowful_3: 'mystery_sorrowful_3.mp3',
  mystery_sorrowful_4: 'mystery_sorrowful_4.mp3',
  mystery_sorrowful_5: 'mystery_sorrowful_5.mp3',
  mystery_glorious_1: 'mystery_glorious_1.mp3',
  mystery_glorious_2: 'mystery_glorious_2.mp3',
  mystery_glorious_3: 'mystery_glorious_3.mp3',
  mystery_glorious_4: 'mystery_glorious_4.mp3',
  mystery_glorious_5: 'mystery_glorious_5.mp3',
  mystery_luminous_1: 'mystery_luminous_1.mp3',
  mystery_luminous_2: 'mystery_luminous_2.mp3',
  mystery_luminous_3: 'mystery_luminous_3.mp3',
  mystery_luminous_4: 'mystery_luminous_4.mp3',
  mystery_luminous_5: 'mystery_luminous_5.mp3',

  // Alias para retrocompatibilidad
  signOfCross: 'signum_crucis.mp3',
  creed: 'credo.mp3',
  ourFather: 'pater_noster.mp3',
  hailMary: 'ave_maria.mp3',
  gloryBe: 'gloria.mp3',
  fatima: 'fatima_jaculatory.mp3',
  salveRegina: 'salve_regina.mp3',
  litany: 'litany.mp3',
};

export type MysteryType = 'joyful' | 'sorrowful' | 'glorious' | 'luminous';

export function mysteryAudioKey(type: MysteryType, n: number): PrayerAudioKey {
  return `mystery_${type}_${n}` as PrayerAudioKey;
}

/** URL de un archivo de audio concreto: /audio/rosario/${locale}/${key}.mp3 */
export function audioUrl(locale: string, key: PrayerAudioKey): string {
  const filename = AUDIO_FILES[key] || `${key}.mp3`;
  return `${AUDIO_BASE_PATH}/${locale}/${filename}`;
}

/**
 * Candidatos en orden de preferencia: idioma seleccionado → latín eclesiástico → inglés.
 * (Duplicados eliminados.)
 */
export function audioCandidates(locale: string, key: PrayerAudioKey): string[] {
  const list = locale === 'la' ? ['la', 'en'] : [locale, 'la', 'en'];
  return Array.from(new Set(list)).map((l) => audioUrl(l, key));
}

// ── Registro de archivos inexistentes (en memoria) ─────────────────────────
const missing = new Set<string>();

export const markAudioMissing = (url: string) => {
  missing.add(url);
};

export const isAudioMissing = (url: string) => missing.has(url);

/** Primer candidato que aún no se ha marcado como inexistente, o null. */
export function nextAvailableAudio(locale: string, key: PrayerAudioKey): string | null {
  return audioCandidates(locale, key).find((u) => !missing.has(u)) ?? null;
}
