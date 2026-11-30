# Capital Wastelands v0.23c — Portadas cinematográficas y páginas de sector

## Principio definitivo

El índice NO tiene acordeones. Cada categoría de Foroactivo se representa como **una portada ilustrada que es un enlace completo**. La información principal permanece disponible en la página interior.

## Fase 1 — Portadas enlazadas desde el índice

- Una portada por categoría real que contenga subforos; el título se obtiene de `catrow.tablehead.L_FORUM`.
- La portada completa funciona como enlace nativo de navegación. No usa `button`, `details` ni `aria-expanded`.
- El destino es una URL compartible dentro del mismo foro: `/?cw_sector=<slug-del-titulo>` (o `/index.forum?cw_sector=...` si el usuario entró por esa ruta).
- Se mantiene el índice real como fuente de datos: Foroactivo decide cuáles son los foros visibles y los enlaces disponibles. El parámetro solo determina la **vista** que muestra el navegador mediante JavaScript.
- Si el sector ya no existe, el módulo deja visible el índice y muestra un aviso en vez de una página vacía.

## Fase 2 — Estética de portada

- Fondo ilustrado a partir de la imagen ya utilizada por el primer subforo visible, con transparencia, oscurecimiento selectivo y retícula sobre el cristal.
- Chapa metálica/bronce, número de sector, título grande, vista previa de hasta cuatro nombres de subforos reales, y último tema cuando el índice entrega un enlace a él.
- Acción **ENTRAR AL SECTOR** con botón integrado, pero la superficie completa de la tarjeta es clicable.
- Distribución en **una sola columna** a cualquier ancho, con portadas rectangulares de aproximadamente 310 px de alto en escritorio, sin paneles desplegables.
- La vista previa `preview.html` incluye tres categorías con **datos ficticios**, para probar distintos tamaños y fondos.

## Fase 3 — Interior del sector

### Ruta de categoría

Al abrir una portada, el navegador carga la misma ruta del índice con un parámetro `cw_sector`. El módulo toma la categoría pedida del DOM que Foroactivo ha renderizado, oculta visualmente el tablón general y muestra:

- Cabecera ilustrada del sector, título y contador de localidades.
- Botón **VOLVER AL ÍNDICE**.
- Subforos completos con sus imágenes, descripción, enlaces a subforos secundarios, número de temas/mensajes y últimas publicaciones.
- El lateral con el operador y controles de navegación permanece disponible.

**Nota técnica:** la URL de categoría es una vista independiente y compartible dentro del mismo foro, no una nueva página HTML creada en el panel de administración. Esto evita duplicar información y garantiza que las fichas obedezcan las reglas de visibilidad y los permisos actuales de Foroactivo.

### Páginas nativas de los subforos (`/fNN...`)

- La sección `{BOARD_INDEX}` de `viewforum_body` se presenta como fichas ilustradas para los subforos secundarios.
- Se añade un botón **ABRIR SUBFORO** cuyo `href` procede del enlace nativo `U_VIEWFORUM`.
- Se mantienen los títulos, descripciones, estadísticas, últimos mensajes y enlaces secundarios.
- Los temas existentes siguen usando el template nativo `topics_list_box`, con sus herramientas de paginación, búsqueda y moderación.

## Archivos

- `js/modules/sector-portals.js` — URL de sector, portada ilustrada y vista interior; reemplaza el acordeón anterior.
- `css/sector-portals.css` — apariencia de las portadas y vista interior.
- `js/modules/subforum-interior.js` — decoración progresiva de las localidades en `/fNN...`.
- `css/subforum-interior.css` — diseño de fichas de subforos nativos.
- `js/runtime-master.js` — versión `0.23.0`, desactiva expresamente la carga de `sector-tabs.js`, `sector-tabs.css` y el antiguo CSS de centrado que les daba conflicto.
- `preview.html` y `preview-forum.html` — demostraciones con datos ficticios.
- `scripts/validate-sector-portals.js` — pruebas de rutas, filtros, enlaces reales y ausencia de acordeones.

## Verificación

1. Abrir https://morpheus-eko.github.io/Capital-Wastelands/preview.html y pulsar una de las tres portadas.
2. Comprobar que la URL de la demostración incorpora `?cw_sector=<slug>` y que muestra solo ese sector, no un panel desplegado.
3. Comprobar **VOLVER AL ÍNDICE**, la lista completa de subforos y sus enlaces al interior de los foros.
4. Abrir https://morpheus-eko.github.io/Capital-Wastelands/preview-forum.html para ver los subforos secundarios y sus temas.
5. Visitar el índice real con una sesión de Foroactivo y confirmar que los nombres, imágenes y enlaces reflejan las categorías autorizadas.

Los archivos de GitHub se publicaron sin modificar los templates existentes. Se han comprobado sintaxis, carga de módulos y rutas por pruebas automáticas. La verificación visual del foro real con sesión no se ha realizado desde el entorno de GitHub.

## Revisión v0.23c (0.23.3)

- Una sola columna de portadas anchas, sin cuadrícula de dos columnas.
- Imagen de fondo al 85 % de opacidad; degradado oscuro concentrado en el lado del texto, dejando visibles el arte y los detalles a la derecha.
- Título Fallout de 40 a 78 px en escritorio y una escala legible en móvil; lectura robusta del encabezado real de Foroactivo y respaldo con un nombre de foro real o número de sector si estuviera vacío.
- Subforos presentados **en la zona inferior como indicadores**, sin caja pesada ni texto del último tema dentro de cada etiqueta.
- «Entrar al sector» como control compacto alineado a la derecha, con marco metálico y acento al pasar el cursor. La portada completa sigue siendo un único enlace.
- La ruta propia de cada sector, los datos y controles nativos, el inventario RPG y el perfil no se modifican.
- Prueba de regresión automatizada ajustada para exigir una columna, título visible, imagen más clara, indicadores inferiores y CTA compacto.
