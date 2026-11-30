# Capital Wastelands v0.7 — Terminal global de navegación

## Estado

**Cargada desde GitHub, sin nuevas plantillas.** El maestro `js/master.js` versión `0.7.0` incorpora:

- `css/navigation-terminal.css`
- `js/modules/navigation-terminal.js`

Recursos originales añadidos:

- `assets/ui/terminal-console.svg`
- `assets/ui/compass-dial.svg`

Vista previa: https://morpheus-eko.github.io/Capital-Wastelands/preview-terminal.html

La página de demostración dispone de enlaces ficticios hacia las vistas previas del proyecto. Dentro de Foroactivo, los destinos de localidad o tema se obtienen exclusivamente de enlaces auténticos del DOM y del catálogo local de zonas visitadas.

## Cómo usar

- Pulsa el botón flotante **TERMINAL** en la esquina inferior izquierda.
- También puedes pulsar **Ctrl+K** (o **⌘+K** en Mac) cuando no estés editando un texto.
- La tecla `/` abre la terminal cuando no estés escribiendo.
- Escribe parte del nombre de una zona o tema. Pulsa **Intro** para abrir el primer resultado; los enlaces de resultados son navegables con ratón o teclado.
- Utiliza las pestañas **Todo**, **Localidades**, **Guardados** y **Recientes** para elegir el origen de los accesos.
- Usa **☆** en un resultado o **Guardar página** cuando estés dentro de una localidad o expediente. Volver a pulsar la estrella retira el favorito.
- Pulsa **Esc** o el botón **×** para cerrar la terminal.

## Origen de datos y límites

- `a.forumtitle`, `.cw-forum-card`, `a.topictitle` y cabeceras de temas/zonas del HTML actual.
- Catálogo local de Foroactivo `cwForumMap` generado por el motor legado.
- Cachés locales `cw-terminal-zones-v1` (hasta 100), `cw-terminal-favorites-v1` (hasta 24) y `cw-terminal-recent-v1` (hasta 12).
- Los últimos destinos se registran solo si su ruta es de tipo `/fN` o `/tN`, **no** se guardan mensajes privados ni datos del formulario de escritura.
- Las URL almacenadas se validan y se restringen al **mismo origen** del foro.
- La terminal no busca mediante un servicio remoto: busca en el catálogo accesible desde la sesión actual. Para encontrar contenido aún no visitado, utiliza el enlace al buscador de Foroactivo.
- Los favoritos **no se sincronizan entre dispositivos** y pueden desaparecer si se borran los datos locales del navegador.
- El acceso a páginas protegidas sigue sometido a la sesión y permisos que determine Foroactivo.

## Pruebas funcionales necesarias en el foro real

- [ ] Se muestra el botón TERMINAL en portada, localidades, temas, perfil y mensajería.
- [ ] El botón no tapa los controles flotantes originales, que están a la derecha.
- [ ] Ctrl+K, / y Esc abren/cierran sin afectar el editor de texto.
- [ ] Los enlaces de localidades encontrados abren sus rutas reales.
- [ ] El catálogo se amplía al visitar el índice y las distintas zonas.
- [ ] Los temas recientes funcionan tras visitar varios expedientes.
- [ ] Guardar/quitar favoritos mantiene el estado al recargar.
- [ ] La búsqueda filtra por nombre y no redirige a un dominio externo.
- [ ] El tabulador queda dentro del cuadro de diálogo; Esc restaura el foco.
- [ ] Prueba responsive en pantallas móviles y de poca altura.

## Reversión

Recuperar la versión previa de `js/master.js` (0.6.0) desde el historial de GitHub para dejar de cargar la terminal; no es necesario modificar Foroactivo. El interruptor de emergencia `?cw_off=1` permanece operativo.
