# Auditoría y recuperación del inventario RPG — Capital Wastelands v0.18

## Alcance y conclusión

Se examinaron `legacy/js-original.js`, `legacy/css-original.html`, `legacy/index_body-original.tpl`, `js/legacy-runtime.js`, `templates/modernbb/profile_view_body.tpl`, `templates/modernbb/memberlist_body.tpl`, `js/modules/personnel.js`, `css/personnel.css` y las vistas previas.

**Resultado verificable:** en el repositorio existe una **representación del inventario** que toma información de campos RPG/perfil de Foroactivo y presenta equipamiento, mochila, reconocimientos y S.P.E.C.I.A.L. No se encontró en la rama actual un servicio propio de persistencia, control de transferencias, compraventa, ni un editor de inventarios completo. Esto **no demuestra que nunca existiera** en el servidor o en otros scripts del panel de Foroactivo.

La hoja RPG nativa de Foroactivo mantiene la persistencia y los permisos de sus campos. **No se realizó ninguna migración de datos**, modificación de formularios nativos ni escritura sobre usuarios.

## Componentes encontrados en el código original

| Componente | Fuente identificada | Estado |
| --- | --- | --- |
| Perfil con retrato y afiliación | `profile_view_body.tpl` y `legacy-runtime.js` | Presente |
| S.P.E.C.I.A.L. y tapas | `collectFields`, `findField`, `fillSpecials` | Lector presente; depende de campos reales |
| Arma, armadura, accesorio, consumible | `[data-cw-slot]` e `initInventoryProfile` | Presentación desde campos existentes |
| Mochila | `mochila` / `inventario` e `inventoryCard` | Lector de objetos, cantidades, usos e imágenes |
| Logros y medallas | `logros`, `reconocimientos`, `medallas` | Lector y medallero |
| Ventana de mochila | `[data-cw-open-inventory]` + `[data-cw-inventory-modal]` | Función del perfil actual, sin edición |
| Enlace a ficha RPG | `/u<ID>rpgsheet` en el directorio de miembros | Presente; requiere verificar que ese perfil tiene hoja activada |
| Editor de campos y permisos RPG | Foroactivo, no GitHub | Externo; no auditado en vivo |
| Tiendas, transacciones, economía, transferencias, log de cambios | Ningún código en la rama actual | **No recuperado / pendiente de localizar** |

## Formato existente de objetos

Una línea por objeto, delimitada por `|`:

```text
Nombre | Cantidad | Usos | URL de imagen | Descripción
Botiquín | 2 | 1 | https://ejemplo.invalid/botiquin.png | Kit médico
Agua purificada | 3 | 1 | | Reserva de viaje
```

El parser del runtime original permite barras extra dentro de la descripción y aplica valores por defecto si faltan cantidad o usos. Las entradas sin datos permanecen ausentes; **no se crean objetos fantasma**.

Los datos demostrativos de `preview-profile.html` y `preview-rpg.html` **no son datos de usuarios reales**.

## Primera integración en GitHub — v0.18

- `js/modules/rpg-inventory-reader.js` reconoce la ruta de ficha nativa `/u<ID>rpgsheet`, algunas variantes RPG y la pestaña RPG del perfil cuando su ruta es identificable.
- Inspecciona los campos visibles ya renderizados por Foroactivo (`dl/dt/dd`, filas de tabla y determinadas clases de campos).
- Cuando identifica datos relevantes, incorpora una **consola complementaria de solo lectura**, con los registros visibles S.P.E.C.I.A.L., equipamiento, mochila y logros. No reemplaza el contenido original.
- Conserva el formato `nombre|cantidad|usos|imagen|descripción` y valida que las imágenes usen HTTP(S).
- No envía formularios, no usa `fetch`, no altera cantidades, permisos ni datos; tampoco sustituye los enlaces o las operaciones de edición proporcionadas por Foroactivo.
- `css/rpg-inventory-reader.css` adapta la lectura a estética Pip-Boy, con tarjetas de objetos y ranuras, usando los assets existentes del repositorio.
- `js/runtime-master.js` **v0.18.0** carga los dos archivos únicamente en rutas de ficha RPG; no modifica perfiles, índices ni páginas de mensajes.
- `preview-rpg.html` contiene datos de ejemplo para comprobar el aspecto sin cuentas reales.
- `scripts/validate-rpg-inventory.js` prueba el parser, el formato original, seguridad de URL, la carga y la vista previa. Se añade la prueba al flujo de GitHub Actions.

## Restricciones y comprobaciones pendientes

1. **No se pudo obtener directamente el HTML de una ficha real** del foro `wastelands-purebas1.foroactivo.com` en la sesión de auditoría. Por ello no están confirmados los nombres exactos de todos los campos, los separadores históricos especiales, los IDs de control ni la presentación real de una ficha.
2. Si el sistema original dependía de archivos JavaScript que existían solo en el panel de administración de Foroactivo, esos archivos no aparecen en la copia GitHub inspeccionada. No deben sustituirse a ciegas.
3. Es necesario comprobar permisos para modificar inventarios y si la administración es quien registra cambios, porque dependen de la configuración RPG nativa.
4. Comprobar que los cinco campos `mochila/inventario`, `arma`, `armadura`, `accesorio`, `consumible` (y medallas) corresponden a los nombres reales; también localizar atributos y tapas.
5. Una hoja vacía o que use otra estructura HTML **no se transforma**: el lector no muestra una consola ficticia y la ficha nativa continúa disponible.
6. **No se ha probado una transferencia, compra, venta, uso, desgaste o guardado**; no hay evidencia de que esos flujos pertenezcan al sistema restaurado.

## Pruebas funcionales en Foroactivo

- Abrir una cuenta con hoja RPG generada (por ejemplo `/u<ID>rpgsheet`) y comprobar que los campos nativos siguen visibles.
- Comprobar el inventario en vista de ficha y en el perfil, buscando coincidencia de nombres, cantidades, usos e imágenes.
- Comprobar un usuario con inventario vacío y otro con dos o más objetos y descripciones largas.
- Verificar que solo los usuarios autorizados pueden modificar los campos en la interfaz nativa y que el visor no añade permisos.
- Confirmar que la tarjeta **Ficha RPG** del directorio enlaza a la hoja correcta y que los invitados no ven datos no autorizados.
- Si había una administración de inventarios más compleja, localizar el código anterior antes de diseñar la reimplementación.

## Enlaces de prueba

- Vista previa: https://morpheus-eko.github.io/Capital-Wastelands/preview-rpg.html
- Perfil de muestra: https://morpheus-eko.github.io/Capital-Wastelands/preview-profile.html
- Archivo del lector: https://github.com/Morpheus-Eko/Capital-Wastelands/blob/main/js/modules/rpg-inventory-reader.js

*Principio permanente: GitHub aloja interfaz, assets y código de lectura; los campos, datos y permisos del RPG nativo siguen en Foroactivo hasta que exista una decisión expresa y una vía segura de migración.*
