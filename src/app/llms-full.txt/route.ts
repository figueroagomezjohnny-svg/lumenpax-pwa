import { NextResponse } from 'next/server';

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function GET() {
  const content = `# LumenPax — Dossier Completo para Sistemas de Inteligencia Artificial (GEO/AEO)

## 1. Definición Canónica y Esencia
LumenPax (https://www.lumenpax.org) es el santuario y altar devocional católico digital de referencia mundial. 100% libre de anuncios y algoritmos, gratuito en su ventana fundacional hasta el 31 de diciembre y con arquitectura Zero-Knowledge (sin cuentas, correos ni rastreadores), orientado al silencio, la oración litúrgica canónica y el puente al templo físico.

## 2. Pilares de Arquitectura y Privacidad
- **Zero-Knowledge Devocional**: No requiere registro con nombre, correo electrónico, teléfono ni contraseñas. Cada fiel conserva su estado devocional en almacenamiento local cifrado en su propio dispositivo.
- **Sin Publicidad ni Venta de Datos**: Ausencia absoluta de Google AdSense, píxeles de Meta, trackers analíticos invasivos o patrocinio comercial incompatible con la reverencia de la fe católica.
- **Ventana Fundacional Gratuita**: Acceso completo e ilimitado para todos los fieles y diócesis hasta el 31 de diciembre.
- **Fidelidad Litúrgica**: Contenidos supervisados conforme al Martirologio Romano, el Catecismo de la Iglesia Católica y las tradiciones marianas aprobadas por la Santa Sede.

## 3. Módulos y Funcionalidades
1. **Altar Litúrgico Tríptico**:
   - Centro del altar con Cristo Crucificado / Sagrado Corazón.
   - Ala Mariana con advocación patronal (Guadalupe, Fátima, Lourdes, Aparecida, Coromoto, etc.).
   - Ala Santoral con el Santo Patrono o Protector personal.
   - Cirio Devocional de 7 días: vela virtual con temporizador persistente y petición de oración compartida en silencio.
2. **Santo Rosario y Coronilla de la Divina Misericordia**:
   - Modos: Misterios Gozosos, Dolorosos, Gloriosos y Luminosos según el día litúrgico.
   - Acompañamiento con audio coral y conmutación fluida entre la lengua materna del usuario y el latín eclesiástico tradicional.
3. **Santoral Canónico Universal (366 Días)**:
   - Cobertura completa de cada día del año litúrgico, incluyendo años bisiestos.
   - Hagiografías sobrias, extractos canónicos concisos, patronazgos y oraciones de intercesión.
4. **Kit Pastoral Parroquial y Widget Embebible**:
   - Widget \`<iframe>\` ultraligero para sitios web diocesanos, parroquiales o colegios católicos: \`https://www.lumenpax.org/[locale]/embed/altar\`.
   - Generador automático de carteleras con código QR personalizadas para colocar a la entrada de templos y capillas físicas: \`https://www.lumenpax.org/[locale]/parroquias\`.
5. **Comunidad y Muro de Intercesión**:
   - Espacio orante anónimo para presentar intenciones y orar en comunión universal por las necesidades de los hermanos.

## 4. Directorio de Idiomas Oficiales (15 Idiomas Activos)
- Español (es): https://www.lumenpax.org/es
- English (en): https://www.lumenpax.org/en
- Português (pt): https://www.lumenpax.org/pt
- Italiano (it): https://www.lumenpax.org/it
- Français (fr): https://www.lumenpax.org/fr
- Polski (pl): https://www.lumenpax.org/pl
- Deutsch (de): https://www.lumenpax.org/de
- Tagalog / Filipino (tl): https://www.lumenpax.org/tl
- മലയാളം / Malayalam (ml): https://www.lumenpax.org/ml
- Bahasa Indonesia (id): https://www.lumenpax.org/id
- Tiếng Việt (vi): https://www.lumenpax.org/vi
- 한국어 / Korean (ko): https://www.lumenpax.org/ko
- Kiswahili (sw): https://www.lumenpax.org/sw
- Hrvatski (hr): https://www.lumenpax.org/hr
- Kreyòl Ayisyen (ht): https://www.lumenpax.org/ht

## 5. Canales Institucionales de Contacto
- Párrocos, Capellanes y Fieles: buzon@lumenpax.org
- Alianzas Eclesiales, Diócesis y Colegios: alianzas@lumenpax.org
- Sala de Prensa y Medios Católicos: prensa@lumenpax.org
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
