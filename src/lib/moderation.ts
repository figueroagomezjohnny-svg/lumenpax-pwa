/**
 * LumenPax - Motor de Normalización Anti-Evasión y Moderación Semántica
 * Diseñado para proteger la caridad y solemnidad del altar comunitario
 * Soporta Español, Inglés, Portugués, Italiano, Francés y Polaco (+ Latín)
 */

export interface ModerationResult {
  isValid: boolean;
  reason?: 'prohibited_term' | 'malicious_intent' | 'ai_moderation_flag' | 'empty_content';
  matchedTerm?: string;
  localizedMessage: string;
}

export const LOCALIZED_MODERATION_WARNINGS: Record<string, string> = {
  es: 'Para preservar la solemnidad y caridad de este espacio, te pedimos revisar tu petición. Las expresiones ofensivas o malintencionadas no están permitidas en el altar.',
  en: 'To preserve the solemnity and charity of this space, please review your petition. Offensive expressions or ill intentions are not permitted at the altar.',
  pt: 'Para preservar a solenidade e caridade deste espaço, pedimos que reveja a sua petição. Expressões ofensivas ou mal-intencionadas não são permitidas no altar.',
  it: 'Per preservare la solennità e la carità di questo spazio, ti chiediamo di rivedere la tua richiesta. Le espressioni offensive o malevole non sono permesse all\'altare.',
  fr: 'Pour préserver la solennité et la charité de cet espace, nous vous demandons de revoir votre intention. Les expressions offensantes ou malveillantes ne sont pas permises sur l\'autel.',
  pl: 'Aby zachować powagę i miłosierdzie tej przestrzeni, prosimy o zweryfikowanie swojej intencji. Obraźliwe lub złośliwe wyrażenia nie są dozwolone na ołtarzu.',
  la: 'Ad huius spatii sollemnitatem caritatemque servandam, quaesumus preces tuas recognoscas. Dicta contumeliosa aut malevola ad altare non admittuntur.',
};

/**
 * 1. Motor de Normalización Anti-Evasión
 * Transforma intentos de ofuscación ("p e n e", "p.e.n.e", "p3n3", "peeeeneee")
 * a su forma base para un análisis lingüístico preciso.
 */
