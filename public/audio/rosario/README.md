# Audios corales del Santo Rosario

Estructura esperada (ver `src/lib/audioMap.ts`):

    public/audio/rosario/<locale>/<archivo>.mp3      <locale> = es | en | pt | it | fr | pl | la

Archivos por idioma: senal_de_la_cruz, credo, padre_nuestro, ave_maria, gloria,
jaculatoria_fatima, salve_regina, letanias_lauretanas y
misterio_{gozoso|doloroso|glorioso|luminoso}_{1..5} (todos `.mp3`).

Si un archivo no existe en el idioma, se usa el coral latino (`la/`); si tampoco existe,
el reproductor se silencia solo y la oración táctil continúa.
