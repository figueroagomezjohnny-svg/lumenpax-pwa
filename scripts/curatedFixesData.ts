import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// Leer variables de entorno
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

export interface CuratedSaintData {
  canonical_name: string;
  feast_date: string;
  category: string;
  title_es: string;
  title_en: string;
  bio_es: string;
  bio_en: string;
  patronage_es: string;
  patronage_en: string;
}

// Catálogo de corrección de los 76 santos identificados
export const CURATED_FIXES: Record<string, CuratedSaintData> = {
  "Iosaphat Kuncewicz": {
    canonical_name: "Iosaphat Kuncewicz",
    feast_date: "11-12",
    category: "martir",
    title_es: "San Josafat Kuncewicz, Obispo y Mártir",
    title_en: "Saint Josaphat Kuncewicz, Bishop and Martyr",
    bio_es:
      "Obispo greco-católico de Pólotsk y mártir de la unidad cristiana en el siglo XVII. Dedicó su vida a restablecer la comunión con la Santa Sede de Roma y entregó su vida con caridad heroica por la reconciliación y la paz de la Iglesia.",
    bio_en:
      "Greek Catholic Archbishop of Polotsk and 17th-century martyr for Christian unity. He labored tirelessly to restore communion with the Holy See in Rome, offering his life in heroic charity for the peace and reconciliation of the Church.",
    patronage_es:
      "Patrono de la unidad de los cristianos y de los católicos de rito bizantino.",
    patronage_en:
      "Patron of Christian unity and of Eastern Catholic faithful.",
  },
  "San Juan Enrique Newman": {
    canonical_name: "San Juan Enrique Newman",
    feast_date: "10-09",
    category: "doctor",
    title_es: "San Juan Enrique Newman, Cardenal y Doctor de la Iglesia",
    title_en: "Saint John Henry Newman, Cardinal and Doctor of the Church",
    bio_es:
      "Cardenal y teólogo inglés del siglo XIX. Su sincera búsqueda de la verdad lo guió de la comunión anglicana a la plenitud de la fe en la Iglesia Católica, iluminando la doctrina sobre el desarrollo cristiano y la primacía de la conciencia.",
    bio_en:
      "19th-century English cardinal and theologian. His sincere search for truth guided him from the Anglican tradition into full communion with the Catholic Church, illuminating doctrine and the sacred primacy of conscience.",
    patronage_es:
      "Patrono de los conversos a la fe católica y de los centros universitarios.",
    patronage_en: "Patron of converts to Catholicism and university centers.",
  },
  "Sanctus Ioannes Maria Vianney": {
    canonical_name: "Sanctus Ioannes Maria Vianney",
    feast_date: "07-06",
    category: "contemporaneo",
    title_es: "San Juan María Vianney (Santo Cura de Ars)",
    title_en: "Saint John Vianney (The Curé of Ars)",
    bio_es:
      "Párroco ejemplar de la aldea de Ars en Francia. Con inmensa humildad, profunda penitencia y jornadas interminables en el confesionario, reconcilió a miles de almas con la infinita misericordia del Corazón de Jesús.",
    bio_en:
      "Exemplary parish priest of the village of Ars in France. Through profound humility, steadfast penance, and tireless hours in the confessional, he reconciled countless souls with the merciful Heart of Jesus.",
    patronage_es:
      "Patrono universal de los párrocos y de los sacerdotes católicos.",
    patronage_en: "Universal patron of parish priests and Catholic clergy.",
  },
  "Claudius de la Colombiere": {
    canonical_name: "Claudius de la Colombiere",
    feast_date: "02-15",
    category: "contemporaneo",
    title_es: "San Claudio de la Colombière, Sacerdote",
    title_en: "Saint Claude de la Colombière, Priest",
    bio_es:
      "Sacerdote jesuita y director espiritual de Santa Margarita María de Alacoque. Consagró su vida a extender la devoción al Sagrado Corazón de Jesús, propagando con fidelidad su amor misericordioso.",
    bio_en:
      "Jesuit priest and spiritual director of Saint Margaret Mary Alacoque. He devoted his life to promoting devotion to the Sacred Heart of Jesus, spreading Christ's merciful love with unwavering fidelity.",
    patronage_es:
      "Apóstol y patrono de la devoción al Sagrado Corazón de Jesús.",
    patronage_en:
      "Apostle and patron of devotion to the Sacred Heart of Jesus.",
  },
  "Sanctus Thomas Morus": {
    canonical_name: "Sanctus Thomas Morus",
    feast_date: "06-23",
    category: "martir",
    title_es: "Santo Tomás Moro, Mártir",
    title_en: "Saint Thomas More, Martyr",
    bio_es:
      "Canciller de Inglaterra, humanista cristiano y padre de familia ejemplar. Prefirió entregar su cabeza en el cadalso antes que traicionar la supremacía del Papa y la sagrada voz de su conciencia cristiana.",
    bio_en:
      "Lord Chancellor of England, Christian humanist, and exemplary family man. He chose martyrdom on the scaffold rather than compromise the supremacy of the Pope and the sacred voice of conscience.",
    patronage_es:
      "Patrono de los gobernantes, juristas y políticos católicos.",
    patronage_en:
      "Patron of statesmen, lawyers, and Catholic political leaders.",
  },
  "San Zacarías Profeta": {
    canonical_name: "San Zacarías Profeta",
    feast_date: "09-06",
    category: "contemporaneo",
    title_es: "San Zacarías, Profeta",
    title_en: "Saint Zechariah, Prophet",
    bio_es:
      "Sacerdote del Antiguo Testamento y padre de San Juan Bautista. En el Templo recibió el anuncio del ángel Gabriel y proclamó con júbilo profético el himno del Benedictus al nacer el Precursor del Mesías.",
    bio_en:
      "Old Testament priest and father of Saint John the Baptist. In the Temple he received the angel Gabriel's promise and proclaimed the joyful Benedictus hymn upon the birth of the Messiah's Precursor.",
    patronage_es:
      "Patrono de los sacerdotes orantes y de los padres piadosos.",
    patronage_en: "Patron of praying priests and pious fathers.",
  },
  "San Fiacro de Meaux": {
    canonical_name: "San Fiacro de Meaux",
    feast_date: "08-30",
    category: "contemporaneo",
    title_es: "San Fiacro de Meaux, Ermitaño",
    title_en: "Saint Fiacre of Meaux, Hermit",
    bio_es:
      "Monje irlandés del siglo VII que estableció un hospicio y huerto medicinal en Francia. Dedicó su vida a la contemplación silenciosa, curando a enfermos y alimentando a los necesitados con los frutos de la tierra.",
    bio_en:
      "7th-century Irish monk who established a hospice and medicinal garden in France. He dedicated his life to prayer, healing the sick and nourishing the poor with the bounty of the earth.",
    patronage_es:
      "Patrono de los hortelanos, jardineros y de quienes padecen afecciones corporales.",
    patronage_en: "Patron of gardeners, herbalists, and sufferers of bodily ailments.",
  },
  "San Pedro Crisólogo": {
    canonical_name: "San Pedro Crisólogo",
    feast_date: "07-30",
    category: "doctor",
    title_es: "San Pedro Crisólogo, Obispo y Doctor de la Iglesia",
    title_en: "Saint Peter Chrysologus, Bishop and Doctor of the Church",
    bio_es:
      "Arzobispo de Rávena en el siglo V, llamado Crisólogo por la sublime elocuencia dorada de su predicación. Defendió con celo la encarnación divina de Cristo y exhortó al pueblo cristiano a la comunión viva con Dios.",
    bio_en:
      "5th-century Archbishop of Ravenna, titled Chrysologus for the golden eloquence of his homilies. He vigorously defended Christ's Incarnation and guided believers toward living communion with God.",
    patronage_es: "Patrono de los predicadores y oradores sagrados.",
    patronage_en: "Patron of preachers and sacred orators.",
  },
  "Sanctus Dionysius Parisiensis": {
    canonical_name: "Sanctus Dionysius Parisiensis",
    feast_date: "06-10",
    category: "martir",
    title_es: "San Dionisio de París, Obispo y Mártir",
    title_en: "Saint Denis of Paris, Bishop and Martyr",
    bio_es:
      "Primer obispo de París y protomártir de Francia en el siglo III. Anunció con celo ardiente el Evangelio en las Galias y selló su fidelidad a Cristo con su sangre en la colina de Montmartre.",
    bio_en:
      "First Bishop of Paris and protomartyr of France in the 3rd century. He zealously proclaimed the Gospel across Gaul and sealed his witness for Christ on the hill of Montmartre.",
    patronage_es:
      "Patrono de París, de Francia y protector contra los dolores de cabeza.",
    patronage_en: "Patron of Paris, France, and protector against headaches.",
  },
  "Gabriel a Virgine Perdolente": {
    canonical_name: "Gabriel a Virgine Perdolente",
    feast_date: "02-27",
    category: "contemporaneo",
    title_es: "San Gabriel de la Dolorosa",
    title_en: "Saint Gabriel of Our Lady of Sorrows",
    bio_es:
      "Joven religioso pasionista italiano. En su breve existencia terrenal alcanzó una sublime santidad a través de su tierna devoción a los dolores de la Santísima Virgen María y su amor a la Pasión del Señor.",
    bio_en:
      "Young Italian Passionist religious. In his brief life, he attained radiant holiness through tender devotion to the Sorrowful Mother and contemplation of Christ's Passion.",
    patronage_es:
      "Patrono de la juventud católica, de los estudiantes y de los novicios.",
    patronage_en: "Patron of Catholic youth, students, and novices.",
  },
  "Matthias Apostolus": {
    canonical_name: "Matthias Apostolus",
    feast_date: "02-24",
    category: "apostol",
    title_es: "San Matías, Apóstol",
    title_en: "Saint Matthias, Apostle",
    bio_es:
      "Apóstol elegido por la primera comunidad de Jerusalén para completar el colegio de los Doce tras la defección de Judas. Fue testigo presencial de la Resurrección de Jesucristo y misionero fiel hasta el martirio.",
    bio_en:
      "Apostle chosen by the early Church in Jerusalem to complete the Twelve after Judas. An eyewitness to the Resurrection, he carried the Gospel to distant lands and crowned his mission with martyrdom.",
    patronage_es:
      "Patrono de los misioneros, alcohólicos en recuperación y sastres.",
    patronage_en: "Patron of missionaries, recovering alcoholics, and tailors.",
  },
  "Martina Romana": {
    canonical_name: "Martina Romana",
    feast_date: "01-30",
    category: "martir",
    title_es: "Santa Martina de Roma, Virgen y Mártir",
    title_en: "Saint Martina of Rome, Virgin and Martyr",
    bio_es:
      "Virgen noble y mártir romana del siglo III. Consagró su pureza a Cristo y distribuyó sus cuantiosos bienes entre los desamparados, sufriendo valerosamente el martirio por negarse a adorar a los ídolos paganos.",
    bio_en:
      "Noble Roman virgin and 3rd-century martyr. Having consecrated her maidenhood to Christ, she distributed her wealth to the destitute and courageously faced martyrdom rather than worship idols.",
    patronage_es:
      "Patrona secundaria de Roma y protectora de las madres solteras y lactantes.",
    patronage_en: "Co-patroness of Rome and protector of single mothers and nursing women.",
  },
  "Hilarius Pictaviensis": {
    canonical_name: "Hilarius Pictaviensis",
    feast_date: "01-13",
    category: "doctor",
    title_es: "San Hilario de Poitiers, Obispo y Doctor de la Iglesia",
    title_en: "Saint Hilary of Poitiers, Bishop and Doctor of the Church",
    bio_es:
      "Obispo de Poitiers en el siglo IV y martillo del arrianismo en Occidente. Con su profunda doctrina sobre la Trinidad y su testimonio inquebrantable, defendió con firmeza la plena divinidad de Jesucristo.",
    bio_en:
      "4th-century Bishop of Poitiers and champion of orthodoxy in the West. With masterly treatises on the Trinity, he steadfastly defended the full divinity of Jesus Christ against the Arian heresy.",
    patronage_es:
      "Patrono de los teólogos, juristas y protector contra las mordeduras de serpientes.",
    patronage_en: "Patron of theologians, lawyers, and protector against snakebites.",
  },
  "Andreas Bessette": {
    canonical_name: "Andreas Bessette",
    feast_date: "01-06",
    category: "contemporaneo",
    title_es: "San Andrés Bessette (Hermano Andrés)",
    title_en: "Saint André Bessette (Brother André)",
    bio_es:
      "Humilde hermano lego de la Congregación de Santa Cruz en Montreal. Con sencillez como portero, acogió a incontables enfermos y afligidos, alcanzando para ellos milagros de sanación por intercesión de San José.",
    bio_en:
      "Humble Holy Cross lay brother in Montreal. As doorkeeper, he welcomed thousands of suffering souls, obtaining countless miraculous healings through the intercession of Saint Joseph.",
    patronage_es:
      "Patrono de los enfermos, cuidadores y del Oratorio de San José de Montreal.",
    patronage_en: "Patron of caregivers, the sick, and Saint Joseph's Oratory in Montreal.",
  },
  "Severinus de Norico": {
    canonical_name: "Severinus de Norico",
    feast_date: "01-08",
    category: "contemporaneo",
    title_es: "San Severino de Nórico, Monje y Evangelizador",
    title_en: "Saint Severinus of Noricum, Monk and Apostle",
    bio_es:
      "Monje y evangelizador del siglo V en las riberas del Danubio. Con caridad heroica protegió a las poblaciones indefensas durante las invasiones bárbaras, fundando monasterios y socorriendo a los prisioneros.",
    bio_en:
      "5th-century apostle along the Danube in Noricum. With heroic charity he sheltered defenseless communities amidst barbarian invasions, founding monasteries and ransoming captive souls.",
    patronage_es:
      "Patrono de Austria, de Baviera y protector de los refugiados y cautivos.",
    patronage_en: "Patron of Austria, Bavaria, and protector of refugees and captives.",
  },
  "Paulinus Aquileiensis": {
    canonical_name: "Paulinus Aquileiensis",
    feast_date: "01-11",
    category: "doctor",
    title_es: "San Paulino de Aquilea, Patriarca",
    title_en: "Saint Paulinus of Aquileia, Patriarch",
    bio_es:
      "Patriarca de Aquilea en la época carolingia. Destacó como teólogo eminente, poeta sagrado y consejero sabio, defendiendo la ortodoxia católica contra el adopcionismo y evangelizando a los pueblos eslavos.",
    bio_en:
      "Carolingian-era Patriarch of Aquileia, distinguished theologian, and sacred poet. He championed Trinitarian orthodoxy against Adoptionism and fostered the evangelization of Slavic peoples.",
    patronage_es:
      "Patrono de los educadores, liturgistas y poetas sacros.",
    patronage_en: "Patron of educators, liturgists, and sacred poets.",
  },
  "Ioannes Baptista de La Salle": {
    canonical_name: "Ioannes Baptista de La Salle",
    feast_date: "04-07",
    category: "contemporaneo",
    title_es: "San Juan Bautista de La Salle, Sacerdote",
    title_en: "Saint John Baptist de La Salle, Priest",
    bio_es:
      "Sacerdote francés y fundador del Instituto de los Hermanos de las Escuelas Cristianas. Revolucionó la pedagogía moderna consagrando su vida a la educación humana y cristiana de los niños y jóvenes más humildes.",
    bio_en:
      "French priest and founder of the De La Salle Christian Brothers. He transformed education by dedicating his life to the human and Christian formation of poor and working-class children.",
    patronage_es:
      "Patrono universal de todos los educadores y maestros cristianos.",
    patronage_en: "Universal patron of teachers and Christian educators.",
  },
  "Eulogius Cordubensis": {
    canonical_name: "Eulogius Cordubensis",
    feast_date: "03-11",
    category: "martir",
    title_es: "San Eulogio de Córdoba, Sacerdote y Mártir",
    title_en: "Saint Eulogius of Córdoba, Priest and Martyr",
    bio_es:
      "Presbítero mozárabe del siglo IX en Córdoba. Conmovido por el celo de la fe, alentó a los cristianos perseguidos bajo el dominio musulmán y rubricó su amor incondicional a Cristo entregando su vida en el martirio.",
    bio_en:
      "9th-century Mozarabic priest in Córdoba. With pastoral courage he sustained Christians facing persecution and sealed his devotion to Christ by joyfully receiving the martyr's crown.",
    patronage_es:
      "Patrono de los escritores mozárabes y de la diócesis de Córdoba.",
    patronage_en: "Patron of Mozarabic writers and the Diocese of Córdoba.",
  },
  "Secundus Astensis": {
    canonical_name: "Secundus Astensis",
    feast_date: "03-29",
    category: "martir",
    title_es: "San Segundo de Asti, Mártir",
    title_en: "Saint Secundus of Asti, Martyr",
    bio_es:
      "Oficial romano del siglo II convertido a la fe cristiana tras presenciar la serenidad de los mártires. Fue decapitado en Asti por confesar intrépidamente a Jesucristo como único Señor y Salvador.",
    bio_en:
      "2nd-century Roman officer converted to Christ after witnessing the holy serenity of martyrs. He was beheaded in Asti for boldly proclaiming Jesus Christ as Lord and Savior.",
    patronage_es: "Patrono principal de la ciudad y diócesis de Asti en Italia.",
    patronage_en: "Principal patron of the city and Diocese of Asti, Italy.",
  },
  "Ioannes XXIII, Papa": {
    canonical_name: "Ioannes XXIII, Papa",
    feast_date: "10-11",
    category: "contemporaneo",
    title_es: "San Juan XXIII, Papa",
    title_en: "Saint John XXIII, Pope",
    bio_es:
      "Conocido con cariño como el Papa Bueno, guió a la Iglesia con bondad pastoral e inspiró al mundo convocando el Concilio Vaticano II. Su vida irradió la paz de Cristo y el diálogo evangélico con toda la humanidad.",
    bio_en:
      "Affectionately remembered as the Good Pope, he led the Church with fatherly gentleness and convened the Second Vatican Council, radiating the peace of Christ and open Gospel dialogue with all humanity.",
    patronage_es:
      "Patrono de los concilios pontificios y de la paz universal entre los pueblos.",
    patronage_en: "Patron of papal councils and universal world peace.",
  },
  "Magdalena Gabriela Canossa": {
    canonical_name: "Magdalena Gabriela Canossa",
    feast_date: "04-10",
    category: "contemporaneo",
    title_es: "Santa Magdalena de Canossa, Virgen",
    title_en: "Saint Magdalene of Canossa, Virgin",
    bio_es:
      "Religiosa italiana de noble cuna que renunció a las riquezas de su linaje para entregarse a los desamparados. Fundó las Hijas de la Caridad Canossianas para la educación de los huérfanos y el consuelo de los enfermos.",
    bio_en:
      "Italian noblewoman who renounced her aristocratic heritage to serve the marginalized. She founded the Canossian Daughters of Charity to educate impoverished children and comfort the suffering.",
    patronage_es:
      "Patrona de las escuelas de caridad y de los educadores canossianos.",
    patronage_en: "Patroness of charity schools and Canossian educators.",
  },
  "Rodrigo Cordubensis": {
    canonical_name: "Rodrigo Cordubensis",
    feast_date: "03-13",
    category: "martir",
    title_es: "San Rodrigo de Córdoba, Mártir",
    title_en: "Saint Roderick of Córdoba, Martyr",
    bio_es:
      "Presbítero de Cabra y mártir mozárabe del siglo IX. Pese a las acusaciones familiares y las presiones islámicas, permaneció inquebrantable en su fe en Jesucristo hasta ser decapitado junto al mártir Salomón.",
    bio_en:
      "9th-century Mozarabic priest in Córdoba. Despite false accusations and severe pressure, he remained steadfast in his Christian faith until his martyrdom alongside Saint Solomon.",
    patronage_es:
      "Patrono de la ciudad de Cabra y protector de quienes sufren hostilidad familiar por su fe.",
    patronage_en: "Patron of Cabra and protector against family hostility over religious faith.",
  },
  "Rosa Viterbiensis": {
    canonical_name: "Rosa Viterbiensis",
    feast_date: "03-06",
    category: "contemporaneo",
    title_es: "Santa Rosa de Viterbo, Virgen",
    title_en: "Saint Rose of Viterbo, Virgin",
    bio_es:
      "Joven terciaria franciscana del siglo XIII que con ardiente celo profético y crucifijo en mano predicó la penitencia y la lealtad al Romano Pontífice en las calles de Viterbo, consolando a los pobres con su ternura.",
    bio_en:
      "13th-century Franciscan tertiary who with prophetic zeal and crucifix in hand preached conversion and loyalty to the Pope in Viterbo, comforting the poor with tender charity.",
    patronage_es:
      "Patrona de la Juventud Franciscana y de la ciudad de Viterbo.",
    patronage_en: "Patroness of Franciscan youth and the city of Viterbo.",
  },
  "San Francisco de Borja": {
    canonical_name: "San Francisco de Borja",
    feast_date: "10-03",
    category: "contemporaneo",
    title_es: "San Francisco de Borja, Sacerdote",
    title_en: "Saint Francis Borgia, Priest",
    bio_es:
      "Noble español, duque de Gandía y virrey de Cataluña. Tras contemplar la caducidad terrenal ante el féretro de la emperatriz Isabel, ingresó en la Compañía de Jesús, llegando a ser su tercer Prepósito General con admirable humildad.",
    bio_en:
      "Spanish nobleman, Duke of Gandia, and Viceroy of Catalonia. Moved by the fleeting nature of worldly glory, he entered the Society of Jesus and served as its third Superior General with exemplary humility.",
    patronage_es:
      "Patrono de la nobleza cristiana, protector contra los terremotos y patrono de Gandía.",
    patronage_en: "Patron of Christian nobility, protector against earthquakes, and patron of Gandia.",
  },
  "San Juan de Capistrano": {
    canonical_name: "San Juan de Capistrano",
    feast_date: "10-23",
    category: "contemporaneo",
    title_es: "San Juan de Capistrano, Sacerdote",
    title_en: "Saint John of Capistrano, Priest",
    bio_es:
      "Fraile franciscano y jurista italiano del siglo XV. Con su predicación fervorosa renovó la fe en Europa y alentó con valor heroico a los defensores de Belgrado frente al avance invasor, alzando la bandera de la Santa Cruz.",
    bio_en:
      "15th-century Italian Franciscan friar and legal scholar. Through fervent preaching he brought spiritual renewal across Europe and inspired the defense of Belgrade under the banner of the Holy Cross.",
    patronage_es:
      "Patrono de los capellanes militares y de los juristas.",
    patronage_en: "Patron of military chaplains and jurists.",
  },
  "David Menevensis": {
    canonical_name: "David Menevensis",
    feast_date: "03-01",
    category: "contemporaneo",
    title_es: "San David de Gales, Obispo",
    title_en: "Saint David of Wales, Bishop",
    bio_es:
      "Obispo y monje del siglo VI, apóstol de Gales. Fundó numerosos monasterios bajo una rigurosa regla de oración y trabajo manual, exhortando a sus hermanos a ser alegres y fieles en las cosas pequeñas de la fe.",
    bio_en:
      "6th-century monk, bishop, and patron apostle of Wales. He founded monasteries dedicated to continuous prayer and labor, encouraging the faithful to 'be joyful and keep the faith in small things.'",
    patronage_es: "Patrono principal de Gales y de los poetas galeses.",
    patronage_en: "Principal patron of Wales and Welsh poets.",
  },
  "Innocentius I, Papa": {
    canonical_name: "Innocentius I, Papa",
    feast_date: "03-12",
    category: "contemporaneo",
    title_es: "San Inocencio I, Papa",
    title_en: "Saint Innocent I, Pope",
    bio_es:
      "Pontífice romano del siglo V que custodió a la Iglesia durante el trágico saqueo de Roma por los visigodos. Defendió con firmeza la primacía de la Sede Apostólica y respaldó a San Agustín frente al pelagianismo.",
    bio_en:
      "5th-century Pope who shepherded the Church through the sack of Rome. He vigorously upheld the primacy of the Apostolic See and supported Saint Augustine against Pelagianism.",
    patronage_es:
      "Protector en tiempos de tribulación pública y defensor de la fe ortodoxa.",
    patronage_en: "Protector in times of siege and champion of orthodox faith.",
  },
  "Commemoratio Omnium Fidelium Defunctorum": {
    canonical_name: "Commemoratio Omnium Fidelium Defunctorum",
    feast_date: "11-02",
    category: "contemporaneo",
    title_es: "Conmemoración de Todos los Fieles Difuntos",
    title_en: "The Commemoration of All the Faithful Departed (All Souls' Day)",
    bio_es:
      "Jornada solemne en que la Santa Madre Iglesia eleva fervientes oraciones y sacrificios litúrgicos por las almas del Purgatorio. Mediante la Comunión de los Santos suplicamos a Cristo que les conceda la luz y el descanso eterno.",
    bio_en:
      "Solemn liturgical commemoration wherein Holy Mother Church offers prayers and the Holy Sacrifice of the Mass for the holy souls in Purgatory, pleading that perpetual light may shine upon them.",
    patronage_es: "Sufragio universal por las benditas almas del Purgatorio.",
    patronage_en: "Universal intercession for the holy souls in Purgatory.",
  },
  "Martinus de Braga": {
    canonical_name: "Martinus de Braga",
    feast_date: "03-20",
    category: "doctor",
    title_es: "San Martín de Braga (Dumio), Obispo",
    title_en: "Saint Martin of Braga, Bishop",
    bio_es:
      "Obispo de Braga y Dumio en el siglo VI. Llamado el apóstol de los suevos, promovió la conversión de su reino a la fe católica, reformó la liturgia hispana y enriqueció la vida eclesial con sus sabios tratados morales.",
    bio_en:
      "6th-century Bishop of Braga and Dumio, revered as Apostle of the Suebi. He converted their kingdom to the Catholic faith, renewed Hispanic liturgy, and composed treatises on moral theology.",
    patronage_es:
      "Patrono de la archidiócesis de Braga y de la cultura cristiana en Portugal.",
    patronage_en: "Patron of the Archdiocese of Braga and Christian heritage in Portugal.",
  },
  "Sanctus Beda Venerabilis": {
    canonical_name: "Sanctus Beda Venerabilis",
    feast_date: "06-22",
    category: "doctor",
    title_es: "San Beda el Venerable, Sacerdote y Doctor de la Iglesia",
    title_en: "Saint Bede the Venerable, Priest and Doctor of the Church",
    bio_es:
      "Monje benedictino anglosajón del siglo VIII en el monasterio de Jarrow. Padre de la historia inglesa y eminente comentarista de la Sagrada Escritura, dedicó su existencia a aprender, enseñar y orar en paz monástica.",
    bio_en:
      "8th-century Anglo-Saxon Benedictine monk of Jarrow. Recognized as the Father of English History and Doctor of the Church, he spent his life praying, studying, and illuminating Sacred Scripture.",
    patronage_es:
      "Patrono de los historiadores de la Iglesia, escritores y eruditos católicos.",
    patronage_en: "Patron of Church historians, scholars, and writers.",
  },
  "Sanctus Columba": {
    canonical_name: "Sanctus Columba",
    feast_date: "06-17",
    category: "contemporaneo",
    title_es: "San Columba de Iona (Colum Cille), Abad",
    title_en: "Saint Columba of Iona, Abbot",
    bio_es:
      "Monje misionero irlandés del siglo VI que fundó la célebre abadía de Iona en Escocia. Desde allí irradió el Evangelio a los pictos y escotos, convirtiéndose en pilar de la civilización y la fe celta.",
    bio_en:
      "6th-century Irish missionary monk who founded the great abbey of Iona in Scotland. From this spiritual beacon he brought the Light of Christ to the Picts and Scots, founding monastic life across Scotland.",
    patronage_es:
      "Patrono de Escocia, de Irlanda y protector contra las inundaciones.",
    patronage_en: "Patron of Scotland, Ireland, and protector against floods.",
  },
  "Sanctus Stephanus Hungariae": {
    canonical_name: "Sanctus Stephanus Hungariae",
    feast_date: "07-12",
    category: "contemporaneo",
    title_es: "San Esteban I de Hungría, Rey",
    title_en: "Saint Stephen of Hungary, King",
    bio_es:
      "Primer rey de Hungría y apóstol de su nación en el siglo XI. Consagró su corona y su pueblo a la Santísima Virgen María, instaurando la jerarquía eclesial y gobernando con sabia justicia y caridad hacia los pobres.",
    bio_en:
      "First King of Hungary and founding Christian monarch of his realm. He consecrated his crown to the Virgin Mary, established dioceses, and governed with Gospel wisdom and boundless mercy toward the poor.",
    patronage_es:
      "Patrono principal de Hungría, de los reyes y de los gobernantes católicos.",
    patronage_en: "Patron of Hungary, kings, and Christian rulers.",
  },
  "Sancta Christiana": {
    canonical_name: "Sancta Christiana",
    feast_date: "05-18",
    category: "contemporaneo",
    title_es: "Santa Cristiana (Nino) de Georgia",
    title_en: "Saint Nino (Christiana) of Georgia",
    bio_es:
      "Joven cautiva cristiana del siglo IV que con su piedad profunda, curaciones milagrosas y la santa cruz de sarmientos convirtió al rey Mirian III y a la nación georgiana al Evangelio de Cristo.",
    bio_en:
      "4th-century Christian woman whose holiness, miraculous healings, and grapevine cross brought the Gospel to Georgia, winning King Mirian III and his people for Christ.",
    patronage_es:
      "Patrona e iluminadora de Georgia y de las vocaciones misioneras femeninas.",
    patronage_en: "Patroness and enlightener of Georgia and female missionary vocations.",
  },
  "Santa Brígida de Suecia": {
    canonical_name: "Santa Brígida de Suecia",
    feast_date: "07-23",
    category: "contemporaneo",
    title_es: "Santa Brígida de Suecia, Religiosa y Copatrona de Europa",
    title_en: "Saint Bridget of Sweden, Religious and Co-Patroness of Europe",
    bio_es:
      "Madre de familia virtuosa y mística fundadora de la Orden del Santísimo Salvador. Guiada por conmovedoras revelaciones de la Pasión de Cristo, peregrinó a Roma e intercedió por la paz y el regreso del Papa a la Urbe.",
    bio_en:
      "Mother of eight and founding mystic of the Bridgettine Order. Guided by profound visions of Christ's Passion, she journeyed to Rome, interceding for Church renewal and peace throughout Europe.",
    patronage_es:
      "Copatrona de Europa, patrona de Suecia y de las viudas cristianas.",
    patronage_en: "Co-patroness of Europe, patroness of Sweden, and of widows.",
  },
  "San Elías Profeta": {
    canonical_name: "San Elías Profeta",
    feast_date: "07-20",
    category: "contemporaneo",
    title_es: "San Elías, Profeta",
    title_en: "Saint Elijah, Prophet",
    bio_es:
      "Gran profeta del Antiguo Testamento que defendió el culto al único Dios vivo en el monte Carmelo frente a los ídolos de Baal. Con espíritu de fuego y oración contemplativa es padre espiritual de la Orden del Carmen.",
    bio_en:
      "Preeminent Old Testament prophet who championed the worship of the one true God on Mount Carmel. With fiery zeal and contemplative vigilance, he remains the spiritual father of the Carmelite Order.",
    patronage_es:
      "Patrono del Carmelo y protector en tiempos de sequía y tormentas.",
    patronage_en: "Patron of the Carmelite Order and protector during drought and storms.",
  },
  "El Dulce Nombre de María": {
    canonical_name: "El Dulce Nombre de María",
    feast_date: "09-12",
    category: "mariana",
    title_es: "El Dulce Nombre de María",
    title_en: "The Most Holy Name of Mary",
    bio_es:
      "Festividad litúrgica instituida en honor del nombre bendito de la Madre de Dios. La Iglesia invoca este nombre sagrado como auxilio celestial, escudo protector y fuente inagotable de consuelo y paz para las almas.",
    bio_en:
      "Liturgical memorial celebrating the holy and maternal name of the Mother of God. The Church invokes Mary's name as a shield against evil and an unfailing source of peace and heavenly comfort.",
    patronage_es:
      "Amparo celestial de los fieles y fortaleza en los momentos de tentación y peligro.",
    patronage_en: "Maternal shield for the faithful and solace in hours of temptation and distress.",
  },
  "Sanctus Gregorius": {
    canonical_name: "Sanctus Gregorius",
    feast_date: "10-08",
    category: "doctor",
    title_es: "San Gregorio de Narek, Monje y Doctor de la Iglesia",
    title_en: "Saint Gregory of Narek, Monk and Doctor of the Church",
    bio_es:
      "Monje y poeta místico armenio del siglo X. En su insigne Libro de las Lamentaciones derramó su corazón en oración contrita, convirtiéndose en cumbre de la espiritualidad armenia y heraldo de la gracia divina.",
    bio_en:
      "10th-century Armenian monk, mystic, and Doctor of the Church. His celebrated Book of Lamentations represents a masterpiece of contrite prayer, singing of divine mercy and inner redemption.",
    patronage_es:
      "Patrono de la paz espiritual y de la Iglesia apostólica y católica armenia.",
    patronage_en: "Patron of inner peace and the Armenian Catholic heritage.",
  },
  "Sancta Perpetua": {
    canonical_name: "Sancta Perpetua",
    feast_date: "05-05",
    category: "martir",
    title_es: "Santas Perpetua y Felicidad, Mártires",
    title_en: "Saints Perpetua and Felicity, Martyrs",
    bio_es:
      "Jóvenes madres cristianas martirizadas en Cartago en el siglo III bajo el emperador Septimio Severo. Con indómita valentía y caridad fraterna se abrazaron antes de derramar su sangre en la arena por amor a Cristo.",
    bio_en:
      "Young mothers martyred in Carthage under Septimius Severus in the 3rd century. Bound in sisterly love and unyielding courage, they embraced in the arena before shedding their blood for Christ.",
    patronage_es:
      "Patronas de las madres lactantes, de las embarazadas y de las víctimas de persecución.",
    patronage_en: "Patronesses of expectant and nursing mothers and persecuted believers.",
  },
  "Pius V, Papa": {
    canonical_name: "Pius V, Papa",
    feast_date: "04-30",
    category: "contemporaneo",
    title_es: "San Pío V, Papa",
    title_en: "Saint Pius V, Pope",
    bio_es:
      "Fraile dominico y Sumo Pontífice en el siglo XVI. Aplicó con fidelidad los decretos del Concilio de Trento, unificó el Misal Romano y encomendó a la Virgen del Rosario la victoria de Lepanto en defensa de la cristiandad.",
    bio_en:
      "16th-century Dominican friar and Supreme Pontiff. He faithfully implemented the Council of Trent, promulgated the Roman Missal, and credited Our Lady of the Rosary for the victory of Lepanto.",
    patronage_es:
      "Patrono de la pureza litúrgica y protector ante los peligros contra la fe.",
    patronage_en: "Patron of liturgical purity and protector against dangers to the faith.",
  },
  "San Beda el Venerable": {
    canonical_name: "San Beda el Venerable",
    feast_date: "05-25",
    category: "doctor",
    title_es: "San Beda el Venerable, Doctor de la Iglesia",
    title_en: "Saint Bede the Venerable, Doctor of the Church",
    bio_es:
      "Sabio monje anglosajón del siglo VIII en Northumbria. Con mente límpida y piedad orante compuso la Historia Eclesiástica del Pueblo Inglés, transmitiendo la herencia de los Padres de la Iglesia con fidelidad indeleble.",
    bio_en:
      "8th-century Northumbrian Benedictine scholar and Doctor of the Church. With prayerful rigor he authored the Ecclesiastical History of the English People, transmitting patristic wisdom to future generations.",
    patronage_es:
      "Patrono de los historiadores de la Iglesia y de los académicos católicos.",
    patronage_en: "Patron of Church historians and Catholic scholars.",
  },
  "Sanctus Gregorius Magnus": {
    canonical_name: "Sanctus Gregorius Magnus",
    feast_date: "05-29",
    category: "doctor",
    title_es: "San Gregorio Magno, Papa y Doctor de la Iglesia",
    title_en: "Saint Gregory the Great, Pope and Doctor of the Church",
    bio_es:
      "Monje benedictino y Papa en el siglo VI. Se autodenominó siervo de los siervos de Dios, reformó la liturgia romana, impulsó el canto litúrgico y envió a San Agustín de Canterbury a evangelizar las islas británicas.",
    bio_en:
      "6th-century Benedictine monk and Pope who styled himself 'servant of the servants of God.' He reformed the Roman liturgy, fostered liturgical chant, and sent missionaries to evangelize England.",
    patronage_es:
      "Patrono de los cantores, músicos, liturgistas y maestros de escuela.",
    patronage_en: "Patron of singers, choir directors, liturgists, and educators.",
  },
  "Leo Magnus, Papa et Doctor": {
    canonical_name: "Leo Magnus, Papa et Doctor",
    feast_date: "11-10",
    category: "doctor",
    title_es: "San León Magno, Papa y Doctor de la Iglesia",
    title_en: "Saint Leo the Great, Pope and Doctor of the Church",
    bio_es:
      "Sumo Pontífice del siglo V que defendió a Roma ante el asedio de Atila el huno. En el Concilio de Calcedonia expuso con claridad teológica insuperable la perfecta unión de las dos naturalezas en la única Persona de Cristo.",
    bio_en:
      "5th-century Supreme Pontiff who defended Rome from Attila the Hun. At the Council of Chalcedon, his famous Tome articulated the perfect hypostatic union of Christ's divine and human natures.",
    patronage_es:
      "Patrono de la diplomacia vaticana y defensor de la fe apostólica.",
    patronage_en: "Patron of papal diplomacy and champion of the orthodox faith.",
  },
  "Catharina Alexandrina": {
    canonical_name: "Catharina Alexandrina",
    feast_date: "11-25",
    category: "martir",
    title_es: "Santa Catalina de Alejandría, Virgen y Mártir",
    title_en: "Saint Catherine of Alexandria, Virgin and Martyr",
    bio_es:
      "Virgen sabia y mártir del siglo IV en Alejandría. Con lúcida oratoria confutó a los filósofos paganos ante el emperador Majencio, prefiriendo la rueda de suplicios y la espada antes que renunciar a su divino Esposo.",
    bio_en:
      "4th-century Alexandrian virgin martyr of noble intellect. She confounded pagan philosophers before the Emperor Maxentius, choosing torture upon the spiked wheel and the sword over denying Christ.",
    patronage_es:
      "Patrona de los filósofos, teólogos, estudiantes, juristas y solteras.",
    patronage_en: "Patroness of philosophers, scholars, students, and unmarried women.",
  },
  "San Silvestre I, Papa": {
    canonical_name: "San Silvestre I, Papa",
    feast_date: "12-31",
    category: "contemporaneo",
    title_es: "San Silvestre I, Papa",
    title_en: "Saint Sylvester I, Pope",
    bio_es:
      "Pontífice durante el reinado de Constantino el Grande en el siglo IV. Bajo su gobierno la Iglesia floreció en libertad tras siglos de persecución, consagrándose las grandes basílicas romanas de Letrán y San Pedro.",
    bio_en:
      "4th-century Pope during the reign of Constantine the Great. In his pontificate the Church emerged from persecution into public peace, consecrating Rome's great basilicas of Saint John Lateran and Saint Peter.",
    patronage_es:
      "Patrono del año nuevo cristiano y protector de los albañiles.",
    patronage_en: "Patron of the Christian New Year and protector of masons.",
  },
  "Sanctus Bonaventura": {
    canonical_name: "Sanctus Bonaventura",
    feast_date: "10-20",
    category: "doctor",
    title_es: "San Buenaventura, Obispo y Doctor Seráfico",
    title_en: "Saint Bonaventure, Bishop and Seraphic Doctor",
    bio_es:
      "Cardenal franciscano y pensador insigne del siglo XIII. Concilió admirablemente la suprema sabiduría teológica con el místico amor al Crucificado, guiando la Orden de San Francisco con prudencia y profunda paz interior.",
    bio_en:
      "13th-century Franciscan cardinal and Seraphic Doctor. He harmonized profound theological intellect with mystical love for the Crucified Lord, guiding the Order of Friars Minor in enduring peace.",
    patronage_es:
      "Patrono de la Orden Franciscana y protector contra los dolores de entrañas.",
    patronage_en: "Patron of the Franciscan Order and of bowel and stomach illnesses.",
  },
  "Beato Miguel Agustín Pro": {
    canonical_name: "Beato Miguel Agustín Pro",
    feast_date: "11-23",
    category: "martir",
    title_es: "Beato Miguel Agustín Pro, Sacerdote y Mártir",
    title_en: "Blessed Miguel Agustín Pro, Priest and Martyr",
    bio_es:
      "Sacerdote jesuita mexicano martirizado durante la persecución religiosa de 1927. Con alegría inquebrantable ejerció su ministerio clandestino y murió fusilado perdonando a sus verdugos al grito de ¡Viva Cristo Rey!",
    bio_en:
      "Mexican Jesuit priest martyred during the 1927 religious persecution. Serving secretly with joyful zeal, he was executed while forgiving his killers and proclaiming 'Viva Cristo Rey!'",
    patronage_es:
      "Patrono de la juventud católica mexicana y mártir de la libertad religiosa.",
    patronage_en: "Patron of Mexican Catholic youth and champion of religious liberty.",
  },
  "San Dámaso I, Papa": {
    canonical_name: "San Dámaso I, Papa",
    feast_date: "12-11",
    category: "contemporaneo",
    title_es: "San Dámaso I, Papa",
    title_en: "Saint Damasus I, Pope",
    bio_es:
      "Papa de origen hispano en el siglo IV. Encargó a San Jerónimo la célebre traducción de la Biblia a la Vulgata latina y honró con devoción las tumbas de los mártires en las catacumbas con hermosos epigramas poéticos.",
    bio_en:
      "4th-century Pope of Hispanic origin. He commissioned Saint Jerome to produce the Latin Vulgate translation of the Bible and adorned the catacomb tombs of martyrs with beautiful poetic verses.",
    patronage_es:
      "Patrono de los arqueólogos cristianos y protector de los epigrafistas.",
    patronage_en: "Patron of Christian archaeologists and epigraphers.",
  },
  "Dedicación de la Basílica de Letrán": {
    canonical_name: "Dedicación de la Basílica de Letrán",
    feast_date: "11-09",
    category: "contemporaneo",
    title_es: "Dedicación de la Basílica de San Juan de Letrán",
    title_en: "Dedication of the Lateran Basilica",
    bio_es:
      "Fiesta litúrgica que conmemora la consagración de la catedral de Roma, madre y cabeza de todas las iglesias de la Urbe y del orbe. Signo visible de la unidad de la Iglesia universal en comunión con la Cátedra de San Pedro.",
    bio_en:
      "Feast commemorating the dedication of Rome's cathedral, mother and head of all churches in the city and the world. A visible sign of Catholic unity around the See of Peter.",
    patronage_es:
      "Símbolo de unidad, comunión y concordia de la Iglesia Católica universal.",
    patronage_en: "Symbol of unity, communion, and peace for the universal Church.",
  },
  "Santa Regina de Autun": {
    canonical_name: "Santa Regina de Autun",
    feast_date: "09-07",
    category: "martir",
    title_es: "Santa Regina de Autun, Virgen y Mártir",
    title_en: "Saint Regina of Autun, Virgin and Martyr",
    bio_es:
      "Joven doncella gala del siglo III en Autun. Habiendo consagrado su corazón a Jesucristo como pastora piadosa, rechazó casarse con el prefecto pagano Olibrio y aceptó con dulce paz el martirio por amor a su Señor.",
    bio_en:
      "3rd-century Gallic maiden of Autun. Consecrated to Jesus as a humble shepherdess, she refused the hand of the pagan prefect Olybrius and accepted martyrdom with serene joy.",
    patronage_es:
      "Patrona de los pastores, de las víctimas de tortura y protectora contra la sarna.",
    patronage_en: "Patroness of shepherdesses, torture victims, and poverty.",
  },
  "San Mauricio y la Legión Tebana": {
    canonical_name: "San Mauricio y la Legión Tebana",
    feast_date: "09-22",
    category: "martir",
    title_es: "San Mauricio y los Compañeros Mártires de la Legión Tebana",
    title_en: "Saint Maurice and the Theban Legion, Martyrs",
    bio_es:
      "Oficial cristiano al mando de la legión tebana en el siglo III en Agauno (Suiza). Sus soldados se negaron unánimemente a inmolar sacrificios paganos y a perseguir a hermanos en la fe, entregando sus vidas por Cristo.",
    bio_en:
      "3rd-century Christian commander of the Theban Legion at Agaunum, Switzerland. His men unanimously refused to offer pagan sacrifices or harm fellow Christians, cheerfully embracing martyrdom for Christ.",
    patronage_es:
      "Patrono de los soldados, de la Guardia Suiza Pontificia y de los tintoreros.",
    patronage_en: "Patron of soldiers, the Papal Swiss Guard, and weavers.",
  },
  "San Calixto I": {
    canonical_name: "San Calixto I",
    feast_date: "10-14",
    category: "martir",
    title_es: "San Calixto I, Papa y Mártir",
    title_en: "Saint Callistus I, Pope and Martyr",
    bio_es:
      "Diácono y Pontífice romano en el siglo III. Administró con bondad el camposanto de la Vía Apia que hoy lleva su nombre y defendió con ternura maternal la acogida penitencial de los pecadores arrepentidos en la Iglesia.",
    bio_en:
      "3rd-century Roman deacon and Pope. He administered the Appian Way cemetery bearing his name and defended the Church's merciful reconciliation of repentant sinners against excessive rigorism.",
    patronage_es:
      "Patrono de los enterradores y de los administradores de cementerios.",
    patronage_en: "Patron of cemetery workers and grave diggers.",
  },
  "Gregorius X, Papa": {
    canonical_name: "Gregorius X, Papa",
    feast_date: "01-10",
    category: "contemporaneo",
    title_es: "Beato Gregorio X, Papa",
    title_en: "Blessed Gregory X, Pope",
    bio_es:
      "Pontífice pacificador del siglo XIII elegido en Viterbo. Convocó el Concilio de Lyon II para promover la unión con los cristianos orientales, socorrer la Tierra Santa y regular canónicamente el cónclave papal.",
    bio_en:
      "13th-century peacemaking Pontiff elected at Viterbo. He summoned the Second Council of Lyon to seek reunion with Eastern Christians and established lasting canonical norms for papal conclaves.",
    patronage_es:
      "Patrono de la diócesis de Arezzo y promotor de la concordia eclesial.",
    patronage_en: "Patron of the Diocese of Arezzo and promoter of Church communion.",
  },
  "Valerius Caesaraugustanus": {
    canonical_name: "Valerius Caesaraugustanus",
    feast_date: "01-29",
    category: "contemporaneo",
    title_es: "San Valero de Zaragoza, Obispo",
    title_en: "Saint Valerius of Saragossa, Bishop",
    bio_es:
      "Obispo de Zaragoza en el siglo IV. Padeciendo un impedimento en el habla, encomendó a su diácono San Vicente la predicación pública de la fe y sobrellevó con fortaleza el destierro durante la persecución de Diocleciano.",
    bio_en:
      "4th-century Bishop of Saragossa. Impeded in speech, he entrusted public preaching to his deacon Saint Vincent and bore exile with fortitude during the Diocletianic persecution.",
    patronage_es:
      "Patrono principal de la ciudad y de la archidiócesis de Zaragoza.",
    patronage_en: "Principal patron of the city and Archdiocese of Saragossa.",
  },
  "Eulalia Barcinonensis": {
    canonical_name: "Eulalia Barcinonensis",
    feast_date: "02-12",
    category: "martir",
    title_es: "Santa Eulalia de Barcelona, Virgen y Mártir",
    title_en: "Saint Eulalia of Barcelona, Virgin and Martyr",
    bio_es:
      "Joven doncella hispanorromana martirizada en Barcelona a principios del siglo IV. Con valentía sobrenatural increpó al gobernador Daciano por la crueldad anticristiana, soportando trece atroces tormentos por su fe.",
    bio_en:
      "Young 4th-century maiden martyred in Barcelona. With fearless faith she rebuked the governor Dacian for cruelty against Christians, enduring thirteen cruel torments for love of Christ.",
    patronage_es:
      "Patrona de la ciudad de Barcelona, de los navegantes y protectora contra las sequías.",
    patronage_en: "Patroness of Barcelona, sailors, and protector against drought.",
  },
  "Cathedra Sancti Petri": {
    canonical_name: "Cathedra Sancti Petri",
    feast_date: "02-22",
    category: "apostol",
    title_es: "Cátedra de San Pedro, Apóstol",
    title_en: "The Chair of Saint Peter, Apostle",
    bio_es:
      "Festividad litúrgica que celebra la misión pastoral encomendada por Jesucristo a San Pedro y a sus legítimos sucesores. Signo perpetuo de comunión doctrinal, amor fraterno y firmeza de fe para la Iglesia universal.",
    bio_en:
      "Liturgical feast celebrating the shepherd's office entrusted by Christ to Saint Peter and his successors. An enduring sign of doctrinal truth and unity for the universal Catholic Church.",
    patronage_es:
      "Fundamento de unidad apostólica y custodia del Magisterio de la Iglesia.",
    patronage_en: "Foundation of apostolic unity and guardian of the Catholic Magisterium.",
  },
  "San Gil Abad": {
    canonical_name: "San Gil Abad",
    feast_date: "09-01",
    category: "contemporaneo",
    title_es: "San Gil Abad (San Egidio)",
    title_en: "Saint Giles, Abbot",
    bio_es:
      "Ermitaño del siglo VII en los bosques del sur de Francia. Viviendo en santidad solitaria alimentado por la leche de una cierva herida, fundó un monasterio que se convirtió en refugio de peregrinos y tullidos.",
    bio_en:
      "7th-century hermit who lived in solitary prayer in southern France, nourished by a wounded doe. He founded an abbey that became a haven for pilgrims, beggars, and the disabled.",
    patronage_es:
      "Uno de los Catorce Santos Auxiliadores; patrono de los lisiados, mendigos y lactantes.",
    patronage_en: "One of the Fourteen Holy Helpers; patron of beggars, the disabled, and nursing mothers.",
  },
  "San Serapio Mártir": {
    canonical_name: "San Serapio Mártir",
    feast_date: "11-14",
    category: "martir",
    title_es: "San Serapio, Mártir Mercedario",
    title_en: "Saint Serapion of Algiers, Martyr",
    bio_es:
      "Caballero de origen británico y fraile mercedario en el siglo XIII. Se ofreció voluntariamente como rehén en Argel para liberar a cautivos cristianos en peligro de perder la fe, sufriendo un atroz martirio por su caridad.",
    bio_en:
      "13th-century British knight and Mercedarian friar. He offered himself as a voluntary hostage in Algiers to ransom Christian captives, suffering a gruesome martyrdom for his heroic love.",
    patronage_es:
      "Patrono de los enfermos en agonía y de los presos injustamente detenidos.",
    patronage_en: "Patron of the dying and those suffering unjust imprisonment.",
  },
  "Santa Adelaida de Borgoña": {
    canonical_name: "Santa Adelaida de Borgoña",
    feast_date: "12-16",
    category: "contemporaneo",
    title_es: "Santa Adelaida de Borgoña, Emperatriz",
    title_en: "Saint Adelaide of Burgundy, Empress",
    bio_es:
      "Emperatriz del Sacro Imperio en el siglo X y esposa de Otón el Grande. Tras enviudar ejerció con magnanimidad la regencia, distinguiéndose por su inmensa caridad hacia los pobres y la fundación de célebres abadías.",
    bio_en:
      "10th-century Holy Roman Empress and wife of Otto the Great. In widowhood she governed with magnanimity, revered for her boundless almsgiving and founding of monastic foundations.",
    patronage_es:
      "Patrona de las víctimas de abuso, de las viudas y de las familias en dificultad.",
    patronage_en: "Patroness of abuse victims, widows, and families facing hardship.",
  },
  "San Félix I Papa": {
    canonical_name: "San Félix I Papa",
    feast_date: "12-30",
    category: "martir",
    title_es: "San Félix I, Papa y Mártir",
    title_en: "Saint Felix I, Pope and Martyr",
    bio_es:
      "Pontífice romano del siglo III. Defendió con celo la divinidad de Cristo y su consubstancialidad con el Padre frente a las herejías de Pablo de Samosata, promoviendo el santo culto sobre los sepulcros de los mártires.",
    bio_en:
      "3rd-century Pope who upheld Christ's true divinity against Paul of Samosata. He championed celebrating the Holy Sacrifice of the Mass upon the tombs of the martyrs.",
    patronage_es:
      "Protector de la pureza de la fe trinitaria y de los perseguidos.",
    patronage_en: "Protector of orthodox Trinitarian faith and persecuted Christians.",
  },
  "Chad Lichefeldensis": {
    canonical_name: "Chad Lichefeldensis",
    feast_date: "03-02",
    category: "contemporaneo",
    title_es: "San Ceada de Lichfield (Chad), Obispo",
    title_en: "Saint Chad of Lichfield, Bishop",
    bio_es:
      "Monje anglosajón del siglo VII educado en Irlanda y obispo de los mercianos. Con notable sencillez evangélica recorría a pie su diócesis para predicar en las aldeas más remotas, destacando por su caridad y oración constante.",
    bio_en:
      "7th-century Anglo-Saxon monk trained in Ireland and Bishop of Mercia. With Gospel humility he traveled on foot across his diocese to preach to the poor, renowned for unceasing prayer.",
    patronage_es:
      "Patrono de la diócesis de Lichfield y protector de los caminantes y misioneros.",
    patronage_en: "Patron of the Diocese of Lichfield and protector of travelers and missionaries.",
  },
  "Conversio Sancti Pauli": {
    canonical_name: "Conversio Sancti Pauli",
    feast_date: "01-25",
    category: "apostol",
    title_es: "La Conversión de San Pablo, Apóstol",
    title_en: "The Conversion of Saint Paul, Apostle",
    bio_es:
      "Fiesta litúrgica que rememora el acontecimiento milagroso en el camino de Damasco, donde la luz deslumbrante de Cristo resucitado transformó al celoso perseguidor Saulo en el infatigable Apóstol de las Gentes.",
    bio_en:
      "Feast commemorating the dramatic miracle on the Damascus Road, where the risen Christ transformed Saul the persecutor into Paul, the tireless Apostle to the Gentiles.",
    patronage_es:
      "Patrono de los misioneros, teólogos, escritores católicos y de la unidad ecuménica.",
    patronage_en: "Patron of missionaries, evangelists, Catholic writers, and ecumenical unity.",
  },
  "Ioannes Ogilvie": {
    canonical_name: "Ioannes Ogilvie",
    feast_date: "03-10",
    category: "martir",
    title_es: "San Juan Ogilvie, Sacerdote y Mártir",
    title_en: "Saint John Ogilvie, Priest and Martyr",
    bio_es:
      "Sacerdote jesuita escocés del siglo XVII. En medio de la proscripción anticatólica ministró clandestinamente a los fieles perseguidos, afrontando torturas indecibles antes de ser ahorcado por defender la fe romana en Glasgow.",
    bio_en:
      "17th-century Scottish Jesuit priest. In a time of fierce persecution, he secretly ministered to beleaguered Catholics and suffered gruesome torture before being hanged in Glasgow for his Roman faith.",
    patronage_es:
      "Patrono de Escocia y protector de los perseguidos por su fidelidad al Papa.",
    patronage_en: "Patron of Scotland and protector of Catholics persecuted for loyalty to the Pope.",
  },
  "Antonius Maria Pucci": {
    canonical_name: "Antonius Maria Pucci",
    feast_date: "01-12",
    category: "contemporaneo",
    title_es: "San Antonio María Pucci, Sacerdote",
    title_en: "Saint Anthony Mary Pucci, Priest",
    bio_es:
      "Religioso de la Orden de los Siervos de María en el siglo XIX. Durante casi medio siglo fue párroco en Viareggio, apodado el Curita por su entrega heroica a los apestados, a los pescadores y a los niños huérfanos.",
    bio_en:
      "19th-century Italian Servite priest. For nearly fifty years as pastor in Viareggio, he was affectionately known as 'il Curatino' for his selfless care of cholera victims, poor sailors, and orphans.",
    patronage_es:
      "Patrono de los párrocos abnegados y de los servidores de enfermos.",
    patronage_en: "Patron of dedicated parish priests and caregivers of the sick.",
  },
  "Alexander Alexandrinus": {
    canonical_name: "Alexander Alexandrinus",
    feast_date: "02-26",
    category: "doctor",
    title_es: "San Alejandro de Alejandría, Patriarca",
    title_en: "Saint Alexander of Alexandria, Patriarch",
    bio_es:
      "Patriarca de Alejandría en el siglo IV. Con firmeza evangélica convocó el Concilio de Nicea para defender la divinidad eterna de Cristo frente al arrianismo, nombrando como fiel archidiácono y sucesor a San Atanasio.",
    bio_en:
      "4th-century Patriarch of Alexandria. He led the defense of Christ's full divinity against Arianism and supported the convocation of the Council of Nicaea, mentoring Saint Athanasius.",
    patronage_es:
      "Defensor de la ortodoxia nicena y protector de los maestros teólogos.",
    patronage_en: "Champion of Nicene orthodoxy and protector of teachers of theology.",
  },
  "Santos Patriarcas y Antepasados de Jesús": {
    canonical_name: "Santos Patriarcas y Antepasados de Jesús",
    feast_date: "12-24",
    category: "contemporaneo",
    title_es: "Santos Antepasados de Nuestro Señor Jesucristo",
    title_en: "The Holy Ancestors of Jesus Christ",
    bio_es:
      "Conmemoración solemne en la víspera de la Natividad de todos los patriarcas, reyes y justos del Antiguo Testamento que con esperanza santa aguardaron la llegada del Salvador a través del linaje humano de David.",
    bio_en:
      "Solemn Christmas Eve commemoration of all the holy patriarchs, prophets, and righteous ancestors of the Old Covenant who awaited the coming of the Messiah through the lineage of David.",
    patronage_es:
      "Protectores de los árboles genealógicos de fe y de la esperanza mesiánica de las familias.",
    patronage_en: "Patrons of family genealogies of faith and Christian expectation.",
  },
  "Guntramnus Rex": {
    canonical_name: "Guntramnus Rex",
    feast_date: "03-28",
    category: "contemporaneo",
    title_es: "San Gontrán, Rey",
    title_en: "Saint Guntram, King",
    bio_es:
      "Rey franco de Borgoña en el siglo VI. Tras una juventud turbulenta se convirtió a una penitencia profunda, gobernando con caridad cristiana ejemplar, fundando monasterios y socorriendo generosamente a las víctimas de la peste.",
    bio_en:
      "6th-century Frankish King of Burgundy. After a stormy youth, he underwent sincere conversion, ruling with Christian justice, building monasteries, and comforting the poor and afflicted.",
    patronage_es:
      "Patrono de los gobernantes justos y protector ante la angustia familiar.",
    patronage_en: "Patron of just rulers and protector during family tragedies.",
  },
  "Sanctus Cyrillus": {
    canonical_name: "Sanctus Cyrillus",
    feast_date: "12-15",
    category: "doctor",
    title_es: "San Cirilo de Alejandría, Obispo y Doctor de la Iglesia",
    title_en: "Saint Cyril of Alexandria, Bishop and Doctor of the Church",
    bio_es:
      "Patriarca de Alejandría en el siglo V y firme defensor de la maternidad divina de María (Theotokos) en el Concilio de Éfeso. Su magisterio luminoso proclamó la unión hipostática del Verbo eterno hecho carne.",
    bio_en:
      "5th-century Patriarch of Alexandria and fearless defender of Mary as Theotokos at the Council of Ephesus. His theological mastery illuminated the Incarnation of the Word made flesh.",
    patronage_es:
      "Patrono de los teólogos marianos y doctor de la Encarnación.",
    patronage_en: "Patron of Marian theologians and Doctor of the Incarnation.",
  },
  "Santa Flaviana de Roma": {
    canonical_name: "Santa Flaviana de Roma",
    feast_date: "12-22",
    category: "martir",
    title_es: "Santa Flaviana de Roma, Mártir",
    title_en: "Saint Flaviana of Rome, Martyr",
    bio_es:
      "Mártir de los primeros siglos en Roma que testimonió su fe en Cristo con serenidad y pureza evangélica durante las persecuciones imperiales, coronando su consagración bautismal con la palma de la victoria eterna.",
    bio_en:
      "Early Roman martyr who witnessed to her faith with serene purity during imperial persecutions, sealing her baptismal consecration with the palm of everlasting victory.",
    patronage_es:
      "Protectora de las vírgenes consagradas y abogada en aflicciones secretas.",
    patronage_en: "Protector of consecrated virgins and intercessor in hidden sorrows.",
  },
  "Martinus I, Papa et Martyr": {
    canonical_name: "Martinus I, Papa et Martyr",
    feast_date: "04-13",
    category: "martir",
    title_es: "San Martín I, Papa y Mártir",
    title_en: "Saint Martin I, Pope and Martyr",
    bio_es:
      "Sumo Pontífice del siglo VII que convocó el Concilio de Letrán para condenar el monotelismo. Fue apresado por orden del emperador bizantino, desterrado a Crimea y martirizado por hambre y privaciones en defensa de la verdad.",
    bio_en:
      "7th-century Pope who convened the Lateran Council to defend Christ's two wills. Abducted by imperial soldiers and exiled to Crimea, he died of starvation and ill-treatment in witness to the truth.",
    patronage_es:
      "Patrono de los exiliados, de los prisioneros de conciencia y de los teólogos fieles.",
    patronage_en: "Patron of exiles, prisoners of conscience, and faithful theologians.",
  },
  "Casilda Toletana": {
    canonical_name: "Casilda Toletana",
    feast_date: "04-09",
    category: "contemporaneo",
    title_es: "Santa Casilda de Toledo, Virgen",
    title_en: "Saint Casilda of Toledo, Virgin",
    bio_es:
      "Hija de un emir musulmán de Toledo en el siglo XI. Llevaba alimentos a los prisioneros cristianos a escondidas, convirtiéndose sus panes en rosas. Tras recibir el bautismo vivió en oración solitaria cerca del santuario de Briviesca.",
    bio_en:
      "11th-century daughter of a Muslim emir of Toledo. Known for secretly bringing bread to captive Christians which miraculously turned into roses, she received baptism and lived in contemplative prayer in Briviesca.",
    patronage_es:
      "Patrona de Briviesca y protectora de las mujeres con hemorragias y esterilidad.",
    patronage_en: "Patroness of Briviesca and protector against hemorrhage and sterility.",
  },
  "Sancta Maria Goretti": {
    canonical_name: "Sancta Maria Goretti",
    feast_date: "05-11",
    category: "martir",
    title_es: "Santa María Goretti, Virgen y Mártir",
    title_en: "Saint Maria Goretti, Virgin and Martyr",
    bio_es:
      "Joven campesina italiana de once años que prefirió sufrir la muerte antes que consentir en mancillar su pureza bautismal. En su agonía perdonó de corazón a su agresor Alessandro Serenelli, alcanzando su conversión sincera.",
    bio_en:
      "Eleven-year-old Italian peasant girl who chose death rather than surrender her baptismal purity. In her dying agony she freely forgave her attacker, ultimately winning his miraculous conversion.",
    patronage_es:
      "Patrona de las juventudes cristianas, de las adolescentes y de las víctimas de abuso.",
    patronage_en: "Patroness of youth, teenage girls, and victims of abuse.",
  },
  "Martirio de San Juan Bautista": {
    canonical_name: "Martirio de San Juan Bautista",
    feast_date: "08-29",
    category: "martir",
    title_es: "Martirio de San Juan Bautista",
    title_en: "The Martyrdom of Saint John the Baptist",
    bio_es:
      "Memoria litúrgica del supremo testimonio del Precursor del Mesías. Valiente heraldo de la verdad que denunció con libertad profética el pecado de Herodes Antipas, coronando su misión bautismal con el martirio de la degollación.",
    bio_en:
      "Liturgical memorial honoring the supreme sacrifice of the Messiah's Precursor. The fearless herald of truth who rebuked Herod Antipas, sealing his prophetic mission by the sword of beheading.",
    patronage_es:
      "Defensor de la santidad del matrimonio y de la verdad moral sin compromisos.",
    patronage_en: "Champion of the sanctity of marriage and uncompromising moral truth.",
  },
  "San Romualdo, Abad": {
    canonical_name: "San Romualdo, Abad",
    feast_date: "06-19",
    category: "contemporaneo",
    title_es: "San Romualdo, Abad",
    title_en: "Saint Romuald, Abbot",
    bio_es:
      "Noble italiano del siglo XI que abrazó la vida eremítica y fundó la Orden de los Camaldulenses. Convocó a los monjes al recogimiento solitario en Dios, uniendo la austeridad cenobítica con la contemplación mística continua.",
    bio_en:
      "11th-century Italian nobleman who embraced the eremitic life and founded the Camaldolese Order. He united the Benedictine rule with silent eremitic solitude in deep mystical contemplation.",
    patronage_es:
      "Patrono de los ermitaños, contemplativos y de la Orden Camaldulense.",
    patronage_en: "Patron of hermits, contemplatives, and the Camaldolese Order.",
  },
  "Santa Isabel de Hungría y Turingia": {
    canonical_name: "Santa Isabel de Hungría y Turingia",
    feast_date: "11-17",
    category: "contemporaneo",
    title_es: "Santa Isabel de Hungría, Religiosa",
    title_en: "Saint Elizabeth of Hungary, Religious",
    bio_es:
      "Princesa húngara y duquesa de Turingia en el siglo XIII. Siendo viuda muy joven ingresó en la Tercera Orden Franciscana, construyendo un hospital donde lavaba y cuidaba personalmente a los leprosos y desamparados con amor heroico.",
    bio_en:
      "13th-century Hungarian princess and Duchess of Thuringia. Widowed young, she joined the Secular Franciscan Order, built a hospital, and personally bathed and cared for the sick and destitute.",
    patronage_es:
      "Patrona de la Tercera Orden Franciscana, de las obras de caridad y de los hospitales.",
    patronage_en: "Patroness of Franciscan tertiaries, charitable organizations, and hospitals.",
  },
  "San Korbinian de Frisinga": {
    canonical_name: "San Korbinian de Frisinga",
    feast_date: "11-20",
    category: "contemporaneo",
    title_es: "San Corbiniano de Frisinga, Obispo",
    title_en: "Saint Corbinian of Freising, Bishop",
    bio_es:
      "Ermitaño y obispo misionero franco del siglo VIII. Enviado por el Papa San Gregorio II a evangelizar Baviera, fundó la diócesis de Frisinga, simbolizado canónicamente con el oso que llevó su carga en señal de obediencia a Dios.",
    bio_en:
      "8th-century Frankish bishop and missionary apostle sent by Pope Saint Gregory II to evangelize Bavaria. He founded the See of Freising and is commemorated with the obedient bear that bore his pack.",
    patronage_es:
      "Patrono principal de la archidiócesis de Múnich y Frisinga en Baviera.",
    patronage_en: "Principal patron of the Archdiocese of Munich and Freising.",
  },
  "San Cipriano de Cartago": {
    canonical_name: "San Cipriano de Cartago",
    feast_date: "09-16",
    category: "martir",
    title_es: "San Cipriano de Cartago, Obispo y Mártir",
    title_en: "Saint Cyprian of Carthage, Bishop and Martyr",
    bio_es:
      "Obispo de Cartago en el siglo III y maestro insigne de la unidad eclesial. Con sabiduría pastoral guió a los fieles durante las persecuciones y asistió a los apestados, entregando su cuello a la espada por confesar a Cristo.",
    bio_en:
      "3rd-century Bishop of Carthage and renowned Doctor of Church unity. With pastoral wisdom he guided believers through persecutions and plagues, courageously yielding to the sword for Christ.",
    patronage_es:
      "Patrono del norte de África y defensor de la unidad de la Iglesia Católica.",
    patronage_en: "Patron of North Africa and champion of Catholic Church unity.",
  },
};
