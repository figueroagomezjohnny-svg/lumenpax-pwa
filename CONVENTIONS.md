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

## 4. Custodia y Sostenimiento Fraterno
- **Cero Lenguaje Comercial**: Prohibido usar términos como "planes", "comprar", "checkout", "precios" u "ofertas". Se habla de ofrenda voluntaria, sostenimiento y compromiso fraterno.
- **Cero Citas Bíblicas Persuasivas**: Prohibido utilizar pasajes bíblicos con fines de persuasión económica en las secciones de sostenimiento.
- **Plan Único de Custodio ($10 USD / mes = 15 Llaves)**: Queda prohibida cualquier mención a planes de $5 USD, "Nivel 1", "Nivel 2", 5 o 10 llaves. En LumenPax existen únicamente 3 asignaciones canónicas de cupo (`max_keys`):
  1. *Custodio Titular ($10 USD / mes)*: `role = 'custodian'`, `max_keys = 15` (única configuración de custodio donante).
  2. *Ministerio Sacerdotal / Parroquia*: `role = 'parish'`, `max_keys = 50`.
  3. *Beneficiario Invitado o Fondo Misionero*: `role = 'custodian'`, `max_keys = 0` (acceso pleno a beneficios sin generar sub-llaves).
- **Activación 100% Automatizada por Pago**: Los custodios regulares NO se aprueban por correo manual. Se activan de forma instantánea y automatizada mediante Webhook Server-to-Server criptográfico (`/api/webhooks/payments`) al confirmarse el pago por la pasarela financiera. La emisión manual en Admin queda reservada exclusivamente para Cortesía Sacerdotal / Parroquial / Mecenazgo Especial.
- **Beneficios de Custodia**: Mecenazgo Misionero & Fondo Fraterno, 15 Llaves de Acompañamiento Familiar, Creación de Círculos Cerrados de Oración, Devocionario Personal (Alba y Ocaso), Lámpara Votiva Continua, Acompañamiento Coral en Segundo Plano, hasta 3 intenciones simultáneas en el altar y acervo litúrgico descargable.

## 5. Módulo de Intercesión (`/[locale]/intercesion`)
- **URL Canónica**: `/[locale]/intercesion` (antigua ruta `/comunidad` redirige de forma limpia preservando parámetros de consulta).
- **Pestaña 1 ("Intenciones del Santo Padre")**: Creadas y moderadas por LumenPax (`is_global_cause = true`, `is_public = true`) para la Red Mundial de Oración del Papa y llamados de urgencia pontificios, ordenadas por volumen de fieles. Los usuarios no pueden publicar directamente en esta pestaña.
- **Pestaña 2 ("Mis Intenciones & Círculos")**:
  - *Intenciones Personales*: Guardadas exclusivamente en `localStorage` (`lumenpax_personal_intentions`). Cero llamadas a BD. Compartir viral seguro por categoría oficial (`?cat=`) sin filtrar texto personal.
  - *Círculos Cerrados de Oración*: Peticiones privadas (`is_public = false`, `is_global_cause = false`) exclusivas para Custodios activos con contador grupal en vivo vía URL compartida (`?id=`).

