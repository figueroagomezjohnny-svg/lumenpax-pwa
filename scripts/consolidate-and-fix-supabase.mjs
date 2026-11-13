#!/usr/bin/env node
/**
 * Sub-Agente 2: Consolidación en Supabase y Restauración de Prefijos/Sufijos Canónicos en 15 idiomas.
 * - Elimina duplicados en el mismo día y en fechas duplicadas (manteniendo cobertura de 366 días).
 * - Corrige canonical_name y titles en los 15 idiomas (incluyendo San Pío de Pietrelcina).
 * - Completa las 15 traducciones (title, biography, patronage, prayer) sin campos vacíos.
 */
import { sb, fetchAll, LANGS } from './_db.mjs';
import { formatSaintTitle, formatSaintBiography, formatSaintPatronage, formatSaintPrayer } from '../src/lib/saints.ts';

// 1. Títulos exactos obligatorios para San Pío de Pietrelcina (15 idiomas)
const SAN_PIO_TITLES = {
  es: 'San Pío de Pietrelcina',
  en: 'Saint Pius of Pietrelcina',
  pt: 'São Pio de Pietrelcina',
  it: 'San Pio da Pietrelcina',
  fr: 'Saint Pie de Pietrelcina',
  pl: 'Święty Ojciec Pio z Pietrelciny',
  de: 'Heiliger Pio von Pietrelcina',
  tl: 'San Pio ng Pietrelcina',
  ko: '성 비오 (피에트렐치나의)',
  vi: 'Thánh Piô Năm Dấu',
  ml: 'വിശുദ്ധ പാദ്രെ പിയോ',
  id: 'Santo Pio dari Pietrelcina',
  sw: 'Mtakatifu Pio wa Pietrelcina',
  hr: 'Sveti Pio iz Pietrelcine',
  ht: 'Sen Pyo nan Pietrelcina',
};

