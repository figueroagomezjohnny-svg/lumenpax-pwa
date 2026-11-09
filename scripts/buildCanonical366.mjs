import fs from 'node:fs';
import path from 'node:path';

// 1. Extraer ROMAN_MARTYROLOGY_366 leyendo src/lib/romanMartyrology365.ts
const martyrologyRaw = fs.readFileSync('src/lib/romanMartyrology365.ts', 'utf8');

// Parsear el array ROMAN_MARTYROLOGY_366
const startIdx = martyrologyRaw.indexOf('export const ROMAN_MARTYROLOGY_366: MartyrologyEntry[] = [');
const endIdx = martyrologyRaw.indexOf('];\n\n/**', startIdx);

if (startIdx === -1 || endIdx === -1) {
  console.error('No se pudo encontrar ROMAN_MARTYROLOGY_366 en src/lib/romanMartyrology365.ts');
  process.exit(1);
}

const jsonSnippet = martyrologyRaw.slice(
  martyrologyRaw.indexOf('[', startIdx),
  endIdx + 1
);

const baseMartyrology = eval(jsonSnippet);
console.log(`Base martyrology loaded: ${baseMartyrology.length} entries.`);

// 2. Definición de las Advocaciones Marianas y Grandes Santos Universales Co-Patronos
const ADDITIONAL_DEVOTIONS = [
  {
    feast_date: '01-01',
    id: 'marian-01-01-madre-de-dios',
    canonical_name: 'Sancta Maria, Mater Dei',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Santa María, Madre de Dios (Solemnidad Teotokos)',
    es_bio: 'Solemnidad de la Maternidad Divina de María proclamada en el Concilio de Éfeso (431). Madre del Verbo Encarnado y Reina de la Paz.',
    es_patronage: 'Patrona universal de la Iglesia, de la paz y de la maternidad cristiana',
    es_prayer: 'Santa María, Madre de Dios, conserva la paz en nuestros hogares y guíanos en el camino de tu divino Hijo. Amén.'
  },
  {
    feast_date: '01-06',
    id: 'saint-01-06-reyes-magos',
    canonical_name: 'Santos Reyes Magos de Oriente (Epifanía)',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Los Santos Reyes Magos (Epifanía del Señor)',
    es_bio: 'Sabios de Oriente (Melchor, Gaspar y Baltasar) que siguieron la estrella para adorar al Rey de reyes en Belén, ofreciéndole oro, incienso y mirra.',
    es_patronage: 'Patronos de los peregrinos, de los viajeros y de los que buscan la Verdad',
    es_prayer: 'Señor Jesús, Luz de las naciones: así como guiaste a los Reyes Magos, guía nuestras almas a tu santa adoración. Amén.'
  },
  {
    feast_date: '01-14',
    id: 'saint-01-14-pedro-donders',
    canonical_name: 'Beato Pedro Donders',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Beato Pedro Donders',
    es_bio: 'Misionero redentorista en Surinam y el Caribe, apóstol incansable de los enfermos leprosos en Batavia.',
    es_patronage: 'Patrono de los misioneros en el Caribe y de los leprosos',
    es_prayer: 'Beato Pedro Donders, que viviste el amor heroico a los más olvidados, intercede por nuestros enfermos. Amén.'
  },
  {
    feast_date: '01-17',
    id: 'saint-01-17-antonio-abad',
    canonical_name: 'San Antonio Abad',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Antonio Abad, Padre del Monacato',
    es_bio: 'Padre del desierto egipcio y maestro insigne de la oración contemplativa y victoria contra las tentaciones.',
    es_patronage: 'Patrono de los agricultores, monjes y protectores de los animales',
    es_prayer: 'San Antonio Abad, alcánzanos fortaleza en la tentación y perseverancia en la oración continua. Amén.'
  },
  {
    feast_date: '01-21',
    id: 'saint-01-21-santa-ines',
    canonical_name: 'Santa Inés, Virgen y Mártir',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Inés, Virgen y Mártir Romana',
    es_bio: 'Joven virgen romana martirizada por defender su castidad y su consagración absoluta a Cristo Esposo.',
    es_patronage: 'Patrona de la pureza juvenil, de las jóvenes cristianas y prometidas',
    es_prayer: 'Santa Inés, doncella de pureza celestial, cuida la inocencia y fe de la juventud. Amén.'
  },
  {
    feast_date: '01-24',
    id: 'saint-01-24-francisco-de-sales',
    canonical_name: 'San Francisco de Sales',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Francisco de Sales, Doctor de la Iglesia',
    es_bio: 'Obispo de Ginebra, maestro de la dulzura evangélica y autor de la Introducción a la Vida Devota.',
    es_patronage: 'Patrono de los periodistas, escritores y comunicadores católicos',
    es_prayer: 'San Francisco de Sales, enséñanos a comunicar la verdad con caridad y paciencia fraterna. Amén.'
  },
  {
    feast_date: '01-25',
    id: 'saint-01-25-conversion-san-pablo',
    canonical_name: 'La Conversión de San Pablo Apóstol',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'La Conversión de San Pablo Apóstol',
    es_bio: 'Milagroso encuentro en el camino de Damasco donde Saulo de Tarso es derribado por la luz de Cristo y transformado en el Apóstol de los Gentiles.',
    es_patronage: 'Patrono de las misiones, de la unidad de los cristianos y de las conversiones',
    es_prayer: 'Señor Jesús, que transformaste a Saulo en Apóstol de las naciones, convierte nuestros corazones a tu amor. Amén.'
  },
  {
    feast_date: '01-26',
    id: 'saint-01-26-cura-brochero',
    canonical_name: 'San José Gabriel del Rosario Brochero',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San José Gabriel del Rosario Brochero (El Cura Gaucho)',
    es_bio: 'Sacerdote diocesano argentino que evangelizó a lomo de mula las sierras de Córdoba, promotor incansable de los Ejercicios Espirituales y la caridad.',
    es_patronage: 'Patrono del clero argentino y de los sacerdotes rurales',
    es_prayer: 'San José Gabriel Brochero, sacerdote de corazón gaucho y misionero, suscita santos pastores para la Iglesia. Amén.'
  },
  {
    feast_date: '01-28',
    id: 'saint-01-28-tomas-de-aquino',
    canonical_name: 'Santo Tomás de Aquino',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santo Tomás de Aquino, Doctor Angélico',
    es_bio: 'Fraile dominico y cumbre de la teología y filosofía católica. Autor de la Suma Teológica e himnos eucarísticos inmortales como el Tantum Ergo.',
    es_patronage: 'Patrono de las universidades, teólogos, estudiantes y escuelas católicas',
    es_prayer: 'Santo Tomás de Aquino, concédenos claridad de espíritu, amor a la Eucaristía y fidelidad a la doctrina. Amén.'
  },
  {
    feast_date: '01-31',
    id: 'saint-01-31-juan-bosco',
    canonical_name: 'San Juan Bosco',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Juan Bosco, Padre y Maestro de la Juventud',
    es_bio: 'Fundador de la congregación salesiana en Turín, educador santo que rescató a miles de jóvenes mediante la razón, la religión y el amor.',
    es_patronage: 'Patrono de la juventud, de los educadores, aprendices y magos',
    es_prayer: 'San Juan Bosco, cuida a la juventud de nuestro tiempo y enséñanos a guiar con amor a las nuevas generaciones. Amén.'
  },
  {
    feast_date: '02-02',
    id: 'marian-02-02-candelaria',
    canonical_name: 'Nuestra Señora de la Candelaria',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de la Candelaria',
    es_bio: 'Festividad de la Presentación del Niño Jesús en el Templo y Purificación de María, Luz para iluminar a las naciones.',
    es_patronage: 'Patrona de las Islas Canarias, de Puno (Perú) y protectora de los navegantes',
    es_prayer: 'Virgen de la Candelaria, enciende en nuestras almas el fuego del amor divino y aleja las tinieblas del pecado. Amén.'
  },
  {
    feast_date: '02-03',
    id: 'saint-02-03-san-blas',
    canonical_name: 'San Blas de Sebaste',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Blas, Obispo y Mártir',
    es_bio: 'Obispo armenio y médico de las almas y los cuerpos, célebre por su intercesión milagrosa en las afecciones de la garganta.',
    es_patronage: 'Patrono de los enfermos de garganta, médicos y veterinarios',
    es_prayer: 'Por intercesión de San Blas, obispo y mártir, líbranos Señor de los males de garganta y de todo mal. Amén.'
  },
  {
    feast_date: '02-08',
    id: 'saint-02-08-josefina-bakhita',
    canonical_name: 'Santa Josefina Bakhita',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Josefina Bakhita',
    es_bio: 'Religiosa canosiana nacida en Sudán. Esclava liberada que perdonó a sus captores y encontró en Cristo a su único Señor.',
    es_patronage: 'Patrona de las víctimas de trata humana, de Sudán y de la libertad cristiana',
    es_prayer: 'Santa Josefina Bakhita, que conociste la crueldad y triunfaste con el perdón de Cristo, intercede por la paz en África y el fin de la trata. Amén.'
  },
  {
    feast_date: '02-10',
    id: 'saint-02-10-alojzije-stepinac',
    canonical_name: 'Beato Alojzije Stepinac',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'Beato Alojzije Stepinac, Cardenal y Mártir',
    es_bio: 'Arzobispo de Zagreb que defendió con heroísmo los derechos de la Iglesia, los judíos y los perseguidos ante el fascismo y el comunismo.',
    es_patronage: 'Patrono de Croacia y de los perseguidos por defender la verdad',
    es_prayer: 'Beato Alojzije Stepinac, mártir de la fidelidad a la Sede Apostólica, fortifica a los cristianos perseguidos. Amén.'
  },
  {
    feast_date: '02-11',
    id: 'marian-02-11-lourdes',
    canonical_name: 'Nuestra Señora de Lourdes',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Lourdes (Jornada Mundial del Enfermo)',
    es_bio: 'Aparición en la gruta de Massabielle a Santa Bernardita en 1858, revelándose como la Inmaculada Concepción y manantial de sanación.',
    es_patronage: 'Patrona de los enfermos, de los hospitales y de los cuidadores de salud',
    es_prayer: 'Nuestra Señora de Lourdes, consuelo de los afligidos, derrama tu alivio sobre los enfermos del cuerpo y del espíritu. Amén.'
  },
  {
    feast_date: '02-14',
    id: 'saint-02-14-cirilo-metodio',
    canonical_name: 'Santos Cirilo y Metodio',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santos Cirilo y Metodio, Copatronos de Europa',
    es_bio: 'Hermanos de Tesalónica, apóstoles de los pueblos eslavos e inventores del alfabeto glagolítico para traducir la Sagrada Liturgia.',
    es_patronage: 'Copatronos de Europa y apóstoles de la unidad de los pueblos eslavos',
    es_prayer: 'Santos Cirilo y Metodio, alcanzad la reconciliación y unidad de los pueblos en la fe de Cristo. Amén.'
  },
  {
    feast_date: '02-29',
    id: 'saint-02-29-dositeo-de-gaza',
    canonical_name: 'San Dositeo de Gaza',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Dositeo de Gaza (Festividad de Año Bisiesto)',
    es_bio: 'Monje cenobítico del siglo VI en Palestina, modelo sublime de renuncia a la propia voluntad, obediencia perfecta y caridad silenciosa.',
    es_patronage: 'Patrono de los que sirven a los enfermos y de la oración silenciosa',
    es_prayer: 'San Dositeo de Gaza, alcánzanos la gracia de la humildad profunda y la paz en el servicio cotidiano. Amén.'
  },
  {
    feast_date: '03-17',
    id: 'saint-03-17-patricio',
    canonical_name: 'San Patricio de Irlanda',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Patricio, Obispo (Apóstol de Irlanda)',
    es_bio: 'Evangelizador audaz de Irlanda que usó el trébol para explicar el misterio de la Santísima Trinidad.',
    es_patronage: 'Patrono principal de Irlanda y de los emigrantes irlandeses en el mundo',
    es_prayer: 'Cristo conmigo, Cristo delante de mí, Cristo en mi corazón por intercesión de San Patricio. Amén.'
  },
  {
    feast_date: '03-19',
    id: 'saint-03-19-san-jose',
    canonical_name: 'San José, Esposo de la Virgen María',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San José, Esposo de la Virgen María (Solemnidad Universal)',
    es_bio: 'Varón justo y custodio de la Sagrada Familia. Padre adoptivo de Jesús y modelo insigne de fe, laboriosidad y silencio.',
    es_patronage: 'Patrono Universal de la Iglesia Católica, de los padres de familia y de la buena muerte',
    es_prayer: 'San José, custodio de la Sagrada Familia, vela por nuestros hogares y por toda la Iglesia. Amén.'
  },
  {
    feast_date: '03-24',
    id: 'saint-03-24-oscar-romero',
    canonical_name: 'San Óscar Arnulfo Romero',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Óscar Romero, Obispo y Mártir',
    es_bio: 'Arzobispo de San Salvador asesinado en el altar mientras celebraba la Santa Misa, voz incansable de los pobres y mártir de la paz.',
    es_patronage: 'Patrono de las Américas, de los derechos humanos y de los perseguidos por la justicia',
    es_prayer: 'San Óscar Romero, pastor fiel que diste la vida en el altar, enséñanos a defender la paz y la justicia del Evangelio. Amén.'
  },
  {
    feast_date: '03-25',
    id: 'marian-03-25-anunciacion',
    canonical_name: 'La Anunciación del Señor',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'La Anunciación del Señor y Encarnación del Verbo',
    es_bio: 'El arcángel Gabriel anuncia a la Virgen María que concebirá por obra del Espíritu Santo, y Ella responde con su FIAT salvador.',
    es_patronage: 'Patrona del sí generoso a Dios, de los misioneros y del inicio de la redención',
    es_prayer: 'Hágase en mí según tu palabra, Señor. Concédenos la fidelidad y la humildad de la Virgen María. Amén.'
  },
  {
    feast_date: '04-16',
    id: 'saint-04-16-bernardita',
    canonical_name: 'Santa Bernardita Soubirous',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Bernardita Soubirous',
    es_bio: 'Vidente humilde de Nuestra Señora de Lourdes en 1858 y religiosa de las Hermanas de la Caridad de Nevers.',
    es_patronage: 'Patrona de los enfermos, de los pobres y de los pastores humildes',
    es_prayer: 'Santa Bernardita, que con pureza viste a la Inmaculada, alcánzanos sencillez de corazón para ver a Dios. Amén.'
  },
  {
    feast_date: '04-23',
    id: 'saint-04-23-san-jorge',
    canonical_name: 'San Jorge, Mártir',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Jorge, Tribuno y Mártir',
    es_bio: 'Mártir del siglo IV en Capadocia, símbolo imperecedero de la victoria del bien sobre el mal y protector de los caballeros de la fe.',
    es_patronage: 'Patrono de los soldados, caballeros, boy scouts y de varios países (Inglaterra, Georgia)',
    es_prayer: 'San Jorge bendito, protégenos con tu espada de la fe contra el dragón del odio y la injusticia. Amén.'
  },
  {
    feast_date: '04-25',
    id: 'saint-04-25-san-marcos',
    canonical_name: 'San Marcos Evangelista',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Marcos Evangelista',
    es_bio: 'Discípulo de San Pedro y redactor del Evangelio más antiguo, fundador de la Iglesia de Alejandría.',
    es_patronage: 'Patrono de Venecia, de los notarios y de los evangelizadores',
    es_prayer: 'San Marcos Evangelista, concédenos proclamar a Cristo crucificado y resucitado con ardor misionero. Amén.'
  },
  {
    feast_date: '04-29',
    id: 'saint-04-29-catalina-de-siena',
    canonical_name: 'Santa Catalina de Siena',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Catalina de Siena, Doctora y Patrona de Europa',
    es_bio: 'Terciaria dominica mística que reconcilió facciones y logró el regreso del Papa a Roma desde Aviñón.',
    es_patronage: 'Doctora de la Iglesia, copatrona de Europa e Italia, patrona de las enfermeras',
    es_prayer: 'Santa Catalina de Siena, infunde en la Iglesia valentía evangélica y amor apasionado a Cristo. Amén.'
  },
  {
    feast_date: '05-01',
    id: 'saint-05-01-jose-obrero',
    canonical_name: 'San José Obrero',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San José Obrero (Día Mundial del Trabajo)',
    es_bio: 'Instituida por Pío XII para santificar el trabajo humano y honrar al carpintero de Nazaret que educó al Hijo de Dios.',
    es_patronage: 'Patrono de los trabajadores, artesanos y de la dignidad laboral',
    es_prayer: 'San José Obrero, bendice las manos que trabajan y concede pan digno a los desempleados. Amén.'
  },
  {
    feast_date: '05-08',
    id: 'marian-05-08-lujan',
    canonical_name: 'Nuestra Señora de Luján',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Luján',
    es_bio: 'Patrona de la República Argentina, Uruguay y Paraguay. Su imagen de terracota se detuvo milagrosamente a orillas del río Luján en 1630.',
    es_patronage: 'Patrona de Argentina, de las familias rioplatenses y de los peregrinos',
    es_prayer: 'Virgen de Luján, Madre de la patria y del pueblo, bendice a nuestras familias en la paz y la fe. Amén.'
  },
  {
    feast_date: '05-13',
    id: 'marian-05-13-fatima',
    canonical_name: 'Nuestra Señora de Fátima',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Fátima',
    es_bio: 'Apariciones en Cova da Iria a los tres pastorcitos en 1917, pidiendo oración por la conversión del mundo, penitencia y el rezo diario del Rosario.',
    es_patronage: 'Patrona de la paz mundial, del Inmaculado Corazón y de Portugal',
    es_prayer: 'Nuestra Señora de Fátima, Reina del Santísimo Rosario, concede al mundo la paz y la conversión de los pecadores. Amén.'
  },
  {
    feast_date: '05-15',
    id: 'saint-05-15-isidro-labrador',
    canonical_name: 'San Isidro Labrador',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Isidro Labrador',
    es_bio: 'Campesino santo de Madrid que unió el trabajo rural con la oración incesante y la devota caridad con los pobres.',
    es_patronage: 'Patrono de los agricultores, campesinos y trabajadores del campo',
    es_prayer: 'San Isidro Labrador, bendice los campos con frutos abundantes y cuida a los campesinos del mundo. Amén.'
  },
  {
    feast_date: '05-22',
    id: 'saint-05-22-rita-de-casia',
    canonical_name: 'Santa Rita de Casia',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Rita de Casia, Abogada de los Imposibles',
    es_bio: 'Esposa, madre, viuda y religiosa agustina estigmatizada con una espina de la corona de Cristo en la frente.',
    es_patronage: 'Patrona de las causas desesperadas, de los matrimonios en crisis y de la reconciliación',
    es_prayer: 'Santa Rita de Casia, abogada de los casos difíciles e imposibles, intercede por nuestras angustias. Amén.'
  },
  {
    feast_date: '05-24',
    id: 'marian-05-24-maria-auxiliadora',
    canonical_name: 'María Auxiliadora',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'María Auxiliadora (Auxilio de los Cristianos)',
    es_bio: 'Advocación venerada por San Juan Bosco como protectora de la Iglesia y defensa constante de los creyentes en tiempos difíciles.',
    es_patronage: 'Patrona de la familia salesiana, de los educadores y auxilio en las batallas de la vida',
    es_prayer: 'María Auxilio de los Cristianos, ruega por nosotros y ampáranos en toda adversidad. Amén.'
  },
  {
    feast_date: '06-03',
    id: 'saint-06-03-carlos-lwanga',
    canonical_name: 'San Carlos Lwanga y Mártires de Uganda',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Carlos Lwanga y Compañeros Mártires de Uganda',
    es_bio: 'Jóvenes catequistas y cortesanos quemados vivos en Namugongo (1886) por su fidelidad a la castidad y a la fe cristiana.',
    es_patronage: 'Patronos de África, de la juventud africana y de la Acción Católica',
    es_prayer: 'San Carlos Lwanga y santos mártires de Uganda, infundid en la juventud audacia para confesar a Cristo. Amén.'
  },
  {
    feast_date: '06-13',
    id: 'saint-06-13-antonio-de-padua',
    canonical_name: 'San Antonio de Padua',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Antonio de Padua, Doctor Evangélico',
    es_bio: 'Fraile franciscano portugués, predicador milagroso, amigo íntimo del Niño Jesús y defensor de los pobres.',
    es_patronage: 'Patrono de los pobres, de las cosas perdidas, de los matrimonios y de Portugal',
    es_prayer: 'San Antonio de Padua, protector de los humildes, alcánzanos encontrar lo perdido y crecer en la caridad. Amén.'
  },
  {
    feast_date: '06-24',
    id: 'saint-06-24-juan-bautista',
    canonical_name: 'La Natividad de San Juan Bautista',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'La Natividad de San Juan Bautista (Solemnidad)',
    es_bio: 'Precursor del Señor que saltó de gozo en el vientre de Santa Isabel y proclamó a Cristo como el Cordero de Dios.',
    es_patronage: 'Patrono de los conversos, del bautismo y precursor de Cristo',
    es_prayer: 'San Juan Bautista, voz que clama en el desierto, allana los caminos del Señor en nuestros corazones. Amén.'
  },
  {
    feast_date: '06-27',
    id: 'marian-06-27-perpetuo-socorro',
    canonical_name: 'Nuestra Señora del Perpetuo Socorro',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora del Perpetuo Socorro',
    es_bio: 'Célebre icono bizantino custodiado por los redentoristas en Roma, donde el Niño Jesús contempla los instrumentos de la Pasión en brazos de su Madre.',
    es_patronage: 'Patrona de Haití, de los misioneros redentoristas y auxilio en las tribulaciones',
    es_prayer: 'Madre del Perpetuo Socorro, acude en nuestro auxilio en toda necesidad del alma y del cuerpo. Amén.'
  },
  {
    feast_date: '06-29',
    id: 'saint-06-29-pedro-y-pablo',
    canonical_name: 'Santos Pedro y Pablo, Apóstoles',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santos Pedro y Pablo, Apóstoles (Solemnidad del Papa)',
    es_bio: 'Columnas de la Iglesia que regaron con su sangre el suelo de Roma: Pedro la Roca de la fe y Pablo el Apóstol de las naciones.',
    es_patronage: 'Patronos de Roma, de la Sede Apostólica y de la unidad eclesial',
    es_prayer: 'Santos Pedro y Pablo, guardad a la Santa Iglesia Católica en la roca firme de la comunión y la verdad. Amén.'
  },
  {
    feast_date: '07-03',
    id: 'saint-07-03-tomas-apostol',
    canonical_name: 'Santo Tomás Apóstol',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santo Tomás Apóstol (Apóstol de la India)',
    es_bio: 'El apóstol que exclamó: ¡Señor mío y Dios mío! tras tocar las llagas de Cristo resucitado, evangelizador de la India.',
    es_patronage: 'Patrono de la India, de los constructores, arquitectos y de los que luchan con la duda',
    es_prayer: 'Santo Tomás Apóstol, alcánzanos proclamar con profunda fe: ¡Señor mío y Dios mío! Amén.'
  },
  {
    feast_date: '07-09',
    id: 'marian-07-09-chiquinquira',
    canonical_name: 'Nuestra Señora del Rosario de Chiquinquirá',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Chiquinquirá',
    es_bio: 'Reina y Patrona de Colombia. Cuadro de la Virgen con San Antonio y San Andrés que se renovó milagrosamente en 1586 resplandeciendo de colores celestiales.',
    es_patronage: 'Patrona de Colombia, del Estado Zulia (Venezuela) y protectora de la paz',
    es_prayer: 'Nuestra Señora de Chiquinquirá, renueva en nuestras almas la luz de la fe y concede la paz a nuestras naciones. Amén.'
  },
  {
    feast_date: '07-11',
    id: 'saint-07-11-benito-de-nursia',
    canonical_name: 'San Benito de Nursia',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Benito de Nursia, Abad (Patrono de Europa)',
    es_bio: 'Padre del monacato occidental, fundador de Montecassino y creador de la regla Ora et Labora (Ora y Trabaja).',
    es_patronage: 'Patrono principal de Europa, de los exorcistas y protector contra el maligno',
    es_prayer: 'Crux Sacra Sit Mihi Lux. San Benito bendito, aleja de nosotros todo mal y guíanos en el amor a Cristo. Amén.'
  },
  {
    feast_date: '07-16',
    id: 'marian-07-16-carmen',
    canonical_name: 'Nuestra Señora del Monte Carmelo',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora del Carmen (Virgen del Carmen)',
    es_bio: 'Madre y Hermosura del Carmelo que entregó el Santo Escapulario a San Simón Stock como signo de protección y promesa de salvación.',
    es_patronage: 'Patrona de Chile, de los marineros, de las almas del Purgatorio y de Colombia',
    es_prayer: 'Flor del Carmelo, estrella del mar, cúbrenos con tu escapulario bendito y condúcenos al cielo. Amén.'
  },
  {
    feast_date: '07-22',
    id: 'saint-07-22-maria-magdalena',
    canonical_name: 'Santa María Magdalena',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa María Magdalena (Apóstol de los Apóstoles)',
    es_bio: 'Primera testigo presencial de la Resurrección del Señor, enviada por Cristo a proclamar a los apóstoles: ¡He visto al Señor!',
    es_patronage: 'Patrona de los penitentes, de las mujeres cristianas y de los contemplativos',
    es_prayer: 'Santa María Magdalena, que amaste apasionadamente al Señor, enséñanos a buscarlo con lágrimas de amor. Amén.'
  },
  {
    feast_date: '07-25',
    id: 'saint-07-25-santiago-apostol',
    canonical_name: 'Santiago el Mayor, Apóstol',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santiago el Mayor, Apóstol (El Hijo del Trueno)',
    es_bio: 'Uno de los tres apóstoles íntimos de Jesús, primer apóstol mártir y heraldo de la fe en la península ibérica.',
    es_patronage: 'Patrono de España, de Galicia, de los peregrinos del Camino de Santiago y de los jinetes',
    es_prayer: 'Santo Apóstol Santiago, acompaña a los peregrinos de la fe y custodia a nuestros pueblos. Amén.'
  },
  {
    feast_date: '07-31',
    id: 'saint-07-31-ignacio-de-loyola',
    canonical_name: 'San Ignacio de Loyola',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Ignacio de Loyola, Fundador de la Compañía de Jesús',
    es_bio: 'Místico soldado de Cristo, autor de los Ejercicios Espirituales y campeón de la mayor gloria de Dios (Ad Maiorem Dei Gloriam).',
    es_patronage: 'Patrono de los ejercicios espirituales, de los retiros y de los soldados',
    es_prayer: 'Tomad, Señor, y recibid toda mi libertad, mi memoria, mi entendimiento y toda mi voluntad. San Ignacio, ruega por nosotros. Amén.'
  },
  {
    feast_date: '08-08',
    id: 'saint-08-08-domingo-de-guzman',
    canonical_name: 'Santo Domingo de Guzmán',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santo Domingo de Guzmán, Fundador de los Dominicos',
    es_bio: 'Predicador insigne de la verdad y propagador fervoroso del Santo Rosario entregado por la Virgen María.',
    es_patronage: 'Patrono de los astrónomos, predicadores y devotos del Santo Rosario',
    es_prayer: 'Santo Domingo de Guzmán, enciende en nosotros celo ardiente por la verdad y por el rezo del Rosario. Amén.'
  },
  {
    feast_date: '08-11',
    id: 'saint-08-11-clara-de-asis',
    canonical_name: 'Santa Clara de Asís',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Clara de Asís',
    es_bio: 'Fundadora de las Hermanas Clarisas junto a San Francisco, que repelió a los invasores sarracenos alzando la Santa Custodia con el Santísimo Sacramento.',
    es_patronage: 'Patrona de la televisión, de las telecomunicaciones y de las religiosas de clausura',
    es_prayer: 'Santa Clara de Asís, concédenos amor infinito a Jesús Sacramentado y alegría en la sencillez. Amén.'
  },
  {
    feast_date: '08-14',
    id: 'saint-08-14-maximiliano-kolbe',
    canonical_name: 'San Maximiliano María Kolbe',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Maximiliano Kolbe, Mártir de la Caridad',
    es_bio: 'Sacerdote franciscano conventual en Auschwitz que ofreció voluntariamente su vida para salvar a un padre de familia condenado a morir de hambre.',
    es_patronage: 'Patrono de los periodistas, familias cristianas y de los presos',
    es_prayer: 'San Maximiliano Kolbe, mártir de la caridad y apóstol de la Inmaculada, concédenos amar hasta el extremo. Amén.'
  },
  {
    feast_date: '08-15',
    id: 'marian-08-15-asuncion',
    canonical_name: 'La Asunción de la Santísima Virgen María',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'La Asunción de la Virgen María en Cuerpo y Alma (Solemnidad)',
    es_bio: 'Dogma proclamado por Pío XII: María, preservada de la corrupción del sepulcro, fue elevada en cuerpo y alma a la gloria del cielo.',
    es_patronage: 'Patrona de Francia, de Guatemala, de Paraguay y de la eternidad bienaventurada',
    es_prayer: 'María Asunta al cielo, puerta de la gloria y esperanza nuestra, atráenos hacia el Reino celestial. Amén.'
  },
  {
    feast_date: '08-23',
    id: 'saint-08-23-rosa-de-lima',
    canonical_name: 'Santa Rosa de Lima',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Rosa de Lima, Primera Flor de Santidad de América',
    es_bio: 'Terciaria dominica limeña, consagrada a la penitencia, a la oración continua y al socorro compasivo de los enfermos e indígenas.',
    es_patronage: 'Patrona de América, de las Filipinas, de Perú y de la Policía Nacional',
    es_prayer: 'Santa Rosa de Lima, primera santa del Nuevo Mundo, embalsama con el perfume de tu caridad nuestros hogares. Amén.'
  },
  {
    feast_date: '08-26',
    id: 'marian-08-26-czestochowa',
    canonical_name: 'Nuestra Señora de Częstochowa',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Częstochowa (La Virgen Negra de Jasna Góra)',
    es_bio: 'Reina y protectora de Polonia, icono sagrado que ha custodiado la fe del pueblo polaco ante las invasiones y el totalitarismo.',
    es_patronage: 'Patrona principal de Polonia y fortaleza de los perseguidos por la fe',
    es_prayer: 'Virgen de Częstochowa, Madre y Reina de Jasna Góra, protege a las familias y defiende la fe católica. Amén.'
  },
  {
    feast_date: '08-27',
    id: 'saint-08-27-santa-monica',
    canonical_name: 'Santa Mónica',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Mónica, Madre de San Agustín',
    es_bio: 'Modelo excelso de madre cristiana que oró y lloró durante décadas hasta alcanzar la conversión de su hijo Agustín.',
    es_patronage: 'Patrona de las madres cristianas, de las viudas y de la conversión de los hijos',
    es_prayer: 'Santa Mónica, ruega por los hijos extraviados y concede a las madres perseverancia en la oración. Amén.'
  },
  {
    feast_date: '08-28',
    id: 'saint-08-28-san-agustin',
    canonical_name: 'San Agustín de Hipona',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Agustín de Hipona, Obispo y Doctor de la Gracia',
    es_bio: 'Uno de los cuatro grandes doctores de la Iglesia latina, autor de las Confesiones y La Ciudad de Dios.',
    es_patronage: 'Patrono de los teólogos, filósofos, impresores y de los buscadores de la Verdad',
    es_prayer: 'Nos hiciste, Señor, para Ti, y nuestro corazón está inquieto hasta que descanse en Ti. San Agustín, ruega por nosotros. Amén.'
  },
  {
    feast_date: '09-05',
    id: 'saint-09-05-teresa-de-calcuta',
    canonical_name: 'Santa Teresa de Calcuta',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Teresa de Calcuta (Madre Teresa)',
    es_bio: 'Fundadora de las Misioneras de la Caridad, apóstol de los más pobres entre los pobres y saciadora de la sed de Jesús en la cruz.',
    es_patronage: 'Patrona de los voluntarios, de los moribundos y de los misioneros de la caridad',
    es_prayer: 'Santa Teresa de Calcuta, enséñanos a saciar la sed de Jesús amando a los más débiles y necesitados. Amén.'
  },
  {
    feast_date: '09-08',
    id: 'marian-09-08-natividad-virgen',
    canonical_name: 'La Natividad de la Santísima Virgen María',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'La Natividad de la Virgen María (Caridad del Cobre / Valle)',
    es_bio: 'Nacimiento de la aurora de la Salvación. Celebración que conmemora también a la Virgen de la Caridad del Cobre (Cuba) y del Valle (Venezuela).',
    es_patronage: 'Patrona de Cuba (Caridad del Cobre) y del oriente venezolano (Virgen del Valle)',
    es_prayer: 'Tu nacimiento, oh Virgen Madre de Dios, anunció gozo a todo el mundo: de Ti nació el Sol de Justicia, Cristo nuestro Dios. Amén.'
  },
  {
    feast_date: '09-11',
    id: 'marian-09-11-coromoto',
    canonical_name: 'Nuestra Señora de Coromoto',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Coromoto, Patrona de Venezuela',
    es_bio: 'Se apareció en 1652 al Cacique Coromoto y a su mujer pidiéndoles: Vayan a donde están los blancos para que les echen el agua sobre la cabeza y puedan ir al cielo.',
    es_patronage: 'Patrona principal de Venezuela y de la evangelización de los pueblos indígenas',
    es_prayer: 'Bella Señora de Coromoto, renueva la fe en toda la extensión de nuestra patria y bendice a nuestras familias. Amén.'
  },
  {
    feast_date: '09-15',
    id: 'marian-09-15-dolores',
    canonical_name: 'Nuestra Señora de los Dolores',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de los Dolores (La Piedad / Mater Dolorosa)',
    es_bio: 'Memoria de la compasión íntima de la Virgen María al pie de la Cruz de Jesús, unida al sacrificio redentor de su Hijo.',
    es_patronage: 'Patrona de los afligidos, de las madres en duelo y consuelo en las pruebas',
    es_prayer: 'Virgen de los Dolores, que permaneciste de pie junto a la Cruz, acompáñanos en nuestras horas de sufrimiento. Amén.'
  },
  {
    feast_date: '09-23',
    id: 'saint-09-23-padre-pio',
    canonical_name: 'San Pío de Pietrelcina',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Pío de Pietrelcina (Padre Pío)',
    es_bio: 'Fraile capuchino estigmatizado, apóstol del confesonario, fundador de la Casa Alivio del Sufrimiento y de los Grupos de Oración.',
    es_patronage: 'Patrono de los confesores, de los enfermos y de los voluntarios de caridad',
    es_prayer: 'Padre Pío de Pietrelcina, tú que dijiste: Reza, ten fe y no te preocupes, enséñanos a confiar plenamente en Dios. Amén.'
  },
  {
    feast_date: '09-29',
    id: 'saint-09-29-arcangeles',
    canonical_name: 'Santos Arcángeles Miguel, Gabriel y Rafael',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santos Arcángeles Miguel, Gabriel y Rafael',
    es_bio: 'Príncipes celestiales que contemplan el rostro de Dios: Miguel el vencedor de Satanás, Gabriel el heraldo de la Encarnación y Rafael el médico de Dios.',
    es_patronage: 'Protectores contra el demonio, sanadores de enfermos y mensajeros celestiales',
    es_prayer: 'San Miguel Arcángel, defiéndenos en la batalla. Sé nuestro amparo contra la perversidad y acechanzas del demonio. Amén.'
  },
  {
    feast_date: '09-30',
    id: 'saint-09-30-san-jeronimo',
    canonical_name: 'San Jerónimo de Estridón',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Jerónimo, Presbítero y Doctor de la Iglesia',
    es_bio: 'Padre de la Iglesia y autor de la Vulgata, traducción latina canónica de la Sagrada Escritura desde los textos hebreos y griegos.',
    es_patronage: 'Patrono de los biblistas, traductores, arqueólogos y bibliotecarios',
    es_prayer: 'Ignorar las Escrituras es ignorar a Cristo. San Jerónimo, alcánzanos amor apasionado a la Palabra de Dios. Amén.'
  },
  {
    feast_date: '10-01',
    id: 'saint-10-01-teresita',
    canonical_name: 'Santa Teresita del Niño Jesús',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Teresita del Niño Jesús (Teresa de Lisieux)',
    es_bio: 'Carmelita descalza francesa, Doctora de la Iglesia y Patrona Universal de las Misiones por su caminito de infancia espiritual.',
    es_patronage: 'Patrona universal de las misiones, de los misioneros y floristas',
    es_prayer: 'Santa Teresita, derrama desde el cielo una lluvia de rosas de gracia y bendición sobre nuestras almas. Amén.'
  },
  {
    feast_date: '10-02',
    id: 'saint-10-02-angeles-custodios',
    canonical_name: 'Los Santos Ángeles Custodios',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'Los Santos Ángeles Custodios',
    es_bio: 'Compañeros celestiales enviados por la divina providencia a cada ser humano desde el seno materno para guardarlo, iluminarlo y guiarlo.',
    es_patronage: 'Protectores de cada alma, guardianes de los niños y viajeros',
    es_prayer: 'Ángel de mi guarda, dulce compañía, no me desampares ni de noche ni de día. Amén.'
  },
  {
    feast_date: '10-04',
    id: 'saint-10-04-francisco-de-asis',
    canonical_name: 'San Francisco de Asís',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Francisco de Asís (El Pobrecillo de Asís)',
    es_bio: 'Fundador de los franciscanos, abrazó a la Dama Pobreza, recibió los estigmas de Cristo en el monte Alvernia y cantó al Hermano Sol.',
    es_patronage: 'Patrono de Italia, de la paz, de la ecología y de los animales',
    es_prayer: 'Señor, haz de mí un instrumento de tu paz: donde haya odio, que yo ponga amor. San Francisco, ruega por nosotros. Amén.'
  },
  {
    feast_date: '10-05',
    id: 'saint-10-05-faustina-kowalska',
    canonical_name: 'Santa Faustina Kowalska',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Faustina Kowalska, Apóstol de la Divina Misericordia',
    es_bio: 'Religiosa polaca que recibió las revelaciones de Jesús de la Divina Misericordia y propagó la Coronilla: Jesús, en Ti confío.',
    es_patronage: 'Patrona de la Divina Misericordia y de las almas que buscan el perdón',
    es_prayer: 'Jesús, en Ti confío. Santa Faustina, intercede para que la misericordia de Dios cubra al mundo entero. Amén.'
  },
  {
    feast_date: '10-07',
    id: 'marian-10-07-rosario',
    canonical_name: 'Nuestra Señora del Rosario',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora del Rosario (Nuestra Señora de las Victorias)',
    es_bio: 'Celebración instituida por San Pío V tras la victoria de Lepanto en 1571 alcanzada mediante el rezo ferviente del Santo Rosario.',
    es_patronage: 'Patrona de los rosaristas, de las victorias cristianas y de la paz',
    es_prayer: 'Reina del Santísimo Rosario, que en cada Ave María contemplamos los misterios de tu Hijo, ruega por nosotros. Amén.'
  },
  {
    feast_date: '10-12',
    id: 'marian-10-12-pilar-aparecida',
    canonical_name: 'Nuestra Señora del Pilar y Nuestra Señora Aparecida',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora del Pilar (España) y Nuestra Señora Aparecida (Brasil)',
    es_bio: 'Día solemne que une la venida en carne mortal de la Virgen al Apóstol Santiago en Zaragoza (el Pilar) y el hallazgo en el río Paraíba de la Madre Morena de Brasil.',
    es_patronage: 'Patrona de la Hispanidad, de España, de Brasil y de la evangelización',
    es_prayer: 'Virgen del Pilar y Madre Aparecida, bendice a nuestros pueblos en la fe católica y protégenos bajo tu manto. Amén.'
  },
  {
    feast_date: '10-15',
    id: 'saint-10-15-teresa-de-jesus',
    canonical_name: 'Santa Teresa de Jesús',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Teresa de Jesús (Teresa de Ávila), Doctora de la Iglesia',
    es_bio: 'Mística excelsa, reformadora del Carmelo descalzo junto a San Juan de la Cruz y autora de Las Moradas y el Libro de la Vida.',
    es_patronage: 'Doctora de la Iglesia, patrona de los escritores católicos y maestros de oración',
    es_prayer: 'Nada te turbe, nada te espante, todo se pasa, Dios no se muda. La paciencia todo lo alcanza. Quien a Dios tiene nada le falta. Solo Dios basta. Amén.'
  },
  {
    feast_date: '10-22',
    id: 'saint-10-22-juan-pablo-ii',
    canonical_name: 'San Juan Pablo II',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Juan Pablo II, El Papa Magno',
    es_bio: 'Pastor supremo de la Iglesia durante 26 años. Con su lema Totus Tuus y su grito: ¡No tengáis miedo!, abrió las puertas a Cristo en todo el mundo.',
    es_patronage: 'Patrono de las familias, de la juventud y de las Jornadas Mundiales de la Juventud',
    es_prayer: 'San Juan Pablo II, desde la ventana del cielo derrama tu bendición sobre nuestras familias y danos valentía para seguir a Cristo. Amén.'
  },
  {
    feast_date: '10-26',
    id: 'saint-10-26-jose-gregorio-hernandez',
    canonical_name: 'Beato José Gregorio Hernández',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Beato José Gregorio Hernández (El Médico de los Pobres)',
    es_bio: 'Científico venezolano, médico de profunda piedad eucarística que dedicó su vida y ciencia a curar gratuitamente a los enfermos más desamparados.',
    es_patronage: 'Patrono de la medicina venezolana, de los enfermos y de la caridad en el servicio médico',
    es_prayer: 'Beato José Gregorio Hernández, médico de los pobres y servidor de Cristo, intercede por la salud de nuestros enfermos. Amén.'
  },
  {
    feast_date: '10-28',
    id: 'saint-10-28-simon-y-judas-tadeo',
    canonical_name: 'Santos Simón y Judas Tadeo, Apóstoles',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santos Simón y Judas Tadeo, Apóstoles de Cristo',
    es_bio: 'Apóstoles del Señor que sellaron su testimonio con el martirio en Persia. San Judas Tadeo es venerado en el mundo entero como abogado en las causas desesperadas.',
    es_patronage: 'San Judas Tadeo: Patrono de las causas difíciles y desesperadas, y de los casos imposibles',
    es_prayer: 'San Judas Tadeo, apóstol fiel y amigo de Jesús, acude en mi auxilio en esta tribulación y alcánzame la gracia que imploro. Amén.'
  },
  {
    feast_date: '10-29',
    id: 'saint-10-29-chiara-badano',
    canonical_name: 'Beata Chiara Badano',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'Beata Chiara Badano (Chiara Luce)',
    es_bio: 'Joven italiana del Movimiento de los Focolares que transformó un doloroso cáncer en ofrenda luminosa a Jesús diciendo: Por ti, Jesús; si tú lo quieres, lo quiero yo también.',
    es_patronage: 'Patrona de los jóvenes atletas, de los enfermos de cáncer y de la juventud cristiana',
    es_prayer: 'Beata Chiara Luce Badano, enséñanos a sonreír en la prueba y a decir con amor: ¡Si tú lo quieres, Jesús, lo quiero yo también! Amén.'
  },
  {
    feast_date: '11-01',
    id: 'saint-11-01-todos-los-santos',
    canonical_name: 'Solemnidad de Todos los Santos',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Solemnidad de Todos los Santos',
    es_bio: 'Celebración de la multitud incontable de los redimidos de toda tribu, lengua, pueblo y nación que contemplan cara a cara la gloria del Cordero.',
    es_patronage: 'Comunión de los Santos y vocación universal a la santidad',
    es_prayer: 'Santos todos de Dios, que gozáis de la corona eterna, interceded por la Iglesia peregrina en la tierra. Amén.'
  },
  {
    feast_date: '11-02',
    id: 'saint-11-02-fieles-difuntos',
    canonical_name: 'Conmemoración de Todos los Fieles Difuntos',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'Conmemoración de Todos los Fieles Difuntos',
    es_bio: 'Día sagrado de sufragio y oración por las almas de todos los bautizados que esperan en el Purgatorio la purificación para entrar en la luz eterna.',
    es_patronage: 'Patrona de las ánimas del Purgatorio y de la esperanza de la resurrección',
    es_prayer: 'Dales, Señor, el descanso eterno, y brille para ellos la luz perpetua. Que las almas de los fieles difuntos descansen en paz. Amén.'
  },
  {
    feast_date: '11-03',
    id: 'saint-11-03-martin-de-porres',
    canonical_name: 'San Martín de Porres',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Martín de Porres (Fray Escoba)',
    es_bio: 'Hermano lego dominico en Lima, modelo sublime de humildad y caridad que alimentó a los pobres, curó enfermos y unió en un solo plato a perro, gato y ratón.',
    es_patronage: 'Patrono de la justicia social, de los barberos, de los pobres y de la armonía racial',
    es_prayer: 'San Martín de Porres, hermano de los humildes y padre de los necesitados, enséñanos a servir a Cristo en el prójimo. Amén.'
  },
  {
    feast_date: '11-18',
    id: 'marian-11-18-chinita-maracaibo',
    canonical_name: 'Nuestra Señora del Rosario de Chiquinquirá de Maracaibo',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Chiquinquirá de Maracaibo (La Chinita)',
    es_bio: 'La tablita sagrada que flotó en el lago de Maracaibo en 1709 y resplandeció milagrosamente en casa de una humilde lavandera.',
    es_patronage: 'Patrona de los zulianos y consuelo de los hogares marabinos',
    es_prayer: 'Gloria a ti, Virgen de Chiquinquirá, que con tu resplandor bendices a tus hijos. Amén.'
  },
  {
    feast_date: '11-27',
    id: 'marian-11-27-medalla-milagrosa',
    canonical_name: 'Nuestra Señora de la Medalla Milagrosa',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de la Medalla Milagrosa',
    es_bio: 'Se apareció en 1830 a Santa Catalina Labouré en la Rue du Bac (París), entregándole el diseño de la medalla con rayos de gracias que brotan de sus manos.',
    es_patronage: 'Patrona de los enfermos, de las gracias de conversión y de los que llevan la Santa Medalla',
    es_prayer: '¡Oh María, sin pecado concebida, ruega por nosotros que recurrimos a Ti! Amén.'
  },
  {
    feast_date: '12-06',
    id: 'saint-12-06-san-nicolas',
    canonical_name: 'San Nicolás de Bari',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Nicolás de Bari (San Nicolás de Mira)',
    es_bio: 'Obispo en Asia Menor célebre por su generosidad secreta, rescate de doncellas pobres y defensa enérgica de la fe en el Concilio de Nicea.',
    es_patronage: 'Patrono de los niños, de los navegantes, de los cautivos y de los necesitados',
    es_prayer: 'San Nicolás de Bari, protector de los pequeños y amigo de los necesitados, infunde en el mundo la caridad cristiana. Amén.'
  },
  {
    feast_date: '12-08',
    id: 'marian-12-08-inmaculada',
    canonical_name: 'La Inmaculada Concepción de la Santísima Virgen María',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'La Inmaculada Concepción de la Santísima Virgen María (Solemnidad)',
    es_bio: 'Dogma proclamado por Pío IX en 1854: María fue preservada inmune de toda mancha de pecado original desde el primer instante de su concepción.',
    es_patronage: 'Patrona de España, de los Estados Unidos, de Corea, de Nicaragua y de la pureza cristiana',
    es_prayer: 'Toda hermosa eres, María, y en Ti no hay mancha original. Ruega por nosotros ante Dios. Amén.'
  },
  {
    feast_date: '12-09',
    id: 'saint-12-09-juan-diego',
    canonical_name: 'San Juan Diego Cuauhtlatoatzin',
    category: 'contemporaneo',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Juan Diego Cuauhtlatoatzin',
    es_bio: 'Indígena chichimeca vidente de la Virgen de Guadalupe en 1531, portador humilde de las rosas de Castilla en su tilma.',
    es_patronage: 'Patrono de los pueblos originarios de América y de los laicos humildes',
    es_prayer: 'San Juan Diego, mensajero de la Morenita del Tepeyac, alcánzanos tu docilidad y fe para escuchar la voz del cielo. Amén.'
  },
  {
    feast_date: '12-12',
    id: 'marian-12-12-guadalupe',
    canonical_name: 'Nuestra Señora de Guadalupe',
    category: 'mariana',
    image_url: '/images/marian_default.jpg',
    es_title: 'Nuestra Señora de Guadalupe (Emperatriz de América)',
    es_bio: 'Se apareció en el cerro del Tepeyac a San Juan Diego en 1531, sellando la fe católica en el continente americano: ¿No estoy yo aquí, que tengo el honor de ser tu Madre?',
    es_patronage: 'Reina de México, Emperatriz de América y Patrona de las Filipinas',
    es_prayer: 'Santa María de Guadalupe, Reina de México y Emperatriz de América, cúbrenos bajo tu manto maternal. Amén.'
  },
  {
    feast_date: '12-13',
    id: 'saint-12-13-santa-lucia',
    canonical_name: 'Santa Lucía de Siracusa',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'Santa Lucía, Virgen y Mártir',
    es_bio: 'Mártir siciliana del siglo IV bajo Diocleciano, cuyo nombre significa Luz y cuya intercesión es invocada para la salud de los ojos.',
    es_patronage: 'Patrona de la vista, de los oftalmólogos, de los ciegos y de Siracusa',
    es_prayer: 'Santa Lucía, que conservaste la luz de la fe hasta el martirio, custodia la luz de nuestros ojos y de nuestra fe. Amén.'
  },
  {
    feast_date: '12-14',
    id: 'saint-12-14-juan-de-la-cruz',
    canonical_name: 'San Juan de la Cruz',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Juan de la Cruz, Doctor Místico',
    es_bio: 'Reformador del Carmelo descalzo junto a Santa Teresa de Jesús, poeta divino y cumbre de la mística cristiana con la Noche Oscura del Alma.',
    es_patronage: 'Patrono de los poetas católicos, de los místicos y maestros de oración',
    es_prayer: 'En la noche dichosa, en secreto, que nadie me veía. San Juan de la Cruz, enséñanos a buscar solo a Dios. Amén.'
  },
  {
    feast_date: '12-25',
    id: 'saint-12-25-navidad-del-senor',
    canonical_name: 'La Natividad de Nuestro Señor Jesucristo',
    category: 'doctor',
    image_url: '/images/saint_default.jpg',
    es_title: 'La Natividad de Nuestro Señor Jesucristo (¡Feliz Navidad!)',
    es_bio: 'El Verbo se hizo carne y habitó entre nosotros. Dios se hace Niño en Belén de Judá para redimir a la humanidad entera.',
    es_patronage: 'Solemnidad del Salvador del mundo, paz en la tierra a los hombres que ama el Señor',
    es_prayer: 'Gloria a Dios en el cielo, y en la tierra paz a los hombres de buena voluntad. Niño Jesús, nace en nuestros corazones. Amén.'
  },
  {
    feast_date: '12-26',
    id: 'saint-12-26-esteban-protomartir',
    canonical_name: 'San Esteban, Protomártir',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Esteban, Protomártir de la Iglesia',
    es_bio: 'Primer mártir cristiano, diácono lleno de gracia y poder que perdonó a sus verdugos mientras era lapidado: Señor, no les tomes en cuenta este pecado.',
    es_patronage: 'Patrono de los diáconos, de los albañiles y de los perseguidos por perdonar',
    es_prayer: 'San Esteban protomártir, alcánzanos la gracia de perdonar de corazón a quienes nos ofenden. Amén.'
  },
  {
    feast_date: '12-27',
    id: 'saint-12-27-juan-evangelista',
    canonical_name: 'San Juan, Apóstol y Evangelista',
    category: 'apostol',
    image_url: '/images/saint_default.jpg',
    es_title: 'San Juan, Apóstol y Evangelista (El Discípulo Amado)',
    es_bio: 'El apóstol que recostó su cabeza en el pecho de Jesús en la Última Cena, estuvo al pie de la Cruz y recibió a María como Madre.',
    es_patronage: 'Patrono de los teólogos, de la pureza y de la amistad en Cristo',
    es_prayer: 'San Juan, apóstol del amor, enséñanos a amar a Jesús y a recibir a la Virgen María en nuestras casas. Amén.'
  },
  {
    feast_date: '12-28',
    id: 'saint-12-28-santos-inocentes',
    canonical_name: 'Los Santos Inocentes, Mártires',
    category: 'martir',
    image_url: '/images/saint_default.jpg',
    es_title: 'Los Santos Inocentes, Mártires',
    es_bio: 'Los niños de Belén asesinados por Herodes que dieron testimonio de Cristo no hablando, sino muriendo en su lugar.',
    es_patronage: 'Patronos de los niños no nacidos, de la infancia desamparada y de la inocencia',
    es_prayer: 'Santos Inocentes mártires, defended el derecho a la vida de los niños concebidos y proteged a la infancia del mundo. Amén.'
  }
];

