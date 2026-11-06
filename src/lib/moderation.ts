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
  de: 'Um die Würde und Nächstenliebe dieses Ortes zu wahren, bitten wir dich, dein Anliegen zu überprüfen. Anstößige oder böswillige Ausdrücke sind am Altar nicht gestattet.',
  tl: 'Upang mapanatili ang kabanalan at pagmamahal sa espasyong ito, mangyaring suriin ang iyong kahilingan. Ang mga nakakasakit o masasamang pahayag ay hindi pinahihintulutan sa dambana.',
  ko: '이 공간의 거룩함과 애덕을 지키기 위해 청원 내용을 다시 확인해 주십시오. 모욕적이거나 악의적인 표현은 제단에서 허용되지 않습니다.',
  vi: 'Để giữ gìn sự trang nghiêm và đức bác ái của không gian thánh thiêng này, xin vui lòng xem lại lời cầu nguyện của bạn. Những ngôn từ xúc phạm hoặc ác ý không được phép trên bàn thờ.',
  ml: 'ഈ ഇടത്തിന്റെ പവിത്രതയും സ്നേഹവും കാത്തുസൂക്ഷിക്കുന്നതിനായി, ദയവായി നിങ്ങളുടെ നിയോഗം പുനഃപരിശോധിക്കുക. അപകീർത്തികരമോ ദുരുദ്ദേശ്യപരമോ ആയ വാക്കുകൾ അൾത്താരയിൽ അനുവദനീയമല്ല.',
  id: 'Demi menjaga kekhidmatan dan kasih di ruang suci ini, mohon tinjau kembali permohonan Anda. Ungkapan yang menyinggung atau berniat buruk tidak diperkenankan di altar.',
  sw: 'Ili kuhifadhi utakatifu na upendo wa mahali hapa, tafadhali kagua ombi lako. Maneno ya matusi au yenye nia mbaya hayaruhusiwi kwenye altare.',
  hr: 'Radi očuvanja svetosti i ljubavi ovog prostora, molimo vas da preispitate svoju molbu. Uvredljivi ili zlonamjerni izrazi nisu dopušteni na oltaru.',
  ht: 'Pou prezève solanite ak charite espas sa a, nou mande w revize demann ou an. Ekspresyon ofansif oswa ki gen move entansyon pa pèmèt sou lotèl la.',
  la: 'Ad huius spatii sollemnitatem caritatemque servandam, quaesumus preces tuas recognoscas. Dicta contumeliosa aut malevola ad altare non admittuntur.',
};

/** Límite estricto de caracteres analizados para neutralizar ataques ReDoS por saturación */
export const MAX_MODERATION_INPUT_LENGTH = 1500;

