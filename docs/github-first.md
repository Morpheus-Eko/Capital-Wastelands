# Política de desarrollo: GitHub primero

**Regla acordada para Capital Wastelands desde v0.7**: todos los cambios que puedan resolverse con código, assets y módulos externos se realizan en el repositorio GitHub. **Foroactivo se toca únicamente cuando una limitación técnica concreta lo exige.**

## Arquitectura vigente

- **Un cargador permanente en Foroactivo:** `js/master.js` se descarga desde GitHub Pages y carga el resto de módulos y estilos por ruta.
- **CSS separado de JavaScript:** los estilos se encuentran en `css/`, el comportamiento en `js/` y los recursos visuales en `assets/`. No insertar CSS dentro del JavaScript.
- **Componentes globales sin templates:** los nuevos módulos agregan elementos sobre el DOM nativo con JavaScript, usando datos reales de Foroactivo y sin falsificar publicaciones o información de usuarios.
- **Templates nativos como última opción:** recurrir al editor de plantillas solamente para variables o bloques a los que no sea posible acceder de forma fiable con CSS/JS, tras justificar por qué.
- **Preservar el funcionamiento nativo:** no reemplazar el editor SCEditor, los formularios de publicación/privados, permisos, acciones de moderación, enlaces, paginación ni los controles de accesibilidad sin necesidad demostrable.
- **Privacidad:** no almacenar el contenido de mensajes privados o perfiles en GitHub. Los datos locales de navegación del usuario viven únicamente en el almacenamiento del navegador del propio foro.
- **Versionado y reversión:** actualizar `VERSION` en el maestro ante nuevas versiones; mantener versiones anteriores recuperables por el historial Git.

## Estrategia de edición

1. Revisar primero los módulos y selectores ya instalados.
2. Añadir los recursos necesarios a `assets/`, `css/` y `js/modules/`.
3. Conectar los módulos en `js/master.js`, preferentemente por página y sin bloquear rutas ajenas.
4. Preparar una vista previa estática en GitHub Pages cuando sea útil.
5. Validar sintaxis, plantillas, assets y enlaces.
6. Probar las funciones reales en Foroactivo, distinguiendo una previsualización de la instalación activa.
7. Solicitar un cambio de template solo si los pasos anteriores no pueden cumplir la función.

## Estado de los templates anteriores

Las versiones 0.1–0.6 incluyen varios `templates/modernbb/*.tpl` que pueden instalarse y conservarse si ya funcionan. **No forman un requisito para cada nueva fase.** El usuario ha indicado que instalará los archivos entregados anteriormente, pero las fases nuevas deben ser GitHub-only salvo excepción.

## Emergencia

- `?cw_off=1` omite el cargador principal. Este parámetro **no revierte** modificaciones de templates que ya estén publicadas en Foroactivo.
- `?cw_debug=1` permite ver en consola diagnósticos del cargador.
- Ante una regresión, revertir primero el commit de GitHub afectado; evitar cambios manuales no documentados en el panel de Foroactivo.