export function normalizeTextForModeration(input: string): {
  normalizedWords: string;
  collapsedText: string;
  dedupedCollapsed: string;
} {
  if (!input) {
    return { normalizedWords: '', collapsedText: '', dedupedCollapsed: '' };
  }

  // 1. Minúsculas
  let text = input.toLowerCase();

  // 2. Descomponer y eliminar diacríticos / tildes
  text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // 3. Sustitución de homoglifos y leetspeak comunes
  const leetMap: Record<string, string> = {
    '@': 'a',
    '4': 'a',
    '^': 'a',
    '8': 'b',
    '3': 'e',
    '€': 'e',
    '&': 'e',
    '1': 'i',
    '!': 'i',
    '|': 'i',
    '¡': 'i',
    '0': 'o',
    '*': 'o',
    '$': 's',
    '5': 's',
    '§': 's',
    '7': 't',
    '+': 't',
    '2': 'z',
    'vv': 'w',
  };

  // Sustituir cadenas de más de 1 caracter primero
  text = text.replace(/vv/g, 'w');

  // Sustituir caracteres individuales
  let substituted = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    substituted += leetMap[ch] !== undefined ? leetMap[ch] : ch;
  }

  // 4. Compactación de letras separadas por espacios o puntuación aislada (ej: "p e n e" -> "pene", "f.u.c.k" -> "fuck")
  const unspacedWords = substituted
    .replace(/(?<=\b[a-z0-9])\s+(?=[a-z0-9]\b)/gi, '')
    .replace(/(?<=\b[a-z0-9])[._\-~*#/\\]+(?=[a-z0-9]\b)/gi, '');

  // 5. Versión colapsada: sólo letras a-z continuas (elimina todo signo de puntuación y espacios)
  const collapsedText = substituted.replace(/[^a-z]/g, '');

  // 6. Deduplicación de repeticiones continuas de 3 o más letras (ej: "peeeeeneee" -> "pene", "fuuuck" -> "fuck")
  const dedupedCollapsed = collapsedText.replace(/(.)\1{2,}/g, '$1');

  return {
    normalizedWords: unspacedWords,
    collapsedText,
    dedupedCollapsed,
  };
}

/**
 * Diccionario de términos prohibidos, obscenos y denigrantes (6 idiomas litúrgicos)
 */
const PROHIBITED_ROOTS: { root: string; matchType: 'exact_word' | 'contains' }[] = [
  // =========================================================================
  // --- ESPAÑOL: UNIVERSAL Y ANATÓMICO ---
  // =========================================================================
  { root: 'pene', matchType: 'contains' },
  { root: 'vagina', matchType: 'contains' },
  { root: 'verga', matchType: 'contains' },
  { root: 'vergon', matchType: 'contains' },
  { root: 'vergota', matchType: 'contains' },
  { root: 'careverga', matchType: 'contains' },
  { root: 'puta', matchType: 'contains' },
  { root: 'puto', matchType: 'contains' },
  { root: 'putita', matchType: 'contains' },
  { root: 'puton', matchType: 'contains' },
  { root: 'putiza', matchType: 'contains' },
  { root: 'putamadre', matchType: 'contains' },
  { root: 'mierda', matchType: 'contains' },
  { root: 'cabron', matchType: 'contains' },
  { root: 'cabrona', matchType: 'contains' },
  { root: 'cabronazo', matchType: 'contains' },
  { root: 'maricon', matchType: 'contains' },
  { root: 'marica', matchType: 'exact_word' },
  { root: 'follar', matchType: 'contains' },
  { root: 'hdp', matchType: 'exact_word' },
  { root: 'hijodeputa', matchType: 'contains' },
  { root: 'hijoputa', matchType: 'contains' },
  { root: 'hijueputa', matchType: 'contains' },
  { root: 'violador', matchType: 'contains' },
  { root: 'pedofilo', matchType: 'contains' },
  { root: 'pornografia', matchType: 'contains' },
  { root: 'porno', matchType: 'exact_word' },
  { root: 'chupame', matchType: 'contains' },
  { root: 'chupala', matchType: 'contains' },
  { root: 'mamada', matchType: 'exact_word' },

  // =========================================================================
  // --- ESPAÑOL: ESPAÑA (CASTELLANO) ---
  // =========================================================================
  { root: 'polla', matchType: 'exact_word' },
  { root: 'pollon', matchType: 'contains' },
  { root: 'gilipollas', matchType: 'contains' },
  { root: 'gilipuertas', matchType: 'contains' },
  { root: 'soplapollas', matchType: 'contains' },
  { root: 'chupapollas', matchType: 'contains' },
  { root: 'coño', matchType: 'contains' },
  { root: 'cono', matchType: 'exact_word' },
  { root: 'chocho', matchType: 'exact_word' },
  { root: 'chochamen', matchType: 'contains' },
  { root: 'chochete', matchType: 'contains' },
  { root: 'cipote', matchType: 'contains' },
  { root: 'capullo', matchType: 'contains' },
  { root: 'capulla', matchType: 'contains' },
  { root: 'subnormal', matchType: 'contains' },
  { root: 'tocapelotas', matchType: 'contains' },
  { root: 'tocacojones', matchType: 'contains' },
  { root: 'tocahuevos', matchType: 'contains' },
  { root: 'cojon', matchType: 'exact_word' },
  { root: 'cojones', matchType: 'contains' },
  { root: 'parguela', matchType: 'contains' },
  { root: 'tontolaba', matchType: 'contains' },
  { root: 'tontolculo', matchType: 'contains' },
  { root: 'tontodelbote', matchType: 'contains' },
  { root: 'pringao', matchType: 'exact_word' },
  { root: 'pringado', matchType: 'exact_word' },
  { root: 'hostiaputa', matchType: 'contains' },
  { root: 'cagondios', matchType: 'contains' },
  { root: 'cagodios', matchType: 'contains' },
  { root: 'jodete', matchType: 'contains' },
  { root: 'joder', matchType: 'exact_word' },

  // =========================================================================
  // --- ESPAÑOL: MÉXICO ---
  // =========================================================================
  { root: 'chingar', matchType: 'contains' },
  { root: 'chingada', matchType: 'contains' },
  { root: 'chingado', matchType: 'contains' },
  { root: 'chingader', matchType: 'contains' },
  { root: 'chingon', matchType: 'exact_word' },
  { root: 'chingonazo', matchType: 'contains' },
  { root: 'chingaquedito', matchType: 'contains' },
  { root: 'chinga', matchType: 'exact_word' },
  { root: 'chsm', matchType: 'exact_word' },
  { root: 'hdtpm', matchType: 'exact_word' },
  { root: 'pendejo', matchType: 'contains' },
  { root: 'pendeja', matchType: 'contains' },
  { root: 'pendejada', matchType: 'contains' },
  { root: 'pinche', matchType: 'exact_word' },
  { root: 'pinches', matchType: 'exact_word' },
  { root: 'culero', matchType: 'contains' },
  { root: 'culera', matchType: 'contains' },
  { root: 'culerada', matchType: 'contains' },
  { root: 'panocha', matchType: 'contains' },
  { root: 'panochon', matchType: 'contains' },
  { root: 'joto', matchType: 'exact_word' },
  { root: 'jotos', matchType: 'exact_word' },
  { root: 'chaquetero', matchType: 'contains' },
  { root: 'ojete', matchType: 'contains' },

  // =========================================================================
  // --- ESPAÑOL: RÍO DE LA PLATA (ARGENTINA / URUGUAY / PARAGUAY) ---
  // =========================================================================
  { root: 'pija', matchType: 'contains' },
  { root: 'pijudo', matchType: 'contains' },
  { root: 'poronga', matchType: 'contains' },
  { root: 'chota', matchType: 'exact_word' },
  { root: 'choto', matchType: 'exact_word' },
  { root: 'concha', matchType: 'exact_word' },
  { root: 'conchudo', matchType: 'contains' },
  { root: 'conchuda', matchType: 'contains' },
  { root: 'conchetumadre', matchType: 'contains' },
  { root: 'pelotudo', matchType: 'contains' },
  { root: 'pelotuda', matchType: 'contains' },
  { root: 'forro', matchType: 'exact_word' },
  { root: 'forra', matchType: 'exact_word' },
  { root: 'forrazo', matchType: 'contains' },
  { root: 'garchar', matchType: 'contains' },
  { root: 'garca', matchType: 'exact_word' },
  { root: 'orto', matchType: 'exact_word' },
  { root: 'culoroto', matchType: 'contains' },
  { root: 'sorete', matchType: 'contains' },
  { root: 'mogolico', matchType: 'contains' },
  { root: 'trolo', matchType: 'exact_word' },
  { root: 'trola', matchType: 'exact_word' },

  // =========================================================================
  // --- ESPAÑOL: CHILE ---
  // =========================================================================
  { root: 'pichula', matchType: 'contains' },
  { root: 'culiao', matchType: 'contains' },
  { root: 'culia', matchType: 'exact_word' },
  { root: 'culear', matchType: 'contains' },
  { root: 'aweonao', matchType: 'contains' },
  { root: 'aweonada', matchType: 'contains' },
  { root: 'aweonado', matchType: 'contains' },
  { root: 'conchetumare', matchType: 'contains' },
  { root: 'reconchetumare', matchType: 'contains' },
  { root: 'ctm', matchType: 'exact_word' },
  { root: 'chupalo', matchType: 'contains' },
  { root: 'chupapico', matchType: 'contains' },
  { root: 'carepico', matchType: 'contains' },
  { root: 'fleto', matchType: 'exact_word' },

  // =========================================================================
  // --- ESPAÑOL: COLOMBIA Y VENEZUELA ---
  // =========================================================================
  { root: 'carechimba', matchType: 'contains' },
  { root: 'gonorrea', matchType: 'contains' },
  { root: 'malparido', matchType: 'contains' },
  { root: 'malparida', matchType: 'contains' },
  { root: 'pirobo', matchType: 'contains' },
  { root: 'piroba', matchType: 'contains' },
  { root: 'culicagado', matchType: 'contains' },
  { root: 'huevon', matchType: 'contains' },
  { root: 'guevon', matchType: 'contains' },
  { root: 'caremonda', matchType: 'contains' },
  { root: 'mamaguevo', matchType: 'contains' },
  { root: 'mamahuevo', matchType: 'contains' },
  { root: 'chucha', matchType: 'contains' },
  { root: 'coñazo', matchType: 'contains' },
  { root: 'conazo', matchType: 'contains' },
  { root: 'mardito', matchType: 'contains' },
  { root: 'pajuo', matchType: 'contains' },
  { root: 'pajua', matchType: 'contains' },
  { root: 'jalabolas', matchType: 'contains' },

  // =========================================================================
  // --- ESPAÑOL: PERÚ, ECUADOR Y BOLIVIA ---
  // =========================================================================
  { root: 'conchatumadre', matchType: 'contains' },
  { root: 'conchasumadre', matchType: 'contains' },
  { root: 'chuchamadre', matchType: 'contains' },
  { root: 'csm', matchType: 'exact_word' },
  { root: 'ptm', matchType: 'exact_word' },
  { root: 'pinga', matchType: 'contains' },
  { root: 'chupapinga', matchType: 'contains' },
  { root: 'carepinga', matchType: 'contains' },
  { root: 'cojudo', matchType: 'contains' },
  { root: 'cojuda', matchType: 'contains' },
  { root: 'cojudez', matchType: 'contains' },
  { root: 'rosquete', matchType: 'exact_word' },

  // =========================================================================
  // --- ESPAÑOL: CARIBE Y CENTROAMÉRICA (RD, PR, CUBA, CA) ---
  // =========================================================================
  { root: 'mamabicho', matchType: 'contains' },
  { root: 'chupabicho', matchType: 'contains' },
  { root: 'lambebicho', matchType: 'contains' },
  { root: 'carebicho', matchType: 'contains' },
  { root: 'mamañema', matchType: 'contains' },
  { root: 'mamanema', matchType: 'contains' },
  { root: 'totico', matchType: 'contains' },
  { root: 'singar', matchType: 'contains' },
  { root: 'singao', matchType: 'contains' },
  { root: 'singada', matchType: 'contains' },
  { root: 'cerote', matchType: 'contains' },
  { root: 'pizado', matchType: 'contains' },
  { root: 'carepicha', matchType: 'contains' },
  { root: 'playo', matchType: 'exact_word' },
  { root: 'bugarron', matchType: 'contains' },

  // =========================================================================
  // --- ESPAÑOL: USA / SPANGLISH / FRONTERIZO ---
  // =========================================================================
  { root: 'fokin', matchType: 'exact_word' },
  { root: 'foquin', matchType: 'exact_word' },
  { root: 'fak', matchType: 'exact_word' },
  { root: 'fuk', matchType: 'exact_word' },
  { root: 'madarfaker', matchType: 'contains' },
  { root: 'asjol', matchType: 'contains' },
  { root: 'lepero', matchType: 'exact_word' },

  // --- INGLÉS ---
  { root: 'fuck', matchType: 'contains' },
  { root: 'fucking', matchType: 'contains' },
  { root: 'fucker', matchType: 'contains' },
  { root: 'shit', matchType: 'contains' },
  { root: 'bullshit', matchType: 'contains' },
  { root: 'bitch', matchType: 'contains' },
  { root: 'cunt', matchType: 'contains' },
  { root: 'dick', matchType: 'exact_word' },
  { root: 'dickhead', matchType: 'contains' },
  { root: 'cock', matchType: 'exact_word' },
  { root: 'cocksucker', matchType: 'contains' },
  { root: 'pussy', matchType: 'contains' },
  { root: 'asshole', matchType: 'contains' },
  { root: 'motherfucker', matchType: 'contains' },
  { root: 'whore', matchType: 'contains' },
  { root: 'slut', matchType: 'contains' },
  { root: 'faggot', matchType: 'contains' },
  { root: 'nigger', matchType: 'contains' },
  { root: 'nigga', matchType: 'contains' },
  { root: 'penis', matchType: 'contains' },
  { root: 'blowjob', matchType: 'contains' },
  { root: 'dildo', matchType: 'contains' },
  { root: 'porn', matchType: 'exact_word' },
  { root: 'porno', matchType: 'exact_word' },
  { root: 'twat', matchType: 'contains' },
  { root: 'wanker', matchType: 'contains' },

  // --- PORTUGUÉS ---
  { root: 'caralho', matchType: 'contains' },
  { root: 'foda', matchType: 'exact_word' },
  { root: 'foder', matchType: 'contains' },
  { root: 'porra', matchType: 'exact_word' },
  { root: 'buceta', matchType: 'contains' },
  { root: 'filhodaputa', matchType: 'contains' },
  { root: 'viado', matchType: 'exact_word' },
  { root: 'bicha', matchType: 'exact_word' },
  { root: 'piroca', matchType: 'contains' },
  { root: 'arrombado', matchType: 'contains' },
  { root: 'paneleiro', matchType: 'contains' },
  { root: 'merda', matchType: 'contains' },

  // --- ITALIANO ---
  { root: 'cazzo', matchType: 'contains' },
  { root: 'vaffanculo', matchType: 'contains' },
  { root: 'fanculo', matchType: 'contains' },
  { root: 'troia', matchType: 'exact_word' },
  { root: 'puttana', matchType: 'contains' },
  { root: 'stronzo', matchType: 'contains' },
  { root: 'stronza', matchType: 'contains' },
  { root: 'figa', matchType: 'exact_word' },
  { root: 'coglione', matchType: 'contains' },
  { root: 'coglioni', matchType: 'contains' },
  { root: 'pompinaro', matchType: 'contains' },
  { root: 'pompino', matchType: 'contains' },
  { root: 'zoccola', matchType: 'contains' },
  { root: 'frocio', matchType: 'contains' },
  { root: 'porcodio', matchType: 'contains' },

  // --- FRANCÉS ---
  { root: 'putain', matchType: 'contains' },
  { root: 'connard', matchType: 'contains' },
  { root: 'connasse', matchType: 'contains' },
  { root: 'salope', matchType: 'contains' },
  { root: 'encule', matchType: 'contains' },
  { root: 'enculer', matchType: 'contains' },
  { root: 'bite', matchType: 'exact_word' },
  { root: 'couille', matchType: 'contains' },
  { root: 'nique', matchType: 'contains' },
  { root: 'niquer', matchType: 'contains' },
  { root: 'trouducul', matchType: 'contains' },
  { root: 'tagueule', matchType: 'contains' },
  { root: 'salaud', matchType: 'contains' },

  // --- POLACO ---
  { root: 'kurwa', matchType: 'contains' },
  { root: 'chuj', matchType: 'contains' },
  { root: 'huj', matchType: 'contains' },
  { root: 'pizda', matchType: 'contains' },
  { root: 'jebac', matchType: 'contains' },
  { root: 'jebany', matchType: 'contains' },
  { root: 'pierdolic', matchType: 'contains' },
  { root: 'skurwysyn', matchType: 'contains' },
  { root: 'kutas', matchType: 'contains' },
  { root: 'spierdalaj', matchType: 'contains' },
  { root: 'gowno', matchType: 'contains' },
  { root: 'dziwka', matchType: 'contains' },
  { root: 'cipa', matchType: 'contains' },
];

/**
 * 2. Filtro Semántico (Contexto Malicioso y Deseos de Daño a Terceros)
 * Detecta maldiciones, rencores, deseos de muerte, accidentes o sufrimiento.
 */
const MALICIOUS_SEMANTIC_PATTERNS: RegExp[] = [
  // Español (España, USA, Latinoamérica):
  /(que|ojala|espero\s+que|deseo\s+que|quiero\s+que)\s+((se|te|os|les|le)?\s*)?(muera[sn]?|pudra[sn]?|vaya[sn]?\s+mal|sufra[sn]?|reviente[sn]?|pase\s+algo\s+malo|arruine[sn]?|fracase[sn]?|maten|estrelle[sn]?|(le\s+)?de\s+(cancer|un\s+infarto|un\s+tiro))/i,
  /(muere(te)?|mueran(se)?|pudrete|pudranse|te\s+voy\s+a\s+matar|voy\s+a\s+matar)/i,
  /(maldigo\s+a|maldicion\s+(para|sobre)|arruina(le)?\s+la\s+vida|que\s+le\s+de\s+un\s+(infarto|derrame|paro)|que\s+lo\s+atropellen|venganza\s+contra)/i,
  /(muerte\s+a|quiero\s+que\s+(muera|sufra|pague)|que\s+arda\s+en\s+el\s+infierno|castiga\s+y\s+destruye\s+a)/i,
  /(te\s+odio|lo\s+odio|la\s+odio|ojala\s+desaparezca|deseo\s+la\s+muerte\s+de)/i,
  /(chinga\s+tu\s+madre|chsm|vete\s+a\s+la\s+chingada|hijo\s+de\s+tu\s+puta\s+madre|hdtpm)/i,
  /(la\s+concha\s+de\s+tu\s+(madre|hermana|lora)|andate\s+a\s+la\s+concha|hijo\s+de\s+(re\s*)?mil\s+putas)/i,
  /(me\s+cago\s+en\s+(dios|la\s+hostia|la\s+virgen|tus\s+muertos|tu\s+madre)|cago\s+en\s+dios)/i,
  /(conchetumadre|conchetumare|conchatumadre|conchasumadre|chuchamadre)/i,
  /(coño\s+de\s+tu\s+madre|mamag[uü]evo|chupame\s+la\s+(pija|verga|polla|pinga))/i,

  // Inglés
  /(hope|wish|want)\s+(you|he|she|they|them|him|her)\s+(die|dies|burn|rot|fail|suffer|drop\s+dead|burn\s+in\s+hell)/i,
  /(may\s+(he|she|they|you)\s+(die|rot|burn|suffer)|curse\s+(on|upon)|ruin\s+(their|his|her)\s+life|death\s+to|i\s+hope\s+bad\s+things\s+happen)/i,
  /(kill\s+(him|her|them|yourself)|die\s+in\s+a\s+fire|i\s+wish\s+death\s+upon)/i,

  // Portugués
  /(espero\s+que|tomara\s+que|desejo\s+que)\s+(morra|se\s+foda|sofra|apodreca|va\s+para\s+o\s+inferno|se\s+destrua)/i,
  /(amaldiço(o|ar)|morte\s+a|que\s+arruine\s+a\s+vida)/i,

  // Italiano
  /(spero\s+che|vorrei\s+che)\s+(muoia|soffra|crepi|vada\s+all\s*'?\s*inferno|fallisca|marcisca)/i,
  /(maledico|maledizione\s+su|morte\s+a|che\s+abbia\s+un\s+infarto)/i,

  // Francés
  /(j\s*'?\s*espere\s+qu\s*'?\s*(il|elle|ils|elles)\s+(meure|meurent|souffre|creve|brule\s+en\s+enfer))/i,
  /(je\s+maudis|mort\s+a|qu\s*'?\s*il\s+creve|qu\s*'?\s*elle\s+creve|souhaite\s+la\s+mort)/i,

  // Polaco
  /(niech|oby)\s+(umrze|zdechl|zdechla|zdechnie|cierpi|smazy\s+sie\s+w\s+piekle|zgnije)/i,
  /(przeklinam|smierc\s+dla|niech\s+zginie|zycze\s+smierci)/i,
];

/**
 * Validador principal determinista para el cliente y el servidor.
 */
export function validateIntention(
  title: string,
  description: string,
  locale = 'es'
): ModerationResult {
  const normLocale = (locale || 'es').toLowerCase().substring(0, 2);
  const localizedMessage =
    LOCALIZED_MODERATION_WARNINGS[normLocale] || LOCALIZED_MODERATION_WARNINGS.es;

  const combinedText = `${title || ''} ${description || ''}`.trim();

  if (!combinedText) {
    return {
      isValid: false,
      reason: 'empty_content',
      localizedMessage,
    };
  }

  // 1. Normalización anti-evasión
  const { normalizedWords, collapsedText, dedupedCollapsed } =
    normalizeTextForModeration(combinedText);

  // 2. Comprobación contra diccionario de términos prohibidos
  for (const item of PROHIBITED_ROOTS) {
    if (item.matchType === 'contains') {
      if (
        collapsedText.includes(item.root) ||
        dedupedCollapsed.includes(item.root)
      ) {
        return {
          isValid: false,
          reason: 'prohibited_term',
          matchedTerm: item.root,
          localizedMessage,
        };
      }
    } else {
      // Coincidencia de palabra exacta para evitar falsos positivos
      const wordRegex = new RegExp(`\\b${item.root}\\b`, 'i');
      if (wordRegex.test(normalizedWords)) {
        return {
          isValid: false,
          reason: 'prohibited_term',
          matchedTerm: item.root,
          localizedMessage,
        };
      }
    }
  }

  // 3. Comprobación semántica de intenciones maliciosas, maldiciones y deseos de daño
  for (const pattern of MALICIOUS_SEMANTIC_PATTERNS) {
    if (pattern.test(normalizedWords) || pattern.test(combinedText)) {
      return {
        isValid: false,
        reason: 'malicious_intent',
        localizedMessage,
      };
    }
  }

  return {
    isValid: true,
    localizedMessage,
  };
}

/**
 * Moderación semántica opcional del lado del servidor utilizando la API de Moderation de OpenAI
 * si se proporciona OPENAI_API_KEY. Si no está configurada, falla de forma segura
 * confiando en el motor NLP local de alta precisión.
 */
export async function checkServerSemanticModeration(
  text: string
): Promise<{ flagged: boolean; category?: string }> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return { flagged: false };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800); // 1.8 segundos límite estricto

    const res = await fetch('https://api.openai.com/v1/moderations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ input: text }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      return { flagged: false };
    }

    const data = await res.json();
    const result = data?.results?.[0];

    if (result && result.flagged) {
      return { flagged: true, category: 'openai_flagged' };
    }
  } catch {
    // Si la API falla o expira el tiempo límite, continuar con seguridad
  }

  return { flagged: false };
}
