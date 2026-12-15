# 🚀 Práctica de API REST con Node.js y Express

Este repositorio documenta mi progreso aprendiendo desarrollo backend moderno con **Node.js** y **Express**, pasando desde un servidor básico en un solo archivo hasta una arquitectura profesional por capas con autenticación JWT y manejo global de errores.

---

## 🛠️ Tecnologías utilizadas

* **Node.js** (ES Modules `"type": "module"` y soporte nativo de `--env-file` y `--watch`)
* **Express.js** (Enrutamiento, middlewares y manejo de peticiones REST)
* **JSON Web Token (`jsonwebtoken`)** (Autenticación *stateless* con firma simétrica)
* **Bruno** (Cliente HTTP para pruebas de endpoints y envío de Bearer Tokens)
* **Git & GitHub** (Control de versiones y protección de archivos sensibles con `.gitignore`)

---

## 📂 Arquitectura del Proyecto

El código está organizado siguiendo el principio de separación de responsabilidades por capas:

```text
Node/
├── src/
│   ├── controllers/
│   │   └── users.controller.js   # Lógica HTTP, validaciones y respuestas JSON
│   ├── middlewares/
│   │   ├── auth.middleware.js    # Verificación de tokens JWT (next())
│   │   └── error.middleware.js   # Manejador global de errores (err, req, res, next)
│   ├── models/
│   │   └── users.model.js        # Capa de acceso a datos (simulación asíncrona de BD)
│   └── routes/
│       └── users.routes.js       # Definición de endpoints con express.Router()
├── .env                          # Variables de entorno privadas (ignorado en Git)
├── .gitignore                    # Exclusión de node_modules y archivos sensibles
├── index.js                      # Punto de entrada y configuración principal del servidor
└── package.json                  # Dependencias y configuración del proyecto
```

---

## 📚 Lo que aprendí e implementé paso a paso

### 1. Fundamentos de Express y Ciclo HTTP

* Configuración de servidor con ES Modules (`import / export`) y puerto seguro (`process.env.PORT || 3000`).
* Uso del middleware `express.json()` para interpretar cuerpos de peticiones en formato JSON (`req.body`).
* Lectura de parámetros dinámicos en la URL (`req.params`) y parámetros de consulta (`req.query`).
* Uso correcto de códigos de estado HTTP (`200`, `201`, `400`, `401`, `403`, `404`, `500`).

### 2. Arquitectura Modular y Separación de Capas

* **Rutas (`express.Router`):** Separación de los endpoints fuera del archivo principal (`index.js`) para mantener el código escalable.
* **Controladores (`controllers/`):** Extracción de la lógica de negocio y validación de entradas fuera de las rutas.
* **Modelos (`models/`):** Aislamiento de la manipulación de datos respecto a la capa HTTP (`req` / `res`), preparando el terreno para conectar una base de datos real (PostgreSQL/MySQL).

### 3. Programación Asíncrona y Event Loop

* Comprensión del modelo no bloqueante de Node.js: uso de `async / await` y Promesas para liberar el hilo principal durante operaciones de consulta simuladas.

### 4. Seguridad y Autenticación con JWT

* Generación de claves criptográficas seguras con el módulo nativo `crypto` de Node.js almacenadas en `.env`.
* Creación de endpoint de autenticación (`POST /users/auth`) que firma tokens con `jwt.sign()` incluyendo datos de sesión (`id`, `name`, `role`) y tiempo de expiración (`expiresIn`).
* Implementación de middleware guardián (`verificationAccess`) que intercepta el header `Authorization: Bearer <token>`, valida la firma con `jwt.verify()`, adjunta el usuario a `req.user` y cede el paso con `next()`.

### 5. Manejo Global de Errores

* Protección de funciones asíncronas en los controladores mediante bloques `try / catch` delegando fallos con `next(error)`.
* Creación de un middleware centralizado de 4 parámetros `(err, req, res, next)` al final de `index.js` para capturar errores inesperados y devolver respuestas JSON consistentes.

### 6. Buenas Prácticas con Git y GitHub

* Configuración de `.gitignore` para evitar subir `node_modules/` y credenciales privadas (`.env`).
* Reconstrucción de dependencias mediante `npm install` a partir de `package.json` y `package-lock.json`.

---

## ⚙️ Cómo ejecutar este proyecto en local

1. **Clonar el repositorio:**

   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd <NOMBRE_DE_LA_CARPETA>
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

   ```env
   PORT=3000
   JWT_SECRET=tu_clave_secreta_aqui
   ```

4. **Iniciar el servidor en modo desarrollo:**

   ```bash
   node --env-file=.env --watch index.js
   ```

### 7. Conexión con Frontend y Seguridad CORS

* **¿Qué es CORS (*Cross-Origin Resource Sharing*)?:** Es un mecanismo de seguridad de los navegadores web que bloquea peticiones provenientes de un origen (dominio o puerto) diferente al del servidor.
* **Instalación:**

  ```bash
  npm install cors
  ```

* **Implementación en Express:** Configuración del middleware `cors` en `index.js` (`app.use(cors())`) para habilitar la comunicación segura entre la API y clientes web externos (HTML/JS, React, Next.js).
* **Nota de producción:** En entornos reales se debe restringir el acceso indicando explícitamente el dominio autorizado mediante `cors({ origin: "https://mi-frontend.com" })`.


### 📦 Dependencias instaladas desde cero

Si se crea el proyecto desde cero sin `package.json`, estos fueron los paquetes instalados:

```bash
npm install express jsonwebtoken cors
```
