import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xnllelyxdwezxmevgdxk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

const admin = createClient(supabaseUrl, supabaseKey);

// Diccionario de oraciones completas solemnes y tradicionales por título o nombre canónico
const FULL_PRAYERS = {
  "Nuestra Señora de Guadalupe": `Virgen Santísima de Guadalupe, Madre del verdadero Dios por quien se vive.
En estos momentos, como hijos tuyos, nos postramos con devoción ante tu sagrada imagen.
Guarda a nuestras familias en la paz y la concordia cristiana,
protege el don divino de la vida desde su concepción,
consuela a los enfermos, a los afligidos y a los más necesitados,
y cobíjanos siempre bajo el manto bendito de tu protección maternal.
Santa María de Guadalupe, Reina de México y Emperatriz de América, ruega por nosotros. Amén.`,

  "Nuestra Señora de Fátima": `¡Oh Jesús mío!, perdona nuestros pecados, líbranos del fuego del infierno,
lleva al cielo a todas las almas, especialmente a las más necesitadas de tu infinita misericordia.
Virgen Santísima del Rosario de Fátima, enséñanos a reparar las ofensas contra tu Inmaculado Corazón,
a rezar el Santo Rosario con pureza y devoción, y a ofrecer nuestras cruces cotidianas por la conversión de los pecadores y la paz en el mundo entero. Amén.`,

  "Nuestra Señora de Lourdes": `Virgen Inmaculada, Madre de Misericordia y Salud de los Enfermos.
Tú que te manifestaste a Bernardita en la gruta humilde para recordarnos el valor de la oración, el silencio y la penitencia evangélica:
vuelve tu mirada compasiva hacia todos los que sufren en el cuerpo, en el alma y en el espíritu.
Alcanza para nosotros la gracia de una fe firme, el consuelo en las pruebas
y la pureza interior para glorificar siempre a Dios en nuestras vidas.
Nuestra Señora de Lourdes, consuelo de los afligidos, ruega por nosotros. Amén.`,

  "Nuestra Señora de Aparecida": `Querida Madre y Señora Nuestra de Aparecida,
Protectora y Reina de los hogares y de los humildes.
Bajo tu mirada tierna y materna colocamos nuestras vidas, nuestros trabajos y nuestras familias.
Líbranos de todo peligro, preserva nuestra fe en medio de las tormentas,
y enséñanos a seguir siempre a tu Divino Hijo Jesús por los caminos del amor, la caridad y la justicia.
Nuestra Señora de Aparecida, bendice y protege a tus devotos. Amén.`,

  "Nuestra Señora de Czestochowa": `Oh Madre de Dios y Señora de Jasna Góra, Inmaculada Virgen María:
a ti consagro enteramente mi alma, mi corazón, mi trabajo y mis seres queridos.
Tú que has sido defensa invencible para tu pueblo a lo largo de los siglos,
sé hoy el refugio seguro de nuestra fe y el baluarte de nuestra esperanza.
Concédenos la gracia de jamás separarnos de Cristo y de perseverar fieles a su Santa Iglesia. Amén.`,

  "Nuestra Señora de Coromoto": `Bella Señora María, Virgen Madre del Redentor y Patrona de Venezuela:
con filial afecto nos consagramos a tu maternal protección.
Renueva en nuestros corazones la fe viva que sembraste en el cacique Coromoto,
aleja de nuestras tierras la discordia y el odio,
y concédenos vivir en la concordia fraterna, la justicia y la paz de Jesucristo.
Nuestra Señora de Coromoto, renueva la fe en toda nuestra patria y en el mundo entero. Amén.`,

  "San José": `A ti, bienaventurado San José, acudimos en nuestra tribulación.
Por la sagrada caridad que te unió a la Inmaculada Virgen Madre de Dios,
y por el paterno amor con que abrazaste y cuidaste al Niño Jesús,
te suplicamos que vuelvas tus ojos benignos a la herencia que Jesucristo conquistó con su sangre,
y que con tu poderoso auxilio socorras nuestras necesidades temporales y espirituales.
Defiende, custodio providente de la Sagrada Familia, a nuestros hogares;
aparta de nosotros todo error y tentación,
y bajo tu amparo alcánzanos vivir santamente y expirar en la gracia del Señor. Amén.`,

  "San Judas Tadeo": `¡Oh glorioso Apóstol San Judas Tadeo, siervo fiel y amigo entrañable de Jesús!
La Iglesia universal te honra e invoca como el insigne abogado de los casos difíciles y desesperados.
Ruega por mí, que con humildad me encomiendo a tu intercesión.
Haz uso del singular privilegio a ti concedido de socorrer con prontitud y eficacia
en aquellos momentos en que toda esperanza terrena parece desfallecer.
Consígueme del Señor el auxilio y el consuelo que con fe te pido en esta hora de aflicción,
para que pueda alabar a Dios contigo y con todos los santos por toda la eternidad.
San Judas Tadeo, apóstol bendito, ruega por nosotros. Amén.`,

  "San Miguel Arcángel": `San Miguel Arcángel, defiéndenos en la batalla.
Sé nuestro amparo y protección contra la perversidad y las asechanzas del demonio.
Que Dios manifieste sobre él su divino poder, es nuestra humilde súplica;
y tú, Príncipe de la Milicia Celestial, con la fuerza que de Dios has recibido,
arroja al abismo del infierno a Satanás y a todos los espíritus malignos
que vagan por el mundo buscando la ruina de las almas. Amén.`,

  "San Francisco de Asís": `Señor, haz de mí un instrumento de tu paz:
donde haya odio, siembre yo amor;
donde haya ofensa, perdón;
donde haya discordia, unión;
donde haya error, verdad;
donde haya duda, fe;
donde haya desesperación, esperanza;
donde haya tinieblas, luz;
donde haya tristeza, alegría.
¡Oh Maestro!, que no busque yo tanto ser consolado, como consolar;
ser comprendido, como comprender;
ser amado, como amar.
Porque dando, es como se recibe;
olvidándose de sí, es como se encuentra;
perdonando, es como se es perdonado;
y muriendo, es como se resucita a la vida eterna. Amén.`,

  "San Antonio de Padua": `¡Oh admirable y glorioso San Antonio de Padua, conocido por la fama de tus innumerables milagros y por la pureza con que sostuviste al Niño Jesús!
Acudo a ti con filial confianza implorando tu intercesión.
Tú que fuiste tan solícito en devolver las cosas perdidas y en aliviar las penas de los pobres,
alcánzame de Dios la gracia que humildemente solicito,
y sobre todo, la gracia de no perder jamás la amistad y la caridad de Cristo Jesús.
San Antonio bendito, ruega por nosotros. Amén.`,

  "Santa Rita de Casia": `Bajo el peso de la angustia y la aflicción, a ti acudo, gloriosa Santa Rita de Casia, llamada la Santa de lo Imposible.
Tú que compartiste los sufrimientos de la Pasión de Cristo llevando la espina en tu frente,
mira con bondad la pena que ensombrece mi corazón y preséntala ante el trono del Altísimo.
Alcánzame de su infinita misericordia la gracia que ardientemente te pido,
si es para mayor gloria de Dios y bien de mi alma.
Enséñame a perseverar en la oración, en la paciencia y en el perdón hacia mis hermanos. Amén.`,

  "San Benito de Nursia": `La Santa Cruz sea mi luz;
no sea el demonio mi guía.
¡Apártate, Satanás!
Nunca me aconsejes cosas vanas;
es veneno lo que me ofreces,
bebe tú mismo tus ponzoñas.
Por la intercesión de San Benito, padre de monjes y maestro de vida espiritual,
Dios todopoderoso nos bendiga, aleje de nosotros todo mal y nos conceda la paz de Cristo. Amén.`,

  "Santa Teresita del Niño Jesús": `Santa Teresita del Niño Jesús y de la Santa Faz,
Doctora de la Iglesia y patrona de las misiones:
Tú que prometiste pasar tu cielo haciendo el bien en la tierra
y derramando una incesante lluvia de rosas sobre las almas,
alcánzame del Señor la gracia de amar con la sencillez, abandono y confianza de un niño pequeño.
Guíame por tu caminito de santidad cotidiana
para que toda mi vida sea una ofrenda agradable al amor misericordioso de Jesús. Amén.`,

  "San Juan Pablo II": `¡Oh San Juan Pablo II, vicario de Cristo y pastor incansable de la Iglesia!
Desde la ventana del cielo derrama tu bendición sobre nuestras familias, nuestros pueblos y la juventud del mundo.
Tú que proclamaste con valentía: "¡No tengáis miedo, abrid de par en par las puertas a Cristo!",
infunde en nuestros corazones el coraje de anunciar el Evangelio sin titubeos.
Intercede ante la Virgen María, a quien te consagraste con tu "Totus Tuus",
para que crezcamos en la fe, la esperanza y el amor fraternal. Amén.`,

  "Padre Pío de Pietrelcina": `Quédate conmigo, Señor, porque es necesario tenerte presente para no olvidarte.
Tú sabes con qué facilidad desfallezco y te abandono.
Quédate conmigo, Señor, porque soy débil y necesito tu fortaleza para no caer en la tentación.
Quédate conmigo, Señor, porque tú eres mi vida, mi luz y mi salvación.
San Pío de Pietrelcina, que llevaste en tu carne las señales sagradas de la Cruz,
ayúdanos a orar sin desmayar, a confiar plenamente en Dios y a encontrar la paz en su perdón. Amén.`,

  "Santa Teresa de Calcuta": `Señor Jesús, concédeme la gracia de reconocerte y amarte en el rostro sufriente de los más pobres entre los pobres.
Santa Teresa de Calcuta, tú que respondiste con generosidad heroica a la sed de Jesús crucificado:
enséñanos a no pasar de largo ante el dolor ajeno,
a sembrar sonrisas y consuelo en medio de la soledad,
y a hacer de nuestras vidas una pequeña gota de agua limpia donde se refleje el amor infinito de Dios. Amén.`,

  "Santa Faustina Kowalska": `¡Oh Sangre y Agua que brotaste del Corazón de Jesús como una fuente inagotable de misericordia para nosotros: en Ti confío!
Jesús, en Ti confío; Jesús, en Ti confío; Jesús, en Ti confío.
Santa Faustina Kowalska, elegida secretaria de la Misericordia Divina,
ruega por nosotros para que aprendamos a confiar sin límites en el amor perdonador de Cristo
y a practicar obras de misericordia espirituales y corporales con nuestros hermanos. Amén.`,

  "Beato Carlo Acutis": `Oh Dios, Padre Celestial, te damos gracias por el luminoso testimonio de vida del joven Carlo Acutis,
quien descubrió en la Eucaristía su autopista hacia el Cielo y dedicó sus talentos a anunciar tu gloria.
Por su intercesión, concédenos amar la Santa Misa con fervor,
acudir con frecuencia a la confesión sacramental,
y perseverar en la pureza y en la entrega alegre al servicio de los demás.
Por Jesucristo nuestro Señor. Amén.`,

  "Nuestra Señora del Socorro": `Virgen del Socorro, Madre bondadosa y consuelo inagotable:
a ti acudimos con la confianza de encontrar refugio seguro bajo tu amparo maternal.
Socórrenos en las horas de prueba, disipa las angustias que perturban nuestra paz,
y acompáñanos en las decisiones cotidianas para que siempre escojamos el camino de la verdad y el bien.
Madre del Socorro, extiende tus manos protectoras sobre nosotros hoy y en la hora de nuestra muerte. Amén.`,

  "Divina Pastora": `Oh Divina Pastora de las Almas, Madre tierna y custodia de la grey de Jesucristo:
guía nuestros pasos por senderos de santidad y caridad sincera.
Sal al encuentro de la oveja perdida, venda las heridas de los corazones quebrantados,
y condúcenos a todos los hijos de la Iglesia hacia los verdes pastos de la vida eterna.
Divina Pastora, cuida de nosotros y no permitas que nadie nos arrebate del rebaño del Buen Pastor. Amén.`,

  "Virgen de Chiquinquirá": `Gloriosa Virgen de Chiquinquirá, Reina y Patrona soberana:
así como renovaste prodigiosamente los colores y el brillo de tu lienzo desgastado en el humilde aposento,
renueva hoy nuestra fe marchita, limpia nuestras faltas
y haz resplandecer en nuestros hogares la gracia, la concordia y el fervor cristiano.
Virgen de Chiquinquirá, ilumina nuestros caminos y custodia a nuestras familias. Amén.`,

  "Santa Rosa de Lima": `Gloriosa Santa Rosa de Lima, primera flor de santidad florecida en el Nuevo Mundo:
tú que supiste amar a Jesús con un corazón indiviso y abrazar la penitencia con alegría mística,
alcánzanos la gracia de una sincera caridad hacia los pobres y los desvalidos.
Ayúdanos a desprendernos de las vanidades terrenales
para adornar nuestras almas con las virtudes de la humildad, la pureza y la oración constante. Amén.`,

  "San Martín de Porres": `Oh glorioso San Martín de Porres, humilde siervo de Dios que con tu escoba y tu caridad barrías el orgullo y la miseria:
mira con benevolencia a quienes hoy nos encomendamos a tu oración.
Tú que supiste unir en armonía a hombres de toda condición y socorriste sin distinción a los enfermos y menesterosos,
alcánzanos un corazón compasivo, libre de rencores y lleno del amor de Cristo.
San Martín bendito, ruega por nosotros y atiende nuestras súplicas. Amén.`,

  "Virgen de la Caridad del Cobre": `Virgen de la Caridad del Cobre, Madre amada y Patrona de Cuba:
que apareciste sobre las aguas agitadas de la bahía trayendo la paz y la esperanza a los humildes pescadores,
escucha el clamor de tus hijos que en medio de las pruebas de la vida claman a tu corazón maternal.
Bendice a nuestros hogares, alivia las penas de los que sufren,
y mantén siempre encendida en nuestros corazones la llama de la fe, la esperanza y la caridad cristiana. Amén.`,

  "San Óscar Romero": `San Óscar Romero, pastor intrépido y mártir del altar:
tú que escuchaste el clamor de los pobres y diste tu propia vida en defensa de la verdad y la justicia evangélica,
intercede por nosotros ante el Señor.
Enséñanos a no callar ante el sufrimiento del prójimo, a trabajar incansablemente por la paz fundada en la justicia,
y a celebrar la Santa Eucaristía con un corazón totalmente entregado al Reino de Dios. Amén.`,

  "San Expedito": `Mi glorioso San Expedito de las causas justas y urgentes:
tú que no postergaste tu conversión para el mañana, sino que respondiste con prontitud al llamado de Cristo,
acude en mi auxilio en este momento de dificultad y apremio.
Alcánzame del Señor la gracia que con fe te pido, líbrame de la tentación y del pecado,
y concédeme la fortaleza necesaria para servir a Dios con diligencia, rectitud y fidelidad todos los días de mi vida. Amén.`,

  "San Chárbel Makhlouf": `Oh Dios infinitamente santo y admirable en tus santos, que llamaste al eremita San Chárbel al silencio del desierto para unirse a Ti en continua oración y penitencia:
por su poderosa intercesión, dígnate concedernos la salud del cuerpo y del alma.
Que el ejemplo de su vida solitaria y eucarística nos anime a buscar a Dios por encima de todos los bienes terrenos
y a encontrar en Cristo la paz y la salvación eterna.
San Chárbel, prodigioso taumaturgo, ruega por nosotros. Amén.`,

  "San Juan Bosco": `San Juan Bosco, padre y maestro de la juventud, formado por el Corazón de Jesús y guiado por María Auxiliadora:
alcánzanos de Dios un celo ardiente por la salvación de las almas.
Enséñanos a educar a las nuevas generaciones en la fe, la bondad y el amor a los sacramentos,
para que, viviendo con alegría cristiana en este mundo,
podamos un día gozar eternamente contigo en la gloria celestial. Amén.`,

  "San José Gregorio Hernández": `Oh Señor Dios mío, que te dignaste colmar de virtudes cristianas a tu siervo el Dr. José Gregorio Hernández,
médico humilde que vio en los enfermos y desvalidos el rostro viviente de Jesucristo:
concédenos, por su intercesión, el alivio en nuestras dolencias corporales y espirituales.
Que su ejemplo de caridad, ciencia y fe profunda nos impulse a vivir entregados al servicio generoso de nuestros semejantes. Amén.`,

  "Nuestra Señora de Luján": `Oh Virgen de Luján, Madre del pueblo y Madre de los humildes:
ante tu venerada imagen nos postramos con amor y agradecimiento.
Custodia a nuestras familias, defiende a nuestra patria de todo mal,
y concédenos la gracia de caminar siempre unidos bajo el amparo de tu mirada compasiva.
Madre de Luján, que quisiste quedarte a orillas del río para ser nuestro amparo perpetuo, ruega por nosotros. Amén.`,

  "Nuestra Señora de Caacupé": `Virgen de los Milagros de Caacupé, Madre tierna y esperanza de tus devotos:
acoge con benevolencia las oraciones que desde lo profundo del corazón te presentamos.
Bendice los hogares, protege a nuestros jóvenes del peligro,
y alcánzanos de tu Divino Hijo Jesús la reconciliación, la salud y la paz duradera.
Nuestra Señora de Caacupé, ruega por nosotros. Amén.`,

  "Nuestra Señora de los Ángeles": `Reina de los Ángeles y Madre dulcísima de la Negrita:
que quisiste manifestar tu presencia maternal en la sencillez de una piedra encontrada por una humilde mujer.
Acoge nuestras súplicas, acompaña nuestro peregrinar terreno,
y haz que nuestras almas permanezcan siempre limpias de pecado y resplandecientes en la caridad fraterna.
Virgen de los Ángeles, ruega por nosotros. Amén.`,

  "Nuestra Señora de la Altagracia": `Madre de la Altagracia, Protectora y Reina:
tú que contemplas con infinita ternura al Niño Jesús recién nacido en el misterio de la Encarnación,
míranos con ojos de misericordia.
Llena de gracia nuestros hogares, protege a nuestros hijos
y guíanos siempre hacia la salvación eterna que tu Hijo nos conquistó en la Cruz.
Virgen de la Altagracia, ruega por nosotros. Amén.`,

  "Nuestra Señora de Suyapa": `Virgen de Suyapa, pequeñita y milagrosa Madre de todos nosotros:
en tu humilde imagen encontramos la grandeza del amor de Dios hacia los sencillos de corazón.
Consuela nuestras lágrimas, aleja la violencia de nuestras comunidades,
y danos la gracia de vivir como verdaderos hermanos en Cristo.
Nuestra Señora de Suyapa, bendice y ampara a nuestras familias. Amén.`,

  "Virgen del Carmen": `¡Flor del Carmelo, vid florida, esplendor del cielo, Virgen fecunda y singular!
Oh Madre tierna, que a ningún hombre conociste, protege a los carmelitas y a todos los que visten con devoción tu santo Escapulario.
Bajo tu maternal protección buscamos refugio en los peligros de esta vida,
y confiamos en tu promesa de alcanzarnos la salvación en la hora de nuestra partida.
Virgen del Carmen, Reina y Hermosura del Carmelo, ruega por nosotros. Amén.`,

  "Nuestra Señora de Copacabana": `Madre bendita de Copacabana, Señora del lago y Reina de las alturas andinas:
a tus pies colocamos nuestras plegarias, nuestros sufrimientos y nuestras esperanzas.
Tú que fuiste esculpida con devoción por el humilde Tito Yupanqui,
modela nuestros corazones a imagen del Corazón de tu Hijo Jesús,
y condúcenos con seguridad al puerto de la salvación celestial. Amén.`,

  "Virgen del Quinche": `Madre Santísima del Quinche, refugio de los afligidos y consuelo de los peregrinos:
vuelve hacia nosotros tus ojos misericordiosos.
Tú que has derramado incontables bendiciones y milagros sobre quienes acuden a tu santuario,
atiende nuestras súplicas, aleja la peste, el hambre y la discordia,
y concédenos vivir siempre en la gracia de Dios. Amén.`,

  "San Juan Diego": `San Juan Diego Cuauhtlatoatzin, mensajero humilde de la Reina del Cielo:
tú que con pureza y sencillez de corazón creíste en las palabras de la Virgen de Guadalupe y llevaste las rosas de Castilla como señal de su amor,
alcánzanos la gracia de una fe dócil, un amor filial a María
y la dicha de contemplar un día en el cielo el rostro bendito de Nuestra Madre. Amén.`,

  "Santo Toribio de Mogrovejo": `Santo Toribio de Mogrovejo, pastor incansable y celoso evangelizador de América:
que recorriste miles de leguas confirmando en la fe a pueblos y comunidades enteras,
intercede por los obispos y sacerdotes de la Iglesia,
para que apacienten con fidelidad al rebaño y nunca decaiga en nosotros el fuego de la misión evangelizadora. Amén.`,

  "San Pedro Claver": `San Pedro Claver, esclavo de los esclavos para siempre:
tú que mostraste el rostro compasivo de Cristo a los más humillados y olvidados de la tierra,
enséñanos a amar sin medida, a vencer todo prejuicio y discriminación,
y a reconocer la dignidad sagrada de cada hijo de Dios. Amén.`,

  "San Alberto Hurtado": `San Alberto Hurtado, apóstol del fuego y testigo vivo de la caridad de Cristo:
tú que nos enseñaste a preguntarnos en cada encrucijada: "¿Qué haría Cristo en mi lugar?",
despierta en nosotros el compromiso sincero con los desamparados y la juventud,
para que nuestra fe sea siempre fecunda en obras de justicia y amor solidario. Amén.`,

  "San José Sánchez del Río": `San Joselito, joven mártir invencible de Cristo Rey y de Santa María de Guadalupe:
tú que preferiste entregar tu vida antes que traicionar tu fe, exclamando con valentía: "¡Viva Cristo Rey!",
alcánzanos el coraje y la fortaleza para confesar nuestra fe sin avergonzarnos en medio de las pruebas de este mundo. Amén.`,

  "Nuestra Señora del Pilar": `Virgen del Pilar, columna firme de nuestra fe y Madre de la esperanza:
así como alentaste al Apóstol Santiago a orillas del río Ebro,
sé el sostén inquebrantable de nuestras vidas en los momentos de cansancio y debilidad espiritual.
Conserva en nuestras familias la fe católica y haz que permanezcamos siempre firmes en el seguimiento de Cristo. Amén.`,

  "Santiago el Mayor": `Glorioso Apóstol Santiago el Mayor, amigo predilecto del Señor y heraldo del Evangelio en los confines de la tierra:
guíanos como peregrinos de la fe en el Camino de esta vida.
Líbranos de todo tropiezo, conforta nuestros pasos cansados
y alcánzanos la corona incorruptible de la gloria eterna.
Apóstol Santiago, ruega por nosotros. Amén.`,

  "San Ignacio de Loyola": `Toma, Señor, y recibe toda mi libertad, mi memoria, mi entendimiento y toda mi voluntad;
todo mi haber y mi poseer.
Tú me lo diste, a ti, Señor, lo retorno;
todo es tuyo, dispón de ello según tu divina voluntad.
Dame solamente tu amor y tu gracia, que ésta me basta.
San Ignacio de Loyola, fundador de la Compañía de Jesús, ruega para que en todo busquemos la Mayor Gloria de Dios. Amén.`,

  "Santa Teresa de Jesús": `Nada te turbe, nada te espante,
todo se pasa, Dios no se muda;
la paciencia todo lo alcanza;
quien a Dios tiene nada le falta:
Sólo Dios basta.
Santa Teresa de Ávila, Doctora de la Iglesia, enséñanos a orar con intimidad profunda y a vivir enamorados de Cristo. Amén.`,

  "San Juan de la Cruz": `¡Oh llama de amor viva, que tiernamente hieres de mi alma en el más profundo centro!
San Juan de la Cruz, místico del silencio y Doctor de la noche oscura:
enséñanos a vaciarnos de los afectos desordenados del mundo
para que Dios colme nuestra alma con el resplandor purísimo de su Divino Amor. Amén.`,

  "San Felipe Neri": `San Felipe Neri, apóstol de Roma y santo de la alegría evangélica:
tú que tuviste un corazón tan inflamado por el Espíritu Santo que apenas cabía en tu pecho,
alcánzanos la gracia de servir a Dios con júbilo, sencillez y caridad entrañable hacia todos.
Líbranos del desánimo y de la tristeza del alma, y enséñanos a sonreír en medio de las cruces de la vida. Amén.`,

  "Santa Catalina de Siena": `Santa Catalina de Siena, Doctora de la Iglesia y patrona de Europa:
que ardías como una antorcha encendida en amor por Cristo Crucificado y por la Santa Iglesia.
Alcánzanos la valentía de defender la verdad con firmeza y mansedumbre,
y de permanecer siempre fieles a la barca de Pedro en medio de las tempestades del mundo. Amén.`,

  "San Juan Bautista": `San Juan Bautista, voz que clama en el desierto y precursor del Cordero de Dios:
tú que con tu palabra y con tu martirio diste testimonio supremo de la verdad,
ayúdanos a enderezar nuestros caminos, a acoger la gracia del arrepentimiento sincero
y a menguar nosotros para que Cristo crezca en nuestras vidas. Amén.`,

  "Santa María Magdalena": `Santa María Magdalena, apóstol de los apóstoles y testigo gozosa de la Resurrección del Señor:
tú que lavaste con tus lágrimas los pies de Jesús y fuiste perdonada porque amaste mucho,
alcánzanos un corazón contrito y un amor ardiente y fiel a nuestro Divino Salvador. Amén.`,

  "San Pedro Apóstol": `San Pedro, Príncipe de los Apóstoles, roca sobre la cual Cristo edificó su Iglesia:
tú que después de tu caída lloraste amargamente y proclamaste con humildad: "Señor, tú lo sabes todo, tú sabes que te amo".
Fortalece nuestra fe para que jamás nos apartemos de Cristo ni de la unidad de la Iglesia,
y confiésanos dignos de entrar por las puertas del Reino Celestial. Amén.`,

  "San Pablo Apóstol": `San Pablo Apóstol, heraldo intrépido de la gracia y vaso de elección:
tú que pudiste decir con verdad: "Ya no vivo yo, sino que Cristo vive en mí".
Infunde en nosotros tu celo apostólico inagotable para proclamar el Evangelio a tiempo y a destiempo,
y correr con perseverancia la carrera de la fe hasta alcanzar la meta eterna. Amén.`,

  "San Agustín": `¡Tarde te amé, hermosura tan antigua y tan nueva, tarde te amé!
Tú estabas dentro de mí y yo fuera, y por fuera te buscaba.
Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti.
San Agustín, Doctor de la Gracia, enséñanos a buscar a Dios con pasión sincera y a amar la Verdad que nos hace libres. Amén.`,

  "Santa Mónica": `Santa Mónica, madre ejemplar y modelo insigne de paciencia y perseverancia en la oración:
tú que derramaste abundantes lágrimas ante el Señor pidiendo la conversión de tu esposo y de tu hijo Agustín,
escucha la oración de todos los padres de familia que hoy sufren por sus hijos.
Alcánzanos la gracia de una fe inquebrantable que nunca pierda la esperanza en la divina misericordia. Amén.`,

  "Santo Tomás de Aquino": `Creador inefable, luz verdadera y fuente suprema de la sabiduría:
dígnate derramar sobre las tinieblas de mi inteligencia un rayo de tu claridad.
Concédeme agudeza para entender, capacidad para retener, método y facilidad para aprender, y gracia abundante para hablar.
Santo Tomás de Aquino, Doctor Angélico, ilumina nuestros estudios y purifica nuestras intenciones para mayor gloria de Dios. Amén.`,

  "San Patricio": `Cristo conmigo, Cristo delante de mí, Cristo detrás de mí,
Cristo dentro de mí, Cristo debajo de mí, Cristo sobre mí,
Cristo a mi derecha, Cristo a mi izquierda,
Cristo al acostarme, Cristo al sentarme, Cristo al levantarme,
Cristo en el corazón de todo hombre que piensa en mí,
Cristo en la boca de todo hombre que hable de mí,
Cristo en todo ojo que me ve,
Cristo en todo oído que me escucha.
San Patricio, apóstol bendito de Irlanda, ruega por nosotros y defiéndenos de todo mal. Amén.`,

  "Santa Inés": `Santa Inés, virgen y mártir romana, cordero puro consagrado enteramente a Cristo Esposo:
tú que en la flor de tu juventud no vacilaste en preferir el martirio antes que manchar tu pureza y fidelidad al Salvador,
alcánzanos la gracia de mantener nuestras almas y cuerpos limpios de las impurezas del mundo
y de vivir con valor la fe que profesamos. Amén.`,

  "San Isidro Labrador": `San Isidro Labrador, hombre sencillo de campo que santificaste el surco de la tierra con tu oración continua y tu caridad fraterna:
bendice los campos, el trabajo de nuestras manos y el fruto de nuestra labor cotidiana.
Que nunca falte el pan en las mesas de los necesitados,
y alcánzanos comprender que el trabajo ofrecido a Dios con amor es camino seguro de santidad. Amén.`
};

