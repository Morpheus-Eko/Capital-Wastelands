# Capital Wastelands

Skin original y modular para un foro narrativo de **Fallout**, situado antes de los acontecimientos de *Fallout 3* y *Fallout: New Vegas*. Implementación para **Foroactivo ModernBB**.

## Estado
**v0.1 — Base de reconstrucción; no instalada todavía en el foro.** El repositorio es completamente independiente de Aeternalis.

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
1. Activar GitHub Pages para la rama `main` y raíz `/`.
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

## Módulos previstos
Portada/tablón; categorías; últimos temas (widget nativo y fallbacks); navegación; vista de tema; perfiles y ficha RPG; miembros; mensajería; búsquedas; editor; estadísticas; facciones; panel de anuncios; créditos.

## Notas técnicas
- Los marcadores `{BOARD_INDEX}`, `{postrow.displayed.MESSAGE}` y los bloques `<!-- BEGIN ... -->` son procesados por Foroactivo; GitHub **no** los interpreta. Las plantillas deberán instalarse dentro de Foroactivo.
- Los enlaces de imágenes antiguas dependen de Pinterest y Postimg y pueden dejar de funcionar; el manifiesto conserva su referencia para auditoría y sustitución. No se han redistribuido imágenes de terceros en este repositorio.
- La función antigua de últimos temas reconstruía una lista desde el índice y `/search?search_id=newposts`, que puede limitarse al usuario conectado. El nuevo módulo priorizará el widget de Foroactivo cuando exista, con estados de error claros.
- No se han importado ni modificado archivos de Aeternalis.
