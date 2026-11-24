# PQRS Backend

API REST del sistema PQRS — Node.js + Express + Sequelize + MySQL.

## Requisitos

- Node.js >= 18
- MySQL / MariaDB con la base `pqrs_system` volcada

## Setup inicial (solo una vez)

```bash
npm run migrate:mru       # migra module_role_user a user_role_id
npm run add:is-internal   # agrega is_internal a pqrs_response
npm run fix:seed          # ajusta contraseñas de desarrollo (admin/juan → admin123)
```

## Ejecutar

```bash
npm run dev      # desarrollo (nodemon)
npm start        # producción
```

- API: `http://localhost:3000/api/v1`
- Swagger: `http://localhost:3000/api-docs`
- Health: `http://localhost:3000/api/v1/health`

## Endpoints (v1)

### Auth

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/api/v1/auth/login` | público | Login → JWT |
| GET | `/api/v1/auth/me` | Bearer | Perfil + rol activo |
| GET | `/api/v1/auth/roles` | Bearer | Roles del usuario |
| POST | `/api/v1/auth/select-role` | Bearer | Cambiar rol activo |

## Estado

- [x] 1.1 Estructura y archivos base
- [x] 1.2 Config (env + database)
- [x] 1.3 app.js + server.js + /health
- [x] 1.4 Ajustes BD (is_internal + user_role_id)
- [x] 1.5 Modelos Sequelize
- [x] 1.6 Utils + middlewares base
- [x] 1.7 Auth completo
- [x] 1.8 Swagger + Postman + fix-seed

## Postman

Importar `postman/PQRS.postman_collection.json`. Ejecutar `Login admin` primero (guarda el token).
