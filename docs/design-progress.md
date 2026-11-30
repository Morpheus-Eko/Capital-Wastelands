# Capital Wastelands — Rediseño artístico / fase 1

Fecha: 30 de noviembre de 2026

## Estado
**v0.2 preparada en GitHub, pendiente de comprobar en Foroactivo real.** Las páginas nativas siguen funcionando desde sus propias plantillas. Los cambios de esta fase son externos y se sirven desde GitHub Pages.

## Cambios incluidos
- **Transmisiones recientes:** panel de 700 px con scroll propio (760 px máximo), 16 temas como límite por carga, indicadores numerados, rótulos y borde de terminal de radio. Se integran los datos del widget nativo y, cuando sea posible, se completan con la búsqueda de temas activos sin repetir el mismo ID. No se inventan publicaciones ni datos de actividad.
- **Botonera:** botones estilo placa metálica con remaches, sombras, textura y estados de interacción. Aplicados a navegación, accesos rápidos, actualización de temas, botones de paginación y acciones del tema; se preserva el HTML y el comportamiento nativo.
- **Tarjetas de zonas:** fichas más altas, imagen amplia, bordes de peligro, esquinas de bronce, tipografías y última publicación diferenciadas.
- **Listas de temas:** fichas con jerarquía narrativa, área de tema/autor, actividad y último mensaje. Requiere la plantilla de vista de foro compatible para activarse sobre los temas reales.
- **Portal:** tarjetas de misiones más vistosas, rótulos de transmisión, composición editorial y bordes industriales.
- **Responsive:** adaptación desde escritorio hasta teléfonos y alternativa para movimiento reducido.

## Archivos
- `css/ornaments.css` — nueva capa de estilos 0.2 cargada **después** de `wasteland.css`.
- `assets/ui/plate-rivet.svg`, `assets/ui/hazard-stripe.svg`, `assets/ui/corner-bracket.svg`, `assets/ui/signal-glyph.svg`, `assets/ui/document-mark.svg`, `assets/ui/terminal-grid.svg` — arte vectorial original bajo control de este repositorio.
- `js/modules/recent-topics.js` — ampliación del módulo real de actividad.
- `js/master.js` — versión de caché `0.2.0`, carga de la capa ornamental.
- `preview.html` — muestra visual, con ocho transmisiones y dos expedientes ficticios y expresamente rotulados.

## Cómo ver el cambio
Vista previa (una vez publicado el workflow):
https://morpheus-eko.github.io/Capital-Wastelands/preview.html

**Los títulos de la vista previa son de demostración.** El script `recent-topics.js` solo se inicia en Foroactivo cuando existe `[data-cw-latest-side]`.

## Pendientes de revisión
1. Comprobar que el flujo de GitHub Pages finalice correctamente y que los SVG carguen.
2. Comprobar que el marco de los temas no desborde en páginas con descripciones largas.
3. Validar `js/legacy-runtime.js` con los templates **ModernBB** de un foro de pruebas.
4. Confirmar la configuración del widget nativo de últimos temas en Foroactivo; si solo muestra cinco, el módulo intentará completarlos con búsqueda pública.
5. Continuar con la fase 2: vista de foro/temas y sus plantillas.
6. Migrar imágenes externas a assets **solo si su autoría o licencia permite alojarlas**. El inventario antiguo de 51 URL permanece en `assets/legacy-urls.json`.

## Créditos y referencias
El proyecto toma el lenguaje técnico y visual del retrofuturismo y el Yermo Capital como ambientación. El CSS de Star Dust y demás terceros **no** fue copiado; las texturas vectoriales de esta fase son originales.

## Fase 2: viewforum (v0.3)

