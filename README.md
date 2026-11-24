# PQRS Backend

API REST del sistema PQRS — Node.js + Express + Sequelize + MySQL.

## Requisitos

- Node.js >= 18
- MySQL / MariaDB con la base `pqrs_system` volcada

## Setup inicial (solo una vez)

```bash
npm run db:migrate        # crea role_module_permission y migra permisos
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

## Esquema de permisos

Los permisos se otorgan **al rol**, no al usuario. Fuente de verdad: `role_module_permission`.

- `role_module_permission(role_id, module_id, permission_id)` — permisos del rol.
- Un usuario hereda todos los permisos de su rol activo.
- Si un usuario necesita permisos distintos, se le asigna otro rol.
- `module_role_user` fue eliminada (obsoleta).

### Reset del esquema

```bash
npm run db:migrate   # ejecuta db/pqrs_system_2.sql (idempotente)
```

## Postman

Importar `postman/PQRS.postman_collection.json`. Ejecutar `Login admin` primero (guarda el token).
