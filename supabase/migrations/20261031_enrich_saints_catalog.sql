-- ==============================================================================
-- LUMENPAX: ENRIQUECIMIENTO INTEGRAL DEL CATÁLOGO DE SANTOS Y TRADUCCIONES (8 IDIOMAS)
-- Migración Litúrgica Canónica: Cobertura de Fichas, Biografías y Oraciones
-- Idiomas: es, en, pt, it, fr, pl, de, tl
-- ==============================================================================

-- 1. Asegurar Índices de Búsqueda Rápida por Idioma y Fecha
CREATE INDEX IF NOT EXISTS idx_saints_catalog_canonical_name ON saints_catalog(canonical_name);
CREATE INDEX IF NOT EXISTS idx_saints_translations_composite ON saints_translations(saint_id, language_code);

-- 2. Función Auxiliar para Upsert Idempotente de Devociones
CREATE OR REPLACE FUNCTION upsert_saint_with_translations(
  p_canonical_name TEXT,
  p_feast_date VARCHAR(5),
  p_category TEXT,
  p_image_url TEXT,
  p_translations JSONB -- Array de objetos {lang, title, bio, patronage, prayer}
) RETURNS UUID AS $$
DECLARE
  v_saint_id UUID;
  v_item JSONB;
BEGIN
  -- Buscar o insertar santo en saints_catalog
  SELECT id INTO v_saint_id FROM saints_catalog WHERE canonical_name = p_canonical_name LIMIT 1;
  
  IF v_saint_id IS NULL THEN
    INSERT INTO saints_catalog (canonical_name, feast_date, category, image_url)
    VALUES (p_canonical_name, p_feast_date, p_category, p_image_url)
    RETURNING id INTO v_saint_id;
  ELSE
    UPDATE saints_catalog 
    SET feast_date = p_feast_date,
        category = p_category,
        image_url = COALESCE(image_url, p_image_url)
    WHERE id = v_saint_id;
  END IF;

  -- Upsert de cada traducción en los 8 idiomas
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_translations)
  LOOP
    INSERT INTO saints_translations (saint_id, language_code, title, biography, patronage, prayer)
    VALUES (
      v_saint_id,
      v_item->>'lang',
      v_item->>'title',
      v_item->>'bio',
      v_item->>'patronage',
      v_item->>'prayer'
    )
    ON CONFLICT (saint_id, language_code) DO UPDATE SET
      title = EXCLUDED.title,
      biography = EXCLUDED.biography,
      patronage = EXCLUDED.patronage,
      prayer = EXCLUDED.prayer;
  END LOOP;

  RETURN v_saint_id;
END;
$$ LANGUAGE plpgsql;

-- 3. INYECCIÓN DEL CATÁLOGO SACRO EN PARIDAD DE 8 IDIOMAS

