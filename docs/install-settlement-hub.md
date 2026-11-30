# Capital Wastelands v0.8 — Terminal del Asentamiento ampliado

**Regla:** todo en GitHub. No se cambió ninguna plantilla de Foroactivo.

## Objetivo solicitado

Integrar los dos módulos que estaban en la columna izquierda del índice, **Accesos al Yermo** y **Nuevos temas** (antes titulado **Transmisiones recientes**), directamente dentro del **Terminal del Asentamiento**. Eliminar la columna lateral izquierda y ensanchar el área principal hacia ese espacio, conservando Administración y Operador a la derecha en escritorio.

## Implementación

- `js/modules/settlement-hub.js`: al terminar la carga del índice localiza `.cw-index-left .cw-dock` y `.cw-index-left .cw-latest-dock`, y mueve **los mismos nodos existentes** al interior de la cuadrícula `.cw-portal-grid`.
- **No clona ni vuelve a generar los enlaces, temas ni botones.** El control de desplazamiento del dock y el botón Actualizar de temas recientes conservan sus escuchas de eventos.
- La lista de temas sigue siendo alimentada por el motor real `js/modules/recent-topics.js`, con límite de hasta 16 temas según los datos visibles al visitante. En la vista previa los temas son ejemplos ficticios.
- Agrupa ambos módulos en una placa interior denominada *Archivos y comunicaciones*, justo después del carrusel de misiones, con dos paneles amplios.
- `css/settlement-hub.css`: pasa el índice de tres columnas a **dos**: Terminal del Asentamiento más ancho a la izquierda y Administración/Operador a la derecha. El terminal utiliza una cuadrícula interior adaptable, tarjetas pictográficas y una lista de actividad alta con scroll propio.
- En tablets/móviles se transforma en una sola columna, sin perder accesos ni temas. Las tarjetas se organizan en vertical cuando es necesario.
- No se modifica el menú global v0.7 `navigation-terminal.js`; ese buscador general sigue funcionando por separado.

## Instalación

**Ninguna acción manual en Foroactivo.** El cargador maestro instalado apunta al mismo archivo GitHub Pages, ahora versión `0.8.0`.

Archivos agregados:
- `css/settlement-hub.css`
- `js/modules/settlement-hub.js`

Archivos actualizados:
- `js/master.js`
- `preview.html`

## Vista previa

https://morpheus-eko.github.io/Capital-Wastelands/preview.html

El entorno de vista previa muestra datos de ejemplo y conserva el flujo de HTML utilizado por la skin; la transformación del nuevo módulo se ejecuta mediante el mismo JavaScript que se carga en el foro.

## Comprobaciones posteriores a la actualización

1. Abrir el índice del foro y comprobar que ya **no existe una columna independiente de accesos y temas**.
2. Revisar que dentro del Terminal del Asentamiento aparezcan **Accesos al Yermo** y **Nuevos temas**, ambos después de las misiones.
3. Pulsar UP/DN y comprobar el desplazamiento de los accesos; probar el botón Actualizar de Nuevos temas.
4. Verificar que los accesos conduzcan a sus foros y que los nuevos temas sean datos reales, no enlaces de demostración.
5. Revisar tamaños en escritorio, tablet y móvil, y que el panel de Administración/Operador siga visible.
6. Comprobar que la antigua opción de navegación `#cw-activity` lleva a los nuevos temas dentro del terminal.

## Reversión

Para revertir este rediseño, quitar del maestro la carga de `css/settlement-hub.css` y `js/modules/settlement-hub.js`, y actualizar el número de versión de caché. Las plantillas siguen intactas.

## Estado

Código y archivos guardados en GitHub. Es necesario comprobar su resultado visual final en el sitio real una vez que GitHub Pages publique la actualización.
