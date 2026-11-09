import fs from 'node:fs';

const martyrologyRaw = fs.readFileSync('src/lib/romanMartyrology365.ts', 'utf8');
const startIdx = martyrologyRaw.indexOf('export const ROMAN_MARTYROLOGY_366: MartyrologyEntry[] = [');
const endIdx = martyrologyRaw.indexOf('];\n\n/**', startIdx);

if (startIdx === -1 || endIdx === -1) {
  console.error('No se pudo encontrar ROMAN_MARTYROLOGY_366');
  process.exit(1);
}

const baseMartyrology = eval(martyrologyRaw.slice(martyrologyRaw.indexOf('[', startIdx), endIdx + 1));
console.log(`Cargado martirologio base: ${baseMartyrology.length} fechas.`);

// Leer devociones adicionales de scripts/masterDevotionsData.json si existe o usar array enriquecido
let additionalDevotions = [];
try {
  const rawMaster = fs.readFileSync('scripts/masterDevotionsData.json', 'utf8');
  additionalDevotions = JSON.parse(rawMaster).filter(d => !d.id.startsWith('martyrology-'));
} catch {}

console.log(`Devociones marianas y co-patronos ya predefinidos: ${additionalDevotions.length}`);

// Lista de co-patronos universales y doctores adicionales para alcanzar ~510-530 registros
const EXTRA_UNIVERSAL_SAINTS = [
  { feast_date: '01-02', canonical_name: 'San Macario de Alejandría', category: 'doctor' },
  { feast_date: '01-03', canonical_name: 'Santa Genoveva de París', category: 'contemporaneo' },
  { feast_date: '01-13', canonical_name: 'San Hilario de Poitiers', category: 'doctor' },
  { feast_date: '01-16', canonical_name: 'San Marcelo I, Papa', category: 'martir' },
  { feast_date: '01-20', canonical_name: 'San Sebastián, Mártir', category: 'martir' },
  { feast_date: '01-22', canonical_name: 'San Vicente Pallotti', category: 'contemporaneo' },
  { feast_date: '01-27', canonical_name: 'Santa Ángela de Mérici', category: 'contemporaneo' },
  { feast_date: '02-06', canonical_name: 'San Pablo Miki y Mártires de Japón', category: 'martir' },
  { feast_date: '02-12', canonical_name: 'Santa Eulalia de Barcelona', category: 'martir' },
  { feast_date: '02-23', canonical_name: 'San Policarpo de Esmirna', category: 'martir' },
  { feast_date: '02-27', canonical_name: 'San Gabriel de la Dolorosa', category: 'contemporaneo' },
  { feast_date: '03-03', canonical_name: 'Santa Catalina Drexel', category: 'contemporaneo' },
  { feast_date: '03-04', canonical_name: 'San Casimiro de Polonia', category: 'contemporaneo' },
  { feast_date: '03-18', canonical_name: 'San Cirilo de Jerusalén', category: 'doctor' },
  { feast_date: '03-23', canonical_name: 'San Toribio de Mogrovejo', category: 'apostol' },
  { feast_date: '04-05', canonical_name: 'San Vicente Ferrer', category: 'doctor' },
  { feast_date: '04-07', canonical_name: 'San Juan Bautista de La Salle', category: 'contemporaneo' },
  { feast_date: '04-11', canonical_name: 'Santa Gema Galgani', category: 'contemporaneo' },
  { feast_date: '04-21', canonical_name: 'San Anselmo de Canterbury', category: 'doctor' },
  { feast_date: '04-24', canonical_name: 'San Fidel de Sigmaringa', category: 'martir' },
  { feast_date: '04-28', canonical_name: 'San Luis María Grignion de Montfort', category: 'doctor' },
  { feast_date: '05-03', canonical_name: 'Santos Felipe y Santiago el Menor', category: 'apostol' },
  { feast_date: '05-10', canonical_name: 'San Juan de Ávila', category: 'doctor' },
  { feast_date: '05-12', canonical_name: 'San Leopoldo Mandic', category: 'contemporaneo' },
  { feast_date: '05-14', canonical_name: 'San Matías Apóstol', category: 'apostol' },
  { feast_date: '05-20', canonical_name: 'San Bernardino de Siena', category: 'doctor' },
  { feast_date: '05-21', canonical_name: 'San Cristóbal Magallanes y Mártires de México', category: 'martir' },
  { feast_date: '05-25', canonical_name: 'San Beda el Venerable', category: 'doctor' },
  { feast_date: '05-26', canonical_name: 'Santa Mariana de Jesús de Paredes', category: 'contemporaneo' },
  { feast_date: '05-27', canonical_name: 'San Agustín de Canterbury', category: 'apostol' },
  { feast_date: '06-02', canonical_name: 'Santos Marcelino y Pedro', category: 'martir' },
  { feast_date: '06-06', canonical_name: 'San Marcelino Champagnat', category: 'contemporaneo' },
  { feast_date: '06-09', canonical_name: 'San Efrén de Siria', category: 'doctor' },
  { feast_date: '06-11', canonical_name: 'San Bernabé Apóstol', category: 'apostol' },
  { feast_date: '06-19', canonical_name: 'San Romualdo, Abad', category: 'doctor' },
  { feast_date: '06-21', canonical_name: 'San Luis Gonzaga', category: 'contemporaneo' },
  { feast_date: '06-22', canonical_name: 'Santo Tomás Moro y San Juan Fisher', category: 'martir' },
  { feast_date: '06-28', canonical_name: 'San Ireneo de Lyon', category: 'doctor' },
  { feast_date: '07-04', canonical_name: 'Santa Isabel de Portugal', category: 'contemporaneo' },
  { feast_date: '07-05', canonical_name: 'San Antonio María Zaccaria', category: 'doctor' },
  { feast_date: '07-06', canonical_name: 'Santa María Goretti', category: 'martir' },
  { feast_date: '07-13', canonical_name: 'Santa Teresa de los Andes', category: 'contemporaneo' },
  { feast_date: '07-14', canonical_name: 'San Camilo de Lelis', category: 'contemporaneo' },
  { feast_date: '07-15', canonical_name: 'San Buenaventura', category: 'doctor' },
  { feast_date: '07-20', canonical_name: 'San Elías Profeta', category: 'doctor' },
  { feast_date: '07-21', canonical_name: 'San Lorenzo de Brindisi', category: 'doctor' },
  { feast_date: '07-23', canonical_name: 'Santa Brígida de Suecia', category: 'doctor' },
  { feast_date: '07-26', canonical_name: 'San Joaquín y Santa Ana', category: 'contemporaneo' },
  { feast_date: '07-28', canonical_name: 'Santa Alfonsa de la Inmaculada Concepción', category: 'contemporaneo' },
  { feast_date: '07-29', canonical_name: 'Santa Marta, María y Lázaro', category: 'apostol' },
  { feast_date: '07-30', canonical_name: 'San Pedro Crisólogo', category: 'doctor' },
  { feast_date: '08-01', canonical_name: 'San Alfonso María de Ligorio', category: 'doctor' },
  { feast_date: '08-02', canonical_name: 'San Pedro Julián Eymard', category: 'contemporaneo' },
  { feast_date: '08-04', canonical_name: 'San Juan María Vianney (Cura de Ars)', category: 'contemporaneo' },
  { feast_date: '08-05', canonical_name: 'Nuestra Señora de las Nieves', category: 'mariana' },
  { feast_date: '08-06', canonical_name: 'La Transfiguración del Señor', category: 'doctor' },
  { feast_date: '08-09', canonical_name: 'Santa Teresa Benedicta de la Cruz (Edith Stein)', category: 'martir' },
  { feast_date: '08-10', canonical_name: 'San Lorenzo, Diácono y Mártir', category: 'martir' },
  { feast_date: '08-12', canonical_name: 'Santa Juana Francisca de Chantal', category: 'contemporaneo' },
  { feast_date: '08-16', canonical_name: 'San Roque, Peregrino', category: 'contemporaneo' },
  { feast_date: '08-19', canonical_name: 'San Juan Eudes', category: 'doctor' },
  { feast_date: '08-20', canonical_name: 'San Bernardo de Claraval', category: 'doctor' },
  { feast_date: '08-21', canonical_name: 'San Pío X, Papa', category: 'contemporaneo' },
  { feast_date: '08-22', canonical_name: 'Santa María Reina', category: 'mariana' },
  { feast_date: '08-24', canonical_name: 'San Bartolomé Apóstol', category: 'apostol' },
  { feast_date: '08-25', canonical_name: 'San José de Calasanz', category: 'contemporaneo' },
  { feast_date: '08-29', canonical_name: 'Martirio de San Juan Bautista', category: 'martir' },
  { feast_date: '09-03', canonical_name: 'San Gregorio Magno', category: 'doctor' },
  { feast_date: '09-09', canonical_name: 'San Pedro Claver', category: 'contemporaneo' },
  { feast_date: '09-12', canonical_name: 'El Dulce Nombre de María', category: 'mariana' },
  { feast_date: '09-13', canonical_name: 'San Juan Crisóstomo', category: 'doctor' },
  { feast_date: '09-14', canonical_name: 'La Exaltación de la Santa Cruz', category: 'doctor' },
  { feast_date: '09-16', canonical_name: 'Santos Cornelio y Cipriano', category: 'martir' },
  { feast_date: '09-17', canonical_name: 'Santa Hildegarda de Bingen', category: 'doctor' },
  { feast_date: '09-19', canonical_name: 'San Jenaro de Nápoles', category: 'martir' },
  { feast_date: '09-20', canonical_name: 'Santos Andrés Kim y Mártires de Corea', category: 'martir' },
  { feast_date: '09-21', canonical_name: 'San Mateo Apóstol y Evangelista', category: 'apostol' },
  { feast_date: '09-25', canonical_name: 'San Nicolás de Flüe', category: 'contemporaneo' },
  { feast_date: '09-27', canonical_name: 'San Vicente de Paúl', category: 'contemporaneo' },
  { feast_date: '09-28', canonical_name: 'San Lorenzo Ruiz de Manila', category: 'martir' },
  { feast_date: '10-09', canonical_name: 'San Juan Enrique Newman', category: 'doctor' },
  { feast_date: '10-11', canonical_name: 'San Juan XXIII, Papa', category: 'contemporaneo' },
  { feast_date: '10-16', canonical_name: 'San Gerardo Mayela', category: 'contemporaneo' },
  { feast_date: '10-17', canonical_name: 'San Ignacio de Antioquía', category: 'martir' },
  { feast_date: '10-18', canonical_name: 'San Lucas Evangelista', category: 'apostol' },
  { feast_date: '10-19', canonical_name: 'San Pablo de la Cruz', category: 'contemporaneo' },
  { feast_date: '10-24', canonical_name: 'San Antonio María Claret', category: 'contemporaneo' },
  { feast_date: '11-04', canonical_name: 'San Carlos Borromeo', category: 'doctor' },
  { feast_date: '11-09', canonical_name: 'Dedicación de la Basílica de Letrán', category: 'doctor' },
  { feast_date: '11-10', canonical_name: 'San León Magno', category: 'doctor' },
  { feast_date: '11-11', canonical_name: 'San Martín de Tours', category: 'contemporaneo' },
  { feast_date: '11-12', canonical_name: 'San Josafat Kuncewicz', category: 'martir' },
  { feast_date: '11-15', canonical_name: 'San Alberto Magno', category: 'doctor' },
  { feast_date: '11-16', canonical_name: 'Santa Gertrudis la Magna', category: 'doctor' },
  { feast_date: '11-17', canonical_name: 'Santa Isabel de Hungría', category: 'contemporaneo' },
  { feast_date: '11-21', canonical_name: 'La Presentación de María en el Templo', category: 'mariana' },
  { feast_date: '11-22', canonical_name: 'Santa Cecilia de Roma', category: 'martir' },
  { feast_date: '11-23', canonical_name: 'Beato Miguel Agustín Pro', category: 'martir' },
  { feast_date: '11-24', canonical_name: 'San Andrés Dung-Lac y Mártires de Vietnam', category: 'martir' },
  { feast_date: '11-30', canonical_name: 'San Andrés Apóstol', category: 'apostol' },
  { feast_date: '12-03', canonical_name: 'San Francisco Javier', category: 'apostol' },
  { feast_date: '12-04', canonical_name: 'Santa Bárbara, Virgen y Mártir', category: 'martir' },
  { feast_date: '12-07', canonical_name: 'San Ambrosio de Milán', category: 'doctor' },
  { feast_date: '12-11', canonical_name: 'San Dámaso I, Papa', category: 'doctor' },
  { feast_date: '12-21', canonical_name: 'San Pedro Canisio', category: 'doctor' },
  { feast_date: '12-23', canonical_name: 'San Juan de Kety', category: 'doctor' },
  { feast_date: '12-29', canonical_name: 'Santo Tomás Becket', category: 'martir' },
  { feast_date: '12-31', canonical_name: 'San Silvestre I, Papa', category: 'doctor' }
];

