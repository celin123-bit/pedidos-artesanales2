# Sistema de Gestión de Pedidos - Emprendimiento Artesanal

Aplicación móvil desarrollada en React Native y Expo para la gestión de pedidos de un emprendimiento de productos artesanales. La aplicación permite registrar, listar, actualizar estado y eliminar pedidos localmente mediante **SQLite**, garantizando que el vendedor pueda seguir trabajando sin conexión a internet. Además, incluye una pantalla que consume una **API REST externa** para visualizar un catálogo de productos.

---

## Integrantes del Grupo
* Miguel Angel Celin Cochachi Puente de la Vega
* Cindy Yannet Alcalá Arata
* Aydee Sicha Rojas

---

## Requisitos del Entorno
* **Node.js**: v20.x o superior
* **npm**: v10.x o superior
* **Expo Go**: Aplicación instalada en celular Android/iOS o un emulador activo.

## Estructura del proyecto
pedidos-artesanales/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Configuración de pestañas
│   │   ├── catalogo.tsx      # Consumo de API REST (GET)
│   │   ├── pedidos.tsx       # Lista de pedidos locales en SQLite
│   │   └── perfil.tsx        # Información de sesión/perfil
│   ├── _layout.tsx           # Configuración del Stack y SQLiteProvider
│   ├── crear-pedido.tsx      # Formulario para registrar pedido
│   ├── detalle-pedido.tsx    # Pantalla para cambiar estado o eliminar
│   └── index.tsx             # Pantalla de Login / Bienvenida
├── domain/
│   └── Pedido.ts             # Interfaces y tipos de TypeScript
└── infrastructure/
    ├── api/
    │   └── productosApi.ts   # Peticiones HTTP con Axios
    └── db/
        ├── database.ts       # Creación de tabla SQLite
        └── pedidoRepository.ts # Consultas SQL (INSERT, SELECT, UPDATE, DELETE)

## Instalación y Configuración
Instalar dependencias
npm install
Ejecución del Proyecto
npx expo start
Escanear el código QR que aparece en la consola utilizando la app Expo Go desde el teléfono celular.
## Funcionalidades Implementadas
Creación automática de la base de datos evaluacion_final.db y tabla pedidos.

Registro de nuevos pedidos (Cliente, Producto, Cantidad, Precio, Estado, Fecha).

Listado dinámico de pedidos ordenados por fecha/ID.

Actualización de estado del pedido (PENDIENTE, EN_PROCESO, ENTREGADO, CANCELADO).

Eliminación de registros de la base de datos local.

Persistencia comprobada: Los datos se conservan al cerrar y volver a abrir la app.
## Pasos para Probar la App
Prueba de SQLite (Persistencia)
Iniciar sesión y dirigirse a Pedidos Local.

Presionar "+ Registrar Nuevo Pedido", llenar el formulario y guardar.

Verificar que el registro aparezca en la lista.

Presionar sobre el pedido para cambiar su estado o eliminarlo.

Cerrar por completo la app en el celular, volver a abrirla y verificar que el pedido continúe guardado.
## Funcionalidades Pendientes
Integración con Firebase Authentication para login/registro real.

Sincronización en la nube entre SQLite y Firestore cuando detecte conexión a internet.

Subida de fotos o comprobantes usando Firebase Storage.


