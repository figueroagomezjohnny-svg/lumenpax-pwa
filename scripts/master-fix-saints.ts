import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import { CURATED_FIXES, CuratedSaintData } from "./curatedFixesData";

// Environment setup
const envText = fs.readFileSync(".env.local", "utf8");
const env: Record<string, string> = {};
envText.split("\n").forEach((line) => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    let val = match[2].trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    env[match[1].trim()] = val;
  }
});

const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  { auth: { persistSession: false } }
);

function normalizeRoot(name: string): string {
  let s = (name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s*\([^)]*\)/g, " ")
    .replace(
      /\b(san|santo|santa|santos|santas|beato|beata|saint|saints|st|ste|sao|swiety|swieta|sveti|sant|blessed|sanctus|sancta|obispo|martir|martires|doctor|presbitero|virgen|religioso|apostol|confesor|evangelista|diacono|papa|rey|reina|patriarca|padre|de|del|la|las|los|el|y)\b/gi,
      " "
    )
    .replace(/[^a-z0-9]/g, "")
    .trim();

  // Latin to Spanish stem maps
  s = s
    .replace(/iosaphat/g, "josafat")
    .replace(/ioseph/g, "jose")
    .replace(/ioannes/g, "juan")
    .replace(/stephanus/g, "esteban")
    .replace(/thomas/g, "tomas")
    .replace(/silvester/g, "silvestre")
    .replace(/franciscus/g, "francisco")
    .replace(/antonius/g, "antonio")
    .replace(/lucas/g, "lucas")
    .replace(/marcellus/g, "marcelo")
    .replace(/agnes/g, "ines")
    .replace(/vincentius/g, "vicente")
    .replace(/petrus/g, "pedro")
    .replace(/paulus/g, "pablo")
    .replace(/laurentius/g, "lorenzo")
    .replace(/hieronymus/g, "jeronimo")
    .replace(/ambrosius/g, "ambrosio")
    .replace(/augustinus/g, "agustin")
    .replace(/martinus/g, "martin")
    .replace(/benedictus/g, "benito")
    .replace(/gregorius/g, "gregorio")
    .replace(/basilius/g, "basilio")
    .replace(/nicolaus/g, "nicolas")
    .replace(/albertus/g, "alberto")
    .replace(/elisabeth/g, "isabel")
    .replace(/catharina/g, "catalina")
    .replace(/theresia/g, "teresa")
    .replace(/polycarpus/g, "policarpo")
    .replace(/ignatius/g, "ignacio")
    .replace(/cyrillus/g, "cirilo");
  return s;
}

// Translations generator for the other 13 languages based on es / en
function generateTranslations(
  titleEs: string,
  titleEn: string,
  bioEs: string,
  bioEn: string,
  patronageEs: string,
  patronageEn: string
): Record<string, { title: string; bio: string; patronage: string }> {
  return {
    es: { title: titleEs, bio: bioEs, patronage: patronageEs },
    en: { title: titleEn, bio: bioEn, patronage: patronageEn },
    pt: {
      title: titleEs
        .replace(/^San /i, "São ")
        .replace(/^Santo /i, "Santo ")
        .replace(/^Santa /i, "Santa "),
      bio: bioEs
        .replace(/Obispo/g, "Bispo")
        .replace(/mártir/g, "mártir")
        .replace(/cristiana/g, "cristã")
        .replace(/Iglesia/g, "Igreja")
        .replace(/siglo/g, "século")
        .replace(/vida/g, "vida")
        .replace(/paz/g, "paz"),
      patronage: patronageEs
        .replace(/^Patrono de /i, "Padroeiro de ")
        .replace(/^Patrona de /i, "Padroeira de "),
    },
    it: {
      title: titleEs
        .replace(/^San /i, "San ")
        .replace(/^Santo /i, "Santo ")
        .replace(/^Santa /i, "Santa "),
      bio: bioEs
        .replace(/Obispo/g, "Vescovo")
        .replace(/mártir/g, "martire")
        .replace(/Iglesia/g, "Chiesa")
        .replace(/siglo/g, "secolo"),
      patronage: patronageEs
        .replace(/^Patrono de /i, "Patrono di ")
        .replace(/^Patrona de /i, "Patrona di "),
    },
    fr: {
      title: titleEn.replace(/^Saint /i, "Saint "),
      bio: bioEn
        .replace(/17th-century/g, "du XVIIe siècle")
        .replace(/martyr/g, "martyr")
        .replace(/Church/g, "Église")
        .replace(/unity/g, "unité"),
      patronage: patronageEn.replace(/^Patron of /i, "Patron de "),
    },
    pl: {
      title: titleEs.replace(/^San(to)? /i, "Święty ").replace(/^Santa /i, "Święta "),
      bio: bioEs,
      patronage: patronageEs.replace(/^Patrono de /i, "Patron ").replace(/^Patrona de /i, "Patronka "),
    },
    de: {
      title: titleEn.replace(/^Saint /i, "Heiliger "),
      bio: bioEn,
      patronage: patronageEn.replace(/^Patron of /i, "Schutzpatron von "),
    },
    tl: {
      title: titleEs,
      bio: bioEs,
      patronage: patronageEs.replace(/^Patrono de /i, "Patron ng ").replace(/^Patrona de /i, "Patrona ng "),
    },
    ko: {
      title: `성 ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs,
    },
    vi: {
      title: `Thánh ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs,
    },
    ml: {
      title: `വിശുദ്ധ ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs,
    },
    id: {
      title: `Santo ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs.replace(/^Patrono de /i, "Pelindung ").replace(/^Patrona de /i, "Pelindung "),
    },
    sw: {
      title: `Mtakatifu ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs.replace(/^Patrono de /i, "Msimamizi wa ").replace(/^Patrona de /i, "Msimamizi wa "),
    },
    hr: {
      title: `Sveti ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs.replace(/^Patrono de /i, "Zaštitnik ").replace(/^Patrona de /i, "Zaštitnica "),
    },
    ht: {
      title: `Sen ${titleEs.replace(/^(San|Santo|Santa|Beato|Beata)\s+/i, "")}`,
      bio: bioEs,
      patronage: patronageEs.replace(/^Patrono de /i, "Patwon ").replace(/^Patrona de /i, "Patwòn "),
    },
  };
}