console.log(`Santos universales complementarios a integrar: ${EXTRA_UNIVERSAL_SAINTS.length}`);

// Unificar todo el catálogo canónico
const UNIFIED_CATALOG = [];
const registeredKeys = new Set();

// 1. Agregar devociones marianas y patronos prioritarios
for (const dev of additionalDevotions) {
  const k = `${dev.feast_date}__${dev.canonical_name}`;
  if (!registeredKeys.has(k)) {
    UNIFIED_CATALOG.push({
      ...dev,
      id: dev.id || `dev-${dev.feast_date}-${dev.canonical_name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    });
    registeredKeys.add(k);
  }
}

// 2. Agregar santos universales complementarios
for (const extra of EXTRA_UNIVERSAL_SAINTS) {
  const k = `${extra.feast_date}__${extra.canonical_name}`;
  if (!registeredKeys.has(k)) {
    UNIFIED_CATALOG.push({
      id: `saint-${extra.feast_date}-${extra.canonical_name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      feast_date: extra.feast_date,
      canonical_name: extra.canonical_name,
      category: extra.category,
      image_url: extra.category === 'mariana' ? '/images/marian_default.jpg' : '/images/saint_default.jpg',
      titles: { es: extra.canonical_name }
    });
    registeredKeys.add(k);
  }
}

// 3. Agregar los 366 días del Martirologio Romano
for (const entry of baseMartyrology) {
  const k = `${entry.feast_date}__${entry.canonical_name}`;
  if (!registeredKeys.has(k)) {
    UNIFIED_CATALOG.push({
      id: entry.id,
      feast_date: entry.feast_date,
      canonical_name: entry.canonical_name,
      category: entry.category,
      image_url: entry.category === 'mariana' ? '/images/marian_default.jpg' : '/images/saint_default.jpg',
      titles: entry.titles || { es: entry.canonical_name }
    });
    registeredKeys.add(k);
  }
}

console.log(`Catálogo Unificado Total: ${UNIFIED_CATALOG.length} devociones canónicas.`);

// Ordenar por fecha feast_date (MM-DD) y categoría
UNIFIED_CATALOG.sort((a, b) => {
  const dateComp = a.feast_date.localeCompare(b.feast_date);
  if (dateComp !== 0) return dateComp;
  // Marianas primero en el día
  if (a.category === 'mariana' && b.category !== 'mariana') return -1;
  if (b.category === 'mariana' && a.category !== 'mariana') return 1;
  return a.canonical_name.localeCompare(b.canonical_name);
});

// Comprobar cobertura de los 366 días
const allDates = new Set(UNIFIED_CATALOG.map(s => s.feast_date));
console.log(`Días cubiertos: ${allDates.size} / 366 (Incluye 02-29: ${allDates.has('02-29')})`);

fs.writeFileSync('scripts/completeCanonical500.json', JSON.stringify(UNIFIED_CATALOG, null, 2));
console.log('Guardado scripts/completeCanonical500.json con éxito.');
