# 🎵 Filmi — Bollywood Music App

> Aplicación web para explorar, descubrir y guardar canciones de Bollywood.

![Angular](https://img.shields.io/badge/Angular-17-red?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=flat-square&logo=typescript)
![SCSS](https://img.shields.io/badge/SCSS-styles-pink?style=flat-square&logo=sass)
![iTunes API](https://img.shields.io/badge/API-iTunes-lightgrey?style=flat-square&logo=apple)

---

## 📋 Descripción

**Filmi** es una Single Page Application (SPA) desarrollada en Angular 17 que permite a los usuarios explorar el catálogo musical de Bollywood. Consume la API pública de iTunes para obtener canciones reales, permite guardar favoritos y gestionar una cuenta de usuario, todo sin necesidad de backend ni base de datos.

---

## ✨ Funcionalidades

| Funcionalidad | Descripción |
|---------------|-------------|
| 🏠 Homepage | Bienvenida con diseño Bollywood, stats y herramientas |
| 🔐 Registro | Crear cuenta con nombre, email y contraseña |
| 🔑 Login | Iniciar sesión con validación de credenciales |
| 🎵 Canciones | Listado con búsqueda, filtros rápidos y paginación |
| 🎶 Detalle | Info completa, preview de audio y link a YouTube |
| ❤️ Favoritos | Guardar y gestionar canciones favoritas |
| 👤 Perfil | Ver información de la cuenta y estadísticas |
| 🔒 AuthGuard | Rutas protegidas para usuarios no logueados |

---

## 🗂️ Estructura del proyecto

```
filmi-app/
├── public/                         # Imágenes estáticas (logo, hero)
│   ├── logo.png
│   └── couple.png
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   └── auth-guard.ts   # Guard para rutas protegidas
│   │   │   └── services/
│   │   │       ├── auth.ts         # Servicio de autenticación
│   │   │       └── songs.ts        # Servicio de canciones (iTunes API)
│   │   ├── pages/
│   │   │   ├── home/               # Página de bienvenida
│   │   │   ├── login/              # Inicio de sesión
│   │   │   ├── register/           # Registro de usuario
│   │   │   ├── songs/              # Listado de canciones
│   │   │   ├── song-detail/        # Detalle de canción
│   │   │   ├── favorites/          # Lista de favoritos
│   │   │   └── profile/            # Perfil de usuario
│   │   ├── shared/
│   │   │   └── components/
│   │   │       └── navbar/         # Barra de navegación
│   │   ├── app.routes.ts           # Configuración de rutas
│   │   ├── app.config.ts           # Configuración de la app
│   │   └── app.ts                  # Componente raíz
│   ├── styles.scss                 # Estilos globales y variables CSS
│   └── main.ts                     # Punto de entrada
├── angular.json                    # Configuración de Angular CLI
├── tsconfig.json                   # Configuración de TypeScript
└── package.json                    # Dependencias del proyecto
```

---

## 🛠️ Tecnologías utilizadas

- **Angular 17** — Framework principal (Standalone Components)
- **TypeScript 5.2** — Lenguaje de programación
- **SCSS** — Estilos con variables y anidamiento
- **Angular Signals** — Manejo reactivo del estado
- **iTunes Search API** — Fuente de datos de canciones
- **localStorage** — Persistencia de usuarios y favoritos (sin backend)

---

## 🚀 Instalación y uso

### Requisitos previos
- Node.js v18 o superior
- Angular CLI v17

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/filmi-app.git

# 2. Entrar al proyecto
cd filmi-app

# 3. Instalar dependencias
npm install

# 4. Correr en desarrollo
ng serve --open
```

La app estará disponible en `http://localhost:4200`

---

## 🔐 Autenticación

La app maneja autenticación **sin backend** usando `localStorage`:

- Los usuarios se guardan en `localStorage` bajo la clave `filmi_users`
- La sesión activa se guarda bajo `filmi_session`
- Los favoritos se guardan bajo `filmi_favorites`
- Los **signals** de Angular mantienen el estado reactivo en tiempo real

> ⚠️ Esta implementación es para fines académicos. En producción se recomienda usar un backend real con JWT.

---

## 🎵 API de Música

Se utiliza la **iTunes Search API** de Apple:

```
https://itunes.apple.com/search?term={query}&media=music&limit=12&country=IN
```

- ✅ Gratuita y sin API Key
- ✅ Sin restricciones de CORS
- ✅ Incluye preview de audio de 30 segundos
- ✅ Imágenes de alta calidad
- ✅ Catálogo completo de Bollywood

---

## 🗺️ Rutas de la aplicación

| Ruta | Componente | Protegida |
|------|------------|-----------|
| `/` | HomeComponent | ❌ |
| `/login` | LoginComponent | ❌ |
| `/register` | RegisterComponent | ❌ |
| `/songs` | SongsComponent | ❌ |
| `/songs/:id` | SongDetailComponent | ❌ |
| `/favorites` | FavoritesComponent | ✅ |
| `/profile` | ProfileComponent | ✅ |

---

## 🎨 Diseño

La app sigue un estilo **dark mode elegante** inspirado en la estética de Bollywood:

- **Fondo:** `#1a0a00` (marrón muy oscuro)
- **Dorado:** `#f5a623` (color principal)
- **Tipografía:** Cormorant Garamond (títulos) + Plus Jakarta Sans (cuerpo)
- **Decoración:** Mandalas SVG como elementos visuales

---

## 👨‍💻 Autor

Desarrollado por **Gabriel Garcia**
Estudiante de Ingeniería de Sistemas de Información — UPC
Curso: Desarrollo Web

---

## 📄 Licencia

Este proyecto es de uso académico.
© 2025 Filmi · Bollywood Music App · Hecho con ♪