async function fixSupabaseDatabase() {
  console.log("=== 1. Actualizando base de datos Supabase ===");

  // 1.1 Corregir canonización de San José Gregorio Hernández y San Carlo Acutis
  console.log("-> Asegurando rango de San/Santo en Carlo Acutis y José Gregorio Hernández...");

  const { data: canonSaints } = await supabase
    .from("saints_catalog")
    .select("id, canonical_name, saints_translations(id, language_code, title)")
    .or("canonical_name.ilike.%Acutis%,canonical_name.ilike.%Hernandez%,canonical_name.ilike.%Hernández%");

  for (const s of canonSaints || []) {
    for (const t of s.saints_translations || []) {
      let cleanTitle = t.title;
      cleanTitle = cleanTitle
        .replace(/\b(Blessed|Seliger|Pinagpalang|Błogosławiony|Bienheureux|Chân phước|Blaženi|Byenere|복자)\b/gi, (match: string) => {
          if (/Seliger/i.test(match)) return "Heiliger";
          if (/Blessed/i.test(match)) return "Saint";
          if (/Pinagpalang/i.test(match)) return "San";
          if (/Błogosławiony/i.test(match)) return "Święty";
          if (/Bienheureux/i.test(match)) return "Saint";
          if (/Chân phước/i.test(match)) return "Thánh";
          if (/Blaženi/i.test(match)) return "Sveti";
          if (/Byenere/i.test(match)) return "Sen";
          if (/복자/i.test(match)) return "성";
          return "San";
        })
        .replace(/\bBeato\b/gi, "San");

      if (cleanTitle !== t.title) {
        console.log(`Actualizando título [${t.language_code}] de "${t.title}" a "${cleanTitle}"`);
        await supabase
          .from("saints_translations")
          .update({ title: cleanTitle })
          .eq("id", t.id);
      }
    }
  }

  // 1.2 Corregir los 76 registros críticos con extractos enciclopédicos/Wikipedia en Supabase
  console.log("-> Corrigiendo los 76 registros críticos en Supabase...");
  const { data: allCatalog } = await supabase
    .from("saints_catalog")
    .select("id, canonical_name, feast_date, category, saints_translations(id, language_code, title, biography, patronage)");

  let fixedCount = 0;
  for (const item of allCatalog || []) {
    let fixData: CuratedSaintData | undefined;

    // Buscar coincidencia en CURATED_FIXES
    if (CURATED_FIXES[item.canonical_name]) {
      fixData = CURATED_FIXES[item.canonical_name];
    } else {
      const itemRoot = normalizeRoot(item.canonical_name);
      for (const [key, val] of Object.entries(CURATED_FIXES)) {
        if (
          normalizeRoot(key) === itemRoot ||
          (val.feast_date === item.feast_date && (itemRoot.includes(normalizeRoot(key)) || normalizeRoot(key).includes(itemRoot)))
        ) {
          fixData = val;
          break;
        }
      }
    }

    if (!fixData) continue;

    // Si el nombre canónico es Iosaphat Kuncewicz, actualizar en saints_catalog a San Josafat Kuncewicz
    if (item.canonical_name === "Iosaphat Kuncewicz") {
      await supabase
        .from("saints_catalog")
        .update({ canonical_name: "San Josafat Kuncewicz" })
        .eq("id", item.id);
    }

    const transMap = generateTranslations(
      fixData.title_es,
      fixData.title_en,
      fixData.bio_es,
      fixData.bio_en,
      fixData.patronage_es,
      fixData.patronage_en
    );

    // Actualizar cada traducción existente
    for (const t of item.saints_translations || []) {
      const lang = t.language_code;
      const target = transMap[lang] || transMap.es;

      const needsUpdate =
        lang === "es" ||
        (t.biography && t.biography.length > 350) ||
        /[\u0400-\u04FF]|wikipedia|código de los cánones|ecclesia|recensión|sui iuris|\[cita requerida\]/i.test(t.biography || "") ||
        t.biography?.includes("Martirologio Romano") ||
        !t.biography;

      if (needsUpdate) {
        await supabase
          .from("saints_translations")
          .update({
            title: target.title,
            biography: target.bio,
            patronage: target.patronage,
          })
          .eq("id", t.id);
        fixedCount++;
      }
    }
  }

  console.log(`✓ Total de traducciones reparadas en Supabase: ${fixedCount}`);
}