- Nuevo `templates/modernbb/viewforum_body.tpl` con cabecera de sector, búsqueda nativa, paginación y permisos.
- `topics_list_box` permanece nativo; el JS `js/modules/viewforum.js` agrega presentación visual de expedientes y filtro de la página actual.
- `css/viewforum.css` cubre ordenador/móvil y reutiliza los seis ornamentos SVG del repositorio.
- `preview-forum.html` permite examinar la composición con ejemplos ficticios.
- El JS maestro solo carga estos archivos en rutas `/fN...` y usa versión de caché `0.3.0`.
- **Próxima acción en Foroactivo:** guardar copia de `viewforum_body`, pegar `templates/modernbb/viewforum_body.tpl`, guardar y publicar. No tocar `topics_list_box`.
- Guía: `docs/install-viewforum.md`.

## Fase 3: viewtopic / expedientes y Pip-Boy (v0.4)

- `css/viewtopic.css`: cabeceras tipo archivo, lectura contrastada, firmas, adjuntos, controles industriales y paneles personales reversibles.
- `js/modules/viewtopic.js`: códigos de publicación, acceso a respuesta, enlaces permanentes opcionales, etiquetas accesibles y controles ocultos cuando no existen.
- `templates/modernbb/viewtopic_body.tpl`: nueva versión que recupera reporte, IP, agradecimiento, multicita, votaciones y moderación, además de los datos del personaje.
- Se respaldó la plantilla anterior en `templates/modernbb/viewtopic_body-v03-backup.tpl`.
- `assets/ui/`: cuatro nuevos símbolos originales: `pipboy-console.svg`, `archive-stamp.svg`, `radio-wave.svg` y `terminal-toggle.svg`.
- `preview-topic.html`: vista previa interactiva, con ejemplos ficticios, botón PB/IMG funcional en la demostración.
- `js/master.js`: v0.4.0 y carga específica en rutas de tema, incluidas URLs paginadas `/t123p15-`.
- Instrucciones de instalación/reversión: `docs/install-viewtopic.md`.
- **Pendiente:** validar el funcionamiento en Foroactivo de votos, moderación, multicita y SCEditor antes de considerarlo finalizado.

## Fase 4: directorio de supervivientes y perfil RPG (v0.5)

- `templates/modernbb/memberlist_body.tpl` mantiene búsqueda, ordenación, grupos, enlaces y paginación nativos de ModernBB; presenta los miembros en fichas ornamentadas.
- `templates/modernbb/profile_view_body.tpl` preserva los bloques nativos del perfil y el script AJAX original de edición, incorporando cabecera documental, SPECIAL, equipamiento, mochila y medallero.
- `css/personnel.css`, `js/modules/personnel.js`: identidad industrial, diseño responsive, filtro local por nombre/grupo/intereses y accesibilidad del modal de inventario.
- `assets/ui/personnel-badge.svg`, `equipment-slot.svg`, `personnel-divider.svg`: tres assets originales.
- `preview-members.html`, `preview-profile.html`: demostraciones independientes con datos ficticios.
- El maestro v0.5 carga recursos solo en `/memberlist` o `/uN...` y `/profile?mode=viewprofile`.
- **Instalación manual pendiente:** actualizar las plantillas nativas `memberlist_body` y `profile_view_body` tras respaldarlas.
- Guía completa: `docs/install-personnel.md`. No se alteró Aeternalis.

## Fase 5: correspondencia privada y editor de redacción (v0.6)

- `templates/modernbb/privmsgs_body.tpl`: bandeja rediseñada con carpetas, selección, filtros temporales y acciones de Foroactivo.
- `templates/modernbb/privmsgs_read_body.tpl`: lectura como carta de archivo, avatar, contactos, acciones permitidas y contenido nativo.
- `css/dispatch.css` y `js/modules/dispatch.js`: diseño industrial, filtro local de mensajes y ornamentación progresiva de editor de publicaciones sin reemplazar su formulario.
- `assets/ui/mail-terminal.svg`, `dispatch-stamp.svg`, `typewriter-bar.svg`: nuevos SVG originales.
- Vistas previas ficticias `preview-dispatch.html`, `preview-letter.html` y `preview-compose.html`.
- `js/master.js` v0.6 carga estos módulos en `/privmsg` y `/post`.
- **No es necesario sustituir `posting_body` ni `posting_poll_body`.**
- Instalación y pruebas: `docs/install-dispatch.md`.
- Pendiente validar en foro real carpetas, borrado, cotas de permisos, editor SCEditor, adjuntos y encuestas.