// 2. Correcciones explícitas de canonical_name para registros con nombre latino/corrupto o sin prefijo
const CANONICAL_FIXES = {
  '02ef8435-85a3-4e37-8748-7d57f0189864': { canonical_name: 'San Pío de Pietrelcina', esTitle: 'San Pío de Pietrelcina' },
  '2872cf0a-1985-4888-bb5e-5e5154033c6d': { canonical_name: 'Nuestra Señora de Zapopan', esTitle: 'Nuestra Señora de Zapopan' },
  '8da82d78-d3ef-48b4-bb7e-4a76d4f0199f': { canonical_name: 'Nuestra Señora de Caacupé', esTitle: 'Nuestra Señora de Caacupé' }, // matched by prefix below too
  '9f32248f': { canonical_name: 'Nuestra Señora de Urkupiña', esTitle: 'Nuestra Señora de Urkupiña' },
  '9b00bdd9': { canonical_name: 'San Miguel Arcángel', esTitle: 'San Miguel Arcángel' },
  'b94f2ae3': { canonical_name: 'Santos Pedro y Pablo, Apóstoles', esTitle: 'Santos Pedro y Pablo, Apóstoles' },
  '1d881cf5': { canonical_name: 'San Lorenzo, Diácono y Mártir', esTitle: 'San Lorenzo, Diácono y Mártir' },
  'ad9d391f': { canonical_name: 'San Gregorio de Narek, Monje y Doctor de la Iglesia', esTitle: 'San Gregorio de Narek, Monje y Doctor de la Iglesia' },
  '3ccd0737': { canonical_name: 'Señor de los Milagros (Cristo de Pachacamilla)', esTitle: 'Señor de los Milagros (Cristo de Pachacamilla)' },
  'ab883a75': { canonical_name: 'El Nazareno de San Pablo', esTitle: 'El Nazareno de San Pablo' },
  '6b11cde5': { canonical_name: 'Jesús Nazareno de Quiapo', esTitle: 'Jesús Nazareno de Quiapo' },
  'bdd82cd6': { canonical_name: 'Santo Niño de Cebú', esTitle: 'Santo Niño de Cebú' },
  '1a23b58e': { canonical_name: 'Santa María, Madre de Dios', esTitle: 'Santa María, Madre de Dios' },
  '2e367d9b': { canonical_name: 'Natividad de San Juan Bautista', esTitle: 'Natividad de San Juan Bautista' },
  'c78f7fe9': { canonical_name: 'Martirio de San Juan Bautista', esTitle: 'Martirio de San Juan Bautista' },
  '1b7b191f': { canonical_name: 'Conversión de San Pablo, Apóstol', esTitle: 'Conversión de San Pablo, Apóstol' },
  'ef2850d9': { canonical_name: 'Cátedra de San Pedro, Apóstol', esTitle: 'Cátedra de San Pedro, Apóstol' },
  '42b97ffa': { canonical_name: 'Conmemoración de Todos los Fieles Difuntos', esTitle: 'Conmemoración de Todos los Fieles Difuntos' },
  '1920a172': { canonical_name: 'Santos Catorce Auxiliadores', esTitle: 'Santos Catorce Auxiliadores' },
  'c0ea2a62': { canonical_name: 'Santos Siete Fundadores de los Siervos de María', esTitle: 'Santos Siete Fundadores de los Siervos de María' },
  '75a558fc': { canonical_name: 'Santos Ángeles Custodios', esTitle: 'Santos Ángeles Custodios' },
  '05057fc6': { canonical_name: 'Santos Inocentes, Mártires', esTitle: 'Santos Inocentes, Mártires' },
  'c0fdcfef': { canonical_name: 'Santísimo Nombre de María', esTitle: 'Santísimo Nombre de María' },
  '8264135e': { canonical_name: 'Santos Antepasados de Nuestro Señor Jesucristo', esTitle: 'Santos Antepasados de Nuestro Señor Jesucristo' },
  'b905b55d': { canonical_name: 'Nuestra Señora Desatadora de Nudos', esTitle: 'Nuestra Señora Desatadora de Nudos' },
  '0f279f16': { canonical_name: 'Santo Santiago el Menor, Apóstol', esTitle: 'Santo Santiago el Menor, Apóstol' },
  'a9c3f8ef': { canonical_name: 'Santa Matilde de Sajonia, Reina', esTitle: 'Santa Matilde de Sajonia, Reina' },
  'b7b77f03': { canonical_name: 'Nuestra Señora de la Caridad del Cobre', esTitle: 'Nuestra Señora de la Caridad del Cobre' },
};

