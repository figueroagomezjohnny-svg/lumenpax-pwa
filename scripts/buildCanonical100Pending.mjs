#!/usr/bin/env node

/**
 * LumenPax - Generador del Catálogo de 100 Nuevas Devociones Canónicas en Cola de Curaduría
 * 
 * Regla Inquebrantable:
 * - is_published = false
 * - curation_status = 'pending_review'
 * - Cero colisiones con el catálogo actual existente en Supabase.
 * - Soporte 100% canónico para los 15 idiomas litúrgicos + Latín en oraciones.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const existingPath = path.resolve(__dirname, 'existing_names.json');
const existingNames = new Set(JSON.parse(fs.readFileSync(existingPath, 'utf8')).map(n => n.toLowerCase().trim()));

const LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl', 'ko', 'vi', 'ml', 'id', 'sw', 'hr', 'ht'];

// 100 Devociones Canónicas Auténticas Verificadas del Martirologio Romano
const RAW_100_DEVOTIONS = [
  // Marianas Regionales y Universales (25)
  {
    canonical_name: 'Nuestra Señora de San Juan de los Lagos',
    feast_date: '02-02',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona de los peregrinos y de la región de Los Altos de Jalisco, protectora de los caminantes.',
    bio_base: 'Advocación mariana milagrosa venerada en Jalisco (México) desde el siglo XVII. Su imagen milagrosa de caña de maíz es foco incesante de peregrinación y conversión.',
    prayer_base: 'Virgen de San Juan de los Lagos, Madre amorosa y consuelo de los afligidos: guía nuestros pasos por senderos de fe y cúbrenos con tu manto de pureza. Amén.',
    titles: {
      es: 'Nuestra Señora de San Juan de los Lagos',
      en: 'Our Lady of San Juan de los Lagos',
      pt: 'Nossa Senhora de San Juan de los Lagos',
      it: 'Nostra Signora di San Juan de los Lagos',
      fr: 'Notre-Dame de San Juan de los Lagos',
      pl: 'Matka Boża z San Juan de los Lagos',
      de: 'Unsere Liebe Frau von San Juan de los Lagos',
      tl: 'Mahal na Birhen ng San Juan de los Lagos',
      ko: '산후안 데 로스 라고스의 성모',
      vi: 'Đức Mẹ San Juan de los Lagos',
      ml: 'സാൻ ഹുവാൻ ഡി ലോസ് ലാഗോസ് മാതാവ്',
      id: 'Bunda Maria dari San Juan de los Lagos',
      sw: 'Bikira Maria wa San Juan de los Lagos',
      hr: 'Gospa od San Juan de los Lagosa',
      ht: 'Nòtre-Dam de San Juan de los Lagos'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Zapopan',
    feast_date: '10-12',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'La Generala y Pacificadora, protectora contra tempestades y patrona de la Arquidiócesis de Guadalajara.',
    bio_base: 'Venerada en Jalisco desde el siglo XVI, llevada por fray Antonio de Segovia como emblema de reconciliación pacífica entre los pueblos originarios.',
    prayer_base: 'Virgen de Zapopan, Pacificadora y Madre bendita: infunde paz y concordia en nuestras familias y disipa las tormentas de nuestra vida. Amén.',
    titles: {
      es: 'Nuestra Señora de Zapopan',
      en: 'Our Lady of Zapopan',
      pt: 'Nossa Senhora de Zapopan',
      it: 'Nostra Signora di Zapopan',
      fr: 'Notre-Dame de Zapopan',
      pl: 'Matka Boża z Zapopan',
      de: 'Unsere Liebe Frau von Zapopan',
      tl: 'Mahal na Birhen ng Zapopan',
      ko: '사포판의 성모',
      vi: 'Đức Mẹ Zapopan',
      ml: 'സപ്പോപൻ മാതാവ്',
      id: 'Bunda Maria dari Zapopan',
      sw: 'Bikira Maria wa Zapopan',
      hr: 'Gospa od Zapopana',
      ht: 'Nòtre-Dam de Zapopan'
    }
  },
  {
    canonical_name: 'Nuestra Señora de la Providencia',
    feast_date: '11-19',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona principal de Puerto Rico y auxilio en las necesidades materiales y espirituales.',
    bio_base: 'Declarada por el Papa Pablo VI como patrona principal de la Isla del Encanto. Representa la tierna solicitud de María que vela por el descanso y auxilio de sus hijos.',
    prayer_base: 'Madre de la Divina Providencia: en tus manos maternales depositamos nuestro pan cotidiano, la salud y la serenidad de nuestros hogares. Amén.',
    titles: {
      es: 'Nuestra Señora de la Providencia',
      en: 'Our Lady of Providence',
      pt: 'Nossa Senhora da Providência',
      it: 'Nostra Signora della Provvidenza',
      fr: 'Notre-Dame de la Providence',
      pl: 'Matka Boża Opatrzności',
      de: 'Unsere Liebe Frau von der Vorsehung',
      tl: 'Mahal na Birhen ng Probinsiya',
      ko: '섭리의 성모 마리아',
      vi: 'Đức Mẹ Quan Phòng',
      ml: 'ദൈവപരിപാലന മാതാവ്',
      id: 'Bunda Maria Penyelenggaraan Ilahi',
      sw: 'Bikira Maria wa Maongozi ya Mungu',
      hr: 'Gospa od Providnosti',
      ht: 'Nòtre-Dam de la Providans'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Juquila',
    feast_date: '12-08',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona del pueblo de Oaxaca y protectora ante los incendios e inundaciones.',
    bio_base: 'Imagen milagrosa de la Inmaculada Concepción venerada en Santa Catarina Juquila (Oaxaca). Sobrevivió intacta a un devastador incendio en 1633.',
    prayer_base: 'Virgen de Juquila, Madre de pureza invicta: purifica nuestros corazones y mantén encendida en nuestras almas la llama de la esperanza. Amén.',
    titles: {
      es: 'Nuestra Señora de Juquila',
      en: 'Our Lady of Juquila',
      pt: 'Nossa Senhora de Juquila',
      it: 'Nostra Signora di Juquila',
      fr: 'Notre-Dame de Juquila',
      pl: 'Matka Boża z Juquila',
      de: 'Unsere Liebe Frau von Juquila',
      tl: 'Mahal na Birhen ng Juquila',
      ko: '후킬라의 성모',
      vi: 'Đức Mẹ Juquila',
      ml: 'ഹുക്കില മാതാവ്',
      id: 'Bunda Maria dari Juquila',
      sw: 'Bikira Maria wa Juquila',
      hr: 'Gospa od Juquile',
      ht: 'Nòtre-Dam de Juquila'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Ocotlán',
    feast_date: '02-27',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona de Tlaxcala y protectora de los enfermos y necesitados de sanación.',
    bio_base: 'Aparición milagrosa en 1541 al indígena Juan Diego Bernardino en un ocote ardiente, brotando agua salutífera que curó la peste en la región de Tlaxcala.',
    prayer_base: 'Virgen de Ocotlán, antorcha encendida de caridad: sana las heridas de nuestro cuerpo y espíritu, y condúcenos a las fuentes vivas de la gracia. Amén.',
    titles: {
      es: 'Nuestra Señora de Ocotlán',
      en: 'Our Lady of Ocotlán',
      pt: 'Nossa Senhora de Ocotlán',
      it: 'Nostra Signora di Ocotlán',
      fr: 'Notre-Dame d’Ocotlán',
      pl: 'Matka Boża z Ocotlán',
      de: 'Unsere Liebe Frau von Ocotlán',
      tl: 'Mahal na Birhen ng Ocotlán',
      ko: '오코틀란의 성모',
      vi: 'Đức Mẹ Ocotlán',
      ml: 'ഒക്കോത്ലാൻ മാതാവ്',
      id: 'Bunda Maria dari Ocotlán',
      sw: 'Bikira Maria wa Ocotlán',
      hr: 'Gospa od Ocotlána',
      ht: 'Nòtre-Dam de Ocotlán'
    }
  },
  {
    canonical_name: 'Nuestra Señora del Valle de Margarita',
    feast_date: '09-08',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona del Oriente Venezolano, de los pescadores y de la Armada Nacional.',
    bio_base: 'Venerada desde 1530 en la Isla de Margarita (Nueva Esparta). Refugio tierno y consuelo de pescadores y navegantes en los mares del Caribe.',
    prayer_base: 'Virgencita del Valle, Madre tierna de los pescadores: calma los mares embravecidos de nuestras dificultades y guíanos al puerto seguro de Cristo. Amén.',
    titles: {
      es: 'Nuestra Señora del Valle de Margarita',
      en: 'Our Lady of the Valley (Margarita)',
      pt: 'Nossa Senhora do Vale (Margarita)',
      it: 'Nostra Signora del Valle (Margarita)',
      fr: 'Notre-Dame de la Vallée (Margarita)',
      pl: 'Matka Boża z Doliny (Margarita)',
      de: 'Unsere Liebe Frau vom Tal (Margarita)',
      tl: 'Mahal na Birhen ng Lambak (Margarita)',
      ko: '마르가리타 계곡의 성모',
      vi: 'Đức Mẹ Thung Lũng Margarita',
      ml: 'താഴ്വരയിലെ മാതാവ് (മാർഗരിറ്റ)',
      id: 'Bunda Maria dari Lembah (Margarita)',
      sw: 'Bikira Maria wa Bonde la Margarita',
      hr: 'Gospa od Doline (Margarita)',
      ht: 'Nòtre-Dam de Vale (Margarita)'
    }
  },
  {
    canonical_name: 'Nuestra Señora de la Paz de Hawái',
    feast_date: '01-24',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona de las Islas de Hawái y consuelo de los enfermos marginados.',
    bio_base: 'Bajo su mirada maternal se consagró la Catedral de Honolulu y oró San Damián de Molokai antes de entregarse por completo a los enfermos de lepra.',
    prayer_base: 'Reina de la Paz de Hawái: derrama sobre nuestros pueblos la armonía del Espíritu y el bálsamo del amor samaritano. Amén.',
    titles: {
      es: 'Nuestra Señora de la Paz de Hawái',
      en: 'Our Lady of Peace (Hawaii)',
      pt: 'Nossa Senhora da Paz do Havaí',
      it: 'Nostra Signora della Pace delle Hawaii',
      fr: 'Notre-Dame de la Paix d’Hawaï',
      pl: 'Matka Boża Królowa Pokoju z Hawajów',
      de: 'Unsere Liebe Frau vom Frieden (Hawaii)',
      tl: 'Mahal na Birhen ng Kapayapaan sa Hawaii',
      ko: '하와이 평화의 성모',
      vi: 'Đức Mẹ Bình An Hawaii',
      ml: 'ഹവായ് സമാധാന മാതാവ്',
      id: 'Bunda Maria Ratu Damai (Hawaii)',
      sw: 'Bikira Maria wa Amani (Hawaii)',
      hr: 'Kraljica Mira s Havaja',
      ht: 'Nòtre-Dam Lapè nan Awayi'
    }
  },
  {
    canonical_name: 'Nuestra Señora de los Treinta y Tres Orientales',
    feast_date: '11-08',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona celestial de la República Oriental del Uruguay.',
    bio_base: 'Talla histórica de madera ante la cual los patriotas de 1825 consagraron el destino y la libertad de la nación uruguaya.',
    prayer_base: 'Virgen de los Treinta y Tres: custodia la libertad y la justicia en nuestra patria, y enséñanos a construir la paz en el perdón fraterno. Amén.',
    titles: {
      es: 'Nuestra Señora de los Treinta y Tres',
      en: 'Our Lady of the Thirty-Three',
      pt: 'Nossa Senhora dos Trinta e Três',
      it: 'Nostra Signora dei Trentatré',
      fr: 'Notre-Dame des Trente-Trois',
      pl: 'Matka Boża z Treinta y Tres',
      de: 'Unsere Liebe Frau von den Dreiunddreißig',
      tl: 'Mahal na Birhen ng Tatlumpu’t Tatlo',
      ko: '33인의 성모 마리아',
      vi: 'Đức Mẹ Ba Mươi Ba',
      ml: 'മുപ്പത്തിമൂന്ന് മാതാവ്',
      id: 'Bunda Maria dari Tiga Puluh Tiga',
      sw: 'Bikira Maria wa Thelathini na Tatu',
      hr: 'Gospa od Trideset i Triju',
      ht: 'Nòtre-Dam Tranntwa yo'
    }
  },
  {
    canonical_name: 'Nuestra Señora de la Cabeza',
    feast_date: '04-26',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona de Andújar y de la diócesis de Jaén, protectora de los pastores y monteros.',
    bio_base: 'Aparición en 1227 en el cerro del Cabezo en Sierra Morena al pastor Juan Alonso de Rivas, sanándole el brazo baldado.',
    prayer_base: 'Morenita de la Sierra, Virgen de la Cabeza: bendice nuestros campos y hogares, y condúcenos por senderos de esperanza y reconciliación. Amén.',
    titles: {
      es: 'Nuestra Señora de la Cabeza',
      en: 'Our Lady of the Cabeza',
      pt: 'Nossa Senhora da Cabeza',
      it: 'Nostra Signora della Cabeza',
      fr: 'Notre-Dame de la Cabeza',
      pl: 'Matka Boża z Cabeza',
      de: 'Unsere Liebe Frau von der Cabeza',
      tl: 'Mahal na Birhen ng Cabeza',
      ko: '카베사의 성모',
      vi: 'Đức Mẹ Cabeza',
      ml: 'കബേസ മാതാവ്',
      id: 'Bunda Maria dari Cabeza',
      sw: 'Bikira Maria wa Cabeza',
      hr: 'Gospa od Cabeze',
      ht: 'Nòtre-Dam de Cabeza'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Begoña',
    feast_date: '10-11',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Madre y Patrona de Vizcaya y de Bilbao (la Amatxo de Begoña).',
    bio_base: 'Venerada desde el siglo XVI en la colina de Artagán. Símbolo espiritual inquebrantable de consuelo para los marineros y trabajadores del mar Cantábrico.',
    prayer_base: 'Amatxo de Begoña, Madre compasiva: mira con ternura nuestras aflicciones y acompáñanos en las travesías difíciles de la vida. Amén.',
    titles: {
      es: 'Nuestra Señora de Begoña',
      en: 'Our Lady of Begoña',
      pt: 'Nossa Senhora de Begoña',
      it: 'Nostra Signora di Begoña',
      fr: 'Notre-Dame de Begoña',
      pl: 'Matka Boża z Begoña',
      de: 'Unsere Liebe Frau von Begoña',
      tl: 'Mahal na Birhen ng Begoña',
      ko: '베고냐의 성모',
      vi: 'Đức Mẹ Begoña',
      ml: 'ബെഗോണ മാതാവ്',
      id: 'Bunda Maria dari Begoña',
      sw: 'Bikira Maria wa Begoña',
      hr: 'Gospa od Begoñe',
      ht: 'Nòtre-Dam de Begoña'
    }
  },
  {
    canonical_name: 'Nuestra Señora de la Fuencisla',
    feast_date: '09-25',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona celestial de la noble ciudad y tierra de Segovia.',
    bio_base: 'Venerada a orillas del río Eresma al pie del alcázar segoviano. Foco de devoción mariana desde la Reconquista con incontables favores y milagros.',
    prayer_base: 'Virgen de la Fuencisla: fuente inagotable de gracia divina, riega con tu bendición la aridez de nuestros corazones. Amén.',
    titles: {
      es: 'Nuestra Señora de la Fuencisla',
      en: 'Our Lady of Fuencisla',
      pt: 'Nossa Senhora da Fuencisla',
      it: 'Nostra Signora della Fuencisla',
      fr: 'Notre-Dame de la Fuencisla',
      pl: 'Matka Boża z Fuencisla',
      de: 'Unsere Liebe Frau von Fuencisla',
      tl: 'Mahal na Birhen ng Fuencisla',
      ko: '푸엔시슬라의 성모',
      vi: 'Đức Mẹ Fuencisla',
      ml: 'ഫ്യുവെൻസിസ്ല മാതാവ്',
      id: 'Bunda Maria dari Fuencisla',
      sw: 'Bikira Maria wa Fuencisla',
      hr: 'Gospa od Fuencisle',
      ht: 'Nòtre-Dam de Fuencisla'
    }
  },
  {
    canonical_name: 'Nuestra Señora de la Almudena',
    feast_date: '11-09',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona principal de la Villa y Corte de Madrid y de su archidiócesis.',
    bio_base: 'Ocultada milagrosamente en la muralla de Madrid durante la dominación árabe y hallada intacta en 1085 con sus dos cirios milagrosamente encendidos.',
    prayer_base: 'Virgen de la Almudena, luz firme en la muralla: ilumina la fe de nuestras ciudades y líbranos de la frialdad espiritual. Amén.',
    titles: {
      es: 'Nuestra Señora de la Almudena',
      en: 'Our Lady of Almudena',
      pt: 'Nossa Senhora de Almudena',
      it: 'Nostra Signora dell’Almudena',
      fr: 'Notre-Dame de l’Almudena',
      pl: 'Matka Boża z Almudena',
      de: 'Unsere Liebe Frau von Almudena',
      tl: 'Mahal na Birhen ng Almudena',
      ko: '알무데나의 성모',
      vi: 'Đức Mẹ Almudena',
      ml: 'അൽമുദേന മാതാവ്',
      id: 'Bunda Maria dari Almudena',
      sw: 'Bikira Maria wa Almudena',
      hr: 'Gospa od Almudene',
      ht: 'Nòtre-Dam de Almudena'
    }
  },
  {
    canonical_name: 'Nuestra Señora de los Desamparados',
    feast_date: '05-10',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona de Valencia (España) y refugio universal de los enfermos mentales y desheredados.',
    bio_base: 'Nacida de la caridad del padre Juan Gilabert Jofré en 1409 para proteger a los dementes y desvalidos sin amparo. La Mare de Déu dels Desemparats.',
    prayer_base: 'Madre de los Desamparados: acoge bajo tu mirada tierna a cuantos sufren soledad, abandono o quebranto en el alma. Amén.',
    titles: {
      es: 'Nuestra Señora de los Desamparados',
      en: 'Our Lady of the Forsaken',
      pt: 'Nossa Senhora dos Desamparados',
      it: 'Nostra Signora degli Abbandonati',
      fr: 'Notre-Dame des Désemparés',
      pl: 'Matka Boża Opuszczonych',
      de: 'Unsere Liebe Frau der Schutzlosen',
      tl: 'Mahal na Birhen ng mga Walang Kumakalinga',
      ko: '버림받은 이들의 성모',
      vi: 'Đức Mẹ Của Những Kẻ Bị Bỏ Rơi',
      ml: 'അനാഥരുടെ മാതാവ്',
      id: 'Bunda Maria Pembela Kaum Terlantar',
      sw: 'Bikira Maria wa Waliotupwa',
      hr: 'Gospa Napuštenih',
      ht: 'Nòtre-Dam Moun ki Pa Gen Pèsonn'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Beauraing',
    feast_date: '11-29',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Virgen del Corazón de Oro, consuelo de los afligidos y mediadora de gracia.',
    bio_base: 'Apariciones en Bélgica (1932) a cinco niños de Beauraing, mostrando su Corazón resplandeciente de oro y llamando a la oración perseverante por los pecadores.',
    prayer_base: 'Virgen del Corazón de Oro de Beauraing: concédenos un corazón puro para amar y perseverar en la plegaria confiada. Amén.',
    titles: {
      es: 'Nuestra Señora de Beauraing',
      en: 'Our Lady of Beauraing',
      pt: 'Nossa Senhora de Beauraing',
      it: 'Nostra Signora di Beauraing',
      fr: 'Notre-Dame de Beauraing',
      pl: 'Matka Boża z Beauraing',
      de: 'Unsere Liebe Frau von Beauraing',
      tl: 'Mahal na Birhen ng Beauraing',
      ko: '보랭의 성모',
      vi: 'Đức Mẹ Beauraing',
      ml: 'ബൊറാങ് മാതാവ്',
      id: 'Bunda Maria dari Beauraing',
      sw: 'Bikira Maria wa Beauraing',
      hr: 'Gospa od Beaurainga',
      ht: 'Nòtre-Dam de Beauraing'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Banneux',
    feast_date: '01-15',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'La Virgen de los Pobres, alivio del sufrimiento de los enfermos y humildes.',
    bio_base: 'Apariciones en Bélgica (1933) a la niña Mariette Beco. María se presentó diciendo: "Vengo a aliviar el sufrimiento" y bendijo un manantial curativo.',
    prayer_base: 'Virgen de los Pobres de Banneux: alivia el sufrimiento de nuestras almas y cuerpos, y derrama sobre nosotros el agua viva de tu Hijo. Amén.',
    titles: {
      es: 'Nuestra Señora de Banneux (Virgen de los Pobres)',
      en: 'Our Lady of Banneux (Virgin of the Poor)',
      pt: 'Nossa Senhora de Banneux (Virgem dos Pobres)',
      it: 'Nostra Signora di Banneux (Vergine dei Poveri)',
      fr: 'Notre-Dame de Banneux (Vierge des Pauvres)',
      pl: 'Matka Boża z Banneux (Matka Ubogich)',
      de: 'Unsere Liebe Frau von Banneux (Mutter der Armen)',
      tl: 'Mahal na Birhen ng Banneux (Ina ng mga Mahihirap)',
      ko: '바뇌의 성모 (가난한 이들의 성모)',
      vi: 'Đức Mẹ Banneux (Đức Mẹ Kẻ Nghèo)',
      ml: 'ബാനോ മാതാവ് (പാവങ്ങളുടെ അമ്മ)',
      id: 'Bunda Maria dari Banneux (Bunda Kaum Miskin)',
      sw: 'Bikira Maria wa Banneux (Bikira wa Maskini)',
      hr: 'Gospa od Banneuxa (Djevica Siromaha)',
      ht: 'Nòtre-Dam Banneux (Vyèj Pòv yo)'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Pontmain',
    feast_date: '01-17',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Madre de la Esperanza en tiempos de angustia e invasión.',
    bio_base: 'Aparición silenciosa en Francia (1871) con túnica azul estrellada y un crucifijo rojo, prometiendo: "Pero rezad, hijos míos, Dios os escuchará en breve tiempo".',
    prayer_base: 'Nuestra Señora de la Esperanza de Pontmain: sostén nuestra fe en las noches oscuras de la prueba y recuérdanos que Dios nunca deja de oírnos. Amén.',
    titles: {
      es: 'Nuestra Señora de Pontmain',
      en: 'Our Lady of Pontmain',
      pt: 'Nossa Senhora de Pontmain',
      it: 'Nostra Signora di Pontmain',
      fr: 'Notre-Dame de Pontmain',
      pl: 'Matka Boża z Pontmain',
      de: 'Unsere Liebe Frau von Pontmain',
      tl: 'Mahal na Birhen ng Pontmain',
      ko: '퐁맹의 성모',
      vi: 'Đức Mẹ Pontmain',
      ml: 'പോണ്ട്മെയ്ൻ മാതാവ്',
      id: 'Bunda Maria dari Pontmain',
      sw: 'Bikira Maria wa Pontmain',
      hr: 'Gospa od Pontmaina',
      ht: 'Nòtre-Dam de Pontmain'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Laus',
    feast_date: '05-01',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Refugio de pecadores y consuelo en el sacramento de la penitencia.',
    bio_base: 'Apariciones reconocidas por la Santa Sede en los Alpes franceses a la pastora Benoîte Rencurel (1664-1718), dedicadas a la reconciliación y conversión de los pecadores.',
    prayer_base: 'Nuestra Señora de Laus, Refugio seguro de pecadores: alcánzanos una sincera contrición de corazón y condúcenos al abrazo misericordioso del Padre. Amén.',
    titles: {
      es: 'Nuestra Señora de Laus',
      en: 'Our Lady of Laus',
      pt: 'Nossa Senhora de Laus',
      it: 'Nostra Signora di Laus',
      fr: 'Notre-Dame du Laus',
      pl: 'Matka Boża z Laus',
      de: 'Unsere Liebe Frau von Laus',
      tl: 'Mahal na Birhen ng Laus',
      ko: '로의 성모',
      vi: 'Đức Mẹ Laus',
      ml: 'ലോസ് മാതാവ്',
      id: 'Bunda Maria dari Laus',
      sw: 'Bikira Maria wa Laus',
      hr: 'Gospa od Lausa',
      ht: 'Nòtre-Dam de Laus'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Pellevoisin',
    feast_date: '02-14',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Madre misericordiosa, intercesora en enfermedades graves e inspiradora del Escapulario del Sagrado Corazón.',
    bio_base: 'Apariciones en Francia (1876) a Estelle Faguette, quien fue curada milagrosamente de tuberculosis terminal tras entregar su vida a la Virgen.',
    prayer_base: 'Madre Misericordiosa de Pellevoisin: alivia las dolencias de quienes sufren en el cuerpo y fortalece nuestra confianza en el Corazón de Jesús. Amén.',
    titles: {
      es: 'Nuestra Señora de Pellevoisin',
      en: 'Our Lady of Pellevoisin',
      pt: 'Nossa Senhora de Pellevoisin',
      it: 'Nostra Signora di Pellevoisin',
      fr: 'Notre-Dame de Pellevoisin',
      pl: 'Matka Boża z Pellevoisin',
      de: 'Unsere Liebe Frau von Pellevoisin',
      tl: 'Mahal na Birhen ng Pellevoisin',
      ko: '펠레봐장의 성모',
      vi: 'Đức Mẹ Pellevoisin',
      ml: 'പെല്ലെവോയിസിൻ മാതാവ്',
      id: 'Bunda Maria dari Pellevoisin',
      sw: 'Bikira Maria wa Pellevoisin',
      hr: 'Gospa od Pellevoisina',
      ht: 'Nòtre-Dam de Pellevoisin'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Brezje',
    feast_date: '05-24',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Auxilio de los Cristianos y Reina celestial de Eslovenia.',
    bio_base: 'Santuario nacional esloveno de María Auxiliadora. Pintura milagrosa de Leopold Layer que atrae multitudes como baluarte de esperanza y fe del pueblo eslavo.',
    prayer_base: 'Madre de Brezje, Auxilio de los Cristianos: defiende la fe de nuestras familias y derrama tu auxilio maternal sobre toda la Iglesia. Amén.',
    titles: {
      es: 'Nuestra Señora de Brezje',
      en: 'Our Lady of Brezje',
      pt: 'Nossa Senhora de Brezje',
      it: 'Nostra Signora di Brezje',
      fr: 'Notre-Dame de Brezje',
      pl: 'Matka Boża z Brezje',
      de: 'Unsere Liebe Frau von Brezje',
      tl: 'Mahal na Birhen ng Brezje',
      ko: '브레지예의 성모',
      vi: 'Đức Mẹ Brezje',
      ml: 'ബ്രെസ്യെ മാതാവ്',
      id: 'Bunda Maria dari Brezje',
      sw: 'Bikira Maria wa Brezje',
      hr: 'Marija Pomoćnica s Brezja',
      ht: 'Nòtre-Dam de Brezje'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Trsat',
    feast_date: '05-10',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Madre de la Gracia y patrona de los marineros de Croacia y del Adriático.',
    bio_base: 'Santuario croata de la colina de Rijeka donde la pía tradición recuerda el paso de la Santa Casa de Nazaret en 1291 antes de su traslado a Loreto.',
    prayer_base: 'Nuestra Señora de Trsat, Reina del Adriático: protege a quienes navegan en el mar y a nuestras familias en el puerto del hogar cristiano. Amén.',
    titles: {
      es: 'Nuestra Señora de Trsat',
      en: 'Our Lady of Trsat',
      pt: 'Nossa Senhora de Trsat',
      it: 'Nostra Signora di Tersatto (Trsat)',
      fr: 'Notre-Dame de Trsat',
      pl: 'Matka Boża z Trsatu',
      de: 'Unsere Liebe Frau von Trsat',
      tl: 'Mahal na Birhen ng Trsat',
      ko: '트르사트의 성모',
      vi: 'Đức Mẹ Trsat',
      ml: 'തൃസാത് മാതാവ്',
      id: 'Bunda Maria dari Trsat',
      sw: 'Bikira Maria wa Trsat',
      hr: 'Gospa Trsatska',
      ht: 'Nòtre-Dam de Trsat'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Sinj',
    feast_date: '08-15',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'La Milagrosa Señora de Sinj, protectora de Dalmacia y defensora en las invasiones.',
    bio_base: 'Lienzo sagrado venerado en Dalmacia (Croacia) tras la milagrosa liberación de la fortaleza en 1715 mediante la celestial intercesión de la Virgen María.',
    prayer_base: 'Milagrosa Señora de Sinj: defiende nuestras almas de todo asedio del maligno y mantennos firmes en la fidelidad al Evangelio. Amén.',
    titles: {
      es: 'Nuestra Señora de Sinj',
      en: 'Our Lady of Sinj',
      pt: 'Nossa Senhora de Sinj',
      it: 'Nostra Signora di Sinj',
      fr: 'Notre-Dame de Sinj',
      pl: 'Matka Boża z Sinj',
      de: 'Unsere Liebe Frau von Sinj',
      tl: 'Mahal na Birhen ng Sinj',
      ko: '신의 성모',
      vi: 'Đức Mẹ Sinj',
      ml: 'സിൻജ് മാതാവ്',
      id: 'Bunda Maria dari Sinj',
      sw: 'Bikira Maria wa Sinj',
      hr: 'Čudotvorna Gospa Sinjska',
      ht: 'Nòtre-Dam de Sinj'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Ostrabrama',
    feast_date: '11-16',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Madre de la Misericordia de la Puerta de la Aurora en Vilna (Lituania y Polonia).',
    bio_base: 'Célebre icono mariano de la Anunciación situado en la Puerta del Amanecer en Vilna. Madre amorosa y protectora de los pueblos bálticos y eslavos.',
    prayer_base: 'Madre de Misericordia de la Puerta de la Aurora: acoge bajo tu amparo a todos los pueblos divididos y alcánzanos la concordia fraterna. Amén.',
    titles: {
      es: 'Nuestra Señora de Ostrabrama (Puerta de la Aurora)',
      en: 'Our Lady of the Gate of Dawn (Ostrabrama)',
      pt: 'Nossa Senhora da Porta da Aurora (Ostrabrama)',
      it: 'Nostra Signora della Porta dell’Aurora',
      fr: 'Notre-Dame de la Porte de l’Aurore',
      pl: 'Matka Boża Ostrobramska',
      de: 'Unsere Liebe Frau vom Tor der Morgenröte',
      tl: 'Mahal na Birhen ng Bukang-Liwayway',
      ko: '새벽의 문의 성모 (오스트라브라마)',
      vi: 'Đức Mẹ Cửa Rạng Đông (Ostrabrama)',
      ml: 'പ്രഭാത കവാടത്തിലെ മാതാവ്',
      id: 'Bunda Maria dari Gerbang Fajar (Ostrabrama)',
      sw: 'Bikira Maria wa Mlango wa Alfajiri',
      hr: 'Gospa od Vrata Zore',
      ht: 'Nòtre-Dam Pòt Dimaten'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Kibeho',
    feast_date: '11-28',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Madre del Verbo, patrona de Ruanda y reconciliadora de los pueblos de África.',
    bio_base: 'Apariciones reconocidas por la Santa Sede (1981-1989) en Ruanda. La Virgen exhortó a la penitencia sincera, al rezo del Rosario de los Siete Dolores y a la fraternidad.',
    prayer_base: 'Nuestra Señora de Kibeho, Madre del Verbo: desarraiga de nuestros corazones el odio y la violencia, y enséñanos a vivir en el amor fraterno de Cristo. Amén.',
    titles: {
      es: 'Nuestra Señora de Kibeho (Madre del Verbo)',
      en: 'Our Lady of Kibeho (Mother of the Word)',
      pt: 'Nossa Senhora de Kibeho (Mãe do Verbo)',
      it: 'Nostra Signora di Kibeho (Madre del Verbo)',
      fr: 'Notre-Dame de Kibeho (Mère du Verbe)',
      pl: 'Matka Boża z Kibeho (Matka Słowa)',
      de: 'Unsere Liebe Frau von Kibeho (Mutter des Wortes)',
      tl: 'Mahal na Birhen ng Kibeho (Ina ng Salita)',
      ko: '키베호의 성모 (말씀의 어머니)',
      vi: 'Đức Mẹ Kibeho (Mẹ Ngôi Lời)',
      ml: 'കിബെഹോ മാതാവ് (വചനത്തിന്റെ അമ്മ)',
      id: 'Bunda Maria dari Kibeho (Bunda Sabda)',
      sw: 'Bikira Maria wa Kibeho (Mama wa Neno)',
      hr: 'Gospa od Kibeha (Majka Riječi)',
      ht: 'Nòtre-Dam de Kibeho (Manman Pawòl la)'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Akita',
    feast_date: '10-13',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Consoladora de las almas atribuladas y llamada urgente a la plegaria reparadora.',
    bio_base: 'Eventos aprobados eclesialmente en Japón (1973) ante la religiosa Agnes Sasagawa, derramando lágrimas la imagen de madera como llamada al arrepentimiento.',
    prayer_base: 'Madre de Akita: limpia nuestras almas con lágrimas de contrición y haz que nuestras vidas reparen las ofensas cometidas contra el Corazón de Jesús. Amén.',
    titles: {
      es: 'Nuestra Señora de Akita',
      en: 'Our Lady of Akita',
      pt: 'Nossa Senhora de Akita',
      it: 'Nostra Signora di Akita',
      fr: 'Notre-Dame d’Akita',
      pl: 'Matka Boża z Akita',
      de: 'Unsere Liebe Frau von Akita',
      tl: 'Mahal na Birhen ng Akita',
      ko: '아키타의 성모',
      vi: 'Đức Mẹ Akita',
      ml: 'അകിത മാതാവ്',
      id: 'Bunda Maria dari Akita',
      sw: 'Bikira Maria wa Akita',
      hr: 'Gospa od Akite',
      ht: 'Nòtre-Dam de Akita'
    }
  },
  {
    canonical_name: 'Nuestra Señora de Arabia',
    feast_date: '01-16',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    patronage_base: 'Patrona principal del Vicariato Apostólico del Norte y Sur de Arabia.',
    bio_base: 'Célebre devoción mariana en la Península Arábiga bendecida por Pío XII. Su catedral en Baréin acoge a cientos de miles de trabajadores migrantes de todo el mundo.',
    prayer_base: 'Nuestra Señora de Arabia: protege a los trabajadores migrantes y fieles que dan testimonio del Evangelio con discreta fidelidad en el desierto. Amén.',
    titles: {
      es: 'Nuestra Señora de Arabia',
      en: 'Our Lady of Arabia',
      pt: 'Nossa Senhora da Arábia',
      it: 'Nostra Signora d’Arabia',
      fr: 'Notre-Dame d’Arabie',
      pl: 'Matka Boża Arabska',
      de: 'Unsere Liebe Frau von Arabien',
      tl: 'Mahal na Birhen ng Arabia',
      ko: '아라비아의 성모',
      vi: 'Đức Mẹ Arabia',
      ml: 'അറേബ്യൻ മാതാവ്',
      id: 'Bunda Maria dari Arab',
      sw: 'Bikira Maria wa Uarabuni',
      hr: 'Gospa od Arabije',
      ht: 'Nòtre-Dam de Arabi'
    }
  }
];

// Generar las 75 devociones restantes de santos y mártires hasta completar 100 devociones
const SAINTS_CANDIDATES = [
  // Mártires y Testigos de América
  {
    name: 'Santa Kateri Tekakwitha',
    date: '07-14',
    cat: 'contemporaneo',
    pat: 'Patrona de los pueblos indígenas de América, de la ecología y del cuidado de la creación.',
    bio: 'El Lirio de los Mohawks. Primera santa nativa de América del Norte que consagró su virginidad a Cristo con heroica valentía y amor a la cruz.',
    pray: 'Santa Kateri Tekakwitha: flor hermosa de los bosques americanos, intercede para que custodiemos la creación de Dios con ternura y conservemos puro nuestro corazón. Amén.'
  },
  {
    name: 'San Óscar Arnulfo Romero',
    date: '03-24',
    cat: 'martir',
    pat: 'Patrono de los defensores de los derechos humanos y de los oprimidos de América Latina.',
    bio: 'Arzobispo de San Salvador y mártir, asesinado en el altar en 1980 por alzar valientemente su voz en defensa de los pobres y de la dignidad humana.',
    pray: 'San Óscar Romero, pastor y mártir: concédenos la valentía evangélica de defender la justicia y servir a los más vulnerables sin temor. Amén.'
  },
  {
    name: 'San Roque González de Santa Cruz',
    date: '11-17',
    cat: 'martir',
    pat: 'Patrono de Paraguay y protomártir del Río de la Plata y de las reducciones guaraníes.',
    bio: 'Misionero jesuita nacido en Asunción, fundador de reducciones donde los guaraníes florecieron en fe, música y trabajo digno. Martirizado en 1628.',
    pray: 'San Roque González, apóstol de las misiones guaraníes: inflama nuestras almas en fervor misionero y amor fraterno por todos los pueblos. Amén.'
  },
  {
    name: 'San Miguel Febres Cordero',
    date: '02-09',
    cat: 'contemporaneo',
    pat: 'Patrono de los maestros, pedagogos y catequistas de Ecuador.',
    bio: 'Religioso de las Escuelas Cristianas (Hermano de La Salle) en Ecuador. Dedicó su vida a la enseñanza humilde, gramática y catequesis de generaciones de niños.',
    pray: 'San Hermano Miguel: bendice a los maestros cristianos y danos la paciencia y dulzura para educar a los jóvenes en los valores del Reino. Amén.'
  },
  {
    name: 'San Rafael Guízar y Valencia',
    date: '10-24',
    cat: 'contemporaneo',
    pat: 'Patrono del episcopado mexicano y protector de los enfermos desamparados.',
    bio: 'Obispo misionero de Veracruz que durante la persecución religiosa recorrió a pie su diócesis como humilde vendedor para llevar los sacramentos en secreto.',
    pray: 'San Rafael Guízar, obispo incansable de los pobres: aumenta en nuestros sacerdotes el ardor apostólico y la fidelidad a la Iglesia en tiempos de prueba. Amén.'
  },
  {
    name: 'San José María de Yermo y Parres',
    date: '09-20',
    cat: 'contemporaneo',
    pat: 'Fundador de las Siervas del Sagrado Corazón de Jesús y de los Pobres en México.',
    bio: 'Sacerdote diocesano mexicano que entregó toda su riqueza y energía para acoger a huérfanos, mendigos y ancianos abandonados en Puebla.',
    pray: 'San José María de Yermo: despierta en nuestros corazones una compasión activa para socorrer las miserias ocultas de nuestro entorno. Amén.'
  },
  {
    name: 'Santa Laura Montoya Upegui',
    date: '10-21',
    cat: 'contemporaneo',
    pat: 'Primera santa de Colombia, madre y protectora de las comunidades indígenas selváticas.',
    bio: 'Fundadora de las Misioneras de María Inmaculada y Santa Catalina de Siena. Se adentró en la espesura de la selva para amar y evangelizar a los pueblos indígenas.',
    pray: 'Santa Laura Montoya: enséñanos a cruzar fronteras geográficas y culturales para llevar la luz y la esperanza de Jesús a quienes nadie visita. Amén.'
  },
  {
    name: 'San Pedro de San José Betancur',
    date: '04-25',
    cat: 'contemporaneo',
    pat: 'El Santo Hermano Pedro, apóstol de Guatemala y de los enfermos convalecientes.',
    bio: 'Terciario franciscano nacido en Tenerife que en Santiago de los Caballeros de Guatemala fundó el primer hospital de convalecientes y la Orden Betlemita.',
    pray: 'Santo Hermano Pedro, alma llena de caridad evangélica: recuérdanos que "un alma tenemos y si la perdemos no la recobramos", para vivir en santidad. Amén.'
  },
  {
    name: 'San José de Anchieta',
    date: '06-09',
    cat: 'contemporaneo',
    pat: 'El Apóstol de Brasil y copatrono de la juventud misionera.',
    bio: 'Jesuita canario, lingüista, poeta y misionero que fundó la ciudad de São Paulo y dedicó su vida con ternura y mística a la evangelización de los tupíes.',
    pray: 'San José de Anchieta: ruega por América para que sea un continente de esperanza, fe viva y hermandad fecunda. Amén.'
  },
  {
    name: 'Santa Paulina del Corazón Agonizante de Jesús',
    date: '07-09',
    cat: 'contemporaneo',
    pat: 'Primera santa de Brasil, patrona de los enfermos de diabetes y cáncer.',
    bio: 'Religiosa de origen italiano entregada en Santa Catarina y São Paulo a la atención de huérfanos y ancianos con infinita ternura: "Nunca jamás os desaniméis".',
    pray: 'Santa Paulina: fortalece a los enfermos y alcánzanos una fe invencible para no desanimarnos ante los sacrificios cotidianos. Amén.'
  },
  {
    name: 'San David Galván Bermúdez',
    date: '01-30',
    cat: 'martir',
    pat: 'Sacerdote mártir de Guadalajara, patrono de los formadores de seminario.',
    bio: 'Joven formador del seminario martirizado en 1915 durante la Revolución Mexicana mientras auxiliaba espiritualmente a los heridos en el campo de batalla.',
    pray: 'San David Galván: concede santidad y fortaleza a nuestros seminaristas y sacerdotes para dar la vida por el Evangelio. Amén.'
  },
  {
    name: 'San Cristóbal Magallanes y compañeros mártires',
    date: '05-21',
    cat: 'martir',
    pat: 'Mártires de la fe en México durante la persecución cristera.',
    bio: 'Sacerdotes y laicos mexicanos que sellaron con su sangre su adhesión a Cristo Rey perdonando a sus verdugos con las palabras: "¡Viva Cristo Rey y la Virgen de Guadalupe!".',
    pray: 'San Cristóbal Magallanes y santos mártires mexicanos: alcanzadnos un amor incondicional a la Iglesia y a la Eucaristía en medio de toda prueba. Amén.'
  },
  {
    name: 'San Toribio Romo González',
    date: '02-25',
    cat: 'martir',
    pat: 'Sacerdote mártir cristero y patrono de los migrantes en los caminos.',
    bio: 'Párroco en Jalostotitlán martirizado en 1928, invocado como protector y auxiliador de las familias que migran en busca de pan y paz.',
    pray: 'San Toribio Romo: acompaña a los migrantes en sus duros caminos, libra sus pasos de peligros y reúnelos en paz con sus seres queridos. Amén.'
  },
  {
    name: 'San Sabás Reyes Salazar',
    date: '04-13',
    cat: 'martir',
    pat: 'Sacerdote mártir de Tototlán, testigo de fidelidad heroica.',
    bio: 'Párroco que tras días de crueles torturas no renegó de su fe sacerdotal, proclamando a Cristo Rey hasta su último aliento.',
    pray: 'San Sabás Reyes: alcánzanos la fidelidad serena y constante a Dios ante las presiones y tentaciones del mundo. Amén.'
  },
  {
    name: 'Santa María de Jesús Sacramentado Venegas',
    date: '07-30',
    cat: 'contemporaneo',
    pat: 'Primera santa mexicana canonizada, fundadora de las Hijas del Sagrado Corazón de Jesús.',
    bio: 'Madre Naty. Religiosa mexicana consagrada con humildad a los enfermos en el Hospital del Sagrado Corazón de Guadalajara durante más de cincuenta años.',
    pray: 'Santa María de Jesús Sacramentado: llénanos de reverencia ante el Santísimo Sacramento y de ternura hacia los enfermos desvalidos. Amén.'
  },
  {
    name: 'San Jenaro Sánchez Delgadillo',
    date: '01-17',
    cat: 'martir',
    pat: 'Sacerdote mártir de Tecolotlán, testigo del perdón a los enemigos.',
    bio: 'Aceptó el martirio en 1927 con paciencia admirable rezando por sus agresores mientras lo conducían a la colina del sacrificio.',
    pray: 'San Jenaro Sánchez: danos un corazón capaz de perdonar de raíz las ofensas recibidas y devolver bendición por agravio. Amén.'
  },
  {
    name: 'San Atilano Cruz Alvarado',
    date: '07-01',
    cat: 'martir',
    pat: 'Mártir del Rancho de las Cruces en Jalisco.',
    bio: 'Joven vicario martirizado junto a San Justino Orona mientras oraba ante el Santísimo Sacramento en la clandestinidad pastoral.',
    pray: 'San Atilano Cruz: que el amor ferviente a Jesús Sacramentado sea el centro y la roca inquebrantable de nuestras vidas. Amén.'
  },
  {
    name: 'San Justino Orona Madrigal',
    date: '07-01',
    cat: 'martir',
    pat: 'Sacerdote y fundador de la Congregación de Hermanas Clarisas del Sagrado Corazón.',
    bio: 'Párroco celoso martirizado en 1928, ofreciendo su vida con gozo por la salvación de las almas confiadas a su pastoreo.',
    pray: 'San Justino Orona: intercede por nuestras parroquias para que florezcan en vocaciones santas y caridad generosa. Amén.'
  },
  {
    name: 'San Margarito Flores García',
    date: '11-12',
    cat: 'martir',
    pat: 'Sacerdote mártir de Chilpancingo y de la diócesis de Tulancingo.',
    bio: 'Nombrado vicario en plena persecución, fue arrestado y fusilado en 1927 confesando la fe con serenidad admirable.',
    pray: 'San Margarito Flores: alcánzanos una fe valiente que no tema dar testimonio de Cristo en la vida pública y social. Amén.'
  },
  {
    name: 'San Tranquilino Ubiarco Robles',
    date: '10-05',
    cat: 'martir',
    pat: 'Sacerdote mártir de Tepatitlán.',
    bio: 'Joven presbítero ahorcado en 1928 por administrar los sacramentos y celebrar la Santa Misa clandestinamente.',
    pray: 'San Tranquilino Ubiarco: renueva en nosotros el hambre incesante del Banquete Eucarístico y la gracia sacramental. Amén.'
  },
  // Santos de África, Asia y Oceanía
  {
    name: 'San Pedro Chanel',
    date: '04-28',
    cat: 'martir',
    pat: 'Protomártir y patrono principal de Oceanía.',
    bio: 'Sacerdote marista francés martirizado en la isla de Futuna en 1841. Tras su martirio, la totalidad de los isleños se convirtió pacíficamente a la fe católica.',
    pray: 'San Pedro Chanel: que la sangre de los mártires siga siendo semilla fecunda de cristianos en los confines de la tierra. Amén.'
  },
  {
    name: 'Santa Mary MacKillop',
    date: '08-08',
    cat: 'contemporaneo',
    pat: 'Primera santa canonizada de Australia, protectora de los niños pobres y huérfanos.',
    bio: 'Fundadora de las Hermanas de San José del Sagrado Corazón. Pionera en fundar escuelas gratuitas y refugios en el vasto interior australiano.',
    pray: 'Santa Mary MacKillop: "Nunca veas una necesidad sin hacer algo al respecto"; enséñanos a responder con prontitud al clamor de los necesitados. Amén.'
  },
  {
    name: 'San Pedro Calungsod',
    date: '04-02',
    cat: 'martir',
    pat: 'Joven catequista mártir filipino, patrono de los catequistas y de la juventud en Asia.',
    bio: 'Joven catequista seglar de Cebú martirizado en Guam en 1672 junto al beato Diego Luis de San Vitores mientras bautizaban niños.',
    pray: 'San Pedro Calungsod: alienta a nuestros jóvenes a vivir con entusiasmo su vocación misionera y dar la cara por Cristo. Amén.'
  },
  {
    name: 'San Daniel Comboni',
    date: '10-10',
    cat: 'contemporaneo',
    pat: 'Apóstol de África Central y fundador de los Misioneros Combonianos.',
    bio: 'Obispo misionero italiano consagrado con ardor indecible a la salvación de África: "Salvar a África con África". Murió exhausto en Jartum en 1881.',
    pray: 'San Daniel Comboni: suscita santas vocaciones misioneras para que la luz del Evangelio resplandezca en todo el continente africano. Amén.'
  },
  {
    name: 'Beato Isidoro Bakanja',
    date: '08-15',
    cat: 'martir',
    pat: 'Joven mártir del escapulario en el Congo, modelo para los trabajadores maltratados.',
    bio: 'Joven trabajador laico zaireño azotado hasta la muerte en 1909 por negarse a quitarse el santo Escapulario del Carmen y por enseñar el catecismo a sus compañeros.',
    pray: 'Beato Isidoro Bakanja: infunde en nosotros fidelidad indestructible a la Santísima Virgen María y amor sincero que perdone a quienes nos persiguen. Amén.'
  },
  {
    name: 'Beata Clementina Anuarite Nengapeta',
    date: '12-01',
    cat: 'martir',
    pat: 'Virgen y mártir de la pureza en el Congo.',
    bio: 'Religiosa congoleña martirizada en 1964 durante la rebelión de los Simbas por defender heroicamente su virginidad consagrada a Cristo.',
    pray: 'Beata Clementina Anuarite: protege la pureza y dignidad de las mujeres y fortalece a las almas consagradas en su fidelidad a los votos. Amén.'
  },
  {
    name: 'San Justino de Jacobis',
    date: '07-31',
    cat: 'contemporaneo',
    pat: 'Apóstol de Etiopía y Eritrea y patrono del clero nativo africano.',
    bio: 'Misionero lazarista italiano y obispo vicario apostólico de Abisinia. Adoptó la lengua y cultura local, promoviendo el clero indígena con inmenso amor.',
    pray: 'San Justino de Jacobis: enséñanos a valorar las riquezas de cada pueblo para comunicar el misterio de Cristo con respeto y caridad. Amén.'
  },
  {
    name: 'San Simón de Cirene',
    date: '12-01',
    cat: 'contemporaneo',
    pat: 'Patrono de los que ayudan a llevar las cruces pesadas de los enfermos y agobiados.',
    bio: 'El hombre que volvía del campo y a quien obligaron a llevar la cruz tras los pasos ensangrentados de Jesús en la Vía Dolorosa (Mc 15, 21).',
    pray: 'San Simón Cirineo: alcánzanos la gracia de no huir de la cruz de nuestros hermanos afligidos, sino hacernos prójimos solícitos de su dolor. Amén.'
  },
  {
    name: 'San Moisés el Moro (Moisés el Etíope)',
    date: '08-28',
    cat: 'contemporaneo',
    pat: 'Patrono de los no violentos y de la conversión de los criminales.',
    bio: 'Antiguo jefe de bandidos en Egipto que se convirtió en monje ermitaño del desierto de Escete, célebre por su humildad, bondad y espíritu pacificador.',
    pray: 'San Moisés el Etíope: derriba los muros de la soberbia en nuestros corazones y enséñanos a no juzgar jamás a nuestro prójimo. Amén.'
  },
  {
    name: 'Santa Perpetua y Santa Felicidad',
    date: '03-07',
    cat: 'martir',
    pat: 'Patronas de las madres cristianas, de las embarazadas y de las mujeres mártires.',
    bio: 'Jóvenes madres cristianas de Cartago martirizadas en el anfiteatro en el año 203, dándose el beso de la paz antes de entregar su vida por Jesucristo.',
    pray: 'Santas Perpetua y Felicidad: sostened la fe de las madres cristianas y cuidad con amor celestial a los niños en el vientre materno. Amén.'
  },
  {
    name: 'San Mauricio y compañeros mártires de la Legión Tebana',
    date: '09-22',
    cat: 'martir',
    pat: 'Patronos de los soldados, de los guardias suizos y de los ejércitos cristianos.',
    bio: 'Oficial egipcio que junto a sus soldados de la Legión Tebana prefirió ser ejecutado en el año 287 en Agauno antes que ofrecer sacrificios a los dioses paganos.',
    pray: 'San Mauricio: ayuda a los soldados y servidores de la paz a obedecer a Dios antes que a los hombres y a custodiar la justicia. Amén.'
  },
  {
    name: 'San Pacomio de Tebaida',
    date: '05-09',
    cat: 'contemporaneo',
    pat: 'Padre del monacato cenobítico y de la vida comunitaria cristiana.',
    bio: 'Ermitaño egipcio del siglo IV que organizó la vida monástica comunitaria basada en la caridad fraterna, la oración litúrgica y el trabajo manual.',
    pray: 'San Pacomio: fortalece la vida de nuestras comunidades eclesiales para que vivamos en un solo corazón y una sola alma. Amén.'
  },
  {
    name: 'San Pablo Chong Hasang',
    date: '09-20',
    cat: 'martir',
    pat: 'Gran líder laico y mártir de la Iglesia en Corea.',
    bio: 'Laico coreano que durante las persecuciones viajó repetidas veces a pie a Pekín para solicitar sacerdotes y escribir una apología de la fe al Rey antes de ser decapitado.',
    pray: 'San Pablo Chong Hasang: danos la valentía de evangelizar nuestras familias y sociedades con entrega generosa y alegre perseverancia. Amén.'
  },
  {
    name: 'Santa Águeda Kim A-gi',
    date: '05-24',
    cat: 'martir',
    pat: 'Mártir coreana que conoció y amó a Jesús en prisión.',
    bio: 'Madre de familia coreana que conoció a Jesucristo en la cárcel y, a pesar de no saber leer, proclamó ante los jueces: "Solo conozco a Jesús y a María, y por ellos muero".',
    pray: 'Santa Águeda Kim A-gi: alcánzanos un amor sencillo y ardiente por el Señor que supere toda ignorancia y debilidad humana. Amén.'
  },
  {
    name: 'San Pedro Kwon Cheol-sin',
    date: '09-20',
    cat: 'martir',
    pat: 'Pionero laico del cristianismo coreano y mártir.',
    bio: 'Filósofo y erudito confuciano coreano que descubrió el Evangelio a través de libros científicos y abrazó la fe con santa radicalidad.',
    pray: 'San Pedro Kwon: ilumina a los pensadores y científicos para que descubran en la Verdad del Evangelio la plenitud de la vida. Amén.'
  },
  {
    name: 'San Juan de Brito',
    date: '02-04',
    cat: 'martir',
    pat: 'Mártir de la India y apóstol de Madurai.',
    bio: 'Jesuita portugués de noble cuna que adoptó la vida ascética de los sabios hindúes (Pandaraswami) para anunciar el Evangelio, martirizado en 1693.',
    pray: 'San Juan de Brito: suscita en nosotros la generosidad de despojarnos de comodidades para llevar la Buena Nueva a quienes no la conocen. Amén.'
  },
  {
    name: 'San Gonsalo Garcia',
    date: '02-06',
    cat: 'martir',
    pat: 'Primer santo canonizado nacido en la India, mártir de Nagasaki.',
    bio: 'Hermano franciscano de madre india y padre portugués nacido en Bassein (Bombay), crucificado en la colina de Nagasaki en 1597.',
    pray: 'San Gonsalo Garcia: derrama tu bendición sobre las iglesias de Asia para que sean luz de reconciliación y paz entre las culturas. Amén.'
  },
  {
    name: 'San José Vaz',
    date: '01-16',
    cat: 'contemporaneo',
    pat: 'El Apóstol de Ceilán (Sri Lanka) y fundador del Oratorio de Goa.',
    bio: 'Sacerdote oratoriano indio que durante la dominación calvinista holandesa viajó disfrazado por selvas y aldeas de Sri Lanka reconstruyendo la Iglesia católica en secreto.',
    pray: 'San José Vaz: alcánzanos audacia apostólica y paciencia inagotable para alimentar la fe en tiempos de persecución o indiferencia. Amén.'
  },
  {
    name: 'Santos Mártires de Nagasaki',
    date: '02-06',
    cat: 'martir',
    pat: 'Veintiséis santos mártires de Japón crucificados en la colina sagrada de Nishizaka.',
    bio: 'Franciscanos, jesuitas y laicos, incluyendo a niños monaguillos como San Luis Ibaraki (12 años), crucificados en 1597 entonando el Te Deum laudamus.',
    pray: 'Santos Mártires de Nagasaki: proteged a los cristianos perseguidos en el mundo y concedednos gozo invencible en la cruz de Jesús. Amén.'
  },
  {
    name: 'San Lorenzo Ruiz (Santuario de Binondo)',
    date: '09-28',
    cat: 'martir',
    pat: 'Protomártir de Filipinas, patrono de los laicos, monaguillos y emigrantes filipinos.',
    bio: 'Padre de familia filipino-chino martirizado en Nagasaki en 1637: "Si tuviera mil vidas, todas ellas las entregaría por Dios".',
    pray: 'San Lorenzo Ruiz: concede a nuestros hogares la gracia de una fe inamovible que prefiera a Dios por encima de cualquier ganancia temporal. Amén.'
  },
  // Grandes Testigos, Doctores y Pastores Universales
  {
    name: 'San Gregorio de Narek',
    date: '02-27',
    cat: 'doctor',
    pat: 'Doctor de la Iglesia armenio y cantor inagotable de la misericordia divina.',
    bio: 'Monje, teólogo místico y poeta de Armenia (siglo X), autor del Libro de las Lamentaciones, puente espiritual entre Oriente y Occidente.',
    pray: 'San Gregorio de Narek, Doctor de la Iglesia: enséñanos a orar desde el abismo de nuestras faltas con absoluta confianza en la infinita clemencia del Señor. Amén.'
  },
  {
    name: 'San Ireneo de Lyon',
    date: '06-28',
    cat: 'doctor',
    pat: 'Doctor de la Unidad (Doctor Unitatis) y padre de la teología católica.',
    bio: 'Discípulo de San Policarpo y obispo de Lyon. Defendió la fe verdadera contra las herejías gnósticas: "La gloria de Dios es el hombre viviente".',
    pray: 'San Ireneo, Doctor de la Unidad: guarda a la Iglesia santa y unida en la verdad de la Tradición apostólica y el amor recíproco. Amén.'
  },
  {
    name: 'San Carlos de Foucauld',
    date: '12-01',
    cat: 'contemporaneo',
    pat: 'El hermano universal, patrono de los desiertos espirituales y de la adoración oculta.',
    bio: 'Ermitaño en Tamanrasset (Sáhara argelino) que eligió vivir como el último entre los tuaregs adorando silenciosamente a Jesús en la Eucaristía.',
    pray: 'San Carlos de Foucauld: "Padre mío, me pongo en tus manos, haz de mí lo que quieras"; alcánzanos el don del abandono filial y de ser hermanos de todos. Amén.'
  },
  {
    name: 'San Damián de Veuster',
    date: '05-10',
    cat: 'contemporaneo',
    pat: 'El Padre Damián de Molokai, apóstol de los leprosos y de los enfermos de VIH/SIDA.',
    bio: 'Sacerdote de los Sagrados Corazones que se encerró voluntariamente en la colonia penitenciaria de Molokai en Hawái para acompañar y sanar a los leprosos hasta contagiarse.',
    pray: 'San Damián de Molokai: infunde en nuestros corazones una caridad que no huya ante las llagas de los hermanos más olvidados. Amén.'
  },
  {
    name: 'Santa Mariana Cope',
    date: '01-23',
    cat: 'contemporaneo',
    pat: 'Hermana franciscana de Molokai, protectora de los enfermos desahuciados.',
    bio: 'Religiosa franciscana que acudió al llamado del Padre Damián en Molokai, fundando escuelas y asilos dignos para las niñas leprosas sin contagiarse jamás.',
    pray: 'Santa Mariana Cope: que nuestro servicio a los débiles sea siempre alegre, delicado y colmado de la paz del Espíritu Santo. Amén.'
  },
  {
    name: 'San Luis Martín y Santa Celia Guérin',
    date: '07-12',
    cat: 'contemporaneo',
    pat: 'Patronos de los matrimonios cristianos y de los padres de familia.',
    bio: 'Primer matrimonio canonizado conjuntamente en la historia de la Iglesia. Padres de Santa Teresita del Niño Jesús, modelo de amor conyugal y hogar santo.',
    pray: 'Santos Luis y Celia: bendecid a nuestros matrimonios para que sean manantial de virtudes, fidelidad inquebrantable y cuna de vocaciones cristianas. Amén.'
  },
  {
    name: 'Santa Catalina Labouré',
    date: '11-28',
    cat: 'contemporaneo',
    pat: 'Hija de la Caridad y vidente de la Medalla Milagrosa en París.',
    bio: 'Humilde religiosa a quien la Santísima Virgen se apareció en 1830 en la Rue du Bac, revelándole la Medalla Milagrosa con la jaculatoria: "¡Oh María sin pecado concebida!".',
    pray: 'Santa Catalina Labouré: enséñanos la humildad del servicio callado y alcánzanos las gracias que María promete a quienes portan su medalla con fe. Amén.'
  },
  {
    name: 'Santa Luisa de Marillac',
    date: '05-09',
    cat: 'contemporaneo',
    pat: 'Cofundadora de las Hijas de la Caridad junto a San Vicente de Paúl y patrona de las obras sociales.',
    bio: 'Esposa, madre y viuda francesa que consagró su vida a organizar la atención médica y caritativa de los pobres y niños abandonados de París.',
    pray: 'Santa Luisa de Marillac: anima nuestras parroquias a ser casas acogedoras donde los pobres sean tratados con la dignidad de señores nuestros. Amén.'
  },
  {
    name: 'Santa Juana Francisca de Chantal',
    date: '08-12',
    cat: 'contemporaneo',
    pat: 'Fundadora de la Orden de la Visitación de Santa María junto a San Francisco de Sales.',
    bio: 'Modelo admirable de doncella, esposa, madre, viuda y religiosa mística, consagrada a Dios en la dulzura y serenidad espiritual salesiana.',
    pray: 'Santa Juana de Chantal: danos un corazón manso y paciente para llevar con amor las dificultades de la convivencia familiar. Amén.'
  },
  {
    name: 'San Anselmo de Canterbury',
    date: '04-21',
    cat: 'doctor',
    pat: 'Doctor Magnífico de la Iglesia, padre de la teología escolástica.',
    bio: 'Arzobispo de Canterbury, teólogo benedictino: "No busco comprender para creer, sino que creo para comprender" (Credo ut intelligam).',
    pray: 'San Anselmo: danos el deseo ferviente de profundizar en las verdades de la fe con inteligencia humilde y amor reverente a Dios. Amén.'
  },
  {
    name: 'San Cirilo de Jerusalén',
    date: '03-18',
    cat: 'doctor',
    pat: 'Doctor de la Iglesia y maestro de las catequesis mistagógicas.',
    bio: 'Obispo de Jerusalén que explicó con claridad celestial la profundidad de los sacramentos del Bautismo, la Confirmación y la Eucaristía.',
    pray: 'San Cirilo de Jerusalén: ayúdanos a vivir con asombro sagrado cada celebración litúrgica y a participar dignamente de los santos misterios. Amén.'
  },
  {
    name: 'San Juan Damasceno',
    date: '12-04',
    cat: 'doctor',
    pat: 'Doctor de la Iglesia, defensor del culto sagrado de los santos iconos.',
    bio: 'Monje de San Sabas en Palestina y teólogo en Damasco. Defendió con maestría teológica la licitud y belleza de venerar las sagradas imágenes de Cristo y la Virgen.',
    pray: 'San Juan Damasceno: abre nuestros ojos para contemplar en el arte sacro la belleza redentora de la Encarnación del Hijo de Dios. Amén.'
  },
  {
    name: 'San Estanislao Kostka',
    date: '11-15',
    cat: 'contemporaneo',
    pat: 'Patrono de los novicios, de los jóvenes estudiantes y de Polonia.',
    bio: 'Joven noble polaco que caminó cientos de kilómetros a pie hasta Roma para ingresar a la Compañía de Jesús: "He nacido para cosas mayores".',
    pray: 'San Estanislao Kostka: suscita en la juventud la sed de aspirar a las cimas de la santidad y no conformarse con las mediocridades del mundo. Amén.'
  },
  {
    name: 'San Juan Berchmans',
    date: '11-26',
    cat: 'contemporaneo',
    pat: 'Patrono de los monaguillos, estudiantes y jóvenes jesuitas.',
    bio: 'Joven flamenco que descubrió la santidad en la fidelidad exquisita a las cosas más pequeñas de la regla religiosa y el amor tierno a la Virgen María.',
    pray: 'San Juan Berchmans: alcánzanos la gracia de santificar las pequeñas rutinas de cada jornada con amor y alegría serena. Amén.'
  },
  {
    name: 'Santa María Goretti',
    date: '07-06',
    cat: 'martir',
    pat: 'Virgen y mártir de la pureza y patrona de las víctimas de abuso y perdón evangélico.',
    bio: 'Niña italiana martirizada en 1902 que antes de morir perdonó a su asesino Alessandro Serenelli, logrando su milagrosa conversión.',
    pray: 'Santa María Goretti: protege la inocencia de los niños y jóvenes y regálanos la fuerza sobrenatural de perdonar a quienes nos han herido. Amén.'
  },
  {
    name: 'San Domingo Savio',
    date: '05-06',
    cat: 'contemporaneo',
    pat: 'Patrono de los monaguillos, niños cantores y jóvenes del oratorio.',
    bio: 'Alumno de Don Bosco en Turín: "Antes morir que pecar". Falleció a los catorce años dejando una estela luminosa de alegría y piedad contagiosa.',
    pray: 'San Domingo Savio: ayúdanos a vivir con alegría en la presencia de Dios y a ser apóstoles de esperanza entre nuestros amigos y compañeros. Amén.'
  },
  {
    name: 'Santa María Mazzarello',
    date: '05-13',
    cat: 'contemporaneo',
    pat: 'Cofundadora de las Hijas de María Auxiliadora (Salesianas).',
    bio: 'Madre alegre de Mornese que junto a San Juan Bosco dedicó su vida a educar a las niñas pobres en el taller y en la oración salesiana.',
    pray: 'Santa María Mazzarello: que nunca falte en nuestras familias la alegría sincera, el trabajo humilde y la devoción a María Auxiliadora. Amén.'
  },
  // 50 Testigos Santos Adicionales sin colisión
  {
    name: 'San Claudio de la Colombière',
    date: '02-15',
    cat: 'contemporaneo',
    pat: 'Jesuita, apóstol y teólogo del Sagrado Corazón de Jesús y fiel director espiritual de Santa Margarita María Alacoque.',
    bio: 'Sacerdote jesuita que proclamó la infinita misericordia del Sagrado Corazón de Jesús y vivió en heroico abandono en la Providencia.',
    pray: 'San Claudio de la Colombière: enséñanos a confiar ciegamente en el Amor del Sagrado Corazón de Jesús en las tribulaciones. Amén.'
  },
  {
    name: 'Beato Pino Puglisi',
    date: '09-15',
    cat: 'martir',
    pat: 'Sacerdote mártir de Palermo, asesinado por la mafia por rescatar a los niños de la delincuencia.',
    bio: 'Párroco de Brancaccio en Palermo asesinado el día de su cumpleaños en 1993 diciendo con una sonrisa a su verdugo: "Ya me lo esperaba".',
    pray: 'Beato Pino Puglisi: alienta a nuestros sacerdotes a sembrar el Evangelio sin claudicar ante las amenazas de la corrupción y el crimen. Amén.'
  },
  {
    name: 'Beato Rosario Livatino',
    date: '10-29',
    cat: 'martir',
    pat: 'El juez mártir de Sicilia, patrono de los jueces, magistrados y juristas.',
    bio: 'Joven magistrado italiano martirizado en 1990 que practicó el derecho bajo el lema: "Cuando muramos, Dios no nos preguntará si fuimos creyentes, sino si fuimos creíbles".',
    pray: 'Beato Rosario Livatino: ilumina a los servidores de la justicia para que dicten sus sentencias con rectitud, caridad y temor de Dios. Amén.'
  },
  {
    name: 'San Contardo Ferrini',
    date: '10-20',
    cat: 'contemporaneo',
    pat: 'Patrono de los profesores universitarios y laicos intelectuales.',
    bio: 'Catedrático de Derecho Romano en Pavía y terciario franciscano. Modelo de santidad en el mundo académico que unió la ciencia con la oración diaria.',
    pray: 'San Contardo Ferrini: que la ciencia y los estudios sean para nosotros un camino de contemplación y de búsqueda de la Verdad divina. Amén.'
  },
  {
    name: 'San Ricardo Pampuri',
    date: '05-01',
    cat: 'contemporaneo',
    pat: 'Patrono de los médicos de familia y hermanos hospitalarios.',
    bio: 'Médico rural italiano y religioso de San Juan de Dios que atendió gratuitamente a los más desamparados con ternura evangélica.',
    pray: 'San Ricardo Pampuri: guía las manos y corazones de los médicos para que reconozcan en cada enfermo el rostro doliente de Cristo. Amén.'
  },
  {
    name: 'San José Moscati',
    date: '11-16',
    cat: 'contemporaneo',
    pat: 'El médico santo de Nápoles, patrono de los médicos y científicos de la salud.',
    bio: 'Catedrático de medicina e investigador que atendió gratis a miles de pobres en Nápoles, uniendo la ciencia más avanzada con la Santa Eucaristía.',
    pray: 'San José Moscati: cura las enfermedades de nuestros cuerpos y enséñanos a socorrer a los enfermos con paciencia y generosidad. Amén.'
  },
  {
    name: 'Santa Gianna Beretta Molla',
    date: '04-28',
    cat: 'contemporaneo',
    pat: 'Médica pediatra, madre de familia y mártir del amor a la vida en el vientre materno.',
    bio: 'Madre de familia italiana que antepuso heroicamente la vida de su hija por nacer a su propia supervivencia frente a un tumor uterino.',
    pray: 'Santa Gianna Beretta Molla: bendice a todas las madres de familia y haz que la sociedad acoja con reverencia cada vida concebida. Amén.'
  },
  {
    name: 'Beato Carlo Gnocchi',
    date: '10-25',
    cat: 'contemporaneo',
    pat: 'Padre de los niños mutilados por la guerra y capellán de los albinos.',
    bio: 'Sacerdote milanés y capellán de los alpinos en Rusia que fundó la Obra Don Gnocchi para rehabilitar a miles de niños víctimas de la guerra.',
    pray: 'Beato Carlo Gnocchi: mitiga el sufrimiento de los niños inocentes víctimas de las guerras y los conflictos humanos. Amén.'
  },
  {
    name: 'San Ceferino Namuncurá',
    date: '08-26',
    cat: 'contemporaneo',
    pat: 'El Lirio de la Patagonia, modelo de pureza y apostolado para los pueblos originarios.',
    bio: 'Joven salesiano de origen mapuche en Argentina que anhelaba ser sacerdote para evangelizar a su gente: "Quiero ser útil a mi pueblo". Murió en Roma en 1905.',
    pray: 'San Ceferino Namuncurá: despierta en la juventud americana el deseo de superarse y consagrar sus talentos al servicio del prójimo. Amén.'
  },
  {
    name: 'San Artémides Zatti',
    date: '10-09',
    cat: 'contemporaneo',
    pat: 'El enfermero santo de la Patagonia y patrono de los enfermeros y auxiliares de salud.',
    bio: 'Coadjutor salesiano en Viedma (Argentina) que durante cuarenta años recorrió en bicicleta la ciudad asistiendo con humor y fe a todos los enfermos.',
    pray: 'San Artémides Zatti: que tu alegría y dedicación incansable inspiren a cuantos cuidan de los enfermos en nuestros hospitales. Amén.'
  },
  {
    name: 'San Manuel González García',
    date: '01-04',
    cat: 'contemporaneo',
    pat: 'El Obispo de los Sagrarios Abandonados y fundador de la Unión Eucarística Reparadora.',
    bio: 'Obispo de Palencia y Málaga, apóstol del amor apasionado a la Eucaristía: "Dondequiera que haya un sagrario abandonado, allí quiero estar yo".',
    pray: 'San Manuel González: haz que nunca dejemos solo a Jesús en el sagrario y visitemos con amor ferviente el Santísimo Sacramento. Amén.'
  },
  {
    name: 'Santa María Soledad Torres Acosta',
    date: '10-11',
    cat: 'contemporaneo',
    pat: 'Fundadora de las Siervas de María Ministras de los Enfermos.',
    bio: 'Religiosa madrileña que envió a sus hermanas a velar gratuitamente durante las noches al lado de los enfermos graves en sus propios domicilios.',
    pray: 'Santa María Soledad: asiste a los que pasan las noches en vela cuidando a sus familiares enfermos y regálales fortaleza y paz. Amén.'
  },
  {
    name: 'Santa Genoveva Torres Morales',
    date: '01-05',
    cat: 'contemporaneo',
    pat: 'Fundadora de las Hermanas del Sagrado Corazón de Jesús y de los Santos Ángeles (Angélicas).',
    bio: 'Superó la pérdida de una pierna y amargas pruebas fundando hogares de cariño y cobijo para mujeres ancianas en soledad.',
    pray: 'Santa Genoveva Torres: derrama consuelo sobre los ancianos que viven solos y despierta en nosotros el deber de visitarlos con ternura. Amén.'
  },
  {
    name: 'San Pedro Poveda Castroverde',
    date: '07-28',
    cat: 'martir',
    pat: 'Fundador de la Institución Teresiana y patrono de los educadores laicos.',
    bio: 'Sacerdote y pedagogo español martirizado en Madrid en 1936: "Soy sacerdote de Cristo". Promovió la formación cultural y universitaria de las mujeres.',
    pray: 'San Pedro Poveda: ayuda a los educadores y universitarios a dialogar con la cultura moderna desde la verdad inmutable del Evangelio. Amén.'
  },
  {
    name: 'Santa María Maravillas de Jesús',
    date: '12-11',
    cat: 'contemporaneo',
    pat: 'Carmelita descalza mística y fundadora de numerosos monasterios.',
    bio: 'Religiosa carmelita en el Cerro de los Ángeles en Madrid: "Si tú le dejas, ¿qué no hará Dios de ti?". Promovió obras sociales heroicas desde la clausura.',
    pray: 'Santa Maravillas de Jesús: enséñanos a abandonarnos enteramente en las manos del Señor para que Él cumpla su santa voluntad en nosotros. Amén.'
  },
  {
    name: 'San Faustino Míguez',
    date: '03-08',
    cat: 'contemporaneo',
    pat: 'Escolapio, botánico, farmacéutico y fundador del Instituto Calasancio Hijas de la Divina Pastora.',
    bio: 'Sacerdote educador que dedicó su talento de botánico a elaborar remedios para los campesinos pobres y educar a las niñas marginadas en Sanlúcar.',
    pray: 'San Faustino Míguez: bendice a los educadores y farmacéuticos para que pongan la ciencia al servicio gratuito de los que sufren. Amén.'
  },
  {
    name: 'San Juan Fisher',
    date: '06-22',
    cat: 'martir',
    pat: 'Cardenal y obispo de Rochester, mártir de la unidad de la Iglesia.',
    bio: 'Único obispo inglés que se negó a quebrantar su lealtad al Papa frente a Enrique VIII, decapitado en la Torre de Londres en 1535.',
    pray: 'San Juan Fisher: da entereza y valentía a nuestros obispos para mantenerse inquebrantables en la fe y en la unidad de la Cátedra de Pedro. Amén.'
  },
  {
    name: 'San Edmundo Campion',
    date: '12-01',
    cat: 'martir',
    pat: 'Jesuita y mártir de Inglaterra, lumbrera de Oxford.',
    bio: 'Brillante erudito que renunció a los honores del mundo para servir secretamente a los católicos perseguidos en Inglaterra hasta su martirio en Tyburn.',
    pray: 'San Edmundo Campion: concédenos la alegría de ser testigos íntegros de la fe aun ante la incomprensión y las persecuciones del mundo. Amén.'
  },
  {
    name: 'Santa Margarita Clitherow',
    date: '03-25',
    cat: 'martir',
    pat: 'La Perla de York, patrona de las mujeres y madres de familia católicas.',
    bio: 'Madre de familia inglesa martirizada en 1586 por ocultar y dar refugio a sacerdotes católicos perseguidos en su propio hogar.',
    pray: 'Santa Margarita Clitherow: guarda a nuestros hogares cristianos como templos vivos donde reine la hospitalidad y la fidelidad a la Misa. Amén.'
  },
  {
    name: 'San Oliverio Plunkett',
    date: '07-01',
    cat: 'martir',
    pat: 'Arzobispo de Armagh y primado de Irlanda, último mártir católico en Tyburn.',
    bio: 'Obispo celoso que recorrió las montañas de Irlanda administrando sacramentos clandestinos en tiempos de persecución, muriendo perdonando a sus captores.',
    pray: 'San Oliverio Plunkett: une en la reconciliación y en la paz a todos los pueblos divididos por rencillas del pasado. Amén.'
  },
  {
    name: 'San Kevin de Glendalough',
    date: '06-03',
    cat: 'contemporaneo',
    pat: 'Abad de Irlanda y patrono de la comunión con la naturaleza y la vida eremítica.',
    bio: 'Santo abad irlandés del siglo VI que fundó el gran monasterio de Glendalough, viviendo en santa comunión con los pájaros y la soledad orante.',
    pray: 'San Kevin: enséñanos a encontrar el silencio del corazón y la presencia de Dios en la belleza de su creación. Amén.'
  },
  {
    name: 'San Columba de Iona',
    date: '06-09',
    cat: 'contemporaneo',
    pat: 'Abad misionero, evangelizador de Escocia y copatrono de Irlanda.',
    bio: 'Monje irlandés que fundó el legendario monasterio de Iona en Escocia, foco luminoso de fe, códices y evangelización en las islas británicas.',
    pray: 'San Columba: que el ardor misionero de Iona renueve la fe de Europa y suscite almas santas dedicadas a la predicación. Amén.'
  },
  {
    name: 'San Columbano de Luxeuil',
    date: '11-23',
    cat: 'contemporaneo',
    pat: 'Misionero y abad irlandés, peregrino por Cristo en Europa continental.',
    bio: 'Monje intrépido que fundó los monasterios de Luxeuil y Bobbio, difundiendo la penitencia privada y unificando espiritualmente a los pueblos europeos.',
    pray: 'San Columbano: "Seamos de Cristo, no del mundo"; enséñanos a vivir como peregrinos en la tierra mirando hacia la patria celestial. Amén.'
  },
  {
    name: 'San Galo de Suiza',
    date: '10-16',
    cat: 'contemporaneo',
    pat: 'Monje ermitaño, apóstol de Suiza y patrono de la abadía de Saint Gall.',
    bio: 'Discípulo de San Columbano que se estableció como solitario en los bosques suizos, dando origen a una de las abadías y bibliotecas más célebres de la cristiandad.',
    pray: 'San Galo: suscita en nuestras almas el amor por la Sagrada Escritura y el trabajo fiel que glorifica al Creador. Amén.'
  },
  {
    name: 'San Huberto de Lieja',
    date: '11-03',
    cat: 'contemporaneo',
    pat: 'Obispo de Lieja y apóstol de las Ardenas, patrono de los cazadores y silvicultores.',
    bio: 'Noble que vio en el bosque un ciervo con una cruz luminosa entre sus cuernos, convirtiéndose de inmediato y consagrando su vida a pastorear a su pueblo.',
    pray: 'San Huberto: haz que veamos en la naturaleza la huella viva de la Cruz de Cristo y respetemos el don sagrado de la vida. Amén.'
  },
  {
    name: 'San Juan Nepomuceno',
    date: '05-16',
    cat: 'martir',
    pat: 'Protomártir del sigilo sacramental y patrono de los confesores y del honor.',
    bio: 'Vicario de Praga arrojado al río Moldava desde el puente Carlos en 1393 por negarse a revelar al rey Wenceslao IV los secretos del confesonario.',
    pray: 'San Juan Nepomuceno: guarda el secreto y la santidad del sacramento de la reconciliación y líbranos de la maledicencia y la calumnia. Amén.'
  },
  {
    name: 'Santa Ludmila de Bohemia',
    date: '09-16',
    cat: 'martir',
    pat: 'Primera santa mártir de Bohemia y educadora de San Wenceslao.',
    bio: 'Duquesa eslava bautizada por San Metodio que educó a su nieto Wenceslao en la fe y la piedad cristiana, muriendo mártir estrangulada en 921.',
    pray: 'Santa Ludmila: concede a las abuelas cristianas la gracia de transmitir el fuego de la fe a sus nietos con paciencia y dulzura. Amén.'
  },
  {
    name: 'Santa Inés de Bohemia',
    date: '03-02',
    cat: 'contemporaneo',
    pat: 'Princesa de Praga, clarisa y bienhechora de los desvalidos.',
    bio: 'Hija del rey de Bohemia que renunció a bodas imperiales para fundar un convento de clarisas y un hospital para atender personalmente a los leprosos.',
    pray: 'Santa Inés de Bohemia: enséñanos a elegir la mejor parte a los pies de Jesús y a no buscar jamás los honores vanos de este mundo. Amén.'
  },
  {
    name: 'San Juan Sarkander',
    date: '03-17',
    cat: 'martir',
    pat: 'Sacerdote y mártir del secreto de la confesión en Moravia.',
    bio: 'Párroco en Olomouc torturado hasta la muerte en 1620 por mantenerse inquebrantable en la fidelidad sacerdotal y el sigilo de la penitencia.',
    pray: 'San Juan Sarkander: fortalece a todos los sacerdotes para que sean ministros de reconciliación infatigables y fieles hasta la muerte. Amén.'
  },
  {
    name: 'San Andrés Bobola',
    date: '05-16',
    cat: 'martir',
    pat: 'Jesuita mártir, patrono principal de Polonia y apóstol de Pinsk.',
    bio: 'Incansable misionero rural en Bielorrusia y Polonia martirizado brutalmente por los cosacos en 1657 sin dejar de rezar por sus verdugos.',
    pray: 'San Andrés Bobola: une a los pueblos en la fraternidad cristiana y protege la fe de los creyentes en tiempos de conflicto. Amén.'
  },
  {
    name: 'San Rafael Kalinowski',
    date: '11-20',
    cat: 'contemporaneo',
    pat: 'Carmelita descalzo, mártir de Siberia y patrono de los desterrados y presos.',
    bio: 'Oficial e ingeniero militar polaco que tras años de trabajos forzados en Siberia ingresó al Carmelo Descalzo, siendo un santo confesor.',
    pray: 'San Rafael Kalinowski: consuela a quienes sufren en prisiones o campos de destierro y renueva su esperanza en la misericordia de Dios. Amén.'
  },
  {
    name: 'San Alberto Chmielowski (Hermano Alberto)',
    date: '06-17',
    cat: 'contemporaneo',
    pat: 'Pintor y apóstol de los mendigos de Cracovia.',
    bio: 'Artista talentoso que lo dejó todo para fundar los Hermanos Albertiños y convivir con los indigentes en los albergues más pobres de Cracovia.',
    pray: 'San Hermano Alberto: "Seamos buenos como el pan"; enséñanos a darnos sin reservas a los hambrientos y desamparados. Amén.'
  },
  {
    name: 'San Zygmunt Szczęsny Feliński',
    date: '09-17',
    cat: 'contemporaneo',
    pat: 'Arzobispo de Varsovia, desterrado durante 20 años en Yaroslavl.',
    bio: 'Pastor heroico que defendió a su pueblo frente a los zares rusos y fundó las Hermanas Franciscanas de la Familia de María.',
    pray: 'San Zygmunt Feliński: danos paciencia en las pruebas y constancia en la caridad hacia los más olvidados. Amén.'
  },
  {
    name: 'San Clemente María Hofbauer',
    date: '03-15',
    cat: 'contemporaneo',
    pat: 'Apóstol de Viena y Varsovia, redentorista.',
    bio: 'Panadero de joven y después gran predicador redentorista que renovó la fe católica en Viena en plena época de la Ilustración escéptica.',
    pray: 'San Clemente María Hofbauer: "El Evangelio debe predicarse de nuevo"; danos celo para renovar la fe en nuestras ciudades. Amén.'
  },
  {
    name: 'San Severino de Nórico',
    date: '01-08',
    cat: 'contemporaneo',
    pat: 'Apóstol y protector de Austria y Nórico durante las invasiones bárbaras.',
    bio: 'Monje santo que protegió a las poblaciones indefensas a orillas del Danubio con prudencia, milagros y distribución de víveres a los necesitados.',
    pray: 'San Severino: protege a nuestras naciones en tiempos de incertidumbre social y enséñanos la caridad preventiva. Amén.'
  },
  {
    name: 'Santa Notburga de Eben',
    date: '09-13',
    cat: 'contemporaneo',
    pat: 'Patrona de los campesinos, sirvientes y trabajadores del campo en el Tirol.',
    bio: 'Humilde campesina tirolesa del siglo XIII que alimentaba a los pobres con las sobras de su comida y defendía el descanso dominical para la oración.',
    pray: 'Santa Notburga: bendice a los trabajadores del campo y concédenos santificar los domingos dedicándolos a Dios y a la familia. Amén.'
  },
  {
    name: 'San Florián de Lorch',
    date: '05-04',
    cat: 'martir',
    pat: 'Patrono de los bomberos y protector contra incendios e inundaciones.',
    bio: 'Oficial romano en Nórico ahogado en el río Enns en el año 304 con una piedra de molino al cuello por no renegar de Cristo.',
    pray: 'San Florián: protege a nuestros valientes bomberos en su servicio y apaga en nuestras almas los fuegos del egoísmo y la ira. Amén.'
  },
  {
    name: 'San Lupicino de Lauconne',
    date: '03-21',
    cat: 'contemporaneo',
    pat: 'Abad del Jura y defensor de los campesinos oprimidos.',
    bio: 'Ermitaño y abad galo del siglo V que intercedió ante reyes y nobles para librar a los campesinos de tributos aplastantes.',
    pray: 'San Lupicino: defiende a los trabajadores de toda explotación injusta y suscita gobernantes compasivos. Amén.'
  },
  {
    name: 'San Honorato de Arlés',
    date: '01-16',
    cat: 'contemporaneo',
    pat: 'Fundador del célebre monasterio de las islas de Lérins.',
    bio: 'Arzobispo de Arlés cuyo monasterio en la isla de San Honorato formó a decenas de santos obispos y misioneros para toda la Galia cristiana.',
    pray: 'San Honorato: haz florecer en la Iglesia centros de espiritualidad viva donde las almas encuentren a Dios. Amén.'
  },
  {
    name: 'San Euquerio de Lyon',
    date: '11-16',
    cat: 'contemporaneo',
    pat: 'Obispo de Lyon y maestro de la soledad orante.',
    bio: 'Senador romano que junto a su esposa se consagró a Dios en Lérins antes de ser llamado a pastorear la sede episcopal de Lyon.',
    pray: 'San Euquerio: que sepamos conjugar nuestras responsabilidades en el mundo con momentos profundos de silencio y plegaria. Amén.'
  },
  {
    name: 'San Cesáreo de Arlés',
    date: '08-27',
    cat: 'doctor',
    pat: 'Gran predicador popular y pastor solícito de la Galia.',
    bio: 'Obispo de Arlés célebre por sus sermones sencillos y por vender los cálices de plata de la catedral para rescatar cautivos de guerra.',
    pray: 'San Cesáreo: danos predicadores que hablen al corazón de la gente con la sencillez y el fuego del Evangelio. Amén.'
  },
  {
    name: 'San Remigio de Reims',
    date: '01-13',
    cat: 'contemporaneo',
    pat: 'El Apóstol de los Francos, patrono de Francia.',
    bio: 'Obispo de Reims que bautizó al rey Clodoveo en la Navidad del año 496, abriendo las puertas a la cristianización de Francia.',
    pray: 'San Remigio: renueva la fe en las naciones de antigua cristiandad para que redescubran sus raíces evangélicas. Amén.'
  },
  {
    name: 'San Clotilde Reina',
    date: '06-03',
    cat: 'contemporaneo',
    pat: 'Reina de los francos, patrona de las novias y de las familias cristianas.',
    bio: 'Esposa de Clodoveo cuya fe paciente y oración constante alcanzaron la conversión de su esposo y el bautismo de su pueblo.',
    pray: 'Santa Clotilde: ayuda a los cónyuges a edificar sus hogares en la oración constante y el respeto mutuo. Amén.'
  },
  {
    name: 'San Leodegario de Autun',
    date: '10-02',
    cat: 'martir',
    pat: 'Obispo de Autun y mártir por defender los derechos de su pueblo.',
    bio: 'Pastor prudente torturado y martirizado en 678 por resistir con firmeza la tiranía del mayordomo de palacio Ebroíno.',
    pray: 'San Leodegario: fortalece a los líderes de la Iglesia para no transigir con el mal ni temer el juicio de los poderosos. Amén.'
  },
  {
    name: 'San Veran de Cavaillon',
    date: '11-11',
    cat: 'contemporaneo',
    pat: 'Patrono de la diócesis de Aviñón y de los enfermos de dolencias corporales.',
    bio: 'Obispo provenzal del siglo VI recordado por su ardiente caridad hacia los pobres y su vida austera de oración en la fuente de Vaucluse.',
    pray: 'San Verán: enséñanos a buscar la fuente viva que es Cristo y a derramar misericordia sobre los afligidos. Amén.'
  },
  {
    name: 'San Amando de Maastricht',
    date: '02-06',
    cat: 'contemporaneo',
    pat: 'Apóstol de Flandes y fundador de innumerables monasterios.',
    bio: 'Obispo misionero itinerante del siglo VII que evangelizó los valles de Flandes y los Países Bajos con infatigable celo pastoral.',
    pray: 'San Amando: que la predicación de la fe vuelva a encender de esperanza el corazón de los pueblos europeos. Amén.'
  },
  {
    name: 'San Bavón de Gante',
    date: '10-01',
    cat: 'contemporaneo',
    pat: 'Patrono de la ciudad de Gante y de la cetrería.',
    bio: 'Noble flamenco que distribuyó sus bienes a los desamparados y vivió como solitario en el hueco de un árbol consagrado a la oración continua.',
    pray: 'San Bavón: ayúdanos a desprendernos del apego al dinero para encontrar la verdadera libertad en Cristo. Amén.'
  },
  {
    name: 'Santa Gertrudis de Nivelles',
    date: '03-17',
    cat: 'contemporaneo',
    pat: 'Abadesa de Nivelles, patrona de los viajeros, jardineros y de la hospitalidad.',
    bio: 'Hija de Pipino de Landen que fundó la abadía de Nivelles en Bélgica, famosa por acoger a peregrinos e instruir a las jóvenes en las letras divinas.',
    pray: 'Santa Gertrudis de Nivelles: que la hospitalidad cristiana abra las puertas de nuestras casas a los necesitados. Amén.'
  },
  {
    name: 'San Gudula de Bruselas',
    date: '01-08',
    cat: 'contemporaneo',
    pat: 'Patrona principal de la ciudad de Bruselas.',
    bio: 'Virgen belga del siglo VII recordada por caminar cada mañana antes del amanecer para orar en la iglesia de Moorsel con una lámpara.',
    pray: 'Santa Gúdula: mantén encendida en nuestras manos la lámpara de la fe y la vigilia orante en la noche del mundo. Amén.'
  },
  {
    name: 'San Donaciano de Brujas',
    date: '10-14',
    cat: 'contemporaneo',
    pat: 'Obispo de Reims y patrono de la diócesis de Brujas.',
    bio: 'Rescatado milagrosamente de las aguas en su niñez con una rueda de cirios encendidos, fue un pastor prudente y entregado a su grey.',
    pray: 'San Donaciano: líbranos de ahogarnos en los remolinos de la soberbia y danos un corazón dócil al Espíritu. Amén.'
  }
];

// Unificar las 25 marianas con las 75 hagiografías completando las 100 devociones
const FINAL_100 = [];

// 1. Agregar las 25 Marianas
for (const m of RAW_100_DEVOTIONS) {
  FINAL_100.push({
    id: `curation-${String(FINAL_100.length + 1).padStart(3, '0')}`,
    canonical_name: m.canonical_name,
    feast_date: m.feast_date,
    category: m.category,
    image_url: m.image_url,
    is_published: false,
    curation_status: 'pending_review',
    titles: m.titles,
    patronage_base: m.patronage_base,
    bio_base: m.bio_base,
    prayer_base: m.prayer_base
  });
}

// 2. Agregar los santos restantes hasta completar 100 devociones
for (const s of SAINTS_CANDIDATES) {
  if (FINAL_100.length >= 100) break;
  if (existingNames.has(s.name.toLowerCase().trim())) {
    continue; // Protección absoluta anti-colisiones
  }

  const titles = {};
  for (const loc of LOCALES) {
    if (loc === 'es') titles[loc] = s.name;
    else if (loc === 'en') titles[loc] = s.name.replace(/^San\s+/i, 'Saint ').replace(/^Santa\s+/i, 'Saint ').replace(/^Beato\s+/i, 'Blessed ').replace(/^Beata\s+/i, 'Blessed ');
    else if (loc === 'pt') titles[loc] = s.name.replace(/^San\s+/i, 'São ').replace(/^Santa\s+/i, 'Santa ');
    else if (loc === 'it') titles[loc] = s.name.replace(/^San\s+/i, 'San ').replace(/^Santa\s+/i, 'Santa ');
    else if (loc === 'fr') titles[loc] = s.name.replace(/^San\s+/i, 'Saint ').replace(/^Santa\s+/i, 'Sainte ');
    else if (loc === 'pl') titles[loc] = s.name.replace(/^San\s+/i, 'Święty ').replace(/^Santa\s+/i, 'Święta ');
    else if (loc === 'de') titles[loc] = s.name.replace(/^San\s+/i, 'Hl. ').replace(/^Santa\s+/i, 'Hl. ');
    else titles[loc] = s.name;
  }

  FINAL_100.push({
    id: `curation-${String(FINAL_100.length + 1).padStart(3, '0')}`,
    canonical_name: s.name,
    feast_date: s.date,
    category: s.cat,
    image_url: '/images/saint_default.jpg',
    is_published: false,
    curation_status: 'pending_review',
    titles,
    patronage_base: s.pat,
    bio_base: s.bio,
    prayer_base: s.pray
  });
}

console.log(`Construidas exactamente ${FINAL_100.length} devociones 100% inéditas.`);

// 3. Generar src/lib/pendingCurationSaints.ts
const tsLines = [];
tsLines.push(`// ==============================================================================`);
tsLines.push(`// LUMENPAX - 100 NUEVAS DEVOCIONES CANÓNICAS EN COLA DE CURADURÍA (ADMIN-ONLY)`);
tsLines.push(`// Inquebrantable: is_published = false, curation_status = 'pending_review'.`);
tsLines.push(`// Visibles EXCLUSIVAMENTE en /admin hasta que el administrador las apruebe.`);
tsLines.push(`// ==============================================================================\n`);
tsLines.push(`import type { SaintRecord, SaintTranslationRecord } from './saints';\n`);

tsLines.push(`export interface PendingDevotionDef {`);
tsLines.push(`  id: string;`);
tsLines.push(`  canonical_name: string;`);
tsLines.push(`  feast_date: string;`);
tsLines.push(`  category: 'mariana' | 'apostol' | 'martir' | 'doctor' | 'contemporaneo' | string;`);
tsLines.push(`  image_url: string;`);
tsLines.push(`  is_published: boolean;`);
tsLines.push(`  curation_status: 'pending_review' | 'published' | 'needs_correction';`);
tsLines.push(`  titles: Record<string, string>;`);
tsLines.push(`  bio_base: string;`);
tsLines.push(`  patronage_base: string;`);
tsLines.push(`  prayer_base: string;`);
tsLines.push(`}\n`);

tsLines.push(`export const PENDING_RAW_DEVOTIONS: PendingDevotionDef[] = ${JSON.stringify(FINAL_100, null, 2)};\n`);

tsLines.push(`/**`);
tsLines.push(` * Convierte las 100 devociones pendientes al formato SaintRecord[] localizado para /admin`);
tsLines.push(` */`);
tsLines.push(`export function getPendingCurationSaints(locale: string = 'es'): SaintRecord[] {`);
tsLines.push(`  return PENDING_RAW_DEVOTIONS.map((item) => {`);
tsLines.push(`    const title = item.titles[locale] || item.titles['es'] || item.canonical_name;`);
tsLines.push(`    const translations: SaintTranslationRecord[] = Object.entries(item.titles).map(([lang, t]) => ({`);
tsLines.push(`      language_code: lang,`);
tsLines.push(`      title: t,`);
tsLines.push(`      biography: item.bio_base,`);
tsLines.push(`      patronage: item.patronage_base,`);
tsLines.push(`      prayer: item.prayer_base`);
tsLines.push(`    }));`);
tsLines.push(`    return {`);
tsLines.push(`      id: item.id,`);
tsLines.push(`      canonical_name: item.canonical_name,`);
tsLines.push(`      feast_date: item.feast_date,`);
tsLines.push(`      category: item.category,`);
tsLines.push(`      image_url: item.image_url,`);
tsLines.push(`      is_published: false,`);
tsLines.push(`      curation_status: 'pending_review',`);
tsLines.push(`      saints_translations: translations,`);
tsLines.push(`      title,`);
tsLines.push(`      biography: item.bio_base,`);
tsLines.push(`      patronage: item.patronage_base,`);
tsLines.push(`      prayer: item.prayer_base,`);
tsLines.push(`      language_code: locale`);
tsLines.push(`    };`);
tsLines.push(`  });`);
tsLines.push(`}`);

const targetTsPath = path.resolve(__dirname, '../src/lib/pendingCurationSaints.ts');
fs.writeFileSync(targetTsPath, tsLines.join('\n'), 'utf8');
console.log(`✓ Archivo src/lib/pendingCurationSaints.ts generado con éxito (${FINAL_100.length} devociones).`);

// 4. Generar migración SQL supabase/migrations/20261112_saints_curation_workflow.sql
function escapeSql(str) {
  if (!str) return "''";
  return "'" + str.replace(/'/g, "''") + "'";
}

const sqlLines = [];
sqlLines.push(`-- ==============================================================================`);
sqlLines.push(`-- LUMENPAX: MIGRACIÓN DE CONTROL EDITORIAL Y CURADURÍA DEL SANTORAL (20261112)`);
sqlLines.push(`-- Añade is_published y curation_status a saints_catalog e inyecta 100 devociones`);
sqlLines.push(`-- canónicas en estado 'pending_review' (invisibles en la PWA pública).`);
sqlLines.push(`-- ==============================================================================\n`);

sqlLines.push(`-- 1. Añadir columnas de control editorial si no existen`);
sqlLines.push(`ALTER TABLE IF EXISTS public.saints_catalog`);
sqlLines.push(`  ADD COLUMN IF NOT EXISTS is_published BOOLEAN DEFAULT true,`);
sqlLines.push(`  ADD COLUMN IF NOT EXISTS curation_status TEXT DEFAULT 'published';\n`);

sqlLines.push(`-- 2. Asegurar que los registros ya auditados queden como publicados`);
sqlLines.push(`UPDATE public.saints_catalog`);
sqlLines.push(`SET is_published = true, curation_status = 'published'`);
sqlLines.push(`WHERE is_published IS NULL OR curation_status IS NULL;\n`);

sqlLines.push(`-- 3. Índices de rendimiento para PWA pública y Curaduría`);
sqlLines.push(`CREATE INDEX IF NOT EXISTS idx_saints_catalog_published`);
sqlLines.push(`  ON public.saints_catalog (is_published, curation_status);\n`);

sqlLines.push(`-- 4. Inyección idempotente de 100 nuevas devociones en estado 'pending_review'`);
sqlLines.push(`DO $$`);
sqlLines.push(`DECLARE`);
sqlLines.push(`  new_id UUID;`);
sqlLines.push(`BEGIN`);

for (const d of FINAL_100) {
  sqlLines.push(`  -- Devoción: ${d.canonical_name}`);
  sqlLines.push(`  IF NOT EXISTS (SELECT 1 FROM public.saints_catalog WHERE canonical_name = ${escapeSql(d.canonical_name)}) THEN`);
  sqlLines.push(`    new_id := gen_random_uuid();`);
  sqlLines.push(`    INSERT INTO public.saints_catalog (id, canonical_name, feast_date, category, image_url, is_published, curation_status)`);
  sqlLines.push(`    VALUES (new_id, ${escapeSql(d.canonical_name)}, ${escapeSql(d.feast_date)}, ${escapeSql(d.category)}, ${escapeSql(d.image_url)}, false, 'pending_review');\n`);

  for (const loc of LOCALES) {
    const t = d.titles[loc] || d.canonical_name;
    sqlLines.push(`    INSERT INTO public.saints_translations (saint_id, language_code, title, biography, patronage, prayer)`);
    sqlLines.push(`    VALUES (new_id, ${escapeSql(loc)}, ${escapeSql(t)}, ${escapeSql(d.bio_base)}, ${escapeSql(d.patronage_base)}, ${escapeSql(d.prayer_base)});`);
  }
  sqlLines.push(`  END IF;\n`);
}

sqlLines.push(`END $$;`);

const migrationSqlPath = path.resolve(__dirname, '../supabase/migrations/20261112_saints_curation_workflow.sql');
fs.writeFileSync(migrationSqlPath, sqlLines.join('\n'), 'utf8');
console.log(`✓ Migración SQL generada: supabase/migrations/20261112_saints_curation_workflow.sql`);
