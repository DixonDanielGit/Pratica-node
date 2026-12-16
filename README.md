# 📘 Bitácora de Aprendizaje: Desarrollo Full-Stack (Node.js, Express & Next.js)

Este repositorio es mi guía personal de estudio y práctica. Aquí documento paso a paso lo que voy aprendiendo e implementando en desarrollo web moderno: desde levantar un servidor básico en **Node.js y Express** con arquitectura por capas y JWT, hasta construir vistas tipadas, responsivas y con modo claro/oscuro usando **Next.js, TypeScript, Tailwind CSS y shadcn/ui**.

---

## 🛠️ Stack que estoy practicando

### Backend

* **Node.js** (ES Modules `"type": "module"` y soporte nativo de `--env-file` y `--watch`)
* **Express.js** (Enrutamiento, middlewares, CORS y manejo de peticiones REST)
* **JSON Web Token (`jsonwebtoken`)** (Autenticación *stateless* con firma simétrica)
* **Bruno** (Cliente HTTP para probar endpoints y enviar Bearer Tokens)

### Frontend

* **Next.js (App Router)** (Enrutamiento por carpetas, Server y Client Components)
* **React & TypeScript** (Tipado de interfaces, Context API, estados y eventos de formularios)
* **Tailwind CSS & shadcn/ui** (Componentes UI reutilizables con preset *Nova* y variables CSS)
* **Lucide React** (Iconografía moderna para botones e indicadores)

### Herramientas

* **Git & GitHub** (Control de versiones en monorepo y protección con `.gitignore`)

---

## 📂 Organización de mis prácticas

Separé el repositorio en dos carpetas independientes para practicar cómo conviven un servidor y un cliente en un mismo proyecto:

```text
Node/
├── backend/                          # Prácticas de API REST con Node.js y Express
│   ├── src/
│   │   ├── controllers/
│   │   │   └── users.controller.js   # Lógica HTTP, validaciones y respuestas JSON
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js    # Verificación de tokens JWT (next())
│   │   │   └── error.middleware.js   # Manejador global de errores (err, req, res, next)
│   │   ├── models/
│   │   │   └── users.model.js        # Capa de acceso a datos (simulación asíncrona)
│   │   └── routes/
│   │       └── users.routes.js       # Definición de endpoints con express.Router()
│   ├── .env                          # Variables de entorno privadas (ignorado en Git)
│   ├── index.js                      # Punto de entrada del servidor
│   └── package.json                  # Dependencias del backend
├── frontend/                         # Prácticas de interfaz con Next.js + TypeScript
│   ├── app/
│   │   ├── login/
│   │   │   └── page.tsx              # Vista de inicio de sesión con Card, Alert y POST
│   │   ├── users/
│   │   │   ├── _components/
│   │   │   │   └── modal-user.tsx    # Modal reutilizable (Dialog) para crear/editar
│   │   │   └── page.tsx              # Tabla de usuarios con Skeleton, Badge y GET protegido
│   │   ├── globals.css               # Variables de tema claro/oscuro de shadcn/ui
│   │   ├── layout.tsx                # Plantilla base con ThemeProvider y ThemeToggle
│   │   └── page.tsx                  # Vista inicial
│   ├── components/
│   │   ├── ui/                       # Componentes base de shadcn/ui (button, table, dialog, etc.)
│   │   ├── theme-provider.tsx        # Proveedor nativo de tema (React Context + localStorage)
│   │   └── theme-toggle.tsx          # Botón flotante para alternar modo claro/oscuro
│   ├── .env.local                    # URL de la API (ignorado en Git)
│   └── package.json                  # Dependencias del frontend
├── .gitignore                        # Exclusión de node_modules y archivos .env*
└── README.md                         # Esta guía de aprendizaje
```

---

## 📚 Lo que he aprendido hasta ahora

### Parte 1: Backend con Node.js y Express

#### 1. Fundamentos de Express y Ciclo HTTP

* Configurar un servidor con ES Modules (`import / export`) y puerto dinámico (`process.env.PORT || 3000`).
* Usar `express.json()` para leer cuerpos de peticiones en formato JSON (`req.body`).
* Capturar parámetros dinámicos en la URL (`req.params`) y parámetros de consulta (`req.query`).
* Responder con los códigos de estado HTTP adecuados (`200`, `201`, `400`, `401`, `403`, `404`, `500`).

#### 2. Arquitectura por Capas

* **Rutas (`express.Router`):** Separar los endpoints fuera de `index.js` para mantener orden.
* **Controladores (`controllers/`):** Aislar las validaciones y respuestas HTTP de la definición de rutas.
* **Modelos (`models/`):** Separar la manipulación de datos de la lógica HTTP para facilitar conectar una base de datos real en el futuro.

#### 3. Asincronía y Event Loop

* Aplicar `async / await` y Promesas para manejar operaciones sin bloquear el hilo principal de Node.js.

#### 4. Autenticación con JWT

* Generar claves secretas con el módulo nativo `crypto` y guardarlas en `.env`.
* Firmar tokens con `jwt.sign()` en `POST /users/auth` incluyendo datos del usuario (`id`, `name`, `role`) y expiración (`expiresIn`).
* Crear un middleware guardián (`verificationAccess`) que lee el header `Authorization: Bearer <token>`, valida el token con `jwt.verify()`, guarda los datos en `req.user` y deja pasar la petición con `next()`.