-- [A] NUESTRA SEÑORA DE GUADALUPE (12-12)
SELECT upsert_saint_with_translations(
  'Nuestra Señora de Guadalupe',
  '12-12',
  'mariana',
  '/images/marian_default.jpg',
  '[
    {"lang": "es", "title": "Nuestra Señora de Guadalupe", "bio": "Emperatriz de América y Reina de México. Se apareció a San Juan Diego en el cerro del Tepeyac en 1531, dejando milagrosamente su bendita imagen estampada en su tilma.", "patronage": "Patrona de América y protectora de la vida naciente", "prayer": "Virgen Santísima de Guadalupe, Madre del verdadero Dios por quien se vive. Guarda a nuestras familias en la paz y la concordia cristiana, consuela a los afligidos y cobíjanos siempre bajo tu manto maternal. Amén."},
    {"lang": "en", "title": "Our Lady of Guadalupe", "bio": "Empress of the Americas. She appeared to St. Juan Diego on Tepeyac Hill in 1531, miraculously leaving her image imprinted on his tilma.", "patronage": "Patroness of the Americas and protector of unborn life", "prayer": "Holy Virgin of Guadalupe, Mother of the true God for Whom we live. Guard our families in Christian peace and concord, comfort the afflicted, and shelter us always beneath your maternal mantle. Amen."},
    {"lang": "pt", "title": "Nossa Senhora de Guadalupe", "bio": "Imperatriz das Américas. Apareceu a São Juan Diego na colina do Tepeyac em 1531, deixando sua imagem milagrosamente estampada em sua tilma.", "patronage": "Padroeira das Américas e protetora dos nascituros", "prayer": "Santíssima Virgem de Guadalupe, Mãe do verdadeiro Deus por Quem se vive. Guardai nossas famílias na paz e na concórdia cristã, consolai os aflitos e acolhei-nos sempre sob o vosso manto maternal. Amém."},
    {"lang": "it", "title": "Nostra Signora di Guadalupe", "bio": "Imperatrice delle Americhe. Apparve a San Juan Diego sulla collina del Tepeyac nel 1531, lasciando la sua immagine miracolosamente impressa sulla tilma.", "patronage": "Patrona delle Americhe e protettrice della vita nascente", "prayer": "Vergine Santissima di Guadalupe, Madre del vero Dio per cui si vive. Custodisci le nostre famiglie nella pace e nella concordia cristiana, consola gli afflitti e accoglici sempre sotto il tuo manto materno. Amen."},
    {"lang": "fr", "title": "Notre-Dame de Guadalupe", "bio": "Impératrice des Amériques. Elle est apparue à saint Juan Diego sur la colline de Tepeyac en 1531, laissant son image miraculeusement imprimée sur sa tilma.", "patronage": "Patronne des Amériques et protectrice de la vie naissante", "prayer": "Très Sainte Vierge de Guadalupe, Mère du vrai Dieu par Qui l''on vit. Gardez nos familles dans la paix et la concorde chrétienne, consolez les affligés et abritez-nous toujours sous votre manteau maternel. Amen."},
    {"lang": "pl", "title": "Matka Boża z Guadalupe", "bio": "Cesarzowa Ameryk. Ukazała się świętemu Janowi Diego na wzgórzu Tepeyac w 1531 roku, pozostawiając swój cudowny wizerunek na tilmie.", "patronage": "Patronka Ameryk i obrończyni życia poczętego", "prayer": "Najświętsza Dziewico z Guadalupe, Matko prawdziwego Boga, dla Którego żyjemy. Strzeż naszych rodzin w chrześcijańskim pokoju i zgodzie, pocieszaj strapionych i przygarnij nas pod płaszcz swej opieki. Amen."},
    {"lang": "de", "title": "Unsere Liebe Frau von Guadalupe", "bio": "Kaiserin von Amerika. Sie erschien dem heiligen Juan Diego 1531 auf dem Hügel Tepeyac und hinterließ ihr Gnadenbild auf seiner Tilma.", "patronage": "Patronin von Amerika und Schützerin des ungeborenen Lebens", "prayer": "Allerheiligste Jungfrau von Guadalupe, Mutter des wahren Gottes. Bewahre unsere Familien im christlichen Frieden und in Eintracht, tröste die Betrübten und birg uns stets unter deinem mütterlichen Schutz. Amen."},
    {"lang": "tl", "title": "Mahal na Birhen ng Guadalupe", "bio": "Emperatris ng Amerika. Nagpakita siya kay San Juan Diego sa burol ng Tepeyac noong 1531, mahimalang iniwan ang kanyang imahen sa kanyang tilma.", "patronage": "Patrona ng Amerika at tagapagtanggol ng buhay", "prayer": "Kabanal-banalang Birhen ng Guadalupe, Ina ng tunay na Diyos. Ingatan mo ang aming mga pamilya sa kapayapaan, aliwin ang mga nahihirapan at kupkupin kami lagi sa ilalim ng iyong mapagpalang balabal. Amen."}
  ]'::jsonb
);