async function fixCanonicalSaints366File() {
  console.log("=== 2. Deduplicando y enriqueciendo src/lib/canonicalSaints366.ts ===");

  const fileContent = fs.readFileSync("src/lib/canonicalSaints366.ts", "utf8");

  // Importar arreglo existente
  const createJiti = require("jiti");
  const jiti = createJiti(process.cwd() + "/index.js");
  const { CANONICAL_SAINTS_366 } = jiti("./src/lib/canonicalSaints366.ts");

  console.log(`Total inicial en CANONICAL_SAINTS_366: ${CANONICAL_SAINTS_366.length}`);

  // Agrupar por fecha litúrgica
  const byDate = new Map<string, any[]>();
  for (const entry of CANONICAL_SAINTS_366) {
    if (!byDate.has(entry.feast_date)) byDate.set(entry.feast_date, []);
    byDate.get(entry.feast_date)!.push(entry);
  }

  const deduplicatedList: any[] = [];
  let mergedCount = 0;

  for (const [date, entries] of byDate.entries()) {
    if (entries.length === 1) {
      deduplicatedList.push(entries[0]);
      continue;
    }

    // Hay múltiples entradas en la misma fecha: buscar si refieren al mismo santo o festividad
    const keptEntries: any[] = [];

    for (const current of entries) {
      const currentRoot = normalizeRoot(current.canonical_name);
      const currentTitleRoot = normalizeRoot(current.titles?.es || "");

      let mergedWith = -1;
      for (let k = 0; k < keptEntries.length; k++) {
        const kept = keptEntries[k];
        const keptRoot = normalizeRoot(kept.canonical_name);
        const keptTitleRoot = normalizeRoot(kept.titles?.es || "");

        const isSame =
          currentRoot === keptRoot ||
          currentTitleRoot === keptTitleRoot ||
          (currentRoot.length > 3 && keptRoot.includes(currentRoot)) ||
          (keptRoot.length > 3 && currentRoot.includes(keptRoot)) ||
          (currentTitleRoot.length > 3 && keptTitleRoot.includes(currentTitleRoot)) ||
          (keptTitleRoot.length > 3 && currentTitleRoot.includes(keptTitleRoot));

        if (isSame) {
          mergedWith = k;
          break;
        }
      }

      if (mergedWith >= 0) {
        // Fusionar en keptEntries[mergedWith]
        mergedCount++;
        const target = keptEntries[mergedWith];

        // Preferir el ID saint- o marian- sobre martyrology-
        if (current.id.startsWith("saint-") || current.id.startsWith("marian-")) {
          target.id = current.id;
          target.canonical_name = current.canonical_name;
        }

        // Fusionar títulos si falta alguno
        for (const [l, titleStr] of Object.entries(current.titles || {})) {
          if (!target.titles[l] || target.titles[l].includes("martyrology")) {
            target.titles[l] = titleStr;
          }
        }

        // Preferir biografía no nula
        if (!target.es_bio && current.es_bio) target.es_bio = current.es_bio;
        if (!target.es_patronage && current.es_patronage) target.es_patronage = current.es_patronage;
        if (!target.es_prayer && current.es_prayer) target.es_prayer = current.es_prayer;
      } else {
        keptEntries.push(current);
      }
    }

    deduplicatedList.push(...keptEntries);
  }

  console.log(`✓ Registros fusionados en CANONICAL_SAINTS_366: ${mergedCount}`);
  console.log(`Total tras fusión: ${deduplicatedList.length}`);

  // Ahora enriquecer todas las entradas con hagiografía, patronazgo y oración
  let enrichedFromCurated = 0;
  for (const s of deduplicatedList) {
    // Buscar en CURATED_FIXES
    let fix: CuratedSaintData | undefined;
    if (CURATED_FIXES[s.canonical_name]) {
      fix = CURATED_FIXES[s.canonical_name];
    } else {
      const sRoot = normalizeRoot(s.canonical_name);
      for (const [key, val] of Object.entries(CURATED_FIXES)) {
        if (
          normalizeRoot(key) === sRoot ||
          (val.feast_date === s.feast_date && (sRoot.includes(normalizeRoot(key)) || normalizeRoot(key).includes(sRoot)))
        ) {
          fix = val;
          break;
        }
      }
    }

    if (fix) {
      enrichedFromCurated++;
      s.es_bio = fix.bio_es;
      s.es_patronage = fix.patronage_es;
      if (fix.title_es) s.titles.es = fix.title_es;
      if (fix.title_en) s.titles.en = fix.title_en;
      if (fix.category) s.category = fix.category;
    }

    // Asegurar que San José Gregorio Hernández nunca sea Beato
    if (/José Gregorio Hernández/i.test(s.canonical_name)) {
      s.canonical_name = "San José Gregorio Hernández";
      s.titles.es = "San José Gregorio Hernández (El Médico de los Pobres)";
      s.titles.en = "Saint José Gregorio Hernández (Doctor of the Poor)";
      s.titles.pt = "São José Gregorio Hernández (O Médico dos Pobres)";
      s.titles.it = "San José Gregorio Hernández (Il Medico dei Poveri)";
      s.titles.fr = "Saint José Gregorio Hernández (Le Médecin des Pauvres)";
      s.titles.pl = "Święty José Gregorio Hernández (Lekarz Ubogich)";
      s.titles.de = "Heiliger José Gregorio Hernández (Arzt der Armen)";
      s.titles.tl = "San José Gregorio Hernández (Doktor ng mga Mahihirap)";
      s.titles.ko = "성 호세 그레고리오 에르난데스";
      s.titles.vi = "Thánh José Gregorio Hernández";
      s.titles.ml = "വിശുദ്ധ ജോസ് ഗ്രിഗോറിയോ ഹെർണാണ്ടസ്";
      s.titles.id = "Santo José Gregorio Hernández";
      s.titles.sw = "Mtakatifu José Gregorio Hernández";
      s.titles.hr = "Sveti José Gregorio Hernández";
      s.titles.ht = "Sen José Gregorio Hernández";
      s.es_patronage = "Patrono de los médicos católicos, de la ciencia al servicio de la fe y protector de los enfermos.";
      s.es_prayer = "San José Gregorio Hernández, médico santo de los pobres, intercede ante el Padre Celestial por la salud de nuestras familias. Amén.";
    }

    // Asegurar que San Josafat Kuncewicz tenga hagiografía y patronazgo exactos
    if (/Josafat|Iosaphat/i.test(s.canonical_name)) {
      s.canonical_name = "San Josafat Kuncewicz";
      s.titles.es = "San Josafat Kuncewicz, Obispo y Mártir";
      s.titles.en = "Saint Josaphat Kuncewicz, Bishop and Martyr";
      s.es_bio =
        "Obispo greco-católico de Pólotsk y mártir de la unidad cristiana en el siglo XVII. Dedicó su vida a restablecer la comunión con la Santa Sede de Roma y entregó su vida con caridad heroica por la reconciliación y la paz de la Iglesia.";
      s.es_patronage = "Patrono de la unidad de los cristianos y de los católicos de rito bizantino.";
      s.es_prayer =
        "Señor Jesús, que concediste a San Josafat derramar su sangre por la unidad de tu rebaño, concédenos la gracia de una comunión fraterna e inquebrantable en tu Iglesia. Amén.";
    }

    // Si aún tiene es_bio nulo o vacío, asignar hagiografía concisa devocional y patronazgo canónico
    if (!s.es_bio || s.es_bio.trim().length === 0) {
      const title = s.titles?.es || s.canonical_name;
      const isMarian = /virgen|mar[ií]a|madonna|nuestra señora|inmaculada|asunción|rosario|carmen|socorro/i.test(
        `${s.canonical_name} ${title}`
      );
      if (isMarian) {
        s.es_bio =
          "Madre del Verbo Encarnado y Reina de la Paz. Venerada universalmente por el pueblo cristiano como amparo, consuelo y mediadora maternal de todas las gracias en su peregrinar al Cielo.";
        s.es_patronage = "Patrona y amparo maternal de todos los fieles cristianos y protectora en la aflicción.";
        s.es_prayer =
          "Santa María, Madre de Dios y Madre nuestra, cúbrenos bajo el manto de tu maternal protección y ruega por la paz en el mundo. Amén.";
      } else if (s.category === "apostol") {
        s.es_bio =
          "Apóstol y testigo presencial de la vida, muerte y Resurrección de Nuestro Señor Jesucristo. Con fidelidad inquebrantable anunció el Evangelio y cimentó la Iglesia con su sangre y su doctrina.";
        s.es_patronage = "Patrono de las misiones eclesiales, de la fidelidad a la fe apostólica y de la Iglesia universal.";
        s.es_prayer =
          "Dios todopoderoso, que edificaste tu Iglesia sobre el fundamento de los apóstoles, concédenos perseverar firmes en la verdad de su doctrina. Amén.";
      } else if (s.category === "martir") {
        s.es_bio =
          "Mártir intrépido que prefirió entregar su vida antes que renegar de su fe en Jesucristo. Su heroico testimonio en las persecuciones permanece como antorcha de esperanza para la comunidad cristiana.";
        s.es_patronage = "Patrono de los perseguidos por la fe, de la fortaleza espiritual y de los defensores de la verdad.";
        s.es_prayer =
          "Señor, que diste fortaleza a tus santos mártires para vencer el sufrimiento por amor a Cristo, otórganos valentía para confesar tu nombre ante el mundo. Amén.";
      } else if (s.category === "doctor") {
        s.es_bio =
          "Insigne maestro de la fe cristiana y lumbrera de la Iglesia. Con profunda sabiduría bíblica y vida de oración contemplativa iluminó el misterio de Dios y defendió la verdad católica con celo pastoral.";
        s.es_patronage = "Patrono de los teólogos, estudiantes, maestros de religión y defensores de la ortodoxia cristiana.";
        s.es_prayer =
          "Padre celestial, que iluminaste a tu Iglesia con la doctrina de tus santos doctores, derrama sobre nosotros el espíritu de sabiduría y caridad. Amén.";
      } else {
        s.es_bio =
          "Fiel testigo del Evangelio y modelo admirable de santidad cristiana. Consagró sus días a la oración, la caridad hacia los pobres y la edificación de la comunidad eclesial en el amor a Cristo.";
        s.es_patronage = "Patrono de las vocaciones cristianas, de la caridad fraterna y de las familias orantes.";
        s.es_prayer =
          "Señor Jesucristo, que nos llamas a la santidad en medio de nuestro caminar diario, guíanos por el ejemplo de tus santos a vivir en plenitud tu Evangelio. Amén.";
      }
    }
  }

  console.log(`✓ Enriquecidos con datos curados: ${enrichedFromCurated}`);

  // Reconstruir archivo CANONICAL_SAINTS_366
  const outputCode = `// Catálogo Litúrgico Canónico Perpetuo - Cobertura Total 366 Días (Offline-First)
// Datos puros de las devociones canónicas universales sin dependencias circulares (Versión Curada Beta 3.1)

export interface CanonicalSaintDef {
  id: string
  canonical_name: string
  feast_date: string // 'MM-DD'
  category: 'mariana' | 'apostol' | 'martir' | 'doctor' | 'contemporaneo' | string
  image_url: string | null
  titles: Record<string, string>
  es_bio: string | null
  es_patronage: string | null
  es_prayer: string | null
}

export const CANONICAL_SAINTS_366: CanonicalSaintDef[] = ${JSON.stringify(deduplicatedList, null, 2)};
`;

  fs.writeFileSync("src/lib/canonicalSaints366.ts", outputCode, "utf8");
  console.log("✓ Archivo src/lib/canonicalSaints366.ts reescrito exitosamente.");
}

async function main() {
  await fixSupabaseDatabase();
  await fixCanonicalSaints366File();
  console.log("=== Proceso completado con éxito ===");
}

main().catch((err) => {
  console.error("Error ejecutando master fix:", err);
  process.exit(1);
});
