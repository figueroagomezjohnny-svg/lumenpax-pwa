# LumenPax - Arquitectura de Módulos

## Fundamento Estético: Línea Sacra Contemporánea
Todo módulo de LumenPax opera bajo la **Línea Sacra Contemporánea**, descartando estéticas de anticuario, monástico pesado o falsos pergaminos para abrazar la pureza geométrica, el silencio y la luz arquitectónica de **Tadao Ando**, **Rafael Moneo** y **Mario Botta**.

---

### Módulos Principales:
1. **[1.0] El Altar (`/[locale]/page.tsx`)**: Tríptico tectónico puro (Patrono - Crucifijo/Cirio - Advocación Mariana). Integración del Bottom Sheet obligatorio para declarar intenciones antes de orar. Evangelio del Día oficial en 15 idiomas desde `src/lib/dailyGospels.ts`. Botones de devocionario simétricos y planos. Sincronización horaria solar (`x-vercel-ip-timezone` / client timezone).
2. **[2.0] El Rosario (`/[locale]/rezo/page.tsx`)**: Flujo vertical 2D con Auto-Scroll, anillo interactivo, respuesta háptica, reproducción en primer plano asistida por Screen Wake Lock API y conmutador `[ LAT / IDIOMA ACTUAL ]`.
3. **[3.0] Intercesión (`/[locale]/intercesion/page.tsx`)**: Muro canónico de intercesión comunitaria con dos pestañas sobrias: 'Intenciones del Santo Padre' (Red Mundial de Oración del Papa León XIV y llamados pontificios de urgencia) y 'Mis Intenciones & Círculos' (intenciones personales en localStorage y Círculos Cerrados privados para Custodios). Palanca viral sin BD (?cat=) y círculos cerrados (?id=). Redirección limpia desde la antigua ruta `/[locale]/comunidad`.
4. **[4.0] Santoral Dinámico (`/[locale]/santoral/page.tsx`)**: Motor de búsqueda masivo con lazy loading. Lee de `saints_catalog` y eleva a la pantalla la festividad del día.
5. **[5.0] Custodia, Sostenimiento y Mecenazgo (`/[locale]/ajustes/page.tsx`)**: Arquitectura de Santuario Abierto con Invitaciones Fraternas Ilimitadas (`UNLIMITED_KEYS = 999999`). Modo Beta Fundacional con módulo de donaciones cerrado en vista previa hacia la Versión 1.0. Modelo de aportes voluntarios libres sin privilegios funcionales (solo reconocimiento simbólico de Custodio). Módulo interactivo de Mecenazgo Institucional (Seminarios, Colegios, Universidades Católicas y Movimientos). Kit Pastoral Exclusivo para Sacerdotes y Diócesis con generador de enlaces de WhatsApp y cartelera sacra imprimible con Código QR.
6. **[6.0] Material Descargable Litúrgico (`/api/og/descargable` y `SantoralResourcesSection`)**: Generación dinámica y acceso 100% universal a fondos de pantalla Lockscreen HD (1080x2400) y esferas de reloj Smartwatch AMOLED (800x800) para todos los fieles sin requerir llaves ni donaciones.
7. **[7.0] Automatización de Pagos & Webhooks (`/api/payments/checkout` y `/api/webhooks/payments`)**: Checkout anónimo con vinculación Zero-Knowledge (`user_token`), verificación de firmas criptográficas HMAC (NOWPayments, Binance Pay, Stripe) y activación idempotente en Supabase (preparado para enero 2027).
8. **[8.0] Marco Legal & Transparencia (`/[locale]/legales/page.tsx`)**: Lectura inmersiva y sobria con tres secciones ancla: Política de Privacidad (Zero-Knowledge, sin cookies de terceros ni correos, localStorage), Términos y Condiciones de Uso (reglas de convivencia y moderación del Muro) y Aviso Legal & Sostenimiento Fraterno (naturaleza independiente, ofrendas de infraestructura no deducibles).

---

### Política de Audio y Roadmap (Aparcado - Condicionado a Solución sin Identidad)
Se aparca la reproducción con pantalla bloqueada. Solo se reabrirá si iOS/Safari habilita audio en segundo plano estable para PWA sin sesión o mediante vía nativa sin login ni pagos internos. En v1.0 se utiliza exclusivamente reproducción en primer plano asistida por Screen Wake Lock API + sugerencia de Modo No Molestar + comunicación transparente.

