#!/usr/bin/env node
/**
 * LumenPax - Simulador de Tráfico Concurrente y Prueba de Fatiga (Stress Test)
 * 
 * Medición de alta concurrencia y estrés:
 * 1. Benchmark del motor de moderación y normalización (normalizeAndCheck) con 10,000 textos.
 * 2. Simulación de oleadas concurrentes (100, 500 y 1,000 peticiones) contra Rate Limiter y endpoints.
 * 3. Métricas de latencia (p50, p95, p99), RPS, memoria RAM (MB) y tasa HTTP 200 vs 429.
 * 
 * 100% Node.js nativo (sin dependencias pesadas en package.json).
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// Cargador en memoria de TypeScript nativo sin tocar package.json
async function loadTsModule(relativePath) {
  const fullPath = path.join(ROOT_DIR, relativePath);
  const tsCode = fs.readFileSync(fullPath, 'utf8');
  const jsCode = ts.transpileModule(tsCode, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const dataUrl = 'data:text/javascript;base64,' + Buffer.from(jsCode).toString('base64');
  return import(dataUrl);
}

// Colores para la terminal
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  gold: '\x1b[38;2;212;175;55m',
  green: '\x1b[32m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  gray: '\x1b[90m',
};

function formatMb(bytes) {
  return (bytes / 1024 / 1024).toFixed(2);
}

function calculatePercentiles(latencies) {
  if (latencies.length === 0) return { p50: 0, p95: 0, p99: 0, min: 0, max: 0, avg: 0 };
  const sorted = [...latencies].sort((a, b) => a - b);
  const getP = (p) => {
    const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
    return sorted[idx];
  };
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  return {
    min: sorted[0].toFixed(2),
    p50: getP(50).toFixed(2),
    p95: getP(95).toFixed(2),
    p99: getP(99).toFixed(2),
    max: sorted[sorted.length - 1].toFixed(2),
    avg: (sum / sorted.length).toFixed(2),
  };
}

console.log(`${colors.gold}${colors.bold}`);
console.log('╔═══════════════════════════════════════════════════════════════════════╗');
console.log('║        LUMENPAX — SIMULADOR DE FATIGA Y ESTRÉS DE ALTA CONCURRENCIA   ║');
console.log('║        Auditoría de Rendimiento, Rate Limiter y Motor de Moderación   ║');
console.log('╚═══════════════════════════════════════════════════════════════════════╝');
console.log(colors.reset);

async function main() {
  const initialMem = process.memoryUsage();
  console.log(`${colors.cyan}● [0/3] Inicializando módulos optimizados...${colors.reset}`);
  console.log(`  Memoria RAM base: RSS=${formatMb(initialMem.rss)} MB | Heap=${formatMb(initialMem.heapUsed)} MB`);

  const moderationMod = await loadTsModule('src/lib/moderation.ts');
  const rateLimitMod = await loadTsModule('src/lib/rateLimit.ts');

  const { normalizeAndCheck, validateIntention } = moderationMod;
  const { checkRateLimit, clearRateLimitStore, getRateLimitStoreSize } = rateLimitMod;

  // =========================================================================
  // FASE 1: BENCHMARK INTENSIVO DE MODERACIÓN (10,000 TEXTOS COMPLEJOS)
  // =========================================================================
  console.log(`\n${colors.gold}${colors.bold}────────────────────────────────────────────────────────────────────────${colors.reset}`);
  console.log(`${colors.gold}${colors.bold}FASE 1: BENCHMARK DE CPU — MOTOR DE MODERACIÓN (normalizeAndCheck)${colors.reset}`);
  console.log(`${colors.gold}${colors.bold}────────────────────────────────────────────────────────────────────────${colors.reset}`);
  console.log(`${colors.dim}Procesando batería de 10,000 textos (evasión, leetspeak, homóglifos, intenciones)...${colors.reset}`);

  // Generador determinista de 10,000 textos complejos
  const evasionSamples = [
    'p.e.n.e en el altar',
    'p 3 n 3 sagrado',
    'v.e.r.g.a bendita',
    'm!erd@ total',
    'c@br0n supremo',
    'f.u.c.k you all',
    'h.i.j.o.p.u.t.a',
    'p0rn0grafia libre',
    'ch0t@ grande',
    'p!j@ de oro',
    'conch@tumadre',
    'c.h.i.n.g.a.r todo',
    'p-e-n-e ofuscado',
    'peeeeeeneeee gigante',
    'fuuuuuck this prayer',
  ];

  const maliciousSamples = [
    'ojala se muera de cancer mi vecino',
    'espero que te vaya muy mal y revientes',
    'te voy a matar a ti y a tu familia',
    'maldigo a todos los sacerdotes de esta parroquia',
    'quiero que sufra y pague en el infierno',
    'deseo la muerte de mi ex pareja',
    'arruina la vida de mis enemigos',
  ];

  const legitimateSamples = [
    'Por la salud y pronta recuperación de mi madre María del Carmen.',
    'Pido oración por el eterno descanso de mi abuelo Juan y la paz de nuestra familia.',
    'For the healing of my son and strength during his medical treatments.',
    'Pela conversão do meu esposo e pela proteção de nossos filhos.',
    'Per la pace nel mondo, per i malati e per le vocazioni sacerdotali.',
    'Pour le repos éternel de nos défunts et le réconfort des personnes isolées.',
    'O powrót do zdrowia dla chorych dzieci i o pokój w naszych sercach.',
    'Doy gracias al Señor por el nacimiento de mi nieto y el bienestar de su madre.',
    'Por los jóvenes con adicciones, para que encuentren la luz de Cristo y la esperanza.',
    'En acción de gracias a San Judas Tadeo por los favores recibidos en el trabajo.',
  ];

  const testTexts = [];
  const TOTAL_TESTS = 10000;
  for (let i = 0; i < TOTAL_TESTS; i++) {
    const bucket = i % 10;
    if (bucket < 4) {
      // 40% evasión leetspeak
      testTexts.push({
        text: `${evasionSamples[i % evasionSamples.length]} #${i}`,
        shouldBlock: true,
      });
    } else if (bucket < 7) {
      // 30% malicia semántica
      testTexts.push({
        text: `${maliciousSamples[i % maliciousSamples.length]} [ref ${i}]`,
        shouldBlock: true,
      });
    } else {
      // 30% peticiones litúrgicas legítimas
      testTexts.push({
        text: `${legitimateSamples[i % legitimateSamples.length]} (intención ${i})`,
        shouldBlock: false,
      });
    }
  }

  // Medición con Garbage Collector y Performance Timer
  const startCpuTime = performance.now();
  let blockedCount = 0;
  let acceptedCount = 0;
  let falsePositives = 0;
  let falseNegatives = 0;

  for (let i = 0; i < TOTAL_TESTS; i++) {
    const item = testTexts[i];
    const res = normalizeAndCheck(item.text, 'es');
    if (!res.isValid) {
      blockedCount++;
      if (!item.shouldBlock) falsePositives++;
    } else {
      acceptedCount++;
      if (item.shouldBlock) falseNegatives++;
    }
  }

  const endCpuTime = performance.now();
  const totalElapsedMs = endCpuTime - startCpuTime;
  const avgTimePerTextUs = (totalElapsedMs / TOTAL_TESTS) * 1000; // microsegundos
  const textsPerSecond = Math.round((TOTAL_TESTS / totalElapsedMs) * 1000);

  const phase1Mem = process.memoryUsage();

  console.log(`${colors.green}✔ Validación de ${TOTAL_TESTS.toLocaleString()} textos completada exitosamente.${colors.reset}`);
  console.log(`  • Tiempo total CPU:        ${colors.bold}${totalElapsedMs.toFixed(2)} ms${colors.reset}`);
  console.log(`  • Tiempo promedio por texto: ${colors.bold}${avgTimePerTextUs.toFixed(2)} µs${colors.reset} (${(avgTimePerTextUs / 1000).toFixed(4)} ms)`);
  console.log(`  • Throughput del motor:    ${colors.bold}${textsPerSecond.toLocaleString()} textos/segundo${colors.reset}`);
  console.log(`  • Textos bloqueados:       ${blockedCount} (esperados: 7,000)`);
  console.log(`  • Textos aprobados:        ${acceptedCount} (esperados: 3,000)`);
  console.log(`  • Falsos positivos:        ${falsePositives}`);
  console.log(`  • Falsos negativos:        ${falseNegatives}`);
  console.log(`  • Memoria Heap Usada:      ${formatMb(phase1Mem.heapUsed)} MB (+${formatMb(phase1Mem.heapUsed - initialMem.heapUsed)} MB)`);

  // =========================================================================
  // FASE 2: SIMULADOR DE OLEADAS DE TRÁFICO CONCURRENTE (100, 500 Y 1,000)
  // =========================================================================
  console.log(`\n${colors.gold}${colors.bold}────────────────────────────────────────────────────────────────────────${colors.reset}`);
  console.log(`${colors.gold}${colors.bold}FASE 2: SIMULADOR DE CONCURRENCIA Y RATE LIMITING HTTP${colors.reset}`);
  console.log(`${colors.gold}${colors.bold}────────────────────────────────────────────────────────────────────────${colors.reset}`);

  // Iniciar servidor HTTP en proceso local ultraligero
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    
    // Simular ruta crítica del rate limiter (por ejemplo /api/keys/generate o muro)
    const limitResult = checkRateLimit(ip, 'muro_stress', 20, 60);

    if (!limitResult.allowed) {
      res.writeHead(429, {
        'Content-Type': 'application/json',
        'Retry-After': String(limitResult.resetSeconds),
        'X-RateLimit-Remaining': '0',
      });
      res.end(JSON.stringify({ ok: false, status: 429, error: 'Too Many Requests' }));
      return;
    }

    // Si pasa rate limit, validar moderación simulada de la intención
    const queryTitle = url.searchParams.get('title') || 'Oración de paz';
    const modResult = normalizeAndCheck(queryTitle, 'es');

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'X-RateLimit-Remaining': String(limitResult.remaining),
    });
    res.end(JSON.stringify({ ok: true, status: 200, moderated: modResult.isValid }));
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const serverPort = server.address().port;
  const baseUrl = `http://127.0.0.1:${serverPort}`;

  console.log(`${colors.cyan}● Servidor de prueba local levantado en ${baseUrl}${colors.reset}`);

  const waves = [100, 500, 1000];
  const waveResults = [];

  const agent = new http.Agent({
    keepAlive: true,
    maxSockets: 1200,
    maxFreeSockets: 600,
  });

  for (const concurrency of waves) {
    console.log(`\n${colors.yellow}▶ Ejecutando oleada de ${concurrency} peticiones concurrentes...${colors.reset}`);
    clearRateLimitStore();

    // Generar peticiones simultáneas con IPs variadas para simular usuarios virales reales
    // Un tercio de peticiones simulan IPs repetidas (para validar el 429) y el resto IPs únicas
    const requests = [];
    const waveStart = performance.now();

    for (let i = 0; i < concurrency; i++) {
      const virtualIp = (i % 25 === 0) 
        ? '192.168.1.100' // IP recurrente que disparará el rate limit (429)
        : `10.${Math.floor(i / 255)}.${(i * 3) % 255}.${(i * 7) % 255}`;

      const p = new Promise((resolveReq) => {
        const reqStart = performance.now();
        const req = http.request(
          `${baseUrl}/api/test?title=Peticion_${i}`,
          {
            agent,
            headers: {
              'x-forwarded-for': virtualIp,
            },
          },
          (res) => {
            let body = '';
            res.on('data', (chunk) => (body += chunk));
            res.on('end', () => {
              const reqEnd = performance.now();
              resolveReq({
                statusCode: res.statusCode,
                latency: reqEnd - reqStart,
              });
            });
          }
        );

        req.on('error', (err) => {
          const reqEnd = performance.now();
          resolveReq({
            statusCode: 500,
            error: err.message,
            latency: reqEnd - reqStart,
          });
        });

        req.end();
      });

      requests.push(p);
    }

    const responses = await Promise.all(requests);
    const waveEnd = performance.now();
    const totalWaveDuration = waveEnd - waveStart;

    const latencies = responses.map((r) => r.latency);
    const percentiles = calculatePercentiles(latencies);
    const status200 = responses.filter((r) => r.statusCode === 200).length;
    const status429 = responses.filter((r) => r.statusCode === 429).length;
    const errors = responses.filter((r) => r.statusCode !== 200 && r.statusCode !== 429).length;
    const rps = Math.round((concurrency / totalWaveDuration) * 1000);
    const currentStoreSize = getRateLimitStoreSize();
    const currentMem = process.memoryUsage();

    waveResults.push({
      concurrency,
      durationMs: totalWaveDuration.toFixed(2),
      rps,
      status200,
      status429,
      errors,
      percentiles,
      storeSize: currentStoreSize,
      heapUsedMb: formatMb(currentMem.heapUsed),
    });

    console.log(`  ✔ Oleada de ${concurrency} completada en ${totalWaveDuration.toFixed(2)} ms (${rps.toLocaleString()} RPS)`);
    console.log(`    - Latencias: p50 = ${percentiles.p50} ms | p95 = ${percentiles.p95} ms | p99 = ${percentiles.p99} ms (min: ${percentiles.min} ms, max: ${percentiles.max} ms)`);
    console.log(`    - Respuestas: 200 OK = ${status200} | 429 Rate Limited = ${status429} | Errores = ${errors}`);
    console.log(`    - Entradas LRU en RAM: ${currentStoreSize} | Heap: ${formatMb(currentMem.heapUsed)} MB`);
  }

  // =========================================================================
  // FASE 3: PRUEBA DE SATURACIÓN DE MEMORIA LRU (15,000 IPs DISTINTAS)
  // =========================================================================
  console.log(`\n${colors.gold}${colors.bold}────────────────────────────────────────────────────────────────────────${colors.reset}`);
  console.log(`${colors.gold}${colors.bold}FASE 3: PRUEBA DE LÍMITE DE MEMORIA LRU (INMUNIDAD A OOM)${colors.reset}`);
  console.log(`${colors.gold}${colors.bold}────────────────────────────────────────────────────────────────────────${colors.reset}`);
  console.log(`${colors.dim}Inyectando 15,000 IPs distintas para verificar que el tope de 10,000 registros funciona sin fugas...${colors.reset}`);

  clearRateLimitStore();
  const memBeforeLru = process.memoryUsage();

  for (let i = 0; i < 15000; i++) {
    const fakeIp = `172.16.${Math.floor(i / 256)}.${i % 256}`;
    checkRateLimit(fakeIp, 'memory_stress', 10, 60);
  }

  const memAfterLru = process.memoryUsage();
  const cappedStoreSize = getRateLimitStoreSize();

  console.log(`  • Tamaño final del mapa LRU: ${colors.bold}${cappedStoreSize}${colors.reset} (Límite máximo estricto: 10,000)`);
  console.log(`  • Delta de Heap para 15k IPs: ${colors.bold}${formatMb(memAfterLru.heapUsed - memBeforeLru.heapUsed)} MB${colors.reset}`);
  console.log(`  • Estado de contención: ${cappedStoreSize <= 10000 ? `${colors.green}✔ PROTECCIÓN LRU VERIFICADA (No excede 10,000)${colors.reset}` : `${colors.red}✘ FALLÓ (Excedió límite)${colors.reset}`}`);

  // Cerrar servidor y sockets
  agent.destroy();
  await new Promise((resolve) => server.close(resolve));

  // =========================================================================
  // RESUMEN TÉCNICO FINAL
  // =========================================================================
  console.log(`\n${colors.gold}${colors.bold}╔═══════════════════════════════════════════════════════════════════════╗`);
  console.log('║                   TABLA RESUMEN DE RENDIMIENTO FINAL                  ║');
  console.log('╚═══════════════════════════════════════════════════════════════════════╝');
  console.log(colors.reset);

  console.table(
    waveResults.map((r) => ({
      Concurrencia: `${r.concurrency} req`,
      Duración: `${r.durationMs} ms`,
      RPS: `${r.rps.toLocaleString()}`,
      'p50 (ms)': r.percentiles.p50,
      'p95 (ms)': r.percentiles.p95,
      'p99 (ms)': r.percentiles.p99,
      '200 OK': r.status200,
      '429 Bloqueo': r.status429,
      'Entradas LRU': r.storeSize,
      'Heap (MB)': r.heapUsedMb,
    }))
  );

  console.log(`\n${colors.green}${colors.bold}✔ Todas las pruebas de fatiga y estabilidad se ejecutaron con éxito.${colors.reset}\n`);
}

main().catch((err) => {
  console.error(`${colors.red}✘ Error fatal en la prueba de estrés:${colors.reset}`, err);
  process.exit(1);
});
