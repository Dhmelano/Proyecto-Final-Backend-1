# Sistema backend de turnos y reservas

API backend para gestionar servicios y reservas de turnos.

# Tecnologías:

Node.js (v22.x LTS)
Express
MongoDB Atlas & Mongoose
ES Modules (ESM) con import / export
Zod
Express Handlebars
Socket.io (Comunicación en tiempo real)


# Aquitectura del proyecto

Separación de responsabilidades por capas dentro de src/:

• Routes (Definición de endpoints).
• Controllers (Gestión de peticiones y respuestas HTTP).
• Services (Lógica y reglas de negocio).
• Repository Contratos base de acceso 
• Dao (Operaciones de persistencia).
• Models (Esquemas y modelos).
• Middlewares (Middlewares de validación con Zod).
• Config (Configuración de variables de entorno).
• Views (Plantillas Handlebars).


# Instalar las dependencias ejecutando:

npm install (Dependencia)

# Para ejecutar el servidro:

Modo desarrollo: 

npm run dev

Modo producción:

npm start

El servidor se iniciará por defecto en `http://localhost:8080`.

# Dependencias insataladas :  

"dotenv": "^18.0.7"
"mongoose": "^9.13.1" 
"express": "^5.3.0"
"express-handlebars": "^8.0.6"
"socket.io": "^4.8.4"
"zod": "^4.6.7"

# Variables de entorno : 

Creá un archivo .env en la raíz del proyecto con las siguientes variables:

PORT=8080
APP_NAME="SISTEMA BACKEND DE TURNOS Y RESERVA"
NODE_ENV=DEV
MONGO_DB_URI=mongodb+srv://usuario.pfuca4q.mongodb.net/

# Metodos de service:

getServices() -> GET /api/services -> Obtener la lista completa.
getServiceById(id) -> GET /api/services/:id -> Busca un servicio por id
addService(data) -> POST /api/services -> Crear un nuevo servicio pasando los campos obligatorios.
updateService(id, updatedData) -> PUT /api/services/:id -> Actualiza propiedades sin alterar el id.
deleteService(id) -> DELETE /api/services/:id -> Elimina un servicio existente.

# Metodos de booking: 

getBookings() -> GET /api/bookings -> Obtenest la lista completa de reservas.
getBookingById() -> GET /api/bookings/:bid ->	busca una reserva por id.
createBooking() -> POST /api/bookings -> Crea una nueva reserva.
addServiceToBooking() -> POST /api/bookings/:bid/services/:sid -> Agrega un servicio a la reserva
updateServiceQuantity() -> PUT /api/bookings/:bid/services/:sid -> Actualiza la cantidad de un servicio en la reserva
removeServiceFromBooking() -> DELETE /api/bookings/:bid/services/:sid -> Elimina un servicio de la reserva

# Vistas:

GET /views/services —> Listado de servicios.
GET /views/services/:id —> Detalle de un servicio.
GET /views/create-services —> Formulario de creación de servicios.
GET /views/bookings —> Listado de reservas.


# Consultas avanzadas de servicios (GET /api/services)

El endpoint GET /api/services admite los siguientes parámetros por query string, combinables entre sí:

• category: Filtrar por categoría (Barberia, Spa y Masajes, Estética, Manicuría).
• available: Filtrar por disponibilidad (true o false).
• page: Número de página (valor por defecto: 1).
• limit: Cantidad de resultados por página, máximo 100 (valor por defecto: 10).
• sortBy: Ordenar por price o duration (valor por defecto: price).
• order: Orden ascendente (asc) o descendente (desc) (valor por defecto: asc).

# Iniciar en modo desarrollo (recarga automática):

npm run dev
Ejecuta node --watch src/server.js para reiniciar el servidor automáticamente ante cambios.

Por defecto, el servidor se iniciará en http://localhost:8080/.

# Iniciar en producción / modo estándar:

npm start
Ejecuta node src/server.js.

# Rutas para probar el proyecto 

http://localhost:8080/api/bookings  	(get)
http://localhost:8080/api/bookings/id     (get)
http://localhost:8080/api/bookings (post)
http://localhost:8080/api/bookings/id/service/id (post) 
http://localhost:8080/api/bookings/id/service/id (put)
http://localhost:8080/api/bookings/id/service/id (delet)  

http://localhost:8080/api/services (get)
http://localhost:8080/api/services/id (get)
http://localhost:8080/api/services (post)
http://localhost:8080/api/services/id (put)
http://localhost:8080/api/services/id (delet)

# Rutas views para probar el proyecto 

http://localhost:8080/views/services
http://localhost:8080/views/availability
http://localhost:8080/views/services/:id
http://localhost:8080/views/create-services
http://localhost:8080/views/bookings


# Formato de respuesta Services y Bookings:


	{
    "status": "success",
    "payload": [
      {
        "_id": "6b11f7bcba157f7943945ee7",
        "name": "Corte de cabello y barba",
        "description": "Corte clásico con perfilado de barba y toalla caliente",
        "duration": 45,
        "price": 15000,
        "category": "Barberia",
        "available": true
      }
    ],
    "total": 1,
    "page": 1,
    "limit": 10,
    "totalPages": 1,
    "hasPrevPage": false,
    "hasNextPage": false
  }

Bookings : 

	{
    "clientName": "Juan Pérez",
    "clientEmail": "juan@mail.com",
    "date": "2026-11-20",
    "time": "15:00",
    "status": "pending",
    "services": [
      {
        "service": "3",
        "quantity": 4
      },
    ]
     
    }


   
# Validaciones realizadas (Zod)

Esquemas de validación con Zod reutilizables:

• POST /api/services: Valida campos obligatorios, tipos de datos, duration > 0, price >=0 y categorías permitidas.
• PUT /api/services/:sid: Valida formato ObjectId del identificador, admite actualizaciones parciales de los campos permitidos, rechaza objetos vacíos y no permite modificar el identificador.
• POST /api/bookings: Valida datos del cliente (clientName), formato de correo electrónico (clientEmail), fecha (date) y hora (time).
• POST /api/bookings/:bid/services/:sid: Valida el formato ObjectId de ambos identificadores y verifica que ambos recursos existan en MongoDB antes de asociarlos.

# Vistas en tiempo real (Socket.io)

 http://localhost:8080/views/services
 http://localhost:8080/views/availability

 