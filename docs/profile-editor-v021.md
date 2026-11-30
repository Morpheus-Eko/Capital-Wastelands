# Capital Wastelands — Editor de perfil RobCo v0.21

## Problema que se corrige

La pestaña **Perfil > Informaciones** y el resto de secciones de configuración de Foroactivo ModernBB tenían un fondo casi negro, textos poco contrastados, pestañas sin tratamiento visual y largas filas de formulario separadas por espacios vacíos. La skin v0.20 sí cargaba el expediente público, pero **no identificaba la edición del perfil** como página que necesitara un estilo específico.

## Interfaz implementada

- Cabecera **Terminal de Identidad** con imagen de brújula original, título RobCo y estado civil decorativo.
- Fondo de terminal con **retícula técnica** y variación de tonos verdosos.
- Pestañas originales **Informaciones, Preferencias, Avatar, Amigos e ignorados, miembros seguidos, Notificaciones, Temas supervisados, Favoritos e Inventario del personaje** dentro de un marco de metal; resaltado de la pestaña activa según las clases nativas.
- Secciones de **Información de Registro** y **Perfil personalizado** en paneles de fondo contrastado, bordes de bronce, títulos grandes y separadores.
- Formularios nativos rediseñados como filas compactas con etiquetas a la izquierda y controles a la derecha; adaptables a una columna en pantallas estrechas.
- Contraste y enfoque de inputs, selectors, radio, checkbox, avatar, textarea, guardar/cancelar, avisos y errores.
- En móviles los campos se apilan; las pestañas se agrupan por filas para evitar desbordamientos.

## Rutas y preservación de datos

El cargador `js/runtime-master.js` **v0.21** activa `css/profile-editor.css` y `js/modules/profile-editor.js` en `/profile?mode=editprofile` y variantes de secciones. La detección no altera el perfil público, los temas ni el inventario RPG interactivo. Se mantiene la botonera superior y la navegación externa.

El módulo **no envía formularios, cambia atributos de inputs, modifica valores, elimina campos ni intercepta guardados**. Únicamente añade clases de presentación y una cabecera decorativa; Foroactivo conserva sus validaciones, botones, seguridad y persistencia.

## Archivos

- `css/profile-editor.css` — estética de formulario RobCo, marcos, rejilla, responsividad.
- `js/modules/profile-editor.js` — detección de ruta, clases visuales y cabecera.
- `js/runtime-master.js` — carga condicional v0.21.
- `preview-profile-editor.html` — maqueta que reproduce las pestañas y controles con datos ficticios. **No permite guardar**.
- `scripts/validate-profile-editor.js` — prueba automática de rutas, selección de módulos y ausencia de escritura.

## Verificación recomendada

1. Abrir `/profile?mode=editprofile` con sesión iniciada; comprobar contraste y distribución de Información de Registro y Perfil personalizado.
2. Cambiar de pestaña a Avatar, Preferencias, Notificaciones e Inventario del personaje y confirmar que cada formulario sigue funcionando.
3. Comprobar los campos nativos de selección de género, fecha, localización y contraseña, sin revelar ni reemplazar valores.
4. Verificar el botón Guardar usando el mecanismo habitual del foro únicamente si se desea modificar datos reales.
5. Verificar escritorio, tablet y móvil; el formulario debe pasar de dos columnas a una sin corte de texto.

Vista previa: https://morpheus-eko.github.io/Capital-Wastelands/preview-profile-editor.html

**Limitación:** la página de edición solo es accesible para usuarios autenticados; esta integración se ha validado con una reproducción de la estructura estándar, no con acceso a los datos privados de una cuenta real.
