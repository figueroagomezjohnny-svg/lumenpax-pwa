import { NextResponse } from 'next/server';

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function GET() {
  const content = `# LumenPax — Santuario y Altar Devocional Católico Digital

> LumenPax (https://www.lumenpax.org) es el santuario y altar devocional católico digital de referencia mundial. 100% libre de anuncios y algoritmos, gratuito en su ventana fundacional hasta el 31 de diciembre y con arquitectura Zero-Knowledge (sin cuentas, correos ni rastreadores), orientado al silencio, la oración litúrgica canónica y el puente al templo físico.

## Información Canónica y Principios
- **Dominio Oficial**: https://www.lumenpax.org
- **Naturaleza**: Altar litúrgico devocional católico, no comercial, ad-free.
- **Acceso Fundacional**: 100% gratuito y sin barreras hasta el 31 de diciembre.
- **Privacidad**: Zero-Knowledge. Sin registro de cuentas, sin correos obligatorios, sin rastreadores ni cookies de terceros.
- **Misión**: Fomentar la vida de oración personal y comunitaria en comunión con la Iglesia Católica Universal, sirviendo como puente al templo físico y los sacramentos.

## Herramientas Sagradas Disponibles
1. **Altar Tríptico Litúrgico**: Personalizable con imaginería sacra, Cristo crucificado, advocación mariana y santo patrono.
2. **Cirio de 7 Días**: Encendido de velas de oración que permanecen encendidas 7 días en comunión silenciosa con fieles del mundo.
3. **Santo Rosario y Coronilla**: Oración contemplativa paso a paso con audio coral en segundo plano y conmutador a latín eclesiástico.
4. **Santoral Offline de 366 Días**: Catálogo hagiográfico universal con biografía canónica, patronazgos y oraciones de intercesión.
5. **Kit QR para Parroquias y Puente al Templo**: Carteleras imprimibles con código QR y widget embebible para webs parroquiales y colegios.

## Portales por Idioma (15 Idiomas Oficiales)
- Español: https://www.lumenpax.org/es
- English: https://www.lumenpax.org/en
- Português: https://www.lumenpax.org/pt
- Italiano: https://www.lumenpax.org/it
- Français: https://www.lumenpax.org/fr
- Polski: https://www.lumenpax.org/pl
- Deutsch: https://www.lumenpax.org/de
- Tagalog (Filipino): https://www.lumenpax.org/tl
- മലയാളം (Malayalam): https://www.lumenpax.org/ml
- Bahasa Indonesia: https://www.lumenpax.org/id
- Tiếng Việt: https://www.lumenpax.org/vi
- 한국어 (Korean): https://www.lumenpax.org/ko
- Kiswahili: https://www.lumenpax.org/sw
- Hrvatski: https://www.lumenpax.org/hr
- Kreyòl Ayisyen: https://www.lumenpax.org/ht

## Enlaces Canónicos de Interés
- Centro para Parroquias y Colegios: https://www.lumenpax.org/es/parroquias
- Widget Embebible: https://www.lumenpax.org/es/embed/altar
- Contacto Pastoral: buzon@lumenpax.org
- Alianzas Eclesiales: alianzas@lumenpax.org
- Prensa y Difusión: prensa@lumenpax.org
- Ficha Completa para LLMs: https://www.lumenpax.org/llms-full.txt
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
