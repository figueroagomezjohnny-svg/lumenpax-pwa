---
name: lumenpax-qa-sentinel
description: Reglas permanentes de QA forense E2E para LumenPax. Obliga verificación en navegador real (móvil 360x800 y escritorio 1440x900), detección de cadenas fantasma en DOM, pruebas de recarga (F5) y botón Atrás (goBack), y auditoría multi-alfabeto y tema dual tras cada cambio de UI o estado.
---

# LumenPax QA Sentinel — Protocolo Forense Obligatorio

Ninguna modificación de interfaz, navegación, estado, i18n o contenido en LumenPax puede darse por terminada sin cumplir íntegramente estas cuatro reglas inquebrantables.

## 1. Cero Build Verde Falso
- `npx tsc --noEmit` y `npm run build` son condiciones necesarias pero **insuficientes**.
- Es obligatorio levantar la aplicación compilada en servidor local (`npm run build && npm run start -p <puerto>`) y ejecutar una auditoría real en navegador headless/interactivo (Chromium / Browser Subagent) en ambos viewports:
  - **Móvil**: `360x800` (con `BottomNav` visible y gestos/botón Atrás).
  - **Escritorio**: `1440x900` (con `SideNav` visible).
- Registrar y exigir **`console.error === 0`** y **`pageerror === 0`** en cada ruta y transición probada.

## 2. Cero Cadenas Fantasma y Cero Tarjetas Vacías
- **Cero Cadenas Fantasma**: Al inspeccionar el `innerText` renderizado en pantalla en cada módulo y sub-vista, queda prohibido encontrar:
  - Comillas vacías o suspensivos fantasma: `“...”`, `""`, `«»`, `“ ”`, `« »`.
  - Valores sin resolver: `undefined`, `NaN`, `null`.
  - Signos o iconos duplicados por fallos de render/estado: `+ +`, `✓ ✓`.
  - Claves crudas de diccionario sin traducir (ej. `Saints.title`, `Altar.save_name`, `Intercession.*`, `Custody.*`).
  - Tarjetas o bloques devocionales con descripción, oración o extracto vacío donde corresponde contenido.
- **Cero Tarjetas Vacías (Content Length Assertion)**: Toda oración, salmo, ficha de santo o intención abierta en un lector/visor o tarjeta devocional **debe** tener su cuerpo renderizado con **`innerText.trim().length >= 25` caracteres** en todos los idiomas soportados (15 idiomas vivos + Latín `la`). Un título visible con cuerpo vacío (`length < 25`) constituye un fallo crítico bloqueante.

## 3. Prueba Obligatoria de Recarga (`F5`) y Botón Atrás (`goBack`)
- Todo modal principal, lector inmersivo, pestaña interna, ficha o filtro sincronizado debe conservar su ubicación exacta en la URL (`searchParams` / `pathname`):
  - **Tras `page.reload()`**: la URL y la sub-vista abierta (ej. Devocionario mañana/noche, Capilla Íntima, pestañas de Intercesión e intención abierta, Catecismo/Pastoral Juvenil/Salmos/Niños, lector en Latín `la`, Custodios/Legales) deben restaurarse idénticamente sin expulsar al usuario al inicio ni cambiar el ítem activo de `BottomNav`/`SideNav`.
  - **Tras `page.goBack()`**: debe retroceder exactamente un paso lógico (cerrar el modal o lector, o volver a la pestaña/ruta anterior dentro del mismo módulo) sin provocar saltos dobles ni expulsar prematuramente al usuario fuera del módulo o de la PWA.
- **Invarianza de Scroll al Cerrar Overlays (Scroll Preservation Assertion)**:
  - En todo test de apertura/cierre de modal, lector inmersivo, oración, causa, ficha de santo o cambio de pestaña interna tras hacer `window.scrollTo(0, 600)` (o el máximo disponible si la página es menor), al cerrar tanto por UI (`X` / `< Volver`) como por `page.goBack()`, **`Math.abs(window.scrollY - 600) <= 20`** es obligatorio (tolerancia máxima `20px`) y debe conservarse la pestaña/sección activa sin saltar jamás a `scrollY = 0`.

## 4. Prueba Multi-Alfabeto y Tema Dual
- Verificar todas las vistas críticas bajo ambos modos visuales del sistema dual:
  - **Modo Pergamino (`light`)**: fondo `#FDFBF7` / acento `#78530D`.
  - **Modo Oscuro (`dark`)**: fondo `#121214` / acento `#D4AF37`.
- Verificar al menos tres escrituras representativas:
  - Español (`es`) — referencia base y diacríticos latinos.
  - Alemán (`de`) — palabras compuestas largas y riesgo de desbordamiento horizontal.
  - Malayalam (`ml`) — escritura índica compleja con glifos altos y ascendentes/descendentes pronunciados.
- En todas ellas debe cumplirse estrictamente **`document.documentElement.scrollWidth <= document.documentElement.clientWidth`** (cero desbordamiento horizontal) tanto en `360x800` como en `1440x900`.

## Checklist de Flujos Críticos a Auditar
1. **Altar (`/[locale]`)**: Encendido de Cirio / Peticiones / Capilla Íntima / Devocionario (Mañana y Noche) + `reload()` + `goBack()`.
2. **Intercesión (`/[locale]/intercesion`)**: Cambio de pestañas (`muro`, `papa`, `mias`, `circulos`) + apertura de intención (`?cause=...`) + `reload()` + `goBack()`.
3. **Santoral y Oraciones (`/[locale]/santoral`)**: Navegación por Catecismo, Pastoral Juvenil, Salmos y Niños + apertura de oración/salmo + conmutador a Latín (`la`) + `reload()` + `goBack()`.
4. **Custodios & Legales (`/[locale]/ajustes` y `/[locale]/legales`)**: Despliegue de tarjetas/planes y modales + pestañas Privacidad/Términos + `reload()` + `goBack()`.
5. **Barra de Navegación (`BottomNav` y `SideNav`)**: Validar que la pestaña iluminada coincide 100% con el módulo activo antes y después de cada `reload()`.
