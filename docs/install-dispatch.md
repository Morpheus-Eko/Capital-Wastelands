# Capital Wastelands v0.6 — Mensajería privada y editor

**Estado:** archivos preparados y guardados en GitHub. Los dos templates de mensajes privados aún requieren instalación y pruebas en Foroactivo. El editor de publicaciones se decora automáticamente desde `js/master.js`.

## Vistas previas

- Bandeja de entrada: https://morpheus-eko.github.io/Capital-Wastelands/preview-dispatch.html
- Lectura de un mensaje: https://morpheus-eko.github.io/Capital-Wastelands/preview-letter.html
- Escritura de mensajes: https://morpheus-eko.github.io/Capital-Wastelands/preview-compose.html

Todos los nombres, temas y comunicaciones de estas páginas son **ficticios**. La demostración de composición no puede enviar ni guardar mensajes.

## Instalación: solamente dos templates nuevos

En el Panel de administración, entra a **Visualización → Templates**. Busca las plantillas de **mensajes privados** (la agrupación concreta puede variar según la versión del panel).

### 1. Bandeja `privmsgs_body`
- Respaldar el contenido actual.
- Abrir `templates/modernbb/privmsgs_body.tpl` en GitHub, pulsar Raw y copiar todo.
- Pegar y **guardar y publicar**.

### 2. Lectura `privmsgs_read_body`
- Respaldar el contenido actual.
- Abrir `templates/modernbb/privmsgs_read_body.tpl` en GitHub, pulsar Raw y copiar.
- Pegar y **guardar y publicar**.

### 3. Editor de nuevas publicaciones

**No reemplazar `posting_body` ni `posting_poll_body`.** Esas plantillas de ModernBB contienen lógica necesaria para adjuntos, encuestas, mensajes privados, destinatarios, permisos, previsualizaciones, citas, iconos, opciones y SCEditor.

El maestro actual `js/master.js` (**v0.6.0**) ya detecta las rutas `/post` y `/privmsg`, carga `css/dispatch.css` y ejecuta `js/modules/dispatch.js`. El módulo agrega la cabecera de escritura y accesos a las herramientas encontradas sin reubicar, duplicar o interceptar el formulario nativo.

**No pegar CSS ni JavaScript adicional en el panel** ni instalar otro maestro.

## Funciones que se conservan

### Bandeja de mensajes
- Carpetas nativas: recibidos, enviados, salientes y guardados
- Selección múltiple de mensajes (checkboxes `mark[]2`)
- Marcar/desmarcar todos mediante la función original `select_switch_privmsg`
- Guardar, mover al perfil, eliminar seleccionados y eliminar todos, cuando Foroactivo ofrezca los controles
- Selector de mensajes por antigüedad
- Paginación y salto de foro
- Filtro adicional de asunto/remitente/fecha **solo dentro de la página actual**, sin modificar el servidor

### Lectura
- Remitente, destinatario, fecha, asunto y texto nativo
- Retrato del remitente y medios de contacto disponibles
- Respuesta, cita, edición y gestión de mensajes conforme a permisos
- Ajuste de imágenes y revisión del tema (si corresponde)

### Editor
- Formularios nativos de asuntos, destinatarios, herramientas de texto y destinatarios privados
- SCEditor, BBCode, iconos, adjuntos, encuestas y previsualización
- Publicar, vista previa, guardar borrador y demás opciones **solo si las muestra Foroactivo**
- Ningún guardado automático paralelo, ninguna copia remota de mensajes, ningún sistema adicional de almacenamiento

## Pruebas recomendadas
- [ ] Recibidos, enviados, salientes y mensajes guardados
- [ ] Filtro local de mensajes, selección individual y marcar/desmarcar todos
- [ ] Acciones de guardar, mover y borrar conforme a permisos
- [ ] Abrir un mensaje privado, citar y responder
- [ ] Escribir un nuevo mensaje con destinatario y asunto
- [ ] Crear un tema normal, responder y editar
- [ ] SCEditor con formato, imágenes, citas y enlaces
- [ ] Adjuntar archivos y añadir una encuesta si las opciones están habilitadas
- [ ] Previsualizar y guardar borrador si las opciones están disponibles
- [ ] Revisión móvil y página con mensajes numerosos

## Reversión
Si alguna plantilla de mensajes privados falla, reinstalar desde los respaldos que se hicieron antes del cambio. El parámetro `?cw_off=1` omite el cargador de GitHub, **pero no restaura** las plantillas HTML instaladas.

## Archivos y assets

- `templates/modernbb/privmsgs_body.tpl`
- `templates/modernbb/privmsgs_read_body.tpl`
- `css/dispatch.css`
- `js/modules/dispatch.js`
- `assets/ui/mail-terminal.svg`
- `assets/ui/dispatch-stamp.svg`
- `assets/ui/typewriter-bar.svg`

Referencia de estructura y variables nativas ModernBB, sin copiar los estilos de otro foro:
- https://github.com/Etana/template/blob/master/src/modernbb/privmsgs_body.tpl
- https://github.com/Etana/template/blob/master/src/modernbb/privmsgs_read_body.tpl
- https://github.com/Etana/template/blob/master/src/modernbb/posting_body.tpl

Los adornos vectoriales incorporados son originales. Aeternalis no se modifica.
