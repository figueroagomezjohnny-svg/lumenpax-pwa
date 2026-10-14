# LumenPax - Arquitectura de Módulos

## Fundamento Estético: Línea Sacra Contemporánea
Todo módulo de LumenPax opera bajo la **Línea Sacra Contemporánea**, descartando estéticas de anticuario, monástico pesado o falsos pergaminos para abrazar la pureza geométrica, el silencio y la luz arquitectónica de **Tadao Ando**, **Rafael Moneo** y **Mario Botta**.

---

### Módulos Principales:
1. **[1.0] El Altar (`/[locale]/page.tsx`)**: Tríptico tectónico puro (Patrono - Crucifijo/Cirio - Advocación Mariana). Integración del Bottom Sheet obligatorio para declarar intenciones antes de orar.
2. **[2.0] El Rosario (`/[locale]/rezo/page.tsx`)**: Flujo vertical 2D con Auto-Scroll, anillo interactivo, respuesta háptica, Media Session API para audio en segundo plano y conmutador `[ LAT / IDIOMA ACTUAL ]`.
3. **[3.0] Comunidad Orgánica (`/[locale]/comunidad/page.tsx`)**: Muro 100% orgánico ordenado por volumen de fieles. 8 categorías canónicas estrictas. 
4. **[4.0] Santoral Dinámico (`/[locale]/santoral/page.tsx`)**: Motor de búsqueda masivo con lazy loading. Lee de `saints_catalog` y eleva a la pantalla la festividad del día.
5. **[5.0] Custodia & Sostenimiento (`/[locale]/ajustes/page.tsx`)**: Modelo de Custodios. Cero lenguaje comercial (sin "planes" ni "comprar"). Vía de aporte voluntario y restauración de llave anónima.
6. **[6.0] Material Descargable Litúrgico (`/api/og/descargable`)**: Generación dinámica de estados, fondos y estampas con la cruz canónica del altar, proporciones de cantería y tipografía solemne Lumen Pax.
