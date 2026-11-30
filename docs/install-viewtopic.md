# Capital Wastelands — Instalación de expedientes narrativos v0.4

Esta fase mejora el aspecto de **viewtopic_body** en Foroactivo ModernBB. El archivo de tema publicado anteriormente en la fase 1 funcionaba, pero omitía algunas herramientas nativas. La nueva versión recupera más funciones y tiene un aspecto de expediente industrial y terminal de personaje.

## Vista previa
https://morpheus-eko.github.io/Capital-Wastelands/preview-topic.html

Los nombres, números de mensaje, stats y textos son **datos de demostración**. En el foro, los valores se leerán de las variables y campos RPG de Foroactivo.

## Instalación (una única plantilla)

1. En Foroactivo, **Visualización → Templates → General → viewtopic_body**.
2. Guardar una copia de la plantilla actual antes de sustituirla.
3. Abrir `templates/modernbb/viewtopic_body.tpl` en el repositorio y seleccionar **Raw** para copiar todo el archivo.
4. Pegar en **viewtopic_body**, guardar y publicar.
5. No tocar `index_body`, `index_box`, `viewforum_body`, `topics_list_box` ni los otros templates.
6. No insertar más JavaScript ni CSS en el panel: `js/master.js` ahora carga `css/viewtopic.css` y `js/modules/viewtopic.js` cuando la URL corresponde a un tema.
7. Refrescar el navegador e inspeccionar un tema con mensajes, un usuario con ficha RPG y otro sin campos RPG.

## Lo nuevo

- Cabecera editorial de tema con placa metálica y detalles de expediente.
- Mensajes representados como archivos sellados, lectura con alto contraste y espaciado.
- Controles de publicación con aspecto de pulsadores físicos.
- Botón opcional **LINK** para copiar la URL de cada mensaje con portapapeles seguro y alternativa de enlace si no está disponible.
- Perfil reversible. Anverso: retrato, nombre, rango y contactos. Reverso: terminal de ficha con clase, afiliación, tapas, mensajes y S.P.E.C.I.A.L.
- Diseño responsive que coloca el perfil compacto encima del texto del mensaje en dispositivos estrechos.
- Paginación, anclas y acceso a la respuesta rápida.
- Se restauran variables del template ModernBB para **multicita, agradecimientos, reportes, IP, votos y herramientas de moderación**. La visibilidad real depende de los permisos y ajustes de Foroactivo. Las acciones ausentes se ocultan para no mostrar controles sin destino.
- El motor **no interfiere con el editor** ni intercepta la publicación, edición o eliminación de mensajes.

## Verificación necesaria antes de considerarlo estable

- [ ] Tema con un único mensaje y tema con varias páginas.
- [ ] Citar y multicitar (si las funciones están activas).
- [ ] Editar, eliminar, reportar, agradecer y votar según permisos del usuario.
- [ ] Tema bloqueado: responder no debe estar disponible si Foroactivo lo impide.
- [ ] Lectura BBCode: imágenes, citas, spoilers, enlaces, tablas, código y adjuntos.
- [ ] Firma, perfil sin avatar, perfil con datos RPG vacíos y perfil con stats completas.
- [ ] Botón PB e IMG con ratón y teclado.
- [ ] Respuesta rápida SCEditor.
- [ ] Pantalla móvil y escritorio; los avatares no deben quedar recortados.

## Revertir
En GitHub se guardó una copia exacta de la versión anterior:

`templates/modernbb/viewtopic_body-v03-backup.tpl`

Si algún componente nativo falla, puedes reinstalar temporalmente ese archivo en el template de Foroactivo. El interruptor `?cw_off=1` desactiva la carga de assets externos, pero **no revierte automáticamente el HTML de las plantillas**.

## Estructura GitHub

- `css/viewtopic.css`: nueva capa, sin CSS dentro del JS.
- `js/modules/viewtopic.js`: mejora progresiva de mensajes, enlaces y accesibilidad.
- `assets/ui/pipboy-console.svg`, `archive-stamp.svg`, `radio-wave.svg`, `terminal-toggle.svg`: símbolos decorativos originales de esta fase.
- `templates/modernbb/viewtopic_body.tpl`: única plantilla nativa que debe instalarse.
- `preview-topic.html`: demo interactiva; el selector PB/IMG funciona localmente para evaluar la estética.
- `js/master.js`: v0.4 con rutas de recursos separadas por tipo de página.

## Precisión técnica
La referencia de etiquetas y variables proviene del template ModernBB público `Etana/template/src/modernbb/viewtopic_body.tpl`, pero el diseño y los assets del proyecto son originales. El archivo `legacy/viewtopic_body` no existía como archivo independiente; el respaldo v0.3 se encuentra en `templates/modernbb/viewtopic_body-v03-backup.tpl`.