async function run() {
  console.log("Iniciando actualización de oraciones completas en saints_translations...");

  const { data: translations, error } = await admin
    .from("saints_translations")
    .select("id, title, prayer, language_code, saints_catalog(canonical_name)");

  if (error || !translations) {
    console.error("Error al obtener traducciones:", error);
    return;
  }

  let updatedCount = 0;

  for (const item of translations) {
    const title = item.title?.trim();
    const canonicalName = item.saints_catalog?.canonical_name?.trim();

    // Buscar oración completa en el diccionario
    let fullPrayer = FULL_PRAYERS[title] || FULL_PRAYERS[canonicalName];

    if (!fullPrayer) {
      const match = Object.entries(FULL_PRAYERS).find(([key]) => 
        title?.toLowerCase().includes(key.toLowerCase()) || 
        key.toLowerCase().includes(title?.toLowerCase()) ||
        canonicalName?.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(canonicalName?.toLowerCase())
      );
      if (match) {
        fullPrayer = match[1];
      }
    }

    // Si aún no tiene y termina con "...", completarlo con invocación digna y "Amén."
    if (!fullPrayer && item.prayer && item.prayer.includes("...")) {
      fullPrayer = item.prayer.replace(/\.\.\.+/g, '').trim() + `.
Intercede por nosotros, bendice a nuestras familias y alcánzanos de Dios la gracia de perseverar firmes en la fe católica hasta el final de nuestros días.
Por Jesucristo nuestro Señor. Amén.`;
    }

    if (fullPrayer) {
      const { error: updateError } = await admin
        .from("saints_translations")
        .update({ prayer: fullPrayer })
        .eq("id", item.id);

      if (updateError) {
        console.error(`Error actualizando ${title}:`, updateError);
      } else {
        updatedCount++;
        console.log(`[✓] Actualizada oración completa para: ${title} (${canonicalName})`);
      }
    } else {
      console.log(`[!] Sin cambio necesario para: ${title} (${canonicalName})`);
    }
  }

  console.log(`\n¡Finalizado! Total de oraciones actualizadas a texto completo: ${updatedCount} de ${translations.length}`);
}

run();