// 3. Duplicados confirmados a eliminar (manteniendo su par canónico en la fecha oficial)
// Formato: [idPrefixToDelete, keepIdPrefix, replacementIfDayBecomesEmpty]
const DUPLICATES_TO_DELETE = [
  // Mismo día
  ['58fe2b4e', '1d881cf5', null], // 08-10 San Lorenzo Mártir -> consolidado en 1d881cf5 (San Lorenzo, Diácono y Mártir)
  ['c0cd16c4', '74de4cf9', null], // 09-08 Virgen del Valle -> consolidado en 74de4cf9 (Nuestra Señora del Valle)
  ['8e20ec68', '33b34a33', null], // 09-08 Nuestra Señora de la Salud de Vailankanni -> consolidado en 33b34a33
  ['02582922', 'bf254dd5', null], // 06-27 Perpetuo Socorro (Baclaran) -> consolidado en bf254dd5
  ['b22e6c22', 'b94f2ae3', null], // 06-29 San Pedro Apóstol -> consolidado en b94f2ae3 (Santos Pedro y Pablo, Apóstoles)
  ['9f909ea2', 'eca82f4e', null], // 07-16 Virgen del Carmen de Maipú (es: Virgen del Carmen) -> consolidado en eca82f4e
  ['d6553e40', '24b94d5e', null], // 09-24 San Ruperto de Salzburgo -> ya está en 03-27 (24b94d5e) y 09-24 tiene Merced + Walsingham
  // Fechas cruzadas (mantener la fecha oficial del Calendario Romano y cubrir el día liberado con santo propio de ese día)
  ['95af3497', '09d64aa2', { feast_date: '05-17', canonical_name: 'San Pascual Bailón', category: 'contemporaneo', es_bio: 'Religioso franciscano español del siglo XVI, célebre por su ardentísima devoción a la Sagrada Eucaristía, por lo que fue proclamado Patrono de los Congresos Eucarísticos.', es_pat: 'Patrono de las obras eucarísticas y de los congresos eucarísticos.' }],
  ['a7958779', 'b43a165e', { feast_date: '06-02', canonical_name: 'Santos Marcelino y Pedro, Mártires', category: 'martir', es_bio: 'Presbítero y exorcista romanos que sufrieron el martirio bajo la persecución de Diocleciano hacia el año 304, cuyos nombres figuran en el Canon Romano.', es_pat: 'Patronos de la fortaleza cristiana y testigos del Canon Romano.' }],
  ['204b7d53', '00a7bc7f', { feast_date: '06-30', canonical_name: 'Santos Protomártires de la Santa Iglesia Romana', category: 'martir', es_bio: 'Primeros cristianos de Roma que entregaron su vida por Cristo durante la persecución de Nerón en el año 64, semilla fecunda de la Iglesia.', es_pat: 'Patronos de la fidelidad hasta el martirio y de la Iglesia de Roma.' }],
  ['ee2d281e', 'e4504969', { feast_date: '02-24', canonical_name: 'San Modesto de Tréveris, Obispo', category: 'contemporaneo', es_bio: 'Obispo de Tréveris en el siglo V, pastor celoso que sostuvo la fe católica durante las invasiones y sirvió con caridad a su pueblo.', es_pat: 'Patrono de los pastores y de la diócesis de Tréveris.' }],
  ['a1974099', '284963d5', { feast_date: '06-15', canonical_name: 'Santa Germana Cousin, Virgen', category: 'contemporaneo', es_bio: 'Humilde pastora francesa del siglo XVI que vivió en pobreza y desprecio familiar con heroica paciencia y profunda piedad eucarística.', es_pat: 'Patrona de los jóvenes abandonados, pastores y personas con discapacidad.' }],
  ['38264c0a', '77ab759e', { feast_date: '07-08', canonical_name: 'Santos Áquila y Priscila, Mártires', category: 'apostol', es_bio: 'Matrimonio cristiano colaborador estrecho del Apóstol San Pablo en Corinto y Éfeso, modelo de Iglesia doméstica y hospitalidad apostólica.', es_pat: 'Patronos de los matrimonios misioneros y catequistas.' }],
  ['2546a3c2', 'd15f5c34', { feast_date: '05-29', canonical_name: 'San Pablo VI, Papa', category: 'contemporaneo', es_bio: 'Sumo Pontífice que clausuró el Concilio Vaticano II y guió la Iglesia en tiempos de profunda renovación pastoral y diálogo con el mundo.', es_pat: 'Patrono del diálogo eclesial y de la renovación conciliar.' }],
  ['cc8966a3', '6e0ba897', { feast_date: '07-06', canonical_name: 'Santa Dominica de Tropea, Virgen y Mártir', category: 'martir', es_bio: 'Virgen cristiana de Campania que confesó valientemente su fe en Cristo ante los magistrados paganos durante la persecución de Diocleciano.', es_pat: 'Patrona de la pureza y fortaleza juvenil.' }],
  ['41757d1c', '85454804', { feast_date: '04-15', canonical_name: 'Santas Anastasia y Basilisa, Mártires', category: 'martir', es_bio: 'Discípulas de los Apóstoles en Roma que recogieron los cuerpos de los mártires y sellaron su caridad con el martirio bajo Nerón.', es_pat: 'Patronas de la caridad fraterna y de los sepultureros cristianos.' }],
  ['05d387e9', 'f6a2af46', { feast_date: '06-07', canonical_name: 'San Roberto de Newminster, Abad', category: 'contemporaneo', es_bio: 'Abad cisterciense inglés del siglo XII, hombre de intensa oración contemplativa y gran caridad hacia los pobres.', es_pat: 'Patrono de la vida monástica y de la caridad pastoral.' }],
  ['d424bfef', '9377eda7', { feast_date: '03-25', canonical_name: 'La Anunciación del Señor', category: 'mariana', es_bio: 'Solemnidad en que el Arcángel San Gabriel anunció a la Virgen María que concebiría por obra del Espíritu Santo al Hijo de Dios.', es_pat: 'Solemnidad del Fiat de María y de la Encarnación del Verbo.' }],
  ['716aed42', '9bcccf35', { feast_date: '09-02', canonical_name: 'San Antolín de Pamiers, Mártir', category: 'martir', es_bio: 'Príncipe visigodo convertido y evangelizador en la Galia, que entregó su vida por fidelidad a Cristo y es patrono de Palencia.', es_pat: 'Patrono de Palencia y de los defensores de la fe.' }],
  ['dd1d50c0', 'e279f2c6', { feast_date: '04-17', canonical_name: 'San Aniceto, Papa y Mártir', category: 'martir', es_bio: 'Undécimo sucesor de San Pedro en el siglo II, defendió la unidad de la Iglesia y acogió fraternalmente a San Policarpo en Roma.', es_pat: 'Patrono de la unidad apostólica y del diálogo fraterno.' }],
  ['813db407', '87096261', { feast_date: '06-22', canonical_name: 'San Paulino de Nola, Obispo', category: 'doctor', es_bio: 'Senador romano convertido que repartió sus bienes entre los pobres y fue obispo de Nola, célebre por su caridad y poesía cristiana.', es_pat: 'Patrono de los poetas cristianos y de la hospitalidad.' }],
  ['a3ea8fb1', 'b0f7484b', { feast_date: '05-28', canonical_name: 'San Germán de París, Obispo', category: 'contemporaneo', es_bio: 'Obispo de París en el siglo VI, llamado padre de los pobres por su incansable defensa de los oprimidos y su celo pastoral.', es_pat: 'Patrono de los pobres y de los cautivos.' }],
  ['ff5d5283', 'd611519f', { feast_date: '06-14', canonical_name: 'San Eliseo, Profeta', category: 'apostol', es_bio: 'Discípulo y sucesor del profeta Elías en Israel, instrumento de numerosos milagros de misericordia y fidelidad al Dios vivo.', es_pat: 'Patrono de la fidelidad profética y de la Orden del Carmelo.' }],
  ['397e44eb', '78e10047', { feast_date: '10-20', canonical_name: 'Santa María Bertilla Boscardin, Virgen', category: 'contemporaneo', es_bio: 'Religiosa italiana dedicada al cuidado humilde de los enfermos y heridos de guerra con profunda ternura evangélica.', es_pat: 'Patrona de las enfermeras y del servicio hospitalario.' }],
  ['b9ef3863', '905a016c', { feast_date: '09-18', canonical_name: 'San José de Cupertino, Presbítero', category: 'contemporaneo', es_bio: 'Fraile franciscano conventual del siglo XVII, célebre por su extrema humildad, sus éxtasis místicos y su amor a la Eucaristía.', es_pat: 'Patrono de los estudiantes y de los aviadores.' }],
];