## Fase 6: terminal de navegación (v0.7)

- Regla de trabajo documentada en `docs/github-first.md`: **GitHub por defecto y templates solo por necesidad técnica justificada**.
- `js/modules/navigation-terminal.js`: panel modal accesible para navegación global, búsqueda de enlaces reales disponibles, marcadores y visitas recientes. No sustituye funciones nativas.
- `css/navigation-terminal.css`: interfaz de terminal RobCo, paneles industriales y diseño móvil.
- `assets/ui/terminal-console.svg`, `compass-dial.svg`: ilustraciones vectoriales originales.
- `preview-terminal.html`: demostración funcional con destinos de ejemplo claramente señalados.
- `js/master.js`: v0.7.0 y carga del nuevo módulo global en todo el foro.
- `scripts/validate-navigation.js` y `.github/workflows/navigation-checks.yml`: verificación automática de sintaxis, recursos, enlaces y conexión del maestro, sin paquetes externos.
- **No requiere nuevas plantillas en Foroactivo.** Estado: código y recursos verificados en GitHub; comportamiento de producción pendiente de revisar en el foro instalado.

## Fase 7: integración del Terminal del Asentamiento (v0.8)

- Por solicitud del usuario, `Accesos al Yermo` y `Nuevos temas` (anteriormente `Transmisiones recientes`) se reubican dentro de `Terminal del Asentamiento` en el índice.
- Se suprime la columna izquierda y el terminal se ensancha, aprovechando todo ese espacio. La columna derecha de Administración/Operador se conserva.
- `js/modules/settlement-hub.js` mueve los nodos existentes, sin clonar ni inventar temas o enlaces. Los controles de desplazamiento y actualización se conservan.
- `css/settlement-hub.css` realiza el nuevo layout, separa acceso/actividad dentro de un panel integrado y ofrece disposición adaptable.
- `preview.html` carga los mismos archivos nuevos para enseñar el resultado con contenido ficticio.
- `js/master.js` v0.8.0 distribuye todo desde GitHub.
- **No se modifican templates de Foroactivo ni el módulo de navegación global v0.7**.
- Guía `docs/install-settlement-hub.md`.

## Ajuste de usabilidad v0.9 — Tablón, terminal y hotkeys

- `Nuevos temas` pasa a una sola columna de registros anchos con iconos/miniaturas originales y cuatro entradas visibles; avanza por registros ~cada 5,1 s, con pausa por interacción y preferencia de movimiento reducido.
- Se restauró la visibilidad de Manual de campo, Avisos, Frecuencias y Radio por encima de las comunicaciones.
- La botonera superior desplegable tiene hasta cinco accesos por fila en escritorio y permanece disponible en todas las páginas. Atajos Ctrl+Shift+1–9.
- El terminal grande se hizo más alto y compacto para mostrar al menos cinco enlaces completos en ventanas de escritorio habituales, con scroll en móviles pequeños.
- Solo GitHub: `css/settlement-hub.css`, `js/modules/settlement-hub.js`, `js/modules/activity-feed.js`, `css/global-hotkeys.css`, `js/modules/global-hotkeys.js`, `css/navigation-terminal.css` y `js/master.js` v0.9.0.
- Vistas previas `preview.html` y `preview-terminal.html`; guía `docs/terminal-updates-v09.md`.
- Pendiente validar visualmente en el foro real tras despliegue de GitHub Pages.

## Corrección v0.10 — Frescura de temas, cuatro accesos y comprobación de despliegue

