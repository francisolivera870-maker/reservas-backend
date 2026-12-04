# Reservas Backend (API REST)

API REST para un sistema de **reservas de restaurantes**. Trabajo Integrador Final (Full-Stack React + Express).

- **Backend desplegado:** https://reservas-backend-wdui.onrender.com
- **Frontend desplegado:** https://reservas-frontend-tawny.vercel.app
- **Repo frontend:** https://github.com/francisolivera870-maker/reservas-frontend

> El backend corre en el plan gratuito de Render: si estuvo un rato sin uso, la primera petición puede tardar cerca de un minuto en responder.

## Tecnologías

- Node.js + Express
- MongoDB Atlas + Mongoose
- JWT (jsonwebtoken) y bcrypt para la autenticación
- Nodemailer para el email de verificación
- dotenv, CORS

## Arquitectura en capas

```
src/
├── app.js                 # configuración de Express, middlewares y rutas
├── server.js              # arranque del servidor y conexión a la base
├── config/db.js           # conexión a MongoDB
├── routes/                # define las URLs
├── controllers/           # manejan request/response (HTTP)
├── services/              # lógica de negocio
├── repositories/          # único acceso a la base de datos
├── models/                # esquemas de Mongoose
└── middlewares/           # auth (JWT), validación de input, manejo de errores
```

Flujo de una petición: `routes → controllers → services → repositories → base de datos`.

## Modelos

**User:** `name`, `email` (único), `password` (hash bcrypt, no se devuelve), `isVerified`, `verificationToken`.

**Restaurant** (entidad relacionada): `name`, `direction`, `cuisine`, `capacity`.

**Reservation** (entidad principal): `restaurant` (referencia a Restaurant), `user` (referencia a User, tomado del token), `date`, `time`, `partySize`, `status` (`pendiente`, `confirmada` o `cancelada`; por defecto `pendiente`).

Al listar o consultar reservas se usa `populate` para devolver los datos completos del restaurante.

## Seguridad

- Contraseñas hasheadas con **bcrypt**.
- Login con **JWT** (Bearer token) con expiración configurable (`JWT_EXPIRES_IN`).
- **Verificación por email:** al registrarse se genera un token de activación y se envía un link por nodemailer. Hasta verificar la cuenta, el login responde 403.
- Rutas sensibles protegidas por un middleware de autenticación JWT.
- Validación de campos obligatorios y manejo centralizado de errores.
- Variables de entorno con dotenv (el archivo `.env` no se sube al repositorio).

> **Nota sobre el email en el despliegue:** el plan gratuito de Render bloquea las conexiones salientes a puertos SMTP, por lo que el email puede no enviarse desde el servidor desplegado. Para no bloquear la verificación, el servidor también imprime el link en sus logs (`Link de verificación: ...`). Funciona con nodemailer en entorno local con credenciales SMTP válidas.

## Endpoints

Base URL: `https://reservas-backend-wdui.onrender.com/api`

La columna **JWT** indica si hay que enviar el header `Authorization: Bearer <token>`.

### Autenticación

| Método | Ruta | JWT | Body | Descripción |
|---|---|---|---|---|
| POST | `/auth/register` | No | `name`, `email`, `password` (mín. 6) | Registra un usuario y envía el email de verificación. 201 |
| GET | `/auth/verify/:token` | No | - | Verifica la cuenta con el token del email |
| POST | `/auth/login` | No | `email`, `password` | Devuelve `{ token, user }`. 401 si las credenciales son inválidas, 403 si falta verificar el email |

### Restaurantes

| Método | Ruta | JWT | Body | Descripción |
|---|---|---|---|---|
| GET | `/restaurants` | No | - | Lista todos |
| GET | `/restaurants/:id` | No | - | Detalle de uno |
| POST | `/restaurants` | Sí | `name`, `direction`, `cuisine`, `capacity` | Crea (201) |
| PUT | `/restaurants/:id` | Sí | campos a modificar | Edita |
| DELETE | `/restaurants/:id` | Sí | - | Elimina (204) |

### Reservas

Todas las rutas requieren JWT.

| Método | Ruta | Body | Descripción |
|---|---|---|---|
| GET | `/reservations` | - | Lista las reservas (con el restaurante poblado) |
| GET | `/reservations/:id` | - | Detalle de una reserva |
| POST | `/reservations` | `restaurant` (id), `date`, `time`, `partySize`, `status` (opcional) | Crea una reserva asociada al usuario del token (201). 404 si el restaurante no existe |
| PUT | `/reservations/:id` | campos a modificar | Edita |
| DELETE | `/reservations/:id` | - | Elimina (204) |

### Códigos de error

Las respuestas de error tienen la forma `{ "error": "mensaje" }`.

| Código | Cuándo |
|---|---|
| 400 | Datos inválidos, faltantes o ID mal formado |
| 401 | Falta el token, es inválido o expiró; credenciales incorrectas |
| 403 | Cuenta sin verificar |
| 404 | Recurso no encontrado |
| 409 | El email ya está registrado |

## Ejemplos

Registro:

```json
POST /api/auth/register
{ "name": "Ana", "email": "ana@mail.com", "password": "clave123" }
```

Login:

```json
POST /api/auth/login
{ "email": "ana@mail.com", "password": "clave123" }
```

Crear reserva (con `Authorization: Bearer <token>`):

```json
POST /api/reservations
{
  "restaurant": "ID_DEL_RESTAURANTE",
  "date": "2026-12-20",
  "time": "21:00",
  "partySize": 4
}
```

## Cómo correrlo localmente

```bash
git clone https://github.com/francisolivera870-maker/reservas-backend.git
cd reservas-backend
npm install
```

Crear un archivo `.env` en la raíz con estas variables:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 3000) |
| `MONGO_URI` | Cadena de conexión de MongoDB Atlas, incluyendo el nombre de la base |
| `JWT_SECRET` | Clave para firmar los tokens |
| `JWT_EXPIRES_IN` | Duración del token, por ejemplo `1d` |
| `BASE_URL` | URL pública del backend (para armar el link de verificación) |
| `EMAIL_HOST` | Servidor SMTP |
| `EMAIL_PORT` | Puerto SMTP |
| `EMAIL_USER` | Usuario SMTP |
| `EMAIL_PASS` | Contraseña o clave SMTP |
| `EMAIL_FROM` | Dirección remitente |

Ejecutar:

```bash
npm run dev     # desarrollo (nodemon)
npm start       # producción
```

## Probar la API

El repositorio incluye la colección de Postman `Reservas-API.postman_collection.json`. Se importa en Postman (File → Import). Usa las variables `baseUrl`, `token`, `restaurantId` y `reservationId`; el login guarda el token automáticamente.

Orden sugerido: registrar → verificar (link del email o de los logs) → login → crear restaurante → crear reserva.