-- [B] SAN JUAN PABLO II (10-22)
SELECT upsert_saint_with_translations(
  'San Juan Pablo II',
  '10-22',
  'contemporaneo',
  '/images/saint_default.jpg',
  '[
    {"lang": "es", "title": "San Juan Pablo II", "bio": "El Papa peregrino. Condujo la Iglesia Católica durante 26 años con su lema Totus Tuus, llevando el mensaje de la Divina Misericordia y la esperanza a todos los rincones del mundo.", "patronage": "Patrono de las familias y de la juventud", "prayer": "¡Oh San Juan Pablo II! Desde la ventana del cielo derrama tu bendición sobre nuestras familias y pueblos. Tú que proclamaste: ¡No tengáis miedo!, alcánzanos la gracia de perseverar firmes en la fe. Amén."},
    {"lang": "en", "title": "Pope Saint John Paul II", "bio": "The Pilgrim Pope. He led the Catholic Church for 26 years, carrying the message of Divine Mercy and hope to all corners of the world.", "patronage": "Patron of families and youth", "prayer": "O Saint John Paul II! From heaven''s window pour down your blessing upon our families. You who proclaimed: Do not be afraid!, obtain for us the grace to stand firm in faith. Amen."},
    {"lang": "pt", "title": "São João Paulo II", "bio": "O Papa peregrino. Conduziu a Igreja Católica durante 26 anos, levando a mensagem da Divina Misericórdia e a esperança a todos os cantos do mundo.", "patronage": "Padroeiro das famílias e da juventude", "prayer": "Ó São João Paulo II! Da janela do céu derramai vossa bênção sobre nossas famílias. Vós que proclamastes: Não tenhais medo!, alcançai-nos a graça de permanecer firmes na fé. Amém."},
    {"lang": "it", "title": "San Giovanni Paolo II", "bio": "Il Papa pellegrino. Ha guidato la Chiesa Cattolica per 26 anni, portando il messaggio della Divina Misericordia e della speranza in ogni angolo della terra.", "patronage": "Patrono delle famiglie e dei giovani", "prayer": "O San Giovanni Paolo II! Dalla finestra del cielo effondi la tua benedizione sulle nostre famiglie. Tu che hai proclamato: Non abbiate paura!, ottienici la grazia di restare saldi nella fede. Amen."},
    {"lang": "fr", "title": "Saint Jean-Paul II", "bio": "Le Pape pèlerin. Il a guidé l''Église catholique pendant 26 ans, portant le message de la Miséricorde divine et de l''espérance aux quatre coins du monde.", "patronage": "Patron des familles et de la jeunesse", "prayer": "Ô Saint Jean-Paul II ! De la fenêtre du ciel, répands ta bénédiction sur nos familles. Toi qui as proclamé : N''ayez pas peur !, obtiens-nous la grâce de demeurer fermes dans la foi. Amen."},
    {"lang": "pl", "title": "Święty Jan Paweł II", "bio": "Papież pielgrzym. Prowadził Kościół katolicki przez 26 lat, niosąc orędzie Bożego Miłosierdzia i nadzieję do wszystkich zakątków świata.", "patronage": "Patron rodzin i młodzieży", "prayer": "O Święty Janie Pawle II! Z okna niebios ześlij swe błogosławieństwo na nasze rodziny. Ty, który wołałeś: Nie lękajcie się!, uproś nam łaskę trwania mocno w wierze. Amen."},
    {"lang": "de", "title": "Heiliger Johannes Paul II.", "bio": "Der Pilgerpapst. Er leitete die katholische Kirche 26 Jahre lang und trug die Botschaft der Barmherzigkeit und Hoffnung in alle Welt.", "patronage": "Patron der Familien und der Jugend", "prayer": "O heiliger Johannes Paul II.! Gieße vom Fenster des Himmels deinen Segen über unsere Familien aus. Der du gerufen hast: Habt keine Angst!, erwirke uns Standhaftigkeit im Glauben. Amen."},
    {"lang": "tl", "title": "San Juan Pablo II", "bio": "Ang Peregrinong Papa. Pinamunuan niya ang Simbahang Katolika sa loob ng 26 taon, hatid ang mensahe ng Banal na Awa at pag-asa sa buong daigdig.", "patronage": "Patron ng mga pamilya at kabataan", "prayer": "O San Juan Pablo II! Mula sa bintana ng langit, igawad mo ang iyong pagpapala sa aming mga pamilya. Ikaw na nagpahayag: Huwag matakot!, ipagkamit mo kami ng biyayang manatiling matatag sa pananampalataya. Amen."}
  ]'::jsonb
);

