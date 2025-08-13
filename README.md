# Proyecto Angular + Tailwind CSS

Este documento explica cómo crear un proyecto Angular desde cero, integrar Tailwind CSS, ejecutar y construir la app, y ofrece una introducción clara a Angular, las SPA y sus principales características.

---

## 🚀 Requisitos previos

- **Node.js** LTS (recomendado 18+)
- **npm** (incluido con Node)
- Conexión a internet para instalar dependencias

Verifica versiones:
```bash
node -v
npm -v
```

---

## 🧰 Instalación rápida

1) **Instala Angular CLI**
```bash
npm install -g @angular/cli
```

2) **Crea el proyecto**
```bash
ng new <project-name>
# ejemplo:
ng new my-first-angular-app
```

3) **Entra a la carpeta y levanta el servidor**
```bash
cd my-first-angular-app
npm start    # equivalente a: ng serve
# Abre http://localhost:4200
```

---

## 🎨 Integración de Tailwind CSS

Desde la raíz del proyecto:

1) **Instala dependencias de Tailwind**
```bash
npm install -D tailwindcss@^3.4.0 postcss@^8.4.0 autoprefixer@^10.4.0
npx tailwindcss init -p
```

2) **Configura PostCSS** (`postcss.config.js`)
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

3) **Habilita las directivas de Tailwind** en `src/styles.scss`
```scss
@tailwind base;
@tailwind components;
@tailwind utilities;
```

4) **Indica dónde escanear clases** (`tailwind.config.js`)
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./projects/**/*.{html,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

> 💡 **Listo**. Con eso ya puedes usar clases de Tailwind en tus templates Angular.

---

## 🧪 Probar Tailwind en un componente

1) Crea un componente de ejemplo:
```bash
ng g c home
```

2) Usa clases Tailwind en `src/app/home/home.component.html`:
```html
<div class="min-h-screen flex items-center justify-center bg-gray-50">
  <div class="max-w-md w-full bg-white shadow-lg rounded-2xl p-6">
    <h1 class="text-2xl font-bold mb-2">¡Hola Angular + Tailwind!</h1>
    <p class="text-gray-600">
      Estilos utilitarios listos para construir UI rápido y responsivo.
    </p>
    <button class="mt-4 w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium">
      Empezar
    </button>
  </div>
</div>
```

---

## 📂 Estructura básica del proyecto

```
my-first-angular-app/
├─ src/
│  ├─ app/
│  │  └─ home/
│  │     ├─ home.component.ts
│  │     ├─ home.component.html
│  │     └─ home.component.scss
│  ├─ assets/
│  ├─ index.html
│  └─ styles.scss          # Directivas de Tailwind
├─ tailwind.config.js
├─ postcss.config.js
├─ package.json
└─ angular.json
```

---

## 📜 Scripts útiles (package.json)

- **Desarrollo**: `npm start` → `ng serve` (por defecto puerto **4200**)
- **Compilar producción**: `npm run build` → `ng build --configuration production`
- **Pruebas unitarias**: `ng test`
- **E2E (si está configurado)**: `ng e2e`

---

## 🧱 Construcción para producción

```bash
ng build --configuration production
# Salida en: dist/<project-name>/
```

Sírvela con cualquier servidor estático (Nginx, Apache, Vercel, etc.).

---

## 🧭 Introducción a Angular

**Angular** es un framework front-end desarrollado por Google para crear **aplicaciones web robustas**, mantenibles y escalables. Se basa en **TypeScript** y promueve una arquitectura por **componentes** con herramientas integradas para ruteo, formularios, HTTP, testing y más.

### Conceptos clave
- **Componentes**: Bloques de UI (template HTML + estilo + lógica TS).
- **Módulos**: Agrupan componentes, servicios y otros elementos.
- **Servicios & DI**: Lógica reutilizable inyectada donde se necesita.
- **Ruteo**: Navegación entre vistas sin recargar la página.
- **RxJS**: Programación reactiva para manejar asincronía y streams.
- **CLI**: Genera código, compila, sirve y prueba de forma estandarizada.

