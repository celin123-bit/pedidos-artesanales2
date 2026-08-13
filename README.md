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
│   │   ├── catalogo.tsx      # Consumo de API REST
│   │   ├── pedidos.tsx       # Lista de pedidos (SQLite / Firestore)
│   │   └── perfil.tsx        # Perfil y estado de sesión
│   ├── _layout.tsx           # Stack y Providers (SQLiteProvider)
│   ├── crear-pedido.tsx      # Formulario para registrar pedido
│   ├── detalle-pedido.tsx    # Cambio de estado o eliminación
│   └── index.tsx             # Pantalla de Login / Autenticación
├── domain/
│   └── Pedido.ts             # Interfaces y tipos de TypeScript
└── infrastructure/
    ├── api/
    │   └── productosApi.ts   # Peticiones HTTP con Axios / Fetch
    ├── db/
    │   ├── database.ts       # Creación de tabla SQLite local
    │   └── pedidoRepository.ts # Consultas SQL (INSERT, SELECT, UPDATE, DELETE)
    └── firebase/
        └── firebaseConfig.ts # Conexión a Servicios de Firebase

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
Al abrir la app se presentará la pantalla de inicio de sesión

Registro de Usuario: Ingresar un correo válido (ejemplo: miguel@gmail.com) y una contraseña (mínimo 6 caracteres) y presionar "Registrarse". La app validará la cuenta contra Firebase Auth.

Inicio de Sesión: Ingresar credenciales registradas y presionar "Iniciar Sesión".

Al autenticarse correctamente, el token de sesión se almacena en AsyncStorage y redirige a la pestaña principal.

Presionar "+ Registrar Nuevo Pedido", llenar el formulario y guardar.

Verificar que el registro aparezca en la lista.

Presionar sobre el pedido para cambiar su estado o eliminarlo.

Cerrar por completo la app en el celular, volver a abrirla y verificar que el pedido continúe guardado.