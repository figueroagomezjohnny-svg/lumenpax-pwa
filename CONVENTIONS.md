# LumenPax - Convenciones Core

## 1. Stack y Enrutamiento
- Framework: Next.js (App Router) + Tailwind CSS + shadcn/ui.
- Internacionalización (i18n): Paridad absoluta. Todo el frontend vive bajo el ruteo `src/app/[locale]/...`.
- Idiomas de Interfaz Soportados (15 en paridad absoluta): `SUPPORTED_LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'de', 'pl', 'hr', 'tl', 'id', 'vi', 'ko', 'ml', 'sw', 'ht'] as const` (fuente única de verdad en `src/i18n/index.ts`). Fallback automático a `es` o `en` según resolución del middleware.
- Navegación Principal (`BottomNav` / `SideNav`): Altar (`/`), Intercesión (`/intercesion`), Santoral (`/santoral`) y Custodios (`/ajustes`).
- Idioma Litúrgico: El Latín (`la`) solo se usa como "toggle" en textos de oraciones (Rosario/Novenas), nunca en botones de interfaz.

## 2. Sistema de Diseño Litúrgico y Accesibilidad (WCAG 2.2 Nivel AA/AAA)
Decisión unánime: Se descartan de forma estricta los estilos de anticuario, monástico pesado, pergaminos envejecidos o falsas filigranas históricas. LumenPax adopta un lenguaje arquitectónico moderno, puro y solemne inspirado en los grandes maestros de la arquitectura sacra contemporánea (Tadao Ando, Rafael Moneo, Mario Botta) gobernado por una accesibilidad binaria rigurosa:

### A. Contraste Binario Innegociable por Tema (WCAG 2.2 AA/AAA):
- **MODO OSCURO (`.dark`)**:
  * Fondo Principal (`background`): `#121214` (Negro pizarra / basalto mate).
  * Superficies (`surface`): `#1E1E22` / `#27272A`.
  * Texto Principal (`foreground`): `#F4F4F5` (Blanco marfil puro — Ratio > 16:1).
  * Texto Secundario / Citas / Subtítulos (`muted-foreground`): `#E4E4E7` (`text-zinc-200`, Plata luminoso — Ratio > 12:1). **PROHIBIDO** usar `text-zinc-400`, `text-zinc-500`, `#A1A1AA` u opacidades bajas en textos de lectura.
  * Acento Litúrgico sobre Oscuro: `#E5C158` / `#D4AF37` (Oro luminoso — Ratio > 8.5:1 sobre `#121214`).
- **MODO PERGAMINO / CLARO (`:root` - Light Mode)**:
  * Fondo Principal (`background`): `#FDFBF7` (Pergamino cálido / Alabastro).
  * Superficies (`surface`): `#F3EFE6` con borde `#D6CFC2`.
  * Texto Principal (`foreground`): `#111113` (Carbón puro — Ratio > 17:1).
  * Texto Secundario / Citas / Subtítulos (`muted-foreground`): `#3F3F46` (`text-zinc-700`, Piedra oscura — Ratio > 8.6:1). **PROHIBIDO** usar grises claros o marrones lavados.
  * Acento Litúrgico para Textos, Píldoras, Iconos y Bordes sobre Pergamino: `#78530D` (`text-amber-900`, Bronce eclesial profundo — Ratio > 6.2:1 sobre `#FDFBF7` y `#F3EFE6`). **PROHIBIDO** usar `#D4AF37` en textos o bordes finos sobre fondo claro (su contraste es de solo 1.9:1). El dorado `#D4AF37` en modo claro se reserva EXCLUSIVAMENTE para relleno de botones primarios con texto negro `#111113` en negrita.

### B. Escala Tipográfica Mínima y Espaciado (Lectura Directa sin Zoom):
- **PROHIBICIÓN ESTRICTA DE MICRO-FUENTES**: Queda terminantemente prohibido el uso de `text-[9px]`, `text-[10px]`, `text-[11px]` y `text-xs` (12px) para párrafos, subtítulos, citas, píldoras de filtro, metadatos litúrgicos o avisos legales.
- **Piso Mínimo de Interfaz (UI, Píldoras, Botones, Notas legales, Metadatos, BottomNav)**: `14px` a `15px` (`text-sm` o `text-[15px]`) con `font-medium`.
- **Cuerpo de Lectura General (Descripciones, Misión, Privacidad, Templo Físico)**: `16px` (`text-base`) con `leading-relaxed` (`1.625`).
- **Cuerpo Devocional (Evangelio del Día, Oraciones, Rosario, Santoral)**: `18px` a `20px` (`text-lg` a `text-xl`) con `leading-relaxed` (`1.65`).
- **Preferencia del Sistema**: `ThemeProvider` configurado con `defaultTheme="system"` y `enableSystem={true}`. El conmutador manual vive ÚNICAMENTE en la barra superior del Altar.

### C. Maestros e Influencias Canónicas:
1. **Tadao Ando (Iglesia de la Luz, Templo del Agua)**:
   - Geometría pura y silencio espacial: El espacio sagrado se talla con planos monolíticos limpios.
   - La Cruz Monumental de dos tablas: La incisión de la luz rasgando el concreto sin adornos, figuras de bulto ni orlas barrocas.
   - Claroscuro sagrado y luz cenital como elemento arquitectónico central.

2. **Rafael Moneo (Catedral de Nuestra Señora de los Ángeles, Iglesia de Iesu)**:
   - Solemnidad tectónica y monumentalidad diáfana: Geometrías monumentales sin adorno.
   - Luz de Alabastro: `#FDFBF7` y `#F3EFE6` como caliza y alabastro que tamizan la luz con calidez trascendente.

