# Capital Wastelands v0.5 — Directorio y expedientes de supervivientes

**Estado:** publicado en GitHub, pendiente de instalación y validación en Foroactivo ModernBB. La versión instalada en el foro no se modifica automáticamente en lo relativo a HTML de plantillas.

## Previsualizaciones

- Directorio ilustrado: https://morpheus-eko.github.io/Capital-Wastelands/preview-members.html
- Ficha completa: https://morpheus-eko.github.io/Capital-Wastelands/preview-profile.html

Las personas, historias, avatares y cifras de ambas vistas previas son **solo demostraciones**. Los registros reales se obtienen de Foroactivo tras instalar los templates.

## Plantillas a actualizar (únicamente estas dos)

1. **Visualización → Templates → General → `memberlist_body`**.
   - Copiar la versión instalada a un archivo local o de respaldo.
   - Abrir `templates/modernbb/memberlist_body.tpl` en GitHub y pulsar **Raw**.
   - Pegar todo el contenido y guardar y publicar la plantilla.
2. **Visualización → Templates → Perfil → `profile_view_body`**, si aparece en dicha sección. Según la distribución del panel, también puede encontrarse entre las plantillas relacionadas con el perfil.
   - Antes de sustituirlo, conservar una copia de la versión activa, especialmente si ya tiene modificaciones.
   - Abrir `templates/modernbb/profile_view_body.tpl` y copiar su contenido íntegro desde **Raw**.
   - Guardar y publicar.
3. No cambiar `index_body`, `index_box`, `viewforum_body`, `viewtopic_body` ni `topics_list_box`.
4. No pegar código CSS ni JavaScript adicional en el panel: el mismo `js/master.js` instalado previamente está actualizado a v0.5 y carga `css/personnel.css` y `js/modules/personnel.js` en el directorio y las páginas de perfil.

## Qué se conserva

El directorio mantiene los formularios y variables nativas de Foroactivo para búsqueda por usuario, clasificación, orden, grupos visibles, mensajería, página web y paginación. El filtro adicional solo busca dentro de las fichas **ya mostradas en esa página**: no reemplaza la búsqueda global.

El perfil conserva los campos editables, información del usuario, enlaces de publicaciones, contactos, administración, opciones de amistad, ficha de juego de rol y, de manera íntegra, el script AJAX nativo de modificación de campos. La nueva cabecera, los indicadores SPECIAL y el inventario son una **capa de presentación**.

## Configurar datos S.P.E.C.I.A.L. e inventario

Los indicadores leen los campos efectivamente publicados en el perfil, si existen. Para verlos, usar los nombres de campo **Fuerza**, **Percepción**, **Resistencia**, **Carisma**, **Inteligencia**, **Agilidad** y **Suerte**. Si el foro aún no dispone de ellos, se mostrará una raya (—), sin inventar una puntuación.

La mochila y el medallero reutilizan el formato de inventario del motor existente. Si el campo se denomina `Mochila` o `Inventario`, cada objeto se escribe en una línea con **cinco partes separadas por `|`**:

```text
Botiquín|2|1|URL_DE_IMAGEN|Kit de primeros auxilios
Agua purificada|3|1|URL_DE_IMAGEN|Reserva del viaje
```

La tercera columna representa **usos**, no durabilidad. Si no hay imagen se puede dejar esa columna vacía, pero conservar los separadores. El campo de **Logros** / **Reconocimientos** utiliza el mismo formato. También pueden existir campos `Arma`, `Armadura`, `Accesorio` y `Consumible`, que llenarán espacios individuales. El contenido depende de los campos RPG que efectivamente tenga cada personaje.

## Pruebas después de publicar

- [ ] Directorio con miembros reales, avatar disponible y avatar vacío.
- [ ] Buscar por usuario, ordenar por actividad/registro y navegar páginas usando controles nativos.
- [ ] Filtrar por nombre o grupo en la página actual; limpiar el filtro.
- [ ] Visitar un expediente de miembro desde su ficha.
- [ ] Contactar por mensaje privado y abrir los enlaces disponibles, conforme a permisos.
- [ ] Ver ficha de usuario con y sin estadísticas SPECIAL.
- [ ] Probar mochila y medallero con cero objetos y con varios objetos.
- [ ] Comprobar que el editor de campos de perfil (AJAX) sigue funcionando.
- [ ] Probar enlaces de mensajes/temas y funciones administrativas en un usuario autorizado.
- [ ] Comprobar responsive en móvil y desplazamiento del inventario emergente.
- [ ] Comprobar foco y cierre mediante Esc en el inventario emergente.

## Reversión

Si alguna página falla, se debe restaurar su plantilla anterior desde el respaldo guardado en Foroactivo. Añadir `?cw_off=1` a la URL detiene el nuevo JavaScript, pero **no restaura automáticamente las plantillas HTML**.

## Archivos en GitHub

- `templates/modernbb/memberlist_body.tpl`
- `templates/modernbb/profile_view_body.tpl`
- `css/personnel.css`
- `js/modules/personnel.js`
- `assets/ui/personnel-badge.svg`, `equipment-slot.svg`, `personnel-divider.svg`
- `preview-members.html`, `preview-profile.html`

Las plantillas se adaptaron a partir de la estructura ModernBB disponible públicamente en:
https://github.com/Etana/template/blob/master/src/modernbb/memberlist_body.tpl
https://github.com/Etana/template/blob/master/src/modernbb/profile_view_body.tpl

**No** se modificó Aeternalis. Los assets SVG son originales; los retratos de las vistas previas se enlazan como referencias externas y todavía no están alojados en este repositorio.