-- [C] SAN FRANCISCO DE ASÍS (10-04)
SELECT upsert_saint_with_translations(
  'San Francisco de Asís',
  '10-04',
  'doctor',
  '/images/saint_default.jpg',
  '[
    {"lang": "es", "title": "San Francisco de Asís", "bio": "El Pobrecillo de Asís. Abrazó la pobreza evangélica radical, fundó la orden franciscana y promovió la paz, el desarme de los corazones y el amor a toda la creación.", "patronage": "Patrono de la paz, la ecología y los animales", "prayer": "Señor, haz de mí un instrumento de tu paz: donde haya odio, siembre yo amor; donde haya ofensa, perdón; donde haya discordia, unión; donde haya tinieblas, luz. Amén."},
    {"lang": "en", "title": "Saint Francis of Assisi", "bio": "The Poverello of Assisi. He embraced evangelical poverty, founded the Franciscan order, and promoted peace and care for creation.", "patronage": "Patron of peace, ecology, and animals", "prayer": "Lord, make me an instrument of your peace: where there is hatred, let me sow love; where there is injury, pardon; where there is darkness, light; where there is sadness, joy. Amen."},
    {"lang": "pt", "title": "São Francisco de Assis", "bio": "O Pobrezinho de Assis. Renunciou às suas riquezas para abraçar a pobreza evangélica, fundando a ordem franciscana e promovendo a paz e o cuidado da criação.", "patronage": "Padroeiro da paz, da ecologia e dos animais", "prayer": "Senhor, fazei-me um instrumento de vossa paz: onde houver ódio, que eu leve o amor; onde houver ofensa, o perdão; onde houver trevas, a luz. Amém."},
    {"lang": "it", "title": "San Francesco d''Assisi", "bio": "Il Poverello d''Assisi. Rinunciò alle ricchezze per abbracciare la povertà evangelica, fondando l''ordine francescano e promuovendo la pace e la custodia del creato.", "patronage": "Patrono d''Italia, della pace e dell''ecologia", "prayer": "Signore, fa'' di me uno strumento della tua pace: dove c''è odio, che io porti l''amore; dove c''è offesa, il perdono; dove ci sono le tenebre, la luce. Amen."},
    {"lang": "fr", "title": "Saint François d''Assise", "bio": "Le Poverello d''Assise. Il renonça à ses richesses pour embrasser la pauvreté évangélique, fondant l''ordre franciscain et promouvant la paix et le soin de la création.", "patronage": "Patron de la paix, de l''écologie et des animaux", "prayer": "Seigneur, fais de moi un instrument de ta paix : là où est la haine, que je mette l''amour ; là où est l''offense, le pardon ; là où sont les ténèbres, la lumière. Amen."},
    {"lang": "pl", "title": "Święty Franciszek z Asyżu", "bio": "Biedaczyna z Asyżu. Zrzekł się bogactwa, by przyjąć ubóstwo ewangeliczne, zakładając zakon franciszkanów oraz krzewiąc pokój i troskę o stworzenie.", "patronage": "Patron pokoju, ekologii i zwierząt", "prayer": "O Panie, uczyń ze mnie narzędzie Twego pokoju: tam, gdzie jest nienawiść, niech sieję miłość; gdzie krzywda, przebaczenie; gdzie ciemność, światło. Amen."},
    {"lang": "de", "title": "Heiliger Franz von Assisi", "bio": "Der Poverello von Assisi. Er wählte die evangelische Armut, gründete den Franziskanerorden und stiftete Frieden und Ehrfurcht vor der Schöpfung.", "patronage": "Patron des Friedens, der Ökologie und der Tiere", "prayer": "Herr, mache mich zu einem Werkzeug deines Friedens: Dass ich Liebe übe, wo man sich hasst; dass ich verzeihe, wo man beleidigt; dass ich ein Licht anzünde, wo Finsternis herrscht. Amen."},
    {"lang": "tl", "title": "San Francisco ng Asisi", "bio": "Ang Maralita ng Asisi. Niyakap niya ang kahirapan ng Ebanghelyo, itinatag ang orden ng mga Pransiskano, at itinaguyod ang kapayapaan at pangangalaga sa nilikha.", "patronage": "Patron ng kapayapaan, ekolohiya at mga hayop", "prayer": "Panginoon, gawin mo akong kasangkapan ng iyong kapayapaan: kung saan may poot, maghasik ako ng pag-ibig; kung saan may kapinsalaan, pagpapatawad; kung saan may kadiliman, liwanag. Amen."}
  ]'::jsonb
);