---

## 🌐 ¿Qué es una SPA?

Una **Single Page Application (SPA)** es una app web que **carga una sola página HTML** y **actualiza dinámicamente** su contenido a medida que el usuario interactúa, **sin recargar** por completo el navegador.

### Beneficios
- Experiencia fluida y rápida.
- Menos recargas completas → mejor rendimiento percibido.
- Arquitectura ideal para front-end moderno + APIs REST/GraphQL.

### SPA con Angular
- **Router** de Angular gestiona rutas/URLs.
- **Componentes** se renderizan según la ruta activa.
- Los datos se obtienen vía **HttpClient** desde APIs.
- **Guards** y **Resolvers** controlan acceso y pre-carga de datos.

Ejemplo mínimo de ruteo (`app.routes.ts`):
```ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: '**', redirectTo: '' }
];
```

---

## 🔧 Características destacadas de Angular

- **TypeScript**: Tipado estático, mejor DX y mantenibilidad.
- **Arquitectura por componentes**: Reutilizable y modular.
- **Inyección de dependencias**: Patrones de diseño limpios.
- **Ruteo avanzado**: Lazy loading, guards, resolvers.
- **Formularios**: Template-driven y Reactive Forms.
- **HTTP Client**: Interceptores, manejo de errores, auth tokens.
- **Internacionalización (i18n)**: Soporte nativo.
- **Testing**: Herramientas listas (Karma/Jasmine).
- **Herramientas de build**: Optimizaciones y bundling eficiente.

---

## 🧩 Usar Tailwind de forma idiomática en Angular

- **Clases utilitarias** directamente en los templates HTML.
- **Componentes reutilizables** con combinaciones de clases (por ejemplo, para botones).
- Evita sobrecargar `component.scss` con reglas complejas; favorece utilidades.
- Para variantes condicionales, usa binding Angular:
```html
<button
  class="px-4 py-2 rounded-xl text-white"
  [ngClass]="isPrimary ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-600 hover:bg-gray-700'">
  Acción
</button>
```

---

## 🧯 Solución de problemas comunes

- **No se aplican estilos Tailwind**  
  Asegúrate de tener las directivas en `styles.scss` y que `tailwind.config.js` incluya las rutas `./src/**/*.{html,ts}`.

- **Clases purgadas (no aparecen en build)**  
  Si generas clases dinámicas (con strings concatenados), agrégalas a `safelist` en `tailwind.config.js`.

- **`npm start` no carga**  
  Verifica que el puerto 4200 esté libre o usa `ng serve --port 4300`.

---

## 📦 Buenas prácticas

- Usa **lazy loading** de módulos para mejorar el performance:
```ts
{ path: 'admin', loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES) }
```

- Centraliza estilos base en `styles.scss` y componentes UI comunes (botones, cards).
- Implementa **interceptores** para auth y manejo de errores HTTP.
- Usa **environments** para cambiar URLs de API por entorno.

---

## 🧑‍💻 Comandos resumidos

```bash
# Crear y arrancar proyecto
npm install -g @angular/cli
ng new <project-name>
cd my-first-angular-app
npm start

# Añadir Tailwind
npm install -D tailwindcss@^3.4.0 postcss@^8.4.0 autoprefixer@^10.4.0
npx tailwindcss init -p

# Archivos de config (resumen)
# postcss.config.js -> tailwindcss + autoprefixer
# styles.scss -> @tailwind base; @tailwind components; @tailwind utilities;
# tailwind.config.js -> content con rutas a src/**/*.html|ts
```

---

## 📚 Recursos recomendados

- Documentación oficial de **Angular** (conceptos, guías, router, forms, HTTP).
- Documentación oficial de **Tailwind CSS** (utilidades, responsive, dark mode, plugins).
- RxJS docs para patrones reactivos en Angular.

---
