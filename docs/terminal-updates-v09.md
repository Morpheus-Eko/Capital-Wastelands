# Capital Wastelands — Ajustes v0.9 del tablón y las hotkeys

**Despliegue desde GitHub, sin modificar los templates ni añadir scripts en Foroactivo.**

## Nuevos temas / Actividad reciente
- Permanece dentro del **Terminal del Asentamiento**.
- La lista utiliza **una sola columna**, con registros horizontales anchos y clicables en todo su contorno.
- Cada registro de tema real recibe una miniatura SVG original del repositorio: `topic-radio.svg`, `topic-caravan.svg`, `topic-wasteland.svg` o `topic-dossier.svg`. La imagen se selecciona por palabras del título; **no implica categoría real ni introduce una publicación ficticia**.
- La ventana muestra alrededor de **cuatro registros** simultáneamente (346 px). Se conservan todos los resultados obtenidos, hasta 16, con scroll interno.
- `js/modules/activity-feed.js` avanza al siguiente registro cada ~5,1 s si hay más de cuatro. Al llegar al final vuelve al principio.
- El avance se detiene mientras el cursor o el foco están dentro, al desplazarla manualmente por un período, o cuando la pestaña no está visible; hay control **Pausar/Reanudar**.
- Si el dispositivo solicita reducción de movimiento, no se activa el desplazamiento automático.
- La actualización de datos reales desde `recent-topics.js` se mantiene intacta: el nuevo módulo observa las filas y aplica los ornamentos a cada recarga.

## Paneles restaurados
- `settlement-hub.js` pasa a insertar el panel de accesos y temas **después** de los demás módulos del Terminal del Asentamiento.
- Deja visibles antes los módulos anteriores, como **Manual de campo**, **Avisos**, **Frecuencias externas** y **Galaxy News Radio**, sin reemplazar sus enlaces.
- Si quedaran módulos adicionales en la antigua columna izquierda, los reintegra dentro del terminal en vez de ocultarlos.

## Botonera superior global
- `js/modules/global-hotkeys.js` + `css/global-hotkeys.css` crean una pestaña fija **ATAJOS DEL YERMO** en la parte superior, accesible desde todas las páginas.
- Abre una ventana desplegable con **cinco accesos anchos por fila en escritorio**, enlaces seguros a índice, tablón, zonas, actividad, supervivientes, miembros, mensajería y búsqueda, más el terminal completo.
- Conserva enlaces nativos adicionales del encabezado cuando existen.
- Acceso de teclado opcional mediante **Ctrl+Shift+1–9** para las primeras nueve entradas. **Esc** cierra el desplegable.
- El lanzador original del terminal completo y su atajo **Ctrl+K** permanecen operativos.

## Terminal grande más legible
- `css/navigation-terminal.css` da al diálogo más altura útil y reduce los espacios verticales del encabezado.
- El área de resultados sigue en una sola columna y permite leer **cinco o más accesos completos en una pantalla de escritorio corriente** sin desplazarlos.
- En pantallas de menor altura, los resultados conservan desplazamiento propio para evitar recortes.

## Instalación
El maestro `js/master.js` se actualizó a **v0.9.0** y carga todos los módulos. **No hacer cambios en Foroactivo**.

Vista previa del tablón: https://morpheus-eko.github.io/Capital-Wastelands/preview.html

Vista previa del terminal completo: https://morpheus-eko.github.io/Capital-Wastelands/preview-terminal.html

## Archivos
- `js/modules/activity-feed.js` y `css/settlement-hub.css`
- `js/modules/global-hotkeys.js` y `css/global-hotkeys.css`
- `css/navigation-terminal.css`
- `js/modules/settlement-hub.js`
- `js/master.js`
- `assets/ui/topic-radio.svg`, `topic-caravan.svg`, `topic-wasteland.svg`, `topic-dossier.svg`
- `preview.html`, `preview-terminal.html`

## Pruebas en el foro real
1. Abrir el índice y comprobar que Manual, Avisos, Radio y Accesos conservan sus enlaces.
2. Confirmar que Nuevos temas muestra unas 4 filas, en una sola columna, y avanza sin arrastrar el resto de la página.
3. Probar Pausar, Reanudar, scroll manual y Actualizar.
4. Verificar la bandeja de hotkeys superior tanto en el índice como dentro de un tema y en el perfil.
5. Abrir el terminal completo y comprobar que pueden verse al menos cinco enlaces completos a resolución habitual.
6. Repetir en móvil y con opción de reducción de movimiento activada.

Las vistas previas contienen datos de muestra, no actividad real. Sigue pendiente la comprobación visual definitiva en Foroactivo.

## Actualización de reparación v0.10

- Accesos al Yermo: **4 tarjetas visibles (2 columnas × 2 filas)** con desplazamiento interno; en móvil estrecho una columna.
- Nuevos temas: usa primero `/latest` si está disponible, después RSS `/feed`, búsqueda de temas activos y módulo original. Una nueva publicación visible al usuario debería aparecer cuando la fuente del foro la publique; los permisos pueden limitar el resultado. Refresco sin caché al pulsar **Actualizar** y periódico cada dos minutos mientras la página esté visible.
- Depuración de despliegue: abre el índice con `?cw_debug=1`. Si el cargador **v0.10.0** funciona, verás una etiqueta con su versión. Si sigue sin aparecer, verifica la versión pública del master, la caché y el último despliegue en https://github.com/Morpheus-Eko/Capital-Wastelands/actions/workflows/pages.yml.
- No se requiere editar templates de Foroactivo.