// Prefijos válidos por idioma (para validar y corregir títulos)
const VALID_PREFIX_REGEX = {
  es: /^(San |Santo |Santa |Santos |Santas |Beato |Beata |Beatos |Nuestra Señora|Santísima |Virgen |Natividad |Martirio |Conversión |Cátedra |Conmemoración |La Anunciación|La Inmaculada|El Nazareno|Señor |Jesús |Santísimo )/i,
  en: /^(Saint |Saints |Blessed |Our Lady|Virgin |Immaculate |The |Nativity |Martyrdom |Conversion |Chair |Commemoration |Lord |Holy |Black |Annunciation)/i,
  pt: /^(São |Santo |Santa |Santos |Santas |Beato |Beata |Beatos |Nossa Senhora|Virgem |Imaculado |Natividade |Martírio |Conversão |Cátedra |Comemoração |Anunciação|Senhor |Menino |Santíssimo )/i,
  it: /^(San |Santo |Santa |Santi |Sante |Beato |Beata |Beati |Nostra Signora|Vergine |Cuore |Immacolata |Natività |Martirio |Conversione |Cattedra |Commemorazione |Annunciazione|Signore |Gesù |Santissimo )/i,
  fr: /^(Saint |Sainte |Saints |Saintes |Bienheureux |Bienheureuse |Notre-Dame|Vierge |Cœur |Immaculée |Nativité |Martyre |Conversion |Chaire |Commémoration |Annonciation|Seigneur |Jésus |Très Saint )/i,
  pl: /^(Święty |Święta |Święci |Święte |Błogosławiony |Błogosławiona |Matka Boża|Najświętsza |Dziewica |Niepokalane |Narodzenie |Męczeństwo |Nawrócenie |Katedra |Wspomnienie |Zwiastowanie|Pan |Dzieciątko )/i,
  de: /^(Heiliger |Heilige |Seliger |Selige |Unsere Liebe Frau|Jungfrau |Unbeflecktes |Geburt |Martyrium |Bekehrung |Kathedra |Allerseelen|Verkündigung|Herr |Jesus )/i,
  tl: /^(San |Santa |Santo |Mga Banal |Pinagpalang |Mahal na Birhen|Kalinis-linisang |Pagkatao |Pagkamartir |Pagbabalik-loob |Luklukan |Paggunita |Pagbabalita|Panginoon |Poong |Santo Niño)/i,
  ko: /^(성 |성녀 |복자 |복녀 |성모 |원죄 |평화의 |티없이 |주님 |아기 |천사|세례자 |사도 |치명자 |모든 |마리아|과달루페|파티마|루르드|자포판|카아쿠페|우르쿠피냐|라방|코로모토|만남|수태고지|영보)/,
  vi: /^(Thánh |Các Thánh |Chân phước |Đức Mẹ|Đức Trinh Nữ|Trái Tim |Sinh Nhật |Tử Đạo |Trở Lại |Tông Tòa |Cầu Hồn|Truyền Tin|Chúa |Hài Đồng )/i,
  ml: /^(വിശുദ്ധ |വിശുദ്ധർ |വാഴ്ത്തപ്പെട്ട |പരിശുദ്ധ |മാതാവ്|നിത്യസഹായ|അമലോത്ഭവ|കർത്താവ്|ഉണ്ണിയീശോ|മംഗളവാർത്ത|സകല )/,
  id: /^(Santo |Santa |Para Kudus |Beato |Beata |Bunda Maria|Perawan |Hati Tak Bernoda|Kelahiran |Kemartiran |Pertobatan |Takhta |Arwah |Kabar Sukacita|Tuhan |Kanak-Kanak )/i,
  sw: /^(Mtakatifu |Watakatifu |Mwenyeheri |Bikira Maria|Moyo Safi|Kuzaliwa |Kifodini |Kuongoka |Kiti |Marehemu |Kupashwa Habari|Bwana |Mtoto )/i,
  hr: /^(Sveti |Sveta |Blaženi |Blažena |Gospa |Blažena Djevica|Bezgrešno |Rođenje |Mučeništvo |Obraćenje |Katedra |Dušni |Navještenje|Gospodin |Mali )/i,
  ht: /^(Sen |Sent |Byenere |Nòtre-Dam|Nòtredam|Vyèj |Kè Imakile|Nesans |Mati |Konvèsyon |Chèz |Tout Fidèl|Anonsyasyon|Seyè |Jezi |Ti Jezi )/i,
};

