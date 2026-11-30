# Capital Wastelands v0.3 — Instalación de las páginas de foro

La fase 2 rediseña `viewforum_body`, **sin reemplazar `topics_list_box`**. Es una decisión deliberada: Foroactivo seguirá generando enlaces, estados, anuncios, temas fijos, estadísticas, selección de moderación, últimos mensajes y paginación. La decoración de cada registro se aplica después, desde GitHub.

## Vista previa
https://morpheus-eko.github.io/Capital-Wastelands/preview-forum.html

El contenido del ejemplo es ficticio. No representa temas reales del foro.

## Solo un cambio manual en Foroactivo

1. Panel de Administración → **Visualización → Templates → General**.
2. Abrir `viewforum_body` y **copiar a un archivo de respaldo la plantilla actual** antes de sobrescribirla.
3. Abrir el contenido RAW de `templates/modernbb/viewforum_body.tpl` de este repositorio.
4. Copiar el contenido completo, sustituirlo en la plantilla `viewforum_body` y **guardar y publicar** desde el panel.
5. No modificar `topics_list_box` en esta fase. No volver a agregar el cargador maestro de JavaScript: el instalado en todas las páginas ya apunta a `js/master.js`, ahora versión **0.3.0**.
6. Abrir una localidad, un foro con anuncios/fijados y una página de temas que tenga varias páginas. Recargar con Ctrl+F5 si queda algún estilo antiguo cacheado.

## Qué hace la integración

- `css/viewforum.css`: portada territorial, terminal de búsqueda, expedientes, estadísticas y acabados industriales.
- `js/modules/viewforum.js`: agrupa y decora las filas nativas sin sustituir sus enlaces ni formularios. Filtra **solo los temas de la página actual**, de manera local y sin peticiones extra. Las páginas adicionales siguen gestionadas por la paginación nativa.
- `js/master.js`: carga CSS y JS del módulo en URLs de Foroactivo de la forma `/f20-nombre`.
- `assets/ui/`: ornamentos vectoriales originales reutilizados. No hay que subir archivos externos al panel.

## Pruebas necesarias
- [ ] Foro normal con mensajes y autores reales.
- [ ] Foro con anuncios y temas fijados.
- [ ] Tema cerrado y tema con publicaciones nuevas.
- [ ] Paginación con varias páginas.
- [ ] Moderación y selección múltiple (con el template `topics_list_box` nativo).
- [ ] Buscar en todo el foro con el formulario superior.
- [ ] Filtro local por texto, limpieza del filtro y estado vacío.
- [ ] Vista móvil; en móvil cada expediente reorganiza respuestas, visitas y última publicación.

## Reversión
Si la vista de foro falla, primero abre la URL del foro con `?cw_off=1` para desactivar el master. Esto **no revierte** el HTML de `viewforum_body`: para restaurarlo, vuelve al panel de Templates y recupera el respaldo original.

## Referencia técnica
Foroactivo ModernBB utiliza las variables nativas `{BOARD_INDEX}`, `{TOPICS_LIST_BOX}`, `{SINGLE_FORUM_DESC}`, `{U_POST_NEW_TOPIC}`, `{PAGINATION}` y otras de `viewforum_body`; el listado se construye por separado mediante `topics_list_box`.

La estructura se corroboró con el repositorio público Etana/template:
- https://github.com/Etana/template/blob/master/src/modernbb/viewforum_body.tpl
- https://github.com/Etana/template/blob/master/src/modernbb/topics_list_box.tpl
