# Punto del día — Estado del proyecto

*Actualizado: 8 de diciembre de 2026*

## Resumen

**Punto del día** es una plataforma web (SPA responsive, instalable como PWA) para gestionar comunidades de vecinos y fincas: incidencias clasificadas por IA, reservas de zonas comunes, tablón de anuncios, votaciones y documentos.

Estado actual: la **base de datos** está diseñada e importable, el **backend** arranca y se conecta a MySQL, y el **frontend** tiene las pantallas de login y registro con el diseño final. Las tres capas funcionan por separado pero **aún no están conectadas**: los formularios todavía no envían datos a la API. Lo siguiente es el registro y el login reales (semana 2).

```
Navegador (React, :5173)  →  API (Node + Express, :3000)  →  MySQL (:3306)
```

## Tecnologías

### Frontend
| Tecnología | Para qué | Estado |
|---|---|---|
| React 19 | Interfaz con componentes | En uso |
| Vite | Crear el proyecto y servidor de desarrollo | En uso |
| React Router | Varias pantallas (`/login`, `/registro`…) | En uso |
| Manrope (Google Fonts) | Tipografía de la guía de estilo | En uso |
| Axios (o `fetch`) | Llamadas a la API | Pendiente |
| vite-plugin-pwa | Convertir la app en PWA instalable | Pendiente |

### Backend
| Tecnología | Para qué | Estado |
|---|---|---|
| Node.js + npm | Entorno de ejecución y gestor de paquetes | En uso |
| Express 5 | Servidor y rutas de la API | En uso |
| mysql2 | Conexión a MySQL (pool de conexiones) | En uso |
| dotenv | Configuración y secretos en `.env` | En uso |
| cors | Permitir que el frontend llame a la API | En uso |
| nodemon | Reinicio automático en desarrollo | En uso |
| bcryptjs | Cifrar contraseñas | Semana 2 |
| jsonwebtoken (JWT) | Sesiones con token | Semana 2 |
| multer | Subida de fotos y PDFs | Semana 6 |
| openai (gpt-4o-mini) | Clasificar incidencias (categoría, urgencia, resumen) | Semana 7 |

### Base de datos y herramientas
- **MySQL** (MariaDB de XAMPP) y **phpMyAdmin** para gestionarla. XAMPP solo se usa como proveedor de MySQL.
- **Git + GitHub** para el control de versiones y llevar el proyecto a otro ordenador.
- **VS Code** como editor.
- **Thunder Client** (extensión de VS Code) para probar la API en la semana 2.

## Qué hay hecho

### Base de datos (`database/configuracion_bd.sql`)
13 tablas: `usuarios`, `comunidades`, `miembros_comunidad`, `categorias_incidencia`, `incidencias`, `incidencia_imagenes`, `zonas_comunes`, `reservas`, `anuncios`, `votaciones`, `opciones_votacion`, `votos`, `documentos`.

Decisiones clave:
- El **rol** (vecino, presidente, administrador) vive en `miembros_comunidad`, porque depende de la comunidad.
- Los campos de la IA en `incidencias` admiten `NULL`, para que una incidencia se guarde aunque OpenAI falle.
- Restricciones únicas: un voto por persona y votación, una membresía por usuario y comunidad.
- Casi todas las tablas llevan `comunidad_id`, de modo que cada comunidad solo ve sus datos.
- Las reservas evitan solapamientos con una transacción en el backend.

### Backend (`backend/`)
- `src/app.js`: aplicación Express con CORS y lectura de JSON.
- `src/server.js`: carga el `.env` y arranca el servidor.
- `src/configuracion/baseDatos.js`: pool de conexiones a MySQL.
- `src/modelos/usuarioModelo.js`: consultas de usuarios (buscar por email y crear).
- Rutas de prueba: `/api/salud` y `/api/salud-bd`.
- Carpetas `uploads/documentos` y `uploads/incidencias`, conservadas en Git con `.gitkeep`.

### Frontend (`frontend/`)
- Pantallas **Login** y **Registro** con el diseño aprobado, en modo claro y modo oscuro (según el dispositivo).
- Componentes reutilizables: `Logo`, `PanelMarca`, `Campo`.
- Colores centralizados como variables en `src/estilos/global.css`.
- El registro valida en el navegador un mínimo de 8 caracteres y que las contraseñas coincidan.

### Git
- `.gitignore` único en la raíz (excluye `node_modules`, `dist`, `.env`, logs y archivos subidos).

## Plan por semanas (reajustado)

| Semana | Objetivo | Estado |
|---|---|---|
| 1 | Backend arrancando y conectado a MySQL | Hecha |
| 2 (7-13 dic) | Registro y login (bcrypt + JWT) | En curso |
| 3 (14-20 dic) | Protección de rutas por token y rol; crear comunidad y unirse con código de invitación | Pendiente |
| 4 (21-27 dic) | Conectar el frontend con la API (login real y rutas protegidas) | Parcial: pantallas hechas |
| Colchón (28 dic-2 ene) | Arreglar atrasos y preparar la entrega del 2 de enero | Pendiente |
| 5-8 (enero) | Incidencias, fotos e IA | Pendiente |
| Después | Reservas, tablón, votaciones, documentos, PWA, pruebas y despliegue | Pendiente |

## Cómo arrancarlo

1. Arranca **MySQL** en XAMPP e importa `database/configuracion_bd.sql` en phpMyAdmin.
2. **Backend:** copia `backend/.env.example` a `backend/.env` y rellénalo (incluye `JWT_SECRET`). Luego `cd backend`, `npm install`, `npm run dev`.
3. **Frontend:** `cd frontend`, `npm install`, `npm run dev`.
4. Comprueba:
   - `http://localhost:3000/api/salud-bd` responde `{"mensaje":"Conectado a MySQL","categorias":7}`.
   - `http://localhost:5173/login` muestra el login.
