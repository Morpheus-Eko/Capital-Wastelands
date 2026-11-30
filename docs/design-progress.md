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
