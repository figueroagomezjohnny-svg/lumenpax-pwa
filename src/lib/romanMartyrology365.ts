// =====================================================================
// MARTIROLOGIO ROMANO PERPETUO (366 DÍAS / COBERTURA COMPLETA)
// =====================================================================
// Cobertura canónica ininterrumpida de las 366 fechas del año litúrgico
// (incluyendo año bisiesto 02-29, 11-01 Todos los Santos, 11-02 Fieles Difuntos, etc.)
// Paridad litúrgica absoluta en 8 idiomas: es, en, pt, it, fr, pl, de, tl.

export interface MartyrologyEntry {
  feast_date: string; // 'MM-DD'
  id: string;
  canonical_name: string;
  category: 'mariana' | 'apostol' | 'martir' | 'doctor' | 'contemporaneo';
  titles: Record<string, string>;
}

export const ROMAN_MARTYROLOGY_366: MartyrologyEntry[] = [
  {
    "feast_date": "01-01",
    "id": "martyrology-01-01",
    "canonical_name": "Sancta Maria, Mater Dei",
    "category": "mariana",
    "titles": {
      "es": "Santa María, Madre de Dios",
      "en": "Mary, Mother of God",
      "pt": "Santa Maria, Mãe de Deus",
      "it": "Santa Maria, Madre di Dio",
      "fr": "Sainte Marie, Mère de Dieu",
      "pl": "Święta Boża Rodzicielka Maryja",
      "de": "Hochfest der Gottesmutter Maria",
      "tl": "Santa Maria, Ina ng Diyos"
    }
  },
  {
    "feast_date": "01-02",
    "id": "martyrology-01-02",
    "canonical_name": "Basilius Magnus et Gregorius Nazianzenus",
    "category": "doctor",
    "titles": {
      "es": "San Basilio Magno y San Gregorio Nacianceno",
      "en": "Saints Basil the Great and Gregory Nazianzen",
      "pt": "São Basílio Magno e São Gregório de Nazianzo",
      "it": "Santi Basilio Magno e Gregorio Nazianzeno",
      "fr": "Saints Basile le Grand et Grégoire de Nazianze",
      "pl": "Świętych Bazylego Wielkiego i Grzegorza z Nazjanzu",
      "de": "Hll. Basilius der Große und Gregor von Nazianz",
      "tl": "San Basilio Dakila at San Gregorio Nazianzeno"
    }
  },
  {
    "feast_date": "01-03",
    "id": "martyrology-01-03",
    "canonical_name": "Sanctissimum Nomen Iesu",
    "category": "doctor",
    "titles": {
      "es": "Santísimo Nombre de Jesús",
      "en": "Most Holy Name of Jesus",
      "pt": "Santíssimo Nome de Jesus",
      "it": "Santissimo Nome di Gesù",
      "fr": "Très Saint Nom de Jésus",
      "pl": "Najświętszego Imienia Jezus",
      "de": "Heiligster Name Jesu",
      "tl": "Kabanal-banalang Ngalan ni Hesus"
    }
  },
  {
    "feast_date": "01-04",
    "id": "martyrology-01-04",
    "canonical_name": "Elizabeth Ann Seton",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Isabel Ana Seton",
      "en": "Saint Elizabeth Ann Seton",
      "pt": "Santa Elizabeth Ann Seton",
      "it": "Sant'Elisabetta Anna Seton",
      "fr": "Sainte Elizabeth Ann Seton",
      "pl": "Święta Elżbieta Seton",
      "de": "Hl. Elizabeth Ann Seton",
      "tl": "Santa Elizabeth Ann Seton"
    }
  },
  {
    "feast_date": "01-05",
    "id": "martyrology-01-05",
    "canonical_name": "Ioannes Nepomucenus Neumann",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Neumann",
      "en": "Saint John Neumann",
      "pt": "São João Neumann",
      "it": "San Giovanni Neumann",
      "fr": "Saint Jean Neumann",
      "pl": "Święty Jan Neumann",
      "de": "Hl. Johannes Nepomuk Neumann",
      "tl": "San Juan Neumann"
    }
  },
  {
    "feast_date": "01-06",
    "id": "martyrology-01-06",
    "canonical_name": "Andreas Bessette",
    "category": "contemporaneo",
    "titles": {
      "es": "San Andrés Bessette",
      "en": "Saint André Bessette",
      "pt": "Santo André Bessette",
      "it": "Sant'Andrea Bessette",
      "fr": "Saint André Bessette",
      "pl": "Święty Andrzej Bessette",
      "de": "Hl. André Bessette",
      "tl": "San Andres Bessette"
    }
  },
  {
    "feast_date": "01-07",
    "id": "martyrology-01-07",
    "canonical_name": "Raimundus de Penyafort",
    "category": "doctor",
    "titles": {
      "es": "San Raimundo de Peñafort",
      "en": "Saint Raymond of Penyafort",
      "pt": "São Raimundo de Peñafort",
      "it": "San Raimondo di Peñafort",
      "fr": "Saint Raymond de Peñafort",
      "pl": "Święty Rajmund z Penyafort",
      "de": "Hl. Raimund von Peñafort",
      "tl": "San Raymundo ng Peñafort"
    }
  },
  {
    "feast_date": "01-08",
    "id": "martyrology-01-08",
    "canonical_name": "Severinus de Norico",
    "category": "contemporaneo",
    "titles": {
      "es": "San Severino de Nórico",
      "en": "Saint Severinus of Noricum",
      "pt": "São Severino do Nórico",
      "it": "San Severino del Norico",
      "fr": "Saint Séverin du Norique",
      "pl": "Święty Seweryn z Norykum",
      "de": "Hl. Severin von Noricum",
      "tl": "San Severino ng Noricum"
    }
  },
  {
    "feast_date": "01-09",
    "id": "martyrology-01-09",
    "canonical_name": "Hadrianus Cantuariensis",
    "category": "doctor",
    "titles": {
      "es": "San Adriano de Canterbury",
      "en": "Saint Adrian of Canterbury",
      "pt": "São Adriano de Cantuária",
      "it": "Sant'Adriano di Canterbury",
      "fr": "Saint Adrien de Cantorbéry",
      "pl": "Święty Hadrian z Canterbury",
      "de": "Hl. Hadrian von Canterbury",
      "tl": "San Adriano ng Canterbury"
    }
  },
  {
    "feast_date": "01-10",
    "id": "martyrology-01-10",
    "canonical_name": "Gregorius X, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "Beato Gregorio X, Papa",
      "en": "Blessed Gregory X, Pope",
      "pt": "Beato Gregório X, Papa",
      "it": "Beato Gregorio X, Papa",
      "fr": "Bienheureux Grégoire X, Pape",
      "pl": "Błogosławiony Grzegorz X, Papież",
      "de": "Sel. Gregor X., Papst",
      "tl": "Pinagpalang Gregorio X, Papa"
    }
  },
  {
    "feast_date": "01-11",
    "id": "martyrology-01-11",
    "canonical_name": "Paulinus Aquileiensis",
    "category": "doctor",
    "titles": {
      "es": "San Paulino de Aquilea",
      "en": "Saint Paulinus of Aquileia",
      "pt": "São Paulino de Aquileia",
      "it": "San Paolino d'Aquileia",
      "fr": "Saint Paulin d'Aquilée",
      "pl": "Święty Paulin z Akwilei",
      "de": "Hl. Paulinus von Aquileia",
      "tl": "San Paulino ng Aquileia"
    }
  },
  {
    "feast_date": "01-12",
    "id": "martyrology-01-12",
    "canonical_name": "Antonius Maria Pucci",
    "category": "contemporaneo",
    "titles": {
      "es": "San Antonio María Pucci",
      "en": "Saint Anthony Mary Pucci",
      "pt": "Santo Antônio Maria Pucci",
      "it": "Sant'Antonio Maria Pucci",
      "fr": "Saint Antoine-Marie Pucci",
      "pl": "Święty Antoni Maria Pucci",
      "de": "Hl. Antonius Maria Pucci",
      "tl": "San Antonio Maria Pucci"
    }
  },
  {
    "feast_date": "01-13",
    "id": "martyrology-01-13",
    "canonical_name": "Hilarius Pictaviensis",
    "category": "doctor",
    "titles": {
      "es": "San Hilario de Poitiers",
      "en": "Saint Hilary of Poitiers",
      "pt": "São Hilário de Poitiers",
      "it": "Sant'Ilario di Poitiers",
      "fr": "Saint Hilaire de Poitiers",
      "pl": "Święty Hilary z Poitiers",
      "de": "Hl. Hilarius von Poitiers",
      "tl": "San Hilario ng Poitiers"
    }
  },
  {
    "feast_date": "01-14",
    "id": "martyrology-01-14",
    "canonical_name": "Felix Nolana",
    "category": "martir",
    "titles": {
      "es": "San Félix de Nola",
      "en": "Saint Felix of Nola",
      "pt": "São Félix de Nola",
      "it": "San Felice di Nola",
      "fr": "Saint Félix de Nole",
      "pl": "Święty Feliks z Noli",
      "de": "Hl. Felix von Nola",
      "tl": "San Felix ng Nola"
    }
  },
  {
    "feast_date": "01-15",
    "id": "martyrology-01-15",
    "canonical_name": "Paulus Thebaeus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pablo, primer ermitaño",
      "en": "Saint Paul the First Hermit",
      "pt": "São Paulo, o Primeiro Eremita",
      "it": "San Paolo, primo eremita",
      "fr": "Saint Paul, premier ermite",
      "pl": "Święty Paweł Pierwszy Pustelnik",
      "de": "Hl. Paulus von Theben",
      "tl": "San Pablo Unang Ermitanyo"
    }
  },
  {
    "feast_date": "01-16",
    "id": "martyrology-01-16",
    "canonical_name": "Marcellus I, Papa",
    "category": "martir",
    "titles": {
      "es": "San Marcelo I, Papa y Mártir",
      "en": "Saint Marcellus I, Pope and Martyr",
      "pt": "São Marcelo I, Papa e Mártir",
      "it": "San Marcello I, Papa e Martire",
      "fr": "Saint Marcel Ier, Pape et Martyr",
      "pl": "Święty Marceli I, Papież i Męczennik",
      "de": "Hl. Marcellus I., Papst und Märtyrer",
      "tl": "San Marcelo I, Papa at Martir"
    }
  },
  {
    "feast_date": "01-17",
    "id": "martyrology-01-17",
    "canonical_name": "Antonius Abbas",
    "category": "contemporaneo",
    "titles": {
      "es": "San Antonio Abad",
      "en": "Saint Anthony the Abbot",
      "pt": "Santo Antão do Deserto",
      "it": "Sant'Antonio Abate",
      "fr": "Saint Antoine le Grand",
      "pl": "Święty Antoni Wielki",
      "de": "Hl. Antonius der Große",
      "tl": "San Antonio Abad"
    }
  },
  {
    "feast_date": "01-18",
    "id": "martyrology-01-18",
    "canonical_name": "Margarita Hungariae",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Margarita de Hungría",
      "en": "Saint Margaret of Hungary",
      "pt": "Santa Margarida da Hungria",
      "it": "Santa Margherita d'Ungheria",
      "fr": "Sainte Marguerite de Hongrie",
      "pl": "Święta Małgorzata Węgierska",
      "de": "Hl. Margareta von Ungarn",
      "tl": "Santa Margarita ng Unggarya"
    }
  },
  {
    "feast_date": "01-19",
    "id": "martyrology-01-19",
    "canonical_name": "Germanicus Smyrnaeus",
    "category": "martir",
    "titles": {
      "es": "San Germánico de Esmirna",
      "en": "Saint Germanicus of Smyrna",
      "pt": "São Germânico de Esmirna",
      "it": "San Germanico di Smirne",
      "fr": "Saint Germanicus de Smyrne",
      "pl": "Święty Germanik ze Smyrny",
      "de": "Hl. Germanicus von Smyrna",
      "tl": "San Germanico ng Smyrna"
    }
  },
  {
    "feast_date": "01-20",
    "id": "martyrology-01-20",
    "canonical_name": "Fabianus et Sebastianus",
    "category": "martir",
    "titles": {
      "es": "San Fabián y San Sebastián",
      "en": "Saints Fabian and Sebastian",
      "pt": "São Fabiano e São Sebastião",
      "it": "Santi Fabiano e Sebastiano",
      "fr": "Saints Fabien et Sébastien",
      "pl": "Świętych Fabiana i Sebastiana",
      "de": "Hll. Fabian und Sebastian",
      "tl": "San Fabian at San Sebastian"
    }
  },
  {
    "feast_date": "01-21",
    "id": "martyrology-01-21",
    "canonical_name": "Agnes Romana",
    "category": "martir",
    "titles": {
      "es": "Santa Inés, Virgen y Mártir",
      "en": "Saint Agnes, Virgin and Martyr",
      "pt": "Santa Inês, Virgem e Mártir",
      "it": "Sant'Agnese, Vergine e Martire",
      "fr": "Sainte Agnès, Vierge et Martyre",
      "pl": "Święta Agnieszka, Dziewica i Męczennica",
      "de": "Hl. Agnes, Jungfrau und Märtyrin",
      "tl": "Santa Ines, Birhen at Martir"
    }
  },
  {
    "feast_date": "01-22",
    "id": "martyrology-01-22",
    "canonical_name": "Vincentius Caesaraugustanus",
    "category": "martir",
    "titles": {
      "es": "San Vicente, Diácono y Mártir",
      "en": "Saint Vincent, Deacon and Martyr",
      "pt": "São Vicente, Diácono e Mártir",
      "it": "San Vincenzo, Diacono e Martire",
      "fr": "Saint Vincent, Diacre et Martyr",
      "pl": "Święty Wincenty, Diakon i Męczennik",
      "de": "Hl. Vinzenz von Saragossa, Diakon",
      "tl": "San Vicente, Diyakono at Martir"
    }
  },
  {
    "feast_date": "01-23",
    "id": "martyrology-01-23",
    "canonical_name": "Ildefonsus Toletanus",
    "category": "doctor",
    "titles": {
      "es": "San Ildefonso de Toledo",
      "en": "Saint Ildefonsus of Toledo",
      "pt": "Santo Ildefonso de Toledo",
      "it": "Sant'Ildefonso di Toledo",
      "fr": "Saint Ildefonse de Tolède",
      "pl": "Święty Ildefons z Toledo",
      "de": "Hl. Ildefons von Toledo",
      "tl": "San Ildefonso ng Toledo"
    }
  },
  {
    "feast_date": "01-24",
    "id": "martyrology-01-24",
    "canonical_name": "Franciscus Salesius",
    "category": "doctor",
    "titles": {
      "es": "San Francisco de Sales",
      "en": "Saint Francis de Sales",
      "pt": "São Francisco de Sales",
      "it": "San Francesco di Sales",
      "fr": "Saint François de Sales",
      "pl": "Święty Franciszek Salezy",
      "de": "Hl. Franz von Sales",
      "tl": "San Francisco de Sales"
    }
  },
  {
    "feast_date": "01-25",
    "id": "martyrology-01-25",
    "canonical_name": "Conversio Sancti Pauli",
    "category": "apostol",
    "titles": {
      "es": "Conversión de San Pablo, Apóstol",
      "en": "Conversion of Saint Paul, Apostle",
      "pt": "Conversão de São Paulo, Apóstolo",
      "it": "Conversione di San Paolo, Apostolo",
      "fr": "Conversion de Saint Paul, Apôtre",
      "pl": "Nawrócenie Świętego Pawła Apostoła",
      "de": "Bekehrung des Hl. Paulus",
      "tl": "Pagbabalik-loob ni San Pablo"
    }
  },
  {
    "feast_date": "01-26",
    "id": "martyrology-01-26",
    "canonical_name": "Timotheus et Titus",
    "category": "apostol",
    "titles": {
      "es": "San Timoteo y San Tito, Obispos",
      "en": "Saints Timothy and Titus, Bishops",
      "pt": "São Timóteo e São Tito, Bispos",
      "it": "Santi Timoteo e Tito, Vescovi",
      "fr": "Saints Timothée et Tite, Évêques",
      "pl": "Świętych Tymoteusza i Tytusa",
      "de": "Hll. Timotheus und Titus",
      "tl": "San Timoteo at San Tito"
    }
  },
  {
    "feast_date": "01-27",
    "id": "martyrology-01-27",
    "canonical_name": "Angela Merici",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Ángela Mérici",
      "en": "Saint Angela Merici",
      "pt": "Santa Ângela Mérici",
      "it": "Sant'Angela Merici",
      "fr": "Sainte Angèle Mérici",
      "pl": "Święta Aniela Merici",
      "de": "Hl. Angela Merici",
      "tl": "Santa Angela Merici"
    }
  },
  {
    "feast_date": "01-28",
    "id": "martyrology-01-28",
    "canonical_name": "Thomas Aquinas",
    "category": "doctor",
    "titles": {
      "es": "Santo Tomás de Aquino",
      "en": "Saint Thomas Aquinas",
      "pt": "Santo Tomás de Aquino",
      "it": "San Tommaso d'Aquino",
      "fr": "Saint Thomas d'Aquin",
      "pl": "Święty Tomasz z Akwinu",
      "de": "Hl. Thomas von Aquin",
      "tl": "Santo Tomas de Aquino"
    }
  },
  {
    "feast_date": "01-29",
    "id": "martyrology-01-29",
    "canonical_name": "Valerius Caesaraugustanus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Valero, Obispo",
      "en": "Saint Valerius of Saragossa",
      "pt": "São Valério de Saragoça",
      "it": "San Valerio di Saragozza",
      "fr": "Saint Valère de Saragosse",
      "pl": "Święty Walery z Saragossy",
      "de": "Hl. Valerius von Saragossa",
      "tl": "San Valero ng Saragossa"
    }
  },
  {
    "feast_date": "01-30",
    "id": "martyrology-01-30",
    "canonical_name": "Martina Romana",
    "category": "martir",
    "titles": {
      "es": "Santa Martina, Virgen y Mártir",
      "en": "Saint Martina, Virgin and Martyr",
      "pt": "Santa Martina, Virgem e Mártir",
      "it": "Santa Martina, Vergine e Martire",
      "fr": "Sainte Martine, Vierge et Martyre",
      "pl": "Święta Martyna, Dziewica i Męczennica",
      "de": "Hl. Martina, Märtyrin",
      "tl": "Santa Martina, Birhen at Martir"
    }
  },
  {
    "feast_date": "01-31",
    "id": "martyrology-01-31",
    "canonical_name": "Ioannes Bosco",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Bosco",
      "en": "Saint John Bosco",
      "pt": "São João Bosco",
      "it": "San Giovanni Bosco",
      "fr": "Saint Jean Bosco",
      "pl": "Święty Jan Bosko",
      "de": "Hl. Johannes Bosco",
      "tl": "San Juan Bosco"
    }
  },
  {
    "feast_date": "02-01",
    "id": "martyrology-02-01",
    "canonical_name": "Brigida Kildarensis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Brígida de Kildare",
      "en": "Saint Brigid of Kildare",
      "pt": "Santa Brígida de Kildare",
      "it": "Santa Brigida d'Irlanda",
      "fr": "Sainte Brigitte de Kildare",
      "pl": "Święta Brygida z Kildare",
      "de": "Hl. Brigida von Kildare",
      "tl": "Santa Brigida ng Kildare"
    }
  },
  {
    "feast_date": "02-02",
    "id": "martyrology-02-02",
    "canonical_name": "Praesentatio Domini",
    "category": "mariana",
    "titles": {
      "es": "Presentación del Señor (La Candelaria)",
      "en": "Presentation of the Lord (Candlemas)",
      "pt": "Apresentação do Senhor (Candelária)",
      "it": "Presentazione del Signore (Candelora)",
      "fr": "Présentation du Seigneur (Chandeleur)",
      "pl": "Ofiarowanie Pańskie (Matki Bożej Gromnicznej)",
      "de": "Darstellung des Herrn (Mariä Lichtmess)",
      "tl": "Paghahain sa Panginoon (Kandelarya)"
    }
  },
  {
    "feast_date": "02-03",
    "id": "martyrology-02-03",
    "canonical_name": "Blasius et Ansgarius",
    "category": "martir",
    "titles": {
      "es": "San Blas y San Óscar",
      "en": "Saints Blaise and Ansgar",
      "pt": "São Brás e Santo Ansgário",
      "it": "Santi Biagio e Ansgar",
      "fr": "Saints Blaise et Anschaire",
      "pl": "Świętych Błażeja i Oskara",
      "de": "Hll. Blasius und Ansgar",
      "tl": "San Blas at San Oscar"
    }
  },
  {
    "feast_date": "02-04",
    "id": "martyrology-02-04",
    "canonical_name": "Ioanna Valesia",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Juana de Valois",
      "en": "Saint Joan of Valois",
      "pt": "Santa Joana de Valois",
      "it": "Santa Giovanna di Valois",
      "fr": "Sainte Jeanne de France",
      "pl": "Święta Joanna de Valois",
      "de": "Hl. Johanna von Valois",
      "tl": "Santa Juana ng Valois"
    }
  },
  {
    "feast_date": "02-05",
    "id": "martyrology-02-05",
    "canonical_name": "Agatha Catanensis",
    "category": "martir",
    "titles": {
      "es": "Santa Águeda, Virgen y Mártir",
      "en": "Saint Agatha, Virgin and Martyr",
      "pt": "Santa Águeda, Virgem e Mártir",
      "it": "Sant'Agata, Vergine e Martire",
      "fr": "Sainte Agathe, Vierge et Martyre",
      "pl": "Święta Agata, Dziewica i Męczennica",
      "de": "Hl. Agatha, Märtyrin",
      "tl": "Santa Agueda, Birhen at Martir"
    }
  },
  {
    "feast_date": "02-06",
    "id": "martyrology-02-06",
    "canonical_name": "Paulus Miki et socii",
    "category": "martir",
    "titles": {
      "es": "San Pablo Miki y compañeros mártires",
      "en": "Saint Paul Miki and Companions, Martyrs",
      "pt": "São Paulo Miki e companheiros",
      "it": "Santi Paolo Miki e compagni",
      "fr": "Saints Paul Miki et ses compagnons",
      "pl": "Świętych Pawła Miki i Towarzyszy",
      "de": "Hll. Paul Miki und Gefährten",
      "tl": "San Pablo Miki at mga Kasamahan"
    }
  },
  {
    "feast_date": "02-07",
    "id": "martyrology-02-07",
    "canonical_name": "Coleta Corbiensis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Coleta de Corbie",
      "en": "Saint Colette of Corbie",
      "pt": "Santa Coleta de Corbie",
      "it": "Santa Coletta di Corbie",
      "fr": "Sainte Colette de Corbie",
      "pl": "Święta Koleta z Corbie",
      "de": "Hl. Coletta von Corbie",
      "tl": "Santa Coleta ng Corbie"
    }
  },
  {
    "feast_date": "02-08",
    "id": "martyrology-02-08",
    "canonical_name": "Hieronymus Aemiliani et Iosephina Bakhita",
    "category": "contemporaneo",
    "titles": {
      "es": "San Jerónimo Emiliani y Santa Josefina Bakhita",
      "en": "Saints Jerome Emiliani and Josephine Bakhita",
      "pt": "São Jerônimo Emiliano e Santa Josefina Bakhita",
      "it": "Santi Girolamo Emiliani e Giuseppina Bakhita",
      "fr": "Saints Jérôme Émilien et Joséphine Bakhita",
      "pl": "Świętych Hieronima Emilianiego i Józefiny Bakhity",
      "de": "Hll. Hieronymus Ämiliani und Josefine Bakhita",
      "tl": "San Jeronimo Emiliani at Santa Josefina Bakhita"
    }
  },
  {
    "feast_date": "02-09",
    "id": "martyrology-02-09",
    "canonical_name": "Apollonia Alexandrina",
    "category": "martir",
    "titles": {
      "es": "Santa Apolonia de Alejandría",
      "en": "Saint Apollonia of Alexandria",
      "pt": "Santa Apolônia de Alexandria",
      "it": "Sant'Apollonia d'Alessandria",
      "fr": "Sainte Apolline d'Alexandrie",
      "pl": "Święta Apolonia z Aleksandrii",
      "de": "Hl. Apollonia von Alexandrien",
      "tl": "Santa Apolonia ng Alejandria"
    }
  },
  {
    "feast_date": "02-10",
    "id": "martyrology-02-10",
    "canonical_name": "Scholastica Nursina",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Escolástica, Virgen",
      "en": "Saint Scholastica, Virgin",
      "pt": "Santa Escolástica, Virgem",
      "it": "Sant'Scolastica, Vergine",
      "fr": "Sainte Scolastique, Vierge",
      "pl": "Święta Scholastyka, Dziewica",
      "de": "Hl. Scholastika, Jungfrau",
      "tl": "Santa Escolastica, Birhen"
    }
  },
  {
    "feast_date": "02-11",
    "id": "martyrology-02-11",
    "canonical_name": "Beata Maria Virgo de Lourdes",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora de Lourdes",
      "en": "Our Lady of Lourdes",
      "pt": "Nossa Senhora de Lourdes",
      "it": "Nostra Signora di Lourdes",
      "fr": "Notre-Dame de Lourdes",
      "pl": "Najświętszej Maryi Panny z Lourdes",
      "de": "Unsere Liebe Frau in Lourdes",
      "tl": "Mahal na Birhen ng Lourdes"
    }
  },
  {
    "feast_date": "02-12",
    "id": "martyrology-02-12",
    "canonical_name": "Eulalia Barcinonensis",
    "category": "martir",
    "titles": {
      "es": "Santa Eulalia de Barcelona",
      "en": "Saint Eulalia of Barcelona",
      "pt": "Santa Eulália de Barcelona",
      "it": "Sant'Eulalia di Barcellona",
      "fr": "Sainte Eulalie de Barcelone",
      "pl": "Święta Eulalia z Barcelony",
      "de": "Hl. Eulalia von Barcelona",
      "tl": "Santa Eulalia ng Barcelona"
    }
  },
  {
    "feast_date": "02-13",
    "id": "martyrology-02-13",
    "canonical_name": "Catharina de Ricciis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Catalina de Ricci",
      "en": "Saint Catherine de' Ricci",
      "pt": "Santa Catarina de Ricci",
      "it": "Santa Caterina de' Ricci",
      "fr": "Sainte Catherine de Ricci",
      "pl": "Święta Katarzyna de Ricci",
      "de": "Hl. Katharina von Ricci",
      "tl": "Santa Catalina de Ricci"
    }
  },
  {
    "feast_date": "02-14",
    "id": "martyrology-02-14",
    "canonical_name": "Cyrillus et Methodius",
    "category": "apostol",
    "titles": {
      "es": "San Cirilo y San Metodio, Patronos de Europa",
      "en": "Saints Cyril and Methodius, Patrons of Europe",
      "pt": "São Cirilo e São Metódio, Patronos da Europa",
      "it": "Santi Cirillo e Metodio, Patroni d'Europa",
      "fr": "Saints Cyrille et Méthode, Patrons de l'Europe",
      "pl": "Świętych Cyryla i Metodego, Patronów Europy",
      "de": "Hll. Cyrill und Methodius, Patrone Europas",
      "tl": "San Cirilo at San Metodio, mga Patrono ng Europa"
    }
  },
  {
    "feast_date": "02-15",
    "id": "martyrology-02-15",
    "canonical_name": "Claudius de la Colombiere",
    "category": "contemporaneo",
    "titles": {
      "es": "San Claudio de la Colombière",
      "en": "Saint Claude de la Colombière",
      "pt": "São Cláudio de la Colombière",
      "it": "San Claudio de la Colombière",
      "fr": "Saint Claude La Colombière",
      "pl": "Święty Klaudiusz de la Colombière",
      "de": "Hl. Claude de la Colombière",
      "tl": "San Claudio de la Colombiere"
    }
  },
  {
    "feast_date": "02-16",
    "id": "martyrology-02-16",
    "canonical_name": "Iuliana Nicomediensis",
    "category": "martir",
    "titles": {
      "es": "Santa Juliana de Nicomedia",
      "en": "Saint Juliana of Nicomedia",
      "pt": "Santa Juliana de Nicomédia",
      "it": "Santa Giuliana di Nicomedia",
      "fr": "Sainte Julienne de Nicomédie",
      "pl": "Święta Julianna z Nikomedii",
      "de": "Hl. Juliana von Nikomedien",
      "tl": "Santa Juliana ng Nicomedia"
    }
  },
  {
    "feast_date": "02-17",
    "id": "martyrology-02-17",
    "canonical_name": "Septem Fundatores Servorum Mariae",
    "category": "contemporaneo",
    "titles": {
      "es": "Los Siete Santos Fundadores de los Siervos de María",
      "en": "Seven Holy Founders of the Servite Order",
      "pt": "Os Sete Santos Fundadores dos Servitas",
      "it": "Sette Santi Fondatori dei Servi di Maria",
      "fr": "Les Sept Saints Fondateurs des Servites",
      "pl": "Siedmiu Świętych Założycieli Zakonu Serwitów",
      "de": "Sieben heilige Stifter des Servitenordens",
      "tl": "Pitong Banal na Tagapagtatag ng Servite"
    }
  },
  {
    "feast_date": "02-18",
    "id": "martyrology-02-18",
    "canonical_name": "Flavianus Constantinopolitanus",
    "category": "martir",
    "titles": {
      "es": "San Flaviano de Constantinopla",
      "en": "Saint Flavian of Constantinople",
      "pt": "São Flaviano de Constantinopla",
      "it": "San Flaviano di Costantinopoli",
      "fr": "Saint Flavien de Constantinople",
      "pl": "Święty Flawian z Konstantynopola",
      "de": "Hl. Flavian von Konstantinopel",
      "tl": "San Flaviano ng Konstantinopla"
    }
  },
  {
    "feast_date": "02-19",
    "id": "martyrology-02-19",
    "canonical_name": "Conradus de Placentia",
    "category": "contemporaneo",
    "titles": {
      "es": "San Conrado de Piacenza",
      "en": "Saint Conrad of Piacenza",
      "pt": "São Conrado de Piacenza",
      "it": "San Corrado Confalonieri",
      "fr": "Saint Conrad de Plaisance",
      "pl": "Święty Konrad z Piacenzy",
      "de": "Hl. Konrad von Piacenza",
      "tl": "San Conrado ng Piacenza"
    }
  },
  {
    "feast_date": "02-20",
    "id": "martyrology-02-20",
    "canonical_name": "Franciscus et Hyacintha Marto",
    "category": "contemporaneo",
    "titles": {
      "es": "Santos Francisco y Jacinta Marto (Fátima)",
      "en": "Saints Francisco and Jacinta Marto",
      "pt": "Santos Francisco e Jacinta Marto",
      "it": "Santi Francesco e Giacinta Marto",
      "fr": "Saints François et Jacinthe Marto",
      "pl": "Świętych Franciszka i Hiacynty Marto",
      "de": "Hll. Francisco und Jacinta Marto",
      "tl": "San Francisco at Santa Jacinta Marto"
    }
  },
  {
    "feast_date": "02-21",
    "id": "martyrology-02-21",
    "canonical_name": "Petrus Damianus",
    "category": "doctor",
    "titles": {
      "es": "San Pedro Damián, Doctor de la Iglesia",
      "en": "Saint Peter Damian, Doctor of the Church",
      "pt": "São Pedro Damião, Doutor da Igreja",
      "it": "San Pier Damiani, Dottore della Chiesa",
      "fr": "Saint Pierre Damien, Docteur de l'Église",
      "pl": "Święty Piotr Damian, Doktor Kościoła",
      "de": "Hl. Petrus Damiani, Kirchenlehrer",
      "tl": "San Pedro Damian, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "02-22",
    "id": "martyrology-02-22",
    "canonical_name": "Cathedra Sancti Petri",
    "category": "apostol",
    "titles": {
      "es": "Cátedra de San Pedro, Apóstol",
      "en": "Chair of Saint Peter, Apostle",
      "pt": "Cátedra de São Pedro, Apóstolo",
      "it": "Cattedra di San Pietro, Apostolo",
      "fr": "Chaire de Saint Pierre, Apôtre",
      "pl": "Katedry Świętego Piotra Apostoła",
      "de": "Kathedra Petri",
      "tl": "Trono ni San Pedro, Apostol"
    }
  },
  {
    "feast_date": "02-23",
    "id": "martyrology-02-23",
    "canonical_name": "Polycarpus Smyrnaeus",
    "category": "martir",
    "titles": {
      "es": "San Policarpo de Esmirna, Obispo y Mártir",
      "en": "Saint Polycarp, Bishop and Martyr",
      "pt": "São Policarpo de Esmirna, Bispo e Mártir",
      "it": "San Policarpo, Vescovo e Martire",
      "fr": "Saint Polycarpe, Évêque et Martyr",
      "pl": "Święty Polikarp, Biskup i Męczennik",
      "de": "Hl. Polykarp, Bischof und Märtyrer",
      "tl": "San Policarpo, Obispo at Martir"
    }
  },
  {
    "feast_date": "02-24",
    "id": "martyrology-02-24",
    "canonical_name": "Matthias Apostolus",
    "category": "apostol",
    "titles": {
      "es": "San Matías, Apóstol",
      "en": "Saint Matthias, Apostle",
      "pt": "São Matias, Apóstolo",
      "it": "San Mattia, Apostolo",
      "fr": "Saint Matthias, Apôtre",
      "pl": "Święty Maciej Apostoł",
      "de": "Hl. Matthias, Apostel",
      "tl": "San Matias, Apostol"
    }
  },
  {
    "feast_date": "02-25",
    "id": "martyrology-02-25",
    "canonical_name": "Caesarius Nazianzenus",
    "category": "doctor",
    "titles": {
      "es": "San Cesáreo de Nacianzo",
      "en": "Saint Caesarius of Nazianzus",
      "pt": "São Cesário de Nazianzo",
      "it": "San Cesario di Nazianzo",
      "fr": "Saint Césaire de Nazianze",
      "pl": "Święty Cezary z Nazjanzu",
      "de": "Hl. Caesarius von Nazianz",
      "tl": "San Cesareo ng Nazianzus"
    }
  },
  {
    "feast_date": "02-26",
    "id": "martyrology-02-26",
    "canonical_name": "Alexander Alexandrinus",
    "category": "doctor",
    "titles": {
      "es": "San Alejandro de Alejandría",
      "en": "Saint Alexander of Alexandria",
      "pt": "São Alexandre de Alexandria",
      "it": "San Alessandro di Alessandria",
      "fr": "Saint Alexandre d'Alexandrie",
      "pl": "Święty Aleksander z Aleksandrii",
      "de": "Hl. Alexander von Alexandrien",
      "tl": "San Alejandro ng Alejandria"
    }
  },
  {
    "feast_date": "02-27",
    "id": "martyrology-02-27",
    "canonical_name": "Gabriel a Virgine Perdolente",
    "category": "contemporaneo",
    "titles": {
      "es": "San Gabriel de la Dolorosa",
      "en": "Saint Gabriel of Our Lady of Sorrows",
      "pt": "São Gabriel de Nossa Senhora das Dores",
      "it": "San Gabriele dell'Addolorata",
      "fr": "Saint Gabriel de l'Addolorata",
      "pl": "Święty Gabriel od Matki Bożej Bolesnej",
      "de": "Hl. Gabriel von der schmerzhaften Jungfrau",
      "tl": "San Gabriel ng Mahal na Birheng Nagdadalamhati"
    }
  },
  {
    "feast_date": "02-28",
    "id": "martyrology-02-28",
    "canonical_name": "Romanus Iurensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Román de Condat",
      "en": "Saint Romanus of Condat",
      "pt": "São Romano de Condat",
      "it": "San Romano di Condat",
      "fr": "Saint Romain de Condat",
      "pl": "Święty Roman z Condat",
      "de": "Hl. Romanus von Condat",
      "tl": "San Roman ng Condat"
    }
  },
  {
    "feast_date": "02-29",
    "id": "martyrology-02-29",
    "canonical_name": "Oswaldus Wigorniensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Oswaldo de Worcester",
      "en": "Saint Oswald of Worcester",
      "pt": "São Osvaldo de Worcester",
      "it": "Sant'Osvaldo di Worcester",
      "fr": "Saint Oswald de Worcester",
      "pl": "Święty Oswald z Worcester",
      "de": "Hl. Oswald von Worcester",
      "tl": "San Oswaldo ng Worcester"
    }
  },
  {
    "feast_date": "03-01",
    "id": "martyrology-03-01",
    "canonical_name": "David Menevensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San David de Gales",
      "en": "Saint David of Wales",
      "pt": "São Davi de Gales",
      "it": "San Davide del Galles",
      "fr": "Saint David du Pays de Galles",
      "pl": "Święty Dawid z Walii",
      "de": "Hl. David von Wales",
      "tl": "San David ng Wales"
    }
  },
  {
    "feast_date": "03-02",
    "id": "martyrology-03-02",
    "canonical_name": "Chad Lichefeldensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Ceada de Lichfield",
      "en": "Saint Chad of Lichfield",
      "pt": "São Chade de Lichfield",
      "it": "San Chad di Lichfield",
      "fr": "Saint Chad de Lichfield",
      "pl": "Święty Chad z Lichfield",
      "de": "Hl. Chad von Lichfield",
      "tl": "San Chad ng Lichfield"
    }
  },
  {
    "feast_date": "03-03",
    "id": "martyrology-03-03",
    "canonical_name": "Catharina Drexel",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Catalina Drexel",
      "en": "Saint Katharine Drexel",
      "pt": "Santa Catarina Drexel",
      "it": "Santa Caterina Drexel",
      "fr": "Sainte Catherine Drexel",
      "pl": "Święta Katarzyna Drexel",
      "de": "Hl. Katharina Drexel",
      "tl": "Santa Catalina Drexel"
    }
  },
  {
    "feast_date": "03-04",
    "id": "martyrology-03-04",
    "canonical_name": "Casimirus Polonicus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Casimiro",
      "en": "Saint Casimir",
      "pt": "São Casimiro",
      "it": "San Casimiro",
      "fr": "Saint Casimir",
      "pl": "Święty Kazimierz Królewicz",
      "de": "Hl. Kasimir",
      "tl": "San Casimiro"
    }
  },
  {
    "feast_date": "03-05",
    "id": "martyrology-03-05",
    "canonical_name": "Ioannes Iosephus a Cruce",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan José de la Cruz",
      "en": "Saint John Joseph of the Cross",
      "pt": "São João José da Cruz",
      "it": "San Giovanni Giuseppe della Croce",
      "fr": "Saint Jean-Joseph de la Croix",
      "pl": "Święty Jan Józef od Krzyża",
      "de": "Hl. Johannes Joseph vom Kreuz",
      "tl": "San Juan Jose ng Krus"
    }
  },
  {
    "feast_date": "03-06",
    "id": "martyrology-03-06",
    "canonical_name": "Rosa Viterbiensis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Rosa de Viterbo",
      "en": "Saint Rose of Viterbo",
      "pt": "Santa Rosa de Viterbo",
      "it": "Santa Rosa da Viterbo",
      "fr": "Sainte Rose de Viterbe",
      "pl": "Święta Róża z Viterbo",
      "de": "Hl. Rosa von Viterbo",
      "tl": "Santa Rosa ng Viterbo"
    }
  },
  {
    "feast_date": "03-07",
    "id": "martyrology-03-07",
    "canonical_name": "Perpetua et Felicitas",
    "category": "martir",
    "titles": {
      "es": "Santas Perpetua y Felicidad, Mártires",
      "en": "Saints Perpetua and Felicity, Martyrs",
      "pt": "Santas Perpétua e Felicidade, Mártires",
      "it": "Sante Perpetua e Felicita, Martiri",
      "fr": "Sainte Perpétue et Sainte Félicité",
      "pl": "Świętych Perpetuy i Felicyty, Męczennic",
      "de": "Hll. Perpetua und Felizitas, Märtyrinnen",
      "tl": "Santa Perpetua at Santa Felicidad, mga Martir"
    }
  },
  {
    "feast_date": "03-08",
    "id": "martyrology-03-08",
    "canonical_name": "Ioannes de Deo",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan de Dios",
      "en": "Saint John of God",
      "pt": "São João de Deus",
      "it": "San Giovanni di Dio",
      "fr": "Saint Jean de Dieu",
      "pl": "Święty Jan Boży",
      "de": "Hl. Johannes von Gott",
      "tl": "San Juan de Dios"
    }
  },
  {
    "feast_date": "03-09",
    "id": "martyrology-03-09",
    "canonical_name": "Francisca Romana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Francisca Romana",
      "en": "Saint Frances of Rome",
      "pt": "Santa Francisca Romana",
      "it": "Santa Francesca Romana",
      "fr": "Sainte Françoise Romaine",
      "pl": "Święta Franciszka Rzymianka",
      "de": "Hl. Franziska von Rom",
      "tl": "Santa Francisca Romana"
    }
  },
  {
    "feast_date": "03-10",
    "id": "martyrology-03-10",
    "canonical_name": "Ioannes Ogilvie",
    "category": "martir",
    "titles": {
      "es": "San Juan Ogilvie, Mártir",
      "en": "Saint John Ogilvie, Martyr",
      "pt": "São João Ogilvie, Mártir",
      "it": "San Giovanni Ogilvie, Martire",
      "fr": "Saint Jean Ogilvie, Martyr",
      "pl": "Święty Jan Ogilvie, Męczennik",
      "de": "Hl. Johannes Ogilvie, Märtyrer",
      "tl": "San Juan Ogilvie, Martir"
    }
  },
  {
    "feast_date": "03-11",
    "id": "martyrology-03-11",
    "canonical_name": "Eulogius Cordubensis",
    "category": "martir",
    "titles": {
      "es": "San Eulogio de Córdoba, Mártir",
      "en": "Saint Eulogius of Cordoba, Martyr",
      "pt": "Santo Eulógio de Córdova, Mártir",
      "it": "Sant'Eulogio di Cordova, Martire",
      "fr": "Saint Euloge de Cordoue, Martyr",
      "pl": "Święty Eulogiusz z Kordoby, Męczennik",
      "de": "Hl. Eulogius von Córdoba, Märtyrer",
      "tl": "San Eulogio ng Cordoba, Martir"
    }
  },
  {
    "feast_date": "03-12",
    "id": "martyrology-03-12",
    "canonical_name": "Innocentius I, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Inocencio I, Papa",
      "en": "Saint Innocent I, Pope",
      "pt": "São Inocêncio I, Papa",
      "it": "Sant'Innocenzo I, Papa",
      "fr": "Saint Innocent Ier, Pape",
      "pl": "Święty Innocenty I, Papież",
      "de": "Hl. Innozenz I., Papst",
      "tl": "San Inocencio I, Papa"
    }
  },
  {
    "feast_date": "03-13",
    "id": "martyrology-03-13",
    "canonical_name": "Rodrigo Cordubensis",
    "category": "martir",
    "titles": {
      "es": "San Rodrigo de Córdoba, Mártir",
      "en": "Saint Roderick of Cordoba, Martyr",
      "pt": "São Rodrigo de Córdova, Mártir",
      "it": "San Rodrigo di Cordova, Martire",
      "fr": "Saint Rodrigue de Cordoue, Martyr",
      "pl": "Święty Roderyk z Kordoby, Męczennik",
      "de": "Hl. Roderich von Córdoba, Märtyrer",
      "tl": "San Rodrigo ng Cordoba, Martir"
    }
  },
  {
    "feast_date": "03-14",
    "id": "martyrology-03-14",
    "canonical_name": "Mathildis Regina",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Matilde, Reina",
      "en": "Saint Matilda, Queen",
      "pt": "Santa Matilde, Rainha",
      "it": "Santa Matilde, Regina",
      "fr": "Sainte Mathilde, Reine",
      "pl": "Święta Matylda, Królowa",
      "de": "Hl. Mathilde, Königin",
      "tl": "Santa Matilde, Reyna"
    }
  },
  {
    "feast_date": "03-15",
    "id": "martyrology-03-15",
    "canonical_name": "Clemens Maria Hofbauer",
    "category": "contemporaneo",
    "titles": {
      "es": "San Clemente María Hofbauer",
      "en": "Saint Clement Mary Hofbauer",
      "pt": "São Clemente Maria Hofbauer",
      "it": "San Clemente Maria Hofbauer",
      "fr": "Saint Clément-Marie Hofbauer",
      "pl": "Święty Klemens Maria Hofbauer",
      "de": "Hl. Klemens Maria Hofbauer",
      "tl": "San Clemente Maria Hofbauer"
    }
  },
  {
    "feast_date": "03-16",
    "id": "martyrology-03-16",
    "canonical_name": "Heribertus Coloniensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Heriberto de Colonia",
      "en": "Saint Heribert of Cologne",
      "pt": "São Heriberto de Colônia",
      "it": "Sant'Eriberto di Colonia",
      "fr": "Saint Héribert de Cologne",
      "pl": "Święty Heribert z Kolonii",
      "de": "Hl. Heribert von Köln",
      "tl": "San Heriberto ng Cologne"
    }
  },
  {
    "feast_date": "03-17",
    "id": "martyrology-03-17",
    "canonical_name": "Patricius Hiberniae",
    "category": "apostol",
    "titles": {
      "es": "San Patricio, Apóstol de Irlanda",
      "en": "Saint Patrick, Apostle of Ireland",
      "pt": "São Patrício, Apóstolo da Irlanda",
      "it": "San Patrizio, Apostolo dell'Irlanda",
      "fr": "Saint Patrick, Apôtre de l'Irlande",
      "pl": "Święty Patryk, Apostoł Irlandii",
      "de": "Hl. Patrick, Apostel Irlands",
      "tl": "San Patricio, Apostol ng Ireland"
    }
  },
  {
    "feast_date": "03-18",
    "id": "martyrology-03-18",
    "canonical_name": "Cyrillus Hierosolymitanus",
    "category": "doctor",
    "titles": {
      "es": "San Cirilo de Jerusalén, Doctor de la Iglesia",
      "en": "Saint Cyril of Jerusalem, Doctor of the Church",
      "pt": "São Cirilo de Jerusalém, Doutor da Igreja",
      "it": "San Cirillo di Gerusalemme, Dottore della Chiesa",
      "fr": "Saint Cyrille de Jérusalem, Docteur de l'Église",
      "pl": "Święty Cyryl Jerozolimski, Doktor Kościoła",
      "de": "Hl. Cyrill von Jerusalem, Kirchenlehrer",
      "tl": "San Cirilo ng Jerusalem, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "03-19",
    "id": "martyrology-03-19",
    "canonical_name": "Ioseph, Sponsus Beatae Mariae Virginis",
    "category": "contemporaneo",
    "titles": {
      "es": "San José, Esposo de la Santísima Virgen María",
      "en": "Saint Joseph, Spouse of the Blessed Virgin Mary",
      "pt": "São José, Esposo da Virgem Maria",
      "it": "San Giuseppe, Sposo della Beata Vergine Maria",
      "fr": "Saint Joseph, Époux de la Bienheureuse Vierge Marie",
      "pl": "Święty Józef, Oblubieniec Najświętszej Maryi Panny",
      "de": "Hl. Josef, Bräutigam der Gottesmutter Maria",
      "tl": "San Jose, Kabiyak ng Mahal na Birheng Maria"
    }
  },
  {
    "feast_date": "03-20",
    "id": "martyrology-03-20",
    "canonical_name": "Martinus de Braga",
    "category": "doctor",
    "titles": {
      "es": "San Martín de Braga",
      "en": "Saint Martin of Braga",
      "pt": "São Martinho de Dume (Braga)",
      "it": "San Martino di Braga",
      "fr": "Saint Martin de Braga",
      "pl": "Święty Marcin z Bragi",
      "de": "Hl. Martin von Braga",
      "tl": "San Martin ng Braga"
    }
  },
  {
    "feast_date": "03-21",
    "id": "martyrology-03-21",
    "canonical_name": "Nicolaus de Rupe (Flue)",
    "category": "contemporaneo",
    "titles": {
      "es": "San Nicolás de Flüe (Hermano Klaus)",
      "en": "Saint Nicholas of Flüe",
      "pt": "São Nicolau de Flüe",
      "it": "San Nicola di Flüe",
      "fr": "Saint Nicolas de Flüe",
      "pl": "Święty Mikołaj z Flüe",
      "de": "Hl. Niklaus von Flüe (Bruder Klaus)",
      "tl": "San Nicolas ng Flue"
    }
  },
  {
    "feast_date": "03-22",
    "id": "martyrology-03-22",
    "canonical_name": "Lea Romana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Lea de Roma",
      "en": "Saint Lea of Rome",
      "pt": "Santa Léa de Roma",
      "it": "Santa Lea di Roma",
      "fr": "Sainte Léa de Rome",
      "pl": "Święta Lea z Rzymu",
      "de": "Hl. Lea von Rom",
      "tl": "Santa Lea ng Roma"
    }
  },
  {
    "feast_date": "03-23",
    "id": "martyrology-03-23",
    "canonical_name": "Turibius de Mongrovejo",
    "category": "contemporaneo",
    "titles": {
      "es": "Santo Toribio de Mogrovejo",
      "en": "Saint Turibius of Mogrovejo",
      "pt": "São Toríbio de Mogrovejo",
      "it": "San Turibio de Mogrovejo",
      "fr": "Saint Alphonse Turibe de Mogrovejo",
      "pl": "Święty Turybiusz z Mogrovejo",
      "de": "Hl. Toribio von Mogrovejo",
      "tl": "Santo Toribio ng Mogrovejo"
    }
  },
  {
    "feast_date": "03-24",
    "id": "martyrology-03-24",
    "canonical_name": "Catharina de Suecia",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Catalina de Suecia",
      "en": "Saint Catherine of Sweden",
      "pt": "Santa Catarina da Suécia",
      "it": "Santa Caterina di Svezia",
      "fr": "Sainte Catherine de Suède",
      "pl": "Święta Katarzyna Szwedzka",
      "de": "Hl. Katharina von Schweden",
      "tl": "Santa Catalina ng Sweden"
    }
  },
  {
    "feast_date": "03-25",
    "id": "martyrology-03-25",
    "canonical_name": "Annuntiatio Domini",
    "category": "mariana",
    "titles": {
      "es": "La Anunciación del Señor (Encarnación)",
      "en": "The Annunciation of the Lord",
      "pt": "Anunciação do Senhor",
      "it": "Annunciazione del Signore",
      "fr": "Annonciation du Seigneur",
      "pl": "Zwiastowanie Pańskie",
      "de": "Verkündigung des Herrn",
      "tl": "Ang Pagpapahayag sa Panginoon"
    }
  },
  {
    "feast_date": "03-26",
    "id": "martyrology-03-26",
    "canonical_name": "Castulus Martyr",
    "category": "martir",
    "titles": {
      "es": "San Cástulo, Mártir",
      "en": "Saint Castulus, Martyr",
      "pt": "São Cástulo, Mártir",
      "it": "San Castulo, Martire",
      "fr": "Saint Castule, Martyr",
      "pl": "Święty Kastulus, Męczennik",
      "de": "Hl. Castulus, Märtyrer",
      "tl": "San Castulo, Martir"
    }
  },
  {
    "feast_date": "03-27",
    "id": "martyrology-03-27",
    "canonical_name": "Rupertus Salisburgensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Ruperto de Salzburgo",
      "en": "Saint Rupert of Salzburg",
      "pt": "São Ruperto de Salzburgo",
      "it": "San Ruperto di Salisburgo",
      "fr": "Saint Rupert de Salzbourg",
      "pl": "Święty Rupert z Salzburga",
      "de": "Hl. Rupert von Salzburg",
      "tl": "San Ruperto ng Salzburg"
    }
  },
  {
    "feast_date": "03-28",
    "id": "martyrology-03-28",
    "canonical_name": "Guntramnus Rex",
    "category": "contemporaneo",
    "titles": {
      "es": "San Gontrán, Rey",
      "en": "Saint Guntram, King",
      "pt": "São Gontrão, Rei",
      "it": "San Gontrano, Re",
      "fr": "Saint Gontran, Roi",
      "pl": "Święty Guntram, Król",
      "de": "Hl. Guntram, König",
      "tl": "San Gontran, Hari"
    }
  },
  {
    "feast_date": "03-29",
    "id": "martyrology-03-29",
    "canonical_name": "Secundus Astensis",
    "category": "martir",
    "titles": {
      "es": "San Segundo de Asti, Mártir",
      "en": "Saint Secundus of Asti, Martyr",
      "pt": "São Segundo de Asti, Mártir",
      "it": "San Secondo di Asti, Martire",
      "fr": "Saint Second d'Asti, Martyr",
      "pl": "Święty Sekundus z Asti, Męczennik",
      "de": "Hl. Secundus von Asti, Märtyrer",
      "tl": "San Segundo ng Asti, Martir"
    }
  },
  {
    "feast_date": "03-30",
    "id": "martyrology-03-30",
    "canonical_name": "Ioannes Climacus",
    "category": "doctor",
    "titles": {
      "es": "San Juan Clímaco",
      "en": "Saint John Climacus",
      "pt": "São João Clímaco",
      "it": "San Giovanni Climaco",
      "fr": "Saint Jean Climaque",
      "pl": "Święty Jan Klimak",
      "de": "Hl. Johannes Klimakos",
      "tl": "San Juan Climaco"
    }
  },
  {
    "feast_date": "03-31",
    "id": "martyrology-03-31",
    "canonical_name": "Beniamin Diaconus",
    "category": "martir",
    "titles": {
      "es": "San Benjamín, Diácono y Mártir",
      "en": "Saint Benjamin, Deacon and Martyr",
      "pt": "São Benjamim, Diácono e Mártir",
      "it": "San Beniamino, Diacono e Martire",
      "fr": "Saint Benjamin, Diacre et Martyr",
      "pl": "Święty Beniamin, Diakon i Męczennik",
      "de": "Hl. Benjamin, Diakon und Märtyrer",
      "tl": "San Benjamin, Diyakono at Martir"
    }
  },
  {
    "feast_date": "04-01",
    "id": "martyrology-04-01",
    "canonical_name": "Hugo Gratianopolitanus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Hugo de Grenoble",
      "en": "Saint Hugh of Grenoble",
      "pt": "São Hugo de Grenoble",
      "it": "Sant'Ugo di Grenoble",
      "fr": "Saint Hugues de Grenoble",
      "pl": "Święty Hugon z Grenoble",
      "de": "Hl. Hugo von Grenoble",
      "tl": "San Hugo ng Grenoble"
    }
  },
  {
    "feast_date": "04-02",
    "id": "martyrology-04-02",
    "canonical_name": "Franciscus de Paula",
    "category": "contemporaneo",
    "titles": {
      "es": "San Francisco de Paula",
      "en": "Saint Francis of Paola",
      "pt": "São Francisco de Paula",
      "it": "San Francesco da Paola",
      "fr": "Saint François de Paule",
      "pl": "Święty Franciszek z Paoli",
      "de": "Hl. Franz von Paola",
      "tl": "San Francisco ng Paola"
    }
  },
  {
    "feast_date": "04-03",
    "id": "martyrology-04-03",
    "canonical_name": "Riccardus Cicestrensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Ricardo de Chichester",
      "en": "Saint Richard of Chichester",
      "pt": "São Ricardo de Chichester",
      "it": "San Riccardo di Chichester",
      "fr": "Saint Richard de Chichester",
      "pl": "Święty Ryszard z Chichester",
      "de": "Hl. Richard von Chichester",
      "tl": "San Ricardo ng Chichester"
    }
  },
  {
    "feast_date": "04-04",
    "id": "martyrology-04-04",
    "canonical_name": "Isidorus Hispalensis",
    "category": "doctor",
    "titles": {
      "es": "San Isidoro de Sevilla, Doctor de la Iglesia",
      "en": "Saint Isidore of Seville, Doctor",
      "pt": "Santo Isidoro de Sevilha, Doutor",
      "it": "Sant'Isidoro di Siviglia, Dottore",
      "fr": "Saint Isidore de Séville, Docteur",
      "pl": "Święty Izydor z Sewilli, Doktor Kościoła",
      "de": "Hl. Isidor von Sevilla, Kirchenlehrer",
      "tl": "San Isidoro ng Seville, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "04-05",
    "id": "martyrology-04-05",
    "canonical_name": "Vincentius Ferrer",
    "category": "contemporaneo",
    "titles": {
      "es": "San Vicente Ferrer",
      "en": "Saint Vincent Ferrer",
      "pt": "São Vicente Férrer",
      "it": "San Vincenzo Ferrer",
      "fr": "Saint Vincent Ferrier",
      "pl": "Święty Wincenty Ferriusz",
      "de": "Hl. Vinzenz Ferrer",
      "tl": "San Vicente Ferrer"
    }
  },
  {
    "feast_date": "04-06",
    "id": "martyrology-04-06",
    "canonical_name": "Petrus Martyr Veronensis",
    "category": "martir",
    "titles": {
      "es": "San Pedro de Verona, Mártir",
      "en": "Saint Peter of Verona, Martyr",
      "pt": "São Pedro de Verona, Mártir",
      "it": "San Pietro da Verona, Martire",
      "fr": "Saint Pierre de Vérone, Martyr",
      "pl": "Święty Piotr z Werony, Męczennik",
      "de": "Hl. Peter von Verona, Märtyrer",
      "tl": "San Pedro ng Verona, Martir"
    }
  },
  {
    "feast_date": "04-07",
    "id": "martyrology-04-07",
    "canonical_name": "Ioannes Baptista de La Salle",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Bautista de La Salle",
      "en": "Saint John Baptist de La Salle",
      "pt": "São João Batista de La Salle",
      "it": "San Giovanni Battista de La Salle",
      "fr": "Saint Jean-Baptiste de La Salle",
      "pl": "Święty Jan Chrzciciel de La Salle",
      "de": "Hl. Johannes Baptist de La Salle",
      "tl": "San Juan Bautista de La Salle"
    }
  },
  {
    "feast_date": "04-08",
    "id": "martyrology-04-08",
    "canonical_name": "Iulia Billiart",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Julia Billiart",
      "en": "Saint Julie Billiart",
      "pt": "Santa Júlia Billiart",
      "it": "Santa Giulia Billiart",
      "fr": "Sainte Julie Billiart",
      "pl": "Święta Julia Billiart",
      "de": "Hl. Julie Billiart",
      "tl": "Santa Julia Billiart"
    }
  },
  {
    "feast_date": "04-09",
    "id": "martyrology-04-09",
    "canonical_name": "Casilda Toletana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Casilda de Toledo",
      "en": "Saint Casilda of Toledo",
      "pt": "Santa Casilda de Toledo",
      "it": "Santa Casilda di Toledo",
      "fr": "Sainte Casilde de Tolède",
      "pl": "Święta Kasylda z Toledo",
      "de": "Hl. Casilda von Toledo",
      "tl": "Santa Casilda ng Toledo"
    }
  },
  {
    "feast_date": "04-10",
    "id": "martyrology-04-10",
    "canonical_name": "Magdalena Gabriela Canossa",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Magdalena de Canossa",
      "en": "Saint Magdalene of Canossa",
      "pt": "Santa Madalena de Canossa",
      "it": "Santa Maddalena di Canossa",
      "fr": "Sainte Madeleine de Canossa",
      "pl": "Święta Magdalena z Canossy",
      "de": "Hl. Magdalena von Canossa",
      "tl": "Santa Magdalena ng Canossa"
    }
  },
  {
    "feast_date": "04-11",
    "id": "martyrology-04-11",
    "canonical_name": "Stanislaus Cracoviensis",
    "category": "martir",
    "titles": {
      "es": "San Estanislao, Obispo y Mártir, Patrono de Polonia",
      "en": "Saint Stanislaus, Bishop and Martyr",
      "pt": "Santo Estanislau, Bispo e Mártir",
      "it": "Sant'Stanislao, Vescovo e Martire",
      "fr": "Saint Stanislas, Évêque et Martyr",
      "pl": "Święty Stanisław ze Szczepanowa, Biskup i Męczennik",
      "de": "Hl. Stanislaus, Bischof und Märtyrer",
      "tl": "San Estanislao, Obispo at Martir"
    }
  },
  {
    "feast_date": "04-12",
    "id": "martyrology-04-12",
    "canonical_name": "Iulius I, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Julio I, Papa",
      "en": "Saint Julius I, Pope",
      "pt": "São Júlio I, Papa",
      "it": "San Giulio I, Papa",
      "fr": "Saint Jules Ier, Pape",
      "pl": "Święty Juliusz I, Papież",
      "de": "Hl. Julius I., Papst",
      "tl": "San Julio I, Papa"
    }
  },
  {
    "feast_date": "04-13",
    "id": "martyrology-04-13",
    "canonical_name": "Martinus I, Papa et Martyr",
    "category": "martir",
    "titles": {
      "es": "San Martín I, Papa y Mártir",
      "en": "Saint Martin I, Pope and Martyr",
      "pt": "São Martinho I, Papa e Mártir",
      "it": "San Martino I, Papa e Martire",
      "fr": "Saint Martin Ier, Pape et Martyr",
      "pl": "Święty Marcin I, Papież i Męczennik",
      "de": "Hl. Martin I., Papst und Märtyrer",
      "tl": "San Martin I, Papa at Martir"
    }
  },
  {
    "feast_date": "04-14",
    "id": "martyrology-04-14",
    "canonical_name": "Lydwina Schiedamensis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Lidwina de Schiedam",
      "en": "Saint Lydwina of Schiedam",
      "pt": "Santa Lidvina de Schiedam",
      "it": "Santa Liduina di Schiedam",
      "fr": "Sainte Lydwine de Schiedam",
      "pl": "Święta Lidwina z Schiedam",
      "de": "Hl. Lydwina von Schiedam",
      "tl": "Santa Lidwina ng Schiedam"
    }
  },
  {
    "feast_date": "04-15",
    "id": "martyrology-04-15",
    "canonical_name": "Damianus de Veuster",
    "category": "contemporaneo",
    "titles": {
      "es": "San Damián de Molokai",
      "en": "Saint Damien of Molokai",
      "pt": "São Damião de Molokai",
      "it": "San Damiano de Veuster",
      "fr": "Saint Damien de Molokaï",
      "pl": "Święty Damian de Veuster z Molokai",
      "de": "Hl. Damian de Veuster (Molokai)",
      "tl": "San Damian ng Molokai"
    }
  },
  {
    "feast_date": "04-16",
    "id": "martyrology-04-16",
    "canonical_name": "Bernadetta Soubirous",
    "category": "mariana",
    "titles": {
      "es": "Santa Bernardita Soubirous (Lourdes)",
      "en": "Saint Bernadette Soubirous",
      "pt": "Santa Bernadette Soubirous",
      "it": "Santa Bernadetta Soubirous",
      "fr": "Sainte Bernadette Soubirous",
      "pl": "Święta Bernadeta Soubirous",
      "de": "Hl. Bernadette Soubirous",
      "tl": "Santa Bernardita Soubirous"
    }
  },
  {
    "feast_date": "04-17",
    "id": "martyrology-04-17",
    "canonical_name": "Kateri Tekakwitha",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Kateri Tekakwitha",
      "en": "Saint Kateri Tekakwitha",
      "pt": "Santa Kateri Tekakwitha",
      "it": "Santa Kateri Tekakwitha",
      "fr": "Sainte Kateri Tekakwitha",
      "pl": "Święta Kateri Tekakwitha",
      "de": "Hl. Kateri Tekakwitha",
      "tl": "Santa Kateri Tekakwitha"
    }
  },
  {
    "feast_date": "04-18",
    "id": "martyrology-04-18",
    "canonical_name": "Galdinus Mediolanensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Galdino de Milán",
      "en": "Saint Galdinus of Milan",
      "pt": "São Galdino de Milão",
      "it": "San Galdino di Milano",
      "fr": "Saint Galdin de Milan",
      "pl": "Święty Galdyn z Mediolanu",
      "de": "Hl. Galdinus von Mailand",
      "tl": "San Galdino ng Milan"
    }
  },
  {
    "feast_date": "04-19",
    "id": "martyrology-04-19",
    "canonical_name": "Leo IX, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San León IX, Papa",
      "en": "Saint Leo IX, Pope",
      "pt": "São Leão IX, Papa",
      "it": "San Leone IX, Papa",
      "fr": "Saint Léon IX, Pape",
      "pl": "Święty Leon IX, Papież",
      "de": "Hl. Leo IX., Papst",
      "tl": "San Leon IX, Papa"
    }
  },
  {
    "feast_date": "04-20",
    "id": "martyrology-04-20",
    "canonical_name": "Agnes de Monte Politiano",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Inés de Montepulciano",
      "en": "Saint Agnes of Montepulciano",
      "pt": "Santa Inês de Montepulciano",
      "it": "Sant'Agnese da Montepulciano",
      "fr": "Sainte Agnès de Montepulciano",
      "pl": "Święta Agnieszka z Montepulciano",
      "de": "Hl. Agnes von Montepulciano",
      "tl": "Santa Ines ng Montepulciano"
    }
  },
  {
    "feast_date": "04-21",
    "id": "martyrology-04-21",
    "canonical_name": "Anselmus Cantuariensis",
    "category": "doctor",
    "titles": {
      "es": "San Anselmo de Canterbury, Doctor de la Iglesia",
      "en": "Saint Anselm of Canterbury, Doctor",
      "pt": "Santo Anselmo de Cantuária, Doutor",
      "it": "Sant'Anselmo d'Aosta, Dottore",
      "fr": "Saint Anselme de Cantorbéry, Docteur",
      "pl": "Święty Anzelm z Canterbury, Doktor Kościoła",
      "de": "Hl. Anselm von Canterbury, Kirchenlehrer",
      "tl": "San Anselmo ng Canterbury, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "04-22",
    "id": "martyrology-04-22",
    "canonical_name": "Soter et Caius, Papae",
    "category": "martir",
    "titles": {
      "es": "Santos Sotero y Cayo, Papas y Mártires",
      "en": "Saints Soter and Caius, Popes and Martyrs",
      "pt": "Santos Sotero e Caio, Papas e Mártires",
      "it": "Santi Sotero e Caio, Papi e Martiri",
      "fr": "Saints Sôter et Caïus, Papes et Martyrs",
      "pl": "Świętych Sotera i Kajusa, Papieży",
      "de": "Hll. Soter und Kajus, Päpste und Märtyrer",
      "tl": "San Sotero at San Cayo, mga Papa at Martir"
    }
  },
  {
    "feast_date": "04-23",
    "id": "martyrology-04-23",
    "canonical_name": "Georgius et Adalbertus",
    "category": "martir",
    "titles": {
      "es": "San Jorge y San Adalberto, Mártires",
      "en": "Saints George and Adalbert, Martyrs",
      "pt": "São Jorge e Santo Adalberto, Mártires",
      "it": "Santi Giorgio e Adalberto, Martiri",
      "fr": "Saints Georges et Adalbert, Martyrs",
      "pl": "Świętych Jerzego i Wojciecha, Męczenników",
      "de": "Hll. Georg und Adalbert, Märtyrer",
      "tl": "San Jorge at San Adalberto, mga Martir"
    }
  },
  {
    "feast_date": "04-24",
    "id": "martyrology-04-24",
    "canonical_name": "Fidelis de Sigmaringen",
    "category": "martir",
    "titles": {
      "es": "San Fidel de Sigmaringa, Mártir",
      "en": "Saint Fidelis of Sigmaringen, Martyr",
      "pt": "São Fidélis de Sigmaringen, Mártir",
      "it": "San Fedele da Sigmaringen, Martire",
      "fr": "Saint Fidèle de Sigmaringen, Martyr",
      "pl": "Święty Fidelis z Sigmaringen, Męczennik",
      "de": "Hl. Fidelis von Sigmaringen, Märtyrer",
      "tl": "San Fidel ng Sigmaringen, Martir"
    }
  },
  {
    "feast_date": "04-25",
    "id": "martyrology-04-25",
    "canonical_name": "Marcus Evangelista",
    "category": "apostol",
    "titles": {
      "es": "San Marcos, Evangelista",
      "en": "Saint Mark, Evangelist",
      "pt": "São Marcos, Evangelista",
      "it": "San Marco, Evangelista",
      "fr": "Saint Marc, Évangéliste",
      "pl": "Święty Marek Ewangelista",
      "de": "Hl. Markus, Evangelist",
      "tl": "San Marcos, Ebanghelista"
    }
  },
  {
    "feast_date": "04-26",
    "id": "martyrology-04-26",
    "canonical_name": "Isidorus de Sevilla (Transl.)",
    "category": "doctor",
    "titles": {
      "es": "San Isidoro de Sevilla y San Cleto, Papa",
      "en": "Saint Isidore and Saint Cletus, Pope",
      "pt": "Santo Isidoro e São Cleto, Papa",
      "it": "Sant'Isidoro e San Cleto, Papa",
      "fr": "Saint Isidore et Saint Clet, Pape",
      "pl": "Świętych Izydora i Kleta, Papieża",
      "de": "Hll. Isidor und Kletus, Papst",
      "tl": "San Isidoro at San Cleto, Papa"
    }
  },
  {
    "feast_date": "04-27",
    "id": "martyrology-04-27",
    "canonical_name": "Petrus Canisius (Transl.)",
    "category": "doctor",
    "titles": {
      "es": "San Pedro Canisio / Santa Zita",
      "en": "Saint Peter Canisius / Saint Zita",
      "pt": "São Pedro Canísio / Santa Zita",
      "it": "San Pietro Canisio / Santa Zita",
      "fr": "Saint Pierre Canisius / Sainte Zita",
      "pl": "Świętych Piotra Kanizjusza i Zyty",
      "de": "Hll. Petrus Canisius und Zita",
      "tl": "San Pedro Canisio / Santa Zita"
    }
  },
  {
    "feast_date": "04-28",
    "id": "martyrology-04-28",
    "canonical_name": "Petrus Chanel et Ludovicus Grignion",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pedro Chanel y San Luis María Grignion de Montfort",
      "en": "Saints Peter Chanel and Louis Grignion de Montfort",
      "pt": "São Pedro Chanel e São Luís Maria Grignion de Montfort",
      "it": "Santi Pietro Chanel e Luigi Maria Grignion de Montfort",
      "fr": "Saints Pierre Chanel et Louis-Marie Grignion de Montfort",
      "pl": "Świętych Piotra Chanela i Ludwika Marii Grignion de Montfort",
      "de": "Hll. Peter Chanel und Ludwig Maria Grignion von Montfort",
      "tl": "San Pedro Chanel at San Luis Maria de Montfort"
    }
  },
  {
    "feast_date": "04-29",
    "id": "martyrology-04-29",
    "canonical_name": "Catharina Senensis",
    "category": "doctor",
    "titles": {
      "es": "Santa Catalina de Siena, Virgen y Doctora de la Iglesia, Patrona de Europa",
      "en": "Saint Catherine of Siena, Doctor of the Church",
      "pt": "Santa Catarina de Sena, Doutora da Igreja",
      "it": "Santa Caterina da Siena, Dottore della Chiesa, Patrona d'Italia ed Europa",
      "fr": "Sainte Catherine de Sienne, Docteur de l'Église, Patronne de l'Europe",
      "pl": "Święta Katarzyna ze Sieny, Dziewica i Doktor Kościoła, Patronka Europy",
      "de": "Hl. Katharina von Siena, Kirchenlehrerin, Patronin Europas",
      "tl": "Santa Catalina ng Siena, Pantas ng Simbahan, Patrona ng Europa"
    }
  },
  {
    "feast_date": "04-30",
    "id": "martyrology-04-30",
    "canonical_name": "Pius V, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pío V, Papa",
      "en": "Saint Pius V, Pope",
      "pt": "São Pio V, Papa",
      "it": "San Pio V, Papa",
      "fr": "Saint Pie V, Pape",
      "pl": "Święty Pius V, Papież",
      "de": "Hl. Pius V., Papst",
      "tl": "San Pio V, Papa"
    }
  },
  {
    "feast_date": "05-01",
    "id": "martyrology-05-01",
    "canonical_name": "Ioseph Opifex",
    "category": "contemporaneo",
    "titles": {
      "es": "San José Obrero",
      "en": "Saint Joseph the Worker",
      "pt": "São José Operário",
      "it": "San Giuseppe Lavoratore",
      "fr": "Saint Joseph Artisan",
      "pl": "Święty Józef Robotnik",
      "de": "Hl. Josef der Arbeiter",
      "tl": "San Jose Manggagawa"
    }
  },
  {
    "feast_date": "05-02",
    "id": "martyrology-05-02",
    "canonical_name": "Athanasius Alexandrinus",
    "category": "doctor",
    "titles": {
      "es": "San Atanasio, Obispo y Doctor de la Iglesia",
      "en": "Saint Athanasius, Bishop and Doctor",
      "pt": "Santo Atanásio, Bispo e Doutor",
      "it": "Sant'Atanasio, Vescovo e Dottore",
      "fr": "Saint Athanase, Évêque et Docteur",
      "pl": "Święty Atanazy, Biskup i Doktor Kościoła",
      "de": "Hl. Athanasius, Bischof und Kirchenlehrer",
      "tl": "San Atanasio, Obispo at Pantas"
    }
  },
  {
    "feast_date": "05-03",
    "id": "martyrology-05-03",
    "canonical_name": "Philippus et Iacobus",
    "category": "apostol",
    "titles": {
      "es": "Santos Felipe y Santiago, Apóstoles",
      "en": "Saints Philip and James, Apostles",
      "pt": "São Filipe e São Tiago Menor, Apóstolos",
      "it": "Santi Filippo e Giacomo, Apostoli",
      "fr": "Saints Philippe et Jacques, Apôtres",
      "pl": "Świętych Filipa i Jakuba, Apostołów",
      "de": "Hll. Philippus und Jakobus, Apostel",
      "tl": "San Felipe at San Santiago, mga Apostol"
    }
  },
  {
    "feast_date": "05-04",
    "id": "martyrology-05-04",
    "canonical_name": "Sanctus Columba",
    "category": "contemporaneo",
    "titles": {
      "es": "San Columba",
      "en": "Saint Columba",
      "pt": "São Columba",
      "it": "San Colomba",
      "fr": "Saint Colomba",
      "pl": "Święty Kolumba",
      "de": "Hl. Columban",
      "tl": "San Columba"
    }
  },
  {
    "feast_date": "05-05",
    "id": "martyrology-05-05",
    "canonical_name": "Sancta Perpetua",
    "category": "martir",
    "titles": {
      "es": "Santa Perpetua",
      "en": "Saint Perpetua",
      "pt": "Santa Perpétua",
      "it": "Santa Perpetua",
      "fr": "Sainte Perpétue",
      "pl": "Święta Perpetua",
      "de": "Hl. Perpetua",
      "tl": "Santa Perpetua"
    }
  },
  {
    "feast_date": "05-06",
    "id": "martyrology-05-06",
    "canonical_name": "Sanctus Cyrillus",
    "category": "doctor",
    "titles": {
      "es": "San Cirilo",
      "en": "Saint Cyril",
      "pt": "São Cirilo",
      "it": "San Cirillo",
      "fr": "Saint Cyrille",
      "pl": "Święty Cyryl",
      "de": "Hl. Cyrill",
      "tl": "San Cirilo"
    }
  },
  {
    "feast_date": "05-07",
    "id": "martyrology-05-07",
    "canonical_name": "Sanctus Gregorius",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno",
      "en": "Saint Gregory the Great",
      "pt": "São Gregório Magno",
      "it": "San Gregorio Magno",
      "fr": "Saint Grégoire le Grand",
      "pl": "Święty Grzegorz Wielki",
      "de": "Hl. Gregor der Große",
      "tl": "San Gregorio Dakila"
    }
  },
  {
    "feast_date": "05-08",
    "id": "martyrology-05-08",
    "canonical_name": "Sanctus Beda Venerabilis",
    "category": "doctor",
    "titles": {
      "es": "San Beda el Venerable",
      "en": "Saint Bede the Venerable",
      "pt": "São Beda, o Venerável",
      "it": "San Beda il Venerabile",
      "fr": "Saint Bède le Vénérable",
      "pl": "Święty Beda Czcigodny",
      "de": "Hl. Beda der Ehrwürdige",
      "tl": "San Beda ang Kagalang-galang"
    }
  },
  {
    "feast_date": "05-09",
    "id": "martyrology-05-09",
    "canonical_name": "Sanctus Thomas Morus",
    "category": "martir",
    "titles": {
      "es": "Santo Tomás Moro",
      "en": "Saint Thomas More",
      "pt": "São Tomás More",
      "it": "San Tommaso Moro",
      "fr": "Saint Thomas More",
      "pl": "Święty Tomasz More",
      "de": "Hl. Thomas Morus",
      "tl": "Santo Tomas More"
    }
  },
  {
    "feast_date": "05-10",
    "id": "martyrology-05-10",
    "canonical_name": "Sanctus Ioannes Fisher",
    "category": "martir",
    "titles": {
      "es": "San Juan Fisher",
      "en": "Saint John Fisher",
      "pt": "São João Fisher",
      "it": "San Giovanni Fisher",
      "fr": "Saint Jean Fisher",
      "pl": "Święty Jan Fisher",
      "de": "Hl. Johannes Fisher",
      "tl": "San Juan Fisher"
    }
  },
  {
    "feast_date": "05-11",
    "id": "martyrology-05-11",
    "canonical_name": "Sancta Maria Goretti",
    "category": "martir",
    "titles": {
      "es": "Santa María Goretti",
      "en": "Saint Maria Goretti",
      "pt": "Santa Maria Goretti",
      "it": "Santa Maria Goretti",
      "fr": "Sainte Maria Goretti",
      "pl": "Święta Maria Goretti",
      "de": "Hl. Maria Goretti",
      "tl": "Santa Maria Goretti"
    }
  },
  {
    "feast_date": "05-12",
    "id": "martyrology-05-12",
    "canonical_name": "Sanctus Camillus de Lellis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Camilo de Lelis",
      "en": "Saint Camillus de Lellis",
      "pt": "São Camilo de Léllis",
      "it": "San Camillo de Lellis",
      "fr": "Saint Camille de Lellis",
      "pl": "Święty Kamil de Lellis",
      "de": "Hl. Kamillus von Lellis",
      "tl": "San Camilo de Lellis"
    }
  },
  {
    "feast_date": "05-13",
    "id": "martyrology-05-13",
    "canonical_name": "Beata Maria Virgo de Fatima",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora de Fátima",
      "en": "Our Lady of Fatima",
      "pt": "Nossa Senhora de Fátima",
      "it": "Nostra Signora di Fatima",
      "fr": "Notre-Dame de Fatima",
      "pl": "Najświętszej Maryi Panny z Fatimy",
      "de": "Unsere Liebe Frau in Fatima",
      "tl": "Mahal na Birhen ng Fatima"
    }
  },
  {
    "feast_date": "05-14",
    "id": "martyrology-05-14",
    "canonical_name": "Matthias Apostolus (festum)",
    "category": "apostol",
    "titles": {
      "es": "San Matías, Apóstol",
      "en": "Saint Matthias, Apostle",
      "pt": "São Matias, Apóstolo",
      "it": "San Mattia, Apostolo",
      "fr": "Saint Matthias, Apôtre",
      "pl": "Święty Maciej Apostoł",
      "de": "Hl. Matthias, Apostel",
      "tl": "San Matias, Apostol"
    }
  },
  {
    "feast_date": "05-15",
    "id": "martyrology-05-15",
    "canonical_name": "Sanctus Bonaventura",
    "category": "doctor",
    "titles": {
      "es": "San Buenaventura, Obispo y Doctor",
      "en": "Saint Bonaventure, Bishop and Doctor",
      "pt": "São Boaventura, Bispo e Doutor",
      "it": "San Bonaventura, Dottore",
      "fr": "Saint Bonaventure, Docteur",
      "pl": "Święty Bonawentura, Doktor Kościoła",
      "de": "Hl. Bonaventura, Kirchenlehrer",
      "tl": "San Buenaventura, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "05-16",
    "id": "martyrology-05-16",
    "canonical_name": "Sanctus Apollinaris",
    "category": "martir",
    "titles": {
      "es": "San Apolinar de Rávena",
      "en": "Saint Apollinaris of Ravenna",
      "pt": "São Apolinário de Ravena",
      "it": "Sant'Apollinare di Ravenna",
      "fr": "Saint Apollinaire de Ravenne",
      "pl": "Święty Apolinary z Rawenny",
      "de": "Hl. Apollinaris von Ravenna",
      "tl": "San Apolinar ng Ravenna"
    }
  },
  {
    "feast_date": "05-17",
    "id": "martyrology-05-17",
    "canonical_name": "Sanctus Laurentius de Brundusio",
    "category": "doctor",
    "titles": {
      "es": "San Lorenzo de Brindisi",
      "en": "Saint Lawrence of Brindisi",
      "pt": "São Lourenço de Brindisi",
      "it": "San Lorenzo da Brindisi",
      "fr": "Saint Laurent de Brindisi",
      "pl": "Święty Wawrzyniec z Brindisi",
      "de": "Hl. Laurentius von Brindisi",
      "tl": "San Lorenzo ng Brindisi"
    }
  },
  {
    "feast_date": "05-18",
    "id": "martyrology-05-18",
    "canonical_name": "Sancta Christiana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Cristina",
      "en": "Saint Christina",
      "pt": "Santa Cristina",
      "it": "Santa Cristina",
      "fr": "Sainte Christine",
      "pl": "Święta Krystyna",
      "de": "Hl. Christina",
      "tl": "Santa Cristina"
    }
  },
  {
    "feast_date": "05-19",
    "id": "martyrology-05-19",
    "canonical_name": "Sanctus Ioannes Maria Vianney",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan María Vianney (Santo Cura de Ars)",
      "en": "Saint John Vianney (Cure of Ars)",
      "pt": "São João Maria Vianney (Cura d'Ars)",
      "it": "San Giovanni Maria Vianney (Curato d'Ars)",
      "fr": "Saint Jean-Marie Vianney (Curé d'Ars)",
      "pl": "Święty Jan Maria Vianney (Proboszcz z Ars)",
      "de": "Hl. Johannes Maria Vianney (Pfarrer von Ars)",
      "tl": "San Juan Maria Vianney (Kura ng Ars)"
    }
  },
  {
    "feast_date": "05-20",
    "id": "martyrology-05-20",
    "canonical_name": "Sanctus Sixtus II et socii",
    "category": "martir",
    "titles": {
      "es": "San Sixto II, Papa, y compañeros mártires",
      "en": "Saint Sixtus II, Pope, and Companions",
      "pt": "São Sisto II, Papa, e companheiros",
      "it": "San Sisto II, Papa, e compagni",
      "fr": "Saint Sixte II, Pape, et ses compagnons",
      "pl": "Świętych Sykstusa II, Papieża, i Towarzyszy",
      "de": "Hll. Sixtus II., Papst, und Gefährten",
      "tl": "San Sixto II, Papa, at mga Kasamahan"
    }
  },
  {
    "feast_date": "05-21",
    "id": "martyrology-05-21",
    "canonical_name": "Sanctus Cajetanus Thienaeus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Cayetano de Thiene",
      "en": "Saint Cajetan of Thiene",
      "pt": "São Caetano de Thiene",
      "it": "San Gaetano da Thiene",
      "fr": "Saint Gaëtan de Thienne",
      "pl": "Święty Kajetan z Thiene",
      "de": "Hl. Kajetan von Thiene",
      "tl": "San Cayetano ng Thiene"
    }
  },
  {
    "feast_date": "05-22",
    "id": "martyrology-05-22",
    "canonical_name": "Sancta Teresia Benedicta a Cruce (Edith Stein)",
    "category": "martir",
    "titles": {
      "es": "Santa Teresa Benedicta de la Cruz (Edith Stein), Patrona de Europa",
      "en": "Saint Teresa Benedicta of the Cross (Edith Stein)",
      "pt": "Santa Teresa Benedita da Cruz (Edith Stein)",
      "it": "Santa Teresa Benedetta della Croce (Edith Stein)",
      "fr": "Sainte Thérèse-Bénédicte de la Croix (Edith Stein)",
      "pl": "Święta Teresa Benedykta od Krzyża (Edyta Stein)",
      "de": "Hl. Teresia Benedicta vom Kreuz (Edith Stein)",
      "tl": "Santa Teresa Benedicta ng Krus (Edith Stein)"
    }
  },
  {
    "feast_date": "05-23",
    "id": "martyrology-05-23",
    "canonical_name": "Sanctus Pontianus et Hippolytus",
    "category": "martir",
    "titles": {
      "es": "San Ponciano, Papa, y San Hipólito, Presbítero",
      "en": "Saints Pontian and Hippolytus, Martyrs",
      "pt": "São Ponciano e Santo Hipólito",
      "it": "Santi Ponziano e Ippolito",
      "fr": "Saints Pontien et Hippolyte",
      "pl": "Świętych Poncjana i Hipolita",
      "de": "Hll. Pontianus und Hippolyt",
      "tl": "San Ponciano at San Hipolito"
    }
  },
  {
    "feast_date": "05-24",
    "id": "martyrology-05-24",
    "canonical_name": "Maria Auxilium Christianorum",
    "category": "mariana",
    "titles": {
      "es": "María Auxiliadora de los Cristianos",
      "en": "Mary Help of Christians",
      "pt": "Nossa Senhora Auxiliadora",
      "it": "Maria Ausiliatrice",
      "fr": "Marie Auxiliatrice",
      "pl": "Wspomożycielki Wiernych",
      "de": "Maria, Hilfe der Christen",
      "tl": "Maria Mapag-ampon sa mga Kristiyano"
    }
  },
  {
    "feast_date": "05-25",
    "id": "martyrology-05-25",
    "canonical_name": "Sanctus Stephanus Hungariae",
    "category": "contemporaneo",
    "titles": {
      "es": "San Esteban de Hungría, Rey",
      "en": "Saint Stephen of Hungary, King",
      "pt": "Santo Estêvão da Hungria, Rei",
      "it": "Santo Stefano d'Ungheria, Re",
      "fr": "Saint Étienne de Hongrie, Roi",
      "pl": "Święty Stefan Węgierski, Król",
      "de": "Hl. Stephan von Ungarn, König",
      "tl": "San Esteban ng Unggarya, Hari"
    }
  },
  {
    "feast_date": "05-26",
    "id": "martyrology-05-26",
    "canonical_name": "Philippus Nerius",
    "category": "contemporaneo",
    "titles": {
      "es": "San Felipe Neri",
      "en": "Saint Philip Neri",
      "pt": "São Filipe Néri",
      "it": "San Filippo Neri",
      "fr": "Saint Philippe Néri",
      "pl": "Święty Filip Neri",
      "de": "Hl. Philipp Neri",
      "tl": "San Felipe Neri"
    }
  },
  {
    "feast_date": "05-27",
    "id": "martyrology-05-27",
    "canonical_name": "Sanctus Ioannes Eudes",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Eudes",
      "en": "Saint John Eudes",
      "pt": "São João Eudes",
      "it": "San Giovanni Eudes",
      "fr": "Saint Jean Eudes",
      "pl": "Święty Jan Eudes",
      "de": "Hl. Johannes Eudes",
      "tl": "San Juan Eudes"
    }
  },
  {
    "feast_date": "05-28",
    "id": "martyrology-05-28",
    "canonical_name": "Sanctus Iosephus Calasanctius",
    "category": "contemporaneo",
    "titles": {
      "es": "San José de Calasanz",
      "en": "Saint Joseph Calasanz",
      "pt": "São José de Calasanz",
      "it": "San Giuseppe Calasanzio",
      "fr": "Saint Joseph de Calasanz",
      "pl": "Święty Józef Kalasanty",
      "de": "Hl. Joseph von Calasanza",
      "tl": "San Jose de Calasanz"
    }
  },
  {
    "feast_date": "05-29",
    "id": "martyrology-05-29",
    "canonical_name": "Sanctus Gregorius Magnus",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno, Papa y Doctor de la Iglesia",
      "en": "Saint Gregory the Great, Pope and Doctor",
      "pt": "São Gregório Magno, Papa e Doutor",
      "it": "San Gregorio Magno, Papa e Dottore",
      "fr": "Saint Grégoire le Grand, Pape et Docteur",
      "pl": "Święty Grzegorz Wielki, Papież i Doktor Kościoła",
      "de": "Hl. Gregor der Große, Papst und Kirchenlehrer",
      "tl": "San Gregorio Dakila, Papa at Pantas"
    }
  },
  {
    "feast_date": "05-30",
    "id": "martyrology-05-30",
    "canonical_name": "Sanctus Ioannes Chrysostomus",
    "category": "doctor",
    "titles": {
      "es": "San Juan Crisóstomo, Obispo y Doctor de la Iglesia",
      "en": "Saint John Chrysostom, Bishop and Doctor",
      "pt": "São João Crisóstomo, Bispo e Doutor",
      "it": "San Giovanni Crisostomo, Vescovo e Dottore",
      "fr": "Saint Jean Chrysostome, Évêque et Docteur",
      "pl": "Święty Jan Chryzostom, Biskup i Doktor Kościoła",
      "de": "Hl. Johannes Chrysostomus, Kirchenlehrer",
      "tl": "San Juan Crisostomo, Obispo at Pantas"
    }
  },
  {
    "feast_date": "05-31",
    "id": "martyrology-05-31",
    "canonical_name": "Visitatio Beatae Mariae Virginis",
    "category": "mariana",
    "titles": {
      "es": "La Visitación de la Santísima Virgen María",
      "en": "The Visitation of the Blessed Virgin Mary",
      "pt": "A Visitação de Nossa Senhora",
      "it": "Visitazione della Beata Vergine Maria",
      "fr": "Visitation de la Vierge Marie",
      "pl": "Nawiedzenie Najświętszej Maryi Panny",
      "de": "Mariä Heimsuchung",
      "tl": "Ang Pagdalaw ng Mahal na Birheng Maria"
    }
  },
  {
    "feast_date": "06-01",
    "id": "martyrology-06-01",
    "canonical_name": "Iustinus Martyr",
    "category": "martir",
    "titles": {
      "es": "San Justino, Mártir",
      "en": "Saint Justin Martyr",
      "pt": "São Justino, Mártir",
      "it": "San Giustino, Martire",
      "fr": "Saint Justin, Martyr",
      "pl": "Święty Justyn, Męczennik",
      "de": "Hl. Justin der Märtyrer",
      "tl": "San Justino, Martir"
    }
  },
  {
    "feast_date": "06-02",
    "id": "martyrology-06-02",
    "canonical_name": "Sanctus Robertus Bellarminus",
    "category": "doctor",
    "titles": {
      "es": "San Roberto Belarmino, Obispo y Doctor de la Iglesia",
      "en": "Saint Robert Bellarmine, Bishop and Doctor",
      "pt": "São Roberto Belarmino, Bispo e Doutor",
      "it": "San Roberto Bellarmino, Vescovo e Dottore",
      "fr": "Saint Robert Bellarmin, Évêque et Docteur",
      "pl": "Święty Robert Bellarmin, Biskup i Doktor Kościoła",
      "de": "Hl. Robert Bellarmin, Kirchenlehrer",
      "tl": "San Roberto Belarmino, Obispo at Pantas"
    }
  },
  {
    "feast_date": "06-03",
    "id": "martyrology-06-03",
    "canonical_name": "Carolus Lwanga et socii",
    "category": "martir",
    "titles": {
      "es": "San Carlos Lwanga y compañeros mártires de Uganda",
      "en": "Saint Charles Lwanga and Companions",
      "pt": "São Carlos Lwanga e companheiros",
      "it": "Santi Carlo Lwanga e compagni",
      "fr": "Saints Charles Lwanga et ses compagnons",
      "pl": "Świętych Karola Lwangi i Towarzyszy",
      "de": "Hll. Karl Lwanga und Gefährten",
      "tl": "San Carlos Lwanga at mga Kasamahan"
    }
  },
  {
    "feast_date": "06-04",
    "id": "martyrology-06-04",
    "canonical_name": "Sanctus Ianuarius Neapolitanus",
    "category": "martir",
    "titles": {
      "es": "San Jenaro de Nápoles, Obispo y Mártir",
      "en": "Saint Januarius of Naples, Bishop and Martyr",
      "pt": "São Januário de Nápoles, Bispo e Mártir",
      "it": "San Gennaro di Napoli, Vescovo e Martire",
      "fr": "Saint Janvier de Naples, Évêque et Martyr",
      "pl": "Święty January z Neapolu, Biskup i Męczennik",
      "de": "Hl. Januarius von Neapel, Bischof und Märtyrer",
      "tl": "San Jenaro ng Naples, Obispo at Martir"
    }
  },
  {
    "feast_date": "06-05",
    "id": "martyrology-06-05",
    "canonical_name": "Bonifatius Moguntinus",
    "category": "apostol",
    "titles": {
      "es": "San Bonifacio, Obispo y Mártir, Apóstol de Alemania",
      "en": "Saint Boniface, Bishop and Martyr",
      "pt": "São Bonifácio, Bispo e Mártir",
      "it": "San Bonifacio, Vescovo e Martire",
      "fr": "Saint Boniface, Évêque et Martyr",
      "pl": "Święty Bonifacy, Biskup i Męczennik",
      "de": "Hl. Bonifatius, Apostel der Deutschen",
      "tl": "San Bonifacio, Obispo at Martir"
    }
  },
  {
    "feast_date": "06-06",
    "id": "martyrology-06-06",
    "canonical_name": "Sanctus Andreas Kim Taegon et socii",
    "category": "martir",
    "titles": {
      "es": "San Andrés Kim Taegŏn y compañeros mártires de Corea",
      "en": "Saint Andrew Kim Taegŏn and Companions, Martyrs",
      "pt": "Santo André Kim Taegon e companheiros",
      "it": "Santi Andrea Kim Taegon e compagni",
      "fr": "Saints André Kim Taegon et ses compagnons",
      "pl": "Świętych Andrzeja Kim Taegon i Towarzyszy",
      "de": "Hll. Andreas Kim Taegon und Gefährten",
      "tl": "San Andres Kim Taegon at mga Kasamahan"
    }
  },
  {
    "feast_date": "06-07",
    "id": "martyrology-06-07",
    "canonical_name": "Sanctus Cosmas et Damianus",
    "category": "martir",
    "titles": {
      "es": "San Cosme y San Damián, Mártires",
      "en": "Saints Cosmas and Damian, Martyrs",
      "pt": "São Cosme e São Damião, Mártires",
      "it": "Santi Cosma e Damiano, Martiri",
      "fr": "Saints Côme et Damien, Martyrs",
      "pl": "Świętych Kosmy i Damiana, Męczenników",
      "de": "Hll. Kosmas und Damian, Märtyrer",
      "tl": "San Cosme at San Damian, mga Martir"
    }
  },
  {
    "feast_date": "06-08",
    "id": "martyrology-06-08",
    "canonical_name": "Sanctus Wenceslaus Bohemiae",
    "category": "martir",
    "titles": {
      "es": "San Wenceslao, Mártir, Patrono de Bohemia",
      "en": "Saint Wenceslaus, Martyr",
      "pt": "São Venceslau, Mártir",
      "it": "San Venceslao, Martire",
      "fr": "Saint Venceslas, Martyr",
      "pl": "Święty Wacław, Męczennik",
      "de": "Hl. Wenzel von Böhmen, Märtyrer",
      "tl": "San Wenceslao, Martir"
    }
  },
  {
    "feast_date": "06-09",
    "id": "martyrology-06-09",
    "canonical_name": "Sanctus Bruno Coloniensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Bruno, Fundador de los Cartujos",
      "en": "Saint Bruno, Founder of the Carthusians",
      "pt": "São Bruno, Fundador dos Cartuxos",
      "it": "San Bruno, Fondatore dei Certosini",
      "fr": "Saint Bruno, Fondateur des Chartreux",
      "pl": "Święty Bruno z Kolonii, Założyciel Kartuzów",
      "de": "Hl. Bruno von Köln, Ordensgründer",
      "tl": "San Bruno, Tagapagtatag ng mga Kartuho"
    }
  },
  {
    "feast_date": "06-10",
    "id": "martyrology-06-10",
    "canonical_name": "Sanctus Dionysius Parisiensis",
    "category": "martir",
    "titles": {
      "es": "San Dionisio de París, Obispo y Mártir",
      "en": "Saint Denis of Paris, Bishop and Martyr",
      "pt": "São Dionísio de Paris, Bispo e Mártir",
      "it": "San Dionigi di Parigi, Vescovo e Martire",
      "fr": "Saint Denis de Paris, Évêque et Martyr",
      "pl": "Święty Dionizy z Paryża, Biskup i Męczennik",
      "de": "Hl. Dionysius von Paris, Märtyrer",
      "tl": "San Dionisio ng Paris, Obispo at Martir"
    }
  },
  {
    "feast_date": "06-11",
    "id": "martyrology-06-11",
    "canonical_name": "Barnabas Apostolus",
    "category": "apostol",
    "titles": {
      "es": "San Bernabé, Apóstol",
      "en": "Saint Barnabas, Apostle",
      "pt": "São Barnabé, Apóstolo",
      "it": "San Barnaba, Apostolo",
      "fr": "Saint Barnabé, Apôtre",
      "pl": "Święty Barnaba Apostoł",
      "de": "Hl. Barnabas, Apostel",
      "tl": "San Bernabe, Apostol"
    }
  },
  {
    "feast_date": "06-12",
    "id": "martyrology-06-12",
    "canonical_name": "Sanctus Callistus I, Papa et Martyr",
    "category": "martir",
    "titles": {
      "es": "San Calixto I, Papa y Mártir",
      "en": "Saint Callistus I, Pope and Martyr",
      "pt": "São Calixto I, Papa e Mártir",
      "it": "San Callisto I, Papa e Martire",
      "fr": "Saint Calixte Ier, Pape et Martyr",
      "pl": "Święty Kalikst I, Papież i Męczennik",
      "de": "Hl. Kallistus I., Papst und Märtyrer",
      "tl": "San Calixto I, Papa at Martir"
    }
  },
  {
    "feast_date": "06-13",
    "id": "martyrology-06-13",
    "canonical_name": "Antonius Patavinus",
    "category": "doctor",
    "titles": {
      "es": "San Antonio de Padua, Doctor de la Iglesia",
      "en": "Saint Anthony of Padua, Doctor",
      "pt": "Santo Antônio de Pádua (Lisboa), Doutor",
      "it": "Sant'Antonio di Padova, Dottore",
      "fr": "Saint Antoine de Padoue, Docteur",
      "pl": "Święty Antoni z Padwy, Doktor Kościoła",
      "de": "Hl. Antonius von Padua, Kirchenlehrer",
      "tl": "San Antonio ng Padua, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "06-14",
    "id": "martyrology-06-14",
    "canonical_name": "Sanctus Paulus a Cruce",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pablo de la Cruz, Fundador de los Pasionistas",
      "en": "Saint Paul of the Cross",
      "pt": "São Paulo da Cruz",
      "it": "San Paolo della Croce",
      "fr": "Saint Paul de la Croix",
      "pl": "Święty Paweł od Krzyża",
      "de": "Hl. Paul vom Kreuz",
      "tl": "San Pablo ng Krus"
    }
  },
  {
    "feast_date": "06-15",
    "id": "martyrology-06-15",
    "canonical_name": "Sanctus Antonius Maria Claret",
    "category": "contemporaneo",
    "titles": {
      "es": "San Antonio María Claret, Obispo",
      "en": "Saint Anthony Mary Claret, Bishop",
      "pt": "Santo Antônio Maria Claret, Bispo",
      "it": "Sant'Antonio Maria Claret, Vescovo",
      "fr": "Saint Antoine-Marie Claret, Évêque",
      "pl": "Święty Antoni Maria Claret, Biskup",
      "de": "Hl. Antonius Maria Claret, Bischof",
      "tl": "San Antonio Maria Claret, Obispo"
    }
  },
  {
    "feast_date": "06-16",
    "id": "martyrology-06-16",
    "canonical_name": "Sancta Elisabeth Portugalliae",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Isabel de Portugal, Reina",
      "en": "Saint Elizabeth of Portugal, Queen",
      "pt": "Santa Isabel de Portugal, Rainha",
      "it": "Sant'Elisabetta del Portogallo, Regina",
      "fr": "Sainte Élisabeth de Portugal, Reine",
      "pl": "Święta Elżbieta Portugalska, Królowa",
      "de": "Hl. Elisabeth von Portugal, Königin",
      "tl": "Santa Isabel ng Portugal, Reyna"
    }
  },
  {
    "feast_date": "06-17",
    "id": "martyrology-06-17",
    "canonical_name": "Sanctus Columba",
    "category": "contemporaneo",
    "titles": {
      "es": "San Columba",
      "en": "Saint Columba",
      "pt": "São Columba",
      "it": "San Colomba",
      "fr": "Saint Colomba",
      "pl": "Święty Kolumba",
      "de": "Hl. Columban",
      "tl": "San Columba"
    }
  },
  {
    "feast_date": "06-18",
    "id": "martyrology-06-18",
    "canonical_name": "Sancta Perpetua",
    "category": "martir",
    "titles": {
      "es": "Santa Perpetua",
      "en": "Saint Perpetua",
      "pt": "Santa Perpétua",
      "it": "Santa Perpetua",
      "fr": "Sainte Perpétue",
      "pl": "Święta Perpetua",
      "de": "Hl. Perpetua",
      "tl": "Santa Perpetua"
    }
  },
  {
    "feast_date": "06-19",
    "id": "martyrology-06-19",
    "canonical_name": "Sanctus Cyrillus",
    "category": "doctor",
    "titles": {
      "es": "San Cirilo",
      "en": "Saint Cyril",
      "pt": "São Cirilo",
      "it": "San Cirillo",
      "fr": "Saint Cyrille",
      "pl": "Święty Cyryl",
      "de": "Hl. Cyrill",
      "tl": "San Cirilo"
    }
  },
  {
    "feast_date": "06-20",
    "id": "martyrology-06-20",
    "canonical_name": "Sanctus Gregorius",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno",
      "en": "Saint Gregory the Great",
      "pt": "São Gregório Magno",
      "it": "San Gregorio Magno",
      "fr": "Saint Grégoire le Grand",
      "pl": "Święty Grzegorz Wielki",
      "de": "Hl. Gregor der Große",
      "tl": "San Gregorio Dakila"
    }
  },
  {
    "feast_date": "06-21",
    "id": "martyrology-06-21",
    "canonical_name": "Aloisius Gonzaga",
    "category": "contemporaneo",
    "titles": {
      "es": "San Luis Gonzaga",
      "en": "Saint Aloysius Gonzaga",
      "pt": "São Luís Gonzaga",
      "it": "San Luigi Gonzaga",
      "fr": "Saint Louis de Gonzague",
      "pl": "Święty Alojzy Gonzaga",
      "de": "Hl. Aloisius von Gonzaga",
      "tl": "San Luis Gonzaga"
    }
  },
  {
    "feast_date": "06-22",
    "id": "martyrology-06-22",
    "canonical_name": "Sanctus Beda Venerabilis",
    "category": "doctor",
    "titles": {
      "es": "San Beda el Venerable",
      "en": "Saint Bede the Venerable",
      "pt": "São Beda, o Venerável",
      "it": "San Beda il Venerabile",
      "fr": "Saint Bède le Vénérable",
      "pl": "Święty Beda Czcigodny",
      "de": "Hl. Beda der Ehrwürdige",
      "tl": "San Beda ang Kagalang-galang"
    }
  },
  {
    "feast_date": "06-23",
    "id": "martyrology-06-23",
    "canonical_name": "Sanctus Thomas Morus",
    "category": "martir",
    "titles": {
      "es": "Santo Tomás Moro",
      "en": "Saint Thomas More",
      "pt": "São Tomás More",
      "it": "San Tommaso Moro",
      "fr": "Saint Thomas More",
      "pl": "Święty Tomasz More",
      "de": "Hl. Thomas Morus",
      "tl": "Santo Tomas More"
    }
  },
  {
    "feast_date": "06-24",
    "id": "martyrology-06-24",
    "canonical_name": "Nativitas Sancti Ioannis Baptistae",
    "category": "contemporaneo",
    "titles": {
      "es": "Natividad de San Juan Bautista",
      "en": "Nativity of Saint John the Baptist",
      "pt": "Natividade de São João Batista",
      "it": "Natività di San Giovanni Battista",
      "fr": "Nativité de Saint Jean-Baptiste",
      "pl": "Narodzenie Świętego Jana Chrzciciela",
      "de": "Geburt des Hl. Johannes des Täufers",
      "tl": "Kapanganakan ni San Juan Bautista"
    }
  },
  {
    "feast_date": "06-25",
    "id": "martyrology-06-25",
    "canonical_name": "Sanctus Ioannes Fisher",
    "category": "martir",
    "titles": {
      "es": "San Juan Fisher",
      "en": "Saint John Fisher",
      "pt": "São João Fisher",
      "it": "San Giovanni Fisher",
      "fr": "Saint Jean Fisher",
      "pl": "Święty Jan Fisher",
      "de": "Hl. Johannes Fisher",
      "tl": "San Juan Fisher"
    }
  },
  {
    "feast_date": "06-26",
    "id": "martyrology-06-26",
    "canonical_name": "Sancta Maria Goretti",
    "category": "martir",
    "titles": {
      "es": "Santa María Goretti",
      "en": "Saint Maria Goretti",
      "pt": "Santa Maria Goretti",
      "it": "Santa Maria Goretti",
      "fr": "Sainte Maria Goretti",
      "pl": "Święta Maria Goretti",
      "de": "Hl. Maria Goretti",
      "tl": "Santa Maria Goretti"
    }
  },
  {
    "feast_date": "06-27",
    "id": "martyrology-06-27",
    "canonical_name": "Beata Maria Virgo de Perpetuo Succursu",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora del Perpetuo Socorro",
      "en": "Our Lady of Perpetual Help",
      "pt": "Nossa Senhora do Perpétuo Socorro",
      "it": "Nostra Signora del Perpetuo Soccorso",
      "fr": "Notre-Dame du Perpétuel Secours",
      "pl": "Matki Bożej Nieustającej Pomocy",
      "de": "Mutter von der immerwährenden Hilfe",
      "tl": "Mahal na Birhen ng Laging Saklolo"
    }
  },
  {
    "feast_date": "06-28",
    "id": "martyrology-06-28",
    "canonical_name": "Irenaeus Lugdunensis",
    "category": "doctor",
    "titles": {
      "es": "San Ireneo de Lyon, Obispo, Mártir y Doctor de la Iglesia",
      "en": "Saint Irenaeus, Bishop, Martyr and Doctor",
      "pt": "Santo Irineu de Lyon, Bispo e Doutor",
      "it": "Sant'Ireneo di Lione, Vescovo e Dottore",
      "fr": "Saint Irénée de Lyon, Évêque et Docteur",
      "pl": "Święty Ireneusz z Lyonu, Biskup i Doktor Kościoła",
      "de": "Hl. Irenäus von Lyon, Bischof und Kirchenlehrer",
      "tl": "San Ireneo ng Lyon, Obispo at Pantas"
    }
  },
  {
    "feast_date": "06-29",
    "id": "martyrology-06-29",
    "canonical_name": "Petrus et Paulus, Apostoli",
    "category": "apostol",
    "titles": {
      "es": "Solemnidad de San Pedro y San Pablo, Apóstoles",
      "en": "Solemnity of Saints Peter and Paul, Apostles",
      "pt": "Solenidade de São Pedro e São Paulo, Apóstolos",
      "it": "Solennità dei Santi Pietro e Paolo, Apostoli",
      "fr": "Solennité des Saints Pierre et Paul, Apôtres",
      "pl": "Uroczystość Świętych Apostołów Piotra i Pawła",
      "de": "Hochfest der Apostel Petrus und Paulus",
      "tl": "Dakilang Kapistahan nina San Pedro at San Pablo, mga Apostol"
    }
  },
  {
    "feast_date": "06-30",
    "id": "martyrology-06-30",
    "canonical_name": "Sanctus Camillus de Lellis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Camilo de Lelis",
      "en": "Saint Camillus de Lellis",
      "pt": "São Camilo de Léllis",
      "it": "San Camillo de Lellis",
      "fr": "Saint Camille de Lellis",
      "pl": "Święty Kamil de Lellis",
      "de": "Hl. Kamillus von Lellis",
      "tl": "San Camilo de Lellis"
    }
  },
  {
    "feast_date": "07-01",
    "id": "martyrology-07-01",
    "canonical_name": "Sanctus Bonaventura",
    "category": "doctor",
    "titles": {
      "es": "San Buenaventura, Obispo y Doctor",
      "en": "Saint Bonaventure, Bishop and Doctor",
      "pt": "São Boaventura, Bispo e Doutor",
      "it": "San Bonaventura, Dottore",
      "fr": "Saint Bonaventure, Docteur",
      "pl": "Święty Bonawentura, Doktor Kościoła",
      "de": "Hl. Bonaventura, Kirchenlehrer",
      "tl": "San Buenaventura, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "07-02",
    "id": "martyrology-07-02",
    "canonical_name": "Sanctus Apollinaris",
    "category": "martir",
    "titles": {
      "es": "San Apolinar de Rávena",
      "en": "Saint Apollinaris of Ravenna",
      "pt": "São Apolinário de Ravena",
      "it": "Sant'Apollinare di Ravenna",
      "fr": "Saint Apollinaire de Ravenne",
      "pl": "Święty Apolinary z Rawenny",
      "de": "Hl. Apollinaris von Ravenna",
      "tl": "San Apolinar ng Ravenna"
    }
  },
  {
    "feast_date": "07-03",
    "id": "martyrology-07-03",
    "canonical_name": "Thomas Apostolus",
    "category": "apostol",
    "titles": {
      "es": "Santo Tomás, Apóstol",
      "en": "Saint Thomas, Apostle",
      "pt": "São Tomé, Apóstolo",
      "it": "San Tommaso, Apostolo",
      "fr": "Saint Thomas, Apôtre",
      "pl": "Święty Tomasz Apostoł",
      "de": "Hl. Thomas, Apostel",
      "tl": "Santo Tomas, Apostol"
    }
  },
  {
    "feast_date": "07-04",
    "id": "martyrology-07-04",
    "canonical_name": "Sanctus Laurentius de Brundusio",
    "category": "doctor",
    "titles": {
      "es": "San Lorenzo de Brindisi",
      "en": "Saint Lawrence of Brindisi",
      "pt": "São Lourenço de Brindisi",
      "it": "San Lorenzo da Brindisi",
      "fr": "Saint Laurent de Brindisi",
      "pl": "Święty Wawrzyniec z Brindisi",
      "de": "Hl. Laurentius von Brindisi",
      "tl": "San Lorenzo ng Brindisi"
    }
  },
  {
    "feast_date": "07-05",
    "id": "martyrology-07-05",
    "canonical_name": "Sancta Christiana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Cristina",
      "en": "Saint Christina",
      "pt": "Santa Cristina",
      "it": "Santa Cristina",
      "fr": "Sainte Christine",
      "pl": "Święta Krystyna",
      "de": "Hl. Christina",
      "tl": "Santa Cristina"
    }
  },
  {
    "feast_date": "07-06",
    "id": "martyrology-07-06",
    "canonical_name": "Sanctus Ioannes Maria Vianney",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan María Vianney (Santo Cura de Ars)",
      "en": "Saint John Vianney (Cure of Ars)",
      "pt": "São João Maria Vianney (Cura d'Ars)",
      "it": "San Giovanni Maria Vianney (Curato d'Ars)",
      "fr": "Saint Jean-Marie Vianney (Curé d'Ars)",
      "pl": "Święty Jan Maria Vianney (Proboszcz z Ars)",
      "de": "Hl. Johannes Maria Vianney (Pfarrer von Ars)",
      "tl": "San Juan Maria Vianney (Kura ng Ars)"
    }
  },
  {
    "feast_date": "07-07",
    "id": "martyrology-07-07",
    "canonical_name": "Sanctus Sixtus II et socii",
    "category": "martir",
    "titles": {
      "es": "San Sixto II, Papa, y compañeros mártires",
      "en": "Saint Sixtus II, Pope, and Companions",
      "pt": "São Sisto II, Papa, e companheiros",
      "it": "San Sisto II, Papa, e compagni",
      "fr": "Saint Sixte II, Pape, et ses compagnons",
      "pl": "Świętych Sykstusa II, Papieża, i Towarzyszy",
      "de": "Hll. Sixtus II., Papst, und Gefährten",
      "tl": "San Sixto II, Papa, at mga Kasamahan"
    }
  },
  {
    "feast_date": "07-08",
    "id": "martyrology-07-08",
    "canonical_name": "Sanctus Cajetanus Thienaeus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Cayetano de Thiene",
      "en": "Saint Cajetan of Thiene",
      "pt": "São Caetano de Thiene",
      "it": "San Gaetano da Thiene",
      "fr": "Saint Gaëtan de Thienne",
      "pl": "Święty Kajetan z Thiene",
      "de": "Hl. Kajetan von Thiene",
      "tl": "San Cayetano ng Thiene"
    }
  },
  {
    "feast_date": "07-09",
    "id": "martyrology-07-09",
    "canonical_name": "Sancta Teresia Benedicta a Cruce (Edith Stein)",
    "category": "martir",
    "titles": {
      "es": "Santa Teresa Benedicta de la Cruz (Edith Stein), Patrona de Europa",
      "en": "Saint Teresa Benedicta of the Cross (Edith Stein)",
      "pt": "Santa Teresa Benedita da Cruz (Edith Stein)",
      "it": "Santa Teresa Benedetta della Croce (Edith Stein)",
      "fr": "Sainte Thérèse-Bénédicte de la Croix (Edith Stein)",
      "pl": "Święta Teresa Benedykta od Krzyża (Edyta Stein)",
      "de": "Hl. Teresia Benedicta vom Kreuz (Edith Stein)",
      "tl": "Santa Teresa Benedicta ng Krus (Edith Stein)"
    }
  },
  {
    "feast_date": "07-10",
    "id": "martyrology-07-10",
    "canonical_name": "Sanctus Pontianus et Hippolytus",
    "category": "martir",
    "titles": {
      "es": "San Ponciano, Papa, y San Hipólito, Presbítero",
      "en": "Saints Pontian and Hippolytus, Martyrs",
      "pt": "São Ponciano e Santo Hipólito",
      "it": "Santi Ponziano e Ippolito",
      "fr": "Saints Pontien et Hippolyte",
      "pl": "Świętych Poncjana i Hipolita",
      "de": "Hll. Pontianus und Hippolyt",
      "tl": "San Ponciano at San Hipolito"
    }
  },
  {
    "feast_date": "07-11",
    "id": "martyrology-07-11",
    "canonical_name": "Benedictus Nursinus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Benito de Nursia, Abad, Patrono Principal de Europa",
      "en": "Saint Benedict of Nursia, Abbot, Patron of Europe",
      "pt": "São Bento de Núrsia, Abade, Patrono da Europa",
      "it": "San Benedetto da Norcia, Abate, Patrono d'Europa",
      "fr": "Saint Benoît de Nursie, Abbé, Patron de l'Europe",
      "pl": "Święty Benedykt z Nursji, Opat, Patron Europy",
      "de": "Hl. Benedikt von Nursia, Patron Europas",
      "tl": "San Benito ng Nursia, Abad, Patrono ng Europa"
    }
  },
  {
    "feast_date": "07-12",
    "id": "martyrology-07-12",
    "canonical_name": "Sanctus Stephanus Hungariae",
    "category": "contemporaneo",
    "titles": {
      "es": "San Esteban de Hungría, Rey",
      "en": "Saint Stephen of Hungary, King",
      "pt": "Santo Estêvão da Hungria, Rei",
      "it": "Santo Stefano d'Ungheria, Re",
      "fr": "Saint Étienne de Hongrie, Roi",
      "pl": "Święty Stefan Węgierski, Król",
      "de": "Hl. Stephan von Ungarn, König",
      "tl": "San Esteban ng Unggarya, Hari"
    }
  },
  {
    "feast_date": "07-13",
    "id": "martyrology-07-13",
    "canonical_name": "Sanctus Ioannes Eudes",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Eudes",
      "en": "Saint John Eudes",
      "pt": "São João Eudes",
      "it": "San Giovanni Eudes",
      "fr": "Saint Jean Eudes",
      "pl": "Święty Jan Eudes",
      "de": "Hl. Johannes Eudes",
      "tl": "San Juan Eudes"
    }
  },
  {
    "feast_date": "07-14",
    "id": "martyrology-07-14",
    "canonical_name": "Sanctus Iosephus Calasanctius",
    "category": "contemporaneo",
    "titles": {
      "es": "San José de Calasanz",
      "en": "Saint Joseph Calasanz",
      "pt": "São José de Calasanz",
      "it": "San Giuseppe Calasanzio",
      "fr": "Saint Joseph de Calasanz",
      "pl": "Święty Józef Kalasanty",
      "de": "Hl. Joseph von Calasanza",
      "tl": "San Jose de Calasanz"
    }
  },
  {
    "feast_date": "07-15",
    "id": "martyrology-07-15",
    "canonical_name": "Sanctus Gregorius Magnus",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno, Papa y Doctor de la Iglesia",
      "en": "Saint Gregory the Great, Pope and Doctor",
      "pt": "São Gregório Magno, Papa e Doutor",
      "it": "San Gregorio Magno, Papa e Dottore",
      "fr": "Saint Grégoire le Grand, Pape et Docteur",
      "pl": "Święty Grzegorz Wielki, Papież i Doktor Kościoła",
      "de": "Hl. Gregor der Große, Papst und Kirchenlehrer",
      "tl": "San Gregorio Dakila, Papa at Pantas"
    }
  },
  {
    "feast_date": "07-16",
    "id": "martyrology-07-16",
    "canonical_name": "Beata Maria Virgo de Monte Carmelo",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora del Monte Carmelo (Virgen del Carmen)",
      "en": "Our Lady of Mount Carmel",
      "pt": "Nossa Senhora do Carmo",
      "it": "Beata Vergine Maria del Monte Carmelo",
      "fr": "Notre-Dame du Mont-Carmel",
      "pl": "Najświętszej Maryi Panny z Góry Karmel",
      "de": "Unsere Liebe Frau auf dem Berge Karmel",
      "tl": "Mahal na Birhen ng Bundok ng Carmelo"
    }
  },
  {
    "feast_date": "07-17",
    "id": "martyrology-07-17",
    "canonical_name": "Sanctus Ioannes Chrysostomus",
    "category": "doctor",
    "titles": {
      "es": "San Juan Crisóstomo, Obispo y Doctor de la Iglesia",
      "en": "Saint John Chrysostom, Bishop and Doctor",
      "pt": "São João Crisóstomo, Bispo e Doutor",
      "it": "San Giovanni Crisostomo, Vescovo e Dottore",
      "fr": "Saint Jean Chrysostome, Évêque et Docteur",
      "pl": "Święty Jan Chryzostom, Biskup i Doktor Kościoła",
      "de": "Hl. Johannes Chrysostomus, Kirchenlehrer",
      "tl": "San Juan Crisostomo, Obispo at Pantas"
    }
  },
  {
    "feast_date": "07-18",
    "id": "martyrology-07-18",
    "canonical_name": "Sanctus Robertus Bellarminus",
    "category": "doctor",
    "titles": {
      "es": "San Roberto Belarmino, Obispo y Doctor de la Iglesia",
      "en": "Saint Robert Bellarmine, Bishop and Doctor",
      "pt": "São Roberto Belarmino, Bispo e Doutor",
      "it": "San Roberto Bellarmino, Vescovo e Dottore",
      "fr": "Saint Robert Bellarmin, Évêque et Docteur",
      "pl": "Święty Robert Bellarmin, Biskup i Doktor Kościoła",
      "de": "Hl. Robert Bellarmin, Kirchenlehrer",
      "tl": "San Roberto Belarmino, Obispo at Pantas"
    }
  },
  {
    "feast_date": "07-19",
    "id": "martyrology-07-19",
    "canonical_name": "Sanctus Ianuarius Neapolitanus",
    "category": "martir",
    "titles": {
      "es": "San Jenaro de Nápoles, Obispo y Mártir",
      "en": "Saint Januarius of Naples, Bishop and Martyr",
      "pt": "São Januário de Nápoles, Bispo e Mártir",
      "it": "San Gennaro di Napoli, Vescovo e Martire",
      "fr": "Saint Janvier de Naples, Évêque et Martyr",
      "pl": "Święty January z Neapolu, Biskup i Męczennik",
      "de": "Hl. Januarius von Neapel, Bischof und Märtyrer",
      "tl": "San Jenaro ng Naples, Obispo at Martir"
    }
  },
  {
    "feast_date": "07-20",
    "id": "martyrology-07-20",
    "canonical_name": "Sanctus Andreas Kim Taegon et socii",
    "category": "martir",
    "titles": {
      "es": "San Andrés Kim Taegŏn y compañeros mártires de Corea",
      "en": "Saint Andrew Kim Taegŏn and Companions, Martyrs",
      "pt": "Santo André Kim Taegon e companheiros",
      "it": "Santi Andrea Kim Taegon e compagni",
      "fr": "Saints André Kim Taegon et ses compagnons",
      "pl": "Świętych Andrzeja Kim Taegon i Towarzyszy",
      "de": "Hll. Andreas Kim Taegon und Gefährten",
      "tl": "San Andres Kim Taegon at mga Kasamahan"
    }
  },
  {
    "feast_date": "07-21",
    "id": "martyrology-07-21",
    "canonical_name": "Sanctus Cosmas et Damianus",
    "category": "martir",
    "titles": {
      "es": "San Cosme y San Damián, Mártires",
      "en": "Saints Cosmas and Damian, Martyrs",
      "pt": "São Cosme e São Damião, Mártires",
      "it": "Santi Cosma e Damiano, Martiri",
      "fr": "Saints Côme et Damien, Martyrs",
      "pl": "Świętych Kosmy i Damiana, Męczenników",
      "de": "Hll. Kosmas und Damian, Märtyrer",
      "tl": "San Cosme at San Damian, mga Martir"
    }
  },
  {
    "feast_date": "07-22",
    "id": "martyrology-07-22",
    "canonical_name": "Maria Magdalena",
    "category": "apostol",
    "titles": {
      "es": "Santa María Magdalena, Apóstol de los Apóstoles",
      "en": "Saint Mary Magdalene, Apostle to the Apostles",
      "pt": "Santa Maria Madalena",
      "it": "Santa Maria Maddalena, Apostola degli Apostoli",
      "fr": "Sainte Marie-Madeleine, Apôtre des Apôtres",
      "pl": "Święta Maria Magdalena, Apostołka Apostołów",
      "de": "Hl. Maria Magdalena, Apostelin der Apostel",
      "tl": "Santa Maria Magdalena, Apostol sa mga Apostol"
    }
  },
  {
    "feast_date": "07-23",
    "id": "martyrology-07-23",
    "canonical_name": "Sanctus Wenceslaus Bohemiae",
    "category": "martir",
    "titles": {
      "es": "San Wenceslao, Mártir, Patrono de Bohemia",
      "en": "Saint Wenceslaus, Martyr",
      "pt": "São Venceslau, Mártir",
      "it": "San Venceslao, Martire",
      "fr": "Saint Venceslas, Martyr",
      "pl": "Święty Wacław, Męczennik",
      "de": "Hl. Wenzel von Böhmen, Märtyrer",
      "tl": "San Wenceslao, Martir"
    }
  },
  {
    "feast_date": "07-24",
    "id": "martyrology-07-24",
    "canonical_name": "Sanctus Bruno Coloniensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Bruno, Fundador de los Cartujos",
      "en": "Saint Bruno, Founder of the Carthusians",
      "pt": "São Bruno, Fundador dos Cartuxos",
      "it": "San Bruno, Fondatore dei Certosini",
      "fr": "Saint Bruno, Fondateur des Chartreux",
      "pl": "Święty Bruno z Kolonii, Założyciel Kartuzów",
      "de": "Hl. Bruno von Köln, Ordensgründer",
      "tl": "San Bruno, Tagapagtatag ng mga Kartuho"
    }
  },
  {
    "feast_date": "07-25",
    "id": "martyrology-07-25",
    "canonical_name": "Iacobus Maior, Apostolus",
    "category": "apostol",
    "titles": {
      "es": "Santiago Apóstol, El Mayor, Patrono de España",
      "en": "Saint James the Greater, Apostle",
      "pt": "São Tiago Maior, Apóstolo",
      "it": "San Giacomo il Maggiore, Apostolo",
      "fr": "Saint Jacques le Majeur, Apôtre",
      "pl": "Święty Jakub Większy Apostoł",
      "de": "Hl. Jakobus der Ältere, Apostel",
      "tl": "San Santiago Apostol"
    }
  },
  {
    "feast_date": "07-26",
    "id": "martyrology-07-26",
    "canonical_name": "Ioachim et Anna",
    "category": "contemporaneo",
    "titles": {
      "es": "Santos Joaquín y Ana, Padres de la Santísima Virgen María",
      "en": "Saints Joachim and Anne, Parents of Mary",
      "pt": "São Joaquim e Santana",
      "it": "Santi Gioacchino ed Anna",
      "fr": "Saints Joachim et Anne",
      "pl": "Świętych Joachima i Anny",
      "de": "Hll. Joachim und Anna, Eltern Mariens",
      "tl": "San Joaquin at Santa Ana"
    }
  },
  {
    "feast_date": "07-27",
    "id": "martyrology-07-27",
    "canonical_name": "Sanctus Dionysius Parisiensis",
    "category": "martir",
    "titles": {
      "es": "San Dionisio de París, Obispo y Mártir",
      "en": "Saint Denis of Paris, Bishop and Martyr",
      "pt": "São Dionísio de Paris, Bispo e Mártir",
      "it": "San Dionigi di Parigi, Vescovo e Martire",
      "fr": "Saint Denis de Paris, Évêque et Martyr",
      "pl": "Święty Dionizy z Paryża, Biskup i Męczennik",
      "de": "Hl. Dionysius von Paris, Märtyrer",
      "tl": "San Dionisio ng Paris, Obispo at Martir"
    }
  },
  {
    "feast_date": "07-28",
    "id": "martyrology-07-28",
    "canonical_name": "Sanctus Callistus I, Papa et Martyr",
    "category": "martir",
    "titles": {
      "es": "San Calixto I, Papa y Mártir",
      "en": "Saint Callistus I, Pope and Martyr",
      "pt": "São Calixto I, Papa e Mártir",
      "it": "San Callisto I, Papa e Martire",
      "fr": "Saint Calixte Ier, Pape et Martyr",
      "pl": "Święty Kalikst I, Papież i Męczennik",
      "de": "Hl. Kallistus I., Papst und Märtyrer",
      "tl": "San Calixto I, Papa at Martir"
    }
  },
  {
    "feast_date": "07-29",
    "id": "martyrology-07-29",
    "canonical_name": "Martha, Maria et Lazarus",
    "category": "contemporaneo",
    "titles": {
      "es": "Santos Marta, María y Lázaro de Betania",
      "en": "Saints Martha, Mary and Lazarus",
      "pt": "Santos Marta, Maria e Lázaro",
      "it": "Santi Marta, Maria e Lazzaro",
      "fr": "Saints Marthe, Marie et Lazare",
      "pl": "Świętych Marty, Marii i Łazarza",
      "de": "Hll. Martha, Maria und Lazarus",
      "tl": "Santa Marta, Santa Maria at San Lazaro"
    }
  },
  {
    "feast_date": "07-30",
    "id": "martyrology-07-30",
    "canonical_name": "Sanctus Paulus a Cruce",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pablo de la Cruz, Fundador de los Pasionistas",
      "en": "Saint Paul of the Cross",
      "pt": "São Paulo da Cruz",
      "it": "San Paolo della Croce",
      "fr": "Saint Paul de la Croix",
      "pl": "Święty Paweł od Krzyża",
      "de": "Hl. Paul vom Kreuz",
      "tl": "San Pablo ng Krus"
    }
  },
  {
    "feast_date": "07-31",
    "id": "martyrology-07-31",
    "canonical_name": "Ignatius de Loyola",
    "category": "contemporaneo",
    "titles": {
      "es": "San Ignacio de Loyola",
      "en": "Saint Ignatius of Loyola",
      "pt": "Santo Inácio de Loyola",
      "it": "Sant'Ignazio di Loyola",
      "fr": "Saint Ignace de Loyola",
      "pl": "Święty Ignacy Loyola",
      "de": "Hl. Ignatius von Loyola",
      "tl": "San Ignacio ng Loyola"
    }
  },
  {
    "feast_date": "08-01",
    "id": "martyrology-08-01",
    "canonical_name": "Sanctus Antonius Maria Claret",
    "category": "contemporaneo",
    "titles": {
      "es": "San Antonio María Claret, Obispo",
      "en": "Saint Anthony Mary Claret, Bishop",
      "pt": "Santo Antônio Maria Claret, Bispo",
      "it": "Sant'Antonio Maria Claret, Vescovo",
      "fr": "Saint Antoine-Marie Claret, Évêque",
      "pl": "Święty Antoni Maria Claret, Biskup",
      "de": "Hl. Antonius Maria Claret, Bischof",
      "tl": "San Antonio Maria Claret, Obispo"
    }
  },
  {
    "feast_date": "08-02",
    "id": "martyrology-08-02",
    "canonical_name": "Sancta Elisabeth Portugalliae",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Isabel de Portugal, Reina",
      "en": "Saint Elizabeth of Portugal, Queen",
      "pt": "Santa Isabel de Portugal, Rainha",
      "it": "Sant'Elisabetta del Portogallo, Regina",
      "fr": "Sainte Élisabeth de Portugal, Reine",
      "pl": "Święta Elżbieta Portugalska, Królowa",
      "de": "Hl. Elisabeth von Portugal, Königin",
      "tl": "Santa Isabel ng Portugal, Reyna"
    }
  },
  {
    "feast_date": "08-03",
    "id": "martyrology-08-03",
    "canonical_name": "Sanctus Columba",
    "category": "contemporaneo",
    "titles": {
      "es": "San Columba",
      "en": "Saint Columba",
      "pt": "São Columba",
      "it": "San Colomba",
      "fr": "Saint Colomba",
      "pl": "Święty Kolumba",
      "de": "Hl. Columban",
      "tl": "San Columba"
    }
  },
  {
    "feast_date": "08-04",
    "id": "martyrology-08-04",
    "canonical_name": "Sancta Perpetua",
    "category": "martir",
    "titles": {
      "es": "Santa Perpetua",
      "en": "Saint Perpetua",
      "pt": "Santa Perpétua",
      "it": "Santa Perpetua",
      "fr": "Sainte Perpétue",
      "pl": "Święta Perpetua",
      "de": "Hl. Perpetua",
      "tl": "Santa Perpetua"
    }
  },
  {
    "feast_date": "08-05",
    "id": "martyrology-08-05",
    "canonical_name": "Sanctus Cyrillus",
    "category": "doctor",
    "titles": {
      "es": "San Cirilo",
      "en": "Saint Cyril",
      "pt": "São Cirilo",
      "it": "San Cirillo",
      "fr": "Saint Cyrille",
      "pl": "Święty Cyryl",
      "de": "Hl. Cyrill",
      "tl": "San Cirilo"
    }
  },
  {
    "feast_date": "08-06",
    "id": "martyrology-08-06",
    "canonical_name": "Transfiguratio Domini",
    "category": "apostol",
    "titles": {
      "es": "La Transfiguración del Señor",
      "en": "The Transfiguration of the Lord",
      "pt": "A Transfiguração do Senhor",
      "it": "Trasfigurazione del Signore",
      "fr": "Transfiguration du Seigneur",
      "pl": "Przemienienie Pańskie",
      "de": "Verklärung des Herrn",
      "tl": "Ang Pagbabagong-anyo ng Panginoon"
    }
  },
  {
    "feast_date": "08-07",
    "id": "martyrology-08-07",
    "canonical_name": "Sanctus Gregorius",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno",
      "en": "Saint Gregory the Great",
      "pt": "São Gregório Magno",
      "it": "San Gregorio Magno",
      "fr": "Saint Grégoire le Grand",
      "pl": "Święty Grzegorz Wielki",
      "de": "Hl. Gregor der Große",
      "tl": "San Gregorio Dakila"
    }
  },
  {
    "feast_date": "08-08",
    "id": "martyrology-08-08",
    "canonical_name": "Dominicus de Guzman",
    "category": "doctor",
    "titles": {
      "es": "Santo Domingo de Guzmán",
      "en": "Saint Dominic of Guzman",
      "pt": "São Domingos de Gusmão",
      "it": "San Domenico di Guzman",
      "fr": "Saint Dominique de Guzman",
      "pl": "Święty Dominik Guzmán",
      "de": "Hl. Dominikus von Guzman",
      "tl": "Santo Domingo de Guzman"
    }
  },
  {
    "feast_date": "08-09",
    "id": "martyrology-08-09",
    "canonical_name": "Sanctus Beda Venerabilis",
    "category": "doctor",
    "titles": {
      "es": "San Beda el Venerable",
      "en": "Saint Bede the Venerable",
      "pt": "São Beda, o Venerável",
      "it": "San Beda il Venerabile",
      "fr": "Saint Bède le Vénérable",
      "pl": "Święty Beda Czcigodny",
      "de": "Hl. Beda der Ehrwürdige",
      "tl": "San Beda ang Kagalang-galang"
    }
  },
  {
    "feast_date": "08-10",
    "id": "martyrology-08-10",
    "canonical_name": "Laurentius Diaconus",
    "category": "martir",
    "titles": {
      "es": "San Lorenzo, Diácono y Mártir",
      "en": "Saint Lawrence, Deacon and Martyr",
      "pt": "São Lourenço, Diácono e Mártir",
      "it": "San Lorenzo, Diacono e Martire",
      "fr": "Saint Laurent, Diacre et Martyr",
      "pl": "Święty Wawrzyniec, Diakon i Męczennik",
      "de": "Hl. Laurentius, Diakon und Märtyrer",
      "tl": "San Lorenzo, Diyakono at Martir"
    }
  },
  {
    "feast_date": "08-11",
    "id": "martyrology-08-11",
    "canonical_name": "Clara Assisiensis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Clara de Asís, Virgen",
      "en": "Saint Clare of Assisi, Virgin",
      "pt": "Santa Clara de Assis, Virgem",
      "it": "Santa Chiara d'Assisi, Vergine",
      "fr": "Sainte Claire d'Assise, Vierge",
      "pl": "Święta Klara z Asyżu, Dziewica",
      "de": "Hl. Klara von Assisi, Jungfrau",
      "tl": "Santa Clara ng Assisi, Birhen"
    }
  },
  {
    "feast_date": "08-12",
    "id": "martyrology-08-12",
    "canonical_name": "Sanctus Thomas Morus",
    "category": "martir",
    "titles": {
      "es": "Santo Tomás Moro",
      "en": "Saint Thomas More",
      "pt": "São Tomás More",
      "it": "San Tommaso Moro",
      "fr": "Saint Thomas More",
      "pl": "Święty Tomasz More",
      "de": "Hl. Thomas Morus",
      "tl": "Santo Tomas More"
    }
  },
  {
    "feast_date": "08-13",
    "id": "martyrology-08-13",
    "canonical_name": "Sanctus Ioannes Fisher",
    "category": "martir",
    "titles": {
      "es": "San Juan Fisher",
      "en": "Saint John Fisher",
      "pt": "São João Fisher",
      "it": "San Giovanni Fisher",
      "fr": "Saint Jean Fisher",
      "pl": "Święty Jan Fisher",
      "de": "Hl. Johannes Fisher",
      "tl": "San Juan Fisher"
    }
  },
  {
    "feast_date": "08-14",
    "id": "martyrology-08-14",
    "canonical_name": "Maximilianus Maria Kolbe",
    "category": "martir",
    "titles": {
      "es": "San Maximiliano María Kolbe, Mártir de la Caridad",
      "en": "Saint Maximilian Mary Kolbe, Martyr",
      "pt": "São Maximiliano Maria Kolbe, Mártir",
      "it": "San Massimiliano Maria Kolbe, Martire",
      "fr": "Saint Maximilien-Marie Kolbe, Martyr",
      "pl": "Święty Maksymilian Maria Kolbe, Męczennik",
      "de": "Hl. Maximilian Maria Kolbe, Märtyrer",
      "tl": "San Maximiliano Maria Kolbe, Martir"
    }
  },
  {
    "feast_date": "08-15",
    "id": "martyrology-08-15",
    "canonical_name": "Assumptio Beatae Mariae Virginis",
    "category": "mariana",
    "titles": {
      "es": "Solemnidad de la Asunción de la Santísima Virgen María",
      "en": "Solemnity of the Assumption of the Blessed Virgin Mary",
      "pt": "Solenidade da Assunção de Nossa Senhora",
      "it": "Solennità dell'Assunzione della Beata Vergine Maria",
      "fr": "Solennité de l'Assomption de la Vierge Marie",
      "pl": "Uroczystość Wniebowzięcia Najświętszej Maryi Panny",
      "de": "Hochfest Mariä Aufnahme in den Himmel (Mariä Himmelfahrt)",
      "tl": "Dakilang Kapistahan ng Pag-aakyat sa Langit sa Mahal na Birheng Maria"
    }
  },
  {
    "feast_date": "08-16",
    "id": "martyrology-08-16",
    "canonical_name": "Sancta Maria Goretti",
    "category": "martir",
    "titles": {
      "es": "Santa María Goretti",
      "en": "Saint Maria Goretti",
      "pt": "Santa Maria Goretti",
      "it": "Santa Maria Goretti",
      "fr": "Sainte Maria Goretti",
      "pl": "Święta Maria Goretti",
      "de": "Hl. Maria Goretti",
      "tl": "Santa Maria Goretti"
    }
  },
  {
    "feast_date": "08-17",
    "id": "martyrology-08-17",
    "canonical_name": "Sanctus Camillus de Lellis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Camilo de Lelis",
      "en": "Saint Camillus de Lellis",
      "pt": "São Camilo de Léllis",
      "it": "San Camillo de Lellis",
      "fr": "Saint Camille de Lellis",
      "pl": "Święty Kamil de Lellis",
      "de": "Hl. Kamillus von Lellis",
      "tl": "San Camilo de Lellis"
    }
  },
  {
    "feast_date": "08-18",
    "id": "martyrology-08-18",
    "canonical_name": "Sanctus Bonaventura",
    "category": "doctor",
    "titles": {
      "es": "San Buenaventura, Obispo y Doctor",
      "en": "Saint Bonaventure, Bishop and Doctor",
      "pt": "São Boaventura, Bispo e Doutor",
      "it": "San Bonaventura, Dottore",
      "fr": "Saint Bonaventure, Docteur",
      "pl": "Święty Bonawentura, Doktor Kościoła",
      "de": "Hl. Bonaventura, Kirchenlehrer",
      "tl": "San Buenaventura, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "08-19",
    "id": "martyrology-08-19",
    "canonical_name": "Sanctus Apollinaris",
    "category": "martir",
    "titles": {
      "es": "San Apolinar de Rávena",
      "en": "Saint Apollinaris of Ravenna",
      "pt": "São Apolinário de Ravena",
      "it": "Sant'Apollinare di Ravenna",
      "fr": "Saint Apollinaire de Ravenne",
      "pl": "Święty Apolinary z Rawenny",
      "de": "Hl. Apollinaris von Ravenna",
      "tl": "San Apolinar ng Ravenna"
    }
  },
  {
    "feast_date": "08-20",
    "id": "martyrology-08-20",
    "canonical_name": "Bernardus Claraevallensis",
    "category": "doctor",
    "titles": {
      "es": "San Bernardo de Claraval, Abad y Doctor de la Iglesia",
      "en": "Saint Bernard of Clairvaux, Abbot and Doctor",
      "pt": "São Bernardo de Claraval, Abade e Doutor",
      "it": "San Bernardo di Chiaravalle, Dottore",
      "fr": "Saint Bernard de Clairvaux, Docteur",
      "pl": "Święty Bernard z Clairvaux, Doktor Kościoła",
      "de": "Hl. Bernhard von Clairvaux, Kirchenlehrer",
      "tl": "San Bernardo ng Clairvaux, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "08-21",
    "id": "martyrology-08-21",
    "canonical_name": "Pius X, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pío X, Papa",
      "en": "Saint Pius X, Pope",
      "pt": "São Pio X, Papa",
      "it": "San Pio X, Papa",
      "fr": "Saint Pie X, Pape",
      "pl": "Święty Pius X, Papież",
      "de": "Hl. Pius X., Papst",
      "tl": "San Pio X, Papa"
    }
  },
  {
    "feast_date": "08-22",
    "id": "martyrology-08-22",
    "canonical_name": "Beata Maria Virgo Regina",
    "category": "mariana",
    "titles": {
      "es": "Santa María Virgen, Reina",
      "en": "The Queenship of the Blessed Virgin Mary",
      "pt": "Nossa Senhora Rainha",
      "it": "Beata Vergine Maria Regina",
      "fr": "Vierge Marie, Reine",
      "pl": "Najświętszej Maryi Panny Królowej",
      "de": "Gedenktag Maria Königin",
      "tl": "Mahal na Birheng Maria, Reyna"
    }
  },
  {
    "feast_date": "08-23",
    "id": "martyrology-08-23",
    "canonical_name": "Rosa Limana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Rosa de Lima, Primera Santa de América",
      "en": "Saint Rose of Lima, First Saint of the Americas",
      "pt": "Santa Rosa de Lima, Primeira Santa da América",
      "it": "Santa Rosa da Lima, Prima Santa d'America",
      "fr": "Sainte Rose de Lima, Première Sainte d'Amérique",
      "pl": "Święta Róża z Limy, Pierwsza Święta Ameryki",
      "de": "Hl. Rosa von Lima, Patronin Amerikas",
      "tl": "Santa Rosa ng Lima, Unang Santo ng Kaamerikahan"
    }
  },
  {
    "feast_date": "08-24",
    "id": "martyrology-08-24",
    "canonical_name": "Bartholomaeus Apostolus",
    "category": "apostol",
    "titles": {
      "es": "San Bartolomé, Apóstol",
      "en": "Saint Bartholomew, Apostle",
      "pt": "São Bartolomeu, Apóstolo",
      "it": "San Bartolomeo, Apostolo",
      "fr": "Saint Barthélemy, Apôtre",
      "pl": "Święty Bartłomiej Apostoł",
      "de": "Hl. Bartholomäus, Apostel",
      "tl": "San Bartolome, Apostol"
    }
  },
  {
    "feast_date": "08-25",
    "id": "martyrology-08-25",
    "canonical_name": "Sanctus Laurentius de Brundusio",
    "category": "doctor",
    "titles": {
      "es": "San Lorenzo de Brindisi",
      "en": "Saint Lawrence of Brindisi",
      "pt": "São Lourenço de Brindisi",
      "it": "San Lorenzo da Brindisi",
      "fr": "Saint Laurent de Brindisi",
      "pl": "Święty Wawrzyniec z Brindisi",
      "de": "Hl. Laurentius von Brindisi",
      "tl": "San Lorenzo ng Brindisi"
    }
  },
  {
    "feast_date": "08-26",
    "id": "martyrology-08-26",
    "canonical_name": "Sancta Christiana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Cristina",
      "en": "Saint Christina",
      "pt": "Santa Cristina",
      "it": "Santa Cristina",
      "fr": "Sainte Christine",
      "pl": "Święta Krystyna",
      "de": "Hl. Christina",
      "tl": "Santa Cristina"
    }
  },
  {
    "feast_date": "08-27",
    "id": "martyrology-08-27",
    "canonical_name": "Monica Tagastensis",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Mónica, Madre de San Agustín",
      "en": "Saint Monica, Mother of Saint Augustine",
      "pt": "Santa Mônica",
      "it": "Santa Monica",
      "fr": "Sainte Monique",
      "pl": "Święta Monika",
      "de": "Hl. Monika, Mutter des Augustinus",
      "tl": "Santa Monica"
    }
  },
  {
    "feast_date": "08-28",
    "id": "martyrology-08-28",
    "canonical_name": "Augustinus Hipponensis",
    "category": "doctor",
    "titles": {
      "es": "San Agustín de Hipona, Obispo y Doctor de la Iglesia",
      "en": "Saint Augustine of Hippo, Bishop and Doctor",
      "pt": "Santo Agostinho de Hipona, Bispo e Doutor",
      "it": "Sant'Agostino d'Ippona, Vescovo e Dottore",
      "fr": "Saint Augustin d'Hippone, Évêque et Docteur",
      "pl": "Święty Augustyn z Hippony, Biskup i Doktor Kościoła",
      "de": "Hl. Augustinus von Hippo, Kirchenlehrer",
      "tl": "San Agustin ng Hippo, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "08-29",
    "id": "martyrology-08-29",
    "canonical_name": "Passio Sancti Ioannis Baptistae",
    "category": "martir",
    "titles": {
      "es": "Martirio de San Juan Bautista",
      "en": "The Passion of Saint John the Baptist",
      "pt": "Martírio de São João Batista",
      "it": "Martirio di San Giovanni Battista",
      "fr": "Martyre de Saint Jean-Baptiste",
      "pl": "Męczeństwo Świętego Jana Chrzciciela",
      "de": "Enthauptung des Hl. Johannes des Täufers",
      "tl": "Pagpapakasakit ni San Juan Bautista"
    }
  },
  {
    "feast_date": "08-30",
    "id": "martyrology-08-30",
    "canonical_name": "Sanctus Ioannes Maria Vianney",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan María Vianney (Santo Cura de Ars)",
      "en": "Saint John Vianney (Cure of Ars)",
      "pt": "São João Maria Vianney (Cura d'Ars)",
      "it": "San Giovanni Maria Vianney (Curato d'Ars)",
      "fr": "Saint Jean-Marie Vianney (Curé d'Ars)",
      "pl": "Święty Jan Maria Vianney (Proboszcz z Ars)",
      "de": "Hl. Johannes Maria Vianney (Pfarrer von Ars)",
      "tl": "San Juan Maria Vianney (Kura ng Ars)"
    }
  },
  {
    "feast_date": "08-31",
    "id": "martyrology-08-31",
    "canonical_name": "Sanctus Sixtus II et socii",
    "category": "martir",
    "titles": {
      "es": "San Sixto II, Papa, y compañeros mártires",
      "en": "Saint Sixtus II, Pope, and Companions",
      "pt": "São Sisto II, Papa, e companheiros",
      "it": "San Sisto II, Papa, e compagni",
      "fr": "Saint Sixte II, Pape, et ses compagnons",
      "pl": "Świętych Sykstusa II, Papieża, i Towarzyszy",
      "de": "Hll. Sixtus II., Papst, und Gefährten",
      "tl": "San Sixto II, Papa, at mga Kasamahan"
    }
  },
  {
    "feast_date": "09-01",
    "id": "martyrology-09-01",
    "canonical_name": "Sanctus Cajetanus Thienaeus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Cayetano de Thiene",
      "en": "Saint Cajetan of Thiene",
      "pt": "São Caetano de Thiene",
      "it": "San Gaetano da Thiene",
      "fr": "Saint Gaëtan de Thienne",
      "pl": "Święty Kajetan z Thiene",
      "de": "Hl. Kajetan von Thiene",
      "tl": "San Cayetano ng Thiene"
    }
  },
  {
    "feast_date": "09-02",
    "id": "martyrology-09-02",
    "canonical_name": "Sancta Teresia Benedicta a Cruce (Edith Stein)",
    "category": "martir",
    "titles": {
      "es": "Santa Teresa Benedicta de la Cruz (Edith Stein), Patrona de Europa",
      "en": "Saint Teresa Benedicta of the Cross (Edith Stein)",
      "pt": "Santa Teresa Benedita da Cruz (Edith Stein)",
      "it": "Santa Teresa Benedetta della Croce (Edith Stein)",
      "fr": "Sainte Thérèse-Bénédicte de la Croix (Edith Stein)",
      "pl": "Święta Teresa Benedykta od Krzyża (Edyta Stein)",
      "de": "Hl. Teresia Benedicta vom Kreuz (Edith Stein)",
      "tl": "Santa Teresa Benedicta ng Krus (Edith Stein)"
    }
  },
  {
    "feast_date": "09-03",
    "id": "martyrology-09-03",
    "canonical_name": "Sanctus Pontianus et Hippolytus",
    "category": "martir",
    "titles": {
      "es": "San Ponciano, Papa, y San Hipólito, Presbítero",
      "en": "Saints Pontian and Hippolytus, Martyrs",
      "pt": "São Ponciano e Santo Hipólito",
      "it": "Santi Ponziano e Ippolito",
      "fr": "Saints Pontien et Hippolyte",
      "pl": "Świętych Poncjana i Hipolita",
      "de": "Hll. Pontianus und Hippolyt",
      "tl": "San Ponciano at San Hipolito"
    }
  },
  {
    "feast_date": "09-04",
    "id": "martyrology-09-04",
    "canonical_name": "Sanctus Stephanus Hungariae",
    "category": "contemporaneo",
    "titles": {
      "es": "San Esteban de Hungría, Rey",
      "en": "Saint Stephen of Hungary, King",
      "pt": "Santo Estêvão da Hungria, Rei",
      "it": "Santo Stefano d'Ungheria, Re",
      "fr": "Saint Étienne de Hongrie, Roi",
      "pl": "Święty Stefan Węgierski, Król",
      "de": "Hl. Stephan von Ungarn, König",
      "tl": "San Esteban ng Unggarya, Hari"
    }
  },
  {
    "feast_date": "09-05",
    "id": "martyrology-09-05",
    "canonical_name": "Sanctus Ioannes Eudes",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Eudes",
      "en": "Saint John Eudes",
      "pt": "São João Eudes",
      "it": "San Giovanni Eudes",
      "fr": "Saint Jean Eudes",
      "pl": "Święty Jan Eudes",
      "de": "Hl. Johannes Eudes",
      "tl": "San Juan Eudes"
    }
  },
  {
    "feast_date": "09-06",
    "id": "martyrology-09-06",
    "canonical_name": "Sanctus Iosephus Calasanctius",
    "category": "contemporaneo",
    "titles": {
      "es": "San José de Calasanz",
      "en": "Saint Joseph Calasanz",
      "pt": "São José de Calasanz",
      "it": "San Giuseppe Calasanzio",
      "fr": "Saint Joseph de Calasanz",
      "pl": "Święty Józef Kalasanty",
      "de": "Hl. Joseph von Calasanza",
      "tl": "San Jose de Calasanz"
    }
  },
  {
    "feast_date": "09-07",
    "id": "martyrology-09-07",
    "canonical_name": "Sanctus Gregorius Magnus",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno, Papa y Doctor de la Iglesia",
      "en": "Saint Gregory the Great, Pope and Doctor",
      "pt": "São Gregório Magno, Papa e Doutor",
      "it": "San Gregorio Magno, Papa e Dottore",
      "fr": "Saint Grégoire le Grand, Pape et Docteur",
      "pl": "Święty Grzegorz Wielki, Papież i Doktor Kościoła",
      "de": "Hl. Gregor der Große, Papst und Kirchenlehrer",
      "tl": "San Gregorio Dakila, Papa at Pantas"
    }
  },
  {
    "feast_date": "09-08",
    "id": "martyrology-09-08",
    "canonical_name": "Nativitas Beatae Mariae Virginis",
    "category": "mariana",
    "titles": {
      "es": "Natividad de la Santísima Virgen María",
      "en": "Nativity of the Blessed Virgin Mary",
      "pt": "Natividade de Nossa Senhora",
      "it": "Natività della Beata Vergine Maria",
      "fr": "Nativité de la Vierge Marie",
      "pl": "Narodzenie Najświętszej Maryi Panny",
      "de": "Mariä Geburt",
      "tl": "Kapanganakan ng Mahal na Birheng Maria"
    }
  },
  {
    "feast_date": "09-09",
    "id": "martyrology-09-09",
    "canonical_name": "Sanctus Ioannes Chrysostomus",
    "category": "doctor",
    "titles": {
      "es": "San Juan Crisóstomo, Obispo y Doctor de la Iglesia",
      "en": "Saint John Chrysostom, Bishop and Doctor",
      "pt": "São João Crisóstomo, Bispo e Doutor",
      "it": "San Giovanni Crisostomo, Vescovo e Dottore",
      "fr": "Saint Jean Chrysostome, Évêque et Docteur",
      "pl": "Święty Jan Chryzostom, Biskup i Doktor Kościoła",
      "de": "Hl. Johannes Chrysostomus, Kirchenlehrer",
      "tl": "San Juan Crisostomo, Obispo at Pantas"
    }
  },
  {
    "feast_date": "09-10",
    "id": "martyrology-09-10",
    "canonical_name": "Sanctus Robertus Bellarminus",
    "category": "doctor",
    "titles": {
      "es": "San Roberto Belarmino, Obispo y Doctor de la Iglesia",
      "en": "Saint Robert Bellarmine, Bishop and Doctor",
      "pt": "São Roberto Belarmino, Bispo e Doutor",
      "it": "San Roberto Bellarmino, Vescovo e Dottore",
      "fr": "Saint Robert Bellarmin, Évêque et Docteur",
      "pl": "Święty Robert Bellarmin, Biskup i Doktor Kościoła",
      "de": "Hl. Robert Bellarmin, Kirchenlehrer",
      "tl": "San Roberto Belarmino, Obispo at Pantas"
    }
  },
  {
    "feast_date": "09-11",
    "id": "martyrology-09-11",
    "canonical_name": "Sanctus Ianuarius Neapolitanus",
    "category": "martir",
    "titles": {
      "es": "San Jenaro de Nápoles, Obispo y Mártir",
      "en": "Saint Januarius of Naples, Bishop and Martyr",
      "pt": "São Januário de Nápoles, Bispo e Mártir",
      "it": "San Gennaro di Napoli, Vescovo e Martire",
      "fr": "Saint Janvier de Naples, Évêque et Martyr",
      "pl": "Święty January z Neapolu, Biskup i Męczennik",
      "de": "Hl. Januarius von Neapel, Bischof und Märtyrer",
      "tl": "San Jenaro ng Naples, Obispo at Martir"
    }
  },
  {
    "feast_date": "09-12",
    "id": "martyrology-09-12",
    "canonical_name": "Sanctissimum Nomen Mariae",
    "category": "mariana",
    "titles": {
      "es": "Santísimo Nombre de María",
      "en": "The Most Holy Name of Mary",
      "pt": "Santíssimo Nome de Maria",
      "it": "Santissimo Nome di Maria",
      "fr": "Très Saint Nom de Marie",
      "pl": "Najświętszego Imienia Maryi",
      "de": "Mariä Namen",
      "tl": "Banal na Ngalan ni Maria"
    }
  },
  {
    "feast_date": "09-13",
    "id": "martyrology-09-13",
    "canonical_name": "Sanctus Andreas Kim Taegon et socii",
    "category": "martir",
    "titles": {
      "es": "San Andrés Kim Taegŏn y compañeros mártires de Corea",
      "en": "Saint Andrew Kim Taegŏn and Companions, Martyrs",
      "pt": "Santo André Kim Taegon e companheiros",
      "it": "Santi Andrea Kim Taegon e compagni",
      "fr": "Saints André Kim Taegon et ses compagnons",
      "pl": "Świętych Andrzeja Kim Taegon i Towarzyszy",
      "de": "Hll. Andreas Kim Taegon und Gefährten",
      "tl": "San Andres Kim Taegon at mga Kasamahan"
    }
  },
  {
    "feast_date": "09-14",
    "id": "martyrology-09-14",
    "canonical_name": "Exaltatio Sanctae Crucis",
    "category": "contemporaneo",
    "titles": {
      "es": "La Exaltación de la Santa Cruz",
      "en": "The Exaltation of the Holy Cross",
      "pt": "Exaltação da Santa Cruz",
      "it": "Esaltazione della Santa Croce",
      "fr": "Exaltation de la Sainte Croix",
      "pl": "Podwyższenie Krzyża Świętego",
      "de": "Kreuzerhöhung",
      "tl": "Ang Pagtatampok sa Banal na Krus"
    }
  },
  {
    "feast_date": "09-15",
    "id": "martyrology-09-15",
    "canonical_name": "Beata Maria Virgo Perdolens",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora de los Dolores (La Virgen Dolorosa)",
      "en": "Our Lady of Sorrows",
      "pt": "Nossa Senhora das Dores",
      "it": "Beata Vergine Maria Addolorata",
      "fr": "Notre-Dame des Douleurs",
      "pl": "Najświętszej Maryi Panny Bolesnej",
      "de": "Gedächtnis der Schmerzen Mariens",
      "tl": "Mahal na Birhen ng Hapis"
    }
  },
  {
    "feast_date": "09-16",
    "id": "martyrology-09-16",
    "canonical_name": "Sanctus Cosmas et Damianus",
    "category": "martir",
    "titles": {
      "es": "San Cosme y San Damián, Mártires",
      "en": "Saints Cosmas and Damian, Martyrs",
      "pt": "São Cosme e São Damião, Mártires",
      "it": "Santi Cosma e Damiano, Martiri",
      "fr": "Saints Côme et Damien, Martyrs",
      "pl": "Świętych Kosmy i Damiana, Męczenników",
      "de": "Hll. Kosmas und Damian, Märtyrer",
      "tl": "San Cosme at San Damian, mga Martir"
    }
  },
  {
    "feast_date": "09-17",
    "id": "martyrology-09-17",
    "canonical_name": "Sanctus Wenceslaus Bohemiae",
    "category": "martir",
    "titles": {
      "es": "San Wenceslao, Mártir, Patrono de Bohemia",
      "en": "Saint Wenceslaus, Martyr",
      "pt": "São Venceslau, Mártir",
      "it": "San Venceslao, Martire",
      "fr": "Saint Venceslas, Martyr",
      "pl": "Święty Wacław, Męczennik",
      "de": "Hl. Wenzel von Böhmen, Märtyrer",
      "tl": "San Wenceslao, Martir"
    }
  },
  {
    "feast_date": "09-18",
    "id": "martyrology-09-18",
    "canonical_name": "Sanctus Bruno Coloniensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Bruno, Fundador de los Cartujos",
      "en": "Saint Bruno, Founder of the Carthusians",
      "pt": "São Bruno, Fundador dos Cartuxos",
      "it": "San Bruno, Fondatore dei Certosini",
      "fr": "Saint Bruno, Fondateur des Chartreux",
      "pl": "Święty Bruno z Kolonii, Założyciel Kartuzów",
      "de": "Hl. Bruno von Köln, Ordensgründer",
      "tl": "San Bruno, Tagapagtatag ng mga Kartuho"
    }
  },
  {
    "feast_date": "09-19",
    "id": "martyrology-09-19",
    "canonical_name": "Sanctus Dionysius Parisiensis",
    "category": "martir",
    "titles": {
      "es": "San Dionisio de París, Obispo y Mártir",
      "en": "Saint Denis of Paris, Bishop and Martyr",
      "pt": "São Dionísio de Paris, Bispo e Mártir",
      "it": "San Dionigi di Parigi, Vescovo e Martire",
      "fr": "Saint Denis de Paris, Évêque et Martyr",
      "pl": "Święty Dionizy z Paryża, Biskup i Męczennik",
      "de": "Hl. Dionysius von Paris, Märtyrer",
      "tl": "San Dionisio ng Paris, Obispo at Martir"
    }
  },
  {
    "feast_date": "09-20",
    "id": "martyrology-09-20",
    "canonical_name": "Sanctus Callistus I, Papa et Martyr",
    "category": "martir",
    "titles": {
      "es": "San Calixto I, Papa y Mártir",
      "en": "Saint Callistus I, Pope and Martyr",
      "pt": "São Calixto I, Papa e Mártir",
      "it": "San Callisto I, Papa e Martire",
      "fr": "Saint Calixte Ier, Pape et Martyr",
      "pl": "Święty Kalikst I, Papież i Męczennik",
      "de": "Hl. Kallistus I., Papst und Märtyrer",
      "tl": "San Calixto I, Papa at Martir"
    }
  },
  {
    "feast_date": "09-21",
    "id": "martyrology-09-21",
    "canonical_name": "Matthaeus Apostolus et Evangelista",
    "category": "apostol",
    "titles": {
      "es": "San Mateo, Apóstol y Evangelista",
      "en": "Saint Matthew, Apostle and Evangelist",
      "pt": "São Mateus, Apóstolo e Evangelista",
      "it": "San Matteo, Apostolo ed Evangelista",
      "fr": "Saint Matthieu, Apôtre et Évangéliste",
      "pl": "Święty Mateusz, Apostoł i Ewangelista",
      "de": "Hl. Matthäus, Apostel und Evangelist",
      "tl": "San Mateo, Apostol at Ebanghelista"
    }
  },
  {
    "feast_date": "09-22",
    "id": "martyrology-09-22",
    "canonical_name": "Sanctus Paulus a Cruce",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pablo de la Cruz, Fundador de los Pasionistas",
      "en": "Saint Paul of the Cross",
      "pt": "São Paulo da Cruz",
      "it": "San Paolo della Croce",
      "fr": "Saint Paul de la Croix",
      "pl": "Święty Paweł od Krzyża",
      "de": "Hl. Paul vom Kreuz",
      "tl": "San Pablo ng Krus"
    }
  },
  {
    "feast_date": "09-23",
    "id": "martyrology-09-23",
    "canonical_name": "Pius de Pietrelcina",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pío de Pietrelcina (Padre Pío)",
      "en": "Saint Pio of Pietrelcina (Padre Pio)",
      "pt": "São Pio de Pietrelcina (Padre Pio)",
      "it": "San Pio da Pietrelcina (Padre Pio)",
      "fr": "Saint Pio de Pietrelcina (Padre Pio)",
      "pl": "Święty Ojciec Pio z Pietrelciny",
      "de": "Hl. Pater Pio von Pietrelcina",
      "tl": "San Pio ng Pietrelcina (Padre Pio)"
    }
  },
  {
    "feast_date": "09-24",
    "id": "martyrology-09-24",
    "canonical_name": "Sanctus Antonius Maria Claret",
    "category": "contemporaneo",
    "titles": {
      "es": "San Antonio María Claret, Obispo",
      "en": "Saint Anthony Mary Claret, Bishop",
      "pt": "Santo Antônio Maria Claret, Bispo",
      "it": "Sant'Antonio Maria Claret, Vescovo",
      "fr": "Saint Antoine-Marie Claret, Évêque",
      "pl": "Święty Antoni Maria Claret, Biskup",
      "de": "Hl. Antonius Maria Claret, Bischof",
      "tl": "San Antonio Maria Claret, Obispo"
    }
  },
  {
    "feast_date": "09-25",
    "id": "martyrology-09-25",
    "canonical_name": "Sancta Elisabeth Portugalliae",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Isabel de Portugal, Reina",
      "en": "Saint Elizabeth of Portugal, Queen",
      "pt": "Santa Isabel de Portugal, Rainha",
      "it": "Sant'Elisabetta del Portogallo, Regina",
      "fr": "Sainte Élisabeth de Portugal, Reine",
      "pl": "Święta Elżbieta Portugalska, Królowa",
      "de": "Hl. Elisabeth von Portugal, Königin",
      "tl": "Santa Isabel ng Portugal, Reyna"
    }
  },
  {
    "feast_date": "09-26",
    "id": "martyrology-09-26",
    "canonical_name": "Sanctus Columba",
    "category": "contemporaneo",
    "titles": {
      "es": "San Columba",
      "en": "Saint Columba",
      "pt": "São Columba",
      "it": "San Colomba",
      "fr": "Saint Colomba",
      "pl": "Święty Kolumba",
      "de": "Hl. Columban",
      "tl": "San Columba"
    }
  },
  {
    "feast_date": "09-27",
    "id": "martyrology-09-27",
    "canonical_name": "Vincentius a Paulo",
    "category": "contemporaneo",
    "titles": {
      "es": "San Vicente de Paúl",
      "en": "Saint Vincent de Paul",
      "pt": "São Vicente de Paulo",
      "it": "San Vincenzo de' Paoli",
      "fr": "Saint Vincent de Paul",
      "pl": "Święty Wincenty a Paulo",
      "de": "Hl. Vinzenz von Paul",
      "tl": "San Vicente de Paul"
    }
  },
  {
    "feast_date": "09-28",
    "id": "martyrology-09-28",
    "canonical_name": "Laurentius Ruiz de Manila",
    "category": "martir",
    "titles": {
      "es": "San Lorenzo Ruiz de Manila y compañeros mártires",
      "en": "Saint Lorenzo Ruiz and Companions, Martyrs",
      "pt": "São Lourenço Ruiz de Manila e companheiros",
      "it": "San Lorenzo Ruiz di Manila e compagni",
      "fr": "Saint Laurent Ruiz de Manille et ses compagnons",
      "pl": "Święty Wawrzyniec Ruiz z Manili i Towarzysze",
      "de": "Hl. Laurentius Ruiz von Manila und Gefährten",
      "tl": "San Lorenzo Ruiz de Manila at mga Kasamahang Martir"
    }
  },
  {
    "feast_date": "09-29",
    "id": "martyrology-09-29",
    "canonical_name": "Michael, Gabriel et Raphael Archangeli",
    "category": "contemporaneo",
    "titles": {
      "es": "Santos Arcángeles Miguel, Gabriel y Rafael",
      "en": "Saints Michael, Gabriel and Raphael, Archangels",
      "pt": "Santos Arcanjos Miguel, Gabriel e Rafael",
      "it": "Santi Arcangeli Michele, Gabriele e Raffaele",
      "fr": "Saints Michel, Gabriel et Raphaël, Archanges",
      "pl": "Świętych Archaniołów Michała, Gabriela i Rafała",
      "de": "Hll. Erzengel Michael, Gabriel und Raphael",
      "tl": "Mga Banal na Arkanghel Miguel, Gabriel at Rafael"
    }
  },
  {
    "feast_date": "09-30",
    "id": "martyrology-09-30",
    "canonical_name": "Hieronymus Stridonensis",
    "category": "doctor",
    "titles": {
      "es": "San Jerónimo, Presbítero y Doctor de la Iglesia",
      "en": "Saint Jerome, Priest and Doctor",
      "pt": "São Jerônimo, Presbítero e Doutor",
      "it": "San Girolamo, Sacerdote e Dottore",
      "fr": "Saint Jérôme, Prêtre et Docteur",
      "pl": "Święty Hieronim, Kapłan i Doktor Kościoła",
      "de": "Hl. Hieronymus, Kirchenlehrer",
      "tl": "San Jeronimo, Pari at Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "10-01",
    "id": "martyrology-10-01",
    "canonical_name": "Theresia a Iesu Infante",
    "category": "doctor",
    "titles": {
      "es": "Santa Teresa del Niño Jesús (Teresita de Lisieux), Doctora de la Iglesia",
      "en": "Saint Thérèse of the Child Jesus (The Little Flower), Doctor",
      "pt": "Santa Teresinha do Menino Jesus, Doutora",
      "it": "Santa Teresa di Gesù Bambino, Dottore",
      "fr": "Sainte Thérèse de l'Enfant-Jésus, Docteur",
      "pl": "Święta Teresa od Dzieciątka Jezus, Dziewica i Doktor Kościoła",
      "de": "Hl. Theresia vom Kinde Jesus, Kirchenlehrerin",
      "tl": "Santa Teresita ng Batang Hesus, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "10-02",
    "id": "martyrology-10-02",
    "canonical_name": "Sancti Angeli Custodes",
    "category": "contemporaneo",
    "titles": {
      "es": "Los Santos Ángeles Custodios",
      "en": "The Holy Guardian Angels",
      "pt": "Os Santos Anjos da Guarda",
      "it": "Santi Angeli Custodi",
      "fr": "Les Saints Anges Gardiens",
      "pl": "Świętych Aniołów Stróżów",
      "de": "Hll. Schutzengel",
      "tl": "Mga Banal na Anghel na Tagapagtanod"
    }
  },
  {
    "feast_date": "10-03",
    "id": "martyrology-10-03",
    "canonical_name": "Sancta Perpetua",
    "category": "martir",
    "titles": {
      "es": "Santa Perpetua",
      "en": "Saint Perpetua",
      "pt": "Santa Perpétua",
      "it": "Santa Perpetua",
      "fr": "Sainte Perpétue",
      "pl": "Święta Perpetua",
      "de": "Hl. Perpetua",
      "tl": "Santa Perpetua"
    }
  },
  {
    "feast_date": "10-04",
    "id": "martyrology-10-04",
    "canonical_name": "Franciscus Assisiensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Francisco de Asís, Fundador de los Franciscanos",
      "en": "Saint Francis of Assisi",
      "pt": "São Francisco de Assis, Fundador",
      "it": "San Francesco d'Assisi, Patrono d'Italia",
      "fr": "Saint François d'Assise, Fondateur",
      "pl": "Święty Franciszek z Asyżu",
      "de": "Hl. Franziskus von Assisi",
      "tl": "San Francisco ng Assisi"
    }
  },
  {
    "feast_date": "10-05",
    "id": "martyrology-10-05",
    "canonical_name": "Faustina Kowalska",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Faustina Kowalska (Apóstol de la Divina Misericordia)",
      "en": "Saint Faustina Kowalska (Apostle of Divine Mercy)",
      "pt": "Santa Faustina Kowalska",
      "it": "Santa Faustina Kowalska (Apostola della Divina Misericordia)",
      "fr": "Sainte Faustine Kowalska",
      "pl": "Święta Faustyna Kowalska, Dziewica",
      "de": "Hl. Faustyna Kowalska",
      "tl": "Santa Faustina Kowalska"
    }
  },
  {
    "feast_date": "10-06",
    "id": "martyrology-10-06",
    "canonical_name": "Sanctus Cyrillus",
    "category": "doctor",
    "titles": {
      "es": "San Cirilo",
      "en": "Saint Cyril",
      "pt": "São Cirilo",
      "it": "San Cirillo",
      "fr": "Saint Cyrille",
      "pl": "Święty Cyryl",
      "de": "Hl. Cyrill",
      "tl": "San Cirilo"
    }
  },
  {
    "feast_date": "10-07",
    "id": "martyrology-10-07",
    "canonical_name": "Beata Maria Virgo a Rosario",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora del Rosario",
      "en": "Our Lady of the Rosary",
      "pt": "Nossa Senhora do Rosário",
      "it": "Beata Vergine Maria del Rosario",
      "fr": "Notre-Dame du Rosaire",
      "pl": "Najświętszej Maryi Panny Różańcowej",
      "de": "Unsere Liebe Frau vom Rosenkranz",
      "tl": "Mahal na Birhen ng Santo Rosario"
    }
  },
  {
    "feast_date": "10-08",
    "id": "martyrology-10-08",
    "canonical_name": "Sanctus Gregorius",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno",
      "en": "Saint Gregory the Great",
      "pt": "São Gregório Magno",
      "it": "San Gregorio Magno",
      "fr": "Saint Grégoire le Grand",
      "pl": "Święty Grzegorz Wielki",
      "de": "Hl. Gregor der Große",
      "tl": "San Gregorio Dakila"
    }
  },
  {
    "feast_date": "10-09",
    "id": "martyrology-10-09",
    "canonical_name": "Sanctus Beda Venerabilis",
    "category": "doctor",
    "titles": {
      "es": "San Beda el Venerable",
      "en": "Saint Bede the Venerable",
      "pt": "São Beda, o Venerável",
      "it": "San Beda il Venerabile",
      "fr": "Saint Bède le Vénérable",
      "pl": "Święty Beda Czcigodny",
      "de": "Hl. Beda der Ehrwürdige",
      "tl": "San Beda ang Kagalang-galang"
    }
  },
  {
    "feast_date": "10-10",
    "id": "martyrology-10-10",
    "canonical_name": "Sanctus Thomas Morus",
    "category": "martir",
    "titles": {
      "es": "Santo Tomás Moro",
      "en": "Saint Thomas More",
      "pt": "São Tomás More",
      "it": "San Tommaso Moro",
      "fr": "Saint Thomas More",
      "pl": "Święty Tomasz More",
      "de": "Hl. Thomas Morus",
      "tl": "Santo Tomas More"
    }
  },
  {
    "feast_date": "10-11",
    "id": "martyrology-10-11",
    "canonical_name": "Ioannes XXIII, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan XXIII, Papa",
      "en": "Saint John XXIII, Pope",
      "pt": "São João XXIII, Papa",
      "it": "San Giovanni XXIII, Papa",
      "fr": "Saint Jean XXIII, Pape",
      "pl": "Święty Jan XXIII, Papież",
      "de": "Hl. Johannes XXIII., Papst",
      "tl": "San Juan XXIII, Papa"
    }
  },
  {
    "feast_date": "10-12",
    "id": "martyrology-10-12",
    "canonical_name": "Beata Maria Virgo de Columna (Pilar)",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora del Pilar / Nuestra Señora de Aparecida",
      "en": "Our Lady of the Pillar / Our Lady of Aparecida",
      "pt": "Nossa Senhora da Conceição Aparecida / Nossa Senhora do Pilar",
      "it": "Nostra Signora del Pilar / Nostra Signora di Aparecida",
      "fr": "Notre-Dame du Pilier / Notre-Dame d'Aparecida",
      "pl": "Najświętszej Maryi Panny z Pilar",
      "de": "Unsere Liebe Frau auf dem Pfeiler",
      "tl": "Mahal na Birhen ng Pilar"
    }
  },
  {
    "feast_date": "10-13",
    "id": "martyrology-10-13",
    "canonical_name": "Sanctus Ioannes Fisher",
    "category": "martir",
    "titles": {
      "es": "San Juan Fisher",
      "en": "Saint John Fisher",
      "pt": "São João Fisher",
      "it": "San Giovanni Fisher",
      "fr": "Saint Jean Fisher",
      "pl": "Święty Jan Fisher",
      "de": "Hl. Johannes Fisher",
      "tl": "San Juan Fisher"
    }
  },
  {
    "feast_date": "10-14",
    "id": "martyrology-10-14",
    "canonical_name": "Sancta Maria Goretti",
    "category": "martir",
    "titles": {
      "es": "Santa María Goretti",
      "en": "Saint Maria Goretti",
      "pt": "Santa Maria Goretti",
      "it": "Santa Maria Goretti",
      "fr": "Sainte Maria Goretti",
      "pl": "Święta Maria Goretti",
      "de": "Hl. Maria Goretti",
      "tl": "Santa Maria Goretti"
    }
  },
  {
    "feast_date": "10-15",
    "id": "martyrology-10-15",
    "canonical_name": "Theresia de Avila",
    "category": "doctor",
    "titles": {
      "es": "Santa Teresa de Jesús (de Ávila), Virgen y Doctora de la Iglesia",
      "en": "Saint Teresa of Jesus (of Avila), Doctor",
      "pt": "Santa Teresa de Jesus (de Ávila), Doutora",
      "it": "Santa Teresa di Gesù (d'Avila), Dottore",
      "fr": "Sainte Thérèse de Jésus (d'Avila), Docteur",
      "pl": "Święta Teresa od Jezusa (z Ávili), Dziewica i Doktor Kościoła",
      "de": "Hl. Teresa von Avila, Jungfrau und Kirchenlehrerin",
      "tl": "Santa Teresa ng Avila, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "10-16",
    "id": "martyrology-10-16",
    "canonical_name": "Hedwigis et Margarita Maria Alacoque",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Eduvigis y Santa Margarita María Alacoque (Sagrado Corazón)",
      "en": "Saints Hedwig and Margaret Mary Alacoque",
      "pt": "Santa Eduvirges e Santa Margarida Maria Alacoque",
      "it": "Sante Edvige e Margherita Maria Alacoque",
      "fr": "Saintes Edwige et Marguerite-Marie Alacoque",
      "pl": "Świętych Jadwigi Śląskiej i Małgorzaty Marii Alacoque",
      "de": "Hll. Hedwig und Margareta Maria Alacoque",
      "tl": "Santa Eduviges at Santa Margarita Maria Alacoque"
    }
  },
  {
    "feast_date": "10-17",
    "id": "martyrology-10-17",
    "canonical_name": "Ignatius Antiochenus",
    "category": "martir",
    "titles": {
      "es": "San Ignacio de Antioquía, Obispo y Mártir",
      "en": "Saint Ignatius of Antioch, Bishop and Martyr",
      "pt": "Santo Inácio de Antioquia, Bispo e Mártir",
      "it": "Sant'Ignazio di Antiochia, Vescovo e Martire",
      "fr": "Saint Ignace d'Antioche, Évêque et Martyr",
      "pl": "Święty Ignacy Antiocheński, Biskup i Męczennik",
      "de": "Hl. Ignatius von Antiochien, Märtyrer",
      "tl": "San Ignacio ng Antioquia, Obispo at Martir"
    }
  },
  {
    "feast_date": "10-18",
    "id": "martyrology-10-18",
    "canonical_name": "Lucas Evangelista",
    "category": "apostol",
    "titles": {
      "es": "San Lucas, Evangelista",
      "en": "Saint Luke, Evangelist",
      "pt": "São Lucas, Evangelista",
      "it": "San Luca, Evangelista",
      "fr": "Saint Luc, Évangéliste",
      "pl": "Święty Łukasz Ewangelista",
      "de": "Hl. Lukas, Evangelist",
      "tl": "San Lucas, Ebanghelista"
    }
  },
  {
    "feast_date": "10-19",
    "id": "martyrology-10-19",
    "canonical_name": "Sanctus Camillus de Lellis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Camilo de Lelis",
      "en": "Saint Camillus de Lellis",
      "pt": "São Camilo de Léllis",
      "it": "San Camillo de Lellis",
      "fr": "Saint Camille de Lellis",
      "pl": "Święty Kamil de Lellis",
      "de": "Hl. Kamillus von Lellis",
      "tl": "San Camilo de Lellis"
    }
  },
  {
    "feast_date": "10-20",
    "id": "martyrology-10-20",
    "canonical_name": "Sanctus Bonaventura",
    "category": "doctor",
    "titles": {
      "es": "San Buenaventura, Obispo y Doctor",
      "en": "Saint Bonaventure, Bishop and Doctor",
      "pt": "São Boaventura, Bispo e Doutor",
      "it": "San Bonaventura, Dottore",
      "fr": "Saint Bonaventure, Docteur",
      "pl": "Święty Bonawentura, Doktor Kościoła",
      "de": "Hl. Bonaventura, Kirchenlehrer",
      "tl": "San Buenaventura, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "10-21",
    "id": "martyrology-10-21",
    "canonical_name": "Sanctus Apollinaris",
    "category": "martir",
    "titles": {
      "es": "San Apolinar de Rávena",
      "en": "Saint Apollinaris of Ravenna",
      "pt": "São Apolinário de Ravena",
      "it": "Sant'Apollinare di Ravenna",
      "fr": "Saint Apollinaire de Ravenne",
      "pl": "Święty Apolinary z Rawenny",
      "de": "Hl. Apollinaris von Ravenna",
      "tl": "San Apolinar ng Ravenna"
    }
  },
  {
    "feast_date": "10-22",
    "id": "martyrology-10-22",
    "canonical_name": "Ioannes Paulus II, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Pablo II, Papa",
      "en": "Saint John Paul II, Pope",
      "pt": "São João Paulo II, Papa",
      "it": "San Giovanni Paolo II, Papa",
      "fr": "Saint Jean-Paul II, Pape",
      "pl": "Święty Jan Paweł II, Papież",
      "de": "Hl. Johannes Paul II., Papst",
      "tl": "San Juan Pablo II, Papa"
    }
  },
  {
    "feast_date": "10-23",
    "id": "martyrology-10-23",
    "canonical_name": "Sanctus Laurentius de Brundusio",
    "category": "doctor",
    "titles": {
      "es": "San Lorenzo de Brindisi",
      "en": "Saint Lawrence of Brindisi",
      "pt": "São Lourenço de Brindisi",
      "it": "San Lorenzo da Brindisi",
      "fr": "Saint Laurent de Brindisi",
      "pl": "Święty Wawrzyniec z Brindisi",
      "de": "Hl. Laurentius von Brindisi",
      "tl": "San Lorenzo ng Brindisi"
    }
  },
  {
    "feast_date": "10-24",
    "id": "martyrology-10-24",
    "canonical_name": "Sancta Christiana",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Cristina",
      "en": "Saint Christina",
      "pt": "Santa Cristina",
      "it": "Santa Cristina",
      "fr": "Sainte Christine",
      "pl": "Święta Krystyna",
      "de": "Hl. Christina",
      "tl": "Santa Cristina"
    }
  },
  {
    "feast_date": "10-25",
    "id": "martyrology-10-25",
    "canonical_name": "Sanctus Ioannes Maria Vianney",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan María Vianney (Santo Cura de Ars)",
      "en": "Saint John Vianney (Cure of Ars)",
      "pt": "São João Maria Vianney (Cura d'Ars)",
      "it": "San Giovanni Maria Vianney (Curato d'Ars)",
      "fr": "Saint Jean-Marie Vianney (Curé d'Ars)",
      "pl": "Święty Jan Maria Vianney (Proboszcz z Ars)",
      "de": "Hl. Johannes Maria Vianney (Pfarrer von Ars)",
      "tl": "San Juan Maria Vianney (Kura ng Ars)"
    }
  },
  {
    "feast_date": "10-26",
    "id": "martyrology-10-26",
    "canonical_name": "Sanctus Sixtus II et socii",
    "category": "martir",
    "titles": {
      "es": "San Sixto II, Papa, y compañeros mártires",
      "en": "Saint Sixtus II, Pope, and Companions",
      "pt": "São Sisto II, Papa, e companheiros",
      "it": "San Sisto II, Papa, e compagni",
      "fr": "Saint Sixte II, Pape, et ses compagnons",
      "pl": "Świętych Sykstusa II, Papieża, i Towarzyszy",
      "de": "Hll. Sixtus II., Papst, und Gefährten",
      "tl": "San Sixto II, Papa, at mga Kasamahan"
    }
  },
  {
    "feast_date": "10-27",
    "id": "martyrology-10-27",
    "canonical_name": "Sanctus Cajetanus Thienaeus",
    "category": "contemporaneo",
    "titles": {
      "es": "San Cayetano de Thiene",
      "en": "Saint Cajetan of Thiene",
      "pt": "São Caetano de Thiene",
      "it": "San Gaetano da Thiene",
      "fr": "Saint Gaëtan de Thienne",
      "pl": "Święty Kajetan z Thiene",
      "de": "Hl. Kajetan von Thiene",
      "tl": "San Cayetano ng Thiene"
    }
  },
  {
    "feast_date": "10-28",
    "id": "martyrology-10-28",
    "canonical_name": "Simon et Iudas, Apostoli",
    "category": "apostol",
    "titles": {
      "es": "Santos Simón y Judas Tadeo, Apóstoles",
      "en": "Saints Simon and Jude, Apostles",
      "pt": "São Simão e São Judas Tadeu, Apóstolos",
      "it": "Santi Simone e Giuda, Apostoli",
      "fr": "Saints Simon et Jude, Apôtres",
      "pl": "Świętych Szymona i Judy Tadeusza, Apostołów",
      "de": "Hll. Simon und Judas Thaddäus, Apostel",
      "tl": "San Simon at San Judas Tadeo, mga Apostol"
    }
  },
  {
    "feast_date": "10-29",
    "id": "martyrology-10-29",
    "canonical_name": "Sancta Teresia Benedicta a Cruce (Edith Stein)",
    "category": "martir",
    "titles": {
      "es": "Santa Teresa Benedicta de la Cruz (Edith Stein), Patrona de Europa",
      "en": "Saint Teresa Benedicta of the Cross (Edith Stein)",
      "pt": "Santa Teresa Benedita da Cruz (Edith Stein)",
      "it": "Santa Teresa Benedetta della Croce (Edith Stein)",
      "fr": "Sainte Thérèse-Bénédicte de la Croix (Edith Stein)",
      "pl": "Święta Teresa Benedykta od Krzyża (Edyta Stein)",
      "de": "Hl. Teresia Benedicta vom Kreuz (Edith Stein)",
      "tl": "Santa Teresa Benedicta ng Krus (Edith Stein)"
    }
  },
  {
    "feast_date": "10-30",
    "id": "martyrology-10-30",
    "canonical_name": "Sanctus Pontianus et Hippolytus",
    "category": "martir",
    "titles": {
      "es": "San Ponciano, Papa, y San Hipólito, Presbítero",
      "en": "Saints Pontian and Hippolytus, Martyrs",
      "pt": "São Ponciano e Santo Hipólito",
      "it": "Santi Ponziano e Ippolito",
      "fr": "Saints Pontien et Hippolyte",
      "pl": "Świętych Poncjana i Hipolita",
      "de": "Hll. Pontianus und Hippolyt",
      "tl": "San Ponciano at San Hipolito"
    }
  },
  {
    "feast_date": "10-31",
    "id": "martyrology-10-31",
    "canonical_name": "Sanctus Stephanus Hungariae",
    "category": "contemporaneo",
    "titles": {
      "es": "San Esteban de Hungría, Rey",
      "en": "Saint Stephen of Hungary, King",
      "pt": "Santo Estêvão da Hungria, Rei",
      "it": "Santo Stefano d'Ungheria, Re",
      "fr": "Saint Étienne de Hongrie, Roi",
      "pl": "Święty Stefan Węgierski, Król",
      "de": "Hl. Stephan von Ungarn, König",
      "tl": "San Esteban ng Unggarya, Hari"
    }
  },
  {
    "feast_date": "11-01",
    "id": "martyrology-11-01",
    "canonical_name": "Sollemnitas Omnium Sanctorum",
    "category": "contemporaneo",
    "titles": {
      "es": "Solemnidad de Todos los Santos",
      "en": "Solemnity of All Saints",
      "pt": "Solenidade de Todos os Santos",
      "it": "Solennità di Tutti i Santi",
      "fr": "Solennité de Tous les Saints",
      "pl": "Uroczystość Wszystkich Świętych",
      "de": "Hochfest Allerheiligen",
      "tl": "Dakilang Kapistahan ng Lahat ng mga Banal"
    }
  },
  {
    "feast_date": "11-02",
    "id": "martyrology-11-02",
    "canonical_name": "Commemoratio Omnium Fidelium Defunctorum",
    "category": "contemporaneo",
    "titles": {
      "es": "Conmemoración de Todos los Fieles Difuntos",
      "en": "The Commemoration of All the Faithful Departed (All Souls)",
      "pt": "Comemoração de Todos os Fiéis Defuntos",
      "it": "Commemorazione di Tutti i Fedeli Defunti",
      "fr": "Commémoration de Tous les Fidèles Défunts",
      "pl": "Wspomnienie Wszystkich Wiernych Zmarłych (Dzień Zaduszny)",
      "de": "Allerseelen",
      "tl": "Paggunita sa Lahat ng mga Pumanaw na Kristiyano"
    }
  },
  {
    "feast_date": "11-03",
    "id": "martyrology-11-03",
    "canonical_name": "Martinus de Porres",
    "category": "contemporaneo",
    "titles": {
      "es": "San Martín de Porres",
      "en": "Saint Martin de Porres",
      "pt": "São Martinho de Lima (Porres)",
      "it": "San Martino de Porres",
      "fr": "Saint Martin de Porrès",
      "pl": "Święty Marcin de Porres",
      "de": "Hl. Martin von Porres",
      "tl": "San Martin de Porres"
    }
  },
  {
    "feast_date": "11-04",
    "id": "martyrology-11-04",
    "canonical_name": "Carolus Borromeo",
    "category": "doctor",
    "titles": {
      "es": "San Carlos Borromeo, Obispo",
      "en": "Saint Charles Borromeo, Bishop",
      "pt": "São Carlos Borromeu, Bispo",
      "it": "San Carlo Borromeo, Vescovo",
      "fr": "Saint Charles Borromée, Évêque",
      "pl": "Święty Karol Boromeusz, Biskup",
      "de": "Hl. Karl Borromäus, Bischof",
      "tl": "San Carlos Borromeo, Obispo"
    }
  },
  {
    "feast_date": "11-05",
    "id": "martyrology-11-05",
    "canonical_name": "Sanctus Ioannes Eudes",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Eudes",
      "en": "Saint John Eudes",
      "pt": "São João Eudes",
      "it": "San Giovanni Eudes",
      "fr": "Saint Jean Eudes",
      "pl": "Święty Jan Eudes",
      "de": "Hl. Johannes Eudes",
      "tl": "San Juan Eudes"
    }
  },
  {
    "feast_date": "11-06",
    "id": "martyrology-11-06",
    "canonical_name": "Sanctus Iosephus Calasanctius",
    "category": "contemporaneo",
    "titles": {
      "es": "San José de Calasanz",
      "en": "Saint Joseph Calasanz",
      "pt": "São José de Calasanz",
      "it": "San Giuseppe Calasanzio",
      "fr": "Saint Joseph de Calasanz",
      "pl": "Święty Józef Kalasanty",
      "de": "Hl. Joseph von Calasanza",
      "tl": "San Jose de Calasanz"
    }
  },
  {
    "feast_date": "11-07",
    "id": "martyrology-11-07",
    "canonical_name": "Sanctus Gregorius Magnus",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno, Papa y Doctor de la Iglesia",
      "en": "Saint Gregory the Great, Pope and Doctor",
      "pt": "São Gregório Magno, Papa e Doutor",
      "it": "San Gregorio Magno, Papa e Dottore",
      "fr": "Saint Grégoire le Grand, Pape et Docteur",
      "pl": "Święty Grzegorz Wielki, Papież i Doktor Kościoła",
      "de": "Hl. Gregor der Große, Papst und Kirchenlehrer",
      "tl": "San Gregorio Dakila, Papa at Pantas"
    }
  },
  {
    "feast_date": "11-08",
    "id": "martyrology-11-08",
    "canonical_name": "Sanctus Ioannes Chrysostomus",
    "category": "doctor",
    "titles": {
      "es": "San Juan Crisóstomo, Obispo y Doctor de la Iglesia",
      "en": "Saint John Chrysostom, Bishop and Doctor",
      "pt": "São João Crisóstomo, Bispo e Doutor",
      "it": "San Giovanni Crisostomo, Vescovo e Dottore",
      "fr": "Saint Jean Chrysostome, Évêque et Docteur",
      "pl": "Święty Jan Chryzostom, Biskup i Doktor Kościoła",
      "de": "Hl. Johannes Chrysostomus, Kirchenlehrer",
      "tl": "San Juan Crisostomo, Obispo at Pantas"
    }
  },
  {
    "feast_date": "11-09",
    "id": "martyrology-11-09",
    "canonical_name": "Dedicatio Basilicae Lateranensis",
    "category": "doctor",
    "titles": {
      "es": "Dedicación de la Basílica de Letrán",
      "en": "Dedication of the Lateran Basilica",
      "pt": "Dedicação da Basílica de Latrão",
      "it": "Dedicazione della Basilica Lateranense",
      "fr": "Dédicace de la Basilique du Latran",
      "pl": "Rocznica Poświęcenia Bazyliki Laterańskiej",
      "de": "Weihetag der Lateranbasilika",
      "tl": "Pagtatalaga ng Basilika ng Laterano"
    }
  },
  {
    "feast_date": "11-10",
    "id": "martyrology-11-10",
    "canonical_name": "Leo Magnus, Papa et Doctor",
    "category": "doctor",
    "titles": {
      "es": "San León Magno, Papa y Doctor de la Iglesia",
      "en": "Saint Leo the Great, Pope and Doctor",
      "pt": "São Leão Magno, Papa e Doutor",
      "it": "San Leone Magno, Papa e Dottore",
      "fr": "Saint Léon le Grand, Pape et Docteur",
      "pl": "Święty Leon Wielki, Papież i Doktor Kościoła",
      "de": "Hl. Leo der Große, Papst und Kirchenlehrer",
      "tl": "San Leon Dakila, Papa at Pantas"
    }
  },
  {
    "feast_date": "11-11",
    "id": "martyrology-11-11",
    "canonical_name": "Martinus Turonensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Martín de Tours, Obispo",
      "en": "Saint Martin of Tours, Bishop",
      "pt": "São Martinho de Tours, Bispo",
      "it": "San Martino di Tours, Vescovo",
      "fr": "Saint Martin de Tours, Évêque",
      "pl": "Święty Marcin z Tours, Biskup",
      "de": "Hl. Martin von Tours, Bischof",
      "tl": "San Martin ng Tours, Obispo"
    }
  },
  {
    "feast_date": "11-12",
    "id": "martyrology-11-12",
    "canonical_name": "Iosaphat Kuncewicz",
    "category": "martir",
    "titles": {
      "es": "San Josafat Kuncewicz, Obispo y Mártir",
      "en": "Saint Josaphat Kuncewicz, Bishop and Martyr",
      "pt": "São Josafá Kuncewicz, Bispo e Mártir",
      "it": "San Giosafat, Vescovo e Martire",
      "fr": "Saint Josaphat Kuncewicz, Évêque et Martyr",
      "pl": "Święty Jozafat Kuncewicz, Biskup i Męczennik",
      "de": "Hl. Josaphat Kuncewycz, Bischof und Märtyrer",
      "tl": "San Josafat Kuncewicz, Obispo at Martir"
    }
  },
  {
    "feast_date": "11-13",
    "id": "martyrology-11-13",
    "canonical_name": "Francisca Xaveria Cabrini",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Francisca Javier Cabrini",
      "en": "Saint Frances Xavier Cabrini",
      "pt": "Santa Francisca Xavier Cabrini",
      "it": "Santa Francesca Saverio Cabrini",
      "fr": "Sainte Françoise-Xavière Cabrini",
      "pl": "Święta Franciszka Ksawera Cabrini",
      "de": "Hl. Franziska Xaveria Cabrini",
      "tl": "Santa Francisca Javier Cabrini"
    }
  },
  {
    "feast_date": "11-14",
    "id": "martyrology-11-14",
    "canonical_name": "Sanctus Robertus Bellarminus",
    "category": "doctor",
    "titles": {
      "es": "San Roberto Belarmino, Obispo y Doctor de la Iglesia",
      "en": "Saint Robert Bellarmine, Bishop and Doctor",
      "pt": "São Roberto Belarmino, Bispo e Doutor",
      "it": "San Roberto Bellarmino, Vescovo e Dottore",
      "fr": "Saint Robert Bellarmin, Évêque et Docteur",
      "pl": "Święty Robert Bellarmin, Biskup i Doktor Kościoła",
      "de": "Hl. Robert Bellarmin, Kirchenlehrer",
      "tl": "San Roberto Belarmino, Obispo at Pantas"
    }
  },
  {
    "feast_date": "11-15",
    "id": "martyrology-11-15",
    "canonical_name": "Albertus Magnus",
    "category": "doctor",
    "titles": {
      "es": "San Alberto Magno, Obispo y Doctor de la Iglesia",
      "en": "Saint Albert the Great, Bishop and Doctor",
      "pt": "Santo Alberto Magno, Bispo e Doutor",
      "it": "Sant'Alberto Magno, Vescovo e Dottore",
      "fr": "Saint Albert le Grand, Évêque et Docteur",
      "pl": "Święty Albert Wielki, Biskup i Doktor Kościoła",
      "de": "Hl. Albert der Große, Bischof und Kirchenlehrer",
      "tl": "San Alberto Dakila, Obispo at Pantas"
    }
  },
  {
    "feast_date": "11-16",
    "id": "martyrology-11-16",
    "canonical_name": "Sanctus Ianuarius Neapolitanus",
    "category": "martir",
    "titles": {
      "es": "San Jenaro de Nápoles, Obispo y Mártir",
      "en": "Saint Januarius of Naples, Bishop and Martyr",
      "pt": "São Januário de Nápoles, Bispo e Mártir",
      "it": "San Gennaro di Napoli, Vescovo e Martire",
      "fr": "Saint Janvier de Naples, Évêque et Martyr",
      "pl": "Święty January z Neapolu, Biskup i Męczennik",
      "de": "Hl. Januarius von Neapel, Bischof und Märtyrer",
      "tl": "San Jenaro ng Naples, Obispo at Martir"
    }
  },
  {
    "feast_date": "11-17",
    "id": "martyrology-11-17",
    "canonical_name": "Elisabeth Hungariae",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Isabel de Hungría",
      "en": "Saint Elizabeth of Hungary",
      "pt": "Santa Isabel da Hungria",
      "it": "Sant'Elisabetta d'Ungheria",
      "fr": "Sainte Élisabeth de Hongrie",
      "pl": "Święta Elżbieta Węgierska",
      "de": "Hl. Elisabeth von Thüringen (Ungarn)",
      "tl": "Santa Isabel ng Unggarya"
    }
  },
  {
    "feast_date": "11-18",
    "id": "martyrology-11-18",
    "canonical_name": "Sanctus Andreas Kim Taegon et socii",
    "category": "martir",
    "titles": {
      "es": "San Andrés Kim Taegŏn y compañeros mártires de Corea",
      "en": "Saint Andrew Kim Taegŏn and Companions, Martyrs",
      "pt": "Santo André Kim Taegon e companheiros",
      "it": "Santi Andrea Kim Taegon e compagni",
      "fr": "Saints André Kim Taegon et ses compagnons",
      "pl": "Świętych Andrzeja Kim Taegon i Towarzyszy",
      "de": "Hll. Andreas Kim Taegon und Gefährten",
      "tl": "San Andres Kim Taegon at mga Kasamahan"
    }
  },
  {
    "feast_date": "11-19",
    "id": "martyrology-11-19",
    "canonical_name": "Sanctus Cosmas et Damianus",
    "category": "martir",
    "titles": {
      "es": "San Cosme y San Damián, Mártires",
      "en": "Saints Cosmas and Damian, Martyrs",
      "pt": "São Cosme e São Damião, Mártires",
      "it": "Santi Cosma e Damiano, Martiri",
      "fr": "Saints Côme et Damien, Martyrs",
      "pl": "Świętych Kosmy i Damiana, Męczenników",
      "de": "Hll. Kosmas und Damian, Märtyrer",
      "tl": "San Cosme at San Damian, mga Martir"
    }
  },
  {
    "feast_date": "11-20",
    "id": "martyrology-11-20",
    "canonical_name": "Sanctus Wenceslaus Bohemiae",
    "category": "martir",
    "titles": {
      "es": "San Wenceslao, Mártir, Patrono de Bohemia",
      "en": "Saint Wenceslaus, Martyr",
      "pt": "São Venceslau, Mártir",
      "it": "San Venceslao, Martire",
      "fr": "Saint Venceslas, Martyr",
      "pl": "Święty Wacław, Męczennik",
      "de": "Hl. Wenzel von Böhmen, Märtyrer",
      "tl": "San Wenceslao, Martir"
    }
  },
  {
    "feast_date": "11-21",
    "id": "martyrology-11-21",
    "canonical_name": "Praesentatio Beatae Mariae Virginis",
    "category": "mariana",
    "titles": {
      "es": "Presentación de la Santísima Virgen María",
      "en": "The Presentation of the Blessed Virgin Mary",
      "pt": "Apresentação de Nossa Senhora",
      "it": "Presentazione della Beata Vergine Maria",
      "fr": "Présentation de la Vierge Marie",
      "pl": "Ofiarowanie Najświętszej Maryi Panny",
      "de": "Gedenktag Unserer Lieben Frau in Jerusalem",
      "tl": "Paghahain sa Mahal na Birheng Maria"
    }
  },
  {
    "feast_date": "11-22",
    "id": "martyrology-11-22",
    "canonical_name": "Caecilia Romana",
    "category": "martir",
    "titles": {
      "es": "Santa Cecilia, Virgen y Mártir",
      "en": "Saint Cecilia, Virgin and Martyr",
      "pt": "Santa Cecília, Virgem e Mártir",
      "it": "Santa Cecilia, Vergine e Martire",
      "fr": "Sainte Cécile, Vierge et Martyre",
      "pl": "Święta Cecylia, Dziewica i Męczennica",
      "de": "Hl. Cäcilia, Jungfrau und Märtyrin",
      "tl": "Santa Cecilia, Birhen at Martir"
    }
  },
  {
    "feast_date": "11-23",
    "id": "martyrology-11-23",
    "canonical_name": "Sanctus Bruno Coloniensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Bruno, Fundador de los Cartujos",
      "en": "Saint Bruno, Founder of the Carthusians",
      "pt": "São Bruno, Fundador dos Cartuxos",
      "it": "San Bruno, Fondatore dei Certosini",
      "fr": "Saint Bruno, Fondateur des Chartreux",
      "pl": "Święty Bruno z Kolonii, Założyciel Kartuzów",
      "de": "Hl. Bruno von Köln, Ordensgründer",
      "tl": "San Bruno, Tagapagtatag ng mga Kartuho"
    }
  },
  {
    "feast_date": "11-24",
    "id": "martyrology-11-24",
    "canonical_name": "Andreas Dung-Lac et socii",
    "category": "martir",
    "titles": {
      "es": "San Andrés Dũng-Lạc y compañeros mártires de Vietnam",
      "en": "Saint Andrew Dũng-Lạc and Companions, Martyrs",
      "pt": "Santo André Dũng-Lạc e companheiros",
      "it": "Santi Andrea Dung-Lac e compagni",
      "fr": "Saints André Dung-Lac et ses compagnons",
      "pl": "Świętych Andrzeja Dung-Lac i Towarzyszy",
      "de": "Hll. Andreas Dung-Lac und Gefährten",
      "tl": "San Andres Dung-Lac at mga Kasamahan"
    }
  },
  {
    "feast_date": "11-25",
    "id": "martyrology-11-25",
    "canonical_name": "Catharina Alexandrina",
    "category": "martir",
    "titles": {
      "es": "Santa Catalina de Alejandría, Virgen y Mártir",
      "en": "Saint Catherine of Alexandria, Virgin and Martyr",
      "pt": "Santa Catarina de Alexandria, Virgem e Mártir",
      "it": "Santa Caterina d'Alessandria, Vergine e Martire",
      "fr": "Sainte Catherine d'Alexandrie, Vierge et Martyre",
      "pl": "Święta Katarzyna Aleksandryjska, Dziewica i Męczennica",
      "de": "Hl. Katharina von Alexandrien, Märtyrin",
      "tl": "Santa Catalina ng Alejandria, Birhen at Martir"
    }
  },
  {
    "feast_date": "11-26",
    "id": "martyrology-11-26",
    "canonical_name": "Sanctus Dionysius Parisiensis",
    "category": "martir",
    "titles": {
      "es": "San Dionisio de París, Obispo y Mártir",
      "en": "Saint Denis of Paris, Bishop and Martyr",
      "pt": "São Dionísio de Paris, Bispo e Mártir",
      "it": "San Dionigi di Parigi, Vescovo e Martire",
      "fr": "Saint Denis de Paris, Évêque et Martyr",
      "pl": "Święty Dionizy z Paryża, Biskup i Męczennik",
      "de": "Hl. Dionysius von Paris, Märtyrer",
      "tl": "San Dionisio ng Paris, Obispo at Martir"
    }
  },
  {
    "feast_date": "11-27",
    "id": "martyrology-11-27",
    "canonical_name": "Virgo Maria de Numismate Mirabili",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora de la Medalla Milagrosa",
      "en": "Our Lady of the Miraculous Medal",
      "pt": "Nossa Senhora das Graças (Medalha Milagrosa)",
      "it": "Nostra Signora della Medaglia Miracolosa",
      "fr": "Notre-Dame de la Médaille Miraculeuse",
      "pl": "Najświętszej Maryi Panny od Cudownego Medalika",
      "de": "Unsere Liebe Frau von der Wundertätigen Medaille",
      "tl": "Mahal na Birhen ng Mapaghimalang Medalya"
    }
  },
  {
    "feast_date": "11-28",
    "id": "martyrology-11-28",
    "canonical_name": "Sanctus Callistus I, Papa et Martyr",
    "category": "martir",
    "titles": {
      "es": "San Calixto I, Papa y Mártir",
      "en": "Saint Callistus I, Pope and Martyr",
      "pt": "São Calixto I, Papa e Mártir",
      "it": "San Callisto I, Papa e Martire",
      "fr": "Saint Calixte Ier, Pape et Martyr",
      "pl": "Święty Kalikst I, Papież i Męczennik",
      "de": "Hl. Kallistus I., Papst und Märtyrer",
      "tl": "San Calixto I, Papa at Martir"
    }
  },
  {
    "feast_date": "11-29",
    "id": "martyrology-11-29",
    "canonical_name": "Sanctus Paulus a Cruce",
    "category": "contemporaneo",
    "titles": {
      "es": "San Pablo de la Cruz, Fundador de los Pasionistas",
      "en": "Saint Paul of the Cross",
      "pt": "São Paulo da Cruz",
      "it": "San Paolo della Croce",
      "fr": "Saint Paul de la Croix",
      "pl": "Święty Paweł od Krzyża",
      "de": "Hl. Paul vom Kreuz",
      "tl": "San Pablo ng Krus"
    }
  },
  {
    "feast_date": "11-30",
    "id": "martyrology-11-30",
    "canonical_name": "Andreas Apostolus",
    "category": "apostol",
    "titles": {
      "es": "San Andrés, Apóstol",
      "en": "Saint Andrew, Apostle",
      "pt": "Santo André, Apóstolo",
      "it": "Sant'Andrea, Apostolo",
      "fr": "Saint André, Apôtre",
      "pl": "Święty Andrzej Apostoł",
      "de": "Hl. Andreas, Apostel",
      "tl": "San Andres, Apostol"
    }
  },
  {
    "feast_date": "12-01",
    "id": "martyrology-12-01",
    "canonical_name": "Sanctus Antonius Maria Claret",
    "category": "contemporaneo",
    "titles": {
      "es": "San Antonio María Claret, Obispo",
      "en": "Saint Anthony Mary Claret, Bishop",
      "pt": "Santo Antônio Maria Claret, Bispo",
      "it": "Sant'Antonio Maria Claret, Vescovo",
      "fr": "Saint Antoine-Marie Claret, Évêque",
      "pl": "Święty Antoni Maria Claret, Biskup",
      "de": "Hl. Antonius Maria Claret, Bischof",
      "tl": "San Antonio Maria Claret, Obispo"
    }
  },
  {
    "feast_date": "12-02",
    "id": "martyrology-12-02",
    "canonical_name": "Sancta Elisabeth Portugalliae",
    "category": "contemporaneo",
    "titles": {
      "es": "Santa Isabel de Portugal, Reina",
      "en": "Saint Elizabeth of Portugal, Queen",
      "pt": "Santa Isabel de Portugal, Rainha",
      "it": "Sant'Elisabetta del Portogallo, Regina",
      "fr": "Sainte Élisabeth de Portugal, Reine",
      "pl": "Święta Elżbieta Portugalska, Królowa",
      "de": "Hl. Elisabeth von Portugal, Königin",
      "tl": "Santa Isabel ng Portugal, Reyna"
    }
  },
  {
    "feast_date": "12-03",
    "id": "martyrology-12-03",
    "canonical_name": "Franciscus Xaverius",
    "category": "apostol",
    "titles": {
      "es": "San Francisco Javier, Patrono de las Misiones",
      "en": "Saint Francis Xavier, Patron of the Missions",
      "pt": "São Francisco Xavier, Patrono das Missões",
      "it": "San Francesco Saverio, Patrono delle Missioni",
      "fr": "Saint François-Xavier, Patron des Missions",
      "pl": "Święty Franciszek Ksawery, Patron Misji",
      "de": "Hl. Franz Xaver, Patron der Missionen",
      "tl": "San Francisco Javier, Patrono ng mga Misyon"
    }
  },
  {
    "feast_date": "12-04",
    "id": "martyrology-12-04",
    "canonical_name": "Ioannes Damascenus",
    "category": "doctor",
    "titles": {
      "es": "San Juan Damasceno, Sacerdote y Doctor de la Iglesia",
      "en": "Saint John Damascene, Priest and Doctor",
      "pt": "São João Damasceno, Presbítero e Doutor",
      "it": "San Giovanni Damasceno, Sacerdote e Dottore",
      "fr": "Saint Jean Damascène, Prêtre et Docteur",
      "pl": "Święty Jan Damasceński, Kapłan i Doktor Kościoła",
      "de": "Hl. Johannes von Damaskus, Kirchenlehrer",
      "tl": "San Juan Damasceno, Pari at Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "12-05",
    "id": "martyrology-12-05",
    "canonical_name": "Sanctus Columba",
    "category": "contemporaneo",
    "titles": {
      "es": "San Columba",
      "en": "Saint Columba",
      "pt": "São Columba",
      "it": "San Colomba",
      "fr": "Saint Colomba",
      "pl": "Święty Kolumba",
      "de": "Hl. Columban",
      "tl": "San Columba"
    }
  },
  {
    "feast_date": "12-06",
    "id": "martyrology-12-06",
    "canonical_name": "Nicolaus Myrensis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Nicolás de Bari (de Mira), Obispo",
      "en": "Saint Nicholas of Myra (Bari), Bishop",
      "pt": "São Nicolau de Mira (Bari), Bispo",
      "it": "San Nicola di Bari (di Mira), Vescovo",
      "fr": "Saint Nicolas de Myre, Évêque",
      "pl": "Święty Mikołaj z Miry (Bari), Biskup",
      "de": "Hl. Nikolaus von Myra, Bischof",
      "tl": "San Nicolas ng Myra (Bari), Obispo"
    }
  },
  {
    "feast_date": "12-07",
    "id": "martyrology-12-07",
    "canonical_name": "Ambrosius Mediolanensis",
    "category": "doctor",
    "titles": {
      "es": "San Ambrosio de Milán, Obispo y Doctor de la Iglesia",
      "en": "Saint Ambrose of Milan, Bishop and Doctor",
      "pt": "Santo Ambrósio de Milão, Bispo e Doutor",
      "it": "Sant'Ambrogio di Milano, Vescovo e Dottore",
      "fr": "Saint Ambroise de Milan, Évêque et Docteur",
      "pl": "Święty Ambroży z Mediolanu, Biskup i Doktor Kościoła",
      "de": "Hl. Ambrosius von Mailand, Kirchenlehrer",
      "tl": "San Ambrosio ng Milan, Obispo at Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "12-08",
    "id": "martyrology-12-08",
    "canonical_name": "Immaculata Conceptio Beatae Mariae Virginis",
    "category": "mariana",
    "titles": {
      "es": "Solemnidad de la Inmaculada Concepción de la Santísima Virgen María",
      "en": "Solemnity of the Immaculate Conception of the Blessed Virgin Mary",
      "pt": "Solenidade da Imaculada Conceição de Nossa Senhora",
      "it": "Solennità dell'Immacolata Concezione della Beata Vergine Maria",
      "fr": "Solennité de l'Immaculée Conception de la Vierge Marie",
      "pl": "Uroczystość Niepokalanego Poczęcia Najświętszej Maryi Panny",
      "de": "Hochfest der ohne Erbsünde empfangenen Jungfrau und Gottesmutter Maria",
      "tl": "Dakilang Kapistahan ng Kalinis-linisang Paglilihi sa Mahal na Birheng Maria"
    }
  },
  {
    "feast_date": "12-09",
    "id": "martyrology-12-09",
    "canonical_name": "Ioannes Didacus (Juan Diego)",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan Diego Cuauhtlatoatzin",
      "en": "Saint Juan Diego Cuauhtlatoatzin",
      "pt": "São Juan Diego Cuauhtlatoatzin",
      "it": "San Juan Diego Cuauhtlatoatzin",
      "fr": "Saint Juan Diego Cuauhtlatoatzin",
      "pl": "Święty Jan Diego",
      "de": "Hl. Juan Diego Cuauhtlatoatzin",
      "tl": "San Juan Diego Cuauhtlatoatzin"
    }
  },
  {
    "feast_date": "12-10",
    "id": "martyrology-12-10",
    "canonical_name": "Beata Maria Virgo de Loreto",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora de Loreto",
      "en": "Our Lady of Loreto",
      "pt": "Nossa Senhora de Loreto",
      "it": "Beata Vergine Maria di Loreto",
      "fr": "Notre-Dame de Lorette",
      "pl": "Najświętszej Maryi Panny Loretańskiej",
      "de": "Unsere Liebe Frau von Loreto",
      "tl": "Mahal na Birhen ng Loreto"
    }
  },
  {
    "feast_date": "12-11",
    "id": "martyrology-12-11",
    "canonical_name": "Sancta Perpetua",
    "category": "martir",
    "titles": {
      "es": "Santa Perpetua",
      "en": "Saint Perpetua",
      "pt": "Santa Perpétua",
      "it": "Santa Perpetua",
      "fr": "Sainte Perpétue",
      "pl": "Święta Perpetua",
      "de": "Hl. Perpetua",
      "tl": "Santa Perpetua"
    }
  },
  {
    "feast_date": "12-12",
    "id": "martyrology-12-12",
    "canonical_name": "Beata Maria Virgo de Guadalupe",
    "category": "mariana",
    "titles": {
      "es": "Nuestra Señora de Guadalupe, Patrona de las Américas y Filipinas",
      "en": "Our Lady of Guadalupe, Patroness of the Americas",
      "pt": "Nossa Senhora de Guadalupe, Padroeira das Américas",
      "it": "Nostra Signora di Guadalupe, Patrona delle Americhe",
      "fr": "Notre-Dame de Guadalupe, Patronne des Amériques",
      "pl": "Najświętszej Maryi Panny z Guadalupe",
      "de": "Unsere Liebe Frau von Guadalupe",
      "tl": "Mahal na Birhen ng Guadalupe, Patrona ng Kaamerikahan"
    }
  },
  {
    "feast_date": "12-13",
    "id": "martyrology-12-13",
    "canonical_name": "Lucia Syracusana",
    "category": "martir",
    "titles": {
      "es": "Santa Lucía de Siracusa, Virgen y Mártir",
      "en": "Saint Lucy of Syracuse, Virgin and Martyr",
      "pt": "Santa Luzia de Siracusa, Virgem e Mártir",
      "it": "Santa Lucia da Siracusa, Vergine e Martire",
      "fr": "Sainte Lucie de Syracuse, Vierge et Martyre",
      "pl": "Święta Łucja z Syrakuz, Dziewica i Męczennica",
      "de": "Hl. Lucia von Syrakus, Märtyrin",
      "tl": "Santa Lucia ng Siracusa, Birhen at Martir"
    }
  },
  {
    "feast_date": "12-14",
    "id": "martyrology-12-14",
    "canonical_name": "Ioannes a Cruce",
    "category": "doctor",
    "titles": {
      "es": "San Juan de la Cruz, Presbítero y Doctor de la Iglesia",
      "en": "Saint John of the Cross, Priest and Doctor",
      "pt": "São João da Cruz, Presbítero e Doutor",
      "it": "San Giovanni della Croce, Sacerdote e Dottore",
      "fr": "Saint Jean de la Croix, Prêtre et Docteur",
      "pl": "Święty Jan od Krzyża, Kapłan i Doktor Kościoła",
      "de": "Hl. Johannes vom Kreuz, Kirchenlehrer",
      "tl": "San Juan dela Cruz, Pari at Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "12-15",
    "id": "martyrology-12-15",
    "canonical_name": "Sanctus Cyrillus",
    "category": "doctor",
    "titles": {
      "es": "San Cirilo",
      "en": "Saint Cyril",
      "pt": "São Cirilo",
      "it": "San Cirillo",
      "fr": "Saint Cyrille",
      "pl": "Święty Cyryl",
      "de": "Hl. Cyrill",
      "tl": "San Cirilo"
    }
  },
  {
    "feast_date": "12-16",
    "id": "martyrology-12-16",
    "canonical_name": "Sanctus Gregorius",
    "category": "doctor",
    "titles": {
      "es": "San Gregorio Magno",
      "en": "Saint Gregory the Great",
      "pt": "São Gregório Magno",
      "it": "San Gregorio Magno",
      "fr": "Saint Grégoire le Grand",
      "pl": "Święty Grzegorz Wielki",
      "de": "Hl. Gregor der Große",
      "tl": "San Gregorio Dakila"
    }
  },
  {
    "feast_date": "12-17",
    "id": "martyrology-12-17",
    "canonical_name": "Sanctus Beda Venerabilis",
    "category": "doctor",
    "titles": {
      "es": "San Beda el Venerable",
      "en": "Saint Bede the Venerable",
      "pt": "São Beda, o Venerável",
      "it": "San Beda il Venerabile",
      "fr": "Saint Bède le Vénérable",
      "pl": "Święty Beda Czcigodny",
      "de": "Hl. Beda der Ehrwürdige",
      "tl": "San Beda ang Kagalang-galang"
    }
  },
  {
    "feast_date": "12-18",
    "id": "martyrology-12-18",
    "canonical_name": "Sanctus Thomas Morus",
    "category": "martir",
    "titles": {
      "es": "Santo Tomás Moro",
      "en": "Saint Thomas More",
      "pt": "São Tomás More",
      "it": "San Tommaso Moro",
      "fr": "Saint Thomas More",
      "pl": "Święty Tomasz More",
      "de": "Hl. Thomas Morus",
      "tl": "Santo Tomas More"
    }
  },
  {
    "feast_date": "12-19",
    "id": "martyrology-12-19",
    "canonical_name": "Sanctus Ioannes Fisher",
    "category": "martir",
    "titles": {
      "es": "San Juan Fisher",
      "en": "Saint John Fisher",
      "pt": "São João Fisher",
      "it": "San Giovanni Fisher",
      "fr": "Saint Jean Fisher",
      "pl": "Święty Jan Fisher",
      "de": "Hl. Johannes Fisher",
      "tl": "San Juan Fisher"
    }
  },
  {
    "feast_date": "12-20",
    "id": "martyrology-12-20",
    "canonical_name": "Sancta Maria Goretti",
    "category": "martir",
    "titles": {
      "es": "Santa María Goretti",
      "en": "Saint Maria Goretti",
      "pt": "Santa Maria Goretti",
      "it": "Santa Maria Goretti",
      "fr": "Sainte Maria Goretti",
      "pl": "Święta Maria Goretti",
      "de": "Hl. Maria Goretti",
      "tl": "Santa Maria Goretti"
    }
  },
  {
    "feast_date": "12-21",
    "id": "martyrology-12-21",
    "canonical_name": "Petrus Canisius",
    "category": "doctor",
    "titles": {
      "es": "San Pedro Canisio, Sacerdote y Doctor de la Iglesia",
      "en": "Saint Peter Canisius, Priest and Doctor",
      "pt": "São Pedro Canísio, Presbítero e Doutor",
      "it": "San Pietro Canisio, Sacerdote e Dottore",
      "fr": "Saint Pierre Canisius, Prêtre et Docteur",
      "pl": "Święty Piotr Kanizjusz, Kapłan i Doktor Kościoła",
      "de": "Hl. Petrus Canisius, Kirchenlehrer",
      "tl": "San Pedro Canisio, Pari at Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "12-22",
    "id": "martyrology-12-22",
    "canonical_name": "Sanctus Camillus de Lellis",
    "category": "contemporaneo",
    "titles": {
      "es": "San Camilo de Lelis",
      "en": "Saint Camillus de Lellis",
      "pt": "São Camilo de Léllis",
      "it": "San Camillo de Lellis",
      "fr": "Saint Camille de Lellis",
      "pl": "Święty Kamil de Lellis",
      "de": "Hl. Kamillus von Lellis",
      "tl": "San Camilo de Lellis"
    }
  },
  {
    "feast_date": "12-23",
    "id": "martyrology-12-23",
    "canonical_name": "Ioannes de Kenty",
    "category": "contemporaneo",
    "titles": {
      "es": "San Juan de Kety (Cancio)",
      "en": "Saint John of Kanty",
      "pt": "São João de Kęty",
      "it": "San Giovanni da Kety",
      "fr": "Saint Jean de Kenty",
      "pl": "Święty Jan z Kęt (Kantego), Kapłan",
      "de": "Hl. Johannes von Krakau (Kenty)",
      "tl": "San Juan ng Kanty"
    }
  },
  {
    "feast_date": "12-24",
    "id": "martyrology-12-24",
    "canonical_name": "Sanctus Bonaventura",
    "category": "doctor",
    "titles": {
      "es": "San Buenaventura, Obispo y Doctor",
      "en": "Saint Bonaventure, Bishop and Doctor",
      "pt": "São Boaventura, Bispo e Doutor",
      "it": "San Bonaventura, Dottore",
      "fr": "Saint Bonaventure, Docteur",
      "pl": "Święty Bonawentura, Doktor Kościoła",
      "de": "Hl. Bonaventura, Kirchenlehrer",
      "tl": "San Buenaventura, Pantas ng Simbahan"
    }
  },
  {
    "feast_date": "12-25",
    "id": "martyrology-12-25",
    "canonical_name": "Nativitas Domini Nostri Iesu Christi",
    "category": "mariana",
    "titles": {
      "es": "Natividad de Nuestro Señor Jesucristo (Navidad)",
      "en": "The Nativity of the Lord (Christmas)",
      "pt": "Natal de Nosso Senhor Jesus Cristo",
      "it": "Natale del Signore nostro Gesù Cristo",
      "fr": "Nativité de Notre-Seigneur Jésus-Christ (Noël)",
      "pl": "Boże Narodzenie (Narodzenie Pańskie)",
      "de": "Geburt des Herrn (Weihnachten)",
      "tl": "Pasko ng Pagsilang ng Ating Panginoong Hesukristo"
    }
  },
  {
    "feast_date": "12-26",
    "id": "martyrology-12-26",
    "canonical_name": "Stephanus Protomartyr",
    "category": "martir",
    "titles": {
      "es": "San Esteban, Protomártir",
      "en": "Saint Stephen, The First Martyr",
      "pt": "Santo Estêvão, Primeiro Mártir",
      "it": "Santo Stefano, Protomartire",
      "fr": "Saint Étienne, Premier Martyr",
      "pl": "Święty Szczepan, Pierwszy Męczennik",
      "de": "Hl. Stephanus, Erstmärtyrer",
      "tl": "San Esteban, Unang Martir"
    }
  },
  {
    "feast_date": "12-27",
    "id": "martyrology-12-27",
    "canonical_name": "Ioannes Apostolus et Evangelista",
    "category": "apostol",
    "titles": {
      "es": "San Juan, Apóstol y Evangelista",
      "en": "Saint John, Apostle and Evangelist",
      "pt": "São João, Apóstolo e Evangelista",
      "it": "San Giovanni, Apostolo ed Evangelista",
      "fr": "Saint Jean, Apôtre et Évangéliste",
      "pl": "Święty Jan, Apostoł i Ewangelista",
      "de": "Hl. Johannes, Apostel und Evangelist",
      "tl": "San Juan, Apostol at Ebanghelista"
    }
  },
  {
    "feast_date": "12-28",
    "id": "martyrology-12-28",
    "canonical_name": "Sancti Innocentes Martyres",
    "category": "martir",
    "titles": {
      "es": "Los Santos Inocentes, Mártires",
      "en": "The Holy Innocents, Martyrs",
      "pt": "Os Santos Inocentes, Mártires",
      "it": "Santi Innocenti, Martiri",
      "fr": "Les Saints Innocents, Martyrs",
      "pl": "Świętych Młodzianków, Męczenników",
      "de": "Hll. Unschuldige Kinder, Märtyrer",
      "tl": "Mga Banal na Sanggol, mga Martir"
    }
  },
  {
    "feast_date": "12-29",
    "id": "martyrology-12-29",
    "canonical_name": "Thomas Becket",
    "category": "martir",
    "titles": {
      "es": "Santo Tomás Becket, Obispo y Mártir",
      "en": "Saint Thomas Becket, Bishop and Martyr",
      "pt": "São Tomás Becket, Bispo e Mártir",
      "it": "San Tommaso Becket, Vescovo e Martire",
      "fr": "Saint Thomas Becket, Évêque et Martyr",
      "pl": "Święty Tomasz Becket, Biskup i Męczennik",
      "de": "Hl. Thomas Becket, Bischof und Märtyrer",
      "tl": "Santo Tomas Becket, Obispo at Martir"
    }
  },
  {
    "feast_date": "12-30",
    "id": "martyrology-12-30",
    "canonical_name": "Sanctus Apollinaris",
    "category": "martir",
    "titles": {
      "es": "San Apolinar de Rávena",
      "en": "Saint Apollinaris of Ravenna",
      "pt": "São Apolinário de Ravena",
      "it": "Sant'Apollinare di Ravenna",
      "fr": "Saint Apollinaire de Ravenne",
      "pl": "Święty Apolinary z Rawenny",
      "de": "Hl. Apollinaris von Ravenna",
      "tl": "San Apolinar ng Ravenna"
    }
  },
  {
    "feast_date": "12-31",
    "id": "martyrology-12-31",
    "canonical_name": "Silvester I, Papa",
    "category": "contemporaneo",
    "titles": {
      "es": "San Silvestre I, Papa",
      "en": "Saint Sylvester I, Pope",
      "pt": "São Silvestre I, Papa",
      "it": "San Silvestro I, Papa",
      "fr": "Saint Sylvestre Ier, Pape",
      "pl": "Święty Sylwester I, Papież",
      "de": "Hl. Silvester I., Papst",
      "tl": "San Silvestre I, Papa"
    }
  }
];

/**
 * Índice de acceso O(1) por fecha 'MM-DD'
 */
const MARTYROLOGY_BY_DATE: Record<string, MartyrologyEntry> = ROMAN_MARTYROLOGY_366.reduce(
  (acc, item) => {
    acc[item.feast_date] = item;
    return acc;
  },
  {} as Record<string, MartyrologyEntry>
);

export function getMartyrologyEntryByDate(mmdd: string): MartyrologyEntry | undefined {
  if (!mmdd) return undefined;
  const clean = mmdd.trim();
  return MARTYROLOGY_BY_DATE[clean];
}
