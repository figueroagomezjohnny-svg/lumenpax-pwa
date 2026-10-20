# LumenPax - Arquitectura de Módulos

## Fundamento Estético: Línea Sacra Contemporánea
Todo módulo de LumenPax opera bajo la **Línea Sacra Contemporánea**, descartando estéticas de anticuario, monástico pesado o falsos pergaminos para abrazar la pureza geométrica, el silencio y la luz arquitectónica de **Tadao Ando**, **Rafael Moneo** y **Mario Botta**.

---

### Módulos Principales:
1. **[1.0] El Altar (`/[locale]/page.tsx`)**: Tríptico tectónico puro (Patrono - Crucifijo/Cirio - Advocación Mariana). Integración del Bottom Sheet obligatorio para declarar intenciones antes de orar.
2. **[2.0] El Rosario (`/[locale]/rezo/page.tsx`)**: Flujo vertical 2D con Auto-Scroll, anillo interactivo, respuesta háptica, Media Session API para audio en segundo plano y conmutador `[ LAT / IDIOMA ACTUAL ]`.
3. **[3.0] Intercesión (`/[locale]/intercesion/page.tsx`)**: Muro canónico de intercesión comunitaria con dos pestañas sobrias: 'Intenciones del Santo Padre' (Red Mundial de Oración del Papa y llamados pontificios de urgencia) y 'Mis Intenciones & Círculos' (intenciones personales en localStorage y Círculos Cerrados privados para Custodios). Palanca viral sin BD (?cat=) y círculos cerrados (?id=). Redirección limpia desde la antigua ruta `/[locale]/comunidad`.
4. **[4.0] Santoral Dinámico (`/[locale]/santoral/page.tsx`)**: Motor de búsqueda masivo con lazy loading. Lee de `saints_catalog` y eleva a la pantalla la festividad del día.
5. **[5.0] Custodia & Sostenimiento (`/[locale]/ajustes/page.tsx`)**: Modelo de Custodios. Cero lenguaje comercial (sin "planes" ni "comprar") y CERO citas bíblicas persuasivas. Plan Único de Custodio ($10 USD / mes = 15 Llaves de Acompañamiento de uso directo; max_keys = 15 titular, max_keys = 0 receptores, max_keys = 50 sacerdotes), sostenimiento del Fondo Fraterno para zonas en guerra y creación de Círculos Cerrados de Oración. Activación 100% automatizada vía Webhook.
6. **[6.0] Material Descargable Litúrgico (`/api/og/descargable`)**: Generación dinámica de estados, fondos y estampas con la cruz canónica del altar, proporciones de cantería y tipografía solemne Lumen Pax.
7. **[7.0] Automatización de Pagos & Webhooks (`/api/payments/checkout` y `/api/webhooks/payments`)**: Checkout anónimo con vinculación Zero-Knowledge (`user_token`), verificación de firmas criptográficas HMAC (NOWPayments, Binance Pay, Stripe) y activación idempotente en Supabase.
8. **[8.0] Marco Legal & Transparencia (`/[locale]/legales/page.tsx`)**: Lectura inmersiva y sobria con tres secciones ancla: Política de Privacidad (Zero-Knowledge, sin cookies de terceros ni correos, localStorage), Términos y Condiciones de Uso (reglas de convivencia y moderación del Muro) y Aviso Legal & Sostenimiento Fraterno (naturaleza independiente, ofrendas de infraestructura no deducibles).

