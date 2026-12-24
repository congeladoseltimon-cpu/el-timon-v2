# El Timón 2.0 — gestión de compras

Versión independiente de la aplicación actual. El diseño utiliza azul corporativo, panel principal, navegación lateral y navegación inferior para móvil. No usa los datos LocalStorage de El Timón 1.

## 1. Prueba en el ordenador (sin nube)

Abre la carpeta en Cursor y abre `index.html` con Live Server. Si no has configurado Supabase, el modo local independiente permite probar proveedores, productos, pedidos, historial, importación y exportación. Usa datos ficticios. El modo local no sincroniza.

## 2. Nuevo repositorio

En GitHub Desktop, File > New repository, nombre `el-timon-v2`. Copia el contenido de esta carpeta a la raíz del nuevo repositorio (no copies la carpeta envolvente). Commit y Publish repository. Para utilizar GitHub Pages según las opciones de tu cuenta, ve a Settings > Pages, Deploy from a branch, main, / (root). No publiques copias JSON reales, claves secretas ni contraseñas.

## 3. Supabase

1. Crea un proyecto independiente en Supabase. Escoge la región europea y verifica el plan/coste antes de confirmar.
2. En SQL Editor ejecuta el contenido de `supabase.sql`. Crea la tabla y políticas RLS; cada usuario autenticado sólo puede acceder a su propio espacio de datos. El cliente sólo dispone de lectura, inserción y modificación.
3. En Authentication > Users crea un usuario de tu propiedad con correo y contraseña. Desactiva registros públicos si sólo utilizarás tú la app. Usa una contraseña segura y no la escribas en archivos.
4. En la configuración del proyecto localiza Project URL y publishable key (o anon key). Rellena `config.js`. Nunca uses service_role/secret ni la contraseña de Postgres en el navegador.
5. Publica el cambio. Inicia sesión con la misma cuenta en ordenador y iPhone. Se descargan los datos al iniciar sesión y se actualizan automáticamente cada 15 segundos en primer plano y al volver a la app. Los cambios se guardan en la nube con comprobación de versión para rechazar conflictos; se debe revisar y repetir una operación que haya sido rechazada. Esta versión necesita conexión para realizar cambios en modo nube; no tiene cola offline.
6. Comprueba con productos ficticios: crear en PC, observar en iPhone, editar en iPhone, observar en PC. Exporta una copia de pruebas y verifica la importación antes de migrar datos reales.

## 4. Migrar datos de El Timón 1

En la aplicación antigua: Copias de seguridad > Exportar datos. Guarda ese JSON fuera del repositorio. En la versión nueva, inicia sesión y verifica que el espacio está vacío, entra en Copias y selecciona la copia. Revisa la confirmación. La importación sustituye los datos de ese espacio; todos los proveedores y artículos reciben identificadores estables. El estado antiguo "enviado" sólo indicaba que se abrió WhatsApp: se conserva el pedido, pero se importa como pendiente para no afirmar un envío que no está acreditado. Haz una copia de la versión nueva si ya contiene datos. La versión original permanece intacta.

## 5. Alcance y privacidad

Se mantiene el alta, edición y eliminación de proveedores/productos, selección ordenada, añadir productos durante el pedido, cantidades, unidades, WhatsApp, detalle, filtros de historial y copias. Ahora se guarda antes de abrir WhatsApp y el estado enviado se confirma manualmente. El historial conserva proveedores archivados. Las selecciones de pedidos se mantienen durante la sesión, separadas por proveedor; no están sincronizadas ni se guardan tras cerrar el navegador. Los pedidos confirmados sí se sincronizan. No hay subida de datos al configurar la app hasta iniciar sesión/importar.

La clave publishable es pública por diseño; la protección depende de RLS y de la cuenta autenticada. No debe hacerse público ningún archivo con tus datos. La configuración de Supabase y la validación real entre dispositivos están pendientes.
