# Inventario RPG interactivo — Capital Wastelands v0.20

## Presentación y comportamiento

La pantalla principal reemplaza el antiguo catálogo visual por una interfaz de tres columnas. A la izquierda están el retrato visible del usuario, sus siete atributos S.P.E.C.I.A.L. y el botón del Relicario. Al centro aparece una ilustración original del superviviente rodeada de **Cabeza, Pecho, Brazos, Piernas, Arma, Off Hand y Mochila**. A la derecha se encuentran las barras reales de Vida y Defensa y el control Transporte.

Cada ranura abre un diálogo interactivo de objetos compatibles. La Mochila muestra el inventario general, con buscador, listado navegable y detalles del objeto seleccionado. El Relicario abre el medallero y Transporte abre otra ventana con una ilustración ampliada y el estado del vehículo o montura si el campo existe. Se puede cerrar por Esc, botón X o fondo.

## Tags en campos RPG nativos

El formato histórico por línea se conserva:

    Nombre | Cantidad | Usos | URL imagen | Descripción

Los tags pueden ir entre corchetes en el nombre o descripción, o en una sexta columna opcional:

    Casco [head]|1|—|https://ejemplo.invalid/casco.png|Protección de cabeza
    Peto|1|—||Protección [chest]
    Brazales [arms]|1|—||Equipo ligero
    Botas [legs]|1|—||Calzado
    Rifle|1|12||[weapon] Arma larga [equipped]
    Escudo|1|—||Defensa secundaria|offhand,equipped
    Botiquín|2|1||Primeros auxilios

Equivalentes admitidos: head/cabeza, chest/pecho/torso, arms/brazos, legs/piernas, weapon/arma, offhand/escudo, medal/medalla, transport/transporte/montura, equipped/equipado. Objetos sin tag siguen visibles en Mochila; no se les asigna un tipo ficticio.

Los campos RPG separados, si existen, también se interpretan como equipo ya asignado: Cabeza, Pecho, Brazos, Piernas, Arma principal y Off Hand.

## Barras y transporte

Vida admite HP, PV, Salud, Vida o Puntos de vida. Defensa admite DEF, Defensa, Puntos de defensa. Los máximos pueden estar en sus campos propios o escritos como `86/120`. Sin máximo verificado se muestra el dato sin inventar porcentaje. Los datos de transporte pueden venir de Vehículo, Montura o Medio de transporte, con un campo opcional Estado del vehículo/Transporte.

## Compatibilidad y alcance

- El módulo se monta en el perfil público y en las rutas de hoja RPG nativa de Foroactivo que puede reconocer.
- En el perfil público oculta visualmente la antigua presentación de equipamiento después de montar el nuevo panel, pero **no modifica ni elimina los campos nativos**.
- En las hojas RPG nativas coloca el nuevo panel sobre los campos; los controles nativos permanecen disponibles.
- La inspección de objetos, búsqueda, filtros, medallas y transporte funcionan en el navegador. **No se implementó todavía equipar/guardar persistentemente**, ya que faltan confirmar la estructura de formularios y los permisos en las fichas reales.
- No se inventan estadísticas ni objetos para cuentas reales. Los valores demostrativos solo existen en las vistas previas.

## Archivos

- `js/modules/rpg-inventory-reader.js` — parser retrocompatible, 7 ranuras, modales, barras y extracción de campos.
- `css/rpg-inventory-reader.css` — interfaz responsive y superposiciones.
- `assets/ui/rpg-survivor-doll.svg` — ilustración original del superviviente.
- `assets/ui/rpg-relicary.svg` — asset del medallero.
- `preview-rpg.html` y `preview-profile.html` — vistas previas con datos ficticios y elementos funcionales.
- `scripts/validate-rpg-inventory.js` — pruebas de tags, objetos, barras, carga y seguridad.
- `js/runtime-master.js` — v0.20.0, cargador para perfiles públicos y hojas RPG.

## Verificación en el foro

Comprobar la pestaña Inventario del personaje, el perfil público y al menos una ficha con objetos etiquetados. Asegurar que el módulo puede leer sus nombres y que el usuario conserva sus permisos nativos. La sintaxis de código y el contrato de datos están cubiertos por validaciones automáticas, pero todavía se requiere la comprobación visual y funcional dentro del foro conectado.

Vista previa interactiva: https://morpheus-eko.github.io/Capital-Wastelands/preview-rpg.html
Vista previa en perfil: https://morpheus-eko.github.io/Capital-Wastelands/preview-profile.html