-- [D] SAN PÍO DE PIETRELCINA (09-23)
SELECT upsert_saint_with_translations(
  'San Pío de Pietrelcina',
  '09-23',
  'contemporaneo',
  '/images/saint_default.jpg',
  '[
    {"lang": "es", "title": "San Pío de Pietrelcina", "bio": "Capuchino estigmatizado. Vivió entregado a la oración, la penitencia y la celebración eucarística, fundando la Casa Alivio del Sufrimiento y guiando a miles de fieles.", "patronage": "Patrono de los confesores, voluntarios de socorro y enfermos", "prayer": "San Pío de Pietrelcina, sacerdote de Cristo: tú que nos enseñaste el secreto de: Ora, ten fe y no te preocupes. Enséñanos a orar con filial confianza y acompáñanos siempre como padre y custodio. Amén."},
    {"lang": "en", "title": "Saint Pio of Pietrelcina", "bio": "Stigmatized Capuchin friar. Dedicated his life to prayer, penance, and the Holy Mass, founding the Home for the Relief of Suffering.", "patronage": "Patron of confessors, relief workers, and the sick", "prayer": "Saint Pio of Pietrelcina, priest of Christ: you taught us the holy counsel: Pray, hope, and don''t worry. Teach us to pray with filial trust and accompany us always as father and guardian. Amen."},
    {"lang": "pt", "title": "São Pio de Pietrelcina", "bio": "Frade capuchinho estigmatizado. Dedicou sua vida à oração, penitência e celebração da Eucaristia, fundando a Casa Alívio do Sofrimento.", "patronage": "Padroeiro dos confessores, voluntários e enfermos", "prayer": "São Pio de Pietrelcina, sacerdote de Cristo: vós que nos ensinastes o segredo: Reza, tem fé e não te preocupes. Ensinai-nos a orar com filial confiança e acompanhai-nos sempre. Amém."},
    {"lang": "it", "title": "San Pio da Pietrelcina", "bio": "Frate cappuccino stigmatizzato. Ha vissuto dedito alla preghiera, alla penitenza e alla celebrazione eucaristica, fondando la Casa Sollievo della Sofferenza.", "patronage": "Patrono dei confessori, dei sofferenti e dei volontari", "prayer": "San Pio da Pietrelcina, sacerdote di Cristo: tu che ci hai donato il segreto: Prega, spera e non preoccuparti. Insegnaci a pregare con filiale fiducia e accompagnaci sempre come padre e custode. Amen."},
    {"lang": "fr", "title": "Saint Pio de Pietrelcina", "bio": "Frère capucin stigmatisé. Il consacra sa vie à la prière, à la pénitence et à l''Eucharistie, fondant la Maison de Soulagement de la Souffrance.", "patronage": "Patron des confesseurs, des soignants et des malades", "prayer": "Saint Pio de Pietrelcina, prêtre du Christ : toi qui nous as transmis ce secret : Prie, espère et ne t''inquiète pas. Apprends-nous à prier avec une confiance filiale et accompagne-nous toujours. Amen."},
    {"lang": "pl", "title": "Święty Ojciec Pio", "bio": "Stygmatyzowany kapucyn. Poświęcił życie modlitwie, pokucie i Eucharystii, zakładając Dom Ulgi w Cierpieniu i prowadząc tysiące dusz do Boga.", "patronage": "Patron spowiedników, cierpiących i wolontariuszy", "prayer": "Święty Ojcze Pio z Pietrelciny, kapłanie Chrystusa: ty uczyłeś nas tajemnicy: Módl się, miej wiarę i nie martw się. Naucz nas modlić się z synowską ufnością i bądź nam zawsze ojcem i opiekunem. Amen."},
    {"lang": "de", "title": "Heiliger Pater Pio", "bio": "Stigmatisierter Kapuzinermönch. Er widmete sein Leben dem Gebet, der Buße und der heiligen Messe und gründete das Haus zur Linderung der Leiden.", "patronage": "Patron der Beichtväter, der Leidenden und Helfer", "prayer": "Heiliger Pater Pio von Pietrelcina: Du hast uns den Rat gegeben: Bete, hoffe und sorge dich nicht. Lehre uns mit kindlichem Vertrauen zu beten und begleite uns stets als Vater und Hüter. Amen."},
    {"lang": "tl", "title": "San Padre Pio ng Pietrelcina", "bio": "Kaputsing prayle na nagtamo ng mga sugat ni Kristo. Inilaan ang buhay sa panalangin, penitensya, at Banal na Misa, nagtatag ng Bahay Kaluwagan sa Paghihirap.", "patronage": "Patron ng mga nangungumpisal at may-sakit", "prayer": "San Padre Pio ng Pietrelcina, pari ni Kristo: itinuro mo sa amin: Manalangin, magtiwala, at huwag mag-alala. Turuan mo kaming manalangin nang may buong pagtitiwala at samahan kami lagi. Amen."}
  ]'::jsonb
);

