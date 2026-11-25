# Sistema PQRS - Backend Node.js

API básica para el sistema de PQRS (Peticiones, Quejas, Reclamos y Sugerencias) hecha con Node.js, Express y MySQL.

## Requisitos
* Node.js v18 o superior
* MySQL / MariaDB (XAMPP)

## Pasos para iniciar el proyecto
1. Instalar librerías:
   ```bash
   npm install
   ```
2. Iniciar el servidor:
   ```bash
   npm run dev
   ```
3. Documentación interactiva:
   `http://localhost:3000/api-docs`

## Usuarios de prueba
* **admin** / clave: `admin123` (acceso a todo)
* **juan** / clave: `admin123` (usuario básico)
* **carlos** / clave: `carlos123` (gestor de PQRS)

## Rutas principales
* Autenticación: `/api/v1/auth/login`
* PQRS: `/api/v1/pqrs`
* Respuestas: `/api/v1/pqrs/:id/responses`
* Usuarios y Roles: `/api/v1/users`, `/api/v1/roles`