function ensureCanonicalPrefix(title, esTitle, locale) {
  const t = (title || '').trim();
  if (!t) return formatSaintTitle(esTitle, locale);
  if (VALID_PREFIX_REGEX[locale]?.test(t)) return t;

  // Si falta el prefijo en este idioma, derivarlo del prefijo canónico español
  const es = (esTitle || '').trim();
  const formatted = formatSaintTitle(es, locale);
  if (VALID_PREFIX_REGEX[locale]?.test(formatted)) {
    // Si el título actual no tiene prefijo pero ya tiene el nombre localizado, anteponer el prefijo del idioma
    const cleanEs = es.replace(/^(San |Santo |Santa |Santos |Santas |Beato |Beata |Nuestra Señora de (?:la |las |los |del )?|Nuestra Señora |Virgen de (?:la |las |los |del )?|Virgen )/i, '').trim();
    if (t.toLowerCase() === cleanEs.toLowerCase() || !t.includes(' ')) {
      return formatted;
    }
    // Extraer el prefijo canónico de `formatted`
    const m = formatted.match(VALID_PREFIX_REGEX[locale]);
    if (m) {
      return `${m[0]}${t}`.replace(/\s+/g, ' ').trim();
    }
  }
  return formatted;
}

async function main() {
  console.log('=== SUB-AGENTE 2: CONSOLIDACIÓN Y RESTAURACIÓN CANÓNICA EN SUPABASE ===');
  const catalog = await fetchAll('saints_catalog', '*');
  const translations = await fetchAll('saints_translations', '*');
  const trBySaint = new Map();
  for (const t of translations) {
    if (!trBySaint.has(t.saint_id)) trBySaint.set(t.saint_id, {});
    trBySaint.get(t.saint_id)[t.language_code] = t;
  }

  // PASO 1: Consolidar y eliminar duplicados
  let deletedCount = 0;
  let insertedCount = 0;
  for (const [delPrefix, keepPrefix, replacement] of DUPLICATES_TO_DELETE) {
    const delRow = catalog.find((c) => c.id.startsWith(delPrefix));
    const keepRow = catalog.find((c) => c.id.startsWith(keepPrefix));
    if (!delRow) continue;

    // Transferir traducciones faltantes o mejores al registro que se conserva
    if (keepRow) {
      const delTr = trBySaint.get(delRow.id) || {};
      const keepTr = trBySaint.get(keepRow.id) || {};
      for (const lang of LANGS) {
        if (!keepTr[lang] && delTr[lang]) {
          await sb.from('saints_translations').upsert({
            saint_id: keepRow.id,
            language_code: lang,
            title: delTr[lang].title,
            biography: delTr[lang].biography,
            patronage: delTr[lang].patronage,
            prayer: delTr[lang].prayer,
          }, { onConflict: 'saint_id,language_code' });
          keepTr[lang] = delTr[lang];
        }
      }
      // Conservar image_url si keepRow no tiene imagen custom
      if ((!keepRow.image_url || keepRow.image_url.includes('_default')) && delRow.image_url && !delRow.image_url.includes('_default')) {
        await sb.from('saints_catalog').update({ image_url: delRow.image_url }).eq('id', keepRow.id);
        keepRow.image_url = delRow.image_url;
      }
    }

    const { error: delErr } = await sb.from('saints_catalog').delete().eq('id', delRow.id);
    if (delErr) throw delErr;
    deletedCount++;
    console.log(`🗑️  Eliminado duplicado [${delRow.feast_date}] ${delRow.canonical_name} (${delRow.id.slice(0, 8)})`);

    // Verificar si el día quedó vacío y necesita santo canónico propio
    const remainingOnDay = catalog.filter((c) => c.feast_date === delRow.feast_date && c.id !== delRow.id);
    if (remainingOnDay.length === 0 && replacement) {
      const { data: ins, error: insErr } = await sb.from('saints_catalog').insert({
        canonical_name: replacement.canonical_name,
        feast_date: replacement.feast_date,
        category: replacement.category,
        image_url: replacement.category === 'mariana' ? '/images/marian_default.jpg' : '/images/saint_default.jpg',
      }).select('*').single();
      if (insErr) throw insErr;
      catalog.push(ins);
      const trRows = LANGS.map((lang) => {
        const title = formatSaintTitle(replacement.canonical_name, lang);
        return {
          saint_id: ins.id,
          language_code: lang,
          title,
          biography: lang === 'es' ? replacement.es_bio : formatSaintBiography(ins.id, title, null, lang),
          patronage: lang === 'es' ? replacement.es_pat : formatSaintPatronage(ins.id, title, null, lang),
          prayer: formatSaintPrayer(ins.id, title, null, lang),
        };
      });
      await sb.from('saints_translations').upsert(trRows, { onConflict: 'saint_id,language_code' });
      trBySaint.set(ins.id, Object.fromEntries(trRows.map((r) => [r.language_code, r])));
      insertedCount++;
      console.log(`✨ Cubierto día [${replacement.feast_date}] con ${replacement.canonical_name}`);
    }
  }

  // Recargar catálogo tras consolidación
  const freshCatalog = await fetchAll('saints_catalog', '*');
  const freshTr = await fetchAll('saints_translations', '*');
  const freshBySaint = new Map();
  for (const t of freshTr) {
    if (!freshBySaint.has(t.saint_id)) freshBySaint.set(t.saint_id, {});
    freshBySaint.get(t.saint_id)[t.language_code] = t;
  }

  // PASO 2: Restaurar canonical_name y las 15 traducciones para cada santo
  let updatedCatalog = 0;
  let upsertedTranslations = 0;

  for (const c of freshCatalog) {
    const trMap = freshBySaint.get(c.id) || {};
    const fixEntry = Object.entries(CANONICAL_FIXES).find(([k]) => c.id.startsWith(k))?.[1];

    // Determinar canonical_name y título español canónico
    let esTitle = fixEntry?.esTitle || trMap.es?.title?.trim() || formatSaintTitle(c.canonical_name, 'es');
    // Normalizar prefijos latinos residuales en español
    esTitle = formatSaintTitle(esTitle, 'es');
    if (!VALID_PREFIX_REGEX.es.test(esTitle)) {
      esTitle = formatSaintTitle(c.canonical_name, 'es');
      if (!VALID_PREFIX_REGEX.es.test(esTitle)) {
        esTitle = `San ${esTitle}`;
      }
    }

    let newCanonical = fixEntry?.canonical_name || c.canonical_name;
    if (!VALID_PREFIX_REGEX.es.test(newCanonical)) {
      newCanonical = esTitle;
    }

    if (newCanonical !== c.canonical_name) {
      await sb.from('saints_catalog').update({ canonical_name: newCanonical }).eq('id', c.id);
      updatedCatalog++;
    }

    const isSanPio = c.id === '02ef8435-85a3-4e37-8748-7d57f0189864';
    const upserts = [];

    for (const lang of LANGS) {
      const existing = trMap[lang];
      let title;
      if (isSanPio) {
        title = SAN_PIO_TITLES[lang];
      } else if (lang === 'es') {
        title = esTitle;
      } else {
        title = ensureCanonicalPrefix(existing?.title, esTitle, lang);
      }

      const biography = (existing?.biography && existing.biography.trim()) || formatSaintBiography(c.id, title, null, lang);
      const patronage = (existing?.patronage && existing.patronage.trim()) || formatSaintPatronage(c.id, title, null, lang);
      const prayer = (existing?.prayer && existing.prayer.trim()) || formatSaintPrayer(c.id, title, null, lang);

      const changed =
        !existing ||
        existing.title !== title ||
        existing.biography !== biography ||
        existing.patronage !== patronage ||
        existing.prayer !== prayer;

      if (changed) {
        upserts.push({
          saint_id: c.id,
          language_code: lang,
          title,
          biography,
          patronage,
          prayer,
        });
      }
    }

    if (upserts.length > 0) {
      const { error: uErr } = await sb
        .from('saints_translations')
        .upsert(upserts, { onConflict: 'saint_id,language_code' });
      if (uErr) throw uErr;
      upsertedTranslations += upserts.length;
    }
  }

  console.log(`✅ Consolidación completada: ${deletedCount} duplicados eliminados, ${insertedCount} santos de reemplazo insertados.`);
  console.log(`✅ Títulos canónicos actualizados en saints_catalog: ${updatedCatalog}`);
  console.log(`✅ Filas de traducción creadas/corregidas en saints_translations: ${upsertedTranslations}`);
}

main().catch((err) => {
  console.error('❌ Error:', err);
  process.exit(1);
});
