# Capital Wastelands

Skin original y modular para un foro narrativo de **Fallout**, situado antes de los acontecimientos de *Fallout 3* y *Fallout: New Vegas*. Implementación para **Foroactivo ModernBB**.

## Política de trabajo — GitHub primero

**Regla general:** los módulos, CSS, JavaScript, assets y vistas previas se desarrollan y mantienen en GitHub. Solo se modifica un template de Foroactivo cuando acceder a variables o estructuras nativas lo vuelve imprescindible. Consulta [la política de desarrollo](docs/github-first.md).

## Terminal de navegación v0.7 (sin templates)

- [Vista previa interactiva](https://morpheus-eko.github.io/Capital-Wastelands/preview-terminal.html)
- [Módulo de navegación](js/modules/navigation-terminal.js) y [estilos](css/navigation-terminal.css)
- [Guía de uso, privacidad y pruebas](docs/navigation-terminal.md)
- [Validación sin dependencias](scripts/validate-navigation.js), ejecutada por GitHub Actions cuando cambia este módulo

Abre la terminal desde el botón flotante **TERMINAL** o con **Ctrl+K** (fuera de un editor). Permite localizar zonas reales desde enlaces disponibles, consultar recientes y guardar favoritos en el navegador. Sin solicitudes adicionales al servidor y sin transmitir el historial a GitHub.

## Estado
**v0.25 — Portadas editoriales RobCo inspiradas en Ana Codes: títulos limpios, imágenes de sector diferenciadas y barra inferior elegante de subforos y acceso.**

## Filosofía visual
Retrofuturismo de preguerra + ruinas industriales del Yermo Capital: metal oxidado, papel oficial envejecido, pantallas RobCo, señales de radio, tipografía legible y acentos verdes/ámbar. No convertir cada sección en una pantalla verde; alternar materiales e intensidades.

## Arquitectura
- `js/master.js`: único punto de entrada de Foroactivo.
- `js/modules/`: comportamiento aislado por pantalla o función.
- `css/`: estilos globales y secciones, fuera del JS.
- `assets/legacy-urls.json`: inventario **íntegro de las URL de imágenes detectadas** en los tres archivos antiguos; no equivale a alojar esos archivos de imagen.
- `legacy/`: copias textuales de los tres archivos recibidos (CSS, JS y plantilla `index_body`).
- `templates/`: instrucciones para adaptar las plantillas nativas de ModernBB.

## Instalación futura
1. Se incluye `.github/workflows/pages.yml`, que intenta habilitar y publicar GitHub Pages al hacer push en `main`. Si el flujo necesita configuración manual, ve a **Settings → Pages → Build and deployment → Source: GitHub Actions**, y vuelve a ejecutar el flujo.
2. En Foroactivo, instalar los templates nativos que correspondan a la estructura diseñada.
3. En **Módulos > HTML y JavaScript > Gestión de códigos JavaScript**, activar **en todas las páginas**:
   ```js
   (function () {
     if (document.querySelector('script[data-cw-master]')) return;
     var s = document.createElement('script');
     s.src = 'https://morpheus-eko.github.io/Capital-Wastelands/js/master.js';
     s.async = true;
     s.dataset.cwMaster = 'true';
     s.onerror = function () { console.error('[Capital Wastelands] No se pudo cargar master.js'); };
     document.head.appendChild(s);
   })();
   ```
4. Verificar los permisos, rutas y los módulos reales de Foroactivo antes de publicar. **No instalar el cargador mientras no estén preparados los templates**.
5. Vista previa estática (cuando Pages esté activo): `https://morpheus-eko.github.io/Capital-Wastelands/preview.html`. Los datos de ejemplo no son actividad real.
6. Retirar el JavaScript maestro anterior de Foroactivo antes de activar este, evitando la ejecución duplicada.

### Estructura implementada
- `css/legacy-foundation.css`: CSS heredado para conservar funciones y módulos.
- `css/wasteland.css`: rediseño original con jerarquía visual, paneles, categorías, navegación, perfiles y comportamiento adaptable.
- `css/ornaments.css`: detalles artísticos de la fase 1: placas metálicas, botones industriales, tarjetas de zonas/temas y panel de transmisiones ampliado.
- `css/viewforum.css`: diseño de la vista territorial de foro y los expedientes de temas (fase 2).
- `js/modules/viewforum.js`: mejora de las filas nativas y filtro local por título/autor sin alterar moderación ni paginación.
- `templates/modernbb/viewforum_body.tpl`: nueva plantilla nativa de foros, separada de `topics_list_box` (este último permanece intacto).
- `assets/ui/`: 6 SVG originales para botones y adornos (alojados en GitHub).
- `docs/design-progress.md`: seguimiento del rediseño y comprobaciones pendientes.
- `docs/install-viewforum.md`: instrucciones para instalar solo la plantilla nueva y revertirla si es necesario.
- `preview-forum.html`: vista previa de la fase 2 con datos de muestra.
- `css/viewtopic.css` y `js/modules/viewtopic.js`: fase 3 con lectura de expedientes y fichas Pip-Boy reversibles.
- `templates/modernbb/viewtopic_body-v03-backup.tpl`: copia del template anterior a v0.4.
- `preview-topic.html`: demostración de expedientes, fichas y botones reversibles con datos ficticios.
- `docs/install-viewtopic.md`: instrucciones para instalar y revertir fase 3.
- `templates/modernbb/memberlist_body.tpl` y `profile_view_body.tpl`: directorio de supervivientes y perfil RPG completo de ModernBB (fase 4).
- `css/personnel.css` y `js/modules/personnel.js`: presentación y búsqueda local de fichas, mejoras del inventario.
- `preview-members.html` y `preview-profile.html`: vistas previas de personal con datos ficticios.
- `docs/install-personnel.md`: instalación de las plantillas de directorio y perfil y formato de campos RPG.
- `templates/modernbb/privmsgs_body.tpl` y `privmsgs_read_body.tpl`: nueva bandeja y lector de mensajes privados.
- `css/dispatch.css` y `js/modules/dispatch.js`: estilo postal industrial, filtro local de bandeja y adornos del editor nativo.
- `preview-dispatch.html`, `preview-letter.html`, `preview-compose.html`: tres vistas previas ficticias de correspondencia y redacción.
- `docs/install-dispatch.md`: guía de instalación de mensajes privados y pruebas del editor.
- `css/settlement-hub.css` y `js/modules/settlement-hub.js`: integración de Accesos al Yermo y Nuevos temas dentro del Terminal del Asentamiento. Amplía el índice hacia la izquierda, sin modificar plantillas.
- `docs/install-settlement-hub.md`: explicación de la reorganización v0.8 y comprobaciones.
- `js/legacy-runtime.js`: lógica antigua migrada, sin dominio de pruebas fijado, con el listado antiguo de temas deshabilitado en favor del nuevo módulo.
- `js/modules/recent-topics.js`: recientes desde widget nativo de Foroactivo o desde búsqueda pública de temas activos. Si no hay datos, muestra un enlace de consulta sin inventar publicaciones.
- `js/modules/enhancements.js`: navegación, rótulos, accesibilidad y capas narrativas.
- `templates/modernbb/`: propuestas para `index_body`, `index_box` y `viewtopic_body` que requieren instalación y validación manual dentro de Foroactivo.

### Antes de activar en el foro
El sitio de pruebas mencionado en el código antiguo no se ha podido inspeccionar desde aquí. Ni la integración de plantillas, ni el comportamiento de los widgets, ni el despliegue de GitHub Pages están confirmados en producción. Primero probar en un foro de pruebas y conservar un respaldo desde el panel de Foroactivo.


## Módulos previstos
Portada/tablón; categorías; últimos temas (widget nativo y fallbacks); navegación; vista de tema; perfiles y ficha RPG; miembros; mensajería; búsquedas; editor; estadísticas; facciones; panel de anuncios; créditos.

## Notas técnicas
- Los marcadores `{BOARD_INDEX}`, `{postrow.displayed.MESSAGE}` y los bloques `<!-- BEGIN ... -->` son procesados por Foroactivo; GitHub **no** los interpreta. Las plantillas deberán instalarse dentro de Foroactivo.
- Los enlaces de imágenes antiguas dependen de Pinterest y Postimg y pueden dejar de funcionar; el manifiesto conserva su referencia para auditoría y sustitución. No se han redistribuido imágenes de terceros en este repositorio.
- La función antigua de últimos temas reconstruía una lista desde el índice y `/search?search_id=newposts`, que puede limitarse al usuario conectado. El nuevo módulo priorizará el widget de Foroactivo cuando exista, con estados de error claros.
- No se han importado ni modificado archivos de Aeternalis.

- `js/modules/activity-feed.js`: lista vertical Pip-Boy con ilustraciones originales, desplazamiento automático y botón Pausar.
- `js/modules/global-hotkeys.js` y `css/global-hotkeys.css`: hotkeys desplegables desde la parte superior en todo el foro.
- `docs/terminal-updates-v09.md`: explicación del rediseño v0.9, pruebas y reversión.

- `js/modules/recent-topics.js` v0.10: consulta real de `/latest`, RSS y temas activos; refresco sin caché, automático cada 120 segundos mientras esté visible y manual con **Actualizar**.
- `css/settlement-hub.css` v0.10: cuatro accesos visibles (2×2) con scroll interno; en móvil cuatro tarjetas apiladas.
- `js/master.js` v0.10: módulos opcionales toleran fallos temporales; `?cw_debug=1` muestra la versión del cargador en pantalla.

## Corrección v0.11
- `js/modules/sticky-navigation.js` y `css/sticky-navigation.css`: convierte la barra horizontal original de nueve enlaces en navegación fija solo después de pasar su posición inicial. Sin clonar la barra ni modificar templates.
- `js/master.js`: deja de cargar `global-hotkeys` y carga `sticky-navigation`. Los archivos antiguos quedan en el repositorio como histórico, sin ejecución.
- `js/modules/recent-topics.js`: reemplaza `active_topics` (incorrecto) por `activetopics`, añade las últimas publicaciones visibles en el índice y ordena por ID de tema descendente para representar temas recién creados. Refresca sin caché.
- Para diagnosticar la versión en el foro: `?cw_debug=1`. Se requiere verificar en la sesión real que el tema de prueba sea visible según permisos.

## Actualización automática y caché (v0.13)

**El único script instalado en Foroactivo permanece igual:** `https://morpheus-eko.github.io/Capital-Wastelands/js/master.js`. No hay que sustituir templates ni agregar cargadores.

- `js/master.js`: bootstrap pequeño y estable. Consulta `js/build-info.js?cw_refresh=<timestamp>` mediante una etiqueta `script` para evitar depender de CORS.
- `.github/workflows/pages.yml`: genera `js/build-info.js` en cada despliegue exitoso con el SHA exacto del commit publicado.
- `js/runtime-master.js`: programa principal. Se carga con `?v=<SHA>` y carga **cada módulo JavaScript y hoja CSS con ese mismo SHA**, de modo que una nueva publicación no reutiliza los archivos viejos.
- `?cw_debug=1` en el índice muestra `Capital Wastelands v0.13.0 · build <SHA>`, permitiendo distinguir una versión actual de una copia anterior. El interruptor `?cw_off=1` sigue desactivando todo el cargador.

**Importante:** la primera migración puede verse retrasada porque el navegador o la CDN todavía conserven el `master.js` antiguo sin parámetro de versión. Una vez recibida esta nueva versión del bootstrap, las siguientes publicaciones utilizarán automáticamente la versión exacta de los archivos y no requerirán cambios en Foroactivo. Un refresco forzado del navegador permite comprobar la caché local, pero no confirma por sí solo el estado de la CDN.


## Cabina lateral fija en el índice (v0.17)

El mismo botón Terminal, la tarjeta GNR Radio, la botonera UP/DN y la lista de Accesos rápidos se colocan juntos **debajo de Operador**, en el espacio derecho del índice. El conjunto acompaña el scroll con `position:sticky`, sin ocultar la barra de navegación superior. En otras páginas la terminal y UP/DN siguen flotantes como antes.

- `js/modules/sidebar-control-hub.js`: mueve controles originales con sus eventos.
- `css/sidebar-control-hub.css`: panel compacto adaptable y seguimiento de scroll.
- `docs/sidebar-control-hub-v017.md`: estructura, comportamiento y pruebas.


## Inventario RPG recuperado (v0.18)

El respaldo del sistema original permite mostrar equipo, mochila, cantidades, usos, imágenes, S.P.E.C.I.A.L. y medallas desde los campos del perfil de Foroactivo. Se añadió un **lector complementario de solo lectura** para las rutas de hoja RPG nativa `/u<ID>rpgsheet`, sin tocar los formularios ni inventar contenidos.

- `js/modules/rpg-inventory-reader.js` — lector del formato original de objetos `Nombre|Cantidad|Usos|Imagen|Descripción`.
- `css/rpg-inventory-reader.css` — ficha visual Pip-Boy adaptable.
- `preview-rpg.html` — demostración con datos ficticios.
- `docs/inventory-rpg-audit-v018.md` — auditoría de lo encontrado, límites y pruebas pendientes en el foro real.
- `scripts/validate-rpg-inventory.js` — pruebas automáticas de compatibilidad y lectura segura.

El **estado de los inventarios reales y los permisos de edición no se ha podido verificar en el foro** desde esta conexión; la actualización no escribe en esos datos. GitHub gestiona la interfaz; la hoja RPG nativa continúa siendo la fuente de verdad.

## Inventario RPG interactivo v0.20

Se ha sustituido la presentación antigua de equipamiento por un **paper-doll RPG** con siete ranuras clicables alrededor de un superviviente, retrato y S.P.E.C.I.A.L. a la izquierda, HP/DEF y transporte a la derecha, ventanas de inventario/medallero/transporte y filtros `[head]`, `[chest]`, `[arms]`, `[legs]`, `[weapon]`, `[offhand]`. Conserva los datos RPG nativos y no inventa objetos.

- [Probar la interfaz interactiva](https://morpheus-eko.github.io/Capital-Wastelands/preview-rpg.html)
- [Probarla dentro del perfil](https://morpheus-eko.github.io/Capital-Wastelands/preview-profile.html)
- [Documentación y tags](docs/rpg-interactive-v020.md)

**Alcance:** lectura y exploración interactivas. Equipar o guardar cambios aún requiere validar el editor/los permisos reales de Foroactivo. Sin modificación de templates.

## Editor de perfil RobCo v0.21

Las páginas privadas de edición (`/profile?mode=editprofile`) ahora tienen cabecera RobCo, fondo técnico de retícula, pestañas y títulos enmarcados, filas de formulario compactas y controles más legibles, conservando todos los campos, permisos y guardados nativos.

- [Vista previa del editor (datos ficticios)](https://morpheus-eko.github.io/Capital-Wastelands/preview-profile-editor.html)
- [Guía de implementación](docs/profile-editor-v021.md)
- `css/profile-editor.css`, `js/modules/profile-editor.js` y `scripts/validate-profile-editor.js`.

No afecta el perfil público ni el inventario RPG interactivo v0.20. Sin editar templates de Foroactivo.

## Sectores compactos y subforos en pestañas (v0.22)

Las grandes fichas repetidas del índice se sustituyeron por **sectores plegables**. Cada categoría cerrada muestra título, contador y hasta tres accesos reales. Al abrirla aparecen las localidades y sus subforos como botones compactos; la actividad detallada sigue disponible con un botón secundario. Se ha reducido aproximadamente un 50 % el alto del recuadro cerrado, sin reducir el ancho útil ni romper la interacción.

- [Vista previa interactiva](https://morpheus-eko.github.io/Capital-Wastelands/preview.html)
- [Guía y comprobaciones](docs/sector-tabs-v022.md)
- `js/modules/sector-tabs.js` y `css/sector-tabs.css` (solo índice).

No cambian los enlaces reales, el inventario RPG, el perfil ni las plantillas nativas de Foroactivo.

## Portadas de sectores (v0.23)

El índice usa **portadas clicables completas** en lugar de acordeones: imagen semitransparente, título, una pequeña muestra de subforos y un botón **Entrar al sector**. Cada portada abre una vista compartible en el mismo foro (`?cw_sector=<slug>`), con la totalidad de subforos, enlaces y actividad de la categoría seleccionada. Las páginas normales de subforos `/fNN...` también muestran sus subforos secundarios como fichas ilustradas.

- [Vista previa de portadas y páginas de sector](https://morpheus-eko.github.io/Capital-Wastelands/preview.html)
- [Vista previa del interior de subforo](https://morpheus-eko.github.io/Capital-Wastelands/preview-forum.html)
- [Arquitectura y comprobaciones](docs/sector-portals-v023.md)
- `js/modules/sector-portals.js`, `css/sector-portals.css`, `js/modules/subforum-interior.js`, `css/subforum-interior.css`, `scripts/validate-sector-portals.js`.

Las páginas se alimentan de los foros y enlaces reales que entrega Foroactivo; **no se editan sus templates**, no se crean categorías ficticias y el inventario RPG permanece sin cambios. Los antiguos `sector-tabs.js` y `sector-tabs.css` han dejado de cargarse.

### Ajuste cinematográfico v0.23c

Las portadas del índice ocupan **una sola columna de rectángulos anchos**, conservando una altura cercana a 310 px en escritorio. El arte de fondo gana contraste y visibilidad, el nombre del sector se muestra con tipografía grande, los subforos aparecen como pequeñas etiquetas en la parte inferior y la acción **Entrar al sector** ocupa solo el espacio necesario. La vista interior y los enlaces reales de Foroactivo no cambian. Se incorporó un título de respaldo para categorías cuyo encabezado nativo venga vacío.


## v0.24 — Subforos en fichas editoriales Fallout

Referencias visuales: **Stardust, de Ana Codes**, y **BoxCity Reload, de Emme’s Codes**. Se adoptó la composición de imagen, título, resumen, enlaces secundarios, contadores y última publicación, creando CSS y JavaScript propios para la identidad RobCo de Capital Wastelands.

- En la página de sector (?cw_sector=...), cada subforo aparece como una ficha horizontal ancha en una sola columna, con fotografía/arte o imagen de estado, nombre, descripción, accesos y panel de actividad.
- En escritorio se alternan izquierda y derecha del arte y de las estadísticas; en tablet y móvil la composición se reorganiza en filas legibles.
- En las páginas nativas /fNN..., cuando existen subforos, se usa el mismo diseño. La lista real de temas, acciones, permisos y paginación no se modifica.
- Cuando la descripción incluye una imagen, se reutiliza un clon decorativo sin retirar el original; los iconos de estado pequeños no se amplían como fotografías.
- Se conservaron enlaces originales, cifras reales, avatares y fecha/último tema de Foroactivo. La acción Explorar subforo apunta al mismo destino que el título.

Vistas previas con datos ficticios:
- https://morpheus-eko.github.io/Capital-Wastelands/preview.html?cw_sector=el-yermo-capital
- https://morpheus-eko.github.io/Capital-Wastelands/preview-forum.html

Implementación: js/modules/subforum-interior.js; css/subforum-interior.css; js/runtime-master.js v0.24; scripts/validate-sector-portals.js. Sin modificación de templates. No se copia código de terceros.


## v0.25 — Portadas de categorías con composición editorial

Se renovaron **las portadas del índice**, no los subforos interiores. Referencia compositiva: Stardust de Ana Codes, manteniendo código original y estética Fallout/RobCo.

- Los nombres de las categorías se limpian de encabezados literales escapados, por ejemplo <H2>ZONA ADMIN</H2> se visualiza como ZONA ADMIN. El texto se trata como texto, nunca se interpreta como HTML.
- Las portadas permanecen en una sola columna y conservan una altura similar a la aprobada, con un título Fallout legible sin cubrir toda la ilustración.
- Composición en tres áreas: barra de identificación, gran título sobre imagen, y una banda inferior ordenada con los nombres de subforos y el control Entrar al sector.
- Los nombres de subforos dejan de ser rectángulos pesados y aparecen como un directorio de indicadores con ornamentación fina. La portada completa sigue siendo un enlace, sin desplegables.
- Se añadieron cuatro ilustraciones SVG originales (sector-admin.svg, sector-community.svg, sector-wasteland.svg, sector-vault.svg) que sirven como fondos temáticos si el foro no aporta una ilustración escénica.
- Si hay imágenes escénicas en la descripción de un foro o una propiedad --cw-forum-image, se priorizan. No se amplían los iconos de estado pequeños para evitar pixelación.
- La selección del tema se basa primero en el título de la categoría; Comunidad mantiene su estética propia aunque contenga Avisos Administrativos.
- Se mantienen los accesos antiguos a rutas que pudieran tener nombres con H2 sin limpiar, el perfil, el inventario y las páginas interiores del foro.
- Se actualizaron las pruebas automáticas y la vista previa contiene Zona Admin y Comunidad con los mismos encabezados HTML literales de la captura.

Vista previa: https://morpheus-eko.github.io/Capital-Wastelands/preview.html
Archivos: js/modules/sector-portals.js; css/sector-portals.css; js/runtime-master.js v0.25.0; assets/ui/sector-*.svg; scripts/validate-sector-portals.js.
