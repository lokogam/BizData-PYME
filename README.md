# BizData PYME

Prototipo web de una plataforma de gestión de información empresarial para PYMEs.

Este repositorio contiene el frontend del prototipo desarrollado con React, TypeScript y Vite como parte de la Etapa 4 del componente práctico del curso de Ingeniería de Sistemas de la UNAD.

## Descripción

BizData PYME propone una interfaz para centralizar procesos clave de una pequeña o mediana empresa, incluyendo visualización operativa, clientes, inventario, ventas, reportes, administración de usuarios y componentes de analítica predictiva.

El proyecto está planteado como un prototipo de bajo nivel orientado a validación funcional, navegación entre módulos y presentación de una experiencia web empresarial moderna.

## Alcance actual

- Frontend SPA construido con React 19 y Vite.
- Navegación entre módulos mediante React Router.
- Componentes UI reutilizables basados en Radix UI.
- Estilos con Tailwind CSS y utilidades propias del proyecto.
- Despliegue estático en GitHub Pages mediante gh-pages.

## Módulos disponibles

- Inicio de sesión.
- Dashboard principal.
- Gestión de clientes.
- Control de inventario.
- Registro de ventas.
- Reportes y analítica.
- Administración de usuarios.
- Configuración.
- IA predictiva.
- Diagrama técnico.
- Mapa de navegación.

## Consideraciones importantes

- Este repositorio corresponde al frontend del prototipo.
- La autenticación de la pantalla de inicio de sesión es demostrativa: actualmente la navegación al panel principal se realiza sin validación real de credenciales.
- No se incluye en este repositorio una API backend, conexión real a base de datos ni servicios de autenticación productivos.
- Para compatibilidad con GitHub Pages, el proyecto usa hash routing.

## Tecnologías utilizadas

- React 19
- TypeScript 5
- Vite 6
- React Router 7
- Tailwind CSS 4
- Radix UI
- Lucide React
- Recharts
- gh-pages

## Requisitos previos

- Node.js 18 o superior.
- npm 9 o superior.
- Git instalado en el equipo.

## Instalación

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Luego abre en el navegador la URL local indicada por Vite, normalmente:

```text
http://localhost:5173
```

## Scripts disponibles

```bash
npm run dev
```

Inicia el servidor de desarrollo.

```bash
npm run build
```

Genera la compilación de producción en la carpeta dist.

```bash
npm run preview
```

Sirve localmente la versión compilada.

```bash
npm run deploy
```

Compila el proyecto y publica el contenido de dist en la rama gh-pages.

## Despliegue en GitHub Pages

El proyecto ya está preparado para publicarse como página de proyecto en GitHub Pages.

Configuración aplicada:

- Base pública de Vite: /BizData-PYME/
- Despliegue con gh-pages hacia la rama gh-pages
- Script de despliegue adaptado para Windows para evitar errores por rutas demasiado largas

Pasos recomendados:

1. Confirmar que el repositorio remoto sea el correcto.
2. Ejecutar el despliegue:

```bash
npm run deploy
```

3. En GitHub, entrar a Settings > Pages.
4. Seleccionar la rama gh-pages y la carpeta /(root).

URL esperada del sitio:

```text
https://lokogam.github.io/BizData-PYME/
```

## Estructura principal del proyecto

```text
src/
  app/
    components/
    pages/
    App.tsx
    routes.tsx
  styles/
  main.tsx
scripts/
  deploy-gh-pages.mjs
```

## Estructura funcional

- [src/app/App.tsx](src/app/App.tsx): punto de integración del enrutador.
- [src/app/routes.tsx](src/app/routes.tsx): definición de rutas de la aplicación.
- [src/app/components/Sidebar.tsx](src/app/components/Sidebar.tsx): navegación lateral principal.
- [src/app/pages/Login.tsx](src/app/pages/Login.tsx): acceso inicial al prototipo.
- [scripts/deploy-gh-pages.mjs](scripts/deploy-gh-pages.mjs): despliegue de GitHub Pages con ajuste para Windows.

## Autor y contexto académico

- Proyecto: BizData PYME - Plataforma Web de Gestión de Información Empresarial para PYMEs
- Autor: Duvan Andrés Gamboa Guiza
- Institución: Universidad Nacional Abierta y a Distancia, UNAD
- Curso: Ingeniería de Sistemas
- Grupo: 115

## Repositorio

```text
https://github.com/lokogam/BizData-PYME.git
```