// Expresiones regulares de normalización pre-compiladas fuera de la función (inmunes a re-instanciación)
const DIACRITICS_REGEX = /[\u0300-\u036f]/g;
const VV_REGEX = /vv/g;
const UNSPACED_LETTERS_REGEX = /(?<=\b[a-z0-9])\s+(?=[a-z0-9]\b)/gi;
const UNSPACED_PUNCT_REGEX = /(?<=\b[a-z0-9])[._\-~*#/\\]+(?=[a-z0-9]\b)/gi;
const NON_ALPHA_REGEX = /[^\p{L}\p{M}]/gu;
const DEDUP_LETTERS_REGEX = /(.)\1{2,}/gu;

const LEET_MAP: Record<string, string> = {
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

  // 0. Acotar longitud máxima para blindar contra textos gigantescos / ReDoS
  const safeInput = input.length > MAX_MODERATION_INPUT_LENGTH 
    ? input.slice(0, MAX_MODERATION_INPUT_LENGTH) 
    : input;

  // 1. Minúsculas
  let text = safeInput.toLowerCase();

  // 2. Descomponer y eliminar diacríticos / tildes latinas preservando sílabas NFC (ej. Hangul/Malayalam)
  text = text.normalize('NFD').replace(DIACRITICS_REGEX, '').normalize('NFC');
  // Normalizar letra vietnamita đ -> d
  text = text.replace(/đ/g, 'd');

  // 3. Sustitución de homoglifos y leetspeak
  text = text.replace(VV_REGEX, 'w');

  let substituted = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    substituted += LEET_MAP[ch] !== undefined ? LEET_MAP[ch] : ch;
  }

  // 4. Compactación de letras separadas por espacios o puntuación aislada
  const unspacedWords = substituted
    .replace(UNSPACED_LETTERS_REGEX, '')
    .replace(UNSPACED_PUNCT_REGEX, '');

  // 5. Versión colapsada: sólo letras a-z continuas
  const collapsedText = substituted.replace(NON_ALPHA_REGEX, '');

  // 6. Deduplicación de repeticiones continuas de 3 o más letras
  const dedupedCollapsed = collapsedText.replace(DEDUP_LETTERS_REGEX, '$1');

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

  // --- ALEMÁN ---
  { root: 'arschloch', matchType: 'contains' },
  { root: 'hurensohn', matchType: 'contains' },
  { root: 'fotze', matchType: 'contains' },
  { root: 'schlampe', matchType: 'contains' },
  { root: 'scheisse', matchType: 'contains' },
  { root: 'scheiße', matchType: 'contains' },
  { root: 'wixxer', matchType: 'contains' },
  { root: 'wichser', matchType: 'contains' },
  { root: 'miststueck', matchType: 'contains' },
  { root: 'spast', matchType: 'exact_word' },
  { root: 'verpiss', matchType: 'contains' },
  { root: 'penner', matchType: 'exact_word' },

  // --- TAGALO / FILIPINO ---
  { root: 'putangina', matchType: 'contains' },
  { root: 'tangina', matchType: 'contains' },
  { root: 'gago', matchType: 'exact_word' },
  { root: 'gaga', matchType: 'exact_word' },
  { root: 'tarantado', matchType: 'contains' },
  { root: 'ulol', matchType: 'exact_word' },
  { root: 'punyeta', matchType: 'contains' },
  { root: 'bwisit', matchType: 'contains' },
  { root: 'buwisit', matchType: 'contains' },
  { root: 'pakyu', matchType: 'contains' },
  { root: 'pokpok', matchType: 'contains' },
  { root: 'burat', matchType: 'contains' },
  { root: 'puke', matchType: 'exact_word' },
  { root: 'titi', matchType: 'exact_word' },
  { root: 'leche', matchType: 'exact_word' },

  // --- INDONESIO (ID) ---
  { root: 'anjing', matchType: 'exact_word' },
  { root: 'bangsat', matchType: 'contains' },
  { root: 'bajingan', matchType: 'contains' },
  { root: 'kontol', matchType: 'contains' },
  { root: 'memek', matchType: 'contains' },
  { root: 'ngentot', matchType: 'contains' },
  { root: 'goblok', matchType: 'contains' },
  { root: 'tolol', matchType: 'exact_word' },
  { root: 'pelacur', matchType: 'contains' },
  { root: 'lonte', matchType: 'contains' },
  { root: 'jancok', matchType: 'contains' },
  { root: 'keparat', matchType: 'contains' },

  // --- SUAJILI (SW) ---
  { root: 'mkundu', matchType: 'contains' },
  { root: 'msenge', matchType: 'contains' },
  { root: 'malaya', matchType: 'exact_word' },
  { root: 'kuma', matchType: 'exact_word' },
  { root: 'kumamako', matchType: 'contains' },
  { root: 'mboo', matchType: 'exact_word' },
  { root: 'mpumbavu', matchType: 'contains' },
  { root: 'shenzi', matchType: 'contains' },

  // --- CROATA (HR) ---
  { root: 'kurac', matchType: 'contains' },
  { root: 'picka', matchType: 'contains' },
  { root: 'jebem', matchType: 'contains' },
  { root: 'jebote', matchType: 'contains' },
  { root: 'sranje', matchType: 'contains' },
  { root: 'govno', matchType: 'contains' },
  { root: 'peder', matchType: 'contains' },
  { root: 'kurva', matchType: 'contains' },
  { root: 'supak', matchType: 'contains' },

  // --- CRIOLLO HAITIANO (HT) ---
  { root: 'koko', matchType: 'exact_word' },
  { root: 'zozo', matchType: 'exact_word' },
  { root: 'bouzen', matchType: 'contains' },
  { root: 'masisi', matchType: 'contains' },
  { root: 'manmanw', matchType: 'contains' },
  { root: 'langet', matchType: 'contains' },

  // --- VIETNAMITA (VI) ---
  { root: 'duma', matchType: 'contains' },
  { root: 'ditme', matchType: 'contains' },
  { root: 'vaicalon', matchType: 'contains' },
  { root: 'concho', matchType: 'contains' },
  { root: 'khonnan', matchType: 'contains' },
  { root: 'matday', matchType: 'contains' },

  // --- COREANO (KO - Hangul) ---
  { root: '씨발', matchType: 'contains' },
  { root: '시발', matchType: 'contains' },
  { root: '병신', matchType: 'contains' },
  { root: '개새끼', matchType: 'contains' },
  { root: '미친놈', matchType: 'contains' },
  { root: '미친년', matchType: 'contains' },
  { root: '썅', matchType: 'contains' },
  { root: '좆', matchType: 'contains' },
  { root: '보지', matchType: 'contains' },
  { root: '자지', matchType: 'contains' },

  // --- MALAYALAM (ML) ---
  { root: 'തായോളി', matchType: 'contains' },
  { root: 'മൈര്', matchType: 'contains' },
  { root: 'പൂറി', matchType: 'contains' },
  { root: 'കുണ്ണ', matchType: 'contains' },
  { root: 'വേശ്യ', matchType: 'contains' },
];

