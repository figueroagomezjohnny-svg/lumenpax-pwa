-- ==============================================================================
-- LUMENPAX: CATÁLOGO MAESTRO DE SANTOS Y TRADUCCIONES MULTI-IDIOMA
-- ==============================================================================

-- 1. Tabla Principal del Catálogo (Agnóstica al idioma)
CREATE TABLE IF NOT EXISTS saints_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_name TEXT NOT NULL,
  feast_date VARCHAR(5) NOT NULL, -- Formato 'MM-DD' para comparar con la fecha actual
  category TEXT NOT NULL, -- 'mariana', 'apostol', 'martir', 'doctor', 'contemporaneo'
  image_url TEXT, -- Links de Storage con filtro litúrgico
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabla de Traducciones (Para soportar los 6 idiomas: es, en, pt, it, fr, pl)
CREATE TABLE IF NOT EXISTS saints_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  saint_id UUID REFERENCES saints_catalog(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL, -- 'es', 'en', 'pt', 'it', 'fr', 'pl'
  title TEXT NOT NULL,
  biography TEXT,
  patronage TEXT,
  prayer TEXT,
  UNIQUE(saint_id, language_code)
);

-- Índices de alto rendimiento
CREATE INDEX IF NOT EXISTS idx_saints_translations_lang ON saints_translations(language_code);
CREATE INDEX IF NOT EXISTS idx_saints_catalog_feast ON saints_catalog(feast_date);
CREATE INDEX IF NOT EXISTS idx_saints_catalog_category ON saints_catalog(category);

-- 3. POLÍTICAS DE ACCESO PÚBLICO (Row Level Security - RLS)
ALTER TABLE saints_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE saints_translations ENABLE ROW LEVEL SECURITY;

-- Permitir lectura pública para clientes y fieles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'saints_catalog' AND policyname = 'Allow public read access on saints_catalog'
  ) THEN
    CREATE POLICY "Allow public read access on saints_catalog"
      ON saints_catalog FOR SELECT
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'saints_translations' AND policyname = 'Allow public read access on saints_translations'
  ) THEN
    CREATE POLICY "Allow public read access on saints_translations"
      ON saints_translations FOR SELECT
      USING (true);
  END IF;
END $$;

-- 4. INYECCIÓN DEL CATÁLOGO BASE (Lote 1: Universales y Regionales)
DO $$
DECLARE
  guadalupe_id UUID := gen_random_uuid();
  jp2_id UUID := gen_random_uuid();
  francisco_id UUID := gen_random_uuid();
  teresita_id UUID := gen_random_uuid();
BEGIN
  -- Insertar en el catálogo maestro solo si no existen previamente
  IF NOT EXISTS (SELECT 1 FROM saints_catalog WHERE canonical_name = 'Nuestra Señora de Guadalupe') THEN
    INSERT INTO saints_catalog (id, canonical_name, feast_date, category) VALUES
    (guadalupe_id, 'Nuestra Señora de Guadalupe', '12-12', 'mariana'),
    (jp2_id, 'San Juan Pablo II', '10-22', 'contemporaneo'),
    (francisco_id, 'San Francisco de Asís', '10-04', 'doctor'),
    (teresita_id, 'Santa Teresa de Lisieux', '10-01', 'doctor');

    -- Insertar traducciones en ESPAÑOL ('es')
    INSERT INTO saints_translations (saint_id, language_code, title, biography, patronage, prayer) VALUES
    (guadalupe_id, 'es', 'Nuestra Señora de Guadalupe', 'Emperatriz de América. Se apareció a San Juan Diego en el cerro del Tepeyac en 1531, dejando su imagen milagrosamente plasmada en su tilma.', 'Patrona de América y México, protectora de los no nacidos.', 'Virgen Santísima de Guadalupe, Madre de Dios, te pedimos que intercedas por nosotros...'),
    
    (jp2_id, 'es', 'San Juan Pablo II', 'El Papa peregrino. Dirigió la Iglesia Católica durante 26 años, llevando el mensaje de la Divina Misericordia y la esperanza a todos los rincones del mundo.', 'Patrono de las familias y de la Jornada Mundial de la Juventud.', 'Oh San Juan Pablo, desde la ventana del cielo danos tu bendición...'),
    
    (francisco_id, 'es', 'San Francisco de Asís', 'El pobrecillo de Asís. Renunció a sus riquezas para abrazar la pobreza evangélica, fundando la orden franciscana y promoviendo la paz y el cuidado de la creación.', 'Patrono de la ecología, los animales y la paz.', 'Señor, haz de mí un instrumento de tu paz...'),
    
    (teresita_id, 'es', 'Santa Teresita del Niño Jesús', 'Doctora de la Iglesia. Su "caminito" espiritual se basa en hacer pequeñas cosas con gran amor y confianza absoluta en Dios.', 'Patrona de las misiones y de los floristas.', 'Santa Teresita, haz caer sobre mí una lluvia de rosas...');

    -- Insertar traducciones en INGLÉS ('en')
    INSERT INTO saints_translations (saint_id, language_code, title, biography, patronage, prayer) VALUES
    (guadalupe_id, 'en', 'Our Lady of Guadalupe', 'Empress of the Americas. She appeared to St. Juan Diego on Tepeyac Hill in 1531, miraculously leaving her image imprinted on his tilma.', 'Patroness of the Americas and Mexico, protector of the unborn.', 'Holy Virgin of Guadalupe, Mother of God, we ask you to intercede for us...'),
    
    (jp2_id, 'en', 'Pope Saint John Paul II', 'The Pilgrim Pope. He led the Catholic Church for 26 years, spreading the message of Divine Mercy and hope to all corners of the world.', 'Patron of families and World Youth Day.', 'O Saint John Paul, from the window of heaven, grant us your blessing...');
  END IF;
END $$;
