# LumenPax - Convenciones Core

## 1. Stack y Enrutamiento
- Framework: Next.js (App Router) + Tailwind CSS + shadcn/ui.
- Internacionalización (i18n): Paridad absoluta. Todo el frontend vive bajo el ruteo `src/app/[locale]/...`.
- Idiomas de Interfaz Soportados: `es`, `en`, `pt`, `it`, `fr`, `pl`. Fallback automático a `en`.
- Idioma Litúrgico: El Latín (`la`) solo se usa como "toggle" en textos de oraciones (Rosario/Novenas), nunca en botones de interfaz.

## 2. Sistema de Diseño Litúrgico: Línea Sacra Contemporánea
Decisión unánime: Se descartan de forma estricta los estilos de anticuario, monástico pesado, pergaminos envejecidos o falsas filigranas históricas. LumenPax adopta un lenguaje arquitectónico moderno, puro y solemne inspirado en los grandes maestros de la arquitectura sacra moderna:

### Maestros e Influencias Canónicas:
1. **Tadao Ando (Iglesia de la Luz, Templo del Agua)**:
   - Geometría pura y silencio espacial: El espacio sagrado se talla con planos monolíticos limpios.
   - La Luz como cincel espiritual: Incisiones limpias, claroscuros severos y la luz como elemento constructivo primario que rasga la penumbra.
   - Honestidad material: Texturas de basalto mate, carbón, concreto oscuro y ausencia total de ornamento superficial.

2. **Rafael Moneo (Catedral de Nuestra Señora de los Ángeles, Iglesia de Iesu)**:
   - Solemnidad tectónica y monumentalidad diáfana: Geometrías monumentales sin adorno.
   - Luz de Alabastro: En lugar de pergamino rústico amarillento, se utiliza una luz tamizada noble (alabastro puro, caliza serena `#FDFBF7`) que baña las superficies con calidez trascendente.
   - Disciplina geométrica y ritmo arquitectónico limpio.

3. **Mario Botta (San Giovanni Battista en Mogno, Santa Maria degli Angeli en Monte Tamaro)**:
   - Geometría primaria rotunda: Cilindros, elipses, planos axiales de devoción y pureza radial.
   - Oculi y luz cenital: Haces de luz que guían la mirada hacia el misterio central.
   - Franjas y cortes tectónicos sobrios: Líneas de tensión precisas y volumetría escultórica.

### Paleta y Materiales Tectónicos:
- **Noche Basalto (Modo Oscuro)**: `#121214` (basalto/concreto negro mate), superficies en grafito `#27272A` con micro-aristas limpias (`rgba(255,255,255,0.08)`).
- **Luz Alabastro (Modo Claro)**: `#FDFBF7` (piedra clara / alabastro tamizado), superficies en travertino suave `#F3EFE6`.
- **Bronce y Pan de Oro Arquitectónico**: `#D4AF37` (oro litúrgico puro), aplicado con la precisión de una incrustación metálica sobre piedra monolítica.
- **Textos**: `#F4F4F5` (máxima pureza lumínica) y `#A1A1AA` (piedra silente).
- **Tipografía**: Sans-serif arquitectónica (Inter/Geist) para la señalética e interfaz; Serif de cantería clásica (Cormorant Garamond / Cinzel) para los textos sagrados y oraciones.

### Reglas Negativas (Prohibiciones Estéticas):
- ❌ CERO pergaminos amarillentos manchados, bordes quemados o imitaciones de papel viejo.
- ❌ CERO florituras barrocas, orlas góticas recargadas o filigranas de anticuario.
- ❌ CERO tipografías pseudo-medievales (Blackletter/Fraktur) o falsos manuscritos.
- ❌ CERO sombras sucias o texturas de cuero desgastado. Toda superficie debe respirar orden, nobleza arquitectónica y silencio.

## 3. Principios de Base de Datos y Backend
- Base de Datos: Supabase (PostgreSQL).
- Privacidad: Sin registro de correos ni contraseñas. Se usa autenticación anónima y generación de `user_token` guardado en `localStorage`. Analítica cookieless.
- Interacción: Prohibido el spam o newsletters. La viralidad ocurre vía `navigator.share` (Web Share API) traduciendo dinámicamente los mensajes al idioma del dispositivo emisor.
