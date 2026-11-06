import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mapeo de las 16 voces neuronales solemnes y pausadas (15 idiomas + Latín)
const VOICE_MAP = {
  es: 'es-MX-JorgeNeural', // Español neutro latinoamericano
  en: 'en-US-ChristopherNeural',
  pt: 'pt-BR-AntonioNeural',
  it: 'it-IT-DiegoNeural',
  fr: 'fr-FR-HenriNeural',
  pl: 'pl-PL-MarekNeural',
  de: 'de-DE-ConradNeural',
  tl: 'fil-PH-AngeloNeural',
  ko: 'ko-KR-InJoonNeural',
  vi: 'vi-VN-NamMinhNeural',
  ml: 'ml-IN-MidhunNeural',
  id: 'id-ID-ArdiNeural',
  sw: 'sw-KE-RafikiNeural',
  hr: 'hr-HR-SreckoNeural',
  ht: 'fr-CA-AntoineNeural', // Leyendo el texto canónico en Kreyòl Ayisyen con fonética limpia
  la: 'it-IT-DiegoNeural', // Pronunciación eclesiástica romana
};

const PROSODY_OPTIONS = {
  rate: '-10%', // Cadencia litúrgica pausada
};

const DELAY_BETWEEN_REQUESTS_MS = 150;
const MAX_RETRIES = 4;
const CONCURRENT_LOCALES = 3;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function synthesizeToFile(tts, text, targetPath) {
  const tempPath = `${targetPath}.${process.pid}.${Date.now()}.tmp`;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const { audioStream } = tts.toStream(text, PROSODY_OPTIONS);
      const writeStream = fs.createWriteStream(tempPath);

      await new Promise((resolve, reject) => {
        audioStream.pipe(writeStream);
        audioStream.on('error', reject);
        writeStream.on('error', reject);
        writeStream.on('finish', resolve);
      });

      // Validar que el archivo temporal tenga contenido válido (> 1KB)
      const stat = await fs.promises.stat(tempPath);
      if (stat.size <= 1024) {
        throw new Error(`Archivo generado demasiado pequeño (${stat.size} bytes)`);
      }

      await fs.promises.rename(tempPath, targetPath);
      return stat.size;
    } catch (err) {
      if (fs.existsSync(tempPath)) {
        try {
          await fs.promises.unlink(tempPath);
        } catch {
          // ignorar error de limpieza
        }
      }

      if (attempt < MAX_RETRIES) {
        const backoff = attempt * 1500;
        console.warn(`    ⚠️ Reintento ${attempt}/${MAX_RETRIES} tras error: ${err.message}. Esperando ${backoff}ms...`);
        await sleep(backoff);
      } else {
        throw err;
      }
    }
  }
}

async function processLocale(locale, rosaryTexts, baseAudioDir, counters) {
  const voice = VOICE_MAP[locale];
  if (!voice) {
    console.warn(`⚠️ No se encontró voz configurada para locale '${locale}', omitiendo.`);
    return;
  }

  const localeDir = path.join(baseAudioDir, locale);
  await fs.promises.mkdir(localeDir, { recursive: true });

  const localeKeys = Object.keys(rosaryTexts[locale]);
  console.log(`\n🔊 [${locale.toUpperCase()}] Voz: ${voice} | Total oraciones: ${localeKeys.length}`);

  let tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

  for (let i = 0; i < localeKeys.length; i++) {
    const key = localeKeys[i];
    const text = rosaryTexts[locale][key];
    const filename = `${key}.mp3`;
    const filePath = path.join(localeDir, filename);

    counters.totalProcessed++;

    // Comprobar caché local existente (> 1KB)
    if (fs.existsSync(filePath)) {
      try {
        const stat = fs.statSync(filePath);
        if (stat.size > 1024) {
          console.log(`  [${locale}] (${i + 1}/${localeKeys.length}) ⚡ Caché: ${filename} (${(stat.size / 1024).toFixed(1)} KB)`);
          counters.totalSkipped++;
          continue;
        }
      } catch {
        // Si hubo error leyendo el stat, se regenera
      }
    }

    console.log(`  [${locale}] (${i + 1}/${localeKeys.length}) Generando ${filename}...`);

    try {
      const size = await synthesizeToFile(tts, text, filePath);
      console.log(`  [${locale}] (${i + 1}/${localeKeys.length}) ✓ ${filename} generado (${(size / 1024).toFixed(1)} KB)`);
      counters.totalGenerated++;
    } catch (err) {
      console.error(`  [${locale}] (${i + 1}/${localeKeys.length}) ❌ Error al generar ${filename}: ${err.message}`);
      // Recrear la instancia de TTS y hacer un último intento limpio
      try {
        tts = new MsEdgeTTS();
        await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
        const size = await synthesizeToFile(tts, text, filePath);
        console.log(`  [${locale}] (${i + 1}/${localeKeys.length}) ✓ ${filename} generado tras reinicio (${(size / 1024).toFixed(1)} KB)`);
        counters.totalGenerated++;
      } catch (retryErr) {
        console.error(`  [${locale}] ❌ Fallo definitivo en ${filename}: ${retryErr.message}`);
        counters.totalFailed++;
      }
    }

    if (DELAY_BETWEEN_REQUESTS_MS > 0) {
      await sleep(DELAY_BETWEEN_REQUESTS_MS);
    }
  }
}

async function main() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║       GENERADOR AUTOMATIZADO DE AUDIOS DEL ROSARIO         ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  const jsonPath = path.resolve(__dirname, 'rosary-texts.json');
  if (!fs.existsSync(jsonPath)) {
    console.error(`❌ Error: No se encontró el archivo ${jsonPath}`);
    process.exit(1);
  }

  const rosaryTexts = JSON.parse(await fs.promises.readFile(jsonPath, 'utf-8'));
  const targetLocale = process.argv[2];
  const locales = targetLocale ? [targetLocale] : Object.keys(rosaryTexts);

  const baseAudioDir = path.resolve(process.cwd(), 'public/audio/rosario');
  await fs.promises.mkdir(baseAudioDir, { recursive: true });

  const counters = {
    totalProcessed: 0,
    totalGenerated: 0,
    totalSkipped: 0,
    totalFailed: 0,
  };
  const startTime = Date.now();

  // Ejecutar locales con concurrencia controlada para máxima velocidad y estabilidad
  const queue = [...locales];
  const workers = Array.from({ length: Math.min(CONCURRENT_LOCALES, queue.length) }, async () => {
    while (queue.length > 0) {
      const locale = queue.shift();
      if (locale) {
        await processLocale(locale, rosaryTexts, baseAudioDir, counters);
      }
    }
  });

  await Promise.all(workers);

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║                   RESUMEN DE GENERACIÓN                    ║');
  console.log('╠════════════════════════════════════════════════════════════╣');
  console.log(`║  Total procesados: ${String(counters.totalProcessed).padEnd(39)}║`);
  console.log(`║  Generados:        ${String(counters.totalGenerated).padEnd(39)}║`);
  console.log(`║  En caché (skip):  ${String(counters.totalSkipped).padEnd(39)}║`);
  console.log(`║  Fallidos:         ${String(counters.totalFailed).padEnd(39)}║`);
  console.log(`║  Tiempo total:     ${(durationSec + ' s').padEnd(39)}║`);
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  if (counters.totalFailed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Error fatal en el generador de audios:', err);
  process.exit(1);
});