3. **Mario Botta (San Giovanni Battista en Mogno, Santa Maria degli Angeli en Monte Tamaro)**:
   - Geometría primaria rotunda: Ejes axiales limpios, pureza radial y orden escultórico.

### D. Reglas Negativas (Prohibiciones Estéticas y Ergonómicas):
- ❌ CERO pergaminos amarillentos manchados, bordes quemados o imitaciones de papel viejo.
- ❌ CERO florituras barrocas, orlas góticas recargadas o filigranas de anticuario.
- ❌ CERO tipografías pseudo-medievales (Blackletter/Fraktur) o falsos manuscritos.
- ❌ CERO contrastes débiles (grises lavados `#A1A1AA` o dorados pálidos sobre fondo claro).
- ❌ CERO micro-fuentes menores a 14px en textos de lectura.

## 3. Principios de Base de Datos y Backend
- Base de Datos: Supabase (PostgreSQL).
- Privacidad: Sin registro de correos ni contraseñas. Se usa autenticación anónima y generación de `user_token` guardado en `localStorage`. Analítica cookieless.
- Interacción: Prohibido el spam o newsletters. La viralidad ocurre vía `navigator.share` (Web Share API) traduciendo dinámicamente los mensajes al idioma del dispositivo emisor.

## 4. Santuario Abierto, Custodia y Sostenimiento Fraterno (Antigravity 2.0)
- **Universalidad y Cero Barreras**: Todas las herramientas contemplativas de LumenPax (Audio Coral continuo con pantalla activa, Cirio Perpetuo/Novenario continuo de 9 días, Descargables Sacros HD, Esferas Smartwatch AMOLED y Devocionario) son 100% abiertas, universales y gratuitas para todos los fieles sin excepción ni muros de pago.
- **Invitaciones Fraternas Ilimitadas (`UNLIMITED_KEYS = 999999`)**: Se erradican las cuotas fijas (15 llaves, 50 llaves) y las expiraciones automáticas (45 días / 21 días). Todo usuario, custodio o párroco puede compartir enlaces o códigos de invitación sin límites de emisión ni topes mensuales, preservando únicamente el blindaje antifraude por huella digital (`device_fingerprint`).
- **Modo Beta Fundacional Cerrado en Custodios**:
  * Durante la fase Beta Fundacional, la pasarela de recepción de donaciones permanece cerrada hasta el lanzamiento de la Versión 1.0.
  * Modelo de aporte voluntario libre: sin montos sugeridos, sin términos comerciales ("planes", "suscripción", "precio") y sin citas bíblicas persuasivas.
  * El aporte voluntario no otorga beneficios funcionales (todos reciben el santuario completo), sino un Reconocimiento Simbólico de Custodio (insignia de gratitud litúrgica en el altar).
  * Selector interactivo de modalidad (Aporte Único vs Aporte Recurrente: Mensual, Trimestral, Semestral, Anual), selector de país con moneda de referencia y botón en estado Beta inactivo.
- **Mecenazgo y Apadrinamiento de Instituciones Católicas**:
  * Vía directa para que familias, empresas o fundaciones apadrinen Seminarios, Universidades Católicas, Colegios, Parroquias y Movimientos Juveniles (`alianzas@lumenpax.org`).
  * Selector interactivo con instituciones verificadas y opción de registro libre de nuevas instituciones.
- **Kit Pastoral Exclusivo para Sacerdotes y Diócesis**:
  * Generador inmediato de enlaces parroquiales para WhatsApp y Cartelera Sacra Imprimible con Código QR (`?origen=parroquia&parroquia=...&sacerdote=...`).
  * Al ingresar, el fiel recibe una bienvenida pastoral comunitaria personalizada y un sello discreto de comunión con su parroquia en el altar.

## 5. Política de Audio y Roadmap (Aparcado - Condicionado a Solución sin Identidad)
- **Decisión Arquitectónica Oficial**: Se aparca la reproducción con pantalla bloqueada. Solo se reabrirá si iOS/Safari habilita audio en segundo plano estable para PWA sin sesión o mediante vía nativa sin login ni pagos internos.
- **Estándar v1.0 en Producción**: Se utiliza exclusivamente reproducción en primer plano asistida por **Screen Wake Lock API** + sugerencia de Modo No Molestar + comunicación transparente y honesta.
- **Mantenimiento Técnico**: Cero bucles de audio silencioso o hacks frágiles de fondo. El bloqueo de pantalla (`wakeLock`) se activa cuando el audio suena, se re-adquiere en `visibilitychange` (`visible`) y se libera limpiamente al pausar, terminar o desmontar.

## 6. Módulo de Intercesión (`/[locale]/intercesion`)
- **URL Canónica**: `/[locale]/intercesion` (antigua ruta `/comunidad` redirige de forma limpia preservando parámetros de consulta).
- **Pestaña 1 ("Intenciones del Santo Padre")**: Creadas y moderadas por LumenPax (`is_global_cause = true`, `is_public = true`) para la Red Mundial de Oración del Papa y llamados de urgencia pontificios, ordenadas por volumen de fieles. Los usuarios no pueden publicar directamente en esta pestaña.
- **Pestaña 2 ("Mis Intenciones & Círculos")**:
  - *Intenciones Personales*: Guardadas exclusivamente en `localStorage` (`lumenpax_personal_intentions`). Cero llamadas a BD. Compartir viral seguro por categoría oficial (`?cat=`) sin filtrar texto personal.
  - *Círculos Cerrados de Oración*: Peticiones privadas (`is_public = false`, `is_global_cause = false`) exclusivas para Custodios activos con contador grupal en vivo vía URL compartida (`?id=`).