- `recent-topics.js`: deja de depender principalmente de `search_id=active_topics`; consulta `/latest` cuando está disponible en la versión de Foroactivo, RSS `/feed` y búsqueda de temas activos con caché deshabilitada, y mantiene el widget como respaldo. Preserva permisos y enlaces reales.
- El botón **Actualizar** vuelve a consultar las fuentes; mientras la página está visible se comprueba la actividad periódicamente (120 s).
- `settlement-hub.css`: panel de Accesos al Yermo compacto, 4 tarjetas visibles por ventana, con scroll para las demás. En pantallas muy estrechas se pasa a una columna.
- `js/master.js` v0.10 usa `window.CW_VERSION` y, al abrir el foro con `?cw_debug=1`, muestra una pequeña etiqueta de versión. Módulos opcionales pueden fallar sin bloquear el resto.
- GitHub Actions Pages tuvo ejecuciones correctas verificadas por API; no se pudo inspeccionar el HTML efectivo del foro real mediante la herramienta pública. Requiere comprobar que el navegador esté cargando v0.10 y que la página de actividad sea accesible con los permisos del usuario.

## Corrección v0.11 — Navegación persistente sin ventana y temas creados recientemente

- El usuario rechazó la ventana adicional de hotkeys. Se conserva **la botonera horizontal original** creada por el runtime, en su posición natural dentro de la cabecera. Cuando la página se desplaza más allá de ella, `sticky-navigation.js` la fija en el borde superior con una transición breve. Cuando se vuelve arriba, regresa al sitio original. Los nueve enlaces y sus destinos se conservan, así como Ctrl+Shift+1–9.
- `js/master.js` carga `css/sticky-navigation.css` y `js/modules/sticky-navigation.js` en vez de los módulos `global-hotkeys` anteriores. Sin cambios de templates.
- `recent-topics.js` corrigió la ruta de Foroactivo: `/search?search_id=activetopics` sin guion bajo, documentada por usuarios de la plataforma. Añade enlaces de última publicación del índice como respaldo fiable y ordena por identificador de tema descendente para representar nuevos temas, no últimos comentarios.
- El código no inventa datos; utiliza fuentes públicas o accesibles a la sesión activa. **No se pudo inspeccionar el foro objetivo directamente con las herramientas de consulta**, por lo que es necesario confirmar que el nuevo tema de prueba esté efectivamente disponible en una fuente para la sesión del usuario.
- La vista previa del índice y del terminal carga la nueva barra sticky. Versiones de referencia v0.11.

## v0.17 — Cabina de navegación en el lateral derecho

- Accesos rápidos deja de ser una isla separada: su misma lista se integra como la primera pieza de una cabina bajo el perfil de Operador.
- El botón Terminal existente se traslada bajo Accesos, seguido de la tarjeta ilustrada de Galaxy News Radio y los botones de página UP/DN (más enlace administrativo si existe).
- El conjunto ocupa el hueco derecho, con ancho compacto, scroll interno de accesos y `position:sticky` en escritorio; el margen superior se calcula según la barra horizontal pegajosa del foro.
- Se conserva la ventana superpuesta original del Terminal como modal por encima de todos los controles. Se conserva el enlace original de la radio; no se agrega reproducción.
- En móvil queda en el flujo de la página y no tapa el contenido. Fuera del índice Terminal/GNR/UP/DN siguen con su posición anterior.
- Archivo `css/sidebar-control-hub.css` y módulo `js/modules/sidebar-control-hub.js`, cargados condicionalmente desde `js/runtime-master.js` v0.17. Vista previa `preview.html`, guía `docs/sidebar-control-hub-v017.md`.
- No se editaron templates de Foroactivo; los nodos originales conservan sus listeners.

## v0.18 — Auditoría y conexión con la hoja RPG nativa

- Se inspeccionaron los respaldos `legacy`, la lógica `initInventoryProfile`, `parseRecords`, el perfil ModernBB y el directorio. El formato de registro es nombre | cantidad | usos | imagen | descripción.
- No se encontró un motor propio de persistencia o transacciones en la rama actual, aunque puede haber scripts/configuración fuera de GitHub en Foroactivo.
- Se implementó un lector read-only de las hojas de personaje RPG en `js/modules/rpg-inventory-reader.js`, CSS separado, preview `preview-rpg.html` y prueba independiente; lo carga `js/runtime-master.js` v0.18 en rutas RPG.
- Sin cambios a plantillas nativas, editores, permisos, hojas de personajes ni inventarios almacenados. Auditoría y comprobaciones pendientes: `docs/inventory-rpg-audit-v018.md`.