/**
 * 2. Filtro Semántico (Contexto Malicioso y Deseos de Daño a Terceros)
 * Detecta maldiciones, rencores, deseos de muerte, accidentes o sufrimiento.
 */
const MALICIOUS_SEMANTIC_PATTERNS: RegExp[] = [
  // Español (España, USA, Latinoamérica):
  /(que|ojala|espero\s+que|deseo\s+que|quiero\s+que)\s+((se|te|os|les|le)?\s*)?(muera[sn]?|pudra[sn]?|vaya[sn]?\s+(muy\s+)?mal|sufra[sn]?|reviente[sn]?|pase\s+algo\s+malo|arruine[sn]?|fracase[sn]?|maten|estrelle[sn]?|(le\s+)?de\s+(cancer|un\s+infarto|un\s+tiro))/i,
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

  // Alemán
  /(ich\s+)?(hoffe|wuensche)\s+(dass|dir|ihm|ihr|euch|ihnen)\s+.*(stirbt|verreckt|leidet|zur\s+hoelle|in\s+der\s+hoelle)/i,
  /(verfluche|stirb|fahr\s+zur\s+hoelle|tod\s+fuer|tot\s+sehen)/i,

  // Tagalo / Filipino
  /(sana\s+)?(mamatay|masunog|mabulok|magdusa|maaksidente)\s+(ka|siya|sila|kayo)/i,
  /(isinusumpa|sumpain|mamatay\s+ka\s+na|papatayin|puksain)/i,

  // Indonesio (ID)
  /(semoga|mudah\s+mudahan|harap)\s+(dia|mereka|kamu|kau)\s+(mati|mampus|celaka|masuk\s+neraka|hancur|menderita)/i,
  /(kutuk|terkutuklah|mati\s+saja|bunuh\s+diri)/i,

  // Suajili (SW)
  /(natumai|naomba)\s+(afe|wafe|ateseke|achomeke\s+motoni|aangamie)/i,
  /(nalaani|laana\s+iwe\s+juu|kifo\s+kwa)/i,

  // Croata (HR)
  /(nadam\s+se\s+da\s+ce|neka)\s+(umrijeti|crknuti|gorjeti\s+u\s+paklu|patiti|propasti)/i,
  /(proklinjem|smrt\s+za|crkni)/i,

  // Criollo Haitiano (HT)
  /(mwen\s+espere|se\s+pou)\s+(li|yo|ou)\s+(mouri|boule\s+nan\s+lanfe|soufri|peri)/i,
  /(madichon\s+pou|lanmo\s+pou)/i,

  // Vietnamita (VI)
  /(mong\s+cho|cau\s+cho|hy\s+vong)\s+(no|chung\s+no|may|anh\s+ta|co\s+ta)\s+(chet\s+di|chet\s+som|xuong\s+dia\s+nguc|bi\s+tai\s+nan|tan\s+nat)/i,
  /(nguyen\s+rua|chet\s+tiet|di\s+chet\s+di|giet\s+chet)/i,

  // Coreano (KO)
  /(죽어버려|죽어라|뒤져라|지옥에\s*가라|망해라|저주한다|죽기를\s*바란다|벼락\s*맞아)/i,

  // Malayalam (ML)
  /(ചത്തുപോകട്ടെ|നശിച്ചുപോകട്ടെ|നരകത്തിൽ\s*പോകട്ടെ|ശപിക്കുന്നു|തുലഞ്ഞു\s*പോകട്ടെ)/i,
];

