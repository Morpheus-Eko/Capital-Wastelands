# Capital Wastelands v0.17 — Panel lateral de navegación que acompaña el scroll

## Distribución en el índice

Columna derecha, de arriba hacia abajo:

1. **Nuevos temas**, en el lugar ocupado antes por el panel de Administración.
2. **Operador / perfil**, con los enlaces personales que ya ofrece Foroactivo.
3. **Cabina de acceso**, que agrupa:
   - **Accesos rápidos** con cuatro accesos visibles y scroll interno.
   - El **botón Terminal** que abre el diálogo completo (el mismo nodo, sin clonarlo).
   - La tarjeta ilustrada **Galaxy News Radio**, trasladada desde el Terminal del Asentamiento; sigue funcionando como enlace y **no** reproduce audio.
   - Los botones de página **UP / DN**, más el enlace administrativo cuando corresponda, trasladados desde el conjunto flotante original.

La cabina aparece **inmediatamente bajo Accesos rápidos** y hace `position: sticky` a medida que se baja por el índice; cuando la cabecera horizontal también sigue el scroll, se reserva automáticamente la altura de esa barra para evitar solapamientos. En ventanas de poca altura, la propia cabina permite desplazamiento interior.

La columna derecha se ensancha moderadamente para que la Terminal, la radio y UP/DN no queden aplastados. La columna principal mantiene el espacio restante.

En tablet y móvil (<=1100 px) el índice pasa a una columna: la cabina permanece dentro del flujo, sin cubrir contenido con elementos flotantes de gran tamaño.

## Comportamiento fuera del índice

En vistas de temas, subforos, mensajes y perfiles, el botón Terminal y la barra flotante GNR/UP/DN conservan su comportamiento anterior, ya que no existe la columna lateral del índice.

## Archivos GitHub

- `js/modules/sidebar-control-hub.js`: mueve los nodos reales, conserva listeners y destinos; no introduce controles duplicados.
- `css/sidebar-control-hub.css`: composición compacta en el lateral y seguimiento al hacer scroll.
- `js/runtime-master.js` **v0.17.0**: carga CSS y JS únicamente para el índice.
- `preview.html`: prueba visual con enlaces de demostración.

No se han editado `index_body`, `index_box` ni otros templates de Foroactivo. El cargador GitHub `js/master.js` y su identificador de versión de despliegue continúan igual.

## Comprobaciones en el foro real

- Verificar el orden Nuevos temas > Operador > Accesos rápidos > Terminal > GNR Radio > UP/DN.
- Accionar Terminal y comprobar que su ventana superpuesta queda **por encima** de la botonera de cabecera y del panel lateral.
- Pulsar UP y DN; deben desplazar la página, no los accesos. Las flechas UP/DN dentro de Accesos rápidos desplazan únicamente su lista.
- Verificar que GNR abre el foro correspondiente, sin reproducir contenido ni duplicar el enlace.
- Desplazar la página: al llegar la cabina al borde superior bajo la navegación flotante, debe permanecer visible mientras avance el índice. A baja altura, debe permitir scroll propio.
- Comprobar que los controles originales de navegación siguen disponibles en páginas distintas del índice.

## Vista previa

https://morpheus-eko.github.io/Capital-Wastelands/preview.html

Los contenidos de ejemplo no representan actividad real.