## v0.20 — Inventario RPG interactivo

- Sustituida la antigua lista de tarjetas por el panel de superviviente con **7 slots alrededor de la ilustración**: Cabeza, Pecho, Brazos, Piernas, Arma, Off Hand y Mochila.
- Columna izquierda con retrato, S.P.E.C.I.A.L. y botón Relicario; derecha con HP, DEF, transporte y ventana propia de vehículo/montura.
- Clic de slot abre ventana de objetos compatibles según tags; mochila abre catálogo general con búsqueda, selección e inspección; relicario abre medallero.
- Soporta tags entre corchetes o sexta columna, equivalentes castellano/inglés y campos RPG separados; conserva datos nativos.
- Nuevo diseño responsive y dos assets SVG originales. Carga en perfiles públicos y hojas RPG desde `runtime-master.js` v0.20.
- `preview-rpg.html` y `preview-profile.html` muestran interacciones con datos explícitamente ficticios.
- Las operaciones de escritura/equipado persistente no se implementan sin confirmar permisos/editor del foro real.
- Documentación en `docs/rpg-interactive-v020.md`; pruebas en `scripts/validate-rpg-inventory.js`.

## v0.21 — Edición de perfil (Informaciones, Preferencias, Avatar, etc.)

- Se corrigió el vacío de estilos que afectaba a `/profile?mode=editprofile` y sus pestañas. Se detecta expresamente `IS_PROFILE_EDIT` para cargar el diseño de formulario de forma aislada.
- Nuevo encabezado RobCo **Terminal de Identidad**; fondo con cuadrículas, marcos metálicos, encabezados con contraste, tabs nativos y filas organizadas con labels y controles más compactos.
- Se conservan todos los formularios, inputs, permisos, validaciones, botones y rutas originales de Foroactivo. No hay envío, lectura de datos a red ni interceptación de guardados.
- Adaptación responsive para dispositivos pequeños. Vistas previas: `preview-profile-editor.html` con valores ficticios y sin guardado.
- Archivos: `js/modules/profile-editor.js`, `css/profile-editor.css`, `scripts/validate-profile-editor.js`, `docs/profile-editor-v021.md`. Sin cambios en templates.

## v0.22 — Sectorización desplegable y reducción de recuadros

- Categorías cerradas por defecto, con título y hasta tres enlaces de vista previa; recuadro alrededor de 50 % más bajo que antes, ajustando tipografía, márgenes, iconos y controles sin escalar la interacción.
- Apertura del sector para consultar la lista completa de foros. Los subforos reales aparecen inmediatamente como botones con relieve; botón independiente ACTIVIDAD muestra estadísticas y último post.
- Compatibilidad con enlaces y contenido nativo de Foroactivo; solo se aplica en índice y desde GitHub. Añadido `sector-tabs.js`, `sector-tabs.css`, `scripts/validate-sector-tabs.js` y `docs/sector-tabs-v022.md`; vista previa en `preview.html`.

## v0.23 — Portadas por sector y páginas interiores (sin acordeón)

- Índice con portadas artísticas que son enlaces completos, imagen semitransparente, título de sector, hasta 4 subforos visibles como vista previa y último tema cuando Foroactivo lo expone.
- Cada portada abre una ruta compartible del mismo foro con `?cw_sector=<slug>` y muestra exclusivamente los subforos completos de la categoría; incluye **Volver al índice** y conserva el panel de Operador.
- Interiores `/fNN...`: fichas ilustradas de subforos nativos, botón **Abrir subforo**, información de temas, mensajes y última actividad. Los temas, paginación y moderación conservan sus templates nativos.
- Código JS/CSS nuevo: `sector-portals`, `subforum-interior`. Cargador `runtime-master.js` v0.23 ya no carga `sector-tabs` ni `forum-centering`.
- Vistas de demostración `preview.html` y `preview-forum.html`, con datos claramente ficticios; pruebas `scripts/validate-sector-portals.js` y guía `docs/sector-portals-v023.md`.
- No se modificó ninguna plantilla de Foroactivo.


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