console.log(`Defined ${ADDITIONAL_DEVOTIONS.length} high-theology co-patron & Marian devotions.`);

// 3. Fusionar Martirologio (366) + Devociones Adicionales
const MASTER_LIST = [];
const seenKeys = new Set();

// Primero las devociones adicionales prioritarias
for (const dev of ADDITIONAL_DEVOTIONS) {
  const key = `${dev.feast_date}__${dev.canonical_name}`;
  if (!seenKeys.has(key)) {
    MASTER_LIST.push({
      id: dev.id,
      feast_date: dev.feast_date,
      canonical_name: dev.canonical_name,
      category: dev.category,
      image_url: dev.image_url,
      es_title: dev.es_title,
      es_bio: dev.es_bio,
      es_patronage: dev.es_patronage,
      es_prayer: dev.es_prayer,
      titles: { es: dev.es_title }
    });
    seenKeys.add(key);
  }
}

// Luego todas las 366 entradas del Martirologio Romano (asegurando 366/366 días)
for (const entry of baseMartyrology) {
  const key = `${entry.feast_date}__${entry.canonical_name}`;
  if (!seenKeys.has(key)) {
    MASTER_LIST.push({
      id: entry.id,
      feast_date: entry.feast_date,
      canonical_name: entry.canonical_name,
      category: entry.category,
      image_url: entry.category === 'mariana' ? '/images/marian_default.jpg' : '/images/saint_default.jpg',
      titles: entry.titles || { es: entry.canonical_name }
    });
    seenKeys.add(key);
  }
}

console.log(`Total Master List entries: ${MASTER_LIST.length}`);

// 4. Verificación de Fechas Cubiertas
const dateSet = new Set(MASTER_LIST.map(d => d.feast_date));
console.log(`Unique dates covered: ${dateSet.size} / 366`);

// Exportar script de generación
fs.writeFileSync('scripts/masterDevotionsData.json', JSON.stringify(MASTER_LIST, null, 2));
console.log('Saved scripts/masterDevotionsData.json');