-- [E] SAN JOSÉ (03-19)
SELECT upsert_saint_with_translations(
  'San José',
  '03-19',
  'doctor',
  '/images/saint_default.jpg',
  '[
    {"lang": "es", "title": "San José, Esposo de la Virgen María", "bio": "Varón justo y custodio de la Sagrada Familia. Padre adoptivo de Jesús y modelo insigne de obediencia a los designios divinos.", "patronage": "Patrono Universal de la Iglesia Católica, de los trabajadores y padres de familia", "prayer": "San José, custodio fiel de la Sagrada Familia y Patrono de la Iglesia Católica: a ti encomendamos nuestros hogares, nuestro trabajo y nuestro descanso. Alcánzanos un corazón justo, trabajador y sereno. Amén."},
    {"lang": "en", "title": "Saint Joseph, Spouse of the Virgin Mary", "bio": "A just man and guardian of the Holy Family. Foster father of Jesus and eminent model of obedience to divine providence.", "patronage": "Universal Patron of the Catholic Church, workers, and fathers", "prayer": "Saint Joseph, faithful guardian of the Holy Family and Patron of the Universal Church: to you we commend our homes, our labor, and our rest. Obtain for us a righteous, diligent, and peaceful heart. Amen."},
    {"lang": "pt", "title": "São José, Esposo da Virgem Maria", "bio": "Homem justo e guardião da Sagrada Família. Pai adotivo de Jesus e modelo eminente de obediência aos desígnios divinos.", "patronage": "Padroeiro Universal da Igreja Católica, dos trabalhadores e pais de família", "prayer": "São José, fiel guardião da Sagrada Família e Padroeiro da Igreja Católica: a vós encomendamos nossos lares, nosso trabalho e nosso descanso. Alcançai-nos um coração justo, trabalhador e sereno. Amém."},
    {"lang": "it", "title": "San Giuseppe, Sposo della Vergine Maria", "bio": "Uomo giusto e custode della Santa Famiglia. Padre putativo di Gesù e modello insigne di obbedienza ai disegni divini.", "patronage": "Patrono Universale della Chiesa Cattolica, dei lavoratori e dei padri", "prayer": "San Giuseppe, fedele custode della Santa Famiglia e Patrono della Chiesa Cattolica: a te affidiamo le nostre case, il nostro lavoro e il nostro riposo. Ottienici un cuore giusto, operoso e sereno. Amen."},
    {"lang": "fr", "title": "Saint Joseph, Époux de la Vierge Marie", "bio": "Homme juste et gardien de la Sainte Famille. Père nourricier de Jésus et modèle insigne d''obéissance aux desseins divins.", "patronage": "Patron Universel de l''Église catholique, des travailleurs et des pères de famille", "prayer": "Saint Joseph, fidèle gardien de la Sainte Famille et Patron de l''Église catholique : à toi nous confions nos foyers, notre travail et notre repos. Obtiens-nous un cœur juste, travailleur et paisible. Amen."},
    {"lang": "pl", "title": "Święty Józef, Oblubieniec NMP", "bio": "Mąż sprawiedliwy i opiekun Świętej Rodziny. Przybrany ojciec Jezusa i wspaniały wzór posłuszeństwa woli Bożej.", "patronage": "Patron Kościoła katolickiego, ludzi pracy i ojców", "prayer": "Święty Józefie, wierny stróżu Świętej Rodziny i Patronie Kościoła: tobie zawierzamy nasze domy, naszą pracę i nasz spoczynek. Uproś nam serce prawe, pracowite i spokojne. Amen."},
    {"lang": "de", "title": "Heiliger Josef, Bräutigam der Gottesmutter", "bio": "Gerechter Mann und Hüter der Heiligen Familie. Nährvater Jesu und erhabenes Vorbild des Gehorsams gegenüber Gott.", "patronage": "Schutzpatron der katholischen Kirche, der Arbeiter und Väter", "prayer": "Heiliger Josef, treuer Hüter der Heiligen Familie und Schutzpatron der Kirche: Dir empfehlen wir unsere Familien, unsere Arbeit und unsere Ruhe an. Erwirke uns ein gerechtes und friedvolles Herz. Amen."},
    {"lang": "tl", "title": "San Jose, Kabiyak ng Birheng Maria", "bio": "Isang lalaking matuwid at tagapangalaga ng Banal na Mag-anak. Amang kumupkop kay Hesus at dakilang huwaran ng pagsunod sa Diyos.", "patronage": "Patron ng Simbahang Katolika, mga manggagawa at mga ama", "prayer": "San Jose, tapat na tagapangalaga ng Banal na Mag-anak at Patron ng Simbahang Katolika: sa iyo ipinagkakatiwala namin ang aming tahanan, hanapbuhay, at kapahingahan. Ipagkamit mo kami ng pusong matuwid at mapayapa. Amen."}
  ]'::jsonb
);

-- Limpieza de la función auxiliar temporal para mantener limpio el esquema
DROP FUNCTION IF EXISTS upsert_saint_with_translations(TEXT, VARCHAR(5), TEXT, TEXT, JSONB);

