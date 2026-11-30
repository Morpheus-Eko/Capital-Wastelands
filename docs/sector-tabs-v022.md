# Capital Wastelands v0.22 — Sectores y subforos compactos

## Objetivo

Reducir el peso visual de cada bloque del índice. En lugar de grandes filas idénticas, cada categoría se presenta como una pestaña **cerrada por defecto**, con su título y una vista previa reducida de hasta tres localidades reales. El sector se despliega al pulsar un botón principal.

## Navegación

- Cerrado: nombre del sector, etiqueta RobCo, pequeño contador de archivos y hasta tres enlaces de foro **auténticos**; si hay más, aparece un indicador `+N más`.
- Abierto: aparecen todos los foros de ese sector, en filas breves con pequeño icono, título, descripción de una línea y **subforos visibles directamente** como botones compactos.
- Cada fila puede mostrar de manera secundaria los datos nativos de temas, mensajes y último post mediante el botón **ACTIVIDAD**.
- Cerrar/abrir no vuelve a cargar la página y no descarta los enlaces ni altera datos de Foroactivo. Los botones son accesibles por teclado y anuncian su estado expandido.
- La sección cerrada tiene aproximadamente la mitad del alto visual de la anterior, preservando todo el ancho útil del índice para evitar espacios en blanco. Alto, márgenes, títulos, iconos y botones se han reducido proporcionalmente; no se utiliza `transform:scale()` sobre el contenido interactivo.

## Archivos publicados

- `js/modules/sector-tabs.js`: inserta los controles después de recibir los foros reales del índice, sin tocar las plantillas.
- `css/sector-tabs.css`: marcos de bronce oscurecido, retícula, botones con relieve, pestañas cerradas y filas responsive.
- `js/runtime-master.js`: versión **0.22.0**, carga JS/CSS de sectores **solamente en el índice**.
- `preview.html`: vista con los sectores de ejemplo y navegación real entre sus enlaces.
- `scripts/validate-sector-tabs.js`: comprobación automática de enlaces, no eliminación de actividad, estructura, scripts y CSS.

## Prueba

1. [Vista previa del índice](https://morpheus-eko.github.io/Capital-Wastelands/preview.html).
2. Pulsar **DESPLEGAR SECTOR** en una categoría. Los enlaces de subforos deben aparecer sin otro clic.
3. Pulsar **ACTIVIDAD** de una localidad para ver la información de sus temas y último mensaje.
4. Comprobar el índice real del foro y contrastar que nombres, enlaces e indicadores no hayan cambiado.

Solo se modificaron archivos de GitHub; no hubo actualización de templates nativos de Foroactivo.