#### 5. Manejo Global de Errores

* Envolver la lógica asíncrona en bloques `try / catch` delegando fallos mediante `next(error)`.
* Implementar un middleware centralizado de 4 parámetros `(err, req, res, next)` al final de `index.js` para devolver errores en JSON consistente.

#### 6. CORS (Comunicación con el Navegador)

* Instalar y habilitar `cors` (`app.use(cors())`) para permitir que aplicaciones en otro puerto (como Next.js en el `3001`) puedan hacer peticiones `fetch` sin ser bloqueadas por el navegador.

---

### Parte 2: Frontend con Next.js, TypeScript y shadcn/ui

#### 7. App Router, Colocation y Componentes de Cliente

* Entender que cada carpeta dentro de `app/` con un archivo `page.tsx` crea una ruta pública automática.
* Organizar componentes específicos de una ruta en carpetas privadas con guion bajo (`app/users/_components/`) para mantener el código modular sin crear rutas extra.
* Distinguir entre **Server Components** (por defecto) y **Client Components** (`"use client"` al inicio del archivo), obligatorios cuando uso hooks (`useState`, `useEffect`), eventos de formulario o `localStorage`.

#### 8. Consumo de API (`GET` y `POST`) con TypeScript

* Definir interfaces (`interface User`) para tipar las respuestas del backend y aprovechar el autocompletado.
* **Consultas `GET` protegidas:** Leer el token de `localStorage` y enviarlo en la cabecera `Authorization: Bearer <token>` dentro de `useEffect`, utilizando un disparador de estado (`reloadKey`) para recargar datos de forma limpia.
* **Envío de formularios `POST`:** Capturar inputs con `FormData`, convertirlos con `Object.fromEntries()`, serializarlos con `JSON.stringify()` y enviarlos con `"Content-Type": "application/json"`, usando el tipado vigente de React (`SubmitEvent<HTMLFormElement>`).

#### 9. Estados de UI, Errores y Navegación

* Implementar estados de carga visuales usando filas fantasma con `Skeleton` dentro de la misma estructura de tabla para evitar saltos visuales (*layout shift*).
* Validar `!res.ok` en `fetch` para capturar mensajes de error del backend y mostrarlos con componentes `Alert` (`variant="destructive"`).
* Guardar el token recibido tras hacer login con `localStorage.setItem("token", data.token)` y redirigir mediante `useRouter` de `next/navigation` (`router.push("/users")`).

#### 10. Diseño de Interfaz con shadcn/ui y Tema Claro/Oscuro

* Inicializar `shadcn/ui` con el preset *Nova* e integrar componentes accesibles (`Card`, `Table`, `Badge`, `Dialog`, `Button`, `Input`, `Label`, `Alert`, `Skeleton`) junto con íconos de `lucide-react`.
* Diseñar un componente modal reutilizable (`ModalUser`) capaz de adaptarse dinámicamente mediante props opcionales (`user?: User`) tanto para crear como para editar registros.
* Crear un sistema propio de modo claro/oscuro con **React Context** (`ThemeProvider` + `ThemeToggle`) alternando la clase `.dark` en el documento y persistiendo la preferencia en `localStorage` sin dependencias externas.

---

## 🎯 Próximas tareas por practicar

* [x] **Instalar y configurar `shadcn/ui` en el frontend:** Inicializado con preset *Nova* e instalados `button`, `input`, `checkbox`, `card`, `label`, `alert`, `badge`, `table`, `skeleton` y `dialog`.
* [x] **Construir la interfaz visual de Login y Usuarios:** Vistas diseñadas con modo claro/oscuro, tabla con indicadores de estado (`Badge`), carga con `Skeleton` y modal reutilizable (`ModalUser`).
* [ ] **Conectar el CRUD completo de Usuarios al Backend:** Implementar las peticiones reales `POST` (crear desde el modal), `PUT` (editar desde el modal) y `PATCH`/`DELETE` (botón desactivar) contra Express.
* [ ] **Construir un To-Do List:** Practicar manejo de estado local (`useState`), renderizado de listas, marcado de tareas completadas y eliminación usando `Card`, `Input`, `Checkbox` y `Button`.
* [ ] **Cerrar sesión y protección de vistas:** Agregar un botón para borrar el token (`localStorage.removeItem("token")`) y redirigir automáticamente a `/login` si el token falta o expira.
* [ ] **Conectar una base de datos real:** Reemplazar los datos simulados en `models/` por PostgreSQL o MySQL.

---

## ⚙️ Comandos rápidos para levantar mi entorno local

**Terminal 1 — Backend (Puerto 3000):**

```bash
cd backend
node --env-file=.env --watch index.js
```

**Terminal 2 — Frontend (Puerto 3001):**

```bash
cd frontend
npm run dev
```

### Paquetes y componentes instalados desde cero

* **Backend:** `npm install express jsonwebtoken cors`
* **Frontend:** `npx create-next-app@latest frontend`
* **UI (`frontend/`):** `npx shadcn@latest init` y `npx shadcn@latest add button input checkbox card label alert badge table skeleton dialog`
