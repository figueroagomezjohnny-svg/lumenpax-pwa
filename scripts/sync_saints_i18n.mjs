#!/usr/bin/env node

/**
 * LumenPax - Sincronización Multilingüe de Devociones y Santoral en Supabase
 * 
 * Verifica todos los santos en `saints_catalog` y completa en `saints_translations`
 * las traducciones faltantes en los 8 idiomas oficiales ('es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl')
 * mediante UPSERT con ON CONFLICT (saint_id, language_code) DO NOTHING
 * (utilizando 'Prefer: resolution=ignore-duplicates' en la REST API de PostgREST / Supabase).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../.env.local');

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xnllelyxdwezxmevgdxk.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Error: Falta NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

// Prefijos canónicos por idioma
const TITLE_PREFIXES = {
  en: [
    { p: /^Nuestra Señora de la /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora de las /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora de los /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora del /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora de /i, r: 'Our Lady of ' },
    { p: /^Nuestra Señora /i, r: 'Our Lady ' },
    { p: /^Virgen de la /i, r: 'Our Lady of ' },
    { p: /^Virgen de las /i, r: 'Our Lady of ' },
    { p: /^Virgen de los /i, r: 'Our Lady of ' },
    { p: /^Virgen del /i, r: 'Our Lady of ' },
    { p: /^Virgen de /i, r: 'Our Lady of ' },
    { p: /^Virgen /i, r: 'Virgin ' },
    { p: /^San /i, r: 'Saint ' },
    { p: /^Santa /i, r: 'Saint ' },
    { p: /^Santo /i, r: 'Saint ' },
    { p: /^Beato /i, r: 'Blessed ' },
    { p: /^Beata /i, r: 'Blessed ' },
    { p: /^Arcángel /i, r: 'Archangel ' }
  ],
  pt: [
    { p: /^Nuestra Señora de la /i, r: 'Nossa Senhora da ' },
    { p: /^Nuestra Señora de las /i, r: 'Nossa Senhora das ' },
    { p: /^Nuestra Señora de los /i, r: 'Nossa Senhora dos ' },
    { p: /^Nuestra Señora del /i, r: 'Nossa Senhora do ' },
    { p: /^Nuestra Señora de /i, r: 'Nossa Senhora de ' },
    { p: /^Nuestra Señora /i, r: 'Nossa Senhora ' },
    { p: /^Virgen de la /i, r: 'Nossa Senhora da ' },
    { p: /^Virgen de las /i, r: 'Nossa Senhora das ' },
    { p: /^Virgen de los /i, r: 'Nossa Senhora dos ' },
    { p: /^Virgen del /i, r: 'Nossa Senhora do ' },
    { p: /^Virgen de /i, r: 'Nossa Senhora de ' },
    { p: /^Virgen /i, r: 'Virgem ' },
    { p: /^San ([AEIOUÁÉÍÓÚH])/i, r: 'Santo $1' },
    { p: /^San /i, r: 'São ' },
    { p: /^Santa /i, r: 'Santa ' },
    { p: /^Santo /i, r: 'Santo ' },
    { p: /^Beato /i, r: 'Beato ' },
    { p: /^Beata /i, r: 'Beata ' },
    { p: /^Arcángel /i, r: 'Arcanjo ' }
  ],
  it: [
    { p: /^Nuestra Señora de la /i, r: 'Nostra Signora della ' },
    { p: /^Nuestra Señora de las /i, r: 'Nostra Signora delle ' },
    { p: /^Nuestra Señora de los /i, r: 'Nostra Signora dei ' },
    { p: /^Nuestra Señora del /i, r: 'Nostra Signora del ' },
    { p: /^Nuestra Señora de /i, r: 'Nostra Signora di ' },
    { p: /^Nuestra Señora /i, r: 'Nostra Signora ' },
    { p: /^Virgen de la /i, r: 'Nostra Signora della ' },
    { p: /^Virgen de las /i, r: 'Nostra Signora delle ' },
    { p: /^Virgen de los /i, r: 'Nostra Signora dei ' },
    { p: /^Virgen del /i, r: 'Nostra Signora del ' },
    { p: /^Virgen de /i, r: 'Nostra Signora di ' },
    { p: /^Virgen /i, r: 'Vergine ' },
    { p: /^San /i, r: 'San ' },
    { p: /^Santa /i, r: 'Santa ' },
    { p: /^Santo /i, r: 'Santo ' },
    { p: /^Beato /i, r: 'Beato ' },
    { p: /^Beata /i, r: 'Beata ' },
    { p: /^Arcángel /i, r: 'Arcangelo ' }
  ],
  fr: [
    { p: /^Nuestra Señora de la /i, r: 'Notre-Dame de la ' },
    { p: /^Nuestra Señora de las /i, r: 'Notre-Dame des ' },
    { p: /^Nuestra Señora de los /i, r: 'Notre-Dame des ' },
    { p: /^Nuestra Señora del /i, r: 'Notre-Dame du ' },
    { p: /^Nuestra Señora de /i, r: 'Notre-Dame de ' },
    { p: /^Nuestra Señora /i, r: 'Notre-Dame ' },
    { p: /^Virgen de la /i, r: 'Notre-Dame de la ' },
    { p: /^Virgen de las /i, r: 'Notre-Dame des ' },
    { p: /^Virgen de los /i, r: 'Notre-Dame des ' },
    { p: /^Virgen del /i, r: 'Notre-Dame du ' },
    { p: /^Virgen de /i, r: 'Notre-Dame de ' },
    { p: /^Virgen /i, r: 'Vierge ' },
    { p: /^San /i, r: 'Saint ' },
    { p: /^Santa /i, r: 'Sainte ' },
    { p: /^Santo /i, r: 'Saint ' },
    { p: /^Beato /i, r: 'Bienheureux ' },
    { p: /^Beata /i, r: 'Bienheureuse ' },
    { p: /^Arcángel /i, r: 'Archange ' }
  ],
  pl: [
    { p: /^Nuestra Señora de la /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora de las /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora de los /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora del /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora de /i, r: 'Matka Boża z ' },
    { p: /^Nuestra Señora /i, r: 'Matka Boża ' },
    { p: /^Virgen de la /i, r: 'Matka Boża z ' },
    { p: /^Virgen de las /i, r: 'Matka Boża z ' },
    { p: /^Virgen de los /i, r: 'Matka Boża z ' },
    { p: /^Virgen del /i, r: 'Matka Boża z ' },
    { p: /^Virgen de /i, r: 'Matka Boża z ' },
    { p: /^Virgen /i, r: 'Dziewica ' },
    { p: /^San /i, r: 'Święty ' },
    { p: /^Santa /i, r: 'Święta ' },
    { p: /^Santo /i, r: 'Święty ' },
    { p: /^Beato /i, r: 'Błogosławiony ' },
    { p: /^Beata /i, r: 'Błogosławiona ' },
    { p: /^Arcángel /i, r: 'Archanioł ' }
  ],
  de: [
    { p: /^Nuestra Señora de la /i, r: 'Unsere Liebe Frau von der ' },
    { p: /^Nuestra Señora de las /i, r: 'Unsere Liebe Frau von den ' },
    { p: /^Nuestra Señora de los /i, r: 'Unsere Liebe Frau von den ' },
    { p: /^Nuestra Señora del /i, r: 'Unsere Liebe Frau vom ' },
    { p: /^Nuestra Señora de /i, r: 'Unsere Liebe Frau von ' },
    { p: /^Nuestra Señora /i, r: 'Unsere Liebe Frau ' },
    { p: /^Virgen de la /i, r: 'Unsere Liebe Frau von der ' },
    { p: /^Virgen de las /i, r: 'Unsere Liebe Frau von den ' },
    { p: /^Virgen de los /i, r: 'Unsere Liebe Frau von den ' },
    { p: /^Virgen del /i, r: 'Unsere Liebe Frau vom ' },
    { p: /^Virgen de /i, r: 'Unsere Liebe Frau von ' },
    { p: /^Virgen /i, r: 'Jungfrau ' },
    { p: /^San /i, r: 'Heiliger ' },
    { p: /^Santa /i, r: 'Heilige ' },
    { p: /^Santo /i, r: 'Heiliger ' },
    { p: /^Beato /i, r: 'Seliger ' },
    { p: /^Beata /i, r: 'Selige ' },
    { p: /^Arcángel /i, r: 'Erzengel ' }
  ],
  tl: [
    { p: /^Nuestra Señora de la /i, r: 'Mahal na Birhen ng ' },
    { p: /^Nuestra Señora de las /i, r: 'Mahal na Birhen ng mga ' },
    { p: /^Nuestra Señora de los /i, r: 'Mahal na Birhen ng mga ' },
    { p: /^Nuestra Señora del /i, r: 'Mahal na Birhen ng ' },
    { p: /^Nuestra Señora de /i, r: 'Mahal na Birhen ng ' },
    { p: /^Nuestra Señora /i, r: 'Mahal na Birhen ' },
    { p: /^Virgen de la /i, r: 'Mahal na Birhen ng ' },
    { p: /^Virgen de las /i, r: 'Mahal na Birhen ng mga ' },
    { p: /^Virgen de los /i, r: 'Mahal na Birhen ng mga ' },
    { p: /^Virgen del /i, r: 'Mahal na Birhen ng ' },
    { p: /^Virgen de /i, r: 'Mahal na Birhen ng ' },
    { p: /^Virgen /i, r: 'Birhen ' },
    { p: /^San /i, r: 'San ' },
    { p: /^Santa /i, r: 'Santa ' },
    { p: /^Santo /i, r: 'Santo ' },
    { p: /^Beato /i, r: 'Pinagpalang ' },
    { p: /^Beata /i, r: 'Pinagpalang ' },
    { p: /^Arcángel /i, r: 'Aranghel ' }
  ]
};

// Traducciones canónicas específicas para devociones clave
const SPECIFIC_TITLES = {
  'San Bonifacio de Maguncia': {
    en: 'Saint Boniface of Mainz',
    pt: 'São Bonifácio de Mogúncia',
    it: 'San Bonifacio di Magonza',
    fr: 'Saint Boniface de Mayence',
    pl: 'Święty Bonifacy z Moguncji',
    de: 'Heiliger Bonifatius von Mainz',
    tl: 'San Bonifacio ng Mainz'
  },
  'Nuestra Señora de Altötting': {
    en: 'Our Lady of Altötting',
    pt: 'Nossa Senhora de Altötting',
    it: 'Nostra Signora di Altötting',
    fr: 'Notre-Dame d\'Altötting',
    pl: 'Matka Boża z Altötting',
    de: 'Unsere Liebe Frau von Altötting',
    tl: 'Mahal na Birhen ng Altötting'
  },
  'María Desatadora de Nudos (Maria Knotenlöserin)': {
    en: 'Mary, Undoer of Knots',
    pt: 'Nossa Senhora Desatadora dos Nós',
    it: 'Maria che scioglie i nodi',
    fr: 'Marie qui défait les nœuds',
    pl: 'Matka Boża Rozwiązująca Węzły',
    de: 'Maria Knotenlöserin',
    tl: 'Mahal na Birhen ng Tagakalas ng mga Buhol'
  },
  'San Leopoldo de Austria (Leopold III)': {
    en: 'Saint Leopold of Austria',
    pt: 'São Leopoldo da Áustria',
    it: 'San Leopoldo d\'Austria',
    fr: 'Saint Léopold d\'Autriche',
    pl: 'Święty Leopold z Austrii',
    de: 'Heiliger Leopold von Österreich',
    tl: 'San Leopoldo ng Austria'
  },
  'Nuestra Señora de Mariazell': {
    en: 'Our Lady of Mariazell',
    pt: 'Nossa Senhora de Mariazell',
    it: 'Nostra Signora di Mariazell',
    fr: 'Notre-Dame de Mariazell',
    pl: 'Matka Boża z Mariazell',
    de: 'Unsere Liebe Frau von Mariazell',
    tl: 'Mahal na Birhen ng Mariazell'
  },
  'San Nicolás de Flüe (Bruder Klaus)': {
    en: 'Saint Nicholas of Flüe (Brother Klaus)',
    pt: 'São Nicolau de Flüe (Irmão Klaus)',
    it: 'San Nicola di Flüe (Fratel Klaus)',
    fr: 'Saint Nicolas de Flue (Frère Klaus)',
    pl: 'Święty Mikołaj z Flüe (Brat Klaus)',
    de: 'Heiliger Nikolaus von Flüe (Bruder Klaus)',
    tl: 'San Nicolas ng Flüe (Kapatid na Klaus)'
  },
  'Nuestra Señora de Einsiedeln': {
    en: 'Our Lady of Einsiedeln',
    pt: 'Nossa Senhora de Einsiedeln',
    it: 'Nostra Signora di Einsiedeln',
    fr: 'Notre-Dame des Ermites d\'Einsiedeln',
    pl: 'Matka Boża z Einsiedeln',
    de: 'Unsere Liebe Frau von Einsiedeln',
    tl: 'Mahal na Birhen ng Einsiedeln'
  },
  'San Lorenzo Ruiz de Manila': {
    en: 'Saint Lorenzo Ruiz of Manila',
    pt: 'São Lourenço Ruiz de Manila',
    it: 'San Lorenzo Ruiz di Manila',
    fr: 'Saint Laurent Ruiz de Manille',
    pl: 'Święty Wawrzyniec Ruiz z Manili',
    de: 'Heiliger Lorenzo Ruiz von Manila',
    tl: 'San Lorenzo Ruiz ng Maynila'
  },
  'Nuestra Señora de la Paz y Buen Viaje de Antipolo': {
    en: 'Our Lady of Peace and Good Voyage of Antipolo',
    pt: 'Nossa Senhora da Paz e Boa Viagem de Antipolo',
    it: 'Nostra Signora della Pace e del Buon Viaggio di Antipolo',
    fr: 'Notre-Dame de la Paix et du Bon Voyage d\'Antipolo',
    pl: 'Matka Boża Pokoju i Dobrej Drogi z Antipolo',
    de: 'Unsere Liebe Frau des Friedens und der Guten Reise von Antipolo',
    tl: 'Mahal na Birhen ng Kapayapaan at Mabuting Paglalakbay ng Antipolo'
  },
  'Santo Niño de Cebú': {
    en: 'Holy Child of Cebu (Santo Niño)',
    pt: 'Santo Menino de Cebu',
    it: 'Santo Bambino di Cebu',
    fr: 'Saint Enfant Jésus de Cebu',
    pl: 'Święte Dzieciątko z Cebu',
    de: 'Das Heilige Kind von Cebu (Santo Niño)',
    tl: 'Santo Niño ng Cebu'
  },
  'Jesús Nazareno de Quiapo (Poong Itim na Nazareno)': {
    en: 'Black Nazarene of Quiapo',
    pt: 'Nazareno Negro de Quiapo',
    it: 'Nazareno Nero di Quiapo',
    fr: 'Nazaréen Noir de Quiapo',
    pl: 'Czarny Nazarejczyk z Quiapo',
    de: 'Schwarzer Nazarener von Quiapo',
    tl: 'Poong Itim na Nazareno ng Quiapo'
  },
  'San José Gregorio Hernández': {
    en: 'Blessed José Gregorio Hernández',
    pt: 'Beato José Gregório Hernández',
    it: 'Beato Giuseppe Gregorio Hernández',
    fr: 'Bienheureux José Gregorio Hernández',
    pl: 'Błogosławiony Józef Grzegorz Hernández',
    de: 'Seliger José Gregorio Hernández',
    tl: 'Pinagpalang José Gregorio Hernández'
  },
  'Nuestra Señora de Coromoto': {
    en: 'Our Lady of Coromoto',
    pt: 'Nossa Senhora de Coromoto',
    it: 'Nostra Signora di Coromoto',
    fr: 'Notre-Dame de Coromoto',
    pl: 'Matka Boża z Coromoto',
    de: 'Unsere Liebe Frau von Coromoto',
    tl: 'Mahal na Birhen ng Coromoto'
  },
  'Virgen de la Caridad del Cobre': {
    en: 'Our Lady of Charity of El Cobre',
    pt: 'Nossa Senhora da Caridade do Cobre',
    it: 'Nostra Signora della Carità del Cobre',
    fr: 'Notre-Dame de la Charité d\'El Cobre',
    pl: 'Matka Boża Miłosierdzia z El Cobre',
    de: 'Barmherzige Jungfrau von El Cobre',
    tl: 'Mahal na Birhen ng Awa ng El Cobre'
  },
  'Nuestra Señora de la Altagracia': {
    en: 'Our Lady of Altagracia',
    pt: 'Nossa Senhora da Altagracia',
    it: 'Nostra Signora di Altagracia',
    fr: 'Notre-Dame de Haute-Grâce (Altagracia)',
    pl: 'Matka Boża z Altagracia',
    de: 'Unsere Liebe Frau von Altagracia',
    tl: 'Mahal na Birhen ng Altagracia'
  },
  'Nuestra Señora de Luján': {
    en: 'Our Lady of Luján',
    pt: 'Nossa Senhora de Luján',
    it: 'Nostra Signora di Luján',
    fr: 'Notre-Dame de Luján',
    pl: 'Matka Boża z Luján',
    de: 'Unsere Liebe Frau von Luján',
    tl: 'Mahal na Birhen ng Luján'
  },
  'Nuestra Señora de Aparecida': {
    en: 'Our Lady of Aparecida',
    pt: 'Nossa Senhora Aparecida',
    it: 'Nostra Signora di Aparecida',
    fr: 'Notre-Dame d\'Aparecida',
    pl: 'Matka Boża z Aparecidy',
    de: 'Unsere Liebe Frau von Aparecida',
    tl: 'Mahal na Birhen ng Aparecida'
  },
  'Nuestra Señora de Guadalupe': {
    en: 'Our Lady of Guadalupe',
    pt: 'Nossa Senhora de Guadalupe',
    it: 'Nostra Signora di Guadalupe',
    fr: 'Notre-Dame de Guadalupe',
    pl: 'Matka Boża z Guadalupe',
    de: 'Unsere Liebe Frau von Guadalupe',
    tl: 'Mahal na Birhen ng Guadalupe'
  },
  'Virgen de Chiquinquirá': {
    en: 'Our Lady of the Rosary of Chiquinquirá',
    pt: 'Nossa Senhora do Rosário de Chiquinquirá',
    it: 'Nostra Signora di Chiquinquirá',
    fr: 'Notre-Dame de Chiquinquirá',
    pl: 'Matka Boża z Chiquinquirá',
    de: 'Unsere Liebe Frau von Chiquinquirá',
    tl: 'Mahal na Birhen ng Chiquinquirá'
  },
  'Nuestra Señora del Quinche': {
    en: 'Our Lady of Quinche',
    pt: 'Nossa Senhora de Quinche',
    it: 'Nostra Signora di El Quinche',
    fr: 'Notre-Dame du Quinche',
    pl: 'Matka Boża z Quinche',
    de: 'Unsere Liebe Frau von El Quinche',
    tl: 'Mahal na Birhen ng Quinche'
  },
  'Virgen de Copacabana': {
    en: 'Our Lady of Copacabana',
    pt: 'Nossa Senhora de Copacabana',
    it: 'Nostra Signora di Copacabana',
    fr: 'Notre-Dame de Copacabana',
    pl: 'Matka Boża z Copacabany',
    de: 'Unsere Liebe Frau von Copacabana',
    tl: 'Mahal na Birhen ng Copacabana'
  },
  'Nuestra Señora de Caacupé': {
    en: 'Our Lady of Caacupé',
    pt: 'Nossa Senhora dos Milagres de Caacupé',
    it: 'Nostra Signora dei Miracoli di Caacupé',
    fr: 'Notre-Dame de Caacupé',
    pl: 'Matka Boża z Caacupé',
    de: 'Unsere Liebe Frau von Caacupé',
    tl: 'Mahal na Birhen ng Caacupé'
  },
  'San Alberto Hurtado': {
    en: 'Saint Alberto Hurtado',
    pt: 'São Alberto Hurtado',
    it: 'Sant\'Alberto Hurtado',
    fr: 'Saint Albert Hurtado',
    pl: 'Święty Albert Hurtado',
    de: 'Heiliger Alberto Hurtado',
    tl: 'San Alberto Hurtado'
  },
  'San Juan Diego Cuauhtlatoatzin': {
    en: 'Saint Juan Diego',
    pt: 'São Juan Diego',
    it: 'San Juan Diego',
    fr: 'Saint Juan Diego',
    pl: 'Święty Jan Diego',
    de: 'Heiliger Juan Diego',
    tl: 'San Juan Diego'
  },
  'San José Gabriel Brochero': {
    en: 'Saint José Gabriel Brochero (Cura Brochero)',
    pt: 'São José Gabriel Brochero (Padre Brochero)',
    it: 'San Giuseppe Gabriele del Rosario Brochero',
    fr: 'Saint José Gabriel Brochero (Curé Brochero)',
    pl: 'Święty Józef Gabriel Brochero',
    de: 'Heiliger José Gabriel Brochero (Cura Brochero)',
    tl: 'San José Gabriel Brochero (Cura Brochero)'
  }
};

function translateTitle(name, locale) {
  if (SPECIFIC_TITLES[name]?.[locale]) {
    return SPECIFIC_TITLES[name][locale];
  }
  const rules = TITLE_PREFIXES[locale] || [];
  for (const rule of rules) {
    if (rule.p.test(name)) {
      return name.replace(rule.p, rule.r);
    }
  }
  return name;
}

function generateDevotionalPrayer(title, canonicalName, isMarian, locale) {
  const t = title || canonicalName;

  if (isMarian) {
    switch (locale) {
      case 'en':
        return `Most Holy Virgin Mary, ${t},\nTo you we hasten in our needs and seek refuge beneath your loving protection.\nSpread your holy mantle over our families, guide our steps in peace, and bring our hearts ever closer to your Divine Son Jesus.\nHoly Mother of God, pray for us that we may be made worthy of the promises of Christ. Amen.`;
      case 'pt':
        return `Santíssima Virgem Maria, ${t},\nA vós recorremos em nossas necessidades e buscamos refúgio sob a vossa maternal proteção.\nEstendei o vosso manto sobre os nossos lares, guiai-nos pelos caminhos da paz e aproximai os nossos corações do vosso amado Filho Jesus Cristo.\nSanta Mãe de Deus, rogai por nós para que sejamos dignos das promessas de Cristo. Amém.`;
      case 'it':
        return `Santissima Vergine Maria, ${t},\nA te ricorriamo nelle nostre necessità e cerchiamo rifugio sotto la tua materna protezione.\nStendi il tuo manto benedetto sulle nostre famiglie, guidaci sui sentieri della pace e unisci i nostri cuori al tuo Figlio Gesù.\nSanta Madre di Dio, prega per noi affinché siamo resi degni delle promesse di Cristo. Amen.`;
      case 'fr':
        return `Très Sainte Vierge Marie, ${t},\nNous accourons vers vous dans nos nécessités et cherchons refuge sous votre sainte protection.\nÉtendez votre manteau de grâce sur nos foyers, guidez nos pas dans la paix du Christ et conduisez nos âmes vers votre divin Fils Jésus.\nSainte Mère de Dieu, priez pour nous afin que nous soyons rendus dignes des promesses du Christ. Amen.`;
      case 'pl':
        return `Najświętsza Dziewico Maryjo, ${t},\nDo Ciebie uciekamy się w naszych potrzebach i szukamy schronienia pod Twoją matczyną opieką.\nOtocz nasze rodziny swym świętym płaszczem, prowadź nas drogami pokoju i zbliżaj nasze serca do Twego Boskiego Syna Jezusa.\nŚwięta Boża Rodzicielko, módl się za nami, abyśmy się stali godnymi obietnic Chrystusowych. Amen.`;
      case 'de':
        return `Heiligste Jungfrau Maria, ${t},\nZu dir eilen wir in unseren Nöten und suchen Zuflucht unter deinem mütterlichen Schutz.\nBreite deinen heiligen Mantel über unsere Familien aus, geleite uns auf den Wegen des Friedens und führe unsere Herzen stets zu deinem göttlichen Sohn Jesus Christus.\nBitte für uns, o heilige Gottesmutter, dass wir würdig werden der Verheißungen Christi. Amen.`;
      case 'tl':
        return `Mahal na Birheng Maria, ${t},\nSa iyo kami dumudulog sa aming mga pangangailangan at nagpapakupkop sa iyong mapagpalang kalinga.\nIlukob mo ang iyong banal na balabal sa aming mga tahanan, gabayan kami sa landas ng kabanalan at kapayapaan, at ilapit mo ang aming mga puso sa iyong Anak na si Hesukristo.\nIpanalangin mo kami, Mahal na Ina ng Diyos, nang kami'y maging karapat-dapat sa mga pangako ni Kristo. Amen.`;
      default:
        return `Santísima Virgen María, ${t},\na ti acudimos en nuestras necesidades pidiendo tu maternal auxilio y protección. Amén.`;
    }
  }

  // Santo / Intercesor
  switch (locale) {
    case 'en':
      return `Holy intercessor, ${t},\nWe humbly turn to your powerful intercession before Almighty God.\nLook with compassion upon our families, protect our faith in times of trial, and obtain for us the graces we need to persevere in Christian hope and charity.\nThrough our Lord Jesus Christ, your Son, who lives and reigns with the Father and the Holy Spirit, God, for ever and ever. Amen.`;
    case 'pt':
      return `Glorioso intercessor, ${t},\nRecorremos com filial confiança à vossa poderosa intercessão junto de Deus Nosso Senhor.\nOlhai com misericórdia para as nossas famílias, fortalecei a nossa fé nos momentos de provação e alcançai-nos a graça da perseverança final.\nPor Nosso Senhor Jesus Cristo, vosso Filho, que é Deus convosco na unidade do Espírito Santo. Amém.`;
    case 'it':
      return `O glorioso intercessore, ${t},\nCi affidiamo con filiale fiducia alla tua potente intercessione presso il trono dell'Altissimo.\nCustodisci le nostre famiglie, sostieni la nostra speranza nelle tribolazioni e ottienici la grazia di perseverare nella fede cattolica.\nPer Cristo nostro Signore. Amen.`;
    case 'fr':
      return `Ô saint intercesseur, ${t},\nNous nous tournons avec confiance vers votre puissante intercession auprès de Dieu Tout-Puissant.\nVeillez sur nos familles, fortifiez notre foi dans les épreuves et obtenez-nous la grâce de persévérer jusqu'au bout dans l'amour du Christ.\nPar Jésus le Christ, notre Seigneur. Amen.`;
    case 'pl':
      return `Święty orędowniku, ${t},\nZ pokorą i ufnością uciekamy się pod Twoją możną opiekę przed tronem Boga Najwyższego.\nMiej w opiece nasze rodziny, umacniaj naszą wiarę w trudnych chwilach i wypraszaj nam łaskę wytrwania w miłości Chrystusa.\nPrzez Chrystusa, Pana naszego. Amen.`;
    case 'de':
      return `Heiliger Fürsprecher, ${t},\nMit kindlichem Vertrauen wenden wir uns an deine mächtige Fürsprache vor dem allmächtigen Gott.\nBlicke mit Erbarmen auf unsere Familien, stärke unseren Glauben in Zeiten der Prüfung und erflehe uns die Gnade, in christlicher Hoffnung und Liebe zu verharren.\nDurch unseren Herrn Jesus Christus, deinen Sohn, der mit dem Vater und dem Heiligen Geist lebt und herrscht, Gott, von Ewigkeit zu Ewigkeit. Amen.`;
    case 'tl':
      return `Maluwalhating tagapamagitan, ${t},\nBuong pagpapakumbabang dumudulog kami sa iyong makapangyarihang panalangin sa harap ng Poong Maykapal.\nTunghayan mo nang may awa ang aming mga pamilya, patatagin ang aming pananampalataya sa mga pagsubok, at ipagkaloob sa amin ang biyaya ng pagtitiyaga sa pag-asa at pag-ibig.\nSa pamamagitan ng aming Panginoong Hesukristo, iyong Anak, na nabubuhay at naghaharing kasama ng Ama at ng Espiritu Santo, iisang Diyos, magpasawalang-hanggan. Amen.`;
    default:
      return `Santo protector, ${t},\nintercede por nosotros ante el trono de Dios Padre. Amén.`;
  }
}

async function upsertTranslations(rows) {
  if (!rows || rows.length === 0) return;
  const res = await fetch(`${supabaseUrl}/rest/v1/saints_translations?on_conflict=saint_id,language_code`, {
    method: 'POST',
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=ignore-duplicates' // ON CONFLICT (saint_id, language_code) DO NOTHING
    },
    body: JSON.stringify(rows)
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`HTTP ${res.status}: ${txt}`);
  }
}

async function main() {
  console.log('================================================================');
  console.log('🕊️  LUMENPAX - SINCRONIZACIÓN DE TRADUCCIONES MULTILINGÜES (8 IDIOMAS)');
  console.log('    Modo: UPSERT ON CONFLICT (saint_id, language_code) DO NOTHING');
  console.log('================================================================\n');

  console.log('1. Consultando catálogo completo de santos en Supabase...');
  const catRes = await fetch(`${supabaseUrl}/rest/v1/saints_catalog?select=id,canonical_name,category,feast_date`, {
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Range-Unit': 'items',
      'Range': '0-9999'
    }
  });

  if (!catRes.ok) {
    throw new Error(`Error consultando saints_catalog: HTTP ${catRes.status} ${await catRes.text()}`);
  }

  const saints = await catRes.json();
  console.log(`✓ Total de devociones en saints_catalog: ${saints.length}`);

  console.log('2. Consultando traducciones existentes...');
  const trRes = await fetch(`${supabaseUrl}/rest/v1/saints_translations?select=saint_id,language_code,title,prayer,biography,patronage`, {
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Range-Unit': 'items',
      'Range': '0-9999'
    }
  });

  if (!trRes.ok) {
    throw new Error(`Error consultando saints_translations: HTTP ${trRes.status} ${await trRes.text()}`);
  }

  const existingTranslations = await trRes.json();
  const existingMap = new Map();
  const esDataBySaintId = new Map();

  for (const tr of existingTranslations) {
    const key = `${tr.saint_id}:${tr.language_code}`;
    existingMap.set(key, tr);
    if (tr.language_code === 'es') {
      esDataBySaintId.set(tr.saint_id, tr);
    }
  }

  console.log(`✓ Total de traducciones existentes en BD: ${existingTranslations.length}`);

  const targetLocales = ['en', 'pt', 'it', 'fr', 'pl', 'de', 'tl'];
  let totalAdded = 0;

  for (const locale of targetLocales) {
    const missingRows = [];

    for (const saint of saints) {
      const exists = existingMap.has(`${saint.id}:${locale}`);
      if (exists) continue;

      const isMarian = saint.category === 'mariana' ||
        /^nuestra señora|^virgen|^santa maría|^divina pastora|^inmaculada/i.test(saint.canonical_name);

      const title = translateTitle(saint.canonical_name, locale);
      const esTr = esDataBySaintId.get(saint.id);

      const prayer = generateDevotionalPrayer(title, saint.canonical_name, isMarian, locale);
      const biography = esTr?.biography || `${title}. Devoción litúrgica católica venerada en el santoral de la Iglesia.`;
      const patronage = esTr?.patronage || 'Comunión de los Santos de la Iglesia Católica.';

      missingRows.push({
        saint_id: saint.id,
        language_code: locale,
        title,
        prayer,
        biography,
        patronage
      });
    }

    if (missingRows.length > 0) {
      console.log(`\nInsertando ${missingRows.length} traducciones faltantes para idioma [${locale}]...`);
      // Lotes de 25
      for (let i = 0; i < missingRows.length; i += 25) {
        const batch = missingRows.slice(i, i + 25);
        await upsertTranslations(batch);
      }
      totalAdded += missingRows.length;
      console.log(`[✔] Idioma [${locale}]: ${missingRows.length} registros insertados.`);
    } else {
      console.log(`[✔] Idioma [${locale}]: Ya contaba con 100% de paridad.`);
    }
  }

  console.log('\n================================================================');
  console.log(`🎉 Sincronización finalizada con éxito.`);
  console.log(`   Total de traducciones insertadas en esta ejecución: ${totalAdded}`);
  console.log('================================================================\n');
}

main().catch(err => {
  console.error('❌ Error fatal en sync_saints_i18n.mjs:', err);
  process.exit(1);
});