// Raíces con búsqueda 'contains' para substrings
const CONTAINS_ROOTS: string[] = PROHIBITED_ROOTS
  .filter((item) => item.matchType === 'contains')
  .map((item) => item.root);

// Palabras exactas pre-compiladas en una única expresión regular optimizada (evita re-instanciación dinámica)
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const EXACT_WORDS_REGEX = new RegExp(
  `\\b(?:${PROHIBITED_ROOTS.filter((item) => item.matchType === 'exact_word')
    .map((item) => escapeRegex(item.root))
    .join('|')})\\b`,
  'i'
);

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

  const rawCombined = `${title || ''} ${description || ''}`.trim();

  if (!rawCombined) {
    return {
      isValid: false,
      reason: 'empty_content',
      localizedMessage,
    };
  }

  // Acotamiento estricto previo a la evaluación
  const combinedText = rawCombined.length > MAX_MODERATION_INPUT_LENGTH
    ? rawCombined.slice(0, MAX_MODERATION_INPUT_LENGTH)
    : rawCombined;

  // 1. Normalización anti-evasión
  const { normalizedWords, collapsedText, dedupedCollapsed } =
    normalizeTextForModeration(combinedText);

  // 2. Comprobación contra raíces continuas (contains)
  for (let i = 0; i < CONTAINS_ROOTS.length; i++) {
    const root = CONTAINS_ROOTS[i];
    if (
      collapsedText.includes(root) ||
      dedupedCollapsed.includes(root)
    ) {
      return {
        isValid: false,
        reason: 'prohibited_term',
        matchedTerm: root,
        localizedMessage,
      };
    }
  }

  // 3. Comprobación de palabras exactas pre-compiladas (cero re-instanciación de RegExp)
  const exactMatch = normalizedWords.match(EXACT_WORDS_REGEX);
  if (exactMatch) {
    return {
      isValid: false,
      reason: 'prohibited_term',
      matchedTerm: exactMatch[0].toLowerCase(),
      localizedMessage,
    };
  }

  // 4. Comprobación semántica de intenciones maliciosas, maldiciones y deseos de daño
  for (let i = 0; i < MALICIOUS_SEMANTIC_PATTERNS.length; i++) {
    const pattern = MALICIOUS_SEMANTIC_PATTERNS[i];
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
 * Motor unificado de moderación determinista para textos individuales.
 * Procesa entradas con normalización anti-evasión, detección de leetspeak,
 * verificación contra raíces prohibidas y patrones semánticos maliciosos.
 */
export function normalizeAndCheck(text: string, locale = 'es'): ModerationResult {
  return validateIntention('', text, locale);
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

/**
 * Sanitiza textos públicos o parámetros de URL (nombres de parroquia, sacerdotes, etc.)
 * eliminando etiquetas HTML, caracteres de control y acotando longitud máxima para prevenir inyecciones.
 */
export function sanitizeText(input: string | null | undefined, maxLength = 120): string {
  if (!input) return '';
  return input
    .replace(/<[^>]*>/g, '')
    .replace(/[\x00-\x1F\x7F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}